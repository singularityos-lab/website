---
title: sinty.poppler
description: Public Foundation API of sinty.poppler, generated from the .fn sources.
sidebar:
  order: 38
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/poppler).

## Types

### `Action`

An action. Dest is there for GotoDest; Target is the address of Uri or the name of Named.

```foundation
struct Action
```

Implements: `cells.Handle<Action>`.

#### Fields

##### `Type`

```foundation
Type ActionType
```

##### `Title`

```foundation
Title String
```

##### `Target`

```foundation
Target String
```

##### `Dest`

```foundation
Dest Dest
```

#### Methods

##### `Clone`

Returns another copy.

```foundation
fn Clone(self) Action
```

##### `IsNull`

Reports whether there is no action.

```foundation
fn IsNull(self) bool
```

##### `Same`

Reports whether both do the same.

```foundation
fn Same(self, other Action) bool
```

### `Annot`

An annotation of a page. Copies share it.

```foundation
struct Annot
```

Implements: `cells.Handle<Annot>`.

#### Methods

##### `BorderWidth`

Returns the width of the border when it has one.

```foundation
fn BorderWidth(self) Option<f64>
```

##### `Clone`

Returns another reference to the same annotation.

```foundation
fn Clone(self) Annot
```

##### `Color`

Returns the color.

```foundation
fn Color(self) Option<Color>
```

##### `Contents`

Returns the text of the annotation.

```foundation
fn Contents(self) Option<String>
```

##### `Flags`

Returns the flags.

```foundation
fn Flags(self) i32
```

##### `GetRectangle`

Returns the place, counted from the bottom.

```foundation
fn GetRectangle(self) Rectangle
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `InkList`

Returns the strokes of an ink annotation.

```foundation
fn InkList(self) cells.List<cells.List<Point>>
```

##### `IsMarkup`

Reports whether the annotation has a label and an opacity.

```foundation
fn IsMarkup(self) bool
```

##### `IsNull`

Reports whether there is none.

```foundation
fn IsNull(self) bool
```

##### `IsTextMarkup`

Reports whether it marks text: highlight, underline, squiggly or strike out.

```foundation
fn IsTextMarkup(self) bool
```

##### `Label`

Returns the author.

```foundation
fn Label(self) Option<String>
```

##### `Modified`

Returns when the annotation changed, as written in the file.

```foundation
fn Modified(self) Option<String>
```

##### `Name`

Returns the name of the annotation in the file.

```foundation
fn Name(self) Option<String>
```

##### `Opacity`

Returns the opacity, 1 for annotations without one.

```foundation
fn Opacity(self) f64
```

##### `Quadrilaterals`

Returns the corners of the marked text of a highlight, underline, squiggly or strike out.

```foundation
fn Quadrilaterals(self) cells.List<Quadrilateral>
```

##### `Same`

Reports whether both are the same object.

```foundation
fn Same(self, other Annot) bool
```

##### `SetBorderWidth`

Changes the width of the border.

```foundation
fn SetBorderWidth(self, width f64) void
```

##### `SetColor`

Changes the color.

```foundation
fn SetColor(self, color Color) void
```

##### `SetContents`

Changes the text of the annotation.

```foundation
fn SetContents(self, value String) void
```

##### `SetCustomImage`

Gives a stamp a picture: rows of BGRA pixels with multiplied alpha, stride bytes each.

```foundation
fn SetCustomImage(self, pixels bytes.Bytes, width i32, height i32, stride i32) Result<bool, values.Fault>
```

##### `SetDrawBelow`

Draws an ink annotation behind the page; does nothing when Available("poppler_annot_ink_set_draw_below") is false.

```foundation
fn SetDrawBelow(self, below bool) void
```

##### `SetFlags`

Changes the flags.

```foundation
fn SetFlags(self, flags i32) void
```

##### `SetFont`

Changes the font of a free text; does nothing when Available("poppler_annot_free_text_set_font_desc") is false.

```foundation
fn SetFont(self, family String, size f64) void
```

##### `SetFontColor`

Changes the color of the letters of a free text.

```foundation
fn SetFontColor(self, color Color) void
```

##### `SetIcon`

Changes the icon of a note.

```foundation
fn SetIcon(self, icon String) void
```

##### `SetInkList`

Changes the strokes of an ink annotation, which must be on its page already.

```foundation
fn SetInkList(self, strokes cells.List<cells.List<Point>>) void
```

##### `SetLabel`

Changes the author.

```foundation
fn SetLabel(self, value String) void
```

##### `SetOpacity`

Changes the opacity.

```foundation
fn SetOpacity(self, opacity f64) void
```

##### `SetRectangle`

Moves the annotation.

```foundation
fn SetRectangle(self, area Rectangle) void
```

##### `Type`

Returns the kind of the annotation.

```foundation
fn Type(self) AnnotType
```

### `AnnotMapping`

Where an annotation is.

```foundation
struct AnnotMapping
```

Implements: `cells.Handle<AnnotMapping>`.

#### Fields

##### `Area`

```foundation
Area Rectangle
```

##### `Annot`

```foundation
Annot Annot
```

#### Methods

##### `Clone`

Returns another copy.

```foundation
fn Clone(self) AnnotMapping
```

##### `IsNull`

Reports whether there is no annotation.

```foundation
fn IsNull(self) bool
```

##### `Same`

Reports whether both say the same.

```foundation
fn Same(self, other AnnotMapping) bool
```

### `Color`

A color with 16 bits for each part.

```foundation
struct Color
```

#### Fields

##### `Red`

```foundation
Red i32
```

##### `Green`

```foundation
Green i32
```

##### `Blue`

```foundation
Blue i32
```

### `Dest`

A place in a document; PageNum counts from 1 and Named asks FindDest.

```foundation
struct Dest
```

Implements: `cells.Handle<Dest>`.

#### Fields

##### `Type`

```foundation
Type DestType
```

##### `PageNum`

```foundation
PageNum i32
```

##### `Left`

```foundation
Left f64
```

##### `Top`

```foundation
Top f64
```

##### `Zoom`

```foundation
Zoom f64
```

##### `ChangeLeft`

```foundation
ChangeLeft bool
```

##### `ChangeTop`

```foundation
ChangeTop bool
```

##### `ChangeZoom`

```foundation
ChangeZoom bool
```

##### `NamedDest`

```foundation
NamedDest String
```

#### Methods

##### `Clone`

Returns another copy.

```foundation
fn Clone(self) Dest
```

##### `IsNull`

Reports whether there is no place.

```foundation
fn IsNull(self) bool
```

##### `Same`

Reports whether both name the same place.

```foundation
fn Same(self, other Dest) bool
```

### `Document`

A PDF document. Copies share it. One thread at a time may use a document and its pages.

```foundation
struct Document
```

Implements: `cells.Handle<Document>`.

#### Methods

##### `Author`

Returns the author, or empty.

```foundation
fn Author(self) String
```

##### `Clone`

Returns another reference to the same document.

```foundation
fn Clone(self) Document
```

##### `Creator`

Returns the program that made the original, or empty.

```foundation
fn Creator(self) String
```

##### `FindDest`

Finds a named destination.

```foundation
fn FindDest(self, name String) Dest
```

##### `GetPage`

Returns a page, counted from 0; the missing page when there is none.

```foundation
fn GetPage(self, index i32) Page
```

##### `GetPageByLabel`

Returns the page with a label, or the missing page.

```foundation
fn GetPageByLabel(self, label String) Page
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IsLinearized`

Reports whether the file is made to be read while it arrives.

```foundation
fn IsLinearized(self) bool
```

##### `IsNull`

Reports whether there is none.

```foundation
fn IsNull(self) bool
```

##### `IsTagged`

Reports whether the file has a structure tree with at least one element.

```foundation
fn IsTagged(self) bool
```

##### `Keywords`

Returns the keywords, or empty.

```foundation
fn Keywords(self) String
```

##### `Layers`

Returns the lines of the layers from top to bottom.

```foundation
fn Layers(self) cells.List<LayerEntry>
```

##### `Metadata`

Returns the XMP metadata, or empty.

```foundation
fn Metadata(self) String
```

##### `NPages`

Counts the pages.

```foundation
fn NPages(self) i32
```

##### `Outline`

Returns the lines of the outline from top to bottom.

```foundation
fn Outline(self) cells.List<OutlineEntry>
```

##### `Producer`

Returns the program that made the PDF, or empty.

```foundation
fn Producer(self) String
```

##### `Same`

Reports whether both are the same object.

```foundation
fn Same(self, other Document) bool
```

##### `Save`

Saves the document with its changes at an address.

```foundation
fn Save(self, uri String) Result<bool, values.Fault>
```

##### `SaveACopy`

Saves the document as it was opened at an address.

```foundation
fn SaveACopy(self, uri String) Result<bool, values.Fault>
```

##### `Subject`

Returns the subject, or empty.

```foundation
fn Subject(self) String
```

##### `Title`

Returns the title, or empty.

```foundation
fn Title(self) String
```

##### `VersionString`

Returns the version of the format, such as PDF-1.7.

```foundation
fn VersionString(self) String
```

### `FieldMapping`

Where a form field is.

```foundation
struct FieldMapping
```

Implements: `cells.Handle<FieldMapping>`.

#### Fields

##### `Area`

```foundation
Area Rectangle
```

##### `Field`

```foundation
Field FormField
```

#### Methods

##### `Clone`

Returns another copy.

```foundation
fn Clone(self) FieldMapping
```

##### `Same`

Reports whether both say the same.

```foundation
fn Same(self, other FieldMapping) bool
```

### `FormField`

A field of a form. Copies share it.

```foundation
struct FormField
```

Implements: `cells.Handle<FormField>`.

#### Methods

##### `ButtonState`

Reports whether a button is on.

```foundation
fn ButtonState(self) bool
```

##### `Clone`

Returns another reference to the same field.

```foundation
fn Clone(self) FormField
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IsNull`

Reports whether there is none.

```foundation
fn IsNull(self) bool
```

##### `IsReadOnly`

Reports whether the field cannot be changed.

```foundation
fn IsReadOnly(self) bool
```

##### `Name`

Returns the full name of the field, or empty.

```foundation
fn Name(self) String
```

##### `Number`

Returns the number of the field in the document.

```foundation
fn Number(self) i32
```

##### `Same`

Reports whether both are the same object.

```foundation
fn Same(self, other FormField) bool
```

##### `TextValue`

Returns the text of a text field, or empty.

```foundation
fn TextValue(self) String
```

##### `Type`

Returns the kind of the field.

```foundation
fn Type(self) FieldType
```

### `ImageMapping`

Where an image is and its number on the page.

```foundation
struct ImageMapping
```

#### Fields

##### `Area`

```foundation
Area Rectangle
```

##### `ImageId`

```foundation
ImageId i32
```

### `Layer`

A layer of a document. Copies share it.

```foundation
struct Layer
```

Implements: `cells.Handle<Layer>`.

#### Methods

##### `Clone`

Returns another reference to the same layer.

```foundation
fn Clone(self) Layer
```

##### `Hide`

Hides the layer.

```foundation
fn Hide(self) void
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IsNull`

Reports whether there is none.

```foundation
fn IsNull(self) bool
```

##### `IsVisible`

Reports whether the layer is shown.

```foundation
fn IsVisible(self) bool
```

##### `Same`

Reports whether both are the same object.

```foundation
fn Same(self, other Layer) bool
```

##### `Show`

Shows the layer.

```foundation
fn Show(self) void
```

### `LayerEntry`

A line of the layers; the ones without a layer only hold a title.

```foundation
struct LayerEntry
```

Implements: `cells.Handle<LayerEntry>`.

#### Fields

##### `Depth`

```foundation
Depth i32
```

##### `Title`

```foundation
Title String
```

##### `Layer`

```foundation
Layer Layer
```

#### Methods

##### `Clone`

Returns another copy.

```foundation
fn Clone(self) LayerEntry
```

##### `Same`

Reports whether both say the same.

```foundation
fn Same(self, other LayerEntry) bool
```

### `LinkMapping`

Where a link is and what it does.

```foundation
struct LinkMapping
```

Implements: `cells.Handle<LinkMapping>`.

#### Fields

##### `Area`

```foundation
Area Rectangle
```

##### `Action`

```foundation
Action Action
```

#### Methods

##### `Clone`

Returns another copy.

```foundation
fn Clone(self) LinkMapping
```

##### `IsNull`

Reports whether there is no link.

```foundation
fn IsNull(self) bool
```

##### `Same`

Reports whether both say the same.

```foundation
fn Same(self, other LinkMapping) bool
```

### `Matrix`

How page coordinates become pixels: x = XX * x + XY * y + X0 and y = YX * x + YY * y + Y0.

```foundation
struct Matrix
```

#### Fields

##### `XX`

```foundation
XX f64
```

##### `YX`

```foundation
YX f64
```

##### `XY`

```foundation
XY f64
```

##### `YY`

```foundation
YY f64
```

##### `X0`

```foundation
X0 f64
```

##### `Y0`

```foundation
Y0 f64
```

### `OutlineEntry`

A line of the outline; Depth is 0 at the top.

```foundation
struct OutlineEntry
```

Implements: `cells.Handle<OutlineEntry>`.

#### Fields

##### `Depth`

```foundation
Depth i32
```

##### `Open`

```foundation
Open bool
```

##### `Action`

```foundation
Action Action
```

#### Methods

##### `Clone`

Returns another copy.

```foundation
fn Clone(self) OutlineEntry
```

##### `Same`

Reports whether both say the same.

```foundation
fn Same(self, other OutlineEntry) bool
```

### `Page`

A page of a document. Copies share it.

```foundation
struct Page
```

Implements: `cells.Handle<Page>`.

#### Methods

##### `AddAnnot`

Adds an annotation to the page.

```foundation
fn AddAnnot(self, annot Annot) void
```

##### `Clone`

Returns another reference to the same page.

```foundation
fn Clone(self) Page
```

##### `FindText`

Finds a text and returns its places, counted from the bottom.

```foundation
fn FindText(self, query String) cells.List<Rectangle>
```

##### `FindTextWithOptions`

Finds a text in the way the flags say.

```foundation
fn FindTextWithOptions(self, query String, flags i32) cells.List<Rectangle>
```

##### `GetAnnotMapping`

Returns the annotations, counted from the bottom.

```foundation
fn GetAnnotMapping(self) cells.List<AnnotMapping>
```

##### `GetFormFieldMapping`

Returns the form fields, counted from the bottom.

```foundation
fn GetFormFieldMapping(self) cells.List<FieldMapping>
```

##### `GetImage`

Returns an image of the page as a PNG file.

```foundation
fn GetImage(self, image i32) Option<PageImage>
```

##### `GetImageMapping`

Returns the places of the images, counted from the top.

```foundation
fn GetImageMapping(self) cells.List<ImageMapping>
```

##### `GetLinkMapping`

Returns the links, counted from the bottom.

```foundation
fn GetLinkMapping(self) cells.List<LinkMapping>
```

##### `GetSelectedRegion`

Returns the rectangles that cover the selected text, in pixels of a scale, counted from the top.

```foundation
fn GetSelectedRegion(self, scale f64, style SelectionStyle, area Rectangle) cells.List<Rectangle>
```

##### `GetSelectedText`

Returns the text inside a rectangle, counted from the top.

```foundation
fn GetSelectedText(self, style SelectionStyle, area Rectangle) String
```

##### `GetSize`

Returns the width and the height in points, with the rotation of the page applied.

```foundation
fn GetSize(self) Size
```

##### `GetTextAttributes`

Returns the look of the text, run by run.

```foundation
fn GetTextAttributes(self) cells.List<TextAttributes>
```

##### `GetTextLayout`

Returns the place of every character of the text, counted from the top; known tells whether the page has any.

```foundation
fn GetTextLayout(self, &known bool) cells.List<Rectangle>
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `Index`

Returns the place of the page, counted from 0.

```foundation
fn Index(self) i32
```

##### `IsNull`

Reports whether there is none.

```foundation
fn IsNull(self) bool
```

##### `Label`

Returns the label of the page, or empty.

```foundation
fn Label(self) String
```

##### `RemoveAnnot`

Takes an annotation off the page.

```foundation
fn RemoveAnnot(self, annot Annot) void
```

##### `Render`

Draws the page and returns rows of BGRA pixels with multiplied alpha, width * 4 bytes each. The paper is a
packed ARGB color, 0 for none. The result is empty when the size cannot be drawn.

```foundation
fn Render(self, width i32, height i32, matrix Matrix, paper u32) own bytes.Bytes
```

##### `RenderForPrinting`

Draws the page as it is printed.

```foundation
fn RenderForPrinting(self, width i32, height i32, matrix Matrix, paper u32) own bytes.Bytes
```

##### `RenderForPrintingTo`

Draws the page as it is printed. Surfaces that keep shapes receive it at 300 dots per inch.

```foundation
fn RenderForPrintingTo(self, canvas sit.Canvas) void
```

##### `RenderTo`

Draws the page on a canvas, one point of the page for one unit.

```foundation
fn RenderTo(self, canvas sit.Canvas) void
```

##### `Same`

Reports whether both are the same object.

```foundation
fn Same(self, other Page) bool
```

##### `Text`

Returns the text of the page.

```foundation
fn Text(self) String
```

##### `ToSvg`

Returns the page, as it is printed, as an SVG document that keeps paths and glyphs as paths.

```foundation
fn ToSvg(self) String
```

### `PageImage`

An image of a page.

```foundation
struct PageImage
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

##### `Png`

```foundation
Png own bytes.Bytes
```

### `Point`

A place on a page.

```foundation
struct Point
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

### `Quadrilateral`

The four corners of marked text, in the order top left, top right, bottom left, bottom right.

```foundation
struct Quadrilateral
```

#### Fields

##### `P1`

```foundation
P1 Point
```

##### `P2`

```foundation
P2 Point
```

##### `P3`

```foundation
P3 Point
```

##### `P4`

```foundation
P4 Point
```

### `Rectangle`

A rectangle on a page, in points. Rendering counts from the top; mappings and annotations count from the bottom, as in the file.

```foundation
struct Rectangle
```

#### Fields

##### `X1`

```foundation
X1 f64
```

##### `Y1`

```foundation
Y1 f64
```

##### `X2`

```foundation
X2 f64
```

##### `Y2`

```foundation
Y2 f64
```

#### Methods

##### `IsNull`

Tells whether this is the empty rectangle of NoRectangle.

```foundation
fn IsNull(self) bool
```

### `Renderer`

A document that work on other threads may draw. One thread at a time may use it.

```foundation
struct Renderer
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Renderer
```

##### `Document`

The document, for use on the running thread.

```foundation
fn Document(self) Document
```

### `Size`

The size of a page in points.

```foundation
struct Size
```

#### Fields

##### `Width`

```foundation
Width f64
```

##### `Height`

```foundation
Height f64
```

### `TextAttributes`

The look of a run of text; EndIndex is the last character of the run.

```foundation
struct TextAttributes
```

Implements: `cells.Handle<TextAttributes>`.

#### Fields

##### `FontName`

```foundation
FontName String
```

##### `FontSize`

```foundation
FontSize f64
```

##### `IsUnderlined`

```foundation
IsUnderlined bool
```

##### `Color`

```foundation
Color Color
```

##### `StartIndex`

```foundation
StartIndex i32
```

##### `EndIndex`

```foundation
EndIndex i32
```

#### Methods

##### `Clone`

Returns another copy.

```foundation
fn Clone(self) TextAttributes
```

##### `IsNull`

Reports whether there is no run.

```foundation
fn IsNull(self) bool
```

##### `Same`

Reports whether both are the same run.

```foundation
fn Same(self, other TextAttributes) bool
```

## Enums

### `ActionType`

What a link or a line of the outline does.

```foundation
enum ActionType
```

#### Variants

##### `Unknown`

```foundation
Unknown
```

##### `None`

```foundation
None
```

##### `GotoDest`

```foundation
GotoDest
```

##### `GotoRemote`

```foundation
GotoRemote
```

##### `Launch`

```foundation
Launch
```

##### `Uri`

```foundation
Uri
```

##### `Named`

```foundation
Named
```

##### `Movie`

```foundation
Movie
```

##### `Rendition`

```foundation
Rendition
```

##### `OcgState`

```foundation
OcgState
```

##### `JavaScript`

```foundation
JavaScript
```

##### `ResetForm`

```foundation
ResetForm
```

### `AnnotType`

The kinds of annotations.

```foundation
enum AnnotType
```

#### Variants

##### `Unknown`

```foundation
Unknown
```

##### `Text`

```foundation
Text
```

##### `Link`

```foundation
Link
```

##### `FreeText`

```foundation
FreeText
```

##### `Line`

```foundation
Line
```

##### `Square`

```foundation
Square
```

##### `Circle`

```foundation
Circle
```

##### `Polygon`

```foundation
Polygon
```

##### `PolyLine`

```foundation
PolyLine
```

##### `Highlight`

```foundation
Highlight
```

##### `Underline`

```foundation
Underline
```

##### `Squiggly`

```foundation
Squiggly
```

##### `StrikeOut`

```foundation
StrikeOut
```

##### `Stamp`

```foundation
Stamp
```

##### `Caret`

```foundation
Caret
```

##### `Ink`

```foundation
Ink
```

##### `Popup`

```foundation
Popup
```

##### `FileAttachment`

```foundation
FileAttachment
```

##### `Sound`

```foundation
Sound
```

##### `Movie`

```foundation
Movie
```

##### `Widget`

```foundation
Widget
```

##### `Screen`

```foundation
Screen
```

##### `PrinterMark`

```foundation
PrinterMark
```

##### `TrapNet`

```foundation
TrapNet
```

##### `Watermark`

```foundation
Watermark
```

##### `ThreeD`

```foundation
ThreeD
```

### `DestType`

How a destination places the page.

```foundation
enum DestType
```

#### Variants

##### `Unknown`

```foundation
Unknown
```

##### `XYZ`

```foundation
XYZ
```

##### `Fit`

```foundation
Fit
```

##### `FitH`

```foundation
FitH
```

##### `FitV`

```foundation
FitV
```

##### `FitR`

```foundation
FitR
```

##### `FitB`

```foundation
FitB
```

##### `FitBH`

```foundation
FitBH
```

##### `FitBV`

```foundation
FitBV
```

##### `Named`

```foundation
Named
```

### `FieldType`

The kinds of form fields.

```foundation
enum FieldType
```

#### Variants

##### `Unknown`

```foundation
Unknown
```

##### `Button`

```foundation
Button
```

##### `Text`

```foundation
Text
```

##### `Choice`

```foundation
Choice
```

##### `Signature`

```foundation
Signature
```

### `SelectionStyle`

How text is selected.

```foundation
enum SelectionStyle
```

#### Variants

##### `Glyph`

```foundation
Glyph
```

##### `Word`

```foundation
Word
```

##### `Line`

```foundation
Line
```

## Functions

### `AnnotTypeNumber`

Returns the number of an annotation kind, the one other readers exchange.

```foundation
fn AnnotTypeNumber(kind AnnotType) i32
```

### `AnnotTypeOf`

Returns the annotation kind of a number, or Unknown.

```foundation
fn AnnotTypeOf(value i32) AnnotType
```

### `Available`

Reports whether the installed library has a function.

```foundation
fn Available(name String) bool
```

### `FindBackwards`

Searches from the end.

```foundation
fn FindBackwards() i32
```

### `FindCaseSensitive`

Tells capital letters from small ones.

```foundation
fn FindCaseSensitive() i32
```

### `FindDefault`

How text is searched; the numbers add up.

```foundation
fn FindDefault() i32
```

### `FindIgnoreDiacritics`

Takes letters with and without accents as the same.

```foundation
fn FindIgnoreDiacritics() i32
```

### `FindMultiline`

Finds text that goes on in the next line.

```foundation
fn FindMultiline() i32
```

### `FindWholeWords`

Finds whole words only.

```foundation
fn FindWholeWords() i32
```

### `FlagHidden`

The annotation is not shown or printed.

```foundation
fn FlagHidden() i32
```

### `FlagInvisible`

The flags of an annotation; the numbers add up.

```foundation
fn FlagInvisible() i32
```

### `FlagLocked`

The annotation cannot be moved or removed.

```foundation
fn FlagLocked() i32
```

### `FlagNoRotate`

The annotation does not turn with the page.

```foundation
fn FlagNoRotate() i32
```

### `FlagNoView`

The annotation is not shown.

```foundation
fn FlagNoView() i32
```

### `FlagNoZoom`

The annotation keeps its size.

```foundation
fn FlagNoZoom() i32
```

### `FlagPrint`

The annotation is printed.

```foundation
fn FlagPrint() i32
```

### `FlagReadOnly`

The annotation cannot be changed.

```foundation
fn FlagReadOnly() i32
```

### `ImageMappings`

Makes a list of places of images.

```foundation
fn ImageMappings() cells.List<ImageMapping>
```

### `NewFreeTextAnnot`

Makes a text written on the page.

```foundation
fn NewFreeTextAnnot(document Document, area Rectangle) Annot
```

### `NewHighlightAnnot`

Makes a highlight.

```foundation
fn NewHighlightAnnot(document Document, area Rectangle, quads cells.List<Quadrilateral>) Annot
```

### `NewInkAnnot`

Makes an ink annotation when the library can; ask Available("poppler_annot_ink_new") first.

```foundation
fn NewInkAnnot(document Document, area Rectangle) Annot
```

### `NewRenderer`

Hands a document over to work on other threads. Nothing else may use the document from then on.

```foundation
fn NewRenderer(document Document) Renderer
```

### `NewSquareAnnot`

Makes a rectangle.

```foundation
fn NewSquareAnnot(document Document, area Rectangle) Annot
```

### `NewSquigglyAnnot`

Makes a wavy underline.

```foundation
fn NewSquigglyAnnot(document Document, area Rectangle, quads cells.List<Quadrilateral>) Annot
```

### `NewStampAnnot`

Makes a stamp.

```foundation
fn NewStampAnnot(document Document, area Rectangle) Annot
```

### `NewStrikeOutAnnot`

Makes a line through the text.

```foundation
fn NewStrikeOutAnnot(document Document, area Rectangle, quads cells.List<Quadrilateral>) Annot
```

### `NewTextAnnot`

Makes a note.

```foundation
fn NewTextAnnot(document Document, area Rectangle) Annot
```

### `NewUnderlineAnnot`

Makes an underline.

```foundation
fn NewUnderlineAnnot(document Document, area Rectangle, quads cells.List<Quadrilateral>) Annot
```

### `NilAction`

Returns the missing action.

```foundation
fn NilAction() Action
```

### `NilAnnot`

Returns the missing annotation.

```foundation
fn NilAnnot() Annot
```

### `NilAnnotMapping`

Returns the missing annotation place.

```foundation
fn NilAnnotMapping() AnnotMapping
```

### `NilDest`

Returns the missing place.

```foundation
fn NilDest() Dest
```

### `NilDocument`

Returns the missing document.

```foundation
fn NilDocument() Document
```

### `NilFieldMapping`

Returns the missing field mapping.

```foundation
fn NilFieldMapping() FieldMapping
```

### `NilFormField`

Returns the missing field.

```foundation
fn NilFormField() FormField
```

### `NilLayer`

Returns the missing layer.

```foundation
fn NilLayer() Layer
```

### `NilLinkMapping`

Returns the missing link.

```foundation
fn NilLinkMapping() LinkMapping
```

### `NilPage`

Returns the missing page.

```foundation
fn NilPage() Page
```

### `NilTextAttributes`

Returns the missing run.

```foundation
fn NilTextAttributes() TextAttributes
```

### `NoQuadrilateral`

Returns the quadrilateral with every corner at the origin.

```foundation
fn NoQuadrilateral() Quadrilateral
```

### `NoRectangle`

Returns an empty rectangle.

```foundation
fn NoRectangle() Rectangle
```

### `OpenBytes`

Opens a document held in memory; a fault has a code such as Poppler.Error.ENCRYPTED, and MISSING when the library is not installed.

```foundation
fn OpenBytes(data bytes.Bytes, password Option<String>) Result<Document, values.Fault>
```

### `OpenOctets`

Opens a document held in shared octets.

```foundation
fn OpenOctets(data values.Octets, password Option<String>) Result<Document, values.Fault>
```

### `OpenUri`

Opens the document at an address; a missing password asks for none.

```foundation
fn OpenUri(uri String, password Option<String>) Result<Document, values.Fault>
```

### `Points`

Makes a list of points.

```foundation
fn Points() cells.List<Point>
```

### `Quadrilaterals`

Makes a list of quadrilaterals.

```foundation
fn Quadrilaterals() cells.List<Quadrilateral>
```

### `Ready`

Reports whether the PDF library is installed.

```foundation
fn Ready() bool
```

### `Rectangles`

Makes a list of rectangles.

```foundation
fn Rectangles() cells.List<Rectangle>
```

### `Scaling`

Returns the matrix that only scales.

```foundation
fn Scaling(x f64, y f64) Matrix
```

### `Version`

Returns the version of the library.

```foundation
fn Version() String
```
