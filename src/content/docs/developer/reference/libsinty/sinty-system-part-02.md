---
title: sinty.system part 2 of 2
description: Public Foundation API of sinty.system, part 2 of 2, generated from the .fn sources.
sidebar:
  order: 54.666666666666664
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/system).

Part 2 of 2 of the sinty.system reference (28 declarations).

- [Package overview](/developer/reference/libsinty/sinty-system/)
- [Previous part](/developer/reference/libsinty/sinty-system-part-01/)

## Functions

### `ThumbnailFileName`

Returns the file name of the thumbnail of an address.

```foundation
fn ThumbnailFileName(uri String) String
```

### `ThumbnailPath`

Returns where the thumbnail of an address at a size lives.

```foundation
fn ThumbnailPath(uri String, size ThumbnailSize) String
```

### `ThumbnailRoot`

Returns the thumbnail cache directory.

```foundation
fn ThumbnailRoot() String
```

### `ThumbnailScale`

Returns an image size shrunk so its longest side fits in pixels; images
already small enough keep their size.

```foundation
fn ThumbnailScale(width i32, height i32, pixels i32) PixelSize
```

### `ThumbnailSizeAt`

Returns the size at a position from smallest, 0 to 3.

```foundation
fn ThumbnailSizeAt(index i32) ThumbnailSize
```

### `ThumbnailSizeFor`

Returns the smallest size that holds a number of pixels.

```foundation
fn ThumbnailSizeFor(pixels i32) ThumbnailSize
```

### `ThumbnailSizeIndex`

Returns the position of a size from smallest.

```foundation
fn ThumbnailSizeIndex(size ThumbnailSize) i32
```

### `TileLeaf`

Returns a tile leaf.

```foundation
fn TileLeaf(id String) own TileNode
```

### `TileSplit`

Returns a split of two nodes; the ratio is kept between 0.05 and 0.95.

```foundation
fn TileSplit(horizontal bool, $start own TileNode, $end own TileNode, ratio f64) own TileNode
```

### `TileTreeFromJson`

Reads a layout written by ToJson.

Returns nothing unless the layout holds exactly the expected tiles, each
once.

```foundation
fn TileTreeFromJson(source String, expected texts.List) Option<TileTree>
```

### `TileZoneAt`

Returns the zone of a tile under a point, from the tile size.

```foundation
fn TileZoneAt(x f64, y f64, width f64, height f64) TileZone
```

### `TimezoneCoordinates`

Finds the coordinates of a time zone in the zone tables of a directory.

An empty directory means TZDIR or /usr/share/zoneinfo.

```foundation
fn TimezoneCoordinates(zone String, directory String) Option<Coordinates>
```

### `Timezones`

Lists the installed time zone ids, such as Europe/Rome.

Falls back to a few common zones when no zone table is installed.

```foundation
fn Timezones() texts.List
```

### `TimezonesIn`

Lists the time zone ids of a zoneinfo directory in locale order.

```foundation
fn TimezonesIn(directory String) texts.List
```

### `TopProcess`

Finds the busiest process between two ProcessTimes snapshots.

```foundation
fn TopProcess(before TextMap, after TextMap, seconds f64) BusyProcess
```

### `UnescapeMountPath`

Decodes the octal escapes of a mount table path, such as \040.

```foundation
fn UnescapeMountPath(path String) String
```

### `UpdateBackendOf`

Reads a backend name; unknown names pick automatically.

```foundation
fn UpdateBackendOf(value String) UpdateBackend
```

### `UserProfileDirectory`

Returns where the user keeps color profiles.

```foundation
fn UserProfileDirectory() String
```

### `UtilizationRowLimit`

Returns the most rows a utilization list holds.

```foundation
fn UtilizationRowLimit() i32
```

### `ValidFirewallId`

Tells whether a rule id is 1 to 32 lowercase letters, digits or dashes.

```foundation
fn ValidFirewallId(id String) bool
```

### `ValidFirewallPorts`

Tells whether every port of a non-empty list parses.

```foundation
fn ValidFirewallPorts(ports texts.List) bool
```

### `VcpBrightness`

Returns the VCP code of the brightness feature.

```foundation
fn VcpBrightness() u8
```

### `VirtualGpu`

Returns the name of a virtual GPU vendor id, or an empty text.

```foundation
fn VirtualGpu(vendor String) String
```

### `WarmMarginMillidegrees`

Returns the margin at or above which a sensor is warm but not notable.

```foundation
fn WarmMarginMillidegrees() i32
```

### `WatchUevents`

Watches kernel device events of some subsystems, such as backlight and drm, as GUdevClient does: each entry is a
subsystem or subsystem/devtype, and an empty list watches every device. The handler gets the action, the subsystem
and the device name on the main loop. None when udev is not available.

```foundation
fn WatchUevents(subsystems texts.List, $handler fn(String, String, String) void) Option<UeventWatch>
```

### `WholeFile`

Returns the text of a file, or an empty text when it cannot be read.

```foundation
fn WholeFile(path String) String
```

### `WordListDirectory`

Returns the directory holding the installed word lists.

```foundation
fn WordListDirectory() String
```

### `WordListLanguages`

Lists the languages with an installed word list, such as it_IT.

```foundation
fn WordListLanguages() texts.List
```
