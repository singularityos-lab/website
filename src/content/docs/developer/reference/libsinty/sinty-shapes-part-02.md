---
title: sinty.shapes part 2 of 2
description: Public Foundation API of sinty.shapes, part 2 of 2, generated from the .fn sources.
sidebar:
  order: 48.666666666666664
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/shapes).

Part 2 of 2 of the sinty.shapes reference (26 declarations).

- [Package overview](/developer/reference/libsinty/sinty-shapes/)
- [Previous part](/developer/reference/libsinty/sinty-shapes-part-01/)

## Functions

### `Reversed`

```foundation
fn Reversed(pts cells.List<Point>) cells.List<Point>
```

### `SegKindOf`

Returns the value with a number, or the first one.

```foundation
fn SegKindOf(value i32) SegKind
```

### `SegmentIntersection`

```foundation
fn SegmentIntersection(a Point, b Point, c Point, d Point, &hit Point, &t f64, &u f64) bool
```

### `SignedArea`

```foundation
fn SignedArea(pts cells.List<Point>) f64
```

### `Simplify`

```foundation
fn Simplify(pts cells.List<Point>, tolerance f64) cells.List<Point>
```

### `SmoothCatmullRom`

```foundation
fn SmoothCatmullRom(pts cells.List<Point>, steps i32) cells.List<Point>
```

### `StrokeAlignOf`

Returns the value with a number, or the first one.

```foundation
fn StrokeAlignOf(value i32) StrokeAlign
```

### `StrokeOutlineBuild`

```foundation
fn StrokeOutlineBuild(centers cells.List<Point>, widths samples.Doubles, roundCaps bool) cells.List<Point>
```

### `StrokeOutlineCap`

```foundation
fn StrokeOutlineCap(c Point, from Point, to Point, r f64) cells.List<Point>
```

### `StrokeOutlineToPath`

```foundation
fn StrokeOutlineToPath(outline cells.List<Point>) PathData
```

### `WarpHomography`

```foundation
fn WarpHomography(src cells.List<Point>, dst cells.List<Point>) samples.Doubles
```

### `WarpMesh`

```foundation
fn WarpMesh(grid cells.List<Point>, rows i32, cols i32, box Rect, p Point) Point
```

### `WarpPreset`

```foundation
fn WarpPreset(style WarpStyle, box Rect, p Point, bend f64, hdist f64, vdist f64, vertical bool) Point
```

### `WarpProject`

```foundation
fn WarpProject(h samples.Doubles, p Point) Point
```

### `WarpPuckerBloat`

```foundation
fn WarpPuckerBloat(source PathData, amount f64) PathData
```

### `WarpRoughen`

```foundation
fn WarpRoughen(source PathData, size f64, detail i32, smooth bool, seed u32) PathData
```

### `WarpStyleFromId`

```foundation
fn WarpStyleFromId(id String) WarpStyle
```

### `WarpStyleIds`

```foundation
fn WarpStyleIds() cells.List<String>
```

### `WarpStyleOf`

Returns the value with a number, or the first one.

```foundation
fn WarpStyleOf(value i32) WarpStyle
```

### `WarpTwist`

```foundation
fn WarpTwist(source PathData, degrees f64) PathData
```

### `WarpZigzag`

```foundation
fn WarpZigzag(source PathData, size f64, ridges i32, smooth bool) PathData
```

### `ZeroBezier`

```foundation
fn ZeroBezier() Bezier
```

### `ZeroPathSample`

```foundation
fn ZeroPathSample() PathSample
```

### `ZeroPoint`

```foundation
fn ZeroPoint() Point
```

### `ZeroRect`

```foundation
fn ZeroRect() Rect
```

### `ZeroStrokeSample`

```foundation
fn ZeroStrokeSample() StrokeSample
```
