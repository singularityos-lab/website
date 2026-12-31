---
title: sinty.led
description: Public Foundation API of sinty.led, generated from the .fn sources.
sidebar:
  order: 23
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/led).

## Types

### `LedContext`

Named values that scene templates refer to as {name}. Copies share the values.

```foundation
struct LedContext
```

#### Methods

##### `ConnectChanged`

Calls handler with the name of every value that changes.

```foundation
fn ConnectChanged(self, $handler fn(String) void) i32
```

##### `DisconnectChanged`

Removes a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Expand`

Replaces every {name} in a template with its value.

```foundation
fn Expand(self, template String) String
```

##### `Keys`

Returns the names of the values set so far.

```foundation
fn Keys(self) texts.List
```

##### `Release`

Drops the values and handlers of every copy.

```foundation
fn Release(self) void
```

##### `SetValue`

Sets a value and tells listeners when it changed.

```foundation
fn SetValue(self, key String, value String) void
```

##### `Truthy`

Tells whether a condition holds: empty, or expanding to something
other than "", "0" or "false".

```foundation
fn Truthy(self, expression String) bool
```

##### `Value`

Returns a value, or "" when it was never set.

```foundation
fn Value(self, key String) String
```

### `LedDevice`

A connection to the LED matrix daemon. Copies share the connection.

```foundation
struct LedDevice
```

#### Fields

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

##### `Levels`

```foundation
Levels i32
```

##### `Firmware`

```foundation
Firmware u32
```

#### Methods

##### `Brightness`

Sets the brightness, 0 to 7.

```foundation
fn Brightness(self, level i32) bool
```

##### `Clear`

Turns every pixel off.

```foundation
fn Clear(self) bool
```

##### `Clone`

Returns a handle to the same connection.

```foundation
fn Clone(self) LedDevice
```

##### `Close`

Closes the connection for every copy, without calling the lost handlers.

```foundation
fn Close(self) void
```

##### `ConnectLost`

Calls handler once when the connection breaks.

```foundation
fn ConnectLost(self, $handler fn() void) i32
```

##### `Frame`

Shows a frame of one brightness level per pixel.

```foundation
fn Frame(self, pixels bytes.Bytes) bool
```

##### `Hold`

Keeps the current frame on screen while held.

```foundation
fn Hold(self, held bool) bool
```

##### `IsOpen`

Tells whether the connection is still open.

```foundation
fn IsOpen(self) bool
```

### `LedFrame`

One frame of a bitmap layer, one brightness level per pixel.

```foundation
struct LedFrame
```

Implements: `col.Cloner<LedFrame>`.

#### Fields

##### `DurationMs`

```foundation
DurationMs i32
```

##### `Pixels`

```foundation
Pixels col.Vec<i32>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) LedFrame
```

##### `Copy`

Returns an independent copy.

```foundation
fn Copy(self) LedFrame
```

### `LedLayer`

One drawing step of a scene.

```foundation
struct LedLayer
```

Implements: `col.Cloner<LedLayer>`.

#### Fields

##### `Kind`

```foundation
Kind LedLayerKind
```

##### `Name`

```foundation
Name String
```

##### `X`

```foundation
X i32
```

##### `Y`

```foundation
Y i32
```

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

##### `Level`

```foundation
Level i32
```

##### `When`

```foundation
When String
```

##### `BlinkMs`

```foundation
BlinkMs i32
```

##### `Visible`

```foundation
Visible bool
```

##### `Text`

```foundation
Text String
```

##### `Scroll`

```foundation
Scroll LedScroll
```

##### `Speed`

```foundation
Speed i32
```

##### `Gap`

```foundation
Gap i32
```

##### `Tracking`

```foundation
Tracking i32
```

##### `AlternateLevel`

```foundation
AlternateLevel i32
```

##### `Source`

```foundation
Source String
```

##### `Vertical`

```foundation
Vertical bool
```

##### `Frames`

```foundation
Frames col.Vec<LedFrame>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) LedLayer
```

##### `Copy`

Returns an independent copy.

```foundation
fn Copy(self) LedLayer
```

##### `FrameAt`

Returns the frame shown at a time, or nothing without frames.

```foundation
fn FrameAt(self, ms i64) Option<LedFrame>
```

##### `TotalMs`

Returns the length of one animation cycle in milliseconds.

```foundation
fn TotalMs(self) i32
```

### `LedScene`

A picture or animation for the matrix, drawn layer by layer.

```foundation
struct LedScene
```

#### Fields

##### `Name`

```foundation
Name String
```

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

##### `Layers`

```foundation
Layers col.Vec<LedLayer>
```

#### Methods

##### `Copy`

Returns an independent copy.

```foundation
fn Copy(self) LedScene
```

##### `Save`

Writes the scene file, creating its folder.

```foundation
fn Save(self, file String) Result<void, String>
```

##### `ToJson`

Returns the scene as an indented scene file.

```foundation
fn ToJson(self) String
```

## Enums

### `LedLayerKind`

What a layer draws.

```foundation
enum LedLayerKind
```

#### Variants

##### `Text`

```foundation
Text
```

##### `Bitmap`

```foundation
Bitmap
```

##### `Bar`

```foundation
Bar
```

### `LedScroll`

How a text layer moves.

```foundation
enum LedScroll
```

#### Variants

##### `Never`

```foundation
Never
```

##### `Auto`

```foundation
Auto
```

##### `Always`

```foundation
Always
```

## Functions

### `LedAnimated`

Tells whether a scene changes over time and needs frequent redraws.

```foundation
fn LedAnimated(scene LedScene, context LedContext) bool
```

### `LedDeviceOpen`

Connects to the matrix daemon and asks for the matrix size.

```foundation
fn LedDeviceOpen() Option<LedDevice>
```

### `LedDevicePresent`

Tells whether the matrix daemon is running.

```foundation
fn LedDevicePresent() bool
```

### `LedDeviceSocketPath`

The socket the matrix daemon listens on.

```foundation
fn LedDeviceSocketPath() String
```

### `LedDrawGlyph`

Draws one character through plot, which gets x, y and whether the
alternate level applies; returns its width.

```foundation
fn LedDrawGlyph(code u64, x i32, y i32, alternate bool, plot fn(i32, i32, bool) void) i32
```

### `LedDrawText`

Draws a text through plot; every second digit in a run uses the
alternate level.

```foundation
fn LedDrawText(value String, x i32, y i32, plot fn(i32, i32, bool) void, tracking i32) void
```

### `LedFontHeight`

Height of a glyph in pixels.

```foundation
fn LedFontHeight() i32
```

### `LedFontSpaceWidth`

Width of a space in pixels.

```foundation
fn LedFontSpaceWidth() i32
```

### `LedGlyphWidth`

Returns the width of a character in pixels.

```foundation
fn LedGlyphWidth(code u64) i32
```

### `LedLayerKindFrom`

Reads a layer kind from its identifier; unknown identifiers are text.

```foundation
fn LedLayerKindFrom(id String) LedLayerKind
```

### `LedLayerKindId`

The identifier of a layer kind in a scene file.

```foundation
fn LedLayerKindId(kind LedLayerKind) String
```

### `LedPixelBytes`

Packs rendered levels into bytes for the matrix.

```foundation
fn LedPixelBytes(pixels col.Vec<i32>) own bytes.Bytes
```

### `LedRender`

Draws a scene at a time, returning one brightness level per pixel.

```foundation
fn LedRender(scene LedScene, context LedContext, ms i64) col.Vec<i32>
```

### `LedSceneBuiltin`

Returns a scene that comes with the system; unknown identifiers give the
clock.

```foundation
fn LedSceneBuiltin(id String, width i32, height i32) LedScene
```

### `LedSceneBuiltinIds`

The identifiers of the scenes that come with the system.

```foundation
fn LedSceneBuiltinIds() texts.List
```

### `LedSceneFormat`

The file format identifier of a scene.

```foundation
fn LedSceneFormat() String
```

### `LedSceneFromJson`

Reads a scene file.

```foundation
fn LedSceneFromJson(data String) Result<LedScene, String>
```

### `LedSceneLoad`

Reads a scene file from disk.

```foundation
fn LedSceneLoad(file String) Result<LedScene, String>
```

### `LedSceneUserDir`

The folder holding the user's own scenes.

```foundation
fn LedSceneUserDir() String
```

### `LedSceneVersion`

The newest scene file version this code reads.

```foundation
fn LedSceneVersion() i32
```

### `LedScrollFrom`

Reads a scroll mode from its identifier; unknown identifiers never scroll.

```foundation
fn LedScrollFrom(id String) LedScroll
```

### `LedScrollId`

The identifier of a scroll mode in a scene file.

```foundation
fn LedScrollId(scroll LedScroll) String
```

### `LedTextWidth`

Returns the width of a text in pixels with the given space between
characters.

```foundation
fn LedTextWidth(value String, tracking i32) i32
```

### `NewLedContext`

Returns an empty context.

```foundation
fn NewLedContext() LedContext
```

### `NewLedFrame`

Returns a dark frame of the given size lasting 100 ms.

```foundation
fn NewLedFrame(width i32, height i32) LedFrame
```

### `NewLedLayer`

Returns a text layer with the default settings.

```foundation
fn NewLedLayer() LedLayer
```

### `NewLedScene`

Returns an empty scene.

```foundation
fn NewLedScene(name String, width i32, height i32) LedScene
```

### `NewLedTextLayer`

Returns a text layer showing a template.

```foundation
fn NewLedTextLayer(template String) LedLayer
```
