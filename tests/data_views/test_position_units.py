"""Node positions in pixel or world units, end to end.

funtracks stores node positions in pixel coordinates by default and carries the voxel
size in ``tracks.scale``. Older funtracks versions stored them in world units, so
geffs and databases written back then have scaled positions; ``tracks.position_units``
says which of the two a Tracks object holds. Whatever the units, everything the user
sees is in world units:

- the segmentation layer is always scaled by ``tracks.scale``
- the points and tracks layers are scaled by ``tracks.position_scale``, which is
  ``tracks.scale`` for pixel positions and the identity for world positions
- centering (main viewer and orthogonal views) works in world coordinates
- feature measurements (area) are in world units
- changing the scale in the scale widget updates all of the above
"""

from pathlib import Path

import napari
import numpy as np
import pytest
import tifffile
import tracksdata as td
import zarr
from funtracks.candidate_graph.compute_graph import compute_graph_from_seg
from funtracks.data_model import Tracks
from funtracks.import_export import export_to_csv, export_to_geff
from funtracks.utils.tracksdata_utils import create_empty_graph

from napari_track_edit.application_menus.copy_from_source_widget import (
    CopyFromSourceWidget,
)
from napari_track_edit.application_menus.feature_widget import FeatureScaleWidget
from napari_track_edit.application_menus.tracking_from_scratch_widget import (
    TrackingFromScratch,
)
from napari_track_edit.data_views.views.ortho_views import initialize_ortho_views
from napari_track_edit.data_views.views_coordinator.tracks_viewer import TracksViewer
from napari_track_edit.import_export.menus.import_dialog import ImportDialog
from napari_track_edit.import_export.sql_io import (
    META_KEY,
    tracks_from_sql,
    write_tracks_to_sql,
)

# z, y, x voxel size: anisotropic, and with a voxel volume that is not 1, so that
# forgetting to apply the scale anywhere shows up as a wrong number
SCALE = [1.0, 2.0, 1.0, 3.0]
VOXEL_VOLUME = 2.0 * 1.0 * 3.0

# (t, label, z slice, y slice, x slice) of the objects in the segmentation. Labels are
# unique across time, so a label is also the id of the node it becomes.
OBJECTS = [
    (0, 1, slice(2, 4), slice(5, 9), slice(6, 12)),
    (1, 2, slice(2, 4), slice(15, 19), slice(16, 22)),
]
SEG_SHAPE = (2, 6, 30, 30)


@pytest.fixture(autouse=True)
def no_resize(monkeypatch):
    """The import dialog resizes itself to the screen, which is not there on CI."""
    monkeypatch.setattr(ImportDialog, "_resize_dialog", lambda self: None)


@pytest.fixture(autouse=True)
def no_message_boxes(monkeypatch):
    """Fail on any message box instead of blocking on it."""

    def fail(parent, title, message, *args, **kwargs):
        raise AssertionError(f"Unexpected message box: {title} - {message}")

    for module in (
        "napari_track_edit.import_export.menus.import_dialog",
        "napari_track_edit.import_export.menus.geff_import_widget",
        "napari_track_edit.application_menus.feature_widget",
    ):
        for kind in ("critical", "warning", "information", "question"):
            monkeypatch.setattr(f"{module}.QMessageBox.{kind}", fail, raising=False)


def _segmentation() -> np.ndarray:
    seg = np.zeros(SEG_SHAPE, dtype=np.uint16)
    for t, label, z, y, x in OBJECTS:
        seg[t, z, y, x] = label
    return seg


def _pixel_centroids() -> dict[int, np.ndarray]:
    """Centroid (z, y, x) of each label, in pixels."""
    seg = _segmentation()
    return {
        label: np.argwhere(seg[t] == label).mean(axis=0) for t, label, *_ in OBJECTS
    }


def _voxel_counts() -> dict[int, int]:
    seg = _segmentation()
    return {label: int((seg[t] == label).sum()) for t, label, *_ in OBJECTS}


def _tracks_from_labels(seg: np.ndarray, scale) -> Tracks:
    """Tracks built from a scaled segmentation, the way a tracking plugin does it:
    funtracks places each node on its label centroid, in pixel coordinates."""
    graph = compute_graph_from_seg(seg, max_edge_distance=100, scale=list(scale))
    tracks = Tracks(graph, scale=list(scale), ndim=seg.ndim, time_attr="t")
    tracks.enable_features(["area"])
    return tracks


def _world_tracks() -> Tracks:
    """Tracks that store their positions in world units, as older funtracks did."""
    seg = _segmentation()
    graph = compute_graph_from_seg(seg, max_edge_distance=100, scale=SCALE)
    nodes = list(graph.node_ids())
    pixel = np.asarray(graph.node_attrs(attr_keys=["pos"])["pos"].to_list())
    graph.update_node_attrs(
        attrs={"pos": [list(p) for p in pixel * np.asarray(SCALE[1:])]},
        node_ids=nodes,
    )
    tracks = Tracks(graph, scale=SCALE, ndim=4, time_attr="t", position_units="world")
    tracks.enable_features(["area"])
    return tracks


def _points_tracks(units: str) -> Tracks:
    """Points-only tracks of the objects, to pair with a separate segmentation file.

    A geff of segmentation-backed tracks embeds the masks, and the import dialog then
    offers no external segmentation, so this is what such a file pair looks like.
    """
    graph = create_empty_graph(node_attributes=["pos"], position_attrs=["pos"], ndim=4)
    to_units = np.asarray(SCALE[1:]) if units == "world" else np.ones(3)
    centroids = _pixel_centroids()
    graph.bulk_add_nodes(
        nodes=[
            {"t": t, "pos": list(centroids[label] * to_units), "solution": True}
            for t, label, *_ in OBJECTS
        ],
        indices=[label for _, label, *_ in OBJECTS],
    )
    graph.bulk_add_edges([{"source_id": 1, "target_id": 2, "solution": True}])
    return Tracks(graph, scale=SCALE, ndim=4, time_attr="t", position_units=units)


def _save_label_seg(path: Path) -> Path:
    """Save the segmentation; its labels are the node ids of _points_tracks."""
    zarr.save_array(path, _segmentation())
    return path


def _show(viewer, tracks: Tracks) -> TracksViewer:
    tracks_viewer = TracksViewer.get_instance(viewer)
    tracks_viewer.update_tracks(tracks=tracks, name="test")
    return tracks_viewer


def _assert_displayed_in_world_units(tracks_viewer: TracksViewer, scale) -> None:
    """Every node is drawn on top of its own label, in world coordinates."""
    layers = tracks_viewer.tracking_layers
    tracks = tracks_viewer.tracks
    np.testing.assert_allclose(layers.seg_layer.scale, scale)

    for node, pixel_centroid in _pixel_centroids().items():
        t = tracks.get_time(node)
        label_world = layers.seg_layer.data_to_world([t, *pixel_centroid])
        point = layers.points_layer.data[layers.points_layer.node_index_dict[node]]
        np.testing.assert_allclose(
            layers.points_layer.data_to_world(point), label_world
        )

        # the tracks layer holds the same coordinates as the points layer
        track_rows = layers.tracks_layer.data[layers.tracks_layer.data[:, 1] == t]
        np.testing.assert_allclose(
            layers.tracks_layer._data_to_world(track_rows[0, 1:]), label_world
        )


def _assert_areas_in_world_units(tracks: Tracks, voxel_volume: float) -> None:
    for node, count in _voxel_counts().items():
        assert tracks.get_node_attr(node, "area") == pytest.approx(count * voxel_volume)


# ---------------------------------------------------------------------------
# New tracks from a scaled labels layer
# ---------------------------------------------------------------------------


def test_new_tracks_from_scaled_labels_layer(make_napari_viewer):
    """Positions stay in pixels; layers, table and features are in world units."""
    viewer = make_napari_viewer()
    labels = viewer.add_labels(_segmentation(), scale=SCALE, name="labels")

    tracks = _tracks_from_labels(np.asarray(labels.data), labels.scale)
    assert tracks.position_units == "pixel"
    assert tracks.scale == SCALE
    for node, centroid in _pixel_centroids().items():
        np.testing.assert_allclose(tracks.get_position(node), centroid)

    tracks_viewer = _show(viewer, tracks)
    layers = tracks_viewer.tracking_layers
    for layer in (layers.points_layer, layers.tracks_layer):
        np.testing.assert_allclose(layer.scale, SCALE)
    _assert_displayed_in_world_units(tracks_viewer, SCALE)
    _assert_areas_in_world_units(tracks, VOXEL_VOLUME)

    # the nodes are drawn on top of the labels layer they were made from
    for node, centroid in _pixel_centroids().items():
        t = tracks.get_time(node)
        np.testing.assert_allclose(
            layers.points_layer.data_to_world(
                layers.points_layer.data[layers.points_layer.node_index_dict[node]]
            ),
            labels.data_to_world([t, *centroid]),
        )


def test_tracking_from_scratch_on_a_scaled_labels_layer(make_napari_viewer):
    """Starting from scratch takes the scale of the chosen layer, and a label copied
    in from a scaled source lands on that source label."""
    viewer = make_napari_viewer()
    labels = viewer.add_labels(_segmentation(), scale=SCALE, name="labels")
    widget = TrackingFromScratch(viewer)
    widget.size_layer_dropdown.setCurrentText("labels")
    widget._start_tracking("labels")

    tracks_viewer = TracksViewer.get_instance(viewer)
    tracks = tracks_viewer.tracks
    assert tracks.scale == SCALE
    assert tracks.position_units == "pixel"
    tracks.enable_features(["area"])  # as the Features menu does

    # paint the first object in, as copying from the labels layer does
    copy_widget = CopyFromSourceWidget(viewer)
    t, label, *_ = OBJECTS[0]
    copy_widget._add_segmentation_node(t, np.where(_segmentation()[t] == label))

    (node,) = tracks.graph_solution.node_ids()
    np.testing.assert_allclose(tracks.get_position(node), _pixel_centroids()[label])
    assert tracks.get_node_attr(node, "area") == pytest.approx(
        _voxel_counts()[label] * VOXEL_VOLUME
    )
    points = tracks_viewer.tracking_layers.points_layer
    np.testing.assert_allclose(
        points.data_to_world(points.data[0]),
        labels.data_to_world([t, *_pixel_centroids()[label]]),
    )


def test_copying_a_point_from_a_scaled_points_layer(make_napari_viewer):
    """A copied point lands where the source point is, in world coordinates."""
    viewer = make_napari_viewer()
    image = viewer.add_image(np.zeros(SEG_SHAPE), scale=SCALE, name="image")
    widget = TrackingFromScratch(viewer)
    widget.size_layer_dropdown.setCurrentText(image.name)
    widget._start_tracking("points")

    # the source is in different units than the tracks: z in world units already
    source = viewer.add_points(
        np.array([[0.0, 4.0, 10.0, 5.0]]), scale=[1.0, 1.0, 1.0, 3.0], name="src"
    )
    copy_widget = CopyFromSourceWidget(viewer)
    copy_widget.source_layer_dropdown.setCurrentText("src")
    copy_widget.chain_btn.setChecked(True)

    class _Event:
        position = tuple(source.data_to_world(source.data[0]))

    copy_widget._copy_point(source, _Event())

    tracks_viewer = TracksViewer.get_instance(viewer)
    (node,) = tracks_viewer.tracks.graph_solution.node_ids()
    points = tracks_viewer.tracking_layers.points_layer
    np.testing.assert_allclose(
        points.data_to_world(points.data[0]), source.data_to_world(source.data[0])
    )
    # stored in pixels: world [4, 10, 15] / scale [2, 1, 3]
    np.testing.assert_allclose(tracks_viewer.tracks.get_position(node), [2, 10, 5])


# ---------------------------------------------------------------------------
# Export to geff and csv, import again
# ---------------------------------------------------------------------------


def _import_geff(qtbot, geff_dir: Path, seg_path: Path | None) -> ImportDialog:
    dialog = ImportDialog(import_type="geff")
    qtbot.addWidget(dialog)
    dialog.import_widget._load_geff(geff_dir)
    assert dialog.import_widget.root is not None
    if seg_path is not None:
        seg_widget = dialog.segmentation_widget
        seg_widget.external_segmentation_radio.setChecked(True)
        seg_widget.segmentation_widget.image_path_line.setText(str(seg_path))
        seg_widget.segmentation_widget.seg_path_updated.emit()
        # labels are node ids, there is no seg_id property to map
        dialog.prop_map_widget.mapping_widgets["seg_id"].setCurrentText("None")
        dialog.prop_map_widget._update_props_left()
    return dialog


def _import_csv(qtbot, csv_path: Path, seg_path: Path | None) -> ImportDialog:
    dialog = ImportDialog(import_type="csv")
    qtbot.addWidget(dialog)
    dialog.import_widget._load_csv(csv_path)
    assert dialog.import_widget.df is not None
    dialog.dimension_widget.radio_3D.setChecked(True)
    if seg_path is not None:
        seg_widget = dialog.segmentation_widget
        seg_widget.external_segmentation_radio.setChecked(True)
        seg_widget.segmentation_widget.image_path_line.setText(str(seg_path))
        seg_widget.segmentation_widget.valid = True
        seg_widget.segmentation_widget.seg_path_updated.emit()
        dialog.prop_map_widget.mapping_widgets["seg_id"].setCurrentText("id")
    return dialog


@pytest.mark.parametrize("external_seg", [False, True])
def test_geff_round_trip_retrieves_the_scale(qtbot, tmp_path, external_seg):
    if external_seg:
        tracks = _points_tracks("pixel")
        seg_path = _save_label_seg(tmp_path / "seg.zarr")
    else:
        tracks = _tracks_from_labels(_segmentation(), SCALE)
        seg_path = None
    export_to_geff(tracks, tmp_path / "tracks.zarr", save_segmentation=False)

    dialog = _import_geff(qtbot, tmp_path / "tracks.zarr", seg_path)
    if external_seg:
        # the scale widget is prefilled with the scale the tracks were saved with
        assert dialog.scale_widget.get_scale() == SCALE
    dialog._finish()

    imported = dialog.tracks
    assert imported.scale == SCALE
    assert imported.position_units == "pixel"
    for node, centroid in _pixel_centroids().items():
        np.testing.assert_allclose(imported.get_position(node), centroid)
    _assert_areas_in_world_units(imported, VOXEL_VOLUME)


@pytest.mark.parametrize("external_seg", [False, True])
def test_csv_round_trip_retrieves_the_scale(qtbot, tmp_path, external_seg):
    tracks = _tracks_from_labels(_segmentation(), SCALE)
    export_to_csv(tracks, tmp_path / "tracks.csv")
    seg_path = None
    if external_seg:
        seg_path = tmp_path / "seg.tif"
        tifffile.imwrite(seg_path, np.asarray(tracks.segmentation))

    dialog = _import_csv(qtbot, tmp_path / "tracks.csv", seg_path)
    assert dialog.incl_z
    if external_seg:
        # the scale widget is prefilled from the scale columns
        assert dialog.scale_widget.get_scale() == SCALE
    dialog._finish()

    imported = dialog.tracks
    assert imported.scale == SCALE
    assert imported.position_units == "pixel"
    for node, centroid in _pixel_centroids().items():
        np.testing.assert_allclose(imported.get_position(node), centroid)
    if external_seg:
        _assert_areas_in_world_units(imported, VOXEL_VOLUME)


# ---------------------------------------------------------------------------
# Geffs that already hold world coordinates
# ---------------------------------------------------------------------------


def _edit_geff_attrs(geff_group: Path, edit) -> None:
    root = zarr.open_group(geff_group, mode="r+")
    attrs = dict(root.attrs["geff"])
    edit(attrs)
    root.attrs["geff"] = attrs


def _as_v220_geff(attrs: dict) -> None:
    """A geff written by funtracks 2.2: versioned, world positions, but no record of
    position_units."""
    attrs["extra"]["funtracks"].pop("position_units")


def _as_unversioned_geff(attrs: dict) -> None:
    """A geff written before funtracks versioned them: world positions, with the
    segmentation scale written (mislabeled) into the axes."""
    attrs["extra"]["funtracks"].pop("position_units")
    attrs["extra"]["funtracks"].pop("version")
    attrs["extra"]["tracksdata"].pop("scale")
    for axis, scale in zip(attrs["axes"], SCALE, strict=True):
        axis["scale"] = scale


@pytest.mark.parametrize(
    "make_legacy",
    [None, _as_v220_geff, _as_unversioned_geff],
    ids=["position_units_world", "v2.2.0", "unversioned"],
)
@pytest.mark.parametrize("external_seg", [False, True])
def test_world_coordinate_geff_is_displayed_correctly(
    make_napari_viewer, qtbot, tmp_path, make_legacy, external_seg
):
    if external_seg:
        tracks = _points_tracks("world")
        seg_path = _save_label_seg(tmp_path / "seg.zarr")
    else:
        tracks = _world_tracks()
        seg_path = None
    export_to_geff(tracks, tmp_path / "tracks.zarr", save_segmentation=False)
    geff_group = tmp_path / "tracks.zarr" / "tracks.geff"
    if make_legacy is not None:
        _edit_geff_attrs(geff_group, make_legacy)

    dialog = _import_geff(qtbot, tmp_path / "tracks.zarr", seg_path)
    if external_seg:
        # the segmentation scale, even where the geff axes carry none
        assert dialog.scale_widget.get_scale() == SCALE
    dialog._finish()

    imported = dialog.tracks
    assert imported.position_units == "world"
    assert imported.scale == SCALE
    assert imported.position_scale is None
    for node, centroid in _pixel_centroids().items():
        np.testing.assert_allclose(
            imported.get_position(node), centroid * np.asarray(SCALE[1:])
        )
    _assert_areas_in_world_units(imported, VOXEL_VOLUME)

    viewer = make_napari_viewer()
    tracks_viewer = _show(viewer, imported)
    layers = tracks_viewer.tracking_layers
    # the positions are scaled already, so their layers must not scale them again
    for layer in (layers.points_layer, layers.tracks_layer):
        np.testing.assert_allclose(layer.scale, [1.0] * 4)
    _assert_displayed_in_world_units(tracks_viewer, SCALE)


def test_sql_round_trip_keeps_the_position_units(tmp_path):
    tracks = _world_tracks()
    write_tracks_to_sql(tracks, tmp_path / "tracks.db")
    reopened = tracks_from_sql(tmp_path / "tracks.db")
    assert reopened.position_units == "world"
    assert reopened.scale == SCALE


def test_sql_written_before_position_units_holds_world_positions(tmp_path):
    """nTE databases from before position_units hold world positions, like the
    funtracks of the time stored them."""
    write_tracks_to_sql(_world_tracks(), tmp_path / "tracks.db")

    graph = td.graph.SQLGraph(drivername="sqlite", database=str(tmp_path / "tracks.db"))
    described = dict(graph.metadata[META_KEY])
    described.pop("position_units")
    graph.metadata[META_KEY] = described
    del graph

    assert tracks_from_sql(tmp_path / "tracks.db").position_units == "world"


# ---------------------------------------------------------------------------
# Centering, in the main viewer and the orthogonal views
# ---------------------------------------------------------------------------


@pytest.mark.parametrize("units", ["pixel", "world"])
def test_centering_uses_world_coordinates(make_napari_viewer, qtbot, units):
    viewer = make_napari_viewer()
    ortho_manager = initialize_ortho_views(viewer)
    ortho_manager.show()
    qtbot.waitUntil(lambda: ortho_manager.is_shown(), timeout=2000)

    tracks = (
        _tracks_from_labels(_segmentation(), SCALE)
        if units == "pixel"
        else _world_tracks()
    )
    tracks_viewer = _show(viewer, tracks)
    qtbot.wait(50)

    right = ortho_manager.right_widget.vm_container.viewer_model
    bottom = ortho_manager.bottom_widget.vm_container.viewer_model

    for node, centroid in _pixel_centroids().items():
        world = [tracks.get_time(node), *(centroid * np.asarray(SCALE[1:]))]
        tracks_viewer.center_on_node(node)
        qtbot.wait(50)

        for model in (viewer, right, bottom):
            _assert_point_at(model, world, grid=viewer)

        # the node is on screen: in slice, and within the visible camera range
        points = tracks_viewer.tracking_layers.points_layer
        assert points.node_index_dict[node] in _visible_point_indices(points)
        min_y, max_y, min_x, max_x = (
            tracks_viewer.tracking_layers._visible_world_range()
        )
        assert min_y < world[2] < max_y
        assert min_x < world[3] < max_x

    ortho_manager.cleanup()
    qtbot.wait(50)


def _assert_point_at(model, world, grid=None) -> None:
    """dims.point is at the world location, up to the slider grid.

    napari snaps dims.point to the slider steps, which are the voxel size of the
    segmentation, so a centroid between two slices lands on one of them. The
    orthogonal views receive the point the main viewer snapped to, so pass the main
    viewer as ``grid`` for them.
    """
    grid = model if grid is None else grid
    point = np.asarray(model.dims.point, dtype=float)
    steps = np.asarray([r.step for r in grid.dims.range], dtype=float)
    assert np.all(np.abs(point - np.asarray(world)) <= steps / 2 + 1e-6), (
        f"dims.point {tuple(point)} is not at {tuple(world)} (steps {tuple(steps)})"
    )


def _visible_point_indices(layer: napari.layers.Points) -> np.ndarray:
    try:
        return layer._view_indices
    except AttributeError:  # napari < 0.9
        return layer._indices_view


# ---------------------------------------------------------------------------
# Changing the scale in the scale widget
# ---------------------------------------------------------------------------


@pytest.mark.parametrize("units", ["pixel", "world"])
def test_changing_the_scale_updates_tracks_features_and_all_views(
    make_napari_viewer, qtbot, units
):
    viewer = make_napari_viewer()
    ortho_manager = initialize_ortho_views(viewer)
    ortho_manager.show()
    qtbot.waitUntil(lambda: ortho_manager.is_shown(), timeout=2000)

    tracks = (
        _tracks_from_labels(_segmentation(), SCALE)
        if units == "pixel"
        else _world_tracks()
    )
    tracks_viewer = _show(viewer, tracks)
    tracks_viewer.tree_widget_present = True  # keep the table dataframe up to date
    tracks_viewer.update_track_df(initialization=False, refresh_view=True)
    qtbot.wait(50)

    combined = FeatureScaleWidget(viewer)
    widget = combined.scale_widget
    assert widget.get_scale() == SCALE

    new_scale = [1.0, 0.5, 4.0, 1.0]
    widget.z_spin_box.setValue(new_scale[1])
    widget.y_spin_box.setValue(new_scale[2])
    widget.x_spin_box.setValue(new_scale[3])
    widget.confirm_scale_btn.click()
    qtbot.wait(50)

    assert tracks.scale == new_scale
    _assert_areas_in_world_units(tracks, 0.5 * 4.0 * 1.0)

    # every view shows the nodes on top of their labels in the new world units
    _assert_displayed_in_world_units(tracks_viewer, new_scale)
    layers = tracks_viewer.tracking_layers
    expected_points_scale = new_scale if units == "pixel" else [1.0] * 4
    np.testing.assert_allclose(layers.points_layer.scale, expected_points_scale)
    np.testing.assert_allclose(layers.tracks_layer.scale, expected_points_scale)

    for side in (ortho_manager.right_widget, ortho_manager.bottom_widget):
        model = side.vm_container.viewer_model
        ortho_points = next(
            layer for layer in model.layers if layer.name == layers.points_layer.name
        )
        ortho_seg = next(
            layer for layer in model.layers if layer.name == layers.seg_layer.name
        )
        np.testing.assert_allclose(ortho_seg.scale, new_scale)
        np.testing.assert_allclose(ortho_points.scale, expected_points_scale)
        np.testing.assert_allclose(ortho_points.data, layers.points_layer.data)

    # the table / tree view show positions in the new world units
    df = tracks_viewer.track_df
    for node, centroid in _pixel_centroids().items():
        row = df[df["node_id"] == node].iloc[0]
        np.testing.assert_allclose(
            [row["z"], row["y"], row["x"]], centroid * np.asarray(new_scale[1:])
        )

    # and centering follows the new scale too
    node, centroid = next(iter(_pixel_centroids().items()))
    tracks_viewer.center_on_node(node)
    _assert_point_at(
        viewer, [tracks.get_time(node), *(centroid * np.asarray(new_scale[1:]))]
    )

    ortho_manager.cleanup()
    qtbot.wait(50)
