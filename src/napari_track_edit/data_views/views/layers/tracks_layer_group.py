from __future__ import annotations

from typing import TYPE_CHECKING

import napari
import numpy as np
from funtracks.data_model import Tracks
from napari.experimental import link_layers, unlink_layers
from napari_orthogonal_views.attribute_helpers import get_camera, get_viewbox_size

from napari_track_edit.data_views.views.layers.track_graph import TrackGraph
from napari_track_edit.data_views.views.layers.track_labels import TrackLabels
from napari_track_edit.data_views.views.layers.track_points import TrackPoints

if TYPE_CHECKING:
    from napari_track_edit.data_views.views_coordinator.tracks_viewer import (
        TracksViewer,
    )


class TracksLayerGroup:
    def __init__(
        self,
        viewer: napari.Viewer,
        tracks: Tracks,
        name: str,
        tracks_viewer: TracksViewer,
    ):
        self.viewer = viewer
        self.tracks_viewer = tracks_viewer
        self.tracks = tracks
        self.name = name
        self.tracks_layer: TrackGraph | None = None
        self.points_layer: TrackPoints | None = None
        self.seg_layer: TrackLabels | None = None

    def set_tracks(self, tracks, name):
        self.remove_napari_layers()
        self.tracks = tracks
        self.name = name
        # Create new layers
        if self.tracks is not None and self.tracks.segmentation is not None:
            self.seg_layer = TrackLabels(
                viewer=self.viewer,
                data=self.tracks.segmentation,
                name=self.name + "_seg",
                opacity=0.9,
                scale=self.tracks.scale,
                tracks_viewer=self.tracks_viewer,
            )
        else:
            self.seg_layer = None

        if self.tracks is not None and self.tracks.graph_solution is not None:
            self.tracks_layer = TrackGraph(
                name=self.name + "_tracks",
                tracks_viewer=self.tracks_viewer,
            )

            self.points_layer = TrackPoints(
                name=self.name + "_points",
                tracks_viewer=self.tracks_viewer,
            )
        else:
            self.tracks_layer = None
            self.points_layer = None
        self.add_napari_layers()

    def remove_napari_layer(self, layer: napari.layers.Layer | None) -> None:
        """Remove a layer from the napari viewer, if present"""
        if layer and layer in self.viewer.layers:
            self.viewer.layers.remove(layer)

    def remove_napari_layers(self) -> None:
        """Remove all tracking layers from the viewer"""
        self.remove_napari_layer(self.tracks_layer)
        self.remove_napari_layer(self.seg_layer)
        self.remove_napari_layer(self.points_layer)

    def add_napari_layers(self) -> None:
        """Add new tracking layers to the viewer"""

        if self.tracks_layer is not None:
            self.viewer.add_layer(self.tracks_layer)
        if self.points_layer is not None:
            self.viewer.add_layer(self.points_layer)
        if self.seg_layer is not None:
            self.viewer.add_layer(self.seg_layer)

        # self.link_experimental_clipping_planes()

    def link_experimental_clipping_planes(self):
        """Link the clipping planes of all tracking layers"""

        track_layers = []
        if self.tracks_layer is not None:
            track_layers.append(self.tracks_layer)
        if self.seg_layer is not None:
            track_layers.append(self.seg_layer)
        if self.points_layer is not None:
            track_layers.append(self.points_layer)

        if all(layer.ndim >= 3 for layer in track_layers):
            link_layers(track_layers, ("experimental_clipping_planes",))

    def unlink_experimental_clipping_planes(self):
        """Unlink the clipping planes of all tracking layers"""

        track_layers = []
        if self.tracks_layer is not None:
            track_layers.append(self.tracks_layer)
        if self.seg_layer is not None:
            track_layers.append(self.seg_layer)
        if self.points_layer is not None:
            track_layers.append(self.points_layer)
        unlink_layers(track_layers, ("experimental_clipping_planes",))

    def _refresh(self) -> None:
        """Refresh the tracking layers with new tracks info"""
        self._sync_scale()
        if self.tracks_layer is not None:
            self.tracks_layer._refresh()
        if self.seg_layer is not None:
            self.seg_layer._refresh()
        if self.points_layer is not None:
            self.points_layer._refresh()

    def _sync_scale(self) -> None:
        """Sync the layer scales in case tracks.scale was updated.

        The segmentation layer always takes ``tracks.scale`` (its data is in pixels).
        The points and tracks layers hold node positions, so they take
        ``tracks.position_scale``, which is the identity for world-unit positions.
        """

        if self.tracks is None:
            return

        ones = [1.0] * self.tracks.ndim
        seg_scale = self.tracks.scale or ones
        position_scale = self.tracks.position_scale or ones
        for layer, scale in (
            (self.tracks_layer, position_scale),
            (self.points_layer, position_scale),
            (self.seg_layer, seg_scale),
        ):
            if layer is None:
                continue
            scale = np.asarray(scale, dtype=float)
            if not np.array_equal(np.asarray(layer.scale, dtype=float), scale):
                layer.scale = scale

    def update_visible(self, visible_nodes: list[int] | str):
        if self.seg_layer is not None:
            self.seg_layer.update_label_colormap(visible_nodes)
        if self.points_layer is not None:
            self.points_layer.update_point_outline(visible_nodes)
        if self.tracks_layer is not None:
            # Convert node IDs to track IDs for the tracks layer
            if isinstance(visible_nodes, str):
                visible_tracks = visible_nodes  # "all"
            else:
                # visible_nodes is a small subset — use per-node lookup, not bulk batch
                visible_tracks = list(
                    {self.tracks.get_track_id(node) for node in visible_nodes}
                )
            self.tracks_layer.update_track_visibility(visible_tracks)

    def _to_world(self, location: list[float]) -> list[float]:
        """Convert a node location (including time) to world units.

        Node positions are stored in pixel coordinates unless
        ``tracks.position_units`` is "world"; ``tracks.position_scale`` is the scale
        that turns them into world units in both cases. napari's viewer state
        (dims.point, camera center) is all in world coordinates.
        """
        scale = getattr(self.tracks, "position_scale", None)
        if scale is None:
            return [float(c) for c in location]
        return [float(c) * float(s) for c, s in zip(location, scale, strict=True)]

    def _visible_world_range(self) -> tuple[float, float, float, float]:
        """World bounds (min_y, max_y, min_x, max_x) of what the canvas is showing.

        Derived from the camera, the same way the orthogonal views decide
        whether a coordinate is in view. camera.center is in display order, so its
        last two entries are the displayed y and x axes.
        """
        camera = get_camera(self.viewer)
        viewbox = get_viewbox_size(self.viewer)
        zoom = camera.zoom
        center = camera.center
        half_height = viewbox[0] / zoom / 2
        half_width = viewbox[1] / zoom / 2
        return (
            center[-2] - half_height,
            center[-2] + half_height,
            center[-1] - half_width,
            center[-1] + half_width,
        )

    def center_view(self, node):
        """Adjust the current_step and camera center of the viewer to jump to the node
        location, if the node is not already in the field of view.

        Centering is skipped while the segmentation (or points) layer is not in pan_zoom
        mode, but only for requests coming from the napari canvas itself.
        Requests from the other views (tree view, table, menus) always center.
        """

        interaction_layer = (
            self.seg_layer if self.seg_layer is not None else self.points_layer
        )
        if (
            self.tracks_viewer.interacting_with_canvas
            and interaction_layer.mode != "pan_zoom"
        ):
            return

        # The viewer may carry more dimensions than the tracks do. The tracks own the
        # trailing axes.
        dims = self.tracks_viewer.tracks_dims

        # The graph stores positions in tracks units (pixels by default); dims.point
        # and the camera work in world coordinates.
        location = self._to_world(self.tracks.get_position(node, incl_time=True))

        # Retrieve the tracks point in the viewer dimensions. Set dims.point directly
        # with world coordinates, napari will convert the step indices. Extra leading
        # axes keep their current position.
        point = dims.embed_point(location, self.viewer.dims.point)
        self.viewer.dims.point = point

        # check which dimensions are shown, the first dimension is displayed on the
        # x axis, and the second on the y_axis
        # Note: This centering does not work in 3D. What we should do instead is take
        # the view direction vector, start at the point, and move backward along the
        # vector a certain amount to put the point in view.
        dims_displayed = self.viewer.dims.displayed
        x_dim = dims_displayed[-1]
        y_dim = dims_displayed[-2]

        # Rolling or transposing with the napari buttons can put an axis the tracks do
        # not span (a channel, say) on screen; centering on one is meaningless, so
        # leave the camera alone.
        if dims.to_tracks_axis(x_dim) is None or dims.to_tracks_axis(y_dim) is None:
            return

        # check whether the node location falls within what the canvas is showing,
        # then adjust the camera if needed
        _min_y, _max_y, _min_x, _max_x = self._visible_world_range()
        if not ((_min_x < point[x_dim] < _max_x) and (_min_y < point[y_dim] < _max_y)):
            camera = get_camera(self.viewer)
            camera_center = camera.center
            camera.center = (
                camera_center[0],
                point[y_dim],
                point[x_dim],
            )
