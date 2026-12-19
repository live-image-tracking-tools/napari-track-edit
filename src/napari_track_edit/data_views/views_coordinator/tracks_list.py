from __future__ import annotations

import logging
from collections.abc import Callable
from functools import partial
from pathlib import Path
from warnings import warn

from fonticon_fa6 import FA6S
from funtracks.data_model import Tracks
from funtracks.import_export import import_from_geff
from napari._qt.qt_resources import QColoredSVGIcon
from napari.utils.notifications import show_warning
from qtpy.QtCore import Signal
from qtpy.QtWidgets import (
    QAbstractItemView,
    QCheckBox,
    QComboBox,
    QDialog,
    QFileDialog,
    QGroupBox,
    QHBoxLayout,
    QLabel,
    QLineEdit,
    QListWidget,
    QListWidgetItem,
    QMessageBox,
    QPushButton,
    QVBoxLayout,
    QWidget,
)
from superqt.fonticon import icon as qticon

from napari_track_edit.download_progress import DownloadCancelled, download_progress
from napari_track_edit.example_data import sample_tracks_path, user_data_dir
from napari_track_edit.history.session import (
    HistorySession,
    load_annotator,
    load_logging_enabled,
    store_annotator,
    store_logging_enabled,
)
from napari_track_edit.import_export.geff_io import write_geff_over
from napari_track_edit.import_export.menus.export_dialog import ExportDialog
from napari_track_edit.import_export.menus.file_dialog_options import (
    load_dialog_options,
)
from napari_track_edit.import_export.menus.geff_import_utils import find_single_geff
from napari_track_edit.import_export.menus.import_dialog import (
    ImportDialog,
)
from napari_track_edit.import_export.sql_io import (
    SQL_SUFFIX,
    is_sql_backed,
    sql_database_path,
    tracks_from_sql,
)

logger = logging.getLogger(__name__)

GEFF_SUFFIX = ".geff"

SQL_LOAD_OPTION = "SQL database"


def default_save_dir() -> Path:
    """Directory the save path starts in.

    The same platformdirs location the sample data is downloaded to, so that saved
    tracks land somewhere the application already owns rather than in the
    user's home directory.
    """
    return user_data_dir()


class TracksButton(QWidget):
    # https://doc.qt.io/qt-5/qlistwidget.html#setItemWidget
    # I think this means if we want static buttons we can just make the row here
    # but if we want to change the buttons we need to do something more complex
    # Columns: tracks name, save, export, delete buttons
    def __init__(self, tracks: Tracks, name: str):
        super().__init__()
        self.tracks = tracks
        # The history log of these tracks, set by TracksList.add_tracks
        self.history: HistorySession | None = None
        self.name = QLabel(name)
        self.name.setFixedHeight(20)
        delete_icon = QColoredSVGIcon.from_resources("delete").colored("white")
        self.delete = QPushButton(icon=delete_icon)
        self.delete.setFixedSize(20, 20)
        self.delete.setToolTip("Remove track result")
        save_icon = qticon(FA6S.floppy_disk, color="white")
        self.save = QPushButton(icon=save_icon)
        self.save.setToolTip("Save tracks")
        self.save.setFixedSize(20, 20)
        export_icon = qticon(FA6S.file_export, color="white")
        self.export = QPushButton(icon=export_icon)
        self.export.setFixedSize(20, 20)
        self.export.setToolTip("Export tracks to CSV, geff or a SQL database")
        layout = QHBoxLayout()
        layout.setSpacing(10)
        layout.addWidget(self.name)
        layout.addWidget(self.save)
        layout.addWidget(self.export)
        layout.addWidget(self.delete)
        self.setLayout(layout)

    def sizeHint(self):
        hint = super().sizeHint()
        hint.setHeight(30)
        return hint


class TracksList(QGroupBox):
    """Widget for holding in-memory Tracks. Emits a view_tracks signal whenever
    tracks are selected in the list, useful for telling the TracksViewer to display the
    selected tracks.
    """

    view_tracks = Signal(Tracks, str)
    request_node_colormap = Signal()

    tracks_cleared = Signal()
    """Emitted when the last tracks are removed from the list, so that the views
    can stop showing a tracks object the application no longer holds."""

    tracks_saved = Signal(object, Path)
    """Emitted after tracks are saved to disk. Arguments: (tracks, path).
    Dependent applications can connect to this signal to save additional
    data (e.g. application-specific settings) alongside the tracks.

    The path is the geff store the tracks were written to. A geff is a zarr
    directory, and writing one only replaces geff-controlled groups, so
    listeners should write their own data *inside* this path: it survives the
    tracks being saved again over the same store."""

    tracks_loaded = Signal(object, Path)
    """Emitted after tracks are loaded from disk. Arguments: (tracks, path).
    Dependent applications can connect to this signal to load additional
    data (e.g. application-specific settings) from the same location.

    The path is the geff store the tracks were read from, matching what
    tracks_saved reports for the same tracks, so data written inside it by a
    tracks_saved listener is found here. It is never a container a geff merely
    happened to be found inside.

    The exception is a CSV import, which reports the .csv file. Listeners should
    tolerate a file as well as a directory."""

    def __init__(self):
        super().__init__(title="Results List")

        self.node_colormap = None
        self._last_load_dir: Path | None = (
            None  # explicit, because Ubuntu does not remember
        )

        # Where the save button writes to. Auto-filled, but the user can point
        # it anywhere; edits last for the session. The label and browse button
        # sit above the directory field so that the path, which is long, gets
        # the full width of the dock.
        self._save_name_edited = False

        # The open history logs, one per row. Kept here rather than read from the
        # rows, because the rows' Qt objects may already be gone when the viewer
        # closes and the logs are ended.
        self._history_sessions: list[HistorySession] = []

        self.save_browse_button = QPushButton("Browse")
        self.save_browse_button.setAutoDefault(0)
        self.save_browse_button.clicked.connect(self._browse_save_dir)

        save_dir_header = QHBoxLayout()
        save_dir_header.addWidget(QLabel("Save directory:"))
        save_dir_header.addStretch()
        save_dir_header.addWidget(self.save_browse_button)

        self.save_dir_line = QLineEdit(str(default_save_dir()))

        # The .geff suffix is shown as a fixed label rather than being typed,
        # so the user cannot omit or misspell it. save_path() adds it back.
        self.save_name_line = QLineEdit()
        self.save_name_line.textEdited.connect(self._on_save_name_edited)

        save_name_row = QHBoxLayout()
        save_name_row.addWidget(QLabel("Save filename:"))
        save_name_row.addWidget(self.save_name_line)
        save_name_row.addWidget(QLabel(GEFF_SUFFIX))

        # Shown only for tracks stored in a database, where the save fields above
        # are about taking a geff snapshot rather than about not losing work.
        self.on_disk_label = QLabel()
        self.on_disk_label.setWordWrap(True)
        self.on_disk_label.setVisible(False)

        # Who is editing, written to the history logs. Editable, so that people can
        # use a pseudonym instead of their OS username.
        self.annotator_line = QLineEdit(load_annotator())
        self.annotator_line.setToolTip(
            "Name written to the history log of every edit. Stored for next sessions."
        )
        self.annotator_line.editingFinished.connect(self._on_annotator_edited)
        self.logging_checkbox = QCheckBox("Log edits")
        self.logging_checkbox.setChecked(load_logging_enabled())
        self.logging_checkbox.setToolTip(
            "Write every edit to a history log. Edits made while this is off are not "
            "logged. Stored for next sessions."
        )
        self.logging_checkbox.toggled.connect(self._on_logging_toggled)
        annotator_row = QHBoxLayout()
        annotator_row.addWidget(QLabel("Annotator:"))
        annotator_row.addWidget(self.annotator_line)
        annotator_row.addWidget(self.logging_checkbox)

        # Where the edits of the selected tracks are logged
        self.history_label = QLabel()
        self.history_label.setWordWrap(True)
        self.history_label.setVisible(False)

        self.tracks_list = QListWidget()
        self.tracks_list.setSelectionMode(
            QAbstractItemView.SelectionMode.SingleSelection
        )
        self.tracks_list.itemSelectionChanged.connect(self._selection_changed)

        load_menu = QHBoxLayout()
        self.dropdown_menu = QComboBox()
        self.dropdown_menu.addItems(
            [
                "Tracks (geff)",
                SQL_LOAD_OPTION,
                "External tracks from CSV",
                "External tracks from geff",
            ]
        )

        load_button = QPushButton("Load")
        load_button.clicked.connect(self.load_tracks)

        load_menu.addWidget(self.dropdown_menu)
        load_menu.addWidget(load_button)

        layout = QVBoxLayout()
        layout.addLayout(save_dir_header)
        layout.addWidget(self.save_dir_line)
        layout.addLayout(save_name_row)
        layout.addWidget(self.on_disk_label)
        layout.addLayout(annotator_row)
        layout.addWidget(self.history_label)
        layout.addWidget(self.tracks_list)
        layout.addLayout(load_menu)
        self.setLayout(layout)

    def _load_tracks(
        self, import_type: str, path: Path | None = None
    ) -> tuple[Tracks, str, Path | None] | None:
        """Load externally generated tracks (CSV or geff) via the import dialog.

        Args:
            import_type (str): either 'geff' or 'csv'
            path (Path | None): For a geff, a path to fill into the dialog
                instead of leaving the user to browse for it.

        Returns (tracks, name, path), where the path may be None because the
        import dialog does not always know the file the tracks came from.
        """
        dialog = ImportDialog(import_type, start_dir=self._load_start_dir())
        if path is not None and import_type == "geff":
            dialog.import_widget.set_path(path)
        accepted = dialog.exec_() == QDialog.Accepted
        # Remember where the user browsed to even if the import failed or was
        # cancelled, like the other load routes do.
        picked = dialog.import_widget.picked_path
        if picked is not None:
            self._last_load_dir = picked.parent
        if not accepted or dialog.tracks is None:
            return None
        return dialog.tracks, dialog.name, dialog.source_path

    def _load_start_dir(self) -> str:
        """Folder a load dialog opens in: where the last load came from, else
        the save directory, else the default save directory."""
        if self._last_load_dir is not None and self._last_load_dir.is_dir():
            return str(self._last_load_dir)
        save_dir = Path(self.save_dir_line.text())
        return str(save_dir if save_dir.is_dir() else default_save_dir())

    def _browse_save_dir(self) -> None:
        """Let the user pick the directory that saved tracks are written to."""
        directory = QFileDialog.getExistingDirectory(
            self, "Select save directory", self.save_dir_line.text()
        )
        if directory:
            self.save_dir_line.setText(directory)

    def _confirm_overwrite(self, path: Path) -> bool:
        """Ask before replacing something already at the save path.

        Saving no longer goes through a file dialog, so this is the only thing
        standing between a stray click and an overwritten store.
        """
        answer = QMessageBox.question(
            self,
            "Replace existing tracks?",
            f"{path} already exists. Replace it?",
            QMessageBox.Yes | QMessageBox.No,
            QMessageBox.No,
        )
        return answer == QMessageBox.Yes

    def _on_save_name_edited(self) -> None:
        """Stop auto-filling the name once the user has typed their own.

        Connected to textEdited rather than textChanged, so that the
        programmatic setText in _update_save_name does not count as an edit.
        """
        self._save_name_edited = True

    def _update_save_name(self, name: str) -> None:
        """Point the save name at the given tracks, unless the user renamed it.

        Names in the list are not unique, so this only ever changes the name
        field: the directory stays put, and a collision shows up as a visible
        name the user can edit rather than silently redirecting the save.

        The name is shown without its .geff suffix, which the UI displays as a
        fixed label beside the field.
        """
        if not self._save_name_edited:
            self.save_name_line.setText(name.removesuffix(GEFF_SUFFIX))

    def save_path(self) -> Path | None:
        """The geff store that the save button writes to.

        Combines the save directory with the filename and re-attaches the
        .geff suffix that the UI shows as a fixed label. Returns None if
        either field is blank.
        """
        directory = self.save_dir_line.text().strip()
        name = self.save_name_line.text().strip().removesuffix(GEFF_SUFFIX)
        if not directory or not name:
            return None
        return Path(directory) / f"{name}{GEFF_SUFFIX}"

    def _selection_changed(self):
        selected = self.tracks_list.selectedItems()
        # Updated even with nothing selected: removing the last database-backed
        # row would otherwise leave the note up, still claiming edits are being
        # written to a database that is no longer open.
        self._update_on_disk_label(
            self.tracks_list.itemWidget(selected[0]).tracks if selected else None
        )
        self._update_history_label()
        if selected:
            tracks_button = self.tracks_list.itemWidget(selected[0])
            name = tracks_button.name.text()
            self._update_save_name(name)
            self.view_tracks.emit(tracks_button.tracks, name)

    def _update_on_disk_label(self, tracks: Tracks | None) -> None:
        """Say so when the selected tracks are already stored in a database.

        Saving still writes a geff for every backend, so without this the save
        fields read as the only thing standing between the user and lost work,
        which for a database-backed session is not true.

        Args:
            tracks (Tracks | None): The tracks now selected, or None if the
                selection was cleared.
        """
        database = (
            sql_database_path(tracks)
            if tracks is not None and is_sql_backed(tracks)
            else None
        )
        if database is None:
            self.on_disk_label.setVisible(False)
            return
        self.on_disk_label.setText(
            f"<i>Stored in <b>{database}</b> and saved there as you edit. "
            f"Saving writes a separate geff snapshot.</i>"
        )
        self.on_disk_label.setVisible(True)

    def _update_history_label(self) -> None:
        """Show where the edits of the selected tracks are logged."""
        selected = self.tracks_list.selectedItems()
        history = self.tracks_list.itemWidget(selected[0]).history if selected else None
        if history is None:
            self.history_label.setVisible(False)
            return
        self.history_label.setText(f"<i>History log: {history.log_path or 'off'}</i>")
        self.history_label.setVisible(True)

    def _on_annotator_edited(self) -> None:
        """Store the new annotator name and log it for every open tracks object."""
        name = self.annotator_line.text().strip()
        if not name:
            # An empty name would make the log useless for auditing
            self.annotator_line.setText(load_annotator())
            return
        if name == load_annotator():
            # editingFinished also fires when the field loses focus unchanged
            return
        store_annotator(name)
        for history in self._history_sessions:
            history.set_annotator(name)

    def _on_logging_toggled(self, enabled: bool) -> None:
        """Store the choice and switch the history logs of all tracks on or off."""
        store_logging_enabled(enabled)
        for history in self._history_sessions:
            try:
                history.set_enabled(enabled)
            except Exception as e:  # noqa: BLE001 - logging must never block editing
                logger.exception("Could not switch the history log")
                show_warning(f"Could not switch the history log: {e}")
        self._update_history_label()

    def close_history(self) -> None:
        """Finish the history logs of all tracks, e.g. when the viewer closes."""
        for history in self._history_sessions:
            history.close()
        self._history_sessions.clear()

    def _close_row_history(self, row: TracksButton) -> None:
        if row.history is None:
            return
        row.history.close()
        if row.history in self._history_sessions:  # not if close_history ran
            self._history_sessions.remove(row.history)
        row.history = None

    def _start_history(
        self, row: TracksButton, name: str, source_path: Path | None
    ) -> None:
        # The stored name, not the field: the field may hold an unconfirmed edit
        try:
            row.history = HistorySession(
                row.tracks,
                name,
                source_path,
                annotator=load_annotator(),
                enabled=self.logging_checkbox.isChecked(),
            )
        except Exception as e:  # noqa: BLE001 - logging must never block loading
            logger.exception("Could not start the history log of %s", name)
            show_warning(f"Edits of {name!r} are not logged: {e}")
            row.history = None
            return
        self._history_sessions.append(row.history)

    def add_tracks(
        self,
        tracks: Tracks,
        name: str,
        select=True,
        source_path: Path | None = None,
    ):
        """Add tracks to the list and optionally select them. Will make a new
        row in the list UI representing the given tracks.

        Accepts any Tracks object directly.

        Note: selecting the tracks will also emit the selection changed event on
        the list.

        Args:
            tracks (Tracks): the tracks object to add to the results list.
            name (str): the name of the tracks to display
            select (bool, optional): Whether or not to select the new tracks item in the
                list (and thus display it in the tracks viewer). Defaults to True.
            source_path (Path | None, optional): The file the tracks were loaded
                from. Their history log is written next to it. Defaults to None.
        """
        item = QListWidgetItem(self.tracks_list)
        tracks_row = TracksButton(tracks, name)
        self._start_history(tracks_row, name, source_path)
        self.tracks_list.setItemWidget(item, tracks_row)
        item.setSizeHint(tracks_row.minimumSizeHint())
        self.tracks_list.addItem(item)
        tracks_row.delete.clicked.connect(partial(self.remove_tracks, item))
        tracks_row.export.clicked.connect(partial(self.show_export_dialog, item))
        tracks_row.save.clicked.connect(partial(self.save_tracks, item))
        if select:
            self.tracks_list.setCurrentRow(len(self.tracks_list) - 1)

    def show_export_dialog(self, item: QListWidgetItem) -> None:
        """Prompt user to choose export format (csv, geff or SQL database), then
        export the tracks object from the list accordingly.
        You must pass the list item that represents the tracks, not the tracks object
        itself.

        Exporting to a database can also switch the session over to it, in which
        case the dialog hands back a new tracks object and the row is repointed
        at it.

        Args:
            item (QListWidgetItem):  The list item containing the TracksButton that
                represents a set of tracks.
        """

        widget: TracksButton = self.tracks_list.itemWidget(item)
        tracks: Tracks = widget.tracks
        name: str = widget.name.text()
        self.request_node_colormap.emit()
        node_colormap = self.node_colormap

        result = ExportDialog.show_export_dialog(
            self, tracks=tracks, name=name, node_colormap=node_colormap
        )
        if isinstance(result, Tracks):
            self._replace_tracks(item, result)

    def _replace_tracks(self, item: QListWidgetItem, tracks: Tracks) -> None:
        """Point a row at a different tracks object and redisplay it.

        Re-selecting is what makes the swap visible: it drives _selection_changed,
        which re-emits view_tracks, which has TracksViewer rebuild the layers and
        the tree against the new graph.

        Args:
            item (QListWidgetItem): The row to repoint.
            tracks (Tracks): The tracks it should now hold.
        """
        widget: TracksButton = self.tracks_list.itemWidget(item)
        widget.tracks = tracks
        if widget.history is not None:
            try:
                widget.history.replaced(tracks)
            except Exception as e:  # noqa: BLE001 - the export itself succeeded
                logger.exception("Could not continue the history log after exporting")
                show_warning(f"Edits from here on are not logged: {e}")
                self._close_row_history(widget)
        if self.tracks_list.currentItem() is item:
            # Already selected, so setCurrentItem would not emit anything.
            self._selection_changed()
        else:
            self.tracks_list.setCurrentItem(item)

    def save_tracks(self, item: QListWidgetItem):
        """Saves a tracks object from the list. You must pass the list item that
        represents the tracks, not the tracks object itself.

        Writes a geff store at the path shown in the save fields above the
        list, confirming first if something is already there.

        After saving, emits the tracks_saved signal with the geff store that
        was written, so that downstream code can save additional data inside
        it.

        Args:
            item (QListWidgetItem): The list item to save. This list item
                contains the TracksButton that represents a set of tracks.
        """
        saved_path = self.save_path()
        if saved_path is None:
            warn(
                "Cannot save without both a save directory and a filename.",
                stacklevel=2,
            )
            return
        if saved_path.exists() and not self._confirm_overwrite(saved_path):
            return

        widget: TracksButton = self.tracks_list.itemWidget(item)
        tracks: Tracks = widget.tracks
        saved_path.parent.mkdir(parents=True, exist_ok=True)
        write_geff_over(tracks, saved_path)
        if widget.history is not None:
            try:
                widget.history.saved(saved_path)
            except Exception as e:  # noqa: BLE001 - the save itself succeeded
                logger.exception("Could not continue the history log after saving")
                show_warning(f"Edits from here on are not logged: {e}")
                self._close_row_history(widget)
            self._update_history_label()
        self.tracks_saved.emit(tracks, saved_path)

    def remove_tracks(self, item: QListWidgetItem):
        """Remove a tracks object from the list. You must pass the list item that
        represents the tracks, not the tracks object itself.

        Args:
            item (QListWidgetItem): The list item to remove. This list item
                contains the TracksButton that represents a set of tracks.
        """
        widget: TracksButton = self.tracks_list.itemWidget(item)
        self._close_row_history(widget)
        row = self.tracks_list.indexFromItem(item).row()
        self.tracks_list.takeItem(row)
        if self.tracks_list.count() == 0:
            # An empty selection and an empty list are different states, and only
            # the second one means there is nothing left to show. Qt also drives
            # _selection_changed only when the removed row happened to be the
            # selected one, so the emptying cannot be picked up from there.
            self.tracks_cleared.emit()

    def load_tracks(self):
        """Load tracks from disk, depending on the choice in the dropdown menu.

        Each loader returns the loaded tracks along with the name to display and
        the path they came from, or None if the user cancelled or the load
        failed. Adding the tracks to the list and announcing them via
        tracks_loaded happens here, so every load route behaves the same way.
        """
        selection = self.dropdown_menu.currentText()
        if selection == "Tracks (geff)":
            result = self.load_internal_tracks()
        elif selection == SQL_LOAD_OPTION:
            result = self.load_sql_tracks()
        elif selection == "External tracks from CSV":
            result = self._load_tracks(import_type="csv")
        elif selection == "External tracks from geff":
            result = self._load_tracks("geff")
        else:
            return
        self._add_loaded(result)

    def load_tracks_from_path(self, path: Path) -> None:
        """Load tracks from a geff path without asking for it, as for a path
        given on the command line.

        The path may be a geff store or a directory holding one. A geff that
        does not load as-is (no axes metadata, an external segmentation,
        non-standard property names) opens the geff import dialog with the path
        filled in, so the user can map it by hand.

        Args:
            path (Path): The geff store to load.
        """
        path = Path(path)
        try:
            result = self._load_from_path(path, import_from_geff)
        except Exception as e:  # noqa: BLE001 - the import dialog can still map it
            logger.info(
                "Could not load %s directly (%s), opening import dialog", path, e
            )
            result = self._load_tracks("geff", path)
        self._add_loaded(result)

    def _add_loaded(self, result: tuple[Tracks, str, Path | None] | None) -> None:
        """Add the result of a loader to the list and announce it.

        Args:
            result (tuple[Tracks, str, Path | None] | None): (tracks, name, path)
                as returned by the loaders, or None if nothing was loaded.
        """
        if result is None:
            return
        tracks, name, source_path = result
        self.add_tracks(tracks, name, select=True, source_path=source_path)
        if source_path is not None:
            self.tracks_loaded.emit(tracks, source_path)

    def load_sample_tracks(self, sample_name: str) -> None:
        """Load one of the example tracks (see SAMPLE_TRACKS), downloading it
        first if it is not present yet, and add it to the list.

        Args:
            sample_name (str): A key of SAMPLE_TRACKS
        """
        try:
            with download_progress(self, f"tracks of {sample_name}") as reporthook:
                geff_dir = sample_tracks_path(sample_name, reporthook)
                tracks = import_from_geff(geff_dir)
        except DownloadCancelled:
            return
        except Exception as e:  # noqa: BLE001 - surfaced to the user in a dialog
            QMessageBox.critical(
                self, "Error", f"Failed to load example {sample_name}: {e}"
            )
            return
        self.add_tracks(tracks, sample_name, select=True, source_path=geff_dir)
        self.tracks_loaded.emit(tracks, geff_dir)

    def _load_from_dialog(
        self,
        loader: Callable[[Path], Tracks],
        resolve: Callable[[Path], Path] | None = None,
    ) -> tuple[Tracks, str, Path] | None:
        """Ask the user for a directory and load tracks from it with `loader`.

        The name shown in the list comes from the directory the user picked.

        Args:
            loader (Callable[[Path], Tracks]): Reads tracks from a path.
            resolve (Callable[[Path], Path] | None): Maps the picked directory to
                the path to load, e.g. ``find_single_geff`` to load the geff store
                inside it. That path is also the one reported, so listeners of
                ``tracks_loaded`` get the store that was read. None loads the
                picked directory itself. Raises ValueError if nothing loadable is
                found, which is reported to the user as a warning.

        Returns:
            tuple[Tracks, str, Path] | None: (tracks, name, path), or None if the
                user cancelled or the directory did not contain loadable tracks.
        """
        # A fresh dialog each time: a reused native dialog (seen on Ubuntu) opens
        # where it was pointed the previous time, ignoring setDirectory.
        dir_str = QFileDialog.getExistingDirectory(
            self,
            "Select tracks directory",
            self._load_start_dir(),
            load_dialog_options(directories=True),
        )
        if not dir_str:
            return None
        directory = Path(dir_str)
        self._last_load_dir = directory.parent
        try:
            return self._load_from_path(directory, loader, resolve)
        except (ValueError, FileNotFoundError) as e:
            warn(f"Could not load tracks from {directory}: {e}", stacklevel=2)
            return None

    @staticmethod
    def _load_from_path(
        directory: Path,
        loader: Callable[[Path], Tracks],
        resolve: Callable[[Path], Path] | None = None,
    ) -> tuple[Tracks, str, Path]:
        """Load tracks from `directory` with `loader`, letting errors propagate.

        Args:
            directory (Path): The directory the user picked or gave.
            loader (Callable[[Path], Tracks]): Reads tracks from a path.
            resolve (Callable[[Path], Path] | None): Maps `directory` to the path
                to load and report, see _load_from_dialog. None uses `directory`.

        Returns:
            tuple[Tracks, str, Path]: (tracks, name, path), with the name taken
                from `directory` and path the one that was loaded.
        """
        path = directory if resolve is None else resolve(directory)
        return loader(path), directory.stem, path

    def load_internal_tracks(self) -> tuple[Tracks, str, Path] | None:
        """Load tracks saved in internal format. The user selects the GEFF
        store (the path written by :func:`write_to_geff`), or a directory
        holding exactly one, in which case that store is reported as loaded.
        """
        return self._load_from_dialog(import_from_geff, resolve=find_single_geff)

    def load_sql_tracks(self) -> tuple[Tracks, str, Path] | None:
        """Open an existing tracks database.

        The database is opened in place rather than read into memory, so from
        here on every edit is written to that file as it is made. Cannot go
        through _load_from_dialog, which asks for a directory: a database is a
        single file.

        A database that records no scale loads without one, exactly as loading a
        geff does - tracks with no scale are an ordinary state throughout the
        application, so this is not worth interrupting the load to ask about.
        """
        path_str, _ = QFileDialog.getOpenFileName(
            self,
            "Open tracks database",
            self._load_start_dir(),
            f"SQLite database (*{SQL_SUFFIX});;All files (*)",
            options=load_dialog_options(),
        )
        if not path_str:
            return None
        path = Path(path_str)
        self._last_load_dir = path.parent

        try:
            tracks = tracks_from_sql(path)
        except Exception as e:  # noqa: BLE001 - any driver error means "not loadable"
            warn(f"Could not load tracks from {path}: {e}", stacklevel=2)
            return None
        return tracks, path.stem, path
