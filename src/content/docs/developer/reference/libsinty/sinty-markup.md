---
title: sinty.markup
description: Public Foundation API of sinty.markup, generated from the .fn sources.
sidebar:
  order: 25
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/markup).

## Types

### `Bounds`

A rectangle in image pixels.

```foundation
struct Bounds
```

#### Fields

##### `X`

The left edge.

```foundation
X f64
```

##### `Y`

The top edge.

```foundation
Y f64
```

##### `Width`

The width.

```foundation
Width f64
```

##### `Height`

The height.

```foundation
Height f64
```

#### Methods

##### `Contains`

Reports whether a point lies inside, grown on each side by slack.

```foundation
fn Contains(self, px f64, py f64, slack f64) bool
```

##### `IsEmpty`

Reports whether the rectangle is less than a pixel wide or tall.

```foundation
fn IsEmpty(self) bool
```

### `Document`

An image with marks drawn over it, a crop and an undo history.

```foundation
struct Document
```

#### Fields

##### `Source`

The image being marked up.

```foundation
Source own sit.ImageSurface
```

##### `Width`

The width of the image in pixels.

```foundation
Width i32
```

##### `Height`

The height of the image in pixels.

```foundation
Height i32
```

##### `Items`

The marks, bottom first.

```foundation
Items col.Vec<MarkupItem>
```

##### `Crop`

The part of the image that is kept.

```foundation
Crop Bounds
```

#### Methods

##### `Add`

Adds a mark on top of the others.

```foundation
fn Add(&self, $item MarkupItem) void
```

##### `CanRedo`

Reports whether there is an undone change to redo.

```foundation
fn CanRedo(self) bool
```

##### `CanUndo`

Reports whether there is a change to undo.

```foundation
fn CanUndo(self) bool
```

##### `Checkpoint`

Saves the current state so the next change can be undone.

```foundation
fn Checkpoint(&self) void
```

##### `Clear`

Removes every mark and the crop.

```foundation
fn Clear(&self) void
```

##### `Draw`

Draws the image with its marks, plus a mark still being drawn.

```foundation
fn Draw(&self, cr sit.Canvas, pending Option<MarkupItem>) void
```

##### `IsCropped`

Reports whether the image is cut to less than its full size.

```foundation
fn IsCropped(self) bool
```

##### `IsModified`

Reports whether there is any mark or crop.

```foundation
fn IsModified(self) bool
```

##### `ItemAt`

Returns the position of the topmost mark under a point, or -1.

```foundation
fn ItemAt(self, x f64, y f64) i32
```

##### `MoveItem`

Moves the mark at a position in the list by an offset.

```foundation
fn MoveItem(&self, index i32, dx f64, dy f64) void
```

##### `NextStepNumber`

Returns the number the next step mark should show.

```foundation
fn NextStepNumber(self) i32
```

##### `PngBytes`

Returns the result encoded as PNG.

```foundation
fn PngBytes(&self) Result<own bytes.Bytes, bytes.Error>
```

##### `Redo`

Redoes the last undone change and reports whether there was one.

```foundation
fn Redo(&self) bool
```

##### `Remove`

Removes the mark at a position in the list.

```foundation
fn Remove(&self, index i32) void
```

##### `Render`

Returns the cropped image with its marks as a new surface.

```foundation
fn Render(&self) own sit.ImageSurface
```

##### `Replace`

Replaces the mark at a position in the list, as when its text is
edited.

```foundation
fn Replace(&self, index i32, $item MarkupItem) void
```

##### `ResetCrop`

Brings back the full image.

```foundation
fn ResetCrop(&self) void
```

##### `SavePng`

Saves the result as a PNG file.

```foundation
fn SavePng(&self, path String) Result<void, String>
```

##### `SetCrop`

Cuts the image to a rectangle, kept inside the image. Rectangles
under four pixels on a side are ignored.

```foundation
fn SetCrop(&self, area Bounds) void
```

##### `SourceTexture`

Returns the image with its redactions, without the other marks and
the crop, as a texture.

```foundation
fn SourceTexture(&self) sit.Texture
```

##### `Svg`

Writes the result as SVG: the cropped image, with redactions baked
in, as an embedded PNG and every mark as a vector element.

```foundation
fn Svg(&self) Result<String, bytes.Error>
```

##### `Texture`

Returns the result as a texture for the display layer.

```foundation
fn Texture(&self) sit.Texture
```

##### `Undo`

Undoes the last change and reports whether there was one.

```foundation
fn Undo(&self) bool
```

### `HostedWindow`

A markup window for several owners.

```foundation
struct HostedWindow
```

Implements: `cells.Handle<HostedWindow>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) HostedWindow
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `OnSaved`

Calls a handler with the path of every image that is saved.

```foundation
fn OnSaved(self, $handler fn(String) void) u64
```

##### `Same`

```foundation
fn Same(self, other HostedWindow) bool
```

##### `Window`

Returns the window of the toolkit.

```foundation
fn Window(self) sit.ApplicationWindow
```

### `ImageGeometry`

Where the image sits in the canvas.

```foundation
struct ImageGeometry
```

#### Fields

##### `Shown`

Reports whether there is room to show the image.

```foundation
Shown bool
```

##### `X`

The left edge of image pixel zero.

```foundation
X f64
```

##### `Y`

The top edge of image pixel zero.

```foundation
Y f64
```

##### `Scale`

The size of one image pixel.

```foundation
Scale f64
```

### `MarkupCanvas`

Shows a markup document and lets people draw marks on it with a tool.

```foundation
struct MarkupCanvas
```

#### Fields

##### `Widget`

The widget to put in the window.

```foundation
Widget sit.WidgetRef
```

##### `DocumentChanged`

Tells that the document changed.

```foundation
DocumentChanged cells.Signal0
```

##### `TextRequested`

Asks for a text field over the image.

```foundation
TextRequested cells.Signal<TextRequest>
```

##### `SelectionChanged`

Tells that another mark is selected.

```foundation
SelectionChanged cells.Signal0
```

##### `GeometryChanged`

Tells that the image moved or got another size.

```foundation
GeometryChanged cells.Signal0
```

##### `ColorChanged`

Tells that the colour of new marks changed.

```foundation
ColorChanged cells.Signal0
```

#### Methods

##### `CanRedo`

Tells whether an undone change can be redone.

```foundation
fn CanRedo(self) bool
```

##### `CanUndo`

Tells whether a change can be undone.

```foundation
fn CanUndo(self) bool
```

##### `Clone`

```foundation
fn Clone(self) MarkupCanvas
```

##### `Color`

Returns the colour of new marks.

```foundation
fn Color(self) sinty.Color
```

##### `DeleteSelected`

Deletes the selected mark.

```foundation
fn DeleteSelected(self) void
```

##### `EditDocument`

Changes the document and tells it.

```foundation
fn EditDocument(self, change fn(&Document) void) void
```

##### `Geometry`

Returns where the image sits for the current size of the widget.

```foundation
fn Geometry(self) ImageGeometry
```

##### `HasDocument`

Reports whether a document is shown.

```foundation
fn HasDocument(self) bool
```

##### `IsModified`

Tells whether the document has marks or a crop.

```foundation
fn IsModified(self) bool
```

##### `ItemAtIndex`

Returns the mark at a position in the document, if there is one.

```foundation
fn ItemAtIndex(self, index i32) Option<MarkupItem>
```

##### `ReadText`

Reads the document, or returns nothing without one.

```foundation
fn ReadText(self, compute fn(Document) String) String
```

##### `Redo`

Redoes the last undone change; reports whether one was.

```foundation
fn Redo(self) bool
```

##### `RemoveItem`

Takes a mark away.

```foundation
fn RemoveItem(self, index i32) void
```

##### `Restored`

Counts how often undo and redo replaced the marks.

```foundation
fn Restored(self) u64
```

##### `SavePng`

Writes the marked up image as a PNG file; returns what went wrong.

```foundation
fn SavePng(self, path String) Option<String>
```

##### `Select`

Selects a mark, or none with -1.

```foundation
fn Select(self, index i32) void
```

##### `Selected`

Returns the position of the selected mark, or -1.

```foundation
fn Selected(self) i32
```

##### `SetColor`

Sets the colour of new marks and of the selected mark.

```foundation
fn SetColor(self, color sinty.Color) void
```

##### `SetDocument`

Shows a document, or nothing.

```foundation
fn SetDocument(self, $document Option<Document>) void
```

##### `SetInsets`

Keeps room free above and below the image, for floating bars.

```foundation
fn SetInsets(self, top f64, bottom f64) void
```

##### `SetRedaction`

Sets how new redactions hide the image.

```foundation
fn SetRedaction(self, style RedactStyle) void
```

##### `SetStroke`

Sets the line width of new marks and of the selected mark.

```foundation
fn SetStroke(self, stroke f64) void
```

##### `SetTool`

Switches tool; leaving selection drops the selected mark.

```foundation
fn SetTool(self, tool Tool) void
```

##### `SourceTexture`

Returns the image with its redactions and without the other marks.

```foundation
fn SourceTexture(self) Option<sit.Texture>
```

##### `Stroke`

Returns the line width of new marks.

```foundation
fn Stroke(self) f64
```

##### `Svg`

Returns the marks over the image as SVG.

```foundation
fn Svg(self) Option<String>
```

##### `Texture`

Returns the marked up image.

```foundation
fn Texture(self) Option<sit.Texture>
```

##### `ToImage`

Turns a widget position into image pixels.

```foundation
fn ToImage(self, x f64, y f64) Bounds
```

##### `ToView`

Turns image pixels into a widget position.

```foundation
fn ToView(self, x f64, y f64) Bounds
```

##### `Tool`

Returns the active tool.

```foundation
fn Tool(self) Tool
```

##### `Undo`

Undoes the last change to the document; reports whether one was.

```foundation
fn Undo(self) bool
```

### `MarkupEditor`

Edits a markup document: the canvas, the floating toolbar with tools, colours, sizes and history, and Live Text over the image.

```foundation
struct MarkupEditor
```

#### Fields

##### `Root`

The widget to put in the window.

```foundation
Root sit.Box
```

##### `Canvas`

The canvas the marks are drawn on.

```foundation
Canvas MarkupCanvas
```

##### `LiveText`

Selects text in the image.

```foundation
LiveText ocr.SharedLiveText
```

##### `Copied`

Tells what was copied, in words to show.

```foundation
Copied cells.Signal<String>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) MarkupEditor
```

##### `CommitText`

Places the text being typed, if any.

```foundation
fn CommitText(self) void
```

##### `CopyImage`

Copies the selected Live Text, or else the marked up image.

```foundation
fn CopyImage(self) bool
```

##### `SetTool`

Switches tool and shows it as pressed in the toolbar.

```foundation
fn SetTool(self, tool Tool) void
```

### `MarkupItem`

One mark drawn over the image. The fields a mark uses depend on its kind:
arrows go from X, Y to X2, Y2; shapes, text, steps and redactions sit at
X, Y; lines keep their points in Xs and Ys.

```foundation
struct MarkupItem
```

Implements: `col.Cloner<MarkupItem>`.

#### Fields

##### `Kind`

What the mark is.

```foundation
Kind ItemKind
```

##### `Color`

The colour of the mark.

```foundation
Color sinty.Color
```

##### `Stroke`

The line width the user picked, which also sizes text and steps.

```foundation
Stroke f64
```

##### `X`

The left edge, or where an arrow starts.

```foundation
X f64
```

##### `Y`

The top edge, or where an arrow starts.

```foundation
Y f64
```

##### `X2`

Where an arrow ends.

```foundation
X2 f64
```

##### `Y2`

Where an arrow ends.

```foundation
Y2 f64
```

##### `Width`

The width of a shape or a redaction.

```foundation
Width f64
```

##### `Height`

The height of a shape or a redaction.

```foundation
Height f64
```

##### `Ellipse`

Draws a shape as an ellipse instead of a rectangle.

```foundation
Ellipse bool
```

##### `Highlighter`

Draws a line as a translucent highlighter.

```foundation
Highlighter bool
```

##### `Xs`

The horizontal positions of the points of a line.

```foundation
Xs num.Numbers
```

##### `Ys`

The vertical positions of the points of a line.

```foundation
Ys num.Numbers
```

##### `Text`

The text of a text mark.

```foundation
Text String
```

##### `Number`

The number of a step.

```foundation
Number i32
```

##### `Style`

How a redaction hides the image.

```foundation
Style RedactStyle
```

#### Methods

##### `AddPoint`

Adds a point to the end of a line.

```foundation
fn AddPoint(&self, x f64, y f64) void
```

##### `Apply`

Hides the area of the mark on a context that shows the image, using
the pixels of the original image.

```foundation
fn Apply(self, cr sit.Canvas, source sit.ImageSurface) void
```

##### `BlockSize`

Returns the size of the blocks of a pixelated redaction.

```foundation
fn BlockSize(self) f64
```

##### `Bounds`

Returns the rectangle the mark covers.

```foundation
fn Bounds(self) Bounds
```

##### `Clone`

Returns an independent copy of the mark.

```foundation
fn Clone(self) MarkupItem
```

##### `Draw`

Draws the mark. Redactions draw nothing here; the document applies
them to the image.

```foundation
fn Draw(self, cr sit.Canvas) void
```

##### `FontSize`

Returns the size of the font of a text mark.

```foundation
fn FontSize(self) f64
```

##### `HeadSize`

Returns the size of an arrow head.

```foundation
fn HeadSize(self) f64
```

##### `Hit`

Reports whether a point touches the mark.

```foundation
fn Hit(self, x f64, y f64) bool
```

##### `IsRedaction`

Reports whether the mark hides part of the image.

```foundation
fn IsRedaction(self) bool
```

##### `LineWidth`

Returns the drawn width of a line.

```foundation
fn LineWidth(self) f64
```

##### `MoveBy`

Moves the mark by an offset.

```foundation
fn MoveBy(&self, dx f64, dy f64) void
```

##### `Radius`

Returns the radius of a step.

```foundation
fn Radius(self) f64
```

##### `Svg`

Writes the mark as SVG elements. Redactions write nothing, since the
document bakes them into the embedded image.

```foundation
fn Svg(self) String
```

### `MarkupWindow`

Shows an image in an editor with markup tools, and saves the result.

```foundation
struct MarkupWindow
```

#### Fields

##### `Window`

The window.

```foundation
Window sinty.AppWindow
```

##### `Editor`

The editor, or nothing when the image could not be opened.

```foundation
Editor Option<MarkupEditor>
```

##### `Path`

The image being marked up.

```foundation
Path String
```

##### `Saved`

Calls handlers with the path of every image that is saved.

```foundation
Saved cells.Signal<String>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) MarkupWindow
```

##### `Copy`

Copies the selected Live Text, or else the marked up image.

```foundation
fn Copy(self) bool
```

##### `Handle`

The window handles its own messages, so no message of the application belongs to it.

```foundation
fn Handle(&self, event sinty.Event) bool
```

##### `Save`

Saves the image, in place when allowed, otherwise next to it; returns the saved path, or nothing when saving failed.

```foundation
fn Save(self) Option<String>
```

### `TextRequest`

A place where the user wants to type text.

```foundation
struct TextRequest
```

#### Fields

##### `X`

The point, in image pixels.

```foundation
X f64
```

##### `Y`

```foundation
Y f64
```

##### `Index`

The text mark to edit, or -1 for a new one.

```foundation
Index i32
```

## Enums

### `ItemKind`

The kinds of marks a document holds.

```foundation
enum ItemKind
```

#### Variants

##### `Arrow`

An arrow with a filled head.

```foundation
Arrow
```

##### `Shape`

A rectangle or an ellipse outline.

```foundation
Shape
```

##### `Stroke`

A pen or highlighter line.

```foundation
Stroke
```

##### `Text`

A line of outlined text.

```foundation
Text
```

##### `Step`

A numbered circle.

```foundation
Step
```

##### `Redact`

A pixelated or blurred area.

```foundation
Redact
```

### `RedactStyle`

How a redacted area hides what is under it.

```foundation
enum RedactStyle
```

#### Variants

##### `Pixelate`

Replaces the area with large square blocks.

```foundation
Pixelate
```

##### `Blur`

Replaces the area with a strong blur.

```foundation
Blur
```

### `Tool`

The tools of the markup editor.

```foundation
enum Tool
```

#### Variants

##### `Select`

Picks, moves and deletes marks.

```foundation
Select
```

##### `Arrow`

Draws an arrow from where the drag starts to where it ends.

```foundation
Arrow
```

##### `Rectangle`

Draws a rounded rectangle outline.

```foundation
Rectangle
```

##### `Ellipse`

Draws an ellipse outline.

```foundation
Ellipse
```

##### `Pen`

Draws a free hand line.

```foundation
Pen
```

##### `Text`

Places a line of text.

```foundation
Text
```

##### `Highlighter`

Paints a wide translucent line over text.

```foundation
Highlighter
```

##### `Step`

Places a numbered circle.

```foundation
Step
```

##### `Redact`

Hides an area of the image.

```foundation
Redact
```

##### `Crop`

Cuts the image to a rectangle.

```foundation
Crop
```

## Functions

### `BoundsFromPoints`

Returns the rectangle between two corners given in any order.

```foundation
fn BoundsFromPoints(x1 f64, y1 f64, x2 f64, y2 f64) Bounds
```

### `CopyTarget`

Returns a path next to the image, named after it, that no file uses yet.

```foundation
fn CopyTarget(path String, suffix String) String
```

### `DocumentFromFile`

Returns a document for an image file in any format the display layer
reads.

```foundation
fn DocumentFromFile(path String) Result<Document, String>
```

### `DocumentFromTexture`

Returns a document for the pixels of a texture.

```foundation
fn DocumentFromTexture(texture sit.Texture) Document
```

### `DrawAppId`

The desktop file id of the drawing app that opens marked up images.

```foundation
fn DrawAppId() String
```

### `HasDrawApp`

Tells whether the drawing app is installed.

```foundation
fn HasDrawApp() bool
```

### `HasHostedWindows`

Reports whether a markup window of this process is open.

```foundation
fn HasHostedWindows() bool
```

### `ItemKindIsStep`

Reports whether a kind is a numbered step.

```foundation
fn ItemKindIsStep(kind ItemKind) bool
```

### `NewArrow`

Returns an arrow from one point to another.

```foundation
fn NewArrow(color sinty.Color, stroke f64, from Bounds, to Bounds) MarkupItem
```

### `NewDocument`

Returns a document for an image surface with no marks.

```foundation
fn NewDocument($source own sit.ImageSurface) Document
```

### `NewHostedWindow`

Opens an image for markup in a window that lives until it closes. Source, when not empty, is read in place of path.

```foundation
fn NewHostedWindow(application sinty.Application, path String, source String, inPlace bool) HostedWindow
```

### `NewLine`

Returns an empty pen or highlighter line.

```foundation
fn NewLine(color sinty.Color, stroke f64, highlighter bool) MarkupItem
```

### `NewMarkupCanvas`

Makes a canvas without a document.

```foundation
fn NewMarkupCanvas() MarkupCanvas
```

### `NewMarkupEditor`

Makes an editor for a document.

```foundation
fn NewMarkupEditor($document Document) MarkupEditor
```

### `NewMarkupWindow`

Opens an image for markup. When inPlace is true and the image is a PNG in a folder that exists, saving overwrites it; otherwise
the result is saved as a copy next to it. Source, when not empty, is the file to read in place of path, such as a full size
rendition of a preview. The window closes by itself and posts nothing to the emitter.

```foundation
fn NewMarkupWindow(application sinty.Application, path String, source String, inPlace bool, emitter sinty.Emitter, base u64) MarkupWindow
```

### `NewRedaction`

Returns a redaction over an area.

```foundation
fn NewRedaction(area Bounds, style RedactStyle) MarkupItem
```

### `NewShape`

Returns a rectangle or ellipse outline filling an area.

```foundation
fn NewShape(color sinty.Color, stroke f64, ellipse bool, area Bounds) MarkupItem
```

### `NewStep`

Returns a numbered circle centred on a point.

```foundation
fn NewStep(color sinty.Color, stroke f64, place Bounds, number i32) MarkupItem
```

### `NewText`

Returns a text mark whose top left corner is at a point.

```foundation
fn NewText(color sinty.Color, stroke f64, place Bounds, value String) MarkupItem
```

### `NoHostedWindow`

Returns a missing window.

```foundation
fn NoHostedWindow() HostedWindow
```

### `PointAt`

Returns a point as an empty rectangle at its position.

```foundation
fn PointAt(x f64, y f64) Bounds
```

### `SurfaceTexture`

Returns the pixels of an image surface as a texture.

```foundation
fn SurfaceTexture(surface sit.ImageSurface) sit.Texture
```

### `WindowCodeCount`

How many message codes a markup window uses, starting at its base code.

```foundation
fn WindowCodeCount() u64
```
