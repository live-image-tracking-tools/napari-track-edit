from __future__ import annotations

from typing import TYPE_CHECKING

import napari
from fonticon_fa6 import FA6S
from qtpy.QtCore import QSignalBlocker, Signal
from qtpy.QtWidgets import (
    QCheckBox,
    QGroupBox,
    QHBoxLayout,
    QLabel,
    QMessageBox,
    QPushButton,
    QSpinBox,
    QTabWidget,
    QVBoxLayout,
    QWidget,
)
from superqt.fonticon import icon as qticon

from napari_track_edit.application_menus.copy_from_source_widget import (
    CopyFromSourceWidget,
)
from napari_track_edit.data_views.views_coordinator.tracks_viewer import TracksViewer

if TYPE_CHECKING:
    from napari_track_edit.data_views.views_coordinator.tracks_viewer import (
        TracksViewer,
    )


class SelectionWidget(QWidget):
    """Widget with buttons to control selection of nodes on TracksViewer."""

    def __init__(self, tracks_viewer: TracksViewer):
        super().__init__()
        self.tracks_viewer = tracks_viewer

        select_widget = QGroupBox("Selection")
        selection_layout = QHBoxLayout()

        # Invert button
        self.invert_btn = QPushButton("Invert selection")
        self.invert_btn.clicked.connect(self._invert_selection)
        self.invert_btn.setToolTip("Select all nodes not in current selection.")

        # Buttons to jump to next or previous node in the selection
        left_arrow = qticon(FA6S.arrow_left, color="white")
        self.jump_to_previous_btn = QPushButton(icon=left_arrow)
        self.jump_to_previous_btn.setToolTip("Navigate to previous selected node.")
        self.jump_to_previous_btn.setEnabled(False)
        self.jump_to_previous_btn.clicked.connect(
            lambda: self._jump_to_node(forward=False)
        )

        right_arrow = qticon(FA6S.arrow_right, color="white")
        self.jump_to_next_btn = QPushButton(icon=right_arrow)
        self.jump_to_next_btn.setToolTip("Navigate to next selected node.")
        self.jump_to_next_btn.setEnabled(False)
        self.jump_to_next_btn.clicked.connect(lambda: self._jump_to_node(forward=True))

        arrow_layout = QHBoxLayout()
        arrow_layout.addWidget(self.jump_to_previous_btn)
        arrow_layout.addWidget(self.jump_to_next_btn)

        # Buttons to select next and previous node set from history
        self.select_next_set_btn = QPushButton("Next Selection [N]")
        self.select_next_set_btn.setToolTip(
            "Select the next set of nodes from the selection history."
        )
        self.select_next_set_btn.setEnabled(False)
        self.select_next_set_btn.clicked.connect(
            lambda: self.tracks_viewer.select_node_set_from_history(previous=False)
        )
        self.select_previous_set_btn = QPushButton("Previous Selection [P]")
        self.select_previous_set_btn.setToolTip(
            "Select the previous set of nodes from the selection history."
        )
        self.select_previous_set_btn.setEnabled(False)
        self.select_previous_set_btn.clicked.connect(
            lambda: self.tracks_viewer.select_node_set_from_history(previous=True)
        )

        # Button to deselect all nodes
        self.deselect_btn = QPushButton("Deselect [ESC]")
        self.deselect_btn.setToolTip("Deselect all nodes.")
        self.deselect_btn.clicked.connect(self.tracks_viewer.deselect)
        self.deselect_btn.setEnabled(False)

        # Button to restore previous selection
        self.reselect_btn = QPushButton("Restore selection [E]")
        self.reselect_btn.setToolTip("Restore the last selection.")
        self.reselect_btn.clicked.connect(self.tracks_viewer.restore_selection)
        self.reselect_btn.setEnabled(False)

        # Organize buttons in two vertical columns
        col1_layout = QVBoxLayout()
        col2_layout = QVBoxLayout()

        col1_layout.addWidget(self.invert_btn)
        col1_layout.addLayout(arrow_layout)
        col1_layout.addWidget(self.select_next_set_btn)
        col2_layout.addWidget(self.deselect_btn)
        col2_layout.addWidget(self.reselect_btn)
        col2_layout.addWidget(self.select_previous_set_btn)

        selection_layout.addLayout(col1_layout)
        selection_layout.addLayout(col2_layout)
        select_widget.setLayout(selection_layout)

        main_layout = QVBoxLayout()
        main_layout.addWidget(select_widget)
        self.setLayout(main_layout)
        self.setMaximumHeight(180)

        # Connect to selection updates to enable/disable buttons accordingly
        self.tracks_viewer.node_selection_updated.connect(self.update_selection_buttons)

        # Set initial button states
        self.update_selection_buttons()

    def update_selection_buttons(self):
        """Update the button states based on the current node selection (history)"""

        if len(self.tracks_viewer.selected_nodes) > 0:
            self.deselect_btn.setEnabled(True)
            self.jump_to_next_btn.setEnabled(True)
            self.jump_to_previous_btn.setEnabled(True)
        else:
            self.deselect_btn.setEnabled(False)
            self.jump_to_next_btn.setEnabled(False)
            self.jump_to_previous_btn.setEnabled(False)

        self.reselect_btn.setEnabled(
            self.tracks_viewer.selected_nodes.has_valid_last_shown_set
        )
        self.select_next_set_btn.setEnabled(
            self.tracks_viewer.selected_nodes.has_next_set
        )
        self.select_previous_set_btn.setEnabled(
            self.tracks_viewer.selected_nodes.has_previous_set
        )

    def _jump_to_node(self, forward: bool) -> None:
        """Jump to the next/previous selected node in the list"""

        node = self.tracks_viewer.selected_nodes.next_node(forward)
        if node:
            self.tracks_viewer.center_on_node(node)

    def _invert_selection(self) -> None:
        """Invert the current selection"""

        if self.tracks_viewer.tracks is None:
            return
        all_nodes = set(self.tracks_viewer.tracks.nodes())
        inverted = list(all_nodes - set(self.tracks_viewer.selected_nodes.as_list))
        self.tracks_viewer.selected_nodes.add_list(inverted, append=False)


class TopologyWidget(QGroupBox):
    """Controls for the topology limits of the current tracks: whether a node may
    have more than one parent (merges), and how many children a division may have.

    The limits live on the funtracks Tracks (``max_parents``, ``max_children``) and
    are saved with the data. The controls refuse a limit that the current tracks
    already exceed, since that would only block new edits without changing the data.
    """

    limits_changed = Signal()

    # Spinbox value shown as "unlimited": the minimum, below any real limit
    _UNLIMITED = 1
    _MAX_SPIN = 99

    def __init__(self, tracks_viewer: TracksViewer):
        super().__init__("Topology")
        self.tracks_viewer = tracks_viewer

        self.allow_merges_box = QCheckBox("Allow merges")
        self.allow_merges_box.setToolTip(
            "Allow a node to have more than one parent, so that tracks can merge."
        )
        self.allow_merges_box.toggled.connect(self._on_allow_merges)

        self.max_children_spin = QSpinBox()
        self.max_children_spin.setRange(self._UNLIMITED, self._MAX_SPIN)
        self.max_children_spin.setSpecialValueText("unlimited")
        self.max_children_spin.setToolTip(
            "The maximum number of children of a division."
        )
        self.max_children_spin.valueChanged.connect(self._on_max_children)

        layout = QHBoxLayout()
        layout.addWidget(self.allow_merges_box)
        layout.addWidget(QLabel("Max children:"))
        layout.addWidget(self.max_children_spin)
        self.setLayout(layout)

        self.tracks_viewer.tracks_updated.connect(self._sync_from_tracks)
        self._sync_from_tracks()

    def _sync_from_tracks(self, *args) -> None:
        """Show the limits of the current tracks, without writing them back."""

        tracks = self.tracks_viewer.tracks
        self.setEnabled(tracks is not None)
        if tracks is None:
            return
        max_children = tracks.max_children
        with (
            QSignalBlocker(self.allow_merges_box),
            QSignalBlocker(self.max_children_spin),
        ):
            self.allow_merges_box.setChecked(tracks.max_parents != 1)
            self.max_children_spin.setValue(
                self._UNLIMITED if max_children is None else max_children
            )

    def _on_allow_merges(self, checked: bool) -> None:
        tracks = self.tracks_viewer.tracks
        if tracks is None:
            return
        if not checked and tracks.has_merges():
            QMessageBox.warning(
                self,
                "Cannot disallow merges",
                "These tracks contain merges. Remove them before disallowing merges.",
            )
            self._sync_from_tracks()
            return
        tracks.max_parents = None if checked else 1
        self.limits_changed.emit()

    def _on_max_children(self, value: int) -> None:
        tracks = self.tracks_viewer.tracks
        if tracks is None:
            return
        limit = None if value == self._UNLIMITED else value
        if limit is not None:
            observed = max(tracks.graph_solution.out_degree(), default=0)
            if observed > limit:
                QMessageBox.warning(
                    self,
                    "Cannot lower the limit",
                    f"These tracks contain a division with {observed} children. "
                    "Remove it before lowering the limit.",
                )
                self._sync_from_tracks()
                return
        tracks.max_children = limit
        self.limits_changed.emit()


class EditingMenu(QWidget):
    def __init__(self, viewer: napari.Viewer):
        super().__init__()

        self.tracks_viewer = TracksViewer.get_instance(viewer)
        self.tracks_viewer.node_selection_updated.connect(self.update_buttons)

        box = QGroupBox("Editing")
        box_layout = QVBoxLayout()

        self.label = QLabel(f"Current Track ID: {self.tracks_viewer.selected_track}")
        self.tracks_viewer.update_track_id.connect(self.update_track_id_color)

        self.new_track_btn = QPushButton("Start new [M]")
        self.new_track_btn.clicked.connect(self.tracks_viewer.request_new_track)
        track_layout = QHBoxLayout()
        track_layout.addWidget(self.label)
        track_layout.addWidget(self.new_track_btn)
        box_layout.addLayout(track_layout)

        node_box = QGroupBox("Edit Node(s)")
        node_box.setMaximumHeight(160)
        node_box_layout = QVBoxLayout()

        self.delete_node_btn = QPushButton("Delete [D]")
        self.delete_node_btn.clicked.connect(self.tracks_viewer.delete_node)
        self.delete_node_btn.setEnabled(False)
        self.swap_nodes_btn = QPushButton("Swap [S]")
        self.swap_nodes_btn.clicked.connect(self.tracks_viewer.swap_nodes)
        self.swap_nodes_btn.setEnabled(False)
        self.merge_nodes_btn = QPushButton("Merge [H]")
        self.merge_nodes_btn.setToolTip(
            "Merge each set of selected nodes that shares a time point into a "
            "single node."
        )
        self.merge_nodes_btn.clicked.connect(self.tracks_viewer.merge_horizontally)
        self.merge_nodes_btn.setEnabled(False)

        node_box_layout.addWidget(self.delete_node_btn)
        node_box_layout.addWidget(self.swap_nodes_btn)
        node_box_layout.addWidget(self.merge_nodes_btn)

        node_box.setLayout(node_box_layout)

        edge_box = QGroupBox("Edit Edge(s)")
        edge_box.setMaximumHeight(170)
        edge_box_layout = QVBoxLayout()

        self.connect_nodes_btn = QPushButton("Connect [C]")
        self.connect_nodes_btn.setToolTip(
            "Connect the selected nodes into one track. If some of them already have "
            "an outgoing edge, you are asked whether to keep those edges as divisions "
            "([C]) or to break them into one linear track ([Shift+C])"
        )
        self.connect_nodes_btn.clicked.connect(self.tracks_viewer.connect_nodes)
        self.connect_nodes_btn.setEnabled(False)

        self.disconnect_nodes_btn = QPushButton("Break [B]")
        self.disconnect_nodes_btn.setToolTip(
            "Break the edges between the selected nodes. Edges to nodes outside of "
            "the selection are kept."
        )
        self.disconnect_nodes_btn.clicked.connect(self.tracks_viewer.disconnect_nodes)
        self.disconnect_nodes_btn.setEnabled(False)

        connect_layout = QHBoxLayout()
        connect_layout.addWidget(self.connect_nodes_btn)
        connect_layout.addWidget(self.disconnect_nodes_btn)
        edge_box_layout.addLayout(connect_layout)

        self.set_division_btn = QPushButton("Set/break division [Y]")
        self.set_division_btn.setToolTip(
            "Select a parent node and its child nodes to connect them as a "
            "division, or to break an existing division. More than two children "
            "require raising 'Max children' under Topology."
        )
        self.set_division_btn.clicked.connect(self.tracks_viewer.set_division)
        self.set_division_btn.setEnabled(False)
        edge_box_layout.addWidget(self.set_division_btn)

        edge_box.setLayout(edge_box_layout)

        self.undo_btn = QPushButton("Undo [Z]")
        self.undo_btn.clicked.connect(self.tracks_viewer.undo)

        self.redo_btn = QPushButton("Redo [R]")
        self.redo_btn.clicked.connect(self.tracks_viewer.redo)

        self.topology_widget = TopologyWidget(self.tracks_viewer)
        self.topology_widget.limits_changed.connect(self.update_buttons)

        box_layout.addWidget(node_box)
        box_layout.addWidget(edge_box)
        box_layout.addWidget(self.topology_widget)
        box_layout.addWidget(self.undo_btn)
        box_layout.addWidget(self.redo_btn)

        box.setLayout(box_layout)

        main_layout = QVBoxLayout()
        main_layout.addWidget(box)
        self.setLayout(main_layout)
        self.setMaximumHeight(570)

    def update_track_id_color(self):
        """Display track ID value and color"""

        color = self.tracks_viewer.track_id_color
        r, g, b, a = [int(c * 255) if i < 3 else c for i, c in enumerate(color)]
        css_color = f"rgba({r}, {g}, {b}, {a})"
        self.label.setText(f"Current Track ID: {self.tracks_viewer.selected_track}")
        self.label.setStyleSheet(
            f"""
            color: white;
            border: 2px solid {css_color};
            padding: 5px;
            """
        )

    def update_buttons(self):
        """Set the buttons to enabled/disabled depending on the selected nodes"""

        n_selected = len(self.tracks_viewer.selected_nodes)
        tracks = self.tracks_viewer.tracks
        max_children = tracks.max_children if tracks is not None else 2
        self.set_division_btn.setEnabled(
            n_selected >= 3 and (max_children is None or n_selected - 1 <= max_children)
        )

        if n_selected == 0:
            self.delete_node_btn.setEnabled(False)
            self.connect_nodes_btn.setEnabled(False)
            self.disconnect_nodes_btn.setEnabled(False)
            self.swap_nodes_btn.setEnabled(False)
            self.merge_nodes_btn.setEnabled(False)

        elif n_selected == 2:
            self.delete_node_btn.setEnabled(True)
            self.connect_nodes_btn.setEnabled(True)
            self.disconnect_nodes_btn.setEnabled(True)
            self.swap_nodes_btn.setEnabled(True)
            self.merge_nodes_btn.setEnabled(True)

        else:
            self.delete_node_btn.setEnabled(True)
            self.connect_nodes_btn.setEnabled(n_selected > 2)
            self.disconnect_nodes_btn.setEnabled(n_selected > 2)
            self.swap_nodes_btn.setEnabled(False)
            # whether the selection actually holds a mergeable set is only checked
            # when the merge is requested, since that needs a graph query
            self.merge_nodes_btn.setEnabled(n_selected > 2)


class EditingSelectionWidget(QWidget):
    """Combined widget for editing and selection controls, with the controls to copy
    detections from a source layer on a separate tab."""

    def __init__(self, viewer: napari.Viewer):
        super().__init__()

        self.tracks_viewer = TracksViewer.get_instance(viewer)
        self.editing_widget = EditingMenu(viewer)
        self.selection_widget = SelectionWidget(self.tracks_viewer)

        edit_select_widget = QWidget()
        selection_editing_layout = QVBoxLayout(edit_select_widget)
        selection_editing_layout.addWidget(self.editing_widget)
        selection_editing_layout.addWidget(self.selection_widget)
        selection_editing_layout.setContentsMargins(0, 0, 0, 0)

        self.copy_from_source_widget = CopyFromSourceWidget(viewer)

        self.tabs = QTabWidget()
        self.tabs.addTab(edit_select_widget, "Edit && Select")
        self.tabs.addTab(self.copy_from_source_widget, "Copy from source")

        main_layout = QVBoxLayout()
        main_layout.addWidget(self.tabs)
        main_layout.setContentsMargins(0, 0, 0, 0)
        self.setLayout(main_layout)
        self.setMaximumHeight(720)
