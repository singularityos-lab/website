---
title: sinty.typeset
description: Public Foundation API of sinty.typeset, generated from the .fn sources.
sidebar:
  order: 57
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/typeset).

## Types

### `Extents`

The ink and logical rectangles of a line or of the whole text, in text units.

```foundation
struct Extents
```

#### Fields

##### `Ink`

```foundation
Ink sit.RectangleInt
```

##### `Logical`

```foundation
Logical sit.RectangleInt
```

### `Paragraph`

Text laid out for a document page, shared by several owners, or nothing. Positions are in text units.

```foundation
struct Paragraph
```

#### Methods

##### `Baseline`

Returns the baseline of a line from the top of the text.

```foundation
fn Baseline(self, index i32) i32
```

##### `Breaks`

Returns what may happen before every character, and after the last one.

```foundation
fn Breaks(self) cells.List<sit.TypesetBreak>
```

##### `Clone`

Returns another owner of the same text.

```foundation
fn Clone(self) Paragraph
```

##### `Extents`

Returns the rectangles of the whole text.

```foundation
fn Extents(self) Extents
```

##### `FollowText`

Gives every paragraph the direction of its first strong letter.

```foundation
fn FollowText(self) void
```

##### `Font`

Returns a copy of the font.

```foundation
fn Font(self) drawing.FontSpec
```

##### `IndexToPosition`

Returns the place of the character at a byte, in pango units; the width is negative from right to left.

```foundation
fn IndexToPosition(self, index i32) sit.RectangleInt
```

##### `IsNull`

Reports whether there is no text.

```foundation
fn IsNull(self) bool
```

##### `Justify`

Reports whether lines are stretched.

```foundation
fn Justify(self) bool
```

##### `Line`

Returns a line, or no line past the last one.

```foundation
fn Line(self, index i32) ParagraphLine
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

##### `PixelSize`

Returns the logical size in whole pixels, rounded up.

```foundation
fn PixelSize(self) sit.LayoutSize
```

##### `PlacedLine`

Returns the rectangles of a line where it lies in the text.

```foundation
fn PlacedLine(self, index i32) Extents
```

##### `Same`

Reports whether both reach the same text.

```foundation
fn Same(self, other Paragraph) bool
```

##### `SetAlignment`

Chooses the side lines keep to.

```foundation
fn SetAlignment(self, alignment sit.LayoutAlignment) void
```

##### `SetAttributes`

Replaces the attributes; later changes to them need another call.

```foundation
fn SetAttributes(self, attributes drawing.TextAttributes) void
```

##### `SetFont`

Replaces the font.

```foundation
fn SetFont(self, font drawing.FontSpec) void
```

##### `SetIndent`

Moves the first line of each paragraph, or the other lines when negative, in pango units.

```foundation
fn SetIndent(self, indent i32) void
```

##### `SetJustify`

Stretches every line but the last of a paragraph to the width.

```foundation
fn SetJustify(self, justify bool) void
```

##### `SetJustifyLastLine`

Stretches the last line too.

```foundation
fn SetJustifyLastLine(self, justify bool) void
```

##### `SetLineSpacing`

Sets the distance of baselines as a factor of the font height; 0 for the natural one.

```foundation
fn SetLineSpacing(self, factor f64) void
```

##### `SetMarkup`

Replaces the text and the attributes with those of a text in markup.

```foundation
fn SetMarkup(self, markup String) void
```

##### `SetSpacing`

Leaves room between lines, in pango units.

```foundation
fn SetSpacing(self, spacing i32) void
```

##### `SetTabs`

Replaces the tab stops.

```foundation
fn SetTabs(self, tabs Tabs) void
```

##### `SetText`

Replaces the text.

```foundation
fn SetText(self, value String) void
```

##### `SetWidth`

Sets the width lines wrap at; -1 for none.

```foundation
fn SetWidth(self, width i32) void
```

##### `SetWrap`

Chooses where lines wrap.

```foundation
fn SetWrap(self, wrap sit.WrapMode) void
```

##### `Show`

Draws the text with its top left corner at the current point of a canvas.

```foundation
fn Show(self, canvas sit.Canvas) void
```

##### `Text`

Returns the text.

```foundation
fn Text(self) String
```

##### `UnknownGlyphs`

Returns the number of characters no font has.

```foundation
fn UnknownGlyphs(self) i32
```

##### `Width`

Returns the width lines wrap at.

```foundation
fn Width(self) i32
```

##### `XyToIndex`

Returns the character nearest to a point; Inside is false when the point lies off the text.

```foundation
fn XyToIndex(self, x i32, y i32) sit.TypesetHit
```

### `ParagraphLine`

A line of a paragraph, or no line; it follows later changes of the text.

```foundation
struct ParagraphLine
```

#### Methods

##### `Clone`

Returns the same line.

```foundation
fn Clone(self) ParagraphLine
```

##### `Extents`

Returns the rectangles of the line, from its baseline.

```foundation
fn Extents(self) Extents
```

##### `GlyphPath`

Adds the outline of one glyph of a run, where RunPath would place it.

```foundation
fn GlyphPath(self, canvas sit.Canvas, run i32, glyph i32) void
```

##### `IndexToX`

Returns the position of a byte from the start of the line, or of the far side of its character.

```foundation
fn IndexToX(self, position i32, trailing bool) i32
```

##### `IsNull`

Reports whether there is no line.

```foundation
fn IsNull(self) bool
```

##### `Length`

Returns the number of bytes on the line.

```foundation
fn Length(self) i32
```

##### `Paragraph`

Returns the text the line belongs to.

```foundation
fn Paragraph(self) Paragraph
```

##### `Path`

Adds the outline of the line to the path of a canvas, its baseline at the current point.

```foundation
fn Path(self, canvas sit.Canvas) void
```

##### `RunPath`

Adds the outline of one of its runs, the line where Path would place it.

```foundation
fn RunPath(self, canvas sit.Canvas, run i32) void
```

##### `Runs`

Returns the runs of the line from left to right.

```foundation
fn Runs(self) cells.List<Run>
```

##### `Same`

Reports whether both are the same line of the same text.

```foundation
fn Same(self, other ParagraphLine) bool
```

##### `Show`

Draws the line with its baseline at the current point of a canvas.

```foundation
fn Show(self, canvas sit.Canvas) void
```

##### `StartIndex`

Returns the first byte of the line.

```foundation
fn StartIndex(self) i32
```

##### `XToIndex`

Returns the byte under a position.

```foundation
fn XToIndex(self, x i32) sit.TypesetHit
```

### `Run`

The glyphs of one font on a line and what a document writer needs to embed them.

```foundation
struct Run
```

#### Fields

##### `Offset`

The first byte of the text the run covers.

```foundation
Offset i32
```

##### `Length`

```foundation
Length i32
```

##### `Level`

```foundation
Level i32
```

##### `FontFile`

```foundation
FontFile String
```

##### `FontIndex`

```foundation
FontIndex i32
```

##### `Embolden`

```foundation
Embolden bool
```

##### `Size`

```foundation
Size f64
```

##### `X`

```foundation
X f64
```

##### `Width`

```foundation
Width f64
```

##### `HasForeground`

The colour chosen by the text, when HasForeground.

```foundation
HasForeground bool
```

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

##### `HasAlpha`

```foundation
HasAlpha bool
```

##### `Alpha`

```foundation
Alpha f64
```

##### `Underline`

0 none, 1 single, 2 double.

```foundation
Underline i32
```

##### `Strikethrough`

```foundation
Strikethrough bool
```

##### `UnderlinePosition`

```foundation
UnderlinePosition f64
```

##### `UnderlineThickness`

```foundation
UnderlineThickness f64
```

##### `StrikethroughPosition`

```foundation
StrikethroughPosition f64
```

##### `StrikethroughThickness`

```foundation
StrikethroughThickness f64
```

##### `Glyphs`

```foundation
Glyphs cells.List<sit.TypesetGlyph>
```

#### Methods

##### `Clone`

Returns the same run.

```foundation
fn Clone(self) Run
```

##### `Same`

Reports whether both are the same run.

```foundation
fn Same(self, other Run) bool
```

### `Tab`

One tab stop of a paragraph, in text units.

```foundation
struct Tab
```

#### Fields

##### `Alignment`

```foundation
Alignment sit.TabStopAlignment
```

##### `Position`

```foundation
Position i32
```

##### `Decimal`

```foundation
Decimal u32
```

### `Tabs`

Tab stops that several owners share.

```foundation
struct Tabs
```

#### Methods

##### `Add`

Adds a stop after the others; decimal is the character a decimal stop aligns.

```foundation
fn Add(self, alignment sit.TabStopAlignment, position i32, decimal u32) void
```

##### `Clone`

Returns another owner of the same stops.

```foundation
fn Clone(self) Tabs
```

##### `IsNull`

Reports whether there are no stops at all.

```foundation
fn IsNull(self) bool
```

## Functions

### `AttributesIn`

Returns copies of the attributes of a list, in order.

```foundation
fn AttributesIn(attributes drawing.TextAttributes) cells.List<drawing.Attribute>
```

### `Families`

Returns the names of the font families, each one once.

```foundation
fn Families() cells.List<String>
```

### `FamilyFiles`

Returns the paths of the font files of a family, sorted, each one once.

```foundation
fn FamilyFiles(family String) cells.List<String>
```

### `NewParagraph`

Makes an empty text; rtl fixes the direction from right to left.

```foundation
fn NewParagraph(rtl bool) Paragraph
```

### `NewTabs`

Makes an empty set of tab stops.

```foundation
fn NewTabs() Tabs
```

### `NoParagraph`

Returns the absence of a text.

```foundation
fn NoParagraph() Paragraph
```

### `NoParagraphLine`

Returns the absence of a line.

```foundation
fn NoParagraphLine() ParagraphLine
```

### `ShapeAttribute`

Leaves room for a drawing in place of the characters; both rectangles lie from the baseline.

```foundation
fn ShapeAttribute(ink sit.RectangleInt, logical sit.RectangleInt) drawing.Attribute
```

### `TransformAttribute`

Writes letters as "uppercase", "lowercase" or "capitalize".

```foundation
fn TransformAttribute(kind String) drawing.Attribute
```
