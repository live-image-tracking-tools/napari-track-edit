"""Merges (nodes with several parents) and N-way divisions across the NTE views."""

from unittest.mock import MagicMock

import pandas as pd
import pytest

from napari_track_edit.application_menus.editing_selection_menu import EditingMenu
from napari_track_edit.data_views.colormap import TrackColormap
from napari_track_edit.data_views.views.layers.track_graph import update_napari_tracks
from napari_track_edit.data_views.views.tree_view.navigation_widget import (
    NavigationWidget,
)
from napari_track_edit.data_views.views.tree_view.tree_widget_utils import (
    extract_lineage_tree,
    extract_sorted_tracks,
    get_sorted_track_ids,
)
from napari_track_edit.data_views.views_coordinator.tracks_viewer import TracksViewer

TRACKS_VIEWER = "napari_track_edit.data_views.views_coordinator.tracks_viewer"
EDITING_MENU = "napari_track_edit.application_menus.editing_selection_menu"


def _track_df(tracks):
    colormap = TrackColormap()
    colormap.set_tracks(tracks)
    track_df, _ = extract_sorted_tracks(tracks, colormap)
    return track_df


def _lane(track_df, node):
    return track_df.loc[track_df["node_id"] == node, "x_axis_pos"].values[0]


# --- napari tracks layer ---


def test_napari_edges_merge(solution_tracks_2d_with_merge):
    tracks = solution_tracks_2d_with_merge
    _, edges, _ = update_napari_tracks(tracks)

    merged = tracks.get_track_id(5)
    assert sorted(edges[merged]) == sorted(
        [tracks.get_track_id(2), tracks.get_track_id(4)]
    )
    assert len(edges) == 1


def test_napari_edges_3way_division(solution_tracks_2d_with_3way_division):
    tracks = solution_tracks_2d_with_3way_division
    _, edges, _ = update_napari_tracks(tracks)

    parent = tracks.get_track_id(2)
    children = {tracks.get_track_id(n) for n in (3, 4, 5)}
    assert set(edges) == children
    assert all(parents == [parent] for parents in edges.values())


# --- lineage view data ---


def test_track_df_merge_parents(solution_tracks_2d_with_merge):
    tracks = solution_tracks_2d_with_merge
    track_df = _track_df(tracks)
    row = track_df.loc[track_df["node_id"] == 5].iloc[0]

    # the primary parent is the one with the lowest tracklet id
    primary, other = sorted([2, 4], key=tracks.get_track_id)
    assert row["parent_id"] == primary
    assert tuple(row["other_parent_ids"]) == (other,)
    assert row["parent_track_id"] == tracks.get_track_id(primary)
    # every tracklet has its own lane
    assert track_df.groupby("track_id")["x_axis_pos"].nunique().eq(1).all()
    assert track_df["x_axis_pos"].nunique() == track_df["track_id"].nunique()


def test_layout_merge_between_parents(solution_tracks_2d_with_merge):
    track_df = _track_df(solution_tracks_2d_with_merge)
    lanes = sorted([_lane(track_df, 2), _lane(track_df, 4)])
    assert lanes[0] < _lane(track_df, 5) < lanes[1]
    # the unrelated track is not placed in between the merging tracks
    assert not lanes[0] < _lane(track_df, 7) < lanes[1]


def test_layout_3way_division(solution_tracks_2d_with_3way_division):
    track_df = _track_df(solution_tracks_2d_with_3way_division)
    children = sorted(_lane(track_df, n) for n in (3, 4, 5))
    assert children[0] < _lane(track_df, 2) < children[-1]


def test_layout_without_merges_is_a_tree():
    """Plain tree: every parent sits between its two children."""
    # tracklet ids: 1 divides into 2, 3; 2 divides into 4, 5
    node_ids = [10, 20, 30, 40, 50]
    node_to_track_id = {10: 1, 20: 2, 30: 3, 40: 4, 50: 5}
    child_to_parents = {20: [10], 30: [10], 40: [20], 50: [20]}
    parent_to_children = {10: [20, 30], 20: [40, 50]}

    order = get_sorted_track_ids(
        node_ids, node_to_track_id, child_to_parents, parent_to_children
    )

    assert order == [4, 2, 5, 1, 3]


def test_layout_groups_roots_of_one_lineage():
    """Roots that merge later get adjacent lanes, even if their ids are not."""
    # tracklets 1 and 3 merge into 4; tracklet 2 is unrelated
    node_ids = [10, 20, 30, 40]
    node_to_track_id = {10: 1, 20: 2, 30: 3, 40: 4}
    child_to_parents = {40: [10, 30]}
    parent_to_children = {10: [40], 30: [40]}

    order = get_sorted_track_ids(
        node_ids, node_to_track_id, child_to_parents, parent_to_children
    )

    assert order == [1, 4, 3, 2]


def test_layout_diamond_around_merge_lane():
    """A division whose children merge again is drawn around the merge tracklet's
    lane, in the middle of the merge tracklet's subtree."""
    # 1 divides into 2, 3; they merge into 4; 4 -> 5, 6; 5 -> 7, 8; 6 -> 9, 10
    node_ids = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
    node_to_track_id = {node: node // 10 for node in node_ids}
    child_to_parents = {
        20: [10], 30: [10], 40: [20, 30], 50: [40], 60: [40],
        70: [50], 80: [50], 90: [60], 100: [60],
    }  # fmt: skip
    parent_to_children = {
        10: [20, 30], 20: [40], 30: [40], 40: [50, 60], 50: [70, 80], 60: [90, 100],
    }  # fmt: skip

    order = get_sorted_track_ids(
        node_ids, node_to_track_id, child_to_parents, parent_to_children
    )

    assert order == [7, 5, 8, 2, 1, 4, 3, 9, 6, 10]


def test_lineage_tree_follows_merges(solution_tracks_2d_with_merge):
    graph = solution_tracks_2d_with_merge.graph_solution
    # from one parent branch, the other parent branch is reached through the merge
    assert set(extract_lineage_tree(graph, 2)) == {1, 2, 3, 4, 5, 6}
    assert set(extract_lineage_tree(graph, 8)) == {7, 8}


def test_navigation_successor_of_non_primary_parent(qtbot):
    track_df = pd.DataFrame(
        {
            "node_id": [1, 2, 3],
            "parent_id": [0, 0, 1],
            "other_parent_ids": [(), (), (2,)],
            "t": [0, 0, 1],
            "x_axis_pos": [0, 2, 1],
        }
    )
    widget = NavigationWidget(
        track_df=track_df,
        lineage_df=track_df,
        view_direction="vertical",
        selected_nodes=MagicMock(),
        plot_type="tree",
    )
    qtbot.addWidget(widget)

    assert widget.get_successor(1) == 3
    assert widget.get_successor(2) == 3
    assert widget.get_predecessor(3) == 1


# --- editing ---


@pytest.fixture
def editing_setup(make_napari_viewer):
    def _setup(tracks):
        viewer = make_napari_viewer()
        tracks_viewer = TracksViewer.get_instance(viewer)
        tracks_viewer.update_tracks(tracks=tracks, name="test")
        return tracks_viewer, EditingMenu(viewer)

    return _setup


def test_topology_widget_shows_limits(editing_setup, solution_tracks_2d):
    tracks_viewer, menu = editing_setup(solution_tracks_2d)
    topology = menu.topology_widget

    assert not topology.allow_merges_box.isChecked()
    assert topology.max_children_spin.value() == 2

    topology.allow_merges_box.setChecked(True)
    assert solution_tracks_2d.max_parents is None
    topology.max_children_spin.setValue(topology._UNLIMITED)
    assert solution_tracks_2d.max_children is None
    topology.max_children_spin.setValue(3)
    assert solution_tracks_2d.max_children == 3
    topology.allow_merges_box.setChecked(False)
    assert solution_tracks_2d.max_parents == 1


def test_topology_widget_refuses_limits_below_data(
    editing_setup, solution_tracks_2d_with_merge, monkeypatch
):
    tracks = solution_tracks_2d_with_merge
    tracks_viewer, menu = editing_setup(tracks)
    topology = menu.topology_widget
    warning = MagicMock()
    monkeypatch.setattr(f"{EDITING_MENU}.QMessageBox.warning", warning)

    assert topology.allow_merges_box.isChecked()  # raised on load
    topology.allow_merges_box.setChecked(False)

    warning.assert_called_once()
    assert topology.allow_merges_box.isChecked()
    assert tracks.max_parents == 2


def test_set_division_button_follows_max_children(
    editing_setup, solution_tracks_2d, click_node
):
    tracks = solution_tracks_2d
    tracks_viewer, menu = editing_setup(tracks)
    # a parent (t=0) and three later nodes
    for i, node in enumerate([1, 2, 3, 4]):
        click_node(tracks_viewer, node, append=i > 0)

    assert not menu.set_division_btn.isEnabled()

    menu.topology_widget.max_children_spin.setValue(3)
    assert menu.set_division_btn.isEnabled()

    tracks_viewer.set_division()
    assert set(tracks.successors(1)) == {2, 3, 4}
    assert tracks.predecessors(4) == [1]  # merges are not allowed: 3 -> 4 is gone


@pytest.mark.parametrize("merge", [True, False])
def test_connect_asks_merge_or_replace(
    editing_setup, solution_tracks_2d_with_3way_division, click_node, monkeypatch, merge
):
    tracks = solution_tracks_2d_with_3way_division
    tracks.max_parents = None
    tracks_viewer, _ = editing_setup(tracks)
    ask = MagicMock(return_value=merge)
    monkeypatch.setattr(f"{TRACKS_VIEWER}.ask_merge_mode", ask)
    monkeypatch.setattr(
        f"{TRACKS_VIEWER}.ask_connect_mode", MagicMock(return_value=False)
    )

    # node 3 already has parent 2; connect 1 -> 3 as well
    click_node(tracks_viewer, 1)
    click_node(tracks_viewer, 3, append=True)
    tracks_viewer.force = True
    tracks_viewer.connect_nodes()

    ask.assert_called_once()
    assert tracks.graph_solution.has_edge(1, 3)
    assert tracks.graph_solution.has_edge(2, 3) is merge


def test_connect_does_not_ask_merge_when_disallowed(
    editing_setup, solution_tracks_2d_with_3way_division, click_node, monkeypatch
):
    tracks = solution_tracks_2d_with_3way_division
    tracks_viewer, _ = editing_setup(tracks)
    ask = MagicMock(return_value=True)
    monkeypatch.setattr(f"{TRACKS_VIEWER}.ask_merge_mode", ask)
    monkeypatch.setattr(
        f"{TRACKS_VIEWER}.ask_connect_mode", MagicMock(return_value=False)
    )

    click_node(tracks_viewer, 1)
    click_node(tracks_viewer, 3, append=True)
    tracks_viewer.force = True
    tracks_viewer.connect_nodes()

    ask.assert_not_called()
    assert tracks.predecessors(3) == [1]
