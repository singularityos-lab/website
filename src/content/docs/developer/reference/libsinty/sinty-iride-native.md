---
title: sinty.iride.native
description: Public Foundation API of sinty.iride.native, generated from the .fn sources.
sidebar:
  order: 18
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/iride).

## Types

### `FrameBuffer`

Owned RGBA/BGRA pixel buffer for iride_frame and iride_tint.

```foundation
struct FrameBuffer
```

#### Methods

##### `CopyBytes`

Copies the current pixel contents into an owned bytes.Bytes.

```foundation
fn CopyBytes(self) own bytes.Bytes
```

##### `Len`

Returns the buffer size in bytes.

```foundation
fn Len(self) usize
```

### `LookResult`

Decoded monochrome/accented variant slices returned by Look.

```foundation
struct LookResult
```

#### Fields

##### `Black`

Primary monochrome/dark-or-light variant payload.

```foundation
Black own bytes.Bytes
```

##### `White`

Optional white mask variant payload for accent tinting.

```foundation
White Option<own bytes.Bytes>
```

### `MotionInfo`

Motion metadata returned by Motion.

```foundation
struct MotionInfo
```

#### Fields

##### `Duration`

Animation duration in milliseconds.

```foundation
Duration u32
```

##### `Side`

Output pixel side length.

```foundation
Side u32
```

##### `WorkSize`

Required work buffer size in bytes.

```foundation
WorkSize usize
```

### `WorkBuffer`

Owned mutable scratch buffer for iride_prepare and iride_frame.

```foundation
struct WorkBuffer
```

#### Methods

##### `Len`

Returns the buffer size in bytes.

```foundation
fn Len(self) usize
```

## Enums

### `Scheme`

Color scheme passed to libiride variant/look selection.

```foundation
enum Scheme
```

#### Variants

##### `Light`

Light appearance variant.

```foundation
Light
```

##### `Dark`

Dark appearance variant.

```foundation
Dark
```

## Functions

### `Check`

Validates whether data is a well-formed Iride archive.

```foundation
fn Check(data bytes.Bytes) bool
```

### `Frame`

Renders one frame at msec into out.

```foundation
fn Frame(data bytes.Bytes, pixels u32, msec f64, work WorkBuffer, out FrameBuffer) bool
```

### `Look`

Selects the variant(s) matching scheme and accenting from data.

```foundation
fn Look(data bytes.Bytes, scheme Scheme, accented bool) Option<LookResult>
```

### `Motion`

Queries motion duration, output side length, and work buffer size.

```foundation
fn Motion(data bytes.Bytes, pixels u32) Option<MotionInfo>
```

### `NewFrameBuffer`

Allocates a zero-initialized FrameBuffer for a side x side BGRA frame.

```foundation
fn NewFrameBuffer(side u32) FrameBuffer
```

### `NewWorkBuffer`

Allocates a zero-initialized WorkBuffer of size bytes.

```foundation
fn NewWorkBuffer(size usize) WorkBuffer
```

### `NoAccent`

Sentinel RGB value indicating no accent color tinting.

```foundation
fn NoAccent() u32
```

### `Prepare`

Initializes work for rendering animation frames at pixels resolution.

```foundation
fn Prepare(data bytes.Bytes, pixels u32, &work WorkBuffer) bool
```

### `Tint`

Tints black and white frames with rgb into out.

```foundation
fn Tint(black FrameBuffer, white FrameBuffer, rgb u32, &out FrameBuffer) bool
```

### `TintInPlace`

Tints pixels in-place using white and rgb.

```foundation
fn TintInPlace(pixels FrameBuffer, white FrameBuffer, rgb u32) bool
```
