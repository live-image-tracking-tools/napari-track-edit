from __future__ import annotations

from collections import deque
from typing import Any

import pandas as pd
import polars as pl
import tracksdata as td
from funtracks.data_model import Tracks
from tracksdata.constants import DEFAULT_ATTR_KEYS

from napari_track_edit.data_views.colormap import TrackColormap
from napari_track_edit.data_views.node_type import NodeType


def get_tracklets(
    parent_to_children: dict[int, list[int]],
    child_to_parents: dict[int, list[int]],
    node_ids: list[int],
    dividing_node_set: set[int],
    node_to_track_id: dict[int, int],
) -> list[set[int]]:
    """Group nodes into tracklets by BFS, cutting at division and merge nodes.

    A tracklet is a maximal linear segment of the track graph — it does not
    cross a division or a merge. The returned sets contain node IDs; callers are
    responsible for sorting by time if needed.

    Args:
        parent_to_children: maps each parent node_id to its list of child node_ids.
        child_to_parents: maps each child node_id to its list of parent node_ids
            (more than one for a merge).
        node_ids: all node IDs to partition.
        dividing_node_set: set of node IDs that have ≥2 children (division nodes).
        node_to_track_id: maps each node_id to its pre-computed tracklet ID.

    Returns:
        List of sets, one set of node IDs per tracklet.
    """
    visited: set[int] = set()
    tracklets: list[set[int]] = []
    for start_node in node_ids:
        if start_node in visited:
            continue
        component: set[int] = set()
        queue = [start_node]
        while queue:
            node = queue.pop()
            if node in visited:
                continue
            visited.add(node)
            component.add(node)
            preds = child_to_parents.get(node, [])
            # a merge node starts its own tracklet, so it never joins a parent
            if (
                len(preds) == 1
                and (pred := preds[0]) not in visited
                and pred not in dividing_node_set
                and node_to_track_id.get(pred) == node_to_track_id.get(node)
            ):
                queue.append(pred)
            if node not in dividing_node_set:
                for succ in parent_to_children.get(node, []):
                    if (
                        succ not in visited
                        and len(child_to_parents.get(succ, [])) == 1
                        and node_to_track_id.get(succ) == node_to_track_id.get(node)
                    ):
                        queue.append(succ)
        tracklets.append(component)
    return tracklets


def extract_sorted_tracks(
    tracks: Tracks,
    colormap: TrackColormap,
    prev_axis_order: list[int] | None = None,
) -> pd.DataFrame | None:
    """
    Extract the information of individual tracks required for constructing the tree
    plot.

    Args:
        tracks (funtracks.data_model.Tracks): A tracks object containing a graph
            to be converted into a dataframe.
        colormap (TrackColormap): Colors tree-view nodes per node via
            colormap.get_colors(node_ids), so the tree follows whichever
            feature the colormap is coloring by, like every other view.
        prev_axis_order (list[int], Optional). The previous axis order.

    Returns:
        pd.DataFrame | None: data frame with all the information needed to
        construct the tree plot. Columns are: 't', 'node_id', 'track_id',
        'color', 'x', 'y', ('z'), 'index', 'parent_id', 'other_parent_ids',
        'parent_track_id', 'state', 'symbol', and 'x_axis_pos'. A node with more
        than one parent (a merge) has its primary parent, the one with the lowest
        tracklet id, in 'parent_id' and the others in 'other_parent_ids'.
    """

    if tracks is None or tracks.graph_solution is None:
        return None

    solution_nx_graph = tracks.graph_solution
    time_key = tracks.features.time_key
    tracklet_key = tracks.features.tracklet_key

    # Batch-fetch all node attributes in one SQL query instead of per-node calls.
    node_feature_keys = [
        key
        for key, feature in tracks.features.items()
        if feature.get("feature_type") != "edge"
        and key in solution_nx_graph.node_attr_keys()
    ]
    all_keys = list(
        {DEFAULT_ATTR_KEYS.NODE_ID, time_key, tracklet_key} | set(node_feature_keys)
    )
    if len(solution_nx_graph.node_ids()) != 0:
        df_attrs = solution_nx_graph.node_attrs(attr_keys=all_keys)
    else:
        df_attrs = pl.DataFrame(schema=all_keys)
    node_ids_list = df_attrs[DEFAULT_ATTR_KEYS.NODE_ID].to_list()
    node_to_time = dict(zip(node_ids_list, df_attrs[time_key].to_list(), strict=True))
    node_to_track_id = dict(
        zip(node_ids_list, df_attrs[tracklet_key].to_list(), strict=True)
    )
    feat_cols = {key: df_attrs[key].to_list() for key in node_feature_keys}
    node_to_feat = {
        node: {key: feat_cols[key][i] for key in node_feature_keys}
        for i, node in enumerate(node_ids_list)
    }

    # Batch-fetch all edges in one query and build adjacency maps.
    # This replaces all per-node predecessors/successors/in_degree/out_degree calls.
    edge_df = solution_nx_graph.edge_attrs(
        attr_keys=[DEFAULT_ATTR_KEYS.EDGE_SOURCE, DEFAULT_ATTR_KEYS.EDGE_TARGET]
    )
    sources = edge_df[DEFAULT_ATTR_KEYS.EDGE_SOURCE].to_list()
    targets = edge_df[DEFAULT_ATTR_KEYS.EDGE_TARGET].to_list()
    child_to_parents: dict[int, list[int]] = {}
    parent_to_children: dict[int, list[int]] = {}
    for src, tgt in zip(sources, targets, strict=True):
        child_to_parents.setdefault(tgt, []).append(src)
        parent_to_children.setdefault(src, []).append(tgt)
    # A merge node has several parents: the primary one (lowest tracklet id, then
    # lowest node id) is the one the layout and the navigation follow
    for parents in child_to_parents.values():
        if len(parents) > 1:
            parents.sort(key=lambda parent: (node_to_track_id[parent], parent))

    track_list = []
    parent_mapping = []

    # Identify parent nodes (nodes with more than one child) and end nodes
    parent_nodes = {n for n in node_ids_list if len(parent_to_children.get(n, [])) > 1}
    end_nodes = {n for n in node_ids_list if n not in parent_to_children}

    # BFS to collect tracklets, cutting edges at division (parent) and merge nodes
    tracklets = get_tracklets(
        parent_to_children,
        child_to_parents,
        node_ids_list,
        parent_nodes,
        node_to_track_id,
    )

    # Look colors up per node in one call, rather than per tracklet: nodes in one
    # tracklet share a color only when coloring by track id, and the colormap may
    # be coloring by any node feature (e.g. group membership, which splits a
    # tracklet). Scaled to the 0-255 RGBA the tree plot expects here, vectorized:
    # per node inside the loop below that costs ~17ms on a 14k-node graph.
    node_to_color = dict(
        zip(node_ids_list, colormap.get_colors(node_ids_list) * 255, strict=True)
    )

    for node_set in tracklets:
        # Sort nodes in each tracklet by time using the precomputed dict
        sorted_nodes = sorted(node_set, key=lambda node: node_to_time[node])

        parent_track_id = None
        track_id = node_to_track_id[sorted_nodes[0]]

        for node in sorted_nodes:
            if node in parent_nodes:
                state = NodeType.SPLIT
                symbol = "t1"
            elif node in end_nodes:
                state = NodeType.END
                symbol = "x"
            else:
                state = NodeType.CONTINUE
                symbol = "o"

            track_dict = {
                "t": node_to_time[node],
                "node_id": node,
                "track_id": track_id,
                "color": node_to_color[node],
                "parent_id": 0,
                "other_parent_ids": (),
                "parent_track_id": 0,
                "state": state,
                "symbol": symbol,
            }

            for feature_key, feature in tracks.features.items():
                if feature.get("feature_type") == "edge":
                    continue
                if feature_key not in node_to_feat[node]:
                    continue
                display_name = feature.get("display_name", feature_key)
                value_names = feature.get("value_names", None)
                val = node_to_feat[node][feature_key]
                num_values = feature.get("num_values", 1)
                if num_values > 1:
                    for i in range(num_values):
                        v = val[i]
                        if isinstance(display_name, list | tuple):
                            name = display_name[i]
                        elif (
                            isinstance(value_names, list)
                            and len(value_names) == num_values
                        ):
                            name = f"{value_names[i]}"
                        else:
                            name = f"{display_name}_{i}"
                        track_dict[name] = v
                else:
                    track_dict[display_name] = val

            # Determine parent_id and parent_track_id
            parents = child_to_parents.get(node)
            if parents:
                parent_id = parents[0]
                track_dict["parent_id"] = parent_id
                if len(parents) > 1:
                    track_dict["other_parent_ids"] = tuple(parents[1:])

                if parent_track_id is None:
                    parent_track_id = node_to_track_id[parent_id]
                track_dict["parent_track_id"] = parent_track_id

            else:
                parent_track_id = 0
                track_dict["parent_id"] = 0
                track_dict["parent_track_id"] = parent_track_id

            track_list.append(track_dict)

        parent_mapping.append(
            {"track_id": track_id, "parent_track_id": parent_track_id, "node_id": node}
        )

    x_axis_order = get_sorted_track_ids(
        node_ids_list,
        node_to_track_id,
        child_to_parents,
        parent_to_children,
        prev_axis_order,
    )

    lane_of = {track_id: lane for lane, track_id in enumerate(x_axis_order)}
    for node in track_list:
        node["x_axis_pos"] = lane_of[node["track_id"]]

    df = pd.DataFrame(track_list)
    return df, x_axis_order


def find_root(track_id: int, parent_map: dict) -> int:
    """Function to find the root associated with a track by tracing its lineage"""

    # Keep traversing a track is found where parent_track_id == 0 (i.e., it's a root)
    current_track = track_id
    while parent_map.get(current_track) != 0:
        current_track = parent_map.get(current_track)
    return current_track


def order_roots_by_prev(prev_axis_order: list[int], roots: list[int]) -> list[int]:
    """Order a list of root nodes by the previous order, insert missing orders immediately
    to the right of the closest smaller numerical element.

    Args:
        prev_axis_order (list[int]): the previous order of root nodes.
        roots (list[int]): the to be sorted list of root nodes.

    Returns:
        list[int]: sorted list of root nodes.
    """

    roots_in_prev = [r for r in prev_axis_order if r in roots]
    missing = sorted(set(roots) - set(roots_in_prev))

    for r in missing:
        # find the index of the rightmost smaller element in roots_in_prev
        smaller = [x for x in roots_in_prev if x < r]
        idx = roots_in_prev.index(max(smaller)) + 1 if smaller else 0
        roots_in_prev.insert(idx, r)

    return roots_in_prev


def get_sorted_track_ids(
    node_ids: list[int],
    node_to_track_id: dict,
    child_to_parents: dict[int, list[int]],
    parent_to_children: dict[int, list[int]],
    prev_axis_order: list[int] | None = None,
) -> list[Any]:
    """
    Extract the lineage tree plot order of the tracklet_ids on the graph, ensuring that
    each tracklet_id is placed in between its daughter tracklet_ids and adjacent to its
    parent track id.

    The tracklets form a DAG: a merge tracklet has more than one parent tracklet. The
    layout follows each tracklet's primary parent (the one with the lowest tracklet
    id), which turns the DAG into a forest that is laid out in order: half of the
    children to the left of their parent, half to the right. Merges are kept compact:

    - roots that end up in one lineage through a merge get adjacent lanes;
    - a merge tracklet is put on the side of its primary parent that faces its other
      parents, so that it sits between them;
    - a diamond (a tracklet divides and all its children merge again into one
      tracklet) is drawn around the merge tracklet's lane, in the middle of the
      merge tracklet's subtree, so that none of its edges spans that subtree (a
      diamond nested in another one is laid out like any other merge).

    Without merges, this is the plain tree layout.

    Args:
        node_ids: list of all node IDs.
        node_to_track_id (dict): precomputed mapping from node_id to track_id.
        child_to_parents: precomputed mapping from child node_id to its parent
            node_ids, the primary parent first.
        parent_to_children: precomputed mapping from parent node_id to child node_ids.
        prev_axis_order (list[int], Optional). The previous axis order.

    Returns:
        list[Any] of ordered tracklet_ids.
    """

    # Topological sort via Kahn's algorithm (BFS from roots), so that children are
    # ordered by when they first appear, as before
    in_degree = {n: len(child_to_parents.get(n, ())) for n in node_ids}
    queue = deque(n for n, d in in_degree.items() if d == 0)
    topo_order = []
    while queue:
        node = queue.popleft()
        topo_order.append(node)
        for succ in parent_to_children.get(node, []):
            in_degree[succ] -= 1
            if in_degree[succ] == 0:
                queue.append(succ)

    # The parent tracklets of each tracklet, the primary one first. Only the first
    # node of a tracklet has parents in other tracklets.
    tracklet_parents: dict[int, list[int]] = {}
    for node in topo_order:
        tracklet = node_to_track_id[node]
        if tracklet in tracklet_parents:
            continue
        tracklet_parents[tracklet] = list(
            dict.fromkeys(
                node_to_track_id[parent] for parent in child_to_parents.get(node, ())
            )
        )

    children: dict[int, list[int]] = {tracklet: [] for tracklet in tracklet_parents}
    for tracklet, parents in tracklet_parents.items():
        if parents:
            children[parents[0]].append(tracklet)

    roots = sorted(tid for tid, parents in tracklet_parents.items() if not parents)
    # Optionally sort roots according to their position in prev_axis_order
    if prev_axis_order is not None:
        roots = order_roots_by_prev(prev_axis_order, roots)
    roots = _group_roots_by_lineage(roots, tracklet_parents)

    merges = {tid: ps for tid, ps in tracklet_parents.items() if len(ps) > 1}
    diamonds = _find_diamonds(merges, tracklet_parents, children)
    other_merges = {
        tid: ps for tid, ps in merges.items() if tid not in diamonds.values()
    }
    # First pass: plain in-order layout. Second pass: put each other merge tracklet on
    # the side of its primary parent that faces its other parents.
    x_axis_order = _in_order_layout(roots, children, {}, diamonds)
    if other_merges:
        lane = {tid: i for i, tid in enumerate(x_axis_order)}
        to_right = {}
        for tracklet, parents in other_merges.items():
            others = [lane[parent] for parent in parents[1:]]
            to_right[tracklet] = sum(others) / len(others) > lane[parents[0]]
        x_axis_order = _in_order_layout(roots, children, to_right, diamonds)

    return x_axis_order


def _group_roots_by_lineage(
    roots: list[int], tracklet_parents: dict[int, list[int]]
) -> list[int]:
    """Reorder the roots so that roots joined into one lineage by a merge are
    adjacent, keeping the given order otherwise (each group sits where its first root
    was)."""

    if all(len(parents) <= 1 for parents in tracklet_parents.values()):
        return roots

    # union-find over the tracklet DAG
    group = {tracklet: tracklet for tracklet in tracklet_parents}

    def find(tracklet: int) -> int:
        while group[tracklet] != tracklet:
            group[tracklet] = group[group[tracklet]]
            tracklet = group[tracklet]
        return tracklet

    for tracklet, parents in tracklet_parents.items():
        for parent in parents:
            group[find(parent)] = find(tracklet)

    roots_per_group: dict[int, list[int]] = {}
    for root in roots:
        roots_per_group.setdefault(find(root), []).append(root)
    return [root for grouped in roots_per_group.values() for root in grouped]


def _find_diamonds(
    merges: dict[int, list[int]],
    tracklet_parents: dict[int, list[int]],
    children: dict[int, list[int]],
) -> dict[int, int]:
    """Find the diamonds: a tracklet whose children all merge into one tracklet, and
    have no other children. Returns a mapping from the dividing tracklet to the merge
    tracklet. A diamond whose merge tracklet starts another diamond is left out."""

    dag_children: dict[int, list[int]] = {}
    for tracklet, parents in tracklet_parents.items():
        for parent in parents:
            dag_children.setdefault(parent, []).append(tracklet)

    diamonds = {}
    for merge, parents in merges.items():
        if not (top_parents := tracklet_parents[parents[0]]):
            continue
        top = top_parents[0]
        if sorted(children[top]) == sorted(parents) and all(
            tracklet_parents[parent] == [top] and dag_children[parent] == [merge]
            for parent in parents
        ):
            diamonds[top] = merge
    return {top: merge for top, merge in diamonds.items() if merge not in diamonds}


def _in_order_layout(
    roots: list[int],
    children: dict[int, list[int]],
    to_right: dict[int, bool],
    diamonds: dict[int, int],
) -> list[int]:
    """Lay out each tree in order: the first half of a tracklet's children to its
    left, the rest to its right (with two children: one on each side). A child in
    ``to_right`` goes to the given side instead (True: right), next to its parent.

    A diamond top (see ``_find_diamonds``) is laid out as its merge tracklet's
    subtree, where the merge tracklet's lane is replaced by the diamond: the first
    half of the top's children, the top, the merge tracklet, the other half.

    Iterative, since lineages can be deeper than the recursion limit.
    """

    # lanes to put in place of a merge tracklet's own lane
    substitute: dict[int, list[int]] = {}
    for top, merge in diamonds.items():
        branches = children[top]
        n_left = len(branches) // 2
        substitute[merge] = [*branches[:n_left], top, merge, *branches[n_left:]]

    order: list[int] = []
    for root in roots:
        # (tracklet, expanded): expanded tracklets only need their lanes added
        stack: list[tuple[int, bool]] = [(root, False)]
        while stack:
            tracklet, expanded = stack.pop()
            if expanded:
                order.extend(substitute.get(tracklet, [tracklet]))
                continue
            if tracklet in diamonds:
                # the diamond's lanes are added with the merge tracklet's lane
                stack.append((diamonds[tracklet], False))
                continue
            kids = children[tracklet]
            rest = [kid for kid in kids if kid not in to_right]
            n_left = len(rest) // 2
            left = rest[:n_left] + [k for k in kids if to_right.get(k) is False]
            right = [k for k in kids if to_right.get(k) is True] + rest[n_left:]
            # pushed in reverse, so that they pop left to right
            stack.extend((kid, False) for kid in reversed(right))
            stack.append((tracklet, True))
            stack.extend((kid, False) for kid in reversed(left))
    return order


def extract_lineage_tree(graph: td.GraphView, node_id: str) -> list[str]:
    """Extract the entire lineage of a node: every node connected to it, also
    through merges (so upstream of other parents too)."""

    # BFS in both directions, batched by level — O(num_levels) graph calls instead
    # of O(N_nodes)
    nodes: set[int] = set()
    level = [int(node_id)]
    while level:
        nodes.update(level)
        neighbors: set[int] = set()
        for neighbor_map in (graph.predecessors(level), graph.successors(level)):
            for neighbor_list in neighbor_map.values():
                neighbors.update(int(n) for n in neighbor_list)
        level = list(neighbors - nodes)

    return list(nodes)


def get_features_from_tracks(
    tracks: Tracks | None = None, features_to_ignore: list[str] | None = None
) -> list[str]:
    """Extract the regionprops feature display names currently activated on Tracks.

    Args:
        tracks (Tracks | None): the Tracks instance to extract features from

    Returns:
        features_to_plot (list[str]): list of the feature names to plot, or an empty list
        if tracks is None
    """

    if features_to_ignore is None:
        features_to_ignore = []
    features_to_plot = []
    if tracks is not None:
        for key, feature in tracks.features.items():
            # Skip edge features - only show node features in dropdown
            if feature["feature_type"] == "edge":
                continue
            name = feature.get("display_name", key)
            if feature["value_type"] in ("float", "int"):
                if feature["num_values"] > 1:
                    value_names = feature.get("value_names", None)
                    for i in range(feature["num_values"]):
                        if isinstance(name, list | tuple):
                            features_to_plot.append(name[i])
                        elif (
                            value_names is not None
                            and len(value_names) == feature["num_values"]
                        ):
                            features_to_plot.append(value_names[i])
                        else:
                            features_to_plot.append(f"{name}_{i}")
                else:
                    features_to_plot.append(name)

    features_to_plot = [
        feature
        for feature in features_to_plot
        if not any(ig in feature for ig in features_to_ignore)
    ]

    return features_to_plot
