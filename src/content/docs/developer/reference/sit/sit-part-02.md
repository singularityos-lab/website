---
title: sit part 2 of 18
description: Public Foundation API of sit, part 2 of 18, generated from the .fn sources.
sidebar:
  order: 1.1052631578947367
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/sit).

Part 2 of 18 of the sit reference (142 declarations).

- [Package overview](/developer/reference/sit/sit/)
- [Previous part](/developer/reference/sit/sit-part-01/)
- [Next part](/developer/reference/sit/sit-part-03/)

## Types

### `GestureRotate`

GtkGestureRotate: two touch points or a two-finger touchpad pinch that turn.

```foundation
struct GestureRotate
```

Implements: `EventController`, `Gesture`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetAngleDelta`

gtk_gesture_rotate_get_angle_delta.

```foundation
fn GetAngleDelta(self) f64
```

##### `OnAngleChanged`

GtkGestureRotate::angle-changed: the angle of the points and the turn since begin, in radians.

```foundation
fn OnAngleChanged(self, $handler fn(f64, f64) void) SignalHandler
```

### `GestureStylus`

GtkGestureStylus.

```foundation
struct GestureStylus
```

Implements: `EventController`, `Gesture`, `GestureSingle`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetAxes`

```foundation
fn GetAxes(self, axes [AxisUse]) Option<own arena<f64>>
```

##### `GetAxis`

```foundation
fn GetAxis(self, axis AxisUse) Option<f64>
```

##### `GetDeviceTool`

```foundation
fn GetDeviceTool(self) Option<DeviceTool>
```

##### `GetStylusOnly`

```foundation
fn GetStylusOnly(self) bool
```

##### `OnDown`

```foundation
fn OnDown(self, $handler fn(f64, f64) void) SignalHandler
```

##### `OnMotion`

```foundation
fn OnMotion(self, $handler fn(f64, f64) void) SignalHandler
```

##### `OnProximity`

```foundation
fn OnProximity(self, $handler fn(f64, f64) void) SignalHandler
```

##### `OnStylusOnlyChanged`

```foundation
fn OnStylusOnlyChanged(self, $handler fn() void) SignalHandler
```

##### `OnUp`

```foundation
fn OnUp(self, $handler fn(f64, f64) void) SignalHandler
```

##### `SetStylusOnly`

```foundation
fn SetStylusOnly(self, only bool) void
```

### `GestureSwipe`

```foundation
struct GestureSwipe
```

Implements: `EventController`, `Gesture`, `GestureSingle`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetVelocity`

```foundation
fn GetVelocity(self) Option<[2]f64>
```

##### `OnSwipe`

```foundation
fn OnSwipe(self, $handler fn(f64, f64) void) SignalHandler
```

### `GestureZoom`

GtkGestureSwipe.
GtkGestureZoom: two touch points or a two-finger touchpad pinch.

```foundation
struct GestureZoom
```

Implements: `EventController`, `Gesture`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetScaleDelta`

gtk_gesture_zoom_get_scale_delta.

```foundation
fn GetScaleDelta(self) f64
```

##### `OnScaleChanged`

GtkGestureZoom::scale-changed: the distance between the points over the distance at begin.

```foundation
fn OnScaleChanged(self, $handler fn(f64) void) SignalHandler
```

### `Glass`

SitGlass: the parameters of native glass.

```foundation
struct Glass
```

#### Fields

##### `Blur`

```foundation
Blur f32
```

##### `Refraction`

```foundation
Refraction f32
```

##### `Bezel`

```foundation
Bezel f32
```

##### `Zoom`

```foundation
Zoom f32
```

##### `Saturation`

```foundation
Saturation f32
```

##### `Opacity`

```foundation
Opacity f32
```

### `GlyphAtlas`

Glyph coverage cache for one window, packed into RGBA shelves the renderer samples.

```foundation
struct GlyphAtlas
```

#### Methods

##### `Cached`

The slot already holding the image stored under key, if any.

```foundation
fn Cached(&self, key u64) Option<GlyphSlot>
```

##### `Filling`

Tells one filling of the atlas from the next: a slot is good as long as this stays the same.

```foundation
fn Filling(self) u32
```

##### `Glyph`

Returns the slot for glyph of face at the quarter-pixel phase, rasterizing it on first use.

```foundation
fn Glyph(&self, &face textFace, faceId u32, glyph u32, phaseX u32, phaseY u32) Option<GlyphSlot>
```

##### `Overflowed`

Tells whether a store failed for lack of room since the last reset.

```foundation
fn Overflowed(self) bool
```

##### `Reset`

Drops every cached image and clears the pixels, as GskGpuCache drops a full atlas; callers
rebuild the frame that overflowed so no node keeps a stale slot.

```foundation
fn Reset(&self) void
```

##### `RowSince`

The first row that changed after version.

```foundation
fn RowSince(&self, version u32) i32
```

##### `Size`

```foundation
fn Size(self) i32
```

##### `Snapshot`

Copies the rows in use from first on for the render thread.

```foundation
fn Snapshot(self, first i32) own bytes.Bytes
```

##### `StoreImage`

Stores a premultiplied RGBA image under key and returns its slot.

```foundation
fn StoreImage(&self, key u64, &layer rgbaLayer) Option<GlyphSlot>
```

##### `StoreMask`

Stores width * height coverage cells of mask, whose rows are mask.width cells apart, under key.

```foundation
fn StoreMask(&self, key u64, &mask nativeGrid, width i32, height i32) Option<GlyphSlot>
```

##### `Version`

```foundation
fn Version(self) u32
```

### `GlyphSlot`

Where one rasterized glyph sits in the atlas, with its bearing from the pen position.

```foundation
struct GlyphSlot
```

#### Fields

##### `Color`

```foundation
Color bool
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

##### `Left`

```foundation
Left i32
```

##### `Top`

```foundation
Top i32
```

### `GpuDraw`

A run of instances drawn into Pass (a group index, or -1 for the window) sampling Group (-1 for none).

```foundation
struct GpuDraw
```

#### Fields

##### `First`

```foundation
First u32
```

##### `Count`

```foundation
Count u32
```

##### `Group`

```foundation
Group i32
```

##### `Pass`

```foundation
Pass i32
```

##### `Blend`

```foundation
Blend i32
```

### `GpuGroup`

An offscreen the frame renders before the window, in device pixels of the window.

```foundation
struct GpuGroup
```

#### Fields

##### `X`

```foundation
X f32
```

##### `Y`

```foundation
Y f32
```

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

##### `Effect`

```foundation
Effect i32
```

##### `Size`

```foundation
Size i32
```

##### `Alpha`

```foundation
Alpha i32
```

##### `Spare`

```foundation
Spare i32
```

##### `Source`

```foundation
Source i32
```

##### `Aux`

```foundation
Aux i32
```

##### `Late`

```foundation
Late i32
```

##### `Params`

```foundation
Params [12]f32
```

### `GpuNode`

One instance of the node shader, laid out as the vertex input of the pipeline.

```foundation
struct GpuNode
```

#### Fields

##### `Bounds`

```foundation
Bounds [4]f32
```

##### `Outline`

```foundation
Outline [4]f32
```

##### `CornerWidths`

```foundation
CornerWidths [4]f32
```

##### `CornerHeights`

```foundation
CornerHeights [4]f32
```

##### `Edge`

```foundation
Edge [4]f32
```

##### `Color`

```foundation
Color [4]f32
```

##### `Uv`

```foundation
Uv [4]f32
```

##### `Params`

```foundation
Params [4]f32
```

##### `ClipRect`

```foundation
ClipRect [4]f32
```

##### `ClipWidths`

```foundation
ClipWidths [4]f32
```

##### `ClipHeights`

```foundation
ClipHeights [4]f32
```

##### `Masks`

```foundation
Masks [4]f32
```

##### `ClipCut`

```foundation
ClipCut [4]f32
```

### `GpuStop`

One gradient stop as the fragment shader reads it: the unpremultiplied color, then the offset.

```foundation
struct GpuStop
```

#### Fields

##### `Color`

```foundation
Color [4]f32
```

##### `Data`

```foundation
Data [4]f32
```

### `GpuTexture`

One entry of a frame's texture table: the canvas, its size, and where its pixels start in
the frame's pixel run, with a zero length when the render thread already has them.

```foundation
struct GpuTexture
```

#### Fields

##### `Key`

```foundation
Key u64
```

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

##### `Offset`

```foundation
Offset u64
```

##### `Length`

```foundation
Length u64
```

##### `Format`

```foundation
Format i32
```

### `GradientPlacement`

Where a gradient image sits: its origin, size and, per axis, the tile period (0 for one copy).

```foundation
struct GradientPlacement
```

#### Fields

##### `X`

```foundation
X f32
```

##### `Y`

```foundation
Y f32
```

##### `Width`

```foundation
Width f32
```

##### `Height`

```foundation
Height f32
```

##### `PeriodX`

```foundation
PeriodX f32
```

##### `PeriodY`

```foundation
PeriodY f32
```

### `GradientStop`

A colour stop of a snapshot gradient.

```foundation
struct GradientStop
```

#### Fields

##### `Offset`

```foundation
Offset f64
```

##### `Color`

```foundation
Color Rgba
```

### `GraphicsOffload`

GtkGraphicsOffload.

```foundation
struct GraphicsOffload
```

Implements: `Widget`, `IsGraphicsOffload`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `Grid`

SitGrid: children placed in cells of rows and columns, spanning any number of them.

```foundation
struct Grid
```

Implements: `Widget`, `Orientable`.

#### Methods

##### `Attach`

```foundation
fn Attach(self, child Widget, column i32, row i32, width i32, height i32) void
```

##### `AttachNextTo`

```foundation
fn AttachNextTo(self, child Widget, sibling Widget, side PositionType, width i32, height i32) void
```

##### `GetBaselineRow`

```foundation
fn GetBaselineRow(self) i32
```

##### `GetChildAt`

```foundation
fn GetChildAt(self, column i32, row i32) Option<WidgetRef>
```

##### `GetColumnHomogeneous`

```foundation
fn GetColumnHomogeneous(self) bool
```

##### `GetColumnSpacing`

```foundation
fn GetColumnSpacing(self) u32
```

##### `GetRowBaselinePosition`

```foundation
fn GetRowBaselinePosition(self, row i32) BaselinePosition
```

##### `GetRowHomogeneous`

```foundation
fn GetRowHomogeneous(self) bool
```

##### `GetRowSpacing`

```foundation
fn GetRowSpacing(self) u32
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `InsertColumn`

```foundation
fn InsertColumn(self, position i32) void
```

##### `InsertNextTo`

```foundation
fn InsertNextTo(self, sibling Widget, side PositionType) void
```

##### `InsertRow`

```foundation
fn InsertRow(self, position i32) void
```

##### `QueryChild`

```foundation
fn QueryChild(self, child Widget) GridQueryChildResult
```

##### `Remove`

```foundation
fn Remove(self, child Widget) void
```

##### `RemoveColumn`

```foundation
fn RemoveColumn(self, position i32) void
```

##### `RemoveRow`

```foundation
fn RemoveRow(self, position i32) void
```

##### `SetBaselineRow`

```foundation
fn SetBaselineRow(self, row i32) void
```

##### `SetColumnHomogeneous`

```foundation
fn SetColumnHomogeneous(self, homogeneous bool) void
```

##### `SetColumnSpacing`

```foundation
fn SetColumnSpacing(self, spacing u32) void
```

##### `SetRowBaselinePosition`

```foundation
fn SetRowBaselinePosition(self, row i32, position BaselinePosition) void
```

##### `SetRowHomogeneous`

```foundation
fn SetRowHomogeneous(self, homogeneous bool) void
```

##### `SetRowSpacing`

```foundation
fn SetRowSpacing(self, spacing u32) void
```

### `GridQueryChildResult`

The cell, size and span of a grid child, as sit_grid_query_child reports them.

```foundation
struct GridQueryChildResult
```

#### Fields

##### `Column`

```foundation
Column i32
```

##### `Row`

```foundation
Row i32
```

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

### `GridView`

GtkGridView: the items of a selection model in a grid of widgets made by a factory.

```foundation
struct GridView
```

Implements: `Widget`, `IsScrollable`.

#### Methods

##### `GetEnableRubberband`

```foundation
fn GetEnableRubberband(self) bool
```

##### `GetFactory`

```foundation
fn GetFactory(self) Option<ListItemFactory>
```

##### `GetHadjustment`

```foundation
fn GetHadjustment(self) Option<Adjustment>
```

##### `GetHscrollPolicy`

```foundation
fn GetHscrollPolicy(self) ScrollablePolicy
```

##### `GetMaxColumns`

```foundation
fn GetMaxColumns(self) u32
```

##### `GetMinColumns`

```foundation
fn GetMinColumns(self) u32
```

##### `GetModel`

```foundation
fn GetModel(self) Option<SelectionModel>
```

##### `GetSingleClickActivate`

```foundation
fn GetSingleClickActivate(self) bool
```

##### `GetTabBehavior`

```foundation
fn GetTabBehavior(self) ListTabBehavior
```

##### `GetVadjustment`

```foundation
fn GetVadjustment(self) Option<Adjustment>
```

##### `GetVscrollPolicy`

```foundation
fn GetVscrollPolicy(self) ScrollablePolicy
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnActivate`

GtkGridView::activate.

```foundation
fn OnActivate(self, $handler fn(u32) void) Subscription
```

##### `ScrollTo`

gtk_grid_view_scroll_to.

```foundation
fn ScrollTo(self, pos u32, flags u32, scroll IsScrollInfo) void
```

##### `SetEnableRubberband`

```foundation
fn SetEnableRubberband(self, enableRubberband bool) void
```

##### `SetFactory`

```foundation
fn SetFactory(self, factory IsListItemFactory) void
```

##### `SetHadjustment`

```foundation
fn SetHadjustment(self, adjustment Adjustment) void
```

##### `SetHscrollPolicy`

```foundation
fn SetHscrollPolicy(self, policy ScrollablePolicy) void
```

##### `SetMaxColumns`

```foundation
fn SetMaxColumns(self, maxColumns u32) void
```

##### `SetMinColumns`

```foundation
fn SetMinColumns(self, minColumns u32) void
```

##### `SetModel`

```foundation
fn SetModel(self, model IsSelectionModel) void
```

##### `SetSingleClickActivate`

```foundation
fn SetSingleClickActivate(self, singleClickActivate bool) void
```

##### `SetTabBehavior`

```foundation
fn SetTabBehavior(self, tabBehavior ListTabBehavior) void
```

##### `SetVadjustment`

```foundation
fn SetVadjustment(self, adjustment Adjustment) void
```

##### `SetVscrollPolicy`

```foundation
fn SetVscrollPolicy(self, policy ScrollablePolicy) void
```

##### `UnsetFactory`

```foundation
fn UnsetFactory(self) void
```

##### `UnsetHadjustment`

```foundation
fn UnsetHadjustment(self) void
```

##### `UnsetModel`

```foundation
fn UnsetModel(self) void
```

##### `UnsetVadjustment`

```foundation
fn UnsetVadjustment(self) void
```

### `HarfBuzzFeature`

```foundation
struct HarfBuzzFeature
```

#### Fields

##### `Tag`

```foundation
Tag u32
```

##### `Value`

```foundation
Value u32
```

##### `Start`

```foundation
Start u32
```

##### `End`

```foundation
End u32
```

### `HarfBuzzFontExtents`

```foundation
struct HarfBuzzFontExtents
```

#### Fields

##### `Ascender`

```foundation
Ascender i32
```

##### `Descender`

```foundation
Descender i32
```

##### `LineGap`

```foundation
LineGap i32
```

##### `Reserved9`

```foundation
Reserved9 i32
```

##### `Reserved8`

```foundation
Reserved8 i32
```

##### `Reserved7`

```foundation
Reserved7 i32
```

##### `Reserved6`

```foundation
Reserved6 i32
```

##### `Reserved5`

```foundation
Reserved5 i32
```

##### `Reserved4`

```foundation
Reserved4 i32
```

##### `Reserved3`

```foundation
Reserved3 i32
```

##### `Reserved2`

```foundation
Reserved2 i32
```

##### `Reserved1`

```foundation
Reserved1 i32
```

### `HarfBuzzGlyphInfo`

```foundation
struct HarfBuzzGlyphInfo
```

#### Fields

##### `Codepoint`

```foundation
Codepoint u32
```

##### `Mask`

```foundation
Mask u32
```

##### `Cluster`

```foundation
Cluster u32
```

##### `Var1`

```foundation
Var1 u32
```

##### `Var2`

```foundation
Var2 u32
```

### `HarfBuzzGlyphPosition`

```foundation
struct HarfBuzzGlyphPosition
```

#### Fields

##### `XAdvance`

```foundation
XAdvance i32
```

##### `YAdvance`

```foundation
YAdvance i32
```

##### `XOffset`

```foundation
XOffset i32
```

##### `YOffset`

```foundation
YOffset i32
```

##### `Var`

```foundation
Var u32
```

### `HeaderBar`

GtkHeaderBar: a titlebar with the window title, packed children at both ends and the window
controls.

```foundation
struct HeaderBar
```

Implements: `Widget`, `IsHeaderBar`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `IconPaintable`

GtkIconPaintable.

```foundation
struct IconPaintable
```

Implements: `IsPaintable`, `IsIconPaintable`.

#### Methods

##### `PaintableId`

```foundation
fn PaintableId(self) PaintableId
```

##### `RenderTexture`

The icon drawn on its own at side by side pixels, as gsk_cairo_renderer_render_texture draws its node; it
needs no window.

```foundation
fn RenderTexture(self, side i32) Option<Texture>
```

### `IconTheme`

GtkIconTheme.

```foundation
struct IconTheme
```

Implements: `IsIconTheme`.

#### Methods

##### `IconThemeIndex`

```foundation
fn IconThemeIndex(self) u32
```

### `Image`

```foundation
struct Image
```

Implements: `Widget`, `IsImage`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `ImageAnimation`

GdkPixbufAnimation and its iterator: an animated GIF or WebP file played frame by frame.

```foundation
struct ImageAnimation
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

#### Methods

##### `Advance`

gdk_pixbuf_animation_iter_advance: moves to the next frame and starts over at the end.

```foundation
fn Advance(&self) void
```

##### `Delay`

gdk_pixbuf_animation_iter_get_delay_time: how long the current frame shows, in
milliseconds; -1 when it stays.

```foundation
fn Delay(self) i32
```

##### `Frame`

gdk_pixbuf_animation_iter_get_pixbuf: the current frame.

```foundation
fn Frame(&self) Texture
```

### `ImageSize`

Dimensions reported by an image header.

```foundation
struct ImageSize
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

### `ImageSurface`

cairo_image_surface_t in CAIRO_FORMAT_ARGB32: premultiplied pixels, blue first in memory.

```foundation
struct ImageSurface
```

#### Methods

##### `AddOutline`

cairo_pdf_surface_add_outline: parent zero is the root; answers the number of the new entry. link holds
dest='name', page=N or uri='address'; flags are 1 open, 2 bold, 4 italic.

```foundation
fn AddOutline(self, parent i32, title String, link String, flags i32) i32
```

##### `Clone`

Another owner of the same surface.

```foundation
fn Clone(self) own ImageSurface
```

##### `EditMemory`

Hands the premultiplied BGRA pixels to a function that works on them in place: four bytes a pixel in
every format, rows without padding. The function must not reach a canvas or a surface.

```foundation
fn EditMemory(self, change fn(*u8, i32, i32) void) void
```

##### `Finish`

cairo_surface_finish: writes the document of a PDF or SVG surface.

```foundation
fn Finish(self) void
```

##### `Flush`

```foundation
fn Flush(self) void
```

##### `Format`

```foundation
fn Format(self) SurfaceFormat
```

##### `Height`

```foundation
fn Height(self) i32
```

##### `Identity`

A number that names the surface among those alive.

```foundation
fn Identity(self) u64
```

##### `InkExtents`

cairo_recording_surface_ink_extents: left, top, right and bottom of what the recording draws.

```foundation
fn InkExtents(self) [4]f64
```

##### `IsVector`

Reports whether drawing is kept as shapes, as in PDF, SVG and recording surfaces, and not as pixels.

```foundation
fn IsVector(self) bool
```

##### `MarkDirty`

```foundation
fn MarkDirty(self) void
```

##### `PixelAt`

The premultiplied pixel at x, y as 0xAARRGGBB, 0 outside the surface.

```foundation
fn PixelAt(self, x i32, y i32) u32
```

##### `Pixels`

The rows of the surface: BGRA premultiplied, Stride bytes each.

```foundation
fn Pixels(self) own bytes.Bytes
```

##### `RestrictToVersion`

```foundation
fn RestrictToVersion(self, version PdfVersion) void
```

##### `Same`

Whether both handles name the same surface.

```foundation
fn Same(self, other ImageSurface) bool
```

##### `SetCustomMetadata`

cairo_pdf_surface_set_custom_metadata: a name of its own in the document information.

```foundation
fn SetCustomMetadata(self, name String, value String) void
```

##### `SetFallbackResolution`

cairo_surface_set_fallback_resolution: dots per inch of what a page can only hold as pixels.

```foundation
fn SetFallbackResolution(self, dpi f64) void
```

##### `SetMetadata`

cairo_pdf_surface_set_metadata.

```foundation
fn SetMetadata(self, key PdfMetadata, value String) void
```

##### `SetPageLabel`

cairo_pdf_surface_set_page_label: the label of the current page.

```foundation
fn SetPageLabel(self, label String) void
```

##### `SetPixelAt`

Replaces the premultiplied pixel at x, y with 0xAARRGGBB; nothing happens outside the surface.

```foundation
fn SetPixelAt(self, x i32, y i32, value u32) void
```

##### `SetPixels`

Replaces the pixels with data: BGRA premultiplied rows of stride bytes.

```foundation
fn SetPixels(self, data bytes.Bytes, stride u64) void
```

##### `SetSize`

cairo_pdf_surface_set_size: the size of the current page and those after it, in points.

```foundation
fn SetSize(self, width f64, height f64) void
```

##### `ShowPage`

```foundation
fn ShowPage(self) void
```

##### `Status`

cairo_surface_status: zero for every surface that was created and finished cleanly.

```foundation
fn Status(self) i32
```

##### `Stride`

cairo_format_stride_for_width of ARGB32.

```foundation
fn Stride(self) i32
```

##### `SvgText`

The SVG document of a finished SVG surface made without a file.

```foundation
fn SvgText(self) String
```

##### `Texture`

The surface as an immutable texture.

```foundation
fn Texture(self) Texture
```

##### `Width`

```foundation
fn Width(self) i32
```

##### `WriteEps`

Writes what a recording surface holds as an Encapsulated PostScript page of width by height points, like a cairo
PostScript surface with cairo_ps_surface_set_eps. Parts PostScript cannot blend become pictures.

```foundation
fn WriteEps(self, path String, width f64, height f64) bool
```

##### `WritePng`

cairo_surface_write_to_png.

```foundation
fn WritePng(self, path String) bool
```

### `InputEvent`

GdkEvent: one input event of a surface, positions in surface coordinates.

```foundation
struct InputEvent
```

#### Methods

##### `GetAxis`

gdk_event_get_axis.

```foundation
fn GetAxis(self, axis AxisUse) Option<f64>
```

##### `GetButton`

gdk_button_event_get_button.

```foundation
fn GetButton(self) u32
```

##### `GetDeltas`

gdk_scroll_event_get_deltas and gdk_touchpad_event_get_deltas.

```foundation
fn GetDeltas(self) [2]f64
```

##### `GetDevice`

gdk_event_get_device.

```foundation
fn GetDevice(self) Option<Device>
```

##### `GetDeviceTool`

gdk_event_get_device_tool.

```foundation
fn GetDeviceTool(self) Option<DeviceTool>
```

##### `GetEventType`

gdk_event_get_event_type.

```foundation
fn GetEventType(self) EventType
```

##### `GetFingers`

gdk_touchpad_event_get_n_fingers.

```foundation
fn GetFingers(self) u32
```

##### `GetGesturePhase`

gdk_touchpad_event_get_gesture_phase.

```foundation
fn GetGesturePhase(self) TouchpadPhase
```

##### `GetKeycode`

gdk_key_event_get_keycode.

```foundation
fn GetKeycode(self) u32
```

##### `GetKeyval`

gdk_key_event_get_keyval.

```foundation
fn GetKeyval(self) u32
```

##### `GetModifierState`

gdk_event_get_modifier_state.

```foundation
fn GetModifierState(self) u32
```

##### `GetPinchScale`

gdk_touchpad_event_get_pinch_scale.

```foundation
fn GetPinchScale(self) f64
```

##### `GetPointerEmulated`

gdk_event_get_pointer_emulated.

```foundation
fn GetPointerEmulated(self) bool
```

##### `GetPosition`

gdk_event_get_position: none for an event that carries no position.

```foundation
fn GetPosition(self) Option<EventPosition>
```

##### `GetScrollDirection`

gdk_scroll_event_get_direction.

```foundation
fn GetScrollDirection(self) ScrollDirection
```

##### `GetScrollUnit`

gdk_scroll_event_get_unit.

```foundation
fn GetScrollUnit(self) ScrollUnit
```

##### `GetSeat`

gdk_event_get_seat.

```foundation
fn GetSeat(self) Option<Seat>
```

##### `GetSequence`

gdk_event_get_event_sequence, zero for the pointer.

```foundation
fn GetSequence(self) u64
```

##### `GetSource`

gdk_device_get_source of the device of the event.

```foundation
fn GetSource(self) InputSource
```

##### `GetSurface`

gdk_event_get_surface: none once the native that took the event is gone.

```foundation
fn GetSurface(self) Option<Surface>
```

##### `GetTime`

gdk_event_get_time.

```foundation
fn GetTime(self) u32
```

##### `IsScrollStop`

gdk_scroll_event_is_stop.

```foundation
fn IsScrollStop(self) bool
```

### `InputMethodContext`

The input method context of a custom widget: gtk_im_multicontext_new with its client widget.

```foundation
struct InputMethodContext
```

#### Methods

##### `FilterKeypress`

gtk_im_context_filter_keypress.

```foundation
fn FilterKeypress(self, event InputEvent) bool
```

##### `FocusIn`

gtk_im_context_focus_in.

```foundation
fn FocusIn(self) void
```

##### `FocusOut`

gtk_im_context_focus_out.

```foundation
fn FocusOut(self) void
```

##### `GetPreedit`

gtk_im_context_get_preedit_string.

```foundation
fn GetPreedit(self) InputPreedit
```

##### `OnCommit`

::commit.

```foundation
fn OnCommit(self, $callback fn(String) void) void
```

##### `OnDeleteSurrounding`

::delete-surrounding: the offset from the cursor and the length, in characters.

```foundation
fn OnDeleteSurrounding(self, $callback fn(i32, i32) void) void
```

##### `OnPreeditChanged`

::preedit-changed.

```foundation
fn OnPreeditChanged(self, $callback fn() void) void
```

##### `OnPreeditStart`

::preedit-start.

```foundation
fn OnPreeditStart(self, $callback fn() void) void
```

##### `Reset`

gtk_im_context_reset.

```foundation
fn Reset(self) void
```

##### `SetContentType`

The input-purpose and input-hints properties.

```foundation
fn SetContentType(self, purpose InputPurpose, hints u32) void
```

##### `SetCursorLocation`

gtk_im_context_set_cursor_location, in widget coordinates.

```foundation
fn SetCursorLocation(self, x i32, y i32, width i32, height i32) void
```

##### `SetSurrounding`

gtk_im_context_set_surrounding_with_selection: cursor and anchor in bytes.

```foundation
fn SetSurrounding(self, value String, cursor i32, anchor i32) void
```

### `InputPreedit`

The text being composed and the cursor in characters.

```foundation
struct InputPreedit
```

#### Fields

##### `Text`

```foundation
Text String
```

##### `Cursor`

```foundation
Cursor i32
```

### `KeyEvent`

A key press or release as sit_key_event_new builds it from the seat.

```foundation
struct KeyEvent
```

#### Fields

##### `Press`

```foundation
Press bool
```

##### `Keycode`

```foundation
Keycode u32
```

##### `State`

```foundation
State u32
```

##### `IsModifier`

```foundation
IsModifier bool
```

##### `Translated`

```foundation
Translated TranslatedKey
```

##### `NoLock`

```foundation
NoLock TranslatedKey
```

##### `Keymap`

```foundation
Keymap u64
```

### `KeymapKey`

One place a keyval sits in the keymap, as sit_keymap_get_cached_entries_for_keyval lists them.

```foundation
struct KeymapKey
```

#### Fields

##### `Keycode`

```foundation
Keycode u32
```

##### `Group`

```foundation
Group u32
```

##### `Level`

```foundation
Level u32
```

### `Label`

```foundation
struct Label
```

Implements: `Widget`.

#### Methods

##### `GetAttributes`

```foundation
fn GetAttributes(self) AttrList
```

##### `GetCurrentUri`

gtk_label_get_current_uri: the link under the pointer or with the focus.

```foundation
fn GetCurrentUri(self) Option<String>
```

##### `GetEllipsize`

gtk_label_get_ellipsize.

```foundation
fn GetEllipsize(self) EllipsizeMode
```

##### `GetExtraMenu`

```foundation
fn GetExtraMenu(self) Option<MenuModel>
```

##### `GetJustify`

gtk_label_get_justify.

```foundation
fn GetJustify(self) Justification
```

##### `GetLabel`

```foundation
fn GetLabel(self) String
```

##### `GetLayoutOffsets`

gtk_label_get_layout_offsets.

```foundation
fn GetLayoutOffsets(self) [2]i32
```

##### `GetLines`

gtk_label_get_lines.

```foundation
fn GetLines(self) i32
```

##### `GetMaxWidthChars`

gtk_label_get_max_width_chars.

```foundation
fn GetMaxWidthChars(self) i32
```

##### `GetMnemonicKeyval`

gtk_label_get_mnemonic_keyval: GDK_KEY_VoidSymbol without a mnemonic.

```foundation
fn GetMnemonicKeyval(self) u32
```

##### `GetMnemonicWidget`

gtk_label_get_mnemonic_widget.

```foundation
fn GetMnemonicWidget(self) Option<WidgetRef>
```

##### `GetNaturalWrapMode`

gtk_label_get_natural_wrap_mode.

```foundation
fn GetNaturalWrapMode(self) NaturalWrapMode
```

##### `GetSelectable`

```foundation
fn GetSelectable(self) bool
```

##### `GetSelectionBounds`

```foundation
fn GetSelectionBounds(self) Option<LabelGetSelectionBoundsResult>
```

##### `GetSingleLineMode`

gtk_label_get_single_line_mode.

```foundation
fn GetSingleLineMode(self) bool
```

##### `GetText`

```foundation
fn GetText(self) String
```

##### `GetUseMarkup`

```foundation
fn GetUseMarkup(self) bool
```

##### `GetUseUnderline`

gtk_label_get_use_underline.

```foundation
fn GetUseUnderline(self) bool
```

##### `GetWidthChars`

gtk_label_get_width_chars.

```foundation
fn GetWidthChars(self) i32
```

##### `GetWrap`

```foundation
fn GetWrap(self) bool
```

##### `GetWrapMode`

gtk_label_get_wrap_mode.

```foundation
fn GetWrapMode(self) WrapMode
```

##### `GetXalign`

```foundation
fn GetXalign(self) f32
```

##### `GetYalign`

```foundation
fn GetYalign(self) f32
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnActivateLink`

GtkLabel::activate-link: runs with the address of the link; true keeps it from being opened.

```foundation
fn OnActivateLink(self, $handler fn(String) bool) Subscription
```

##### `SelectRegion`

```foundation
fn SelectRegion(self, startOffset i32, endOffset i32) void
```

##### `SetAttributes`

```foundation
fn SetAttributes(self, &attributes AttrList) void
```

##### `SetEllipsize`

```foundation
fn SetEllipsize(self, mode EllipsizeMode) void
```

##### `SetExtraMenu`

```foundation
fn SetExtraMenu(self, model IsMenuModel) void
```

##### `SetJustify`

```foundation
fn SetJustify(self, justify Justification) void
```

##### `SetLabel`

```foundation
fn SetLabel(self, value String) void
```

##### `SetLines`

```foundation
fn SetLines(self, lines i32) void
```

##### `SetMarkup`

```foundation
fn SetMarkup(self, markup String) void
```

##### `SetMarkupWithMnemonic`

```foundation
fn SetMarkupWithMnemonic(self, markup String) void
```

##### `SetMaxWidthChars`

```foundation
fn SetMaxWidthChars(self, chars i32) void
```

##### `SetMnemonicWidget`

gtk_label_set_mnemonic_widget.

```foundation
fn SetMnemonicWidget(self, widget Widget) void
```

##### `SetNaturalWrapMode`

```foundation
fn SetNaturalWrapMode(self, mode NaturalWrapMode) void
```

##### `SetSelectable`

```foundation
fn SetSelectable(self, setting bool) void
```

##### `SetSingleLineMode`

```foundation
fn SetSingleLineMode(self, setting bool) void
```

##### `SetText`

```foundation
fn SetText(self, value String) void
```

##### `SetTextWithMnemonic`

gtk_label_set_text_with_mnemonic: plain text with an underscore before the mnemonic.

```foundation
fn SetTextWithMnemonic(self, value String) void
```

##### `SetUseMarkup`

```foundation
fn SetUseMarkup(self, setting bool) void
```

##### `SetUseUnderline`

```foundation
fn SetUseUnderline(self, setting bool) void
```

##### `SetWidthChars`

```foundation
fn SetWidthChars(self, chars i32) void
```

##### `SetWrap`

```foundation
fn SetWrap(self, wrap bool) void
```

##### `SetWrapMode`

```foundation
fn SetWrapMode(self, mode WrapMode) void
```

##### `SetXalign`

```foundation
fn SetXalign(self, xalign f32) void
```

##### `SetYalign`

```foundation
fn SetYalign(self, yalign f32) void
```

##### `UnsetExtraMenu`

gtk_label_set_extra_menu with NULL.

```foundation
fn UnsetExtraMenu(self) void
```

##### `UnsetMnemonicWidget`

gtk_label_set_mnemonic_widget with NULL.

```foundation
fn UnsetMnemonicWidget(self) void
```

### `LabelGetSelectionBoundsResult`

```foundation
struct LabelGetSelectionBoundsResult
```

#### Fields

##### `Start`

```foundation
Start i32
```

##### `End`

```foundation
End i32
```

### `Layout`

PangoLayout on a canvas: text or markup laid out with a font description, as pango_cairo_create_layout makes it.

```foundation
struct Layout
```

#### Methods

##### `Extents`

pango_layout_get_extents: the ink and logical rectangles in pango units.

```foundation
fn Extents(&self) LayoutExtents
```

##### `GetBaseline`

pango_layout_get_baseline: of the first line, in pango units.

```foundation
fn GetBaseline(&self) i32
```

##### `GetFontDescription`

```foundation
fn GetFontDescription(&self) FontDescription
```

##### `GetHeight`

```foundation
fn GetHeight(&self) i32
```

##### `GetLineCount`

```foundation
fn GetLineCount(&self) i32
```

##### `GetText`

```foundation
fn GetText(&self) String
```

##### `GetUnknownGlyphsCount`

pango_layout_get_unknown_glyphs_count: the characters no font can draw.

```foundation
fn GetUnknownGlyphsCount(&self) i32
```

##### `GetWidth`

```foundation
fn GetWidth(&self) i32
```

##### `IndexToPos`

pango_layout_index_to_pos.

```foundation
fn IndexToPos(&self, index i32) LayoutCharacterPlace
```

##### `LineCount`

```foundation
fn LineCount(&self) i32
```

##### `LinePixelExtents`

pango_layout_line_get_pixel_extents: logical extents relative to this line's baseline.

```foundation
fn LinePixelExtents(&self, index i32) Option<RectangleInt>
```

##### `LinePlace`

pango_layout_get_line with pango_layout_iter_get_line_extents: the logical place of a line.

```foundation
fn LinePlace(&self, index i32) Option<LayoutLinePlace>
```

##### `PixelExtents`

pango_layout_get_pixel_extents.

```foundation
fn PixelExtents(&self) LayoutExtents
```

##### `PixelSize`

pango_layout_get_pixel_size.

```foundation
fn PixelSize(&self) LayoutSize
```

##### `SetAlignment`

```foundation
fn SetAlignment(&self, alignment LayoutAlignment) void
```

##### `SetAttributes`

```foundation
fn SetAttributes(&self, &attributes AttrList) void
```

##### `SetEllipsize`

```foundation
fn SetEllipsize(&self, mode EllipsizeMode) void
```

##### `SetFontDescription`

```foundation
fn SetFontDescription(&self, font FontDescription) void
```

##### `SetFontFile`

Lays the text out with a private font file instead of the desktop fonts; the description keeps its size.

```foundation
fn SetFontFile(&self, file FontFile) void
```

##### `SetHeight`

pango_layout_set_height: a negative number gives the lines each paragraph may take before it is ellipsized.

```foundation
fn SetHeight(&self, height i32) void
```

##### `SetIndent`

pango_layout_set_indent, in pango units: of the first line of a paragraph, or of the others when negative.

```foundation
fn SetIndent(&self, indent i32) void
```

##### `SetJustify`

pango_layout_set_justify.

```foundation
fn SetJustify(&self, justify bool) void
```

##### `SetMarkup`

pango_layout_set_markup.

```foundation
fn SetMarkup(&self, markup String) void
```

##### `SetSpacing`

pango_layout_set_spacing: room between lines, in pango units.

```foundation
fn SetSpacing(&self, spacing i32) void
```

##### `SetText`

```foundation
fn SetText(&self, value String) void
```

##### `SetWidth`

pango_layout_set_width: the wrapping width in pango units, -1 for none.

```foundation
fn SetWidth(&self, width i32) void
```

##### `SetWrap`

```foundation
fn SetWrap(&self, wrap WrapMode) void
```

### `LayoutCharacterPlace`

Where a character lies, in pango units; the width is negative in right to left text.

```foundation
struct LayoutCharacterPlace
```

#### Fields

##### `X`

```foundation
X i64
```

##### `Y`

```foundation
Y i64
```

##### `Width`

```foundation
Width i64
```

##### `Height`

```foundation
Height i64
```

### `LayoutChild`

GtkLayoutChild, tied to the child and its layout manager.

```foundation
struct LayoutChild
```

#### Methods

##### `GetChildWidget`

```foundation
fn GetChildWidget(self) Option<WidgetRef>
```

##### `GetLayoutManager`

```foundation
fn GetLayoutManager(self) LayoutManager
```

### `LayoutExtents`

The ink and logical rectangles of a layout, in pixels.

```foundation
struct LayoutExtents
```

#### Fields

##### `Ink`

```foundation
Ink RectangleInt
```

##### `Logical`

```foundation
Logical RectangleInt
```

### `LayoutLinePlace`

Where one line of a layout lies, in pango units from the top left of the layout.

```foundation
struct LayoutLinePlace
```

#### Fields

##### `Start`

```foundation
Start i32
```

##### `Length`

```foundation
Length i32
```

##### `X`

```foundation
X i64
```

##### `Y`

```foundation
Y i64
```

##### `Width`

```foundation
Width i64
```

##### `Height`

```foundation
Height i64
```

##### `Baseline`

```foundation
Baseline i64
```

### `LayoutManager`

A GtkLayoutManager associated with a widget.

```foundation
struct LayoutManager
```

Implements: `IsLayoutManager`.

#### Methods

##### `LayoutManagerId`

```foundation
fn LayoutManagerId(self) u64
```

### `LayoutSize`

The pixel size of a layout's logical rectangle.

```foundation
struct LayoutSize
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

### `LevelBar`

GtkLevelBar.

```foundation
struct LevelBar
```

Implements: `Widget`, `Orientable`, `IsLevelBar`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetOrientation`

gtk_level_bar_set_orientation.

```foundation
fn SetOrientation(self, orientation Orientation) void
```

### `LinkButton`

GtkLinkButton.

```foundation
struct LinkButton
```

Implements: `Widget`, `IsActionable`.

#### Methods

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetHasFrame`

```foundation
fn GetHasFrame(self) bool
```

##### `GetLabel`

```foundation
fn GetLabel(self) String
```

##### `GetUri`

gtk_link_button_get_uri.

```foundation
fn GetUri(self) String
```

##### `GetUseUnderline`

```foundation
fn GetUseUnderline(self) bool
```

##### `GetVisited`

gtk_link_button_get_visited.

```foundation
fn GetVisited(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnActivate`

GtkButton::activate runs after the class begins the keyboard press animation.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `OnActivateLink`

::activate-link: a handler that returns true stops the default launch.

```foundation
fn OnActivateLink(self, $handler fn() bool) Subscription
```

##### `OnClicked`

```foundation
fn OnClicked(self, $handler fn() void) Subscription
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
```

##### `SetHasFrame`

```foundation
fn SetHasFrame(self, hasFrame bool) void
```

##### `SetLabel`

```foundation
fn SetLabel(self, value String) void
```

##### `SetUri`

gtk_link_button_set_uri: a new uri is not visited and drags as the link.

```foundation
fn SetUri(self, uri String) void
```

##### `SetUseUnderline`

```foundation
fn SetUseUnderline(self, useUnderline bool) void
```

##### `SetVisited`

gtk_link_button_set_visited: the link or visited state flag follows.

```foundation
fn SetVisited(self, visited bool) void
```

### `ListBox`

GtkListBox: a vertical list of rows that can be selected, activated, sorted, filtered and given headers.

```foundation
struct ListBox
```

Implements: `Widget`.

#### Methods

##### `Append`

```foundation
fn Append(self, child Widget) void
```

##### `BindModel`

gtk_list_box_bind_model: createWidget returns the id of the widget made for an item.

```foundation
fn BindModel(self, model IsListModel, $createWidget fn(ModelItem) WidgetId) void
```

##### `DragHighlightRow`

gtk_list_box_drag_highlight_row: the row shows :drop(active).

```foundation
fn DragHighlightRow(self, row ListBoxRow) void
```

##### `DragUnhighlightRow`

```foundation
fn DragUnhighlightRow(self) void
```

##### `GetActivateOnSingleClick`

```foundation
fn GetActivateOnSingleClick(self) bool
```

##### `GetAdjustment`

```foundation
fn GetAdjustment(self) Option<Adjustment>
```

##### `GetRowAtIndex`

```foundation
fn GetRowAtIndex(self, index i32) Option<ListBoxRow>
```

##### `GetRowAtY`

```foundation
fn GetRowAtY(self, y i32) Option<ListBoxRow>
```

##### `GetSelectedRow`

```foundation
fn GetSelectedRow(self) Option<ListBoxRow>
```

##### `GetSelectedRows`

gtk_list_box_get_selected_rows.

```foundation
fn GetSelectedRows(self) own collections.List<ListBoxRow>
```

##### `GetSelectionMode`

```foundation
fn GetSelectionMode(self) SelectionMode
```

##### `GetShowSeparators`

```foundation
fn GetShowSeparators(self) bool
```

##### `GetTabBehavior`

```foundation
fn GetTabBehavior(self) ListTabBehavior
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `Insert`

```foundation
fn Insert(self, child Widget, position i32) void
```

##### `InvalidateFilter`

```foundation
fn InvalidateFilter(self) void
```

##### `InvalidateHeaders`

```foundation
fn InvalidateHeaders(self) void
```

##### `InvalidateSort`

```foundation
fn InvalidateSort(self) void
```

##### `OnRowActivated`

::row-activated.

```foundation
fn OnRowActivated(self, $handler fn(ListBoxRow) void) Subscription
```

##### `OnRowSelected`

::row-selected: an empty row handle when the selection was cleared.

```foundation
fn OnRowSelected(self, $handler fn(ListBoxRow) void) Subscription
```

##### `OnSelectedRowsChanged`

::selected-rows-changed.

```foundation
fn OnSelectedRowsChanged(self, $handler fn() void) Subscription
```

##### `Prepend`

```foundation
fn Prepend(self, child Widget) void
```

##### `Remove`

```foundation
fn Remove(self, child Widget) void
```

##### `RemoveAll`

gtk_list_box_remove_all.

```foundation
fn RemoveAll(self) void
```

##### `SelectAll`

gtk_list_box_select_all: only in multiple selection mode.

```foundation
fn SelectAll(self) void
```

##### `SelectRow`

gtk_list_box_select_row: none unselects every row.

```foundation
fn SelectRow(self, row ListBoxRow) void
```

##### `SelectedForeach`

```foundation
fn SelectedForeach(self, $func fn(ListBox, ListBoxRow) void) void
```

##### `SetAcceptUnpairedRelease`

gtk_list_box_set_accept_unpaired_release.

```foundation
fn SetAcceptUnpairedRelease(self, accept bool) void
```

##### `SetActivateOnSingleClick`

```foundation
fn SetActivateOnSingleClick(self, single bool) void
```

##### `SetAdjustment`

```foundation
fn SetAdjustment(self, adjustment Adjustment) void
```

##### `SetFilterFunc`

gtk_list_box_set_filter_func.

```foundation
fn SetFilterFunc(self, $filterFunc fn(ListBoxRow) bool) void
```

##### `SetHeaderFunc`

gtk_list_box_set_header_func.

```foundation
fn SetHeaderFunc(self, $updateHeader fn(ListBoxRow, ListBoxRow) void) void
```

##### `SetPlaceholder`

gtk_list_box_set_placeholder.

```foundation
fn SetPlaceholder(self, placeholder Widget) void
```

##### `SetSelectionMode`

gtk_list_box_set_selection_mode.

```foundation
fn SetSelectionMode(self, mode SelectionMode) void
```

##### `SetShowSeparators`

gtk_list_box_set_show_separators: the .separators class.

```foundation
fn SetShowSeparators(self, showSeparators bool) void
```

##### `SetSortFunc`

gtk_list_box_set_sort_func.

```foundation
fn SetSortFunc(self, $sortFunc fn(ListBoxRow, ListBoxRow) i32) void
```

##### `SetTabBehavior`

```foundation
fn SetTabBehavior(self, behavior ListTabBehavior) void
```

##### `UnbindModel`

gtk_list_box_bind_model with no model.

```foundation
fn UnbindModel(self) void
```

##### `UnselectAll`

gtk_list_box_unselect_all: browse mode keeps its row.

```foundation
fn UnselectAll(self) void
```

##### `UnselectRow`

```foundation
fn UnselectRow(self, row ListBoxRow) void
```

##### `UnsetAdjustment`

```foundation
fn UnsetAdjustment(self) void
```

##### `UnsetPlaceholder`

```foundation
fn UnsetPlaceholder(self) void
```

### `ListBoxRow`

GtkListBoxRow: one row of a list box, selectable and activatable, with an optional header.

```foundation
struct ListBoxRow
```

Implements: `Widget`, `IsActionable`.

#### Methods

##### `Changed`

gtk_list_box_row_changed: the box sorts, filters and updates headers around the row again.

```foundation
fn Changed(self) void
```

##### `GetActivatable`

```foundation
fn GetActivatable(self) bool
```

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetHeader`

```foundation
fn GetHeader(self) Option<WidgetRef>
```

##### `GetIndex`

gtk_list_box_row_get_index: -1 outside a box.

```foundation
fn GetIndex(self) i32
```

##### `GetSelectable`

```foundation
fn GetSelectable(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `IsSelected`

```foundation
fn IsSelected(self) bool
```

##### `OnActivate`

::activate.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `SetActivatable`

```foundation
fn SetActivatable(self, activatable bool) void
```

##### `SetChild`

gtk_list_box_row_set_child.

```foundation
fn SetChild(self, child Widget) void
```

##### `SetHeader`

gtk_list_box_row_set_header: only stored; the box parents it when it updates the headers.

```foundation
fn SetHeader(self, header Widget) void
```

##### `SetSelectable`

```foundation
fn SetSelectable(self, selectable bool) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

##### `UnsetHeader`

```foundation
fn UnsetHeader(self) void
```

### `ListItem`

GtkListItem: the object a factory fills for one item of a list view.

```foundation
struct ListItem
```

#### Methods

##### `AsWidget`

The item widget as a plain widget.

```foundation
fn AsWidget(self) WidgetRef
```

##### `GetAccessibleDescription`

gtk_list_item_get_accessible_description.

```foundation
fn GetAccessibleDescription(self) String
```

##### `GetAccessibleLabel`

gtk_list_item_get_accessible_label.

```foundation
fn GetAccessibleLabel(self) String
```

##### `GetActivatable`

gtk_list_item_get_activatable.

```foundation
fn GetActivatable(self) bool
```

##### `GetChild`

gtk_list_item_get_child.

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetFocusable`

gtk_list_item_get_focusable.

```foundation
fn GetFocusable(self) bool
```

##### `GetItem`

gtk_list_item_get_item.

```foundation
fn GetItem(self) Option<ModelItem>
```

##### `GetPosition`

gtk_list_item_get_position.

```foundation
fn GetPosition(self) u32
```

##### `GetSelectable`

gtk_list_item_get_selectable.

```foundation
fn GetSelectable(self) bool
```

##### `GetSelected`

gtk_list_item_get_selected.

```foundation
fn GetSelected(self) bool
```

##### `SetAccessibleDescription`

gtk_list_item_set_accessible_description.

```foundation
fn SetAccessibleDescription(self, description String) void
```

##### `SetAccessibleLabel`

gtk_list_item_set_accessible_label.

```foundation
fn SetAccessibleLabel(self, label String) void
```

##### `SetActivatable`

gtk_list_item_set_activatable: the activatable style class follows it.

```foundation
fn SetActivatable(self, activatable bool) void
```

##### `SetChild`

gtk_list_item_set_child.

```foundation
fn SetChild(self, child Widget) void
```

##### `SetFocusable`

gtk_list_item_set_focusable.

```foundation
fn SetFocusable(self, focusable bool) void
```

##### `SetSelectable`

gtk_list_item_set_selectable.

```foundation
fn SetSelectable(self, selectable bool) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

### `ListItemFactory`

A GtkListItemFactory.

```foundation
struct ListItemFactory
```

Implements: `IsListItemFactory`.

#### Methods

##### `FactoryHandle`

```foundation
fn FactoryHandle(self) WidgetId
```

### `ListModel`

A GListModel.

```foundation
struct ListModel
```

Implements: `IsListModel`.

#### Methods

##### `ModelHandle`

```foundation
fn ModelHandle(self) WidgetId
```

### `ListStore`

GListStore.

```foundation
struct ListStore
```

Implements: `IsListModel`.

#### Methods

##### `Append`

g_list_store_append.

```foundation
fn Append(self, item ModelItem) void
```

##### `Find`

g_list_store_find: the first position holding item.

```foundation
fn Find(self, item ModelItem) Option<u32>
```

##### `Insert`

g_list_store_insert.

```foundation
fn Insert(self, position u32, item ModelItem) void
```

##### `ModelHandle`

```foundation
fn ModelHandle(self) WidgetId
```

##### `Remove`

g_list_store_remove.

```foundation
fn Remove(self, position u32) void
```

##### `RemoveAll`

g_list_store_remove_all.

```foundation
fn RemoveAll(self) void
```

##### `Sort`

g_list_store_sort: a stable merge sort with compare, then one ::items-changed over every item.

```foundation
fn Sort(self, compare fn(ModelItem, ModelItem) i32) void
```

##### `Splice`

g_list_store_splice.

```foundation
fn Splice(self, position u32, nRemovals u32, additions [ModelItem]) void
```

##### `SpliceWith`

Splice with count items that make returns, for additions known only at run time.

```foundation
fn SpliceWith(self, position u32, nRemovals u32, count u32, make fn(u32) ModelItem) void
```

### `ListView`

GtkListView: a list of widgets made by a factory for the items of a selection model.

```foundation
struct ListView
```

Implements: `Widget`, `IsScrollable`.

#### Methods

##### `GetEnableRubberband`

```foundation
fn GetEnableRubberband(self) bool
```

##### `GetFactory`

```foundation
fn GetFactory(self) Option<ListItemFactory>
```

##### `GetHadjustment`

```foundation
fn GetHadjustment(self) Option<Adjustment>
```

##### `GetHeaderFactory`

```foundation
fn GetHeaderFactory(self) Option<ListItemFactory>
```

##### `GetHscrollPolicy`

```foundation
fn GetHscrollPolicy(self) ScrollablePolicy
```

##### `GetModel`

```foundation
fn GetModel(self) Option<SelectionModel>
```

##### `GetShowSeparators`

```foundation
fn GetShowSeparators(self) bool
```

##### `GetSingleClickActivate`

```foundation
fn GetSingleClickActivate(self) bool
```

##### `GetTabBehavior`

```foundation
fn GetTabBehavior(self) ListTabBehavior
```

##### `GetVadjustment`

```foundation
fn GetVadjustment(self) Option<Adjustment>
```

##### `GetVscrollPolicy`

```foundation
fn GetVscrollPolicy(self) ScrollablePolicy
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnActivate`

GtkListView::activate.

```foundation
fn OnActivate(self, $handler fn(u32) void) Subscription
```

##### `ScrollTo`

gtk_list_view_scroll_to.

```foundation
fn ScrollTo(self, pos u32, flags u32, scroll IsScrollInfo) void
```

##### `SetEnableRubberband`

```foundation
fn SetEnableRubberband(self, enableRubberband bool) void
```

##### `SetFactory`

gtk_list_view_set_factory.

```foundation
fn SetFactory(self, factory IsListItemFactory) void
```

##### `SetHadjustment`

```foundation
fn SetHadjustment(self, adjustment Adjustment) void
```

##### `SetHeaderFactory`

```foundation
fn SetHeaderFactory(self, factory IsListItemFactory) void
```

##### `SetHscrollPolicy`

```foundation
fn SetHscrollPolicy(self, policy ScrollablePolicy) void
```

##### `SetModel`

gtk_list_view_set_model.

```foundation
fn SetModel(self, model IsSelectionModel) void
```

##### `SetShowSeparators`

```foundation
fn SetShowSeparators(self, showSeparators bool) void
```

##### `SetSingleClickActivate`

```foundation
fn SetSingleClickActivate(self, singleClickActivate bool) void
```

##### `SetTabBehavior`

```foundation
fn SetTabBehavior(self, tabBehavior ListTabBehavior) void
```

##### `SetVadjustment`

```foundation
fn SetVadjustment(self, adjustment Adjustment) void
```

##### `SetVscrollPolicy`

```foundation
fn SetVscrollPolicy(self, policy ScrollablePolicy) void
```

##### `UnsetFactory`

```foundation
fn UnsetFactory(self) void
```

##### `UnsetHadjustment`

```foundation
fn UnsetHadjustment(self) void
```

##### `UnsetHeaderFactory`

```foundation
fn UnsetHeaderFactory(self) void
```

##### `UnsetModel`

```foundation
fn UnsetModel(self) void
```

##### `UnsetVadjustment`

```foundation
fn UnsetVadjustment(self) void
```

### `LivePaintable`

A paintable whose pixels are replaced frame by frame, such as playing video or a render preview. Each frame
takes the place of the one before it, so nothing is kept per frame, and the renderer scales it while drawing.

```foundation
struct LivePaintable
```

Implements: `IsPaintable`.

#### Methods

##### `Clear`

Removes the shown frame; the paintable then has no size.

```foundation
fn Clear(self) void
```

##### `HasFrame`

Whether a frame is shown.

```foundation
fn HasFrame(self) bool
```

##### `PaintableId`

```foundation
fn PaintableId(self) PaintableId
```

##### `SetFrame`

Shows a frame of rows stride bytes apart; false when data holds fewer rows than the size asks for.

```foundation
fn SetFrame(self, width i32, height i32, format MemoryFormat, data bytes.Bytes, stride u64) bool
```

##### `SetFrameFromMemory`

Shows a frame of premultiplied RGBA rows, stride bytes apart, copied from native memory at address.

The memory must hold stride times height bytes and stay readable until the call returns.

```foundation
fn SetFrameFromMemory(self, width i32, height i32, address u64, stride u64) bool
```

### `LoopPollPair`

The pollfd of a task's own descriptor beside the loop stop.

```foundation
struct LoopPollPair
```

#### Fields

##### `WatchedFd`

```foundation
WatchedFd i32
```

##### `WatchedEvents`

```foundation
WatchedEvents i16
```

##### `WatchedRevents`

```foundation
WatchedRevents i16
```

##### `StopFd`

```foundation
StopFd i32
```

##### `StopEvents`

```foundation
StopEvents i16
```

##### `StopRevents`

```foundation
StopRevents i16
```

### `Matrix`

cairo_matrix_t.

```foundation
struct Matrix
```

#### Fields

##### `Xx`

```foundation
Xx f64
```

##### `Yx`

```foundation
Yx f64
```

##### `Xy`

```foundation
Xy f64
```

##### `Yy`

```foundation
Yy f64
```

##### `X0`

```foundation
X0 f64
```

##### `Y0`

```foundation
Y0 f64
```

#### Methods

##### `Invert`

cairo_matrix_invert: false when the matrix has no inverse.

```foundation
fn Invert(&self) bool
```

##### `Rotate`

cairo_matrix_rotate: radians.

```foundation
fn Rotate(&self, angle f64) void
```

##### `Scale`

```foundation
fn Scale(&self, x f64, y f64) void
```

##### `Then`

cairo_matrix_multiply: this matrix first, then other.

```foundation
fn Then(self, other Matrix) Matrix
```

##### `TransformDistance`

```foundation
fn TransformDistance(self, dx f64, dy f64) [2]f64
```

##### `TransformPoint`

```foundation
fn TransformPoint(self, x f64, y f64) [2]f64
```

##### `Translate`

cairo_matrix_translate: moves first, then applies the matrix.

```foundation
fn Translate(&self, x f64, y f64) void
```

### `MediaControls`

GtkMediaControls.

```foundation
struct MediaControls
```

Implements: `Widget`, `IsMediaControls`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `MediaError`

The GError a media stream reports: its domain, code and message.

```foundation
struct MediaError
```

#### Fields

##### `Domain`

```foundation
Domain String
```

##### `Code`

```foundation
Code i32
```

##### `Message`

```foundation
Message String
```

### `MediaFile`

GtkMediaFile.

```foundation
struct MediaFile
```

Implements: `IsPaintable`, `IsMediaStream`, `IsMediaFile`.

#### Methods

##### `MediaStreamId`

```foundation
fn MediaStreamId(self) PaintableId
```

##### `PaintableId`

```foundation
fn PaintableId(self) PaintableId
```

##### `Stream`

The stream this file is.

```foundation
fn Stream(self) MediaStream
```

### `MediaStream`

GtkMediaStream: a stream of any implementation, as GtkVideo hands it out.

```foundation
struct MediaStream
```

Implements: `IsPaintable`, `IsMediaStream`.

#### Methods

##### `MediaStreamId`

```foundation
fn MediaStreamId(self) PaintableId
```

##### `PaintableId`

```foundation
fn PaintableId(self) PaintableId
```

### `Menu`

A GMenu.

```foundation
struct Menu
```

Implements: `IsMenuModel`.

#### Methods

##### `Append`

g_menu_append.

```foundation
fn Append(self, label Option<String>, detailedAction Option<String>) void
```

##### `AppendItem`

g_menu_append_item.

```foundation
fn AppendItem(self, item MenuItem) void
```

##### `AppendSection`

g_menu_append_section.

```foundation
fn AppendSection(self, label Option<String>, section IsMenuModel) void
```

##### `AppendSubmenu`

g_menu_append_submenu.

```foundation
fn AppendSubmenu(self, label Option<String>, submenu IsMenuModel) void
```

##### `AsModel`

The menu as a plain GMenuModel.

```foundation
fn AsModel(self) MenuModel
```

##### `Freeze`

g_menu_freeze.

```foundation
fn Freeze(self) void
```

##### `Insert`

g_menu_insert.

```foundation
fn Insert(self, position i32, label Option<String>, detailedAction Option<String>) void
```

##### `InsertItem`

g_menu_insert_item.

```foundation
fn InsertItem(self, position i32, item MenuItem) void
```

##### `InsertSection`

g_menu_insert_section.

```foundation
fn InsertSection(self, position i32, label Option<String>, section IsMenuModel) void
```

##### `InsertSubmenu`

g_menu_insert_submenu.

```foundation
fn InsertSubmenu(self, position i32, label Option<String>, submenu IsMenuModel) void
```

##### `MenuModelHandle`

```foundation
fn MenuModelHandle(self) WidgetId
```

##### `Prepend`

g_menu_prepend.

```foundation
fn Prepend(self, label Option<String>, detailedAction Option<String>) void
```

##### `PrependItem`

g_menu_prepend_item.

```foundation
fn PrependItem(self, item MenuItem) void
```

##### `PrependSection`

g_menu_prepend_section.

```foundation
fn PrependSection(self, label Option<String>, section IsMenuModel) void
```

##### `PrependSubmenu`

g_menu_prepend_submenu.

```foundation
fn PrependSubmenu(self, label Option<String>, submenu IsMenuModel) void
```

##### `Remove`

g_menu_remove.

```foundation
fn Remove(self, position i32) void
```

##### `RemoveAll`

g_menu_remove_all.

```foundation
fn RemoveAll(self) void
```

##### `Splice`

Replaces removed items at position with the items of staged and emits items-changed once.

```foundation
fn Splice(self, position i32, removed i32, staged Menu) void
```

### `MenuAttribute`

```foundation
struct MenuAttribute
```

#### Fields

##### `Name`

```foundation
Name String
```

##### `Value`

```foundation
Value gvariant.Variant
```

### `MenuAttributeIter`

GMenuAttributeIter over the attributes of one menu item.

```foundation
struct MenuAttributeIter
```

#### Methods

##### `GetName`

```foundation
fn GetName(&self) Option<String>
```

##### `GetNext`

```foundation
fn GetNext(&self) Option<MenuAttribute>
```

##### `GetValue`

```foundation
fn GetValue(&self) Option<gvariant.Variant>
```

##### `Next`

```foundation
fn Next(&self) bool
```

### `MenuButton`

GtkMenuButton.

```foundation
struct MenuButton
```

Implements: `Widget`, `IsMenuButton`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `MenuItem`

A GMenuItem.

```foundation
struct MenuItem
```

#### Methods

##### `GetAttribute`

g_menu_item_get_attribute with the "s" format.

```foundation
fn GetAttribute(self, attributeName String) Option<String>
```

##### `GetAttributeValue`

g_menu_item_get_attribute_value.

```foundation
fn GetAttributeValue(self, attributeName String, expectedType Option<String>) Option<gvariant.Variant>
```

##### `GetLink`

g_menu_item_get_link.

```foundation
fn GetLink(self, link String) Option<MenuModel>
```

##### `SetActionAndTargetValue`

g_menu_item_set_action_and_target_value.

```foundation
fn SetActionAndTargetValue(self, actionName Option<String>, target Option<gvariant.Variant>) void
```

##### `SetAttribute`

g_menu_item_set_attribute with a string value.

```foundation
fn SetAttribute(self, attributeName String, value Option<String>) void
```

##### `SetAttributeValue`

g_menu_item_set_attribute_value.

```foundation
fn SetAttributeValue(self, attributeName String, value Option<gvariant.Variant>) void
```

##### `SetDetailedAction`

g_menu_item_set_detailed_action.

```foundation
fn SetDetailedAction(self, detailedAction String) void
```

##### `SetIcon`

g_menu_item_set_icon with the serialized form of the icon: a themed icon name or a file path or URI.

```foundation
fn SetIcon(self, icon Option<String>) void
```

##### `SetLabel`

g_menu_item_set_label.

```foundation
fn SetLabel(self, label Option<String>) void
```

##### `SetLink`

g_menu_item_set_link.

```foundation
fn SetLink(self, link String, model Option<MenuModel>) void
```

##### `SetSection`

g_menu_item_set_section.

```foundation
fn SetSection(self, section Option<MenuModel>) void
```

##### `SetSubmenu`

g_menu_item_set_submenu.

```foundation
fn SetSubmenu(self, submenu Option<MenuModel>) void
```

### `MenuLink`

```foundation
struct MenuLink
```

#### Fields

##### `Name`

```foundation
Name String
```

##### `Value`

```foundation
Value MenuModel
```

### `MenuLinkIter`

GMenuLinkIter over the links of one menu item.

```foundation
struct MenuLinkIter
```

#### Methods

##### `GetName`

```foundation
fn GetName(&self) Option<String>
```

##### `GetNext`

```foundation
fn GetNext(&self) Option<MenuLink>
```

##### `GetValue`

```foundation
fn GetValue(&self) Option<MenuModel>
```

##### `Next`

```foundation
fn Next(&self) bool
```

### `MenuModel`

A GMenuModel.

```foundation
struct MenuModel
```

Implements: `IsMenuModel`.

#### Methods

##### `AsMenu`

G_IS_MENU and the cast to GMenu.

```foundation
fn AsMenu(self) Option<Menu>
```

##### `MenuModelHandle`

```foundation
fn MenuModelHandle(self) WidgetId
```

### `MeshPattern`

cairo_pattern_create_mesh: patches bounded by curves, their corner colours blended inside.

```foundation
struct MeshPattern
```

#### Methods

##### `BeginPatch`

cairo_mesh_pattern_begin_patch.

```foundation
fn BeginPatch(&self) void
```

##### `CurveTo`

cairo_mesh_pattern_curve_to: the next side of the patch.

```foundation
fn CurveTo(&self, x1 f64, y1 f64, x2 f64, y2 f64, x3 f64, y3 f64) void
```

##### `EndPatch`

cairo_mesh_pattern_end_patch: closes the patch and places the inner points left out.

```foundation
fn EndPatch(&self) void
```

##### `LineTo`

cairo_mesh_pattern_line_to: a straight side.

```foundation
fn LineTo(&self, x f64, y f64) void
```

##### `MoveTo`

cairo_mesh_pattern_move_to: the first corner of the patch.

```foundation
fn MoveTo(&self, x f64, y f64) void
```

##### `PatchCount`

cairo_mesh_pattern_get_patch_count.

```foundation
fn PatchCount(&self) i32
```

##### `Pattern`

The pattern of the finished patches.

```foundation
fn Pattern(&self) own Pattern
```

##### `SetControlPoint`

cairo_mesh_pattern_set_control_point: one of the four inner points.

```foundation
fn SetControlPoint(&self, number i32, x f64, y f64) void
```

##### `SetCornerColorRgb`

cairo_mesh_pattern_set_corner_color_rgb.

```foundation
fn SetCornerColorRgb(&self, corner i32, red f64, green f64, blue f64) void
```

##### `SetCornerColorRgba`

cairo_mesh_pattern_set_corner_color_rgba.

```foundation
fn SetCornerColorRgba(&self, corner i32, red f64, green f64, blue f64, alpha f64) void
```

### `Monitor`

GdkMonitor.

```foundation
struct Monitor
```

#### Methods

##### `GetConnector`

gdk_monitor_get_connector: the output name, such as eDP-1.

```foundation
fn GetConnector(self) Option<String>
```

##### `GetDescription`

gdk_monitor_get_description.

```foundation
fn GetDescription(self) Option<String>
```

##### `GetDisplay`

gdk_monitor_get_display.

```foundation
fn GetDisplay(self) Display
```

##### `GetGeometry`

gdk_monitor_get_geometry: the area in the logical coordinates of the compositor's layout.

```foundation
fn GetGeometry(self) Rectangle
```

##### `GetHeightMm`

gdk_monitor_get_height_mm.

```foundation
fn GetHeightMm(self) i32
```

##### `GetManufacturer`

gdk_monitor_get_manufacturer.

```foundation
fn GetManufacturer(self) Option<String>
```

##### `GetModel`

gdk_monitor_get_model.

```foundation
fn GetModel(self) Option<String>
```

##### `GetRefreshRate`

gdk_monitor_get_refresh_rate: millihertz, zero when unknown.

```foundation
fn GetRefreshRate(self) i32
```

##### `GetScale`

gdk_monitor_get_scale: the ratio of the output mode to the logical size, fractional when the compositor scales so.

```foundation
fn GetScale(self) f64
```

##### `GetScaleFactor`

gdk_monitor_get_scale_factor: wl_output.scale.

```foundation
fn GetScaleFactor(self) i32
```

##### `GetSubpixelLayout`

gdk_monitor_get_subpixel_layout.

```foundation
fn GetSubpixelLayout(self) SubpixelLayout
```

##### `GetWidthMm`

gdk_monitor_get_width_mm.

```foundation
fn GetWidthMm(self) i32
```

##### `GetWlOutput`

The wl_output of the monitor, for layer surfaces and other protocols that name an output.

```foundation
fn GetWlOutput(self) wlOutput
```

##### `Id`

A number that stays the same for this output while it is connected.

```foundation
fn Id(self) u64
```

##### `IsValid`

gdk_monitor_is_valid: false once the output went away.

```foundation
fn IsValid(self) bool
```

##### `OnInvalidate`

::invalidate: the output was removed.

```foundation
fn OnInvalidate(self, $handler fn() void) Subscription
```

##### `OnNotify`

notify::property for one of geometry, width-mm, height-mm, manufacturer, model, connector, description,
scale-factor, scale, refresh-rate, subpixel-layout or valid; an empty property follows them all.

```foundation
fn OnNotify(self, property String, $handler fn() void) Subscription
```

##### `Ref`

g_object_ref: another handle to the same monitor.

```foundation
fn Ref(self) Monitor
```

### `MultiSelection`

GtkMultiSelection.

```foundation
struct MultiSelection
```

Implements: `IsSelectionModel`.

#### Methods

##### `GetModel`

```foundation
fn GetModel(self) Option<ListModel>
```

##### `ModelHandle`

```foundation
fn ModelHandle(self) WidgetId
```

##### `SetModel`

gtk_multi_selection_set_model.

```foundation
fn SetModel(self, model IsListModel) void
```

##### `UnsetModel`

```foundation
fn UnsetModel(self) void
```

### `MutablePaintable`

A paintable of fixed intrinsic size whose content is swapped by SetPaintable; the widgets showing
it redraw on every swap and whenever the current content invalidates its own contents.

```foundation
struct MutablePaintable
```

Implements: `IsPaintable`.

#### Methods

##### `GetPaintable`

The paintable drawn now, if any.

```foundation
fn GetPaintable(self) Option<Paintable>
```

##### `PaintableId`

```foundation
fn PaintableId(self) PaintableId
```

##### `SetPaintable`

Draws content from now on, at the intrinsic size given at creation.

```foundation
fn SetPaintable(self, content IsPaintable) void
```

##### `UnsetPaintable`

Draws nothing from now on.

```foundation
fn UnsetPaintable(self) void
```

### `Native`

GtkNative: a widget with its own surface.

```foundation
struct Native
```

Implements: `Widget`.

#### Methods

##### `AsWindow`

The native as a window, when it is one.

```foundation
fn AsWindow(self) Option<Window>
```

##### `GetMonitor`

gdk_display_get_monitor_at_surface for the native's surface.

```foundation
fn GetMonitor(self) Option<Monitor>
```

##### `GetRenderer`

gtk_native_get_renderer.

```foundation
fn GetRenderer(self) Option<Renderer>
```

##### `GetSurface`

gtk_native_get_surface: the surface while the native is realized.

```foundation
fn GetSurface(self) Option<Surface>
```

##### `GetSurfaceScale`

gtk_native_get_surface_scale: the fractional scale of the native surface.

```foundation
fn GetSurfaceScale(self) f64
```

##### `GetSurfaceTransform`

gtk_native_get_surface_transform: where the native's own coordinates start on its surface.

```foundation
fn GetSurfaceTransform(self) [2]f64
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetBackgroundEffect`

sit_wayland_surface_set_background_effect: the material behind the native's surface, over a surface-local
rectangle or the whole surface, with strength clamped to 100; false when the compositor has no materials.

```foundation
fn SetBackgroundEffect(self, mode BackgroundEffect, area Option<RectangleInt>, strength u32) bool
```

##### `SetBackgroundEffectCornerRadius`

sit_wayland_surface_set_background_effect_corner_radius: the corner radius of refractive materials, ignored
before protocol version 5.

```foundation
fn SetBackgroundEffectCornerRadius(self, radius u32) bool
```

##### `SetBackgroundEffectRegion`

sit_wayland_surface_set_background_effect_region: an empty region excludes the whole surface; needs protocol
version 2.

```foundation
fn SetBackgroundEffectRegion(self, mode BackgroundEffect, &region Region, strength u32) bool
```

### `NoSelection`

GtkNoSelection.

```foundation
struct NoSelection
```

Implements: `IsSelectionModel`.

#### Methods

##### `GetModel`

```foundation
fn GetModel(self) Option<ListModel>
```

##### `ModelHandle`

```foundation
fn ModelHandle(self) WidgetId
```

##### `SetModel`

gtk_no_selection_set_model.

```foundation
fn SetModel(self, model IsListModel) void
```

##### `UnsetModel`

```foundation
fn UnsetModel(self) void
```

### `Notebook`

SitNotebook: a stack of pages with a row of tabs to switch between them.

```foundation
struct Notebook
```

Implements: `Widget`.

#### Methods

##### `AppendPage`

gtk_notebook_append_page.

```foundation
fn AppendPage(self, child Widget, tabLabel Widget) i32
```

##### `AppendPageMenu`

gtk_notebook_append_page_menu.

```foundation
fn AppendPageMenu(self, child Widget, tabLabel Widget, menuLabel Widget) i32
```

##### `DetachTab`

gtk_notebook_detach_tab.

```foundation
fn DetachTab(self, child Widget) void
```

##### `GetActionWidget`

gtk_notebook_get_action_widget.

```foundation
fn GetActionWidget(self, packType PackType) Option<WidgetRef>
```

##### `GetCurrentPage`

gtk_notebook_get_current_page.

```foundation
fn GetCurrentPage(self) i32
```

##### `GetGroupName`

```foundation
fn GetGroupName(self) String
```

##### `GetMenuLabel`

gtk_notebook_get_menu_label: none for a default label.

```foundation
fn GetMenuLabel(self, child Widget) Option<WidgetRef>
```

##### `GetMenuLabelText`

gtk_notebook_get_menu_label_text.

```foundation
fn GetMenuLabelText(self, child Widget) String
```

##### `GetNPages`

gtk_notebook_get_n_pages.

```foundation
fn GetNPages(self) i32
```

##### `GetNthPage`

gtk_notebook_get_nth_page.

```foundation
fn GetNthPage(self, pageNum i32) Option<WidgetRef>
```

##### `GetPage`

gtk_notebook_get_page.

```foundation
fn GetPage(self, child Widget) NotebookPage
```

##### `GetPages`

gtk_notebook_get_pages, as the pages in their current order.

```foundation
fn GetPages(self) own collections.List<NotebookPage>
```

##### `GetScrollable`

```foundation
fn GetScrollable(self) bool
```

##### `GetShowBorder`

```foundation
fn GetShowBorder(self) bool
```

##### `GetShowTabs`

```foundation
fn GetShowTabs(self) bool
```

##### `GetTabDetachable`

gtk_notebook_get_tab_detachable.

```foundation
fn GetTabDetachable(self, child Widget) bool
```

##### `GetTabLabel`

gtk_notebook_get_tab_label: none for a default label.

```foundation
fn GetTabLabel(self, child Widget) Option<WidgetRef>
```

##### `GetTabLabelText`

gtk_notebook_get_tab_label_text: empty when the label is not a GtkLabel.

```foundation
fn GetTabLabelText(self, child Widget) String
```

##### `GetTabPos`

```foundation
fn GetTabPos(self) PositionType
```

##### `GetTabReorderable`

gtk_notebook_get_tab_reorderable.

```foundation
fn GetTabReorderable(self, child Widget) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `InsertPage`

gtk_notebook_insert_page.

```foundation
fn InsertPage(self, child Widget, tabLabel Widget, position i32) i32
```

##### `InsertPageMenu`

gtk_notebook_insert_page_menu.

```foundation
fn InsertPageMenu(self, child Widget, tabLabel Widget, menuLabel Widget, position i32) i32
```

##### `NextPage`

gtk_notebook_next_page.

```foundation
fn NextPage(self) void
```

##### `OnNotify`

```foundation
fn OnNotify(self, property String, $handler fn() void) Subscription
```

##### `OnPageAdded`

```foundation
fn OnPageAdded(self, $handler fn(WidgetRef, u32) void) Subscription
```

##### `OnPageRemoved`

```foundation
fn OnPageRemoved(self, $handler fn(WidgetRef, u32) void) Subscription
```

##### `OnPageReordered`

```foundation
fn OnPageReordered(self, $handler fn(WidgetRef, u32) void) Subscription
```

##### `OnSwitchPage`

The switch-page signal: the handler gets the page child and its number.

```foundation
fn OnSwitchPage(self, $handler fn(WidgetRef, u32) void) Subscription
```

##### `PageNum`

gtk_notebook_page_num.

```foundation
fn PageNum(self, child Widget) i32
```

##### `PopupDisable`

gtk_notebook_popup_disable.

```foundation
fn PopupDisable(self) void
```

##### `PopupEnable`

gtk_notebook_popup_enable: a popover menu with one button per page.

```foundation
fn PopupEnable(self) void
```

##### `PrependPage`

gtk_notebook_prepend_page.

```foundation
fn PrependPage(self, child Widget, tabLabel Widget) i32
```

##### `PrependPageMenu`

gtk_notebook_prepend_page_menu.

```foundation
fn PrependPageMenu(self, child Widget, tabLabel Widget, menuLabel Widget) i32
```

##### `PrevPage`

gtk_notebook_prev_page.

```foundation
fn PrevPage(self) void
```

##### `RemovePage`

gtk_notebook_remove_page: a negative number removes the last page.

```foundation
fn RemovePage(self, pageNum i32) void
```

##### `ReorderChild`

gtk_notebook_reorder_child.

```foundation
fn ReorderChild(self, child Widget, position i32) void
```

##### `SetActionWidget`

gtk_notebook_set_action_widget.

```foundation
fn SetActionWidget(self, widget Widget, packType PackType) void
```

##### `SetCurrentPage`

gtk_notebook_set_current_page: a negative number selects the last page.

```foundation
fn SetCurrentPage(self, pageNum i32) void
```

##### `SetGroupName`

gtk_notebook_set_group_name: notebooks of one group could exchange tabs by drag and drop.

```foundation
fn SetGroupName(self, groupName String) void
```

##### `SetMenuLabel`

```foundation
fn SetMenuLabel(self, child Widget, menuLabel Widget) void
```

##### `SetMenuLabelText`

gtk_notebook_set_menu_label_text.

```foundation
fn SetMenuLabelText(self, child Widget, menuText String) void
```

##### `SetScrollable`

gtk_notebook_set_scrollable.

```foundation
fn SetScrollable(self, scrollable bool) void
```

##### `SetShowBorder`

gtk_notebook_set_show_border.

```foundation
fn SetShowBorder(self, showBorder bool) void
```

##### `SetShowTabs`

gtk_notebook_set_show_tabs.

```foundation
fn SetShowTabs(self, showTabs bool) void
```

##### `SetTabDetachable`

gtk_notebook_set_tab_detachable.

```foundation
fn SetTabDetachable(self, child Widget, detachable bool) void
```

##### `SetTabLabel`

```foundation
fn SetTabLabel(self, child Widget, tabLabel Widget) void
```

##### `SetTabLabelText`

gtk_notebook_set_tab_label_text.

```foundation
fn SetTabLabelText(self, child Widget, tabText String) void
```

##### `SetTabPos`

gtk_notebook_set_tab_pos.

```foundation
fn SetTabPos(self, pos PositionType) void
```

##### `SetTabReorderable`

gtk_notebook_set_tab_reorderable.

```foundation
fn SetTabReorderable(self, child Widget, reorderable bool) void
```

##### `UnsetMenuLabel`

```foundation
fn UnsetMenuLabel(self, child Widget) void
```

##### `UnsetTabLabel`

```foundation
fn UnsetTabLabel(self, child Widget) void
```

### `NotebookPage`

GtkNotebookPage: the page object of a notebook child, with its packing properties.

```foundation
struct NotebookPage
```

#### Methods

##### `GetChild`

gtk_notebook_page_get_child.

```foundation
fn GetChild(self) WidgetRef
```

##### `GetDetachable`

The detachable property.

```foundation
fn GetDetachable(self) bool
```

##### `GetPosition`

The position property: the index of the page, set through gtk_notebook_reorder_child.

```foundation
fn GetPosition(self) i32
```

##### `GetReorderable`

The reorderable property.

```foundation
fn GetReorderable(self) bool
```

##### `GetTabExpand`

The tab-expand property.

```foundation
fn GetTabExpand(self) bool
```

##### `GetTabFill`

The tab-fill property.

```foundation
fn GetTabFill(self) bool
```

##### `SetDetachable`

```foundation
fn SetDetachable(self, detachable bool) void
```

##### `SetPosition`

```foundation
fn SetPosition(self, position i32) void
```

##### `SetReorderable`

```foundation
fn SetReorderable(self, reorderable bool) void
```

##### `SetTabExpand`

```foundation
fn SetTabExpand(self, expand bool) void
```

##### `SetTabFill`

```foundation
fn SetTabFill(self, fill bool) void
```

### `Overlay`

SitOverlay: a main child with further children drawn over it.

```foundation
struct Overlay
```

Implements: `Widget`.

#### Methods

##### `AddOverlay`

```foundation
fn AddOverlay(self, widget Widget) void
```

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetClipOverlay`

```foundation
fn GetClipOverlay(self, widget Widget) bool
```

##### `GetMeasureOverlay`

```foundation
fn GetMeasureOverlay(self, widget Widget) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnGetChildPosition`

Signal get-child-position.

```foundation
fn OnGetChildPosition(self, $handler fn(WidgetRef) Option<Rectangle>) void
```

##### `RemoveOverlay`

```foundation
fn RemoveOverlay(self, widget Widget) void
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
```

##### `SetClipOverlay`

```foundation
fn SetClipOverlay(self, widget Widget, clipOverlay bool) void
```

##### `SetMeasureOverlay`

```foundation
fn SetMeasureOverlay(self, widget Widget, measure bool) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

### `Paintable`

A paintable of any kind, as gdk hands them out.

```foundation
struct Paintable
```

Implements: `IsPaintable`.

#### Methods

##### `PaintableId`

```foundation
fn PaintableId(self) PaintableId
```

### `PaintableId`

The handle of a paintable in the paint store.

```foundation
struct PaintableId
```

#### Fields

##### `Slot`

```foundation
Slot u32
```

##### `Generation`

```foundation
Generation u32
```

### `Paned`

GtkPaned.

```foundation
struct Paned
```

Implements: `Widget`, `Orientable`.

#### Methods

##### `GetEndChild`

```foundation
fn GetEndChild(self) Option<WidgetRef>
```

##### `GetMaxPosition`

The max-position property; watch it with OnNotify.

```foundation
fn GetMaxPosition(self) i32
```

##### `GetMinPosition`

The min-position property.

```foundation
fn GetMinPosition(self) i32
```

##### `GetPosition`

```foundation
fn GetPosition(self) i32
```

##### `GetResizeEndChild`

```foundation
fn GetResizeEndChild(self) bool
```

##### `GetResizeStartChild`

```foundation
fn GetResizeStartChild(self) bool
```

##### `GetShrinkEndChild`

```foundation
fn GetShrinkEndChild(self) bool
```

##### `GetShrinkStartChild`

```foundation
fn GetShrinkStartChild(self) bool
```

##### `GetStartChild`

```foundation
fn GetStartChild(self) Option<WidgetRef>
```

##### `GetWideHandle`

```foundation
fn GetWideHandle(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetEndChild`

```foundation
fn SetEndChild(self, child Widget) void
```

##### `SetOrientation`

gtk_paned_set_orientation: classes, the handle cursor and the pan gesture follow.

```foundation
fn SetOrientation(self, orientation Orientation) void
```

##### `SetPosition`

```foundation
fn SetPosition(self, position i32) void
```

##### `SetResizeEndChild`

```foundation
fn SetResizeEndChild(self, resize bool) void
```

##### `SetResizeStartChild`

```foundation
fn SetResizeStartChild(self, resize bool) void
```

##### `SetShrinkEndChild`

```foundation
fn SetShrinkEndChild(self, resize bool) void
```

##### `SetShrinkStartChild`

```foundation
fn SetShrinkStartChild(self, resize bool) void
```

##### `SetStartChild`

```foundation
fn SetStartChild(self, child Widget) void
```

##### `SetWideHandle`

gtk_paned_set_wide_handle.

```foundation
fn SetWideHandle(self, wide bool) void
```

##### `UnsetEndChild`

```foundation
fn UnsetEndChild(self) void
```

##### `UnsetStartChild`

```foundation
fn UnsetStartChild(self) void
```

### `ParsedMarkup`

```foundation
struct ParsedMarkup
```

#### Fields

##### `Text`

```foundation
Text String
```

##### `Attributes`

```foundation
Attributes AttrList
```

##### `Accelerator`

```foundation
Accelerator u32
```

##### `Error`

```foundation
Error u32
```

##### `Message`

```foundation
Message String
```

### `PasswordEntry`

GtkPasswordEntry: an entry for secrets, with an optional peek icon.

```foundation
struct PasswordEntry
```

Implements: `Widget`, `Editable`.

#### Methods

##### `GetActivatesDefault`

```foundation
fn GetActivatesDefault(self) bool
```

##### `GetExtraMenu`

gtk_password_entry_get_extra_menu.

```foundation
fn GetExtraMenu(self) Option<MenuModel>
```

##### `GetPlaceholderText`

```foundation
fn GetPlaceholderText(self) String
```

##### `GetShowPeekIcon`

```foundation
fn GetShowPeekIcon(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnActivate`

::activate.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `SetActivatesDefault`

```foundation
fn SetActivatesDefault(self, setting bool) void
```

##### `SetExtraMenu`

gtk_password_entry_set_extra_menu.

```foundation
fn SetExtraMenu(self, model IsMenuModel) void
```

##### `SetPlaceholderText`

```foundation
fn SetPlaceholderText(self, textValue String) void
```

##### `SetShowPeekIcon`

gtk_password_entry_set_show_peek_icon.

```foundation
fn SetShowPeekIcon(self, showPeekIcon bool) void
```

##### `UnsetExtraMenu`

gtk_password_entry_set_extra_menu (self.handle(), NULL).

```foundation
fn UnsetExtraMenu(self) void
```

### `Path`

GskPath: the immutable outline a PathBuilder made.

```foundation
struct Path
```

#### Methods

##### `Bounds`

gsk_path_get_bounds: the box of every point and control point.

```foundation
fn Bounds(self) Option<WidgetBounds>
```

##### `IsEmpty`

gsk_path_is_empty.

```foundation
fn IsEmpty(self) bool
```

##### `ToCanvas`

gsk_path_to_cairo: replays the outline on a canvas as a new path.

```foundation
fn ToCanvas(self, canvas Canvas) void
```

### `PathBuilder`

GskPathBuilder.

```foundation
struct PathBuilder
```

#### Methods

##### `Close`

gsk_path_builder_close.

```foundation
fn Close(&self) void
```

##### `CubicTo`

gsk_path_builder_cubic_to.

```foundation
fn CubicTo(&self, x1 f64, y1 f64, x2 f64, y2 f64, x3 f64, y3 f64) void
```

##### `LineTo`

gsk_path_builder_line_to.

```foundation
fn LineTo(&self, x f64, y f64) void
```

##### `MoveTo`

gsk_path_builder_move_to.

```foundation
fn MoveTo(&self, x f64, y f64) void
```

##### `SvgArcTo`

gsk_path_builder_svg_arc_to: an elliptical arc as SVG draws it, in cubic segments of at most a quarter turn.

```foundation
fn SvgArcTo(&self, rx f64, ry f64, xAxisRotation f64, largeArc bool, positiveSweep bool, x f64, y f64) void
```

##### `ToPath`

gsk_path_builder_to_path.

```foundation
fn ToPath(self) Path
```

### `PathElement`

One element of a copied path: one point for a move or a line, three for a curve.

```foundation
struct PathElement
```

#### Fields

##### `Kind`

```foundation
Kind PathElementKind
```

##### `Points`

```foundation
Points [6]f64
```

### `Pattern`

cairo_pattern_t: a solid colour, a gradient or a surface.

```foundation
struct Pattern
```

#### Methods

##### `AddColorStopRgb`

```foundation
fn AddColorStopRgb(self, offset f64, red f64, green f64, blue f64) void
```

##### `AddColorStopRgba`

cairo_pattern_add_color_stop_rgba: stops at the same offset keep their order.

```foundation
fn AddColorStopRgba(self, offset f64, red f64, green f64, blue f64, alpha f64) void
```

##### `Clone`

Another owner of the same pattern.

```foundation
fn Clone(self) own Pattern
```

##### `ColorStopCount`

```foundation
fn ColorStopCount(self) i32
```

##### `GetExtend`

```foundation
fn GetExtend(self) CanvasExtend
```

##### `GetFilter`

```foundation
fn GetFilter(self) CanvasFilter
```

##### `GetMatrix`

```foundation
fn GetMatrix(self) Matrix
```

##### `GetRgba`

The colour of a solid pattern as red, green, blue and alpha; none for any other pattern.

```foundation
fn GetRgba(self) Option<[4]f64>
```

##### `SetExtend`

```foundation
fn SetExtend(self, extend CanvasExtend) void
```

##### `SetFilter`

```foundation
fn SetFilter(self, filter CanvasFilter) void
```

##### `SetMatrix`

cairo_pattern_set_matrix: user space to pattern space.

```foundation
fn SetMatrix(self, matrix Matrix) void
```

##### `SolidColor`

cairo_pattern_get_rgba: the colour of a solid pattern, nothing for the other kinds.

```foundation
fn SolidColor(self) Option<Rgba>
```

### `Picture`

GtkPicture.

```foundation
struct Picture
```

Implements: `Widget`, `IsPicture`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `PngImage`

libpng's simplified read state.

```foundation
struct PngImage
```

#### Fields

##### `Opaque`

```foundation
Opaque u64
```

##### `Version`

```foundation
Version u32
```

##### `Width`

```foundation
Width u32
```

##### `Height`

```foundation
Height u32
```

##### `Format`

```foundation
Format u32
```

##### `Flags`

```foundation
Flags u32
```

##### `ColormapEntries`

```foundation
ColormapEntries u32
```

##### `WarningOrError`

```foundation
WarningOrError u32
```

##### `Message`

```foundation
Message [64]u8
```

### `Popover`

GtkPopover.

```foundation
struct Popover
```

Implements: `Widget`, `IsPopover`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `PopoverGetOffsetResult`

gtk_popover_get_offset.

```foundation
struct PopoverGetOffsetResult
```

#### Fields

##### `XOffset`

```foundation
XOffset i32
```

##### `YOffset`

```foundation
YOffset i32
```

### `PopoverMenu`

GtkPopoverMenu.

```foundation
struct PopoverMenu
```

Implements: `Widget`, `IsPopover`, `IsPopoverMenu`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `PopoverMenuBar`

GtkPopoverMenuBar.

```foundation
struct PopoverMenuBar
```

Implements: `Widget`, `IsPopoverMenuBar`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `PopoverPointingToResult`

gtk_popover_set_pointing_to inside a UI borrow; width and height are at least one.

```foundation
struct PopoverPointingToResult
```

#### Fields

##### `Area`

```foundation
Area Option<Rectangle>
```

##### `Explicit`

```foundation
Explicit bool
```

### `PortalIoVec`

```foundation
struct PortalIoVec
```

#### Fields

##### `Base`

```foundation
Base *const u8
```

##### `Length`

```foundation
Length usize
```

### `PortalMsgHdr`

```foundation
struct PortalMsgHdr
```

#### Fields

##### `Name`

```foundation
Name *const void
```

##### `NameLength`

```foundation
NameLength u32
```

##### `Iov`

```foundation
Iov *const PortalIoVec
```

##### `IovLength`

```foundation
IovLength usize
```

##### `Control`

```foundation
Control *const void
```

##### `ControlLength`

```foundation
ControlLength usize
```

##### `Flags`

```foundation
Flags i32
```

### `PortalPollFd`

```foundation
struct PortalPollFd
```

#### Fields

##### `Fd`

```foundation
Fd i32
```

##### `Events`

```foundation
Events i16
```

##### `Revents`

```foundation
Revents i16
```

### `PostPush`

An offscreen a group renders into, kept across frames and grown in steps of 64 pixels.

```foundation
struct PostPush
```

#### Fields

##### `P0`

```foundation
P0 [4]f32
```

##### `P1`

```foundation
P1 [4]f32
```

##### `P2`

```foundation
P2 [4]f32
```

##### `P3`

```foundation
P3 [4]f32
```

##### `P4`

```foundation
P4 [4]f32
```

##### `Mode`

```foundation
Mode i32
```

##### `Size`

```foundation
Size i32
```

##### `Offset`

```foundation
Offset i32
```

##### `Extent`

```foundation
Extent i32
```

##### `Alpha`

```foundation
Alpha i32
```

### `ProgressBar`

GtkProgressBar.

```foundation
struct ProgressBar
```

Implements: `Widget`, `Orientable`, `IsProgressBar`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetOrientation`

```foundation
fn SetOrientation(self, orientation Orientation) void
```

### `Range`

GtkRange.

```foundation
struct Range
```

Implements: `Widget`, `Orientable`, `IsRange`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetOrientation`

gtk_range_set_orientation.

```foundation
fn SetOrientation(self, orientation Orientation) void
```

### `RangeGetSliderRangeResult`

GtkRangeGetSliderRange: where the slider starts and ends along the range.

```foundation
struct RangeGetSliderRangeResult
```

#### Fields

##### `SliderStart`

```foundation
SliderStart i32
```

##### `SliderEnd`

```foundation
SliderEnd i32
```

### `ReadbackRequest`

A frame rendered offscreen at the device scale of a window renderer.

```foundation
struct ReadbackRequest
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

##### `Scale`

```foundation
Scale f32
```

##### `RootScale`

```foundation
RootScale f32
```

##### `OriginX`

```foundation
OriginX f32
```

##### `OriginY`

```foundation
OriginY f32
```

##### `Quads`

```foundation
Quads own bytes.Bytes
```

##### `Stops`

```foundation
Stops own bytes.Bytes
```

##### `Groups`

```foundation
Groups own bytes.Bytes
```

##### `Draws`

```foundation
Draws own bytes.Bytes
```

##### `Atlas`

```foundation
Atlas own bytes.Bytes
```

##### `Textures`

```foundation
Textures own bytes.Bytes
```

##### `TexturePixels`

```foundation
TexturePixels own bytes.Bytes
```

##### `Reply`

```foundation
Reply Sender<ReadbackResult>
```

### `ReadbackResult`

The premultiplied pixels of an offscreen frame in the renderer's image format.

```foundation
struct ReadbackResult
```

#### Fields

##### `Pixels`

```foundation
Pixels own bytes.Bytes
```

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

##### `Format`

```foundation
Format u32
```

##### `Ok`

```foundation
Ok bool
```

### `RecentApplicationInfo`

One application that registered a recent item, with its expanded command line.

```foundation
struct RecentApplicationInfo
```

#### Fields

##### `Name`

```foundation
Name String
```

##### `Executable`

```foundation
Executable String
```

##### `Count`

```foundation
Count u32
```

##### `ModifiedUnix`

```foundation
ModifiedUnix i64
```

### `RecentData`

GtkRecentData: what an application stores about a resource it used.

```foundation
struct RecentData
```

#### Fields

##### `DisplayName`

```foundation
DisplayName Option<String>
```

##### `Description`

```foundation
Description Option<String>
```

##### `MimeType`

```foundation
MimeType String
```

##### `AppName`

```foundation
AppName String
```

##### `AppExec`

The command line that opens the resource, with %f or %u for it.

```foundation
AppExec String
```

##### `Groups`

```foundation
Groups collections.Vec<String>
```

##### `IsPrivate`

```foundation
IsPrivate bool
```

### `RecentInfo`

One entry of the recently used resources list.

```foundation
struct RecentInfo
```

#### Fields

##### `Uri`

```foundation
Uri String
```

##### `Title`

```foundation
Title Option<String>
```

##### `Description`

```foundation
Description Option<String>
```

##### `MimeType`

```foundation
MimeType Option<String>
```

##### `Modified`

```foundation
Modified i64
```

##### `Applications`

```foundation
Applications collections.Vec<RecentApplicationInfo>
```

#### Methods

##### `Copy`

```foundation
fn Copy(self) RecentInfo
```

##### `Exists`

gtk_recent_info_exists: a local resource whose path a stat call finds.

```foundation
fn Exists(self) bool
```

##### `GetApplicationInfo`

gtk_recent_info_get_application_info.

```foundation
fn GetApplicationInfo(self, name String) Option<RecentApplicationInfo>
```

##### `GetApplications`

gtk_recent_info_get_applications: the names of the applications that registered the item.

```foundation
fn GetApplications(self) texts.List
```

##### `GetDescription`

gtk_recent_info_get_description.

```foundation
fn GetDescription(self) String
```

##### `GetDisplayName`

gtk_recent_info_get_display_name: the title, or the short name of the URI when none is stored.

```foundation
fn GetDisplayName(self) String
```

##### `GetMimeType`

gtk_recent_info_get_mime_type: application/octet-stream when none is stored.

```foundation
fn GetMimeType(self) String
```

##### `GetModifiedUnix`

The modification time of the item metadata in Unix seconds, or zero when the file had none.

```foundation
fn GetModifiedUnix(self) i64
```

##### `GetUri`

gtk_recent_info_get_uri.

```foundation
fn GetUri(self) String
```

##### `IsLocal`

gtk_recent_info_is_local: the URI starts with file:/ regardless of case.

```foundation
fn IsLocal(self) bool
```

### `RecentManager`

The shared recent manager; items come from $XDG_DATA_HOME/recently-used.xbel and follow file changes.

```foundation
struct RecentManager
```

#### Methods

##### `AddFull`

gtk_recent_manager_add_full: adds or updates a resource; false when the data misses the type, the name or the command.

```foundation
fn AddFull(self, uri String, data RecentData) bool
```

##### `AddItem`

gtk_recent_manager_add_item: adds a resource opened by this program, guessing its type.

```foundation
fn AddItem(self, uri String) bool
```

##### `GetItems`

gtk_recent_manager_get_items, most recently stored entry first as GtkRecentManager returns them.

```foundation
fn GetItems(self) collections.Vec<RecentInfo>
```

##### `HasItem`

gtk_recent_manager_has_item.

```foundation
fn HasItem(self, uri String) bool
```

##### `PurgeItems`

gtk_recent_manager_purge_items: empties the list and returns how many resources it held.

```foundation
fn PurgeItems(self) i32
```

##### `RemoveItem`

gtk_recent_manager_remove_item: false when the resource is not in the list.

```foundation
fn RemoveItem(self, uri String) bool
```

### `Rectangle`

The rectangle of gtk_range_get_range_rect.

```foundation
struct Rectangle
```

#### Fields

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

### `RectangleInt`

cairo_rectangle_int_t.

```foundation
struct RectangleInt
```

#### Fields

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

### `Region`

cairo_region_t: a set of pixel rectangles.

```foundation
struct Region
```

### `RemoteAccessible`

A remote org.a11y.atspi.Accessible reference.

```foundation
struct RemoteAccessible
```

#### Methods

##### `Activate`

```foundation
fn Activate(self) bool
```

##### `Child`

```foundation
fn Child(self, index i32) Option<RemoteAccessible>
```

##### `Count`

```foundation
fn Count(self) i32
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Retain`

```foundation
fn Retain(self) RemoteAccessible
```

##### `Role`

```foundation
fn Role(self) String
```

### `RenderFrame`

Everything the render thread needs to draw one frame.

```foundation
struct RenderFrame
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

##### `Count`

```foundation
Count i32
```

##### `Scale`

```foundation
Scale f32
```

##### `Quads`

```foundation
Quads own bytes.Bytes
```

##### `Stops`

```foundation
Stops own bytes.Bytes
```

##### `Groups`

```foundation
Groups own bytes.Bytes
```

##### `Draws`

```foundation
Draws own bytes.Bytes
```

##### `AtlasVersion`

```foundation
AtlasVersion u32
```

##### `AtlasRow`

```foundation
AtlasRow i32
```

##### `Atlas`

```foundation
Atlas own bytes.Bytes
```

##### `BuiltAt`

```foundation
BuiltAt u64
```

##### `Sequence`

```foundation
Sequence u64
```

##### `Opaque`

```foundation
Opaque [4]i32
```

##### `Textures`

```foundation
Textures own bytes.Bytes
```

##### `TexturePixels`

```foundation
TexturePixels own bytes.Bytes
```

### `RenderNode`

An immutable GskRenderNode and the texture canvases it references.

```foundation
struct RenderNode
```

#### Methods

##### `GetBounds`

```foundation
fn GetBounds(self) RenderViewport
```

### `RenderViewport`

The texture render area in render-node coordinates.

```foundation
struct RenderViewport
```

#### Fields

##### `X`

```foundation
X f64
```

##### `Y`

```foundation
Y f64
```

##### `Width`

```foundation
Width f64
```

##### `Height`

```foundation
Height f64
```

### `Renderer`

The realized GskRenderer of a native surface.

```foundation
struct Renderer
```

#### Methods

##### `RenderTexture`

gsk_renderer_render_texture.

```foundation
fn RenderTexture(self, node RenderNode, viewport Option<RenderViewport>) Option<Texture>
```

### `Requisition`

GtkRequisition.

```foundation
struct Requisition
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

### `Revealer`

SitRevealer: shows or hides its child with an animated transition.

```foundation
struct Revealer
```

Implements: `Widget`.

#### Methods

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetChildRevealed`

```foundation
fn GetChildRevealed(self) bool
```

##### `GetRevealChild`

```foundation
fn GetRevealChild(self) bool
```

##### `GetTransitionDuration`

```foundation
fn GetTransitionDuration(self) u32
```

##### `GetTransitionType`

```foundation
fn GetTransitionType(self) RevealerTransitionType
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnChildRevealed`

notify::child-revealed.

```foundation
fn OnChildRevealed(self, $handler fn() void) Subscription
```

##### `OnRevealChild`

notify::reveal-child.

```foundation
fn OnRevealChild(self, $handler fn() void) Subscription
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
```

##### `SetRevealChild`

```foundation
fn SetRevealChild(self, revealChild bool) void
```

##### `SetTransitionDuration`

```foundation
fn SetTransitionDuration(self, duration u32) void
```

##### `SetTransitionType`

```foundation
fn SetTransitionType(self, transition RevealerTransitionType) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

### `Rgba`

Holds a color with straight alpha, each channel from 0 to 1.

```foundation
struct Rgba
```

#### Fields

##### `Red`

```foundation
Red f64
```

##### `Green`

```foundation
Green f64
```

##### `Blue`

```foundation
Blue f64
```

##### `Alpha`

```foundation
Alpha f64
```

### `Root`

GtkRoot: the widget at the top of a widget tree.

```foundation
struct Root
```

Implements: `Widget`.

#### Methods

##### `AsWindow`

The root as a window, when it is one.

```foundation
fn AsWindow(self) Option<Window>
```

##### `GetFocus`

gtk_root_get_focus.

```foundation
fn GetFocus(self) Option<WidgetRef>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `RootGetDisplay`

```foundation
fn RootGetDisplay(self) Display
```

##### `RootGetFocus`

```foundation
fn RootGetFocus(self) Option<WidgetRef>
```

##### `RootSetFocus`

```foundation
fn RootSetFocus(self, focus Widget) void
```

##### `SetFocus`

gtk_root_set_focus.

```foundation
fn SetFocus(self, focus Widget) void
```

##### `UnsetFocus`

gtk_root_set_focus with no focus widget.

```foundation
fn UnsetFocus(self) void
```

##### `UnsetRootFocus`

```foundation
fn UnsetRootFocus(self) void
```

### `RoundedBox`

A rectangle with elliptic corners in the order top-left, top-right, bottom-right, bottom-left.

```foundation
struct RoundedBox
```

#### Fields

##### `X`

```foundation
X f32
```

##### `Y`

```foundation
Y f32
```

##### `Width`

```foundation
Width f32
```

##### `Height`

```foundation
Height f32
```

##### `Widths`

```foundation
Widths [4]f32
```

##### `Heights`

```foundation
Heights [4]f32
```

### `SavedTextFileChoice`

The file, encoding and line ending of gtk_file_dialog_save_text_file_finish.

```foundation
struct SavedTextFileChoice
```

#### Fields

##### `Path`

```foundation
Path String
```

##### `Encoding`

```foundation
Encoding Option<String>
```

##### `LineEnding`

```foundation
LineEnding Option<String>
```

### `Scale`

GtkScale.

```foundation
struct Scale
```

Implements: `Widget`, `Orientable`, `IsRange`, `IsScale`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetOrientation`

```foundation
fn SetOrientation(self, orientation Orientation) void
```

### `ScaleButton`

GtkScaleButton: a toggle button whose popover holds a scale between plus and minus buttons.

```foundation
struct ScaleButton
```

Implements: `Widget`, `Orientable`, `IsScaleButton`.

#### Methods

##### `GetOrientation`

```foundation
fn GetOrientation(self) Orientation
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetOrientation`

The orientation of the popup; the button itself takes no orientation class.

```foundation
fn SetOrientation(self, orientation Orientation) void
```

### `ScaleGetLayoutOffsetsResult`

GtkScaleGetLayoutOffsets: where the value label sits in the scale.

```foundation
struct ScaleGetLayoutOffsetsResult
```

#### Fields

##### `X`

```foundation
X i32
```

##### `Y`

```foundation
Y i32
```

### `ScrollInfo`

GtkScrollInfo.

```foundation
struct ScrollInfo
```

Implements: `IsScrollInfo`.

#### Methods

##### `ScrollInfoAxes`

```foundation
fn ScrollInfoAxes(self) [2]bool
```

##### `SetEnableHorizontal`

gtk_scroll_info_set_enable_horizontal.

```foundation
fn SetEnableHorizontal(&self, horizontal bool) void
```

##### `SetEnableVertical`

gtk_scroll_info_set_enable_vertical.

```foundation
fn SetEnableVertical(&self, vertical bool) void
```

### `Scrollable`

A handle to a widget implementing GtkScrollable.

```foundation
struct Scrollable
```

Implements: `Widget`, `IsScrollable`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `Scrollbar`

GtkScrollbar: a box holding a GtkRange.

```foundation
struct Scrollbar
```

Implements: `Widget`, `Orientable`.

#### Methods

##### `GetAdjustment`

gtk_scrollbar_get_adjustment.

```foundation
fn GetAdjustment(self) Adjustment
```

##### `GetOrientation`

```foundation
fn GetOrientation(self) Orientation
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetAdjustment`

gtk_scrollbar_set_adjustment.

```foundation
fn SetAdjustment(self, adjustment Adjustment) void
```

##### `SetOrientation`

The orientation property setter of GtkScrollbar.

```foundation
fn SetOrientation(self, orientation Orientation) void
```

### `ScrolledWindow`

GtkScrolledWindow.

```foundation
struct ScrolledWindow
```

Implements: `Widget`.

#### Methods

##### `GetChild`

gtk_scrolled_window_get_child: the auto-added viewport when the child was wrapped.

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetHadjustment`

```foundation
fn GetHadjustment(self) Adjustment
```

##### `GetHasFrame`

```foundation
fn GetHasFrame(self) bool
```

##### `GetHscrollbar`

```foundation
fn GetHscrollbar(self) WidgetRef
```

##### `GetKineticScrolling`

```foundation
fn GetKineticScrolling(self) bool
```

##### `GetMaxContentHeight`

```foundation
fn GetMaxContentHeight(self) i32
```

##### `GetMaxContentWidth`

```foundation
fn GetMaxContentWidth(self) i32
```

##### `GetMinContentHeight`

```foundation
fn GetMinContentHeight(self) i32
```

##### `GetMinContentWidth`

```foundation
fn GetMinContentWidth(self) i32
```

##### `GetOverlayScrolling`

```foundation
fn GetOverlayScrolling(self) bool
```

##### `GetPlacement`

```foundation
fn GetPlacement(self) CornerType
```

##### `GetPolicy`

```foundation
fn GetPolicy(self) ScrolledWindowGetPolicyResult
```

##### `GetPropagateNaturalHeight`

```foundation
fn GetPropagateNaturalHeight(self) bool
```

##### `GetPropagateNaturalWidth`

```foundation
fn GetPropagateNaturalWidth(self) bool
```

##### `GetVadjustment`

```foundation
fn GetVadjustment(self) Adjustment
```

##### `GetVscrollbar`

```foundation
fn GetVscrollbar(self) WidgetRef
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnEdgeOvershot`

::edge-overshot.

```foundation
fn OnEdgeOvershot(self, $handler fn(PositionType) void) Subscription
```

##### `OnEdgeReached`

::edge-reached.

```foundation
fn OnEdgeReached(self, $handler fn(PositionType) void) Subscription
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
```

##### `SetHadjustment`

```foundation
fn SetHadjustment(self, hadjustment Adjustment) void
```

##### `SetHasFrame`

gtk_scrolled_window_set_has_frame.

```foundation
fn SetHasFrame(self, hasFrame bool) void
```

##### `SetKineticScrolling`

```foundation
fn SetKineticScrolling(self, kineticScrolling bool) void
```

##### `SetMaxContentHeight`

```foundation
fn SetMaxContentHeight(self, height i32) void
```

##### `SetMaxContentWidth`

```foundation
fn SetMaxContentWidth(self, width i32) void
```

##### `SetMinContentHeight`

```foundation
fn SetMinContentHeight(self, height i32) void
```

##### `SetMinContentWidth`

```foundation
fn SetMinContentWidth(self, width i32) void
```

##### `SetOverlayScrolling`

gtk_scrolled_window_set_overlay_scrolling.

```foundation
fn SetOverlayScrolling(self, overlayScrolling bool) void
```

##### `SetPlacement`

gtk_scrolled_window_set_placement.

```foundation
fn SetPlacement(self, windowPlacement CornerType) void
```

##### `SetPolicy`

```foundation
fn SetPolicy(self, hscrollbarPolicy PolicyType, vscrollbarPolicy PolicyType) void
```

##### `SetPropagateNaturalHeight`

```foundation
fn SetPropagateNaturalHeight(self, propagate bool) void
```

##### `SetPropagateNaturalWidth`

```foundation
fn SetPropagateNaturalWidth(self, propagate bool) void
```

##### `SetVadjustment`

```foundation
fn SetVadjustment(self, vadjustment Adjustment) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

##### `UnsetHadjustment`

```foundation
fn UnsetHadjustment(self) void
```

##### `UnsetPlacement`

```foundation
fn UnsetPlacement(self) void
```

##### `UnsetVadjustment`

```foundation
fn UnsetVadjustment(self) void
```

### `ScrolledWindowGetPolicyResult`

```foundation
struct ScrolledWindowGetPolicyResult
```

#### Fields

##### `HscrollbarPolicy`

```foundation
HscrollbarPolicy PolicyType
```

##### `VscrollbarPolicy`

```foundation
VscrollbarPolicy PolicyType
```

### `SearchBar`

GtkSearchBar.

```foundation
struct SearchBar
```

Implements: `Widget`.

#### Methods

##### `ConnectEntry`

gtk_search_bar_connect_entry.

```foundation
fn ConnectEntry(self, entry Editable) void
```

##### `DisconnectEntry`

```foundation
fn DisconnectEntry(self) void
```

##### `GetChild`

gtk_search_bar_get_child.

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetKeyCaptureWidget`

gtk_search_bar_get_key_capture_widget.

```foundation
fn GetKeyCaptureWidget(self) Option<WidgetRef>
```

##### `GetSearchMode`

gtk_search_bar_get_search_mode.

```foundation
fn GetSearchMode(self) bool
```

##### `GetShowCloseButton`

gtk_search_bar_get_show_close_button.

```foundation
fn GetShowCloseButton(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnSearchModeChanged`

notify::search-mode-enabled.

```foundation
fn OnSearchModeChanged(self, $handler fn() void) Subscription
```

##### `SetChild`

gtk_search_bar_set_child.

```foundation
fn SetChild(self, child Widget) void
```

##### `SetKeyCaptureWidget`

gtk_search_bar_set_key_capture_widget.

```foundation
fn SetKeyCaptureWidget(self, widget Widget) void
```

##### `SetSearchMode`

gtk_search_bar_set_search_mode.

```foundation
fn SetSearchMode(self, searchMode bool) void
```

##### `SetShowCloseButton`

gtk_search_bar_set_show_close_button.

```foundation
fn SetShowCloseButton(self, visible bool) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

##### `UnsetKeyCaptureWidget`

```foundation
fn UnsetKeyCaptureWidget(self) void
```

### `SearchEntry`

GtkSearchEntry: an entry for search terms, with a delayed search-changed signal.

```foundation
struct SearchEntry
```

Implements: `Widget`, `Editable`.

#### Methods

##### `GetActivatesDefault`

```foundation
fn GetActivatesDefault(self) bool
```

##### `GetInputHints`

```foundation
fn GetInputHints(self) u32
```

##### `GetInputPurpose`

```foundation
fn GetInputPurpose(self) InputPurpose
```

##### `GetKeyCaptureWidget`

```foundation
fn GetKeyCaptureWidget(self) Option<WidgetRef>
```

##### `GetPlaceholderText`

```foundation
fn GetPlaceholderText(self) String
```

##### `GetSearchDelay`

```foundation
fn GetSearchDelay(self) u32
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnActivate`

::activate.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `OnNextMatch`

::next-match.

```foundation
fn OnNextMatch(self, $handler fn() void) Subscription
```

##### `OnPreviousMatch`

::previous-match.

```foundation
fn OnPreviousMatch(self, $handler fn() void) Subscription
```

##### `OnSearchChanged`

::search-changed.

```foundation
fn OnSearchChanged(self, $handler fn() void) Subscription
```

##### `OnSearchStarted`

::search-started.

```foundation
fn OnSearchStarted(self, $handler fn() void) Subscription
```

##### `OnStopSearch`

::stop-search.

```foundation
fn OnStopSearch(self, $handler fn() void) Subscription
```

##### `SetActivatesDefault`

```foundation
fn SetActivatesDefault(self, setting bool) void
```

##### `SetInputHints`

```foundation
fn SetInputHints(self, hints u32) void
```

##### `SetInputPurpose`

```foundation
fn SetInputPurpose(self, purpose InputPurpose) void
```

##### `SetKeyCaptureWidget`

gtk_search_entry_set_key_capture_widget: a bubble key controller on widget forwards typing here.

```foundation
fn SetKeyCaptureWidget(self, widget Widget) void
```

##### `SetPlaceholderText`

```foundation
fn SetPlaceholderText(self, textValue String) void
```

##### `SetSearchDelay`

gtk_search_entry_set_search_delay.

```foundation
fn SetSearchDelay(self, delay u32) void
```

##### `UnsetKeyCaptureWidget`

```foundation
fn UnsetKeyCaptureWidget(self) void
```

### `Seat`

GdkSeat: the display's seat with its logical pointer and keyboard.

```foundation
struct Seat
```

#### Methods

##### `GetCapabilities`

gdk_seat_get_capabilities: GdkSeatCapabilities of the logical devices.

```foundation
fn GetCapabilities(self) u32
```

##### `GetDisplay`

gdk_seat_get_display.

```foundation
fn GetDisplay(self) Display
```

##### `GetKeyboard`

gdk_seat_get_keyboard.

```foundation
fn GetKeyboard(self) Option<Device>
```

##### `GetPointer`

gdk_seat_get_pointer.

```foundation
fn GetPointer(self) Option<Device>
```

### `SectionModelGetSectionResult`

gtk_section_model_get_section's two out positions.

```foundation
struct SectionModelGetSectionResult
```

#### Fields

##### `OutStart`

```foundation
OutStart u32
```

##### `OutEnd`

```foundation
OutEnd u32
```

### `SelectionModel`

A GtkSelectionModel.

```foundation
struct SelectionModel
```

Implements: `IsSelectionModel`.

#### Methods

##### `ModelHandle`

```foundation
fn ModelHandle(self) WidgetId
```

### `Separator`

SitSeparator: a line drawn by the theme, horizontal or vertical.

```foundation
struct Separator
```

Implements: `Widget`, `Orientable`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetOrientation`

gtk_separator_set_orientation.

```foundation
fn SetOrientation(self, orientation Orientation) void
```

### `Settings`

The toolkit settings of the UI thread's display.

```foundation
struct Settings
```

#### Methods

##### `GetBool`

```foundation
fn GetBool(self, name String) bool
```

##### `GetDouble`

```foundation
fn GetDouble(self, name String) f64
```

##### `GetInt`

```foundation
fn GetInt(self, name String) i32
```

##### `GetString`

```foundation
fn GetString(self, name String) String
```

##### `OnNotify`

Calls handler after the value of the property name changes.

```foundation
fn OnNotify(self, name String, $handler fn() void) Subscription
```

##### `ResetProperty`

sit_settings_reset_property: drops the application value and follows the display again.

```foundation
fn ResetProperty(self, name String) void
```

##### `SetBool`

```foundation
fn SetBool(self, name String, value bool) void
```

##### `SetDouble`

```foundation
fn SetDouble(self, name String, value f64) void
```

##### `SetInt`

```foundation
fn SetInt(self, name String, value i32) void
```

##### `SetString`

Installs an application value, which the display no longer overrides.

```foundation
fn SetString(self, name String, value String) void
```

### `SettingsBindGuard`

The re-entrancy guard of one binding, as the binding's running flag in gsettings.c.

```foundation
struct SettingsBindGuard
```

#### Methods

##### `Busy`

```foundation
fn Busy(self) bool
```

##### `Drop`

```foundation
fn Drop(self) void
```

##### `Enter`

```foundation
fn Enter(self) void
```

##### `Leave`

```foundation
fn Leave(self) void
```

##### `Share`

```foundation
fn Share(self) SettingsBindGuard
```

### `Shortcut`

A GtkShortcut.

```foundation
struct Shortcut
```

Implements: `IsShortcut`.

#### Methods

##### `GetArguments`

gtk_shortcut_get_arguments.

```foundation
fn GetArguments(self) Option<gvariant.Variant>
```

##### `SetArguments`

gtk_shortcut_set_arguments.

```foundation
fn SetArguments(self, args Option<gvariant.Variant>) void
```

##### `ShortcutHandle`

```foundation
fn ShortcutHandle(self) u32
```

### `ShortcutAction`

A GtkShortcutAction.

```foundation
struct ShortcutAction
```

Implements: `IsShortcutAction`.

#### Methods

##### `ShortcutActionHandle`

```foundation
fn ShortcutActionHandle(self) u32
```

### `ShortcutController`

A GtkShortcutController.

```foundation
struct ShortcutController
```

Implements: `EventController`, `IsShortcutController`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

### `ShortcutLabel`

Shows an accelerator as a row of key caps.

```foundation
struct ShortcutLabel
```

#### Fields

##### `Root`

```foundation
Root Box
```

#### Methods

##### `AsWidget`

```foundation
fn AsWidget(self) WidgetRef
```

##### `SetAccelerator`

Replaces the accelerator; an empty one shows the disabled text.

```foundation
fn SetAccelerator(self, accelerator String) void
```

### `ShortcutTrigger`

A GtkShortcutTrigger.

```foundation
struct ShortcutTrigger
```

Implements: `IsShortcutTrigger`.

#### Methods

##### `TriggerHandle`

```foundation
fn TriggerHandle(self) u32
```

### `SignalHandler`

A connected signal handler; Disconnect detaches it, also from inside the handler itself.

```foundation
struct SignalHandler
```

#### Methods

##### `Disconnect`

```foundation
fn Disconnect(self) void
```

### `SignalListItemFactory`

GtkSignalListItemFactory: setup, bind, unbind and teardown run the connected handlers.

```foundation
struct SignalListItemFactory
```

Implements: `IsListItemFactory`.

#### Methods

##### `FactoryHandle`

```foundation
fn FactoryHandle(self) WidgetId
```

##### `OnBind`

GtkSignalListItemFactory::bind.

```foundation
fn OnBind(self, $handler fn(ListItem) void) Subscription
```

##### `OnSetup`

GtkSignalListItemFactory::setup.

```foundation
fn OnSetup(self, $handler fn(ListItem) void) Subscription
```

##### `OnTeardown`

GtkSignalListItemFactory::teardown.

```foundation
fn OnTeardown(self, $handler fn(ListItem) void) Subscription
```

##### `OnUnbind`

GtkSignalListItemFactory::unbind.

```foundation
fn OnUnbind(self, $handler fn(ListItem) void) Subscription
```

