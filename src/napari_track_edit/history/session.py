"""The history log of one tracks object in the tracks list.

Wraps funtracks' HistoryRecorder with what NTE decides: where the log goes, who the
annotator is, and starting a new log after a save. Every edit, undo and redo of the
tracks is recorded; see the funtracks history log docs for the file format.
"""

from __future__ import annotations

import getpass
import logging
from pathlib import Path
from typing import TYPE_CHECKING

from funtracks.history import HistoryRecorder
from napari.utils.notifications import show_warning
from qtpy.QtCore import QSettings

from napari_track_edit.history.paths import (
    fallback_dir,
    is_writable,
    new_log_path,
    sidecar_dir,
)
from napari_track_edit.import_export.sql_io import is_sql_backed, sql_database_path

if TYPE_CHECKING:
    from funtracks.data_model import Tracks

_ANNOTATOR_KEY = "history/annotator"
_ENABLED_KEY = "history/enabled"


def _settings() -> QSettings:
    return QSettings("napari-track-edit", "napari-track-edit")


def default_annotator() -> str:
    """The OS username, or "unknown" if it cannot be determined."""
    try:
        return getpass.getuser()
    except (OSError, KeyError, ImportError):  # no user name found (ImportError: no pwd)
        return "unknown"


def load_annotator() -> str:
    """The annotator name from the settings, defaulting to the OS username."""
    name = _settings().value(_ANNOTATOR_KEY, "", type=str)
    return name or default_annotator()


def store_annotator(name: str) -> None:
    """Remember the annotator name for the next sessions."""
    _settings().setValue(_ANNOTATOR_KEY, name)


def load_logging_enabled() -> bool:
    """Whether edits are logged, from the settings. On by default."""
    return _settings().value(_ENABLED_KEY, True, type=bool)


def store_logging_enabled(enabled: bool) -> None:
    """Remember whether edits are logged, for the next sessions."""
    _settings().setValue(_ENABLED_KEY, enabled)


class _NotifyHandler(logging.Handler):
    """Show warnings of the funtracks recorder in napari, since the user would
    otherwise not notice that recording stopped."""

    def emit(self, record: logging.LogRecord) -> None:
        show_warning(record.getMessage())


def _install_notify_handler() -> None:
    funtracks_logger = logging.getLogger("funtracks.history.recorder")
    if not any(isinstance(h, _NotifyHandler) for h in funtracks_logger.handlers):
        funtracks_logger.addHandler(_NotifyHandler(level=logging.WARNING))


class HistorySession:
    """Record the edits of one tracks object to a history log.

    The log goes next to the file the tracks came from (a database-backed tracks
    object always logs next to its database), or to the fallback directory if there
    is no such file or it cannot be written. The log file is only created at the first
    edit. While logging is switched off there is no log.

    Args:
        tracks (Tracks): The tracks to record.
        name (str): The name shown in the tracks list, used to name fallback logs.
        source_path (Path | None): The file the tracks were loaded from, if any.
        annotator (str): Who is editing.
        enabled (bool): Whether to log. Defaults to True.
    """

    def __init__(
        self,
        tracks: Tracks,
        name: str,
        source_path: Path | None,
        annotator: str,
        enabled: bool = True,
    ):
        _install_notify_handler()
        self._name = name
        self._annotator = annotator
        self._previous_log: Path | None = None
        self._bind(tracks, source_path)
        self._recorder: HistoryRecorder | None = None
        self.set_enabled(enabled)

    @property
    def log_path(self) -> Path | None:
        """The log file of the current session (created at its first edit), or None
        while logging is off."""
        return self._recorder.path if self._recorder is not None else None

    def set_annotator(self, name: str) -> None:
        """Record that a different person continues editing from here on."""
        self._annotator = name
        if self._recorder is not None:
            self._recorder.set_annotator(name)

    def set_enabled(self, enabled: bool) -> None:
        """Switch logging on or off.

        Switching off ends the log. Switching on starts a new log, with the current
        state as its baseline: edits made while logging was off are in no log.
        """
        if enabled and self._recorder is None:
            self._previous_log = None  # not a continuation: edits may be missing
            self._recorder = self._start(self._log_path_in(self._directory()))
        elif not enabled:
            self.close()
            self._recorder = None

    def saved(self, path: Path) -> None:
        """Record that the tracks were saved to the geff store at ``path``.

        Database-backed tracks keep logging next to their database, which is where
        the edits keep going. Otherwise the current log is closed and a new one starts
        next to the saved store, with the saved state as its baseline, so that every
        log replays onto its own baseline.

        Args:
            path (Path): The geff store the tracks were saved to.
        """
        if self._is_sql:
            if self._recorder is not None:
                self._recorder.mark_saved(path, self.log_path)
            return
        self._source = path
        self._roll_over(path)

    def replaced(self, tracks: Tracks) -> None:
        """Continue the log on ``tracks``, which replace the current tracks.

        Used after exporting the tracks to a database to keep editing there: the
        current log gets a ``save`` line for the database, and a new log starts next
        to it, linked to the current one.

        Args:
            tracks (Tracks): The tracks that replace the current ones.
        """
        self._bind(tracks, self._source)
        self._roll_over(self._source)

    def _bind(self, tracks: Tracks, source_path: Path | None) -> None:
        """Set the tracks; database-backed tracks always log next to the database."""
        self.tracks = tracks
        database = sql_database_path(tracks) if is_sql_backed(tracks) else None
        self._is_sql = database is not None
        self._source = database if database is not None else source_path

    def _roll_over(self, saved_to: Path) -> None:
        """End the log with a ``save`` line and start a new one from the current state."""
        if self._recorder is None:
            return
        # A session without edits leaves no file; link past it to the last real log
        old_log = self.log_path
        previous = old_log if old_log.exists() else self._previous_log
        next_log = self._log_path_in(self._directory())
        self._recorder.mark_saved(saved_to, next_log)
        self._recorder.close()
        self._previous_log = previous
        self._recorder = self._start(next_log)

    def close(self) -> None:
        """Finish the log. Safe to call more than once."""
        if self._recorder is not None:
            self._recorder.close()

    def _directory(self) -> Path | None:
        return sidecar_dir(self._source) if self._source is not None else None

    def _log_path_in(self, directory: Path | None) -> Path:
        if directory is not None and is_writable(directory):
            return new_log_path(directory, self._annotator)
        fallback = new_log_path(fallback_dir(), self._annotator, prefix=self._name)
        if directory is not None:
            show_warning(
                f"Cannot write the history log in {directory}; writing it to "
                f"{fallback} instead."
            )
        return fallback

    def _start(self, log_path: Path) -> HistoryRecorder:
        return HistoryRecorder(
            self.tracks,
            log_path,
            annotator=self._annotator,
            source=self._source,
            provenance_packages=["napari-track-edit"],
            previous_log=self._previous_log,
        )
