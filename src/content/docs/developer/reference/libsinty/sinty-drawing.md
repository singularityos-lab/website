---
title: sinty.drawing
description: Public Foundation API of sinty.drawing, generated from the .fn sources.
sidebar:
  order: 12
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/drawing).

## Types

### `Attribute`

One text attribute and the bytes it covers.

```foundation
struct Attribute
```

#### Methods

##### `Clone`

Returns a separate attribute with the same value.

```foundation
fn Clone(self) Attribute
```

##### `End`

Returns the byte after the last one covered.

```foundation
fn End(self) u32
```

##### `Item`

Returns a copy for a list of the toolkit.

```foundation
fn Item(self) sit.TextAttribute
```

##### `SetEnd`

Moves the end of what is covered.

```foundation
fn SetEnd(&self, at u32) void
```

##### `SetStart`

Moves the first byte covered.

```foundation
fn SetStart(&self, at u32) void
```

##### `Start`

Returns the first byte covered.

```foundation
fn Start(self) u32
```

### `FontSpec`

A font description that several owners share, or nothing.

```foundation
struct FontSpec
```

#### Methods

##### `Clone`

Returns another owner of the same description.

```foundation
fn Clone(self) FontSpec
```

##### `Copy`

Returns a separate description with the same values.

```foundation
fn Copy(self) FontSpec
```

##### `Description`

Returns a copy for a widget or a layout of the toolkit.

```foundation
fn Description(self) sit.FontDescription
```

##### `Family`

Returns the family list.

```foundation
fn Family(self) String
```

##### `IsNull`

Reports whether there is no description.

```foundation
fn IsNull(self) bool
```

##### `Same`

Reports whether both reach the same description.

```foundation
fn Same(self, other FontSpec) bool
```

##### `SetAbsoluteSize`

Sets the size in device units times the text scale.

```foundation
fn SetAbsoluteSize(self, size f64) void
```

##### `SetFamily`

Replaces the family list.

```foundation
fn SetFamily(self, family String) void
```

##### `SetSize`

Sets the size in points times the text scale.

```foundation
fn SetSize(self, size i32) void
```

##### `SetSmallCaps`

Writes small letters as small capitals.

```foundation
fn SetSmallCaps(self, smallCaps bool) void
```

##### `SetStyle`

Replaces the slant.

```foundation
fn SetStyle(self, style sit.FontStyle) void
```

##### `SetVariations`

Moves the axes of a variable font, such as "wght=200,wdth=5".

```foundation
fn SetVariations(self, variations String) void
```

##### `SetWeight`

Replaces the weight.

```foundation
fn SetWeight(self, weight sit.FontWeight) void
```

##### `Size`

Returns the size times the text scale.

```foundation
fn Size(self) i32
```

##### `SizeIsAbsolute`

Reports whether the size is in device units.

```foundation
fn SizeIsAbsolute(self) bool
```

##### `Style`

Returns the slant.

```foundation
fn Style(self) sit.FontStyle
```

##### `Text`

Writes the description as text.

```foundation
fn Text(self) String
```

##### `Weight`

Returns the weight, from 100 to 1000.

```foundation
fn Weight(self) u32
```

### `Ink`

A pattern that several owners share, or nothing.

```foundation
struct Ink
```

#### Methods

##### `AddStop`

Adds a colour stop to a gradient.

```foundation
fn AddStop(self, offset f64, red f64, green f64, blue f64, alpha f64) void
```

##### `Apply`

Uses the pattern as the source of a canvas.

```foundation
fn Apply(self, canvas sit.Canvas) void
```

##### `Clone`

Returns another owner of the same pattern.

```foundation
fn Clone(self) Ink
```

##### `IsNull`

Reports whether there is no pattern.

```foundation
fn IsNull(self) bool
```

##### `Mask`

Paints the canvas through the alpha of the pattern.

```foundation
fn Mask(self, canvas sit.Canvas) void
```

##### `Pattern`

Returns the pattern to draw with; panics when there is none.

```foundation
fn Pattern(self) own sit.Pattern
```

##### `SetExtend`

Chooses what lies outside the pattern.

```foundation
fn SetExtend(self, extend sit.CanvasExtend) void
```

##### `SetFilter`

Chooses how the pattern is scaled.

```foundation
fn SetFilter(self, filter sit.CanvasFilter) void
```

##### `SetMatrix`

Maps user space to the space of the pattern.

```foundation
fn SetMatrix(self, matrix sit.Matrix) void
```

##### `Solid`

Returns the color of a pattern of one color.

```foundation
fn Solid(self) Option<sit.Rgba>
```

### `Markup`

What markup says: the text and the attributes over it.

```foundation
struct Markup
```

#### Fields

##### `Text`

```foundation
Text String
```

##### `Attributes`

```foundation
Attributes TextAttributes
```

##### `Message`

```foundation
Message String
```

### `Picture`

An image surface that several owners share, or nothing.

```foundation
struct Picture
```

#### Methods

##### `At`

Returns the pixel at a position as 0xAARRGGBB with premultiplied channels, or zero outside.

```foundation
fn At(self, x i32, y i32) u32
```

##### `Canvas`

Opens a canvas on the pixels.

```foundation
fn Canvas(self) own sit.Canvas
```

##### `Clone`

Returns another owner of the same pixels.

```foundation
fn Clone(self) Picture
```

##### `Copy`

Returns separate pixels with the same content.

```foundation
fn Copy(self) Picture
```

##### `Height`

Returns the height in pixels.

```foundation
fn Height(self) i32
```

##### `IsNull`

Reports whether there is no picture.

```foundation
fn IsNull(self) bool
```

##### `Jpeg`

Encodes the picture over white as a JPEG file, or nothing when that fails.

```foundation
fn Jpeg(self, quality i32) values.Octets
```

##### `Load`

Copies the pixels out for bulk work, four bytes for each in every format.

```foundation
fn Load(self) Pixels
```

##### `Png`

Encodes the picture as a PNG file, or nothing when that fails.

```foundation
fn Png(self) values.Octets
```

##### `PutRows`

Puts rows of the same size back.

```foundation
fn PutRows(self, rows values.Octets) void
```

##### `Rows`

Copies the pixel bytes out, rows of four bytes for each pixel without gaps.

```foundation
fn Rows(self) values.Octets
```

##### `Same`

Reports whether both reach the same pixels.

```foundation
fn Same(self, other Picture) bool
```

##### `Scaled`

Returns the picture drawn at another size.

```foundation
fn Scaled(self, width i32, height i32) Picture
```

##### `Set`

Replaces the pixel at a position; outside nothing happens.

```foundation
fn Set(self, x i32, y i32, value u32) void
```

##### `Store`

Puts pixels of the same size back.

```foundation
fn Store(self, pixels Pixels) void
```

##### `Surface`

Returns the surface to draw with; panics when there is no picture.

```foundation
fn Surface(self) own sit.ImageSurface
```

##### `Tiff`

Encodes the picture over white as an uncompressed TIFF file, or nothing when that fails.

```foundation
fn Tiff(self) values.Octets
```

##### `Width`

Returns the width in pixels.

```foundation
fn Width(self) i32
```

##### `WritePng`

Writes the picture to a PNG file.

```foundation
fn WritePng(self, path String) bool
```

### `PictureLoader`

Decodes an image file that arrives in pieces.

```foundation
struct PictureLoader
```

#### Methods

##### `Clone`

Returns another owner of the same loader.

```foundation
fn Clone(self) PictureLoader
```

##### `Close`

Decodes what arrived, or tells that it is no image.

```foundation
fn Close(self) Result<bool, values.Fault>
```

##### `IsNull`

Reports whether there is no loader.

```foundation
fn IsNull(self) bool
```

##### `Picture`

Returns the picture, or none before the file is closed.

```foundation
fn Picture(self) Picture
```

##### `Write`

Adds a piece of the file.

```foundation
fn Write(self, piece values.Octets) void
```

### `Pixels`

Premultiplied pixels copied out of a picture, packed as 0xAARRGGBB numbers.

```foundation
struct Pixels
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

##### `At`

Returns the pixel at a position, or zero outside.

```foundation
fn At(self, x i32, y i32) u32
```

##### `Clone`

Returns another owner of the same pixels.

```foundation
fn Clone(self) Pixels
```

##### `Flattened`

Returns RGB rows of the pixels over white.

```foundation
fn Flattened(self) values.Octets
```

##### `Octets`

Returns the bytes, four for each pixel in BGRA order.

```foundation
fn Octets(self) values.Octets
```

##### `Set`

Replaces the pixel at a position; outside nothing happens.

```foundation
fn Set(self, x i32, y i32, value u32) void
```

### `TextAttributes`

Text attributes that several owners share, or nothing.

```foundation
struct TextAttributes
```

#### Methods

##### `Change`

Adds an attribute and joins it with equal neighbours.

```foundation
fn Change(self, item Attribute) void
```

##### `Clone`

Returns another owner of the same attributes.

```foundation
fn Clone(self) TextAttributes
```

##### `Copy`

Returns separate attributes with the same content.

```foundation
fn Copy(self) TextAttributes
```

##### `Insert`

Adds an attribute.

```foundation
fn Insert(self, item Attribute) void
```

##### `IsNull`

Reports whether there are no attributes.

```foundation
fn IsNull(self) bool
```

##### `List`

Returns a copy for a widget or a layout of the toolkit.

```foundation
fn List(self) sit.AttrList
```

##### `Same`

Reports whether both reach the same attributes.

```foundation
fn Same(self, other TextAttributes) bool
```

### `TextLayout`

Laid out text that several owners share, or nothing.

```foundation
struct TextLayout
```

#### Methods

##### `AppendTo`

Draws the text on a snapshot at its origin.

```foundation
fn AppendTo(self, snapshot sit.Snapshot, color sit.Rgba) void
```

##### `Attributes`

Returns the attributes given last.

```foundation
fn Attributes(self) TextAttributes
```

##### `Baseline`

Returns the baseline of the first line, times the text scale.

```foundation
fn Baseline(self) i32
```

##### `Clone`

Returns another owner of the same layout.

```foundation
fn Clone(self) TextLayout
```

##### `Extents`

Returns the ink and logical rectangles, times the text scale.

```foundation
fn Extents(self) sit.LayoutExtents
```

##### `Font`

Returns a copy of the font.

```foundation
fn Font(self) FontSpec
```

##### `IndexToPosition`

Returns the place of the character at a byte in text units.

```foundation
fn IndexToPosition(self, index i32) sit.LayoutCharacterPlace
```

##### `IsNull`

Reports whether there is no layout.

```foundation
fn IsNull(self) bool
```

##### `LineAt`

Returns the place of a line in text units, or nothing past the last one.

```foundation
fn LineAt(self, index i32) Option<sit.LayoutLinePlace>
```

##### `LineCount`

Returns the number of lines.

```foundation
fn LineCount(self) i32
```

##### `Path`

Adds the outline of the text to the path of a canvas.

```foundation
fn Path(self, canvas sit.Canvas) void
```

##### `PixelExtents`

Returns the ink and logical rectangles in pixels.

```foundation
fn PixelExtents(self) sit.LayoutExtents
```

##### `PixelSize`

Returns the logical size in pixels.

```foundation
fn PixelSize(self) sit.LayoutSize
```

##### `Same`

Reports whether both reach the same layout.

```foundation
fn Same(self, other TextLayout) bool
```

##### `SetAlignment`

Chooses the side lines keep to.

```foundation
fn SetAlignment(self, alignment sit.LayoutAlignment) void
```

##### `SetAttributes`

Replaces the attributes; later changes to them need another call.

```foundation
fn SetAttributes(self, attributes TextAttributes) void
```

##### `SetEllipsize`

Chooses which part of a long line is left out.

```foundation
fn SetEllipsize(self, mode sit.EllipsizeMode) void
```

##### `SetFont`

Replaces the font.

```foundation
fn SetFont(self, font FontSpec) void
```

##### `SetIndent`

Sets the indent of the first line, times the text scale; a negative one moves the other lines.

```foundation
fn SetIndent(self, indent i32) void
```

##### `SetJustify`

Chooses whether full lines reach both sides.

```foundation
fn SetJustify(self, justify bool) void
```

##### `SetMarkup`

Replaces the text with markup.

```foundation
fn SetMarkup(self, markup String) void
```

##### `SetSpacing`

Sets the extra room between lines, in pango units.

```foundation
fn SetSpacing(self, spacing i32) void
```

##### `SetText`

Replaces the text.

```foundation
fn SetText(self, value String) void
```

##### `SetWidth`

Sets the width lines wrap at, times the text scale; -1 for none.

```foundation
fn SetWidth(self, width i32) void
```

##### `SetWrap`

Chooses where lines wrap.

```foundation
fn SetWrap(self, wrap sit.WrapMode) void
```

##### `Show`

Draws the text at the current point of a canvas.

```foundation
fn Show(self, canvas sit.Canvas) void
```

##### `ShowLine`

Draws one line with its baseline at the current point of a canvas.

```foundation
fn ShowLine(self, canvas sit.Canvas, line i32) void
```

##### `Text`

Returns the text without markup.

```foundation
fn Text(self) String
```

##### `Width`

Returns the width lines wrap at, times the text scale.

```foundation
fn Width(self) i32
```

## Functions

### `AbsoluteSizeAttribute`

Makes a size attribute, in device units times the text scale.

```foundation
fn AbsoluteSizeAttribute(size i32) Attribute
```

### `AttributeOf`

Makes an attribute that covers the whole text.

```foundation
fn AttributeOf($value sit.TextAttr) Attribute
```

### `AttributesOf`

Shares a list of attributes.

```foundation
fn AttributesOf($list sit.AttrList) TextAttributes
```

### `BackgroundAttribute`

Makes a background colour attribute with channels up to 65535.

```foundation
fn BackgroundAttribute(red u32, green u32, blue u32) Attribute
```

### `DecodePicture`

Decodes an image file kept in memory, or returns no picture.

```foundation
fn DecodePicture(data values.Octets) Picture
```

### `DecodeUpright`

Decodes an image file kept in memory and turns it as its orientation tag asks.

```foundation
fn DecodeUpright(data values.Octets) Picture
```

### `FamilyAttribute`

Makes a font family attribute.

```foundation
fn FamilyAttribute(family String) Attribute
```

### `FeaturesAttribute`

Makes a font feature attribute.

```foundation
fn FeaturesAttribute(features String) Attribute
```

### `FontAttribute`

Makes a font attribute.

```foundation
fn FontAttribute(font FontSpec) Attribute
```

### `FontSpecOf`

Shares a copy of a description.

```foundation
fn FontSpecOf(font sit.FontDescription) FontSpec
```

### `ForegroundAlphaAttribute`

Makes a text opacity attribute up to 65535.

```foundation
fn ForegroundAlphaAttribute(alpha u32) Attribute
```

### `ForegroundAttribute`

Makes a text colour attribute with channels up to 65535.

```foundation
fn ForegroundAttribute(red u32, green u32, blue u32) Attribute
```

### `HyphensAttribute`

Makes an attribute that allows hyphens at line ends.

```foundation
fn HyphensAttribute(on bool) Attribute
```

### `InkOf`

Shares a pattern.

```foundation
fn InkOf(pattern sit.Pattern) Ink
```

### `LanguageAttribute`

Makes a language attribute.

```foundation
fn LanguageAttribute(language String) Attribute
```

### `LetterSpacingAttribute`

Makes an attribute that adds space after each letter, times the text scale.

```foundation
fn LetterSpacingAttribute(space i32) Attribute
```

### `LinearInk`

Makes a gradient along a line.

```foundation
fn LinearInk(x0 f64, y0 f64, x1 f64, y1 f64) Ink
```

### `LoadPicture`

Loads an image file, or returns no picture.

```foundation
fn LoadPicture(path String) Picture
```

### `LoadPictureFitting`

Loads an image file scaled to fit a box and keeps its proportions.

```foundation
fn LoadPictureFitting(path String, width i32, height i32) Picture
```

### `NewFontSpec`

Makes a description with nothing chosen.

```foundation
fn NewFontSpec() FontSpec
```

### `NewPdfPicture`

Starts a PDF file whose pages are drawn through a canvas; sizes are in points.

```foundation
fn NewPdfPicture(path String, width f64, height f64) Picture
```

### `NewPicture`

Makes a transparent picture at least one pixel wide and high.

```foundation
fn NewPicture(width i32, height i32) Picture
```

### `NewPictureLoader`

Makes a loader with no data.

```foundation
fn NewPictureLoader() PictureLoader
```

### `NewPictureOf`

Makes an empty picture in a pixel format.

```foundation
fn NewPictureOf(format sit.SurfaceFormat, width i32, height i32) Picture
```

### `NewRecording`

Starts a surface that remembers what is drawn on it.

```foundation
fn NewRecording() Picture
```

### `NewRecordingOf`

Starts a surface that remembers what is drawn inside a rectangle, which then can be repeated as a tile.

```foundation
fn NewRecordingOf(x f64, y f64, width f64, height f64) Picture
```

### `NewTextAttributes`

Makes an empty set of attributes.

```foundation
fn NewTextAttributes() TextAttributes
```

### `NewTextLayout`

Makes a layout for a canvas.

```foundation
fn NewTextLayout(canvas sit.Canvas) TextLayout
```

### `NewWidgetLayout`

Makes a layout in the font and the language of a widget.

```foundation
fn NewWidgetLayout(widget sit.Widget, value String) TextLayout
```

### `NoFontSpec`

Returns the absence of a description.

```foundation
fn NoFontSpec() FontSpec
```

### `NoInk`

Returns the absence of a pattern.

```foundation
fn NoInk() Ink
```

### `NoPicture`

Returns the absence of a picture.

```foundation
fn NoPicture() Picture
```

### `NoTextAttributes`

Returns the absence of attributes.

```foundation
fn NoTextAttributes() TextAttributes
```

### `NoTextLayout`

Returns the absence of a layout.

```foundation
fn NoTextLayout() TextLayout
```

### `OpenPicture`

Loads an image file or tells why it cannot.

```foundation
fn OpenPicture(path String) Result<Picture, values.Fault>
```

### `OpenPictureFitting`

Loads an image file scaled to fit a box, or tells why it cannot.

```foundation
fn OpenPictureFitting(path String, width i32, height i32) Result<Picture, values.Fault>
```

### `ParseFontSpec`

Reads a description such as "Sans Bold 8".

```foundation
fn ParseFontSpec(value String) FontSpec
```

### `PictureInk`

Makes a pattern of the pixels of a picture.

```foundation
fn PictureInk(picture Picture) Ink
```

### `PictureOf`

Shares a surface as a picture.

```foundation
fn PictureOf(surface sit.ImageSurface) Picture
```

### `PictureOfBytes`

Makes a picture from the bytes ToSurfaceBytes gives, which another thread may have made.

```foundation
fn PictureOfBytes(width i32, height i32, data numeric.Octets) Picture
```

### `PictureOfImage`

Makes a picture with the pixels of an image, which are not multiplied by their alpha.

```foundation
fn PictureOfImage(image imaging.FloatImage) Picture
```

### `PictureOfRows`

Makes a picture from packed RGB or RGBA rows.

```foundation
fn PictureOfRows(width i32, height i32, channels i32, rows values.Octets) Picture
```

### `PictureOfTexture`

Copies the pixels of a texture into a picture, or returns none.

```foundation
fn PictureOfTexture(texture sit.Texture) Picture
```

### `RadialInk`

Makes a gradient between two circles.

```foundation
fn RadialInk(x0 f64, y0 f64, radius0 f64, x1 f64, y1 f64, radius1 f64) Ink
```

### `ReadMarkup`

Reads text markup; Message is empty when it is well formed.

```foundation
fn ReadMarkup(value String) Markup
```

### `RiseAttribute`

Makes an attribute that raises the text, times the text scale.

```foundation
fn RiseAttribute(rise i32) Attribute
```

### `ScaleAttribute`

Makes an attribute that multiplies the size.

```foundation
fn ScaleAttribute(factor f64) Attribute
```

### `SetDash`

Sets the dash lengths of a canvas; no list or an empty one draws whole lines.

```foundation
fn SetDash(canvas sit.Canvas, dashes cells.List<f64>, offset f64) void
```

### `SizeAttribute`

Makes a size attribute, in points times the text scale.

```foundation
fn SizeAttribute(size i32) Attribute
```

### `SolidInk`

Makes a pattern of one colour.

```foundation
fn SolidInk(red f64, green f64, blue f64, alpha f64) Ink
```

### `SourceOf`

Returns the pattern a canvas draws with now.

```foundation
fn SourceOf(canvas sit.Canvas) Ink
```

### `StatusOf`

Returns the status number of an operation: 0 when it went well.

```foundation
fn StatusOf(done bool) i32
```

### `StrikeAttribute`

Makes a strike through attribute.

```foundation
fn StrikeAttribute(on bool) Attribute
```

### `StyleAttribute`

Makes a slant attribute.

```foundation
fn StyleAttribute(style sit.FontStyle) Attribute
```

### `UnderlineAttribute`

Makes an underline attribute: "none", "single", "double", "low" or "error".

```foundation
fn UnderlineAttribute(kind String) Attribute
```

### `WeightAttribute`

Makes a weight attribute.

```foundation
fn WeightAttribute(weight sit.FontWeight) Attribute
```

### `WeightNumberAttribute`

Makes a weight attribute from a number between 100 and 1000.

```foundation
fn WeightNumberAttribute(weight i32) Attribute
```

### `WidgetFont`

Returns the font of the style of a widget.

```foundation
fn WidgetFont(widget sit.Widget) FontSpec
```

### `WidgetTextLayout`

Starts a layout with the font of a widget.

```foundation
fn WidgetTextLayout(widget sit.Widget, value String) TextLayout
```
