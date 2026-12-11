import logging
import sys
from unittest.mock import MagicMock, patch

import pytest
from funtracks.import_export import write_to_geff

from napari_track_edit._nte_app import NTEApp


@pytest.mark.parametrize("mode", ["all", "tracking", "editing"])
def test_main_entrypoint(mode):
    """CLI entrypoint passes correct mode to StartupWidget."""

    viewer = MagicMock(name="viewer")

    with (
        patch("napari_track_edit.__main__.napari.Viewer", return_value=viewer),
        patch("napari_track_edit.__main__.napari.run"),
        patch("napari_track_edit.data_views.views.ortho_views.initialize_ortho_views"),
        patch("napari_track_edit.__main__.StartupWidget") as mock_widget,
        patch.object(sys, "argv", ["prog", "--mode", mode]),
    ):
        from napari_track_edit.__main__ import main

        main()

    mock_widget.assert_called_once()
    args, kwargs = mock_widget.call_args

    # First positional arg should be viewer
    assert args[0] is viewer

    # mode should match CLI flag
    assert kwargs["mode"] == mode


def test_main_configures_package_logging():
    """main() must set logging up itself.

    The installed `napari-track-edit` command imports this module and calls
    main(), so configuration behind an `if __name__ == "__main__"` block would
    never run for the normal way of starting the app.
    """
    package_logger = logging.getLogger("napari_track_edit")
    original_handlers = package_logger.handlers[:]
    original_level = package_logger.level
    package_logger.handlers = []
    package_logger.setLevel(logging.NOTSET)
    # pytest installs its own root handlers, so compare before/after rather than
    # asserting the root logger is bare.
    root_handlers_before = logging.getLogger().handlers[:]

    try:
        with (
            patch("napari_track_edit.__main__.napari.Viewer", return_value=MagicMock()),
            patch("napari_track_edit.__main__.napari.run"),
            patch(
                "napari_track_edit.data_views.views.ortho_views.initialize_ortho_views"
            ),
            patch("napari_track_edit.__main__.StartupWidget"),
            patch.object(sys, "argv", ["prog"]),
        ):
            from napari_track_edit.__main__ import main

            main()

        assert package_logger.handlers, "main() did not add a log handler"
        assert package_logger.level == logging.DEBUG
        # Our logs go through our own logger, so the root one is left alone.
        assert logging.getLogger().handlers == root_handlers_before
    finally:
        package_logger.handlers = original_handlers
        package_logger.setLevel(original_level)


def test_main_opens_path_after_startup(tmp_path):
    """A path argument is loaded once the event loop starts, not before."""

    viewer = MagicMock(name="viewer")

    with (
        patch("napari_track_edit.__main__.napari.Viewer", return_value=viewer),
        patch("napari_track_edit.__main__.napari.run"),
        patch("napari_track_edit.__main__.StartupWidget"),
        patch("napari_track_edit.__main__.QTimer") as mock_timer,
        patch("napari_track_edit.__main__._open_tracks") as mock_open_tracks,
        patch.object(sys, "argv", ["prog", str(tmp_path)]),
    ):
        from napari_track_edit.__main__ import main

        main()

        mock_timer.singleShot.assert_called_once()
        mock_open_tracks.assert_not_called()
        _, callback = mock_timer.singleShot.call_args.args
        callback()

    mock_open_tracks.assert_called_once_with(viewer, tmp_path.resolve())


def test_open_tracks_loads_geff(make_napari_viewer, solution_tracks_2d, tmp_path):
    """_open_tracks loads the store and brings the Tracks List tab forward.

    Runs against a real viewer and app on purpose: a mocked one accepts any
    attribute, which is how a lookup of `menu_manager` on the wrong object went
    unnoticed.
    """
    from napari_track_edit.__main__ import _open_tracks

    geff_path = tmp_path / "saved_tracks.geff"
    write_to_geff(solution_tracks_2d, geff_path)
    viewer = make_napari_viewer()
    app = NTEApp.get_instance(viewer)

    with patch.object(
        app.menu_manager,
        "set_foreground_tabs",
        wraps=app.menu_manager.set_foreground_tabs,
    ) as set_foreground_tabs:
        _open_tracks(viewer, geff_path)

    set_foreground_tabs.assert_called_once_with(["Tracks List"])
    assert app.tracks_list.tracks_list.count() == 1
    assert app.tracks_viewer.tracks is not None


def test_main_without_path_loads_nothing():
    with (
        patch("napari_track_edit.__main__.napari.Viewer", return_value=MagicMock()),
        patch("napari_track_edit.__main__.napari.run"),
        patch("napari_track_edit.__main__.StartupWidget"),
        patch("napari_track_edit.__main__.QTimer") as mock_timer,
        patch.object(sys, "argv", ["prog"]),
    ):
        from napari_track_edit.__main__ import main

        main()

    mock_timer.singleShot.assert_not_called()


def test_main_rejects_missing_path(tmp_path):
    with (
        patch("napari_track_edit.__main__.napari.Viewer") as mock_viewer,
        patch.object(sys, "argv", ["prog", str(tmp_path / "missing.geff")]),
        pytest.raises(SystemExit),
    ):
        from napari_track_edit.__main__ import main

        main()

    mock_viewer.assert_not_called()
