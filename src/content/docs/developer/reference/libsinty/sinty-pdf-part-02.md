---
title: sinty.pdf part 2 of 2
description: Public Foundation API of sinty.pdf, part 2 of 2, generated from the .fn sources.
sidebar:
  order: 33.666666666666664
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/pdf).

Part 2 of 2 of the sinty.pdf reference (92 declarations).

- [Package overview](/developer/reference/libsinty/sinty-pdf/)
- [Previous part](/developer/reference/libsinty/sinty-pdf-part-01/)

## Functions

### `ParseReal`

Reads a real number the lenient way PDF readers do: a lone dot is zero
and anything after a second minus sign is ignored.

```foundation
fn ParseReal(word String) Option<f64>
```

### `ParseScriptDate`

Reads a date typed as three numbers: year first when the first number
is above 31, day first when it is above 12, month first otherwise. Two
digit years below 50 are taken as 20xx.

```foundation
fn ParseScriptDate(raw String) Option<ScriptDate>
```

### `ParseScriptNumber`

Reads a number the way people type it in a form: currency signs and
spaces are ignored, either comma or dot may mark the decimals, and
brackets mean a negative amount.

```foundation
fn ParseScriptNumber(value String) Option<f64>
```

### `PdfaPart`

Returns the PDF/A level the XMP metadata declares, such as 2b, or
nothing.

```foundation
fn PdfaPart(&document Document) String
```

### `PermissionsValue`

Returns the P value for a set of permission bits.

```foundation
fn PermissionsValue(flags i32) i32
```

### `PermitAccessibility`

Returns the permission bit for reading text out for accessibility.

```foundation
fn PermitAccessibility() i32
```

### `PermitAll`

Returns every permission bit together.

```foundation
fn PermitAll() i32
```

### `PermitAnnotate`

Returns the permission bit for adding comments and filling forms.

```foundation
fn PermitAnnotate() i32
```

### `PermitAssemble`

Returns the permission bit for inserting, rotating and removing pages.

```foundation
fn PermitAssemble() i32
```

### `PermitCopy`

Returns the permission bit for copying text and pictures.

```foundation
fn PermitCopy() i32
```

### `PermitFillForms`

Returns the permission bit for filling forms.

```foundation
fn PermitFillForms() i32
```

### `PermitModify`

Returns the permission bit for changing the document.

```foundation
fn PermitModify() i32
```

### `PermitPrint`

The permission bits of the P entry.

```foundation
fn PermitPrint() i32
```

### `PermitPrintHigh`

Returns the permission bit for printing at full quality.

```foundation
fn PermitPrintHigh() i32
```

### `PrepareSignature`

Saves a document incrementally with an empty signature in place, ready
for SignedBytes to be signed and Finish to write the signature. A
document never saved before is saved and read back first.

```foundation
fn PrepareSignature(&document Document, request SignatureRequest) Result<PreparedSignature, PdfError>
```

### `RandomBytes`

Returns random bytes from the system.

```foundation
fn RandomBytes(length i32) num.Octets
```

### `RasterImage`

Adds pixels as an image object and returns a reference to it. With a
positive quality the colours are stored as JPEG, otherwise compressed
losslessly, in grey when every pixel is grey. Transparency becomes a
soft mask.

```foundation
fn RasterImage(&document Document, raster imaging.Raster, quality i32) Result<i32, PdfError>
```

### `Rc4`

Encrypts or decrypts with RC4.

```foundation
fn Rc4(key num.Octets, data num.Octets) num.Octets
```

### `ReadJpegHeader`

Reads the size and colour components of a JPEG file.

```foundation
fn ReadJpegHeader(data num.Octets) Option<JpegHeader>
```

### `ReadOutline`

Reads every bookmark in reading order with its depth.

```foundation
fn ReadOutline(&document Document) col.Vec<OutlineItem>
```

### `ReadTags`

Reads the structure tree of a tagged document in reading order.

```foundation
fn ReadTags(&document Document) col.Vec<TagNode>
```

### `Recalculate`

Runs every calculate script in the form's order and returns how many
values changed.

```foundation
fn Recalculate(&document Document) i32
```

### `RectFrom`

Makes a rectangle from a list of four numbers.

```foundation
fn RectFrom(box num.Numbers) Rect
```

### `RectOf`

Makes a rectangle from two corners in any order.

```foundation
fn RectOf(x1 f64, y1 f64, x2 f64, y2 f64) Rect
```

### `Redact`

Removes for good everything drawn inside the areas of a page: text,
shapes, parts of pictures and annotations, then paints the areas with a
fill colour and an optional label, and reads the page again to check.

```foundation
fn Redact(&document Document, page i32, areas col.Vec<Rect>, fill num.Numbers, label String) RedactionReport
```

### `RegenerateAppearance`

Draws a fresh look for an annotation that arrived without one.

```foundation
fn RegenerateAppearance(&document Document, annotation i32) void
```

### `RemoveAllAttachments`

Removes every attached file, the portfolio view and file annotations.

```foundation
fn RemoveAllAttachments(&document Document) void
```

### `RemoveAnnotation`

Removes an annotation, its popup and the replies to it.

```foundation
fn RemoveAnnotation(&document Document, page i32, reference i32) void
```

### `RemoveAttachment`

Removes one attached file.

```foundation
fn RemoveAttachment(&document Document, info AttachmentInfo) void
```

### `RemoveField`

Removes a field and its widgets.

```foundation
fn RemoveField(&document Document, info FieldInfo) void
```

### `RemoveItems`

Removes text items so the rest of the text keeps its place: each one is
turned into a move by its own width.

```foundation
fn RemoveItems(&interpreter Interpreter, items col.Vec<Item>) void
```

### `RemovePagination`

Removes the headers and footers or watermarks this module added:
subtype is Header, Footer or Watermark. Returns how many were removed.

```foundation
fn RemovePagination(&document Document, subtype String) i32
```

### `RemoveScanBorders`

Paints white the dark bands a scanner leaves along the edges of a
three channel raster, looking at most a quarter of the way in.

```foundation
fn RemoveScanBorders(&raster imaging.Raster) void
```

### `RemoveXfa`

Drops the XFA description so viewers use the AcroForm fields.

```foundation
fn RemoveXfa(&document Document) void
```

### `ReorderPages`

Puts pages in a new order given by their old indices.

```foundation
fn ReorderPages(&document Document, order num.Numbers) void
```

### `ReorderTags`

Puts the top level elements in a new reading order.

```foundation
fn ReorderTags(&document Document, order col.Vec<TagNode>) void
```

### `ReplaceBlock`

Replaces the text of a paragraph, keeping its place, size and colour.
The original font is kept when it can draw the new text and family is
empty; otherwise a matching installed font is embedded. A positive size
overrides the paragraph's own.

```foundation
fn ReplaceBlock(&document Document, page i32, block TextBlock, value String, family String, size f64) EditResult
```

### `ReplaceImage`

Draws another image object in place of an image.

```foundation
fn ReplaceImage(&document Document, page i32, info ImageInfo, image i32) bool
```

### `ResizePages`

Gives pages a new size, scaling the content to fit or centring it.

```foundation
fn ResizePages(&document Document, indices num.Numbers, width f64, height f64, scale bool) void
```

### `ResolveDestination`

Resolves a named or direct destination to its array.

```foundation
fn ResolveDestination(&document Document, destination i32) i32
```

### `RevisionBytes`

Returns the file as it was when a revision ended.

```foundation
fn RevisionBytes(data num.Octets, end i64) num.Octets
```

### `RgbRaster`

Returns a three channel copy of a raster: grey is spread over the
three channels and alpha is dropped.

```foundation
fn RgbRaster(source imaging.Raster) imaging.Raster
```

### `Roman`

Writes a number in lowercase Roman numerals.

```foundation
fn Roman(value i32) String
```

### `RotatePages`

Turns pages by a multiple of 90 degrees.

```foundation
fn RotatePages(&document Document, indices num.Numbers, degrees i32) void
```

### `RotateRaster`

Turns a three channel raster by an angle in degrees around its centre,
filling uncovered corners with white.

```foundation
fn RotateRaster(source imaging.Raster, degrees f64) imaging.Raster
```

### `RunLength`

Decodes RunLengthDecode data.

```foundation
fn RunLength(data num.Octets) num.Octets
```

### `Sanitize`

Removes the chosen kinds of hidden information and counts what went.

```foundation
fn Sanitize(&document Document, what HiddenInfo) SanitizeReport
```

### `Save`

Writes a document; an incremental save keeps the original bytes.

```foundation
fn Save(&document Document, options SaveOptions) Result<num.Octets, PdfError>
```

### `SaveToFile`

Writes a document to a file through a temporary file in the same
folder, so a failed save leaves the old file in place.

```foundation
fn SaveToFile(&document Document, path String, options SaveOptions) Result<void, PdfError>
```

### `ScriptCalculate`

Runs the calculate script of a field against the values of the other
fields, named in values. Returns the new value, or nothing when the
script uses something the interpreter does not handle.

```foundation
fn ScriptCalculate(source String, values col.Map<String>) Option<String>
```

### `ScriptCallArguments`

Returns the arguments of the first call to a function in a script, as
written.

```foundation
fn ScriptCallArguments(source String, name String) col.Vec<String>
```

### `ScriptFormat`

Runs the format script of a field on a raw value. Returns nothing when
the script is not one of the Acrobat format functions or the value does
not fit it.

```foundation
fn ScriptFormat(source String, raw String) Option<String>
```

### `ScriptNumber`

Makes a number value.

```foundation
fn ScriptNumber(value f64) ScriptValue
```

### `ScriptNumberFormat`

Writes a number with a number of decimals and one of the five Acrobat
separator styles: 0 for 1,234.56, 1 for 1234.56, 2 for 1.234,56, 3 for
1234,56 and 4 for 1'234.56.

```foundation
fn ScriptNumberFormat(value f64, decimals i32, style i32) String
```

### `ScriptText`

Makes a text value.

```foundation
fn ScriptText(value String) ScriptValue
```

### `ScriptValidate`

Runs the validate script of a field on a value. Returns why the value
is refused, or nothing when it is accepted or the script cannot run.

```foundation
fn ScriptValidate(source String, value String) Option<String>
```

### `SetFieldProperties`

Changes the name, tooltip, flags, length or choices of a field.

```foundation
fn SetFieldProperties(&document Document, info FieldInfo, $changes FieldChanges) void
```

### `SetFieldScript`

Sets or, with an empty script, removes one of a field's scripts: F
format, C calculate, V validate or K keystroke.

```foundation
fn SetFieldScript(&document Document, info FieldInfo, trigger String, source String) void
```

### `SetFieldValue`

Sets the value of a field and redraws it.

```foundation
fn SetFieldValue(&document Document, &info FieldInfo, value String) void
```

### `SetLinkTarget`

Points a link at a web address, a file, or a page, in that order of
preference.

```foundation
fn SetLinkTarget(&document Document, annotation i32, uri String, targetPage i32, targetTop f64, file String) void
```

### `SetPageBox`

Sets a page box.

```foundation
fn SetPageBox(&document Document, index i32, key String, box Rect) void
```

### `SetReviewState`

Records a review state, such as Accepted, on an annotation.

```foundation
fn SetReviewState(&document Document, page i32, parent i32, state String, author String) i32
```

### `SetTagAlt`

Sets the alternate text of an element; blank text removes it.

```foundation
fn SetTagAlt(&document Document, node TagNode, alt String) void
```

### `SetTagRole`

Changes the structure type of an element; Artifact turns it into a
NonStruct element.

```foundation
fn SetTagRole(&document Document, node TagNode, role String) void
```

### `SignedRange`

Returns the bytes a byte byteRange covers, or nothing when the byteRange is
not four numbers inside the data.

```foundation
fn SignedRange(data num.Octets, byteRange num.Numbers) num.Octets
```

### `SkewAngle`

Finds how many degrees a scanned page is tilted by, between -6 and 6,
from the angle at which dark pixels line up in the fewest rows.

```foundation
fn SkewAngle(source imaging.Raster) f64
```

### `Slice`

Returns part of a byte run as a text; bytes that are not UTF-8 are
replaced.

```foundation
fn Slice(data num.Octets, start i32, stop i32) String
```

### `SoftMask`

Adds a grey raster as a soft mask and returns a reference to it.

```foundation
fn SoftMask(&document Document, mask imaging.Raster) i32
```

### `SplitByOutline`

Splits at the pages that top-level and nested bookmarks lead to.

```foundation
fn SplitByOutline(&source Document) OutlineSplit
```

### `SplitBySize`

Returns the page ranges of parts that stay under a size once saved.

```foundation
fn SplitBySize(&source Document, limit i32) Result<num.Numbers, PdfError>
```

### `SplitEvery`

Returns the page ranges, as start and end pairs, of parts with at most
count pages each.

```foundation
fn SplitEvery(&source Document, count i32) num.Numbers
```

### `StandardFamily`

Returns the fontconfig families that stand in for one of the fourteen
standard PDF fonts, or empty.

```foundation
fn StandardFamily(baseName String) String
```

### `StandardToUnicode`

Returns the character a StandardEncoding code stands for, or 0.

```foundation
fn StandardToUnicode(code i32) i32
```

### `TargetOf`

Returns where a bookmark or link leads, through Dest or its action.

```foundation
fn TargetOf(&document Document, item i32) Target
```

### `TextBlocks`

Reads a page and groups its text into paragraphs.

```foundation
fn TextBlocks(&document Document, page i32) col.Vec<TextBlock>
```

### `TransformPageAnnotations`

Moves the annotations of a page by a matrix, after its content moved.

```foundation
fn TransformPageAnnotations(&document Document, page i32, matrix Matrix) void
```

### `UnicodeToWin`

Returns the WinAnsiEncoding code for a character, or -1.

```foundation
fn UnicodeToWin(character i32) i32
```

### `UniqueResource`

Returns a resource name made of a prefix and the smallest number the
dictionary does not use yet.

```foundation
fn UniqueResource(objects Objects, dictionary i32, prefix String) String
```

### `Unpredict`

Undoes a TIFF or PNG predictor named in decode parameters.

```foundation
fn Unpredict(data num.Octets, objects Objects, parameters i32) num.Octets
```

### `UntaggedContent`

Counts what a page draws that is neither tagged nor marked as an
artifact.

```foundation
fn UntaggedContent(&document Document, page i32) i32
```

### `ValidateField`

Checks a value against a field's rules and scripts. Returns why it is
refused, or nothing when it is accepted.

```foundation
fn ValidateField(info FieldInfo, value String) Option<String>
```

### `VerifyRedaction`

Reads a redacted page again and lists anything still drawn inside the
areas; Verified is true when nothing is.

```foundation
fn VerifyRedaction(&document Document, page i32, areas col.Vec<Rect>, &report RedactionReport) void
```

### `WhitenRaster`

Makes the paper of a three channel raster white by stretching its
brightness so the most common light level becomes full white.

```foundation
fn WhitenRaster(&raster imaging.Raster) void
```

### `WinGlyphName`

Returns the glyph name of a WinAnsiEncoding code, or empty.

```foundation
fn WinGlyphName(code i32) String
```

### `WinToUnicode`

Returns the character a WinAnsiEncoding code stands for, or 0.

```foundation
fn WinToUnicode(code i32) i32
```

### `WordInteger`

Reads a whole number that is not negative and fits 32 bits, or -1.

```foundation
fn WordInteger(word String) i32
```

### `WrapContent`

Puts content before and after what a page draws.

```foundation
fn WrapContent(&document Document, index i32, before String, after String) void
```

### `WrapLines`

Breaks text into lines that fit a width, keeping paragraph breaks.

```foundation
fn WrapLines(&font EmbeddedFont, value String, size f64, width f64) col.Vec<String>
```

### `WriteOutline`

Replaces the bookmarks of a document; an empty list removes them.

```foundation
fn WriteOutline(&document Document, items col.Vec<OutlineItem>) void
```

### `WriteXmp`

Writes fresh XMP metadata from the document information, declaring a
PDF/A level, a PDF/X version and PDF/UA when given.

```foundation
fn WriteXmp(&document Document, pdfaLevel String, pdfxVersion String, pdfua bool) void
```

### `XfaValues`

Reads the field values out of the XFA data of a form, keyed by element
name.

```foundation
fn XfaValues(&document Document) col.Map<String>
```

### `XfdfFields`

Writes the field values as the fields element of an XFDF file, or
nothing when the form has no fields.

```foundation
fn XfdfFields(&document Document) String
```
