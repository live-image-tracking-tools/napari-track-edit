from pathlib import Path

import zarr
from funtracks.utils import get_store_path
from qtpy.QtWidgets import (
    QLayout,
)


def geff_group_path(root: zarr.Group) -> Path:
    """Return the filesystem path to a geff zarr group.

    Handles both zarr v2 and v3: works from the group's store and its relative
    path within that store, rather than v3-only attributes like `store_path`.

    Args:
        root (zarr.Group): The geff group (may be a subgroup of its store).

    Returns:
        Path: The filesystem path to the geff group itself.
    """
    return get_store_path(root.store) / Path(root.path)


def find_geff_group(group: zarr.Group) -> zarr.Group | None:
    """Recursively search for a Zarr group with 'geff' in its .zattrs.

    Args:
        group (zarr.Group): The Zarr group to search within.

    Returns:
        zarr.Group | None: The first group found with 'geff' in its .zattrs, or None if
            not found.
    """

    if "geff" in group.attrs:
        return group

    for key in group.group_keys():
        subgroup = group[key]
        if isinstance(subgroup, zarr.Group):
            found = find_geff_group(subgroup)
            if found:
                return found
    return None


def geff_segmentation_scale(root: zarr.Group) -> list[float] | None:
    """The segmentation scale recorded in a geff written by funtracks/tracksdata.

    Mirrors how funtracks resolves ``Tracks.scale`` on import: the scale lives in the
    tracksdata graph metadata, which is spatial only, so a dummy time scale is
    prepended. That metadata is the only place a geff with world-unit positions
    keeps its segmentation scale (its axes carry no scale then).

    Legacy funtracks geffs (a funtracks block without a version) kept the
    segmentation scale in the axes instead, as do geffs from other writers. For
    those this returns None, and the axes are the place to look.

    Args:
        root (zarr.Group): The geff group.

    Returns:
        list[float] | None: The scale [t, (z), y, x], or None if not recorded.
    """
    extra = dict(root.attrs.get("geff", {})).get("extra") or {}
    funtracks_extra = extra.get("funtracks")
    if funtracks_extra is not None and "version" not in funtracks_extra:
        return None
    spatial = (extra.get("tracksdata") or {}).get("scale")
    if spatial is None:
        return None
    return [1.0, *(float(s) for s in spatial)]


def clear_layout(layout: QLayout) -> None:
    """Recursively clear all widgets and layouts in a QLayout.

    Args:
        layout (QLayout): The layout to clear.
    """
    while layout.count():
        item = layout.takeAt(0)
        widget = item.widget()
        if widget is not None:
            widget.setParent(None)
            widget.deleteLater()
        # If the item is a layout itself, clear it recursively
        elif item.layout() is not None:
            clear_layout(item.layout())
