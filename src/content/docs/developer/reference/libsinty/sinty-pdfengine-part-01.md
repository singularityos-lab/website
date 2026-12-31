---
title: sinty.pdfengine part 1 of 2
description: Public Foundation API of sinty.pdfengine, part 1 of 2, generated from the .fn sources.
sidebar:
  order: 34.333333333333336
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/pdfengine).

Part 1 of 2 of the sinty.pdfengine reference (250 declarations).

- [Package overview](/developer/reference/libsinty/sinty-pdfengine/)
- [Next part](/developer/reference/libsinty/sinty-pdfengine-part-02/)

## Types

### `AnnotInfo`

An annotation of a page.

```foundation
struct AnnotInfo
```

Implements: `cells.Handle<AnnotInfo>`.

#### Methods

##### `Author`

```foundation
fn Author(self) String
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) AnnotInfo
```

##### `Color`

Returns red, green and blue, or the missing list without a colour.

```foundation
fn Color(self) cells.List<f64>
```

##### `Contents`

```foundation
fn Contents(self) String
```

##### `Dict`

```foundation
fn Dict(self) Obj
```

##### `Flags`

```foundation
fn Flags(self) i32
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `IsReply`

```foundation
fn IsReply(self) bool
```

##### `Modified`

```foundation
fn Modified(self) String
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Page`

```foundation
fn Page(self) i32
```

##### `Rect`

```foundation
fn Rect(self) Rect
```

##### `Reference`

```foundation
fn Reference(self) Obj
```

##### `ReplyTo`

```foundation
fn ReplyTo(self) i32
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other AnnotInfo) bool
```

##### `State`

```foundation
fn State(self) String
```

##### `StateModel`

```foundation
fn StateModel(self) String
```

##### `Subject`

```foundation
fn Subject(self) String
```

##### `Subtype`

```foundation
fn Subtype(self) String
```

### `AttachmentInfo`

A file kept in the document.

```foundation
struct AttachmentInfo
```

Implements: `cells.Handle<AttachmentInfo>`.

#### Methods

##### `Annotation`

```foundation
fn Annotation(self) Obj
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) AttachmentInfo
```

##### `Description`

```foundation
fn Description(self) String
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Page`

```foundation
fn Page(self) i32
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other AttachmentInfo) bool
```

##### `Size`

```foundation
fn Size(self) i32
```

##### `Spec`

```foundation
fn Spec(self) Obj
```

### `Change`

One difference between two documents.

```foundation
struct Change
```

Implements: `cells.Handle<Change>`.

#### Methods

##### `BoxesA`

```foundation
fn BoxesA(self) cells.List<Rect>
```

##### `BoxesB`

```foundation
fn BoxesB(self) cells.List<Rect>
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) Change
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Kind`

```foundation
fn Kind(self) ChangeKind
```

##### `NewText`

```foundation
fn NewText(self) String
```

##### `OldText`

```foundation
fn OldText(self) String
```

##### `PageA`

```foundation
fn PageA(self) i32
```

##### `PageB`

```foundation
fn PageB(self) i32
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other Change) bool
```

### `CompareResult`

The differences between two documents.

```foundation
struct CompareResult
```

Implements: `cells.Handle<CompareResult>`.

#### Methods

##### `Changes`

```foundation
fn Changes(self) cells.List<Change>
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) CompareResult
```

##### `DeletedWords`

```foundation
fn DeletedWords(self) i32
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `Identical`

```foundation
fn Identical(self) bool
```

##### `InsertedWords`

```foundation
fn InsertedWords(self) i32
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `PagesA`

```foundation
fn PagesA(self) i32
```

##### `PagesAdded`

```foundation
fn PagesAdded(self) i32
```

##### `PagesB`

```foundation
fn PagesB(self) i32
```

##### `PagesRemoved`

```foundation
fn PagesRemoved(self) i32
```

##### `Replaced`

```foundation
fn Replaced(self) i32
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other CompareResult) bool
```

### `DetectedField`

A place of a page that looks like a field.

```foundation
struct DetectedField
```

Implements: `cells.Handle<DetectedField>`.

#### Methods

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) DetectedField
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Page`

```foundation
fn Page(self) i32
```

##### `Rect`

```foundation
fn Rect(self) Rect
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other DetectedField) bool
```

##### `Type`

```foundation
fn Type(self) FieldType
```

### `Document`

A PDF document that several owners read and change.

```foundation
struct Document
```

Implements: `cells.Handle<Document>`.

#### Methods

##### `Add`

Adds a numbered object and returns its number.

```foundation
fn Add(self, value Obj) i32
```

##### `AddRef`

Adds a numbered object and returns a reference to it.

```foundation
fn AddRef(self, value Obj) Obj
```

##### `AppendPageContent`

Draws more after the content of a page, or before it.

```foundation
fn AppendPageContent(self, index i32, content values.Octets, prepend bool) void
```

##### `Catalog`

Returns the catalog.

```foundation
fn Catalog(self) Obj
```

##### `Clone`

Returns another owner of the same document.

```foundation
fn Clone(self) Document
```

##### `Data`

Returns the bytes the document was read from.

```foundation
fn Data(self) values.Octets
```

##### `HasChanges`

Tells whether something changed since the document was read.

```foundation
fn HasChanges(self) bool
```

##### `Id`

Returns a number of its own for every document.

```foundation
fn Id(self) u64
```

##### `Info`

Returns the information dictionary, made when it is missing.

```foundation
fn Info(self) Obj
```

##### `InfoIfPresent`

Returns the information dictionary, or the missing value.

```foundation
fn InfoIfPresent(self) Obj
```

##### `IsNull`

Tells whether there is no document.

```foundation
fn IsNull(self) bool
```

##### `Lookup`

Returns the value of an entry with references followed; the null of PDF when it is not there.

```foundation
fn Lookup(self, dict Obj, key String) Obj
```

##### `MakeStream`

Makes a stream.

```foundation
fn MakeStream(self, content values.Octets, compress bool) Obj
```

##### `Page`

Returns the dictionary of a page.

```foundation
fn Page(self, index i32) Obj
```

##### `PageBox`

Returns left, bottom, right and top of a box of a page.

```foundation
fn PageBox(self, index i32, key String) cells.List<f64>
```

##### `PageContent`

Returns the decoded content of a page.

```foundation
fn PageContent(self, index i32) values.Octets
```

##### `PageCount`

Counts the pages.

```foundation
fn PageCount(self) i32
```

##### `PageNumberOf`

Returns the position of the page with an object number.

```foundation
fn PageNumberOf(self, number i32) i32
```

##### `PageResources`

Returns the resources of a page, made for it alone when asked.

```foundation
fn PageResources(self, index i32, create bool) Obj
```

##### `PageRotation`

Returns the rotation of a page in degrees.

```foundation
fn PageRotation(self, index i32) i32
```

##### `Repaired`

Tells whether a broken table of objects was built again.

```foundation
fn Repaired(self) bool
```

##### `Replace`

Puts another value in the place of a numbered object.

```foundation
fn Replace(self, number i32, value Obj) void
```

##### `Resolve`

Follows references until a value.

```foundation
fn Resolve(self, value Obj) Obj
```

##### `Same`

Tells whether both are the same document.

```foundation
fn Same(self, other Document) bool
```

##### `Save`

Returns the document as a file; the missing options are the usual ones.

```foundation
fn Save(self, options SaveOptions) Result<values.Octets, values.Fault>
```

##### `SaveToFile`

Writes the document to a file.

```foundation
fn SaveToFile(self, path String, options SaveOptions) Result<bool, values.Fault>
```

##### `Security`

Returns how the document is encrypted, or the missing record.

```foundation
fn Security(self) SecurityHandler
```

##### `SetPageContent`

Replaces the content of a page.

```foundation
fn SetPageContent(self, index i32, content values.Octets) void
```

##### `SetStreamData`

Replaces the content of a stream.

```foundation
fn SetStreamData(self, stream Obj, content values.Octets, compress bool) void
```

##### `SetVersion`

Sets the version of the format.

```foundation
fn SetVersion(self, value String) void
```

##### `StreamData`

Returns the decoded bytes of a stream.

```foundation
fn StreamData(self, value Obj) values.Octets
```

##### `SubArray`

Returns the array of an entry, made when it is missing.

```foundation
fn SubArray(self, parent Obj, key String) Obj
```

##### `SubDict`

Returns the dictionary of an entry, made when it is missing.

```foundation
fn SubDict(self, parent Obj, key String) Obj
```

##### `Trailer`

Returns the trailer.

```foundation
fn Trailer(self) Obj
```

##### `Version`

Returns the version of the format, such as 1.7.

```foundation
fn Version(self) String
```

### `EditResult`

What an edit of text did.

```foundation
struct EditResult
```

Implements: `cells.Handle<EditResult>`.

#### Methods

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) EditResult
```

##### `FontFamily`

```foundation
fn FontFamily(self) String
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Message`

```foundation
fn Message(self) String
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other EditResult) bool
```

##### `Substituted`

```foundation
fn Substituted(self) bool
```

### `FieldInfo`

A form field.

```foundation
struct FieldInfo
```

Implements: `cells.Handle<FieldInfo>`.

#### Methods

##### `CalculateJs`

```foundation
fn CalculateJs(self) String
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) FieldInfo
```

##### `Comb`

```foundation
fn Comb(self) bool
```

##### `DefaultValue`

```foundation
fn DefaultValue(self) String
```

##### `Dict`

```foundation
fn Dict(self) Obj
```

##### `EditableCombo`

```foundation
fn EditableCombo(self) bool
```

##### `Flags`

```foundation
fn Flags(self) i32
```

##### `FormatJs`

```foundation
fn FormatJs(self) String
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `KeystrokeJs`

```foundation
fn KeystrokeJs(self) String
```

##### `MaxLen`

```foundation
fn MaxLen(self) i32
```

##### `MultiSelect`

```foundation
fn MultiSelect(self) bool
```

##### `Multiline`

```foundation
fn Multiline(self) bool
```

##### `Name`

```foundation
fn Name(self) String
```

##### `OptionLabels`

```foundation
fn OptionLabels(self) cells.List<String>
```

##### `Options`

```foundation
fn Options(self) cells.List<String>
```

##### `Partial`

```foundation
fn Partial(self) String
```

##### `Password`

```foundation
fn Password(self) bool
```

##### `Quadding`

```foundation
fn Quadding(self) i32
```

##### `ReadOnly`

```foundation
fn ReadOnly(self) bool
```

##### `Reference`

```foundation
fn Reference(self) Obj
```

##### `Required`

```foundation
fn Required(self) bool
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other FieldInfo) bool
```

##### `Tooltip`

```foundation
fn Tooltip(self) String
```

##### `Type`

```foundation
fn Type(self) FieldType
```

##### `ValidateJs`

```foundation
fn ValidateJs(self) String
```

##### `Value`

```foundation
fn Value(self) String
```

##### `Widgets`

```foundation
fn Widgets(self) cells.List<FieldWidget>
```

### `FieldWidget`

One place a form field is shown.

```foundation
struct FieldWidget
```

Implements: `cells.Handle<FieldWidget>`.

#### Methods

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) FieldWidget
```

##### `Dict`

```foundation
fn Dict(self) Obj
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `OnState`

```foundation
fn OnState(self) String
```

##### `Page`

```foundation
fn Page(self) i32
```

##### `Rect`

```foundation
fn Rect(self) Rect
```

##### `Reference`

```foundation
fn Reference(self) Obj
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other FieldWidget) bool
```

### `FontInfo`

The font a run of text is written with.

```foundation
struct FontInfo
```

Implements: `cells.Handle<FontInfo>`.

#### Methods

##### `BaseFont`

```foundation
fn BaseFont(self) String
```

##### `Clone`

Returns another owner of the same font.

```foundation
fn Clone(self) FontInfo
```

##### `Embedded`

```foundation
fn Embedded(self) bool
```

##### `FamilyHint`

Returns the family of an installed font close to this one.

```foundation
fn FamilyHint(self) String
```

##### `Id`

Returns a number of its own for every font.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no font.

```foundation
fn IsNull(self) bool
```

##### `ResourceName`

```foundation
fn ResourceName(self) String
```

##### `Same`

Tells whether both are the same font.

```foundation
fn Same(self, other FontInfo) bool
```

### `HeaderFooter`

Headers, footers and Bates numbers.

```foundation
struct HeaderFooter
```

Implements: `cells.Handle<HeaderFooter>`.

#### Methods

##### `BatesDigits`

```foundation
fn BatesDigits(self) i32
```

##### `BatesPrefix`

```foundation
fn BatesPrefix(self) String
```

##### `BatesStart`

```foundation
fn BatesStart(self) i32
```

##### `BatesSuffix`

```foundation
fn BatesSuffix(self) String
```

##### `BottomCenter`

```foundation
fn BottomCenter(self) String
```

##### `BottomLeft`

```foundation
fn BottomLeft(self) String
```

##### `BottomRight`

```foundation
fn BottomRight(self) String
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) HeaderFooter
```

##### `Color`

```foundation
fn Color(self) cells.List<f64>
```

##### `Family`

```foundation
fn Family(self) String
```

##### `FileName`

```foundation
fn FileName(self) String
```

##### `FirstPage`

```foundation
fn FirstPage(self) i32
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `LastPage`

```foundation
fn LastPage(self) i32
```

##### `MarginX`

```foundation
fn MarginX(self) f64
```

##### `MarginY`

```foundation
fn MarginY(self) f64
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other HeaderFooter) bool
```

##### `SetBatesDigits`

```foundation
fn SetBatesDigits(self, value i32) void
```

##### `SetBatesPrefix`

```foundation
fn SetBatesPrefix(self, value String) void
```

##### `SetBatesStart`

```foundation
fn SetBatesStart(self, value i32) void
```

##### `SetBatesSuffix`

```foundation
fn SetBatesSuffix(self, value String) void
```

##### `SetBottomCenter`

```foundation
fn SetBottomCenter(self, value String) void
```

##### `SetBottomLeft`

```foundation
fn SetBottomLeft(self, value String) void
```

##### `SetBottomRight`

```foundation
fn SetBottomRight(self, value String) void
```

##### `SetColor`

```foundation
fn SetColor(self, value cells.List<f64>) void
```

##### `SetFamily`

```foundation
fn SetFamily(self, value String) void
```

##### `SetFileName`

```foundation
fn SetFileName(self, value String) void
```

##### `SetFirstPage`

```foundation
fn SetFirstPage(self, value i32) void
```

##### `SetLastPage`

```foundation
fn SetLastPage(self, value i32) void
```

##### `SetMarginX`

```foundation
fn SetMarginX(self, value f64) void
```

##### `SetMarginY`

```foundation
fn SetMarginY(self, value f64) void
```

##### `SetSize`

```foundation
fn SetSize(self, value f64) void
```

##### `SetStartNumber`

```foundation
fn SetStartNumber(self, value i32) void
```

##### `SetTopCenter`

```foundation
fn SetTopCenter(self, value String) void
```

##### `SetTopLeft`

```foundation
fn SetTopLeft(self, value String) void
```

##### `SetTopRight`

```foundation
fn SetTopRight(self, value String) void
```

##### `Size`

```foundation
fn Size(self) f64
```

##### `StartNumber`

```foundation
fn StartNumber(self) i32
```

##### `TopCenter`

```foundation
fn TopCenter(self) String
```

##### `TopLeft`

```foundation
fn TopLeft(self) String
```

##### `TopRight`

```foundation
fn TopRight(self) String
```

### `ImageInfo`

An image of a page.

```foundation
struct ImageInfo
```

Implements: `cells.Handle<ImageInfo>`.

#### Methods

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) ImageInfo
```

##### `DpiX`

```foundation
fn DpiX(self) f64
```

##### `DpiY`

```foundation
fn DpiY(self) f64
```

##### `Filter`

```foundation
fn Filter(self) String
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Item`

```foundation
fn Item(self) Item
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Page`

```foundation
fn Page(self) i32
```

##### `PixelHeight`

```foundation
fn PixelHeight(self) i32
```

##### `PixelWidth`

```foundation
fn PixelWidth(self) i32
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other ImageInfo) bool
```

##### `Xobject`

```foundation
fn Xobject(self) Obj
```

### `Interpreter`

Reads what a page draws.

```foundation
struct Interpreter
```

Implements: `cells.Handle<Interpreter>`.

#### Methods

##### `Clone`

Returns another owner of the same reader.

```foundation
fn Clone(self) Interpreter
```

##### `Items`

Lists what the page draws.

```foundation
fn Items(self) cells.List<Item>
```

##### `PageText`

Returns the text of the page.

```foundation
fn PageText(self) String
```

##### `RunPage`

Reads a page.

```foundation
fn RunPage(self, doc Document, page i32) void
```

##### `Same`

Tells whether both are the same reader.

```foundation
fn Same(self, other Interpreter) bool
```

### `Issue`

A rule of a standard the document breaks.

```foundation
struct Issue
```

Implements: `cells.Handle<Issue>`.

#### Methods

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) Issue
```

##### `Fixable`

```foundation
fn Fixable(self) bool
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Message`

```foundation
fn Message(self) String
```

##### `Page`

```foundation
fn Page(self) i32
```

##### `Rule`

```foundation
fn Rule(self) String
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other Issue) bool
```

##### `Severity`

```foundation
fn Severity(self) Severity
```

### `Item`

Something a page draws.

```foundation
struct Item
```

Implements: `cells.Handle<Item>`.

#### Methods

##### `Box`

```foundation
fn Box(self) Rect
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) Item
```

##### `Ctm`

```foundation
fn Ctm(self) pdf.Matrix
```

##### `FillRgb`

Returns the red, green and blue parts of the fill colour.

```foundation
fn FillRgb(self) cells.List<f64>
```

##### `FontSize`

```foundation
fn FontSize(self) f64
```

##### `GlyphCount`

```foundation
fn GlyphCount(self) i32
```

##### `HScale`

```foundation
fn HScale(self) f64
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Kind`

```foundation
fn Kind(self) ItemKind
```

##### `RenderMode`

```foundation
fn RenderMode(self) i32
```

##### `Rise`

```foundation
fn Rise(self) f64
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other Item) bool
```

##### `Text`

```foundation
fn Text(self) String
```

##### `TextMatrix`

```foundation
fn TextMatrix(self) pdf.Matrix
```

##### `XObject`

```foundation
fn XObject(self) String
```

### `Obj`

A value of a PDF file. Every value lives in a document; one made here lives in a small document of its own
until it is put inside another value, and from then on the handle reaches it there.

```foundation
struct Obj
```

Implements: `cells.Handle<Obj>`.

#### Methods

##### `Add`

Adds an item at the end of an array.

```foundation
fn Add(self, value Obj) void
```

##### `AsBool`

Returns the truth value, or fallback for another value.

```foundation
fn AsBool(self, fallback bool) bool
```

##### `AsInt`

Returns the whole number, or fallback for another value.

```foundation
fn AsInt(self, fallback i32) i32
```

##### `AsNumber`

Returns the number, or fallback for another value.

```foundation
fn AsNumber(self, fallback f64) f64
```

##### `At`

Returns an item of an array, or the null of PDF.

```foundation
fn At(self, index i32) Obj
```

##### `Bytes`

Returns the bytes of a string or of a stream as stored.

```foundation
fn Bytes(self) values.Octets
```

##### `Clone`

Returns another owner of the same value.

```foundation
fn Clone(self) Obj
```

##### `Duplicate`

Returns a separate copy of the value and of everything inside it.

```foundation
fn Duplicate(self) Obj
```

##### `Gen`

Returns the generation of the object a reference points at.

```foundation
fn Gen(self) i32
```

##### `Get`

Returns the value of an entry, or the missing value.

```foundation
fn Get(self, key String) Obj
```

##### `Has`

Tells whether an entry is there.

```foundation
fn Has(self, key String) bool
```

##### `Id`

Returns a number of its own for every handle.

```foundation
fn Id(self) u64
```

##### `IsArray`

Tells whether it is an array.

```foundation
fn IsArray(self) bool
```

##### `IsDict`

Tells whether it has entries; a stream has them too.

```foundation
fn IsDict(self) bool
```

##### `IsName`

Tells whether it is a name, and the given one when there is one.

```foundation
fn IsName(self, name Option<String>) bool
```

##### `IsNone`

Tells whether it is the null of PDF.

```foundation
fn IsNone(self) bool
```

##### `IsNull`

Tells whether there is no value at all.

```foundation
fn IsNull(self) bool
```

##### `IsNumber`

Tells whether it is a number.

```foundation
fn IsNumber(self) bool
```

##### `IsRef`

Tells whether it points at a numbered object.

```foundation
fn IsRef(self) bool
```

##### `IsStream`

Tells whether it is a stream.

```foundation
fn IsStream(self) bool
```

##### `IsString`

Tells whether it is a string.

```foundation
fn IsString(self) bool
```

##### `Items`

Returns the values of an array.

```foundation
fn Items(self) cells.List<Obj>
```

##### `Keys`

Returns the keys of the entries in order.

```foundation
fn Keys(self) cells.List<String>
```

##### `Kind`

Returns what the value is.

```foundation
fn Kind(self) pdf.Kind
```

##### `Length`

Counts the items or the entries.

```foundation
fn Length(self) i32
```

##### `Name`

Returns the word of a name or a keyword.

```foundation
fn Name(self) String
```

##### `Num`

Returns the number of the object a reference points at.

```foundation
fn Num(self) i32
```

##### `Remove`

Takes an entry out.

```foundation
fn Remove(self, key String) void
```

##### `Same`

Tells whether both reach the same value.

```foundation
fn Same(self, other Obj) bool
```

##### `Set`

Sets an entry.

```foundation
fn Set(self, key String, value Obj) void
```

##### `TextValue`

Returns the text of a string or a name.

```foundation
fn TextValue(self) String
```

##### `ToPdfString`

Returns the value as written in a file.

```foundation
fn ToPdfString(self) String
```

##### `Write`

Writes the value as in a file.

```foundation
fn Write(self, out values.Octets) void
```

### `OcrWord`

A recognized word and its place.

```foundation
struct OcrWord
```

Implements: `cells.Handle<OcrWord>`.

#### Methods

##### `Box`

```foundation
fn Box(self) Rect
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) OcrWord
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other OcrWord) bool
```

##### `Text`

```foundation
fn Text(self) String
```

### `Op`

One operator of a content stream with its operands.

```foundation
struct Op
```

Implements: `cells.Handle<Op>`.

#### Methods

##### `Args`

Returns the operands; the list is the one of the operator.

```foundation
fn Args(self) cells.List<Obj>
```

##### `Clone`

Returns another owner of the same operator.

```foundation
fn Clone(self) Op
```

##### `Id`

Returns a number of its own for every operator.

```foundation
fn Id(self) u64
```

##### `InlineData`

Returns the data of an inline image, or null.

```foundation
fn InlineData(self) values.Octets
```

##### `IsNull`

Tells whether there is no operator.

```foundation
fn IsNull(self) bool
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Num`

Returns an operand as a number, or 0.

```foundation
fn Num(self, index i32) f64
```

##### `Same`

Tells whether both are the same operator.

```foundation
fn Same(self, other Op) bool
```

##### `SetInlineData`

```foundation
fn SetInlineData(self, value values.Octets) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

### `OptimizeOptions`

How a document is made smaller.

```foundation
struct OptimizeOptions
```

Implements: `cells.Handle<OptimizeOptions>`.

#### Methods

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) OptimizeOptions
```

##### `ColorDpi`

```foundation
fn ColorDpi(self) i32
```

##### `Compress`

```foundation
fn Compress(self) bool
```

##### `Deduplicate`

```foundation
fn Deduplicate(self) bool
```

##### `Downsample`

```foundation
fn Downsample(self) bool
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `JpegQuality`

```foundation
fn JpegQuality(self) i32
```

##### `ObjectStreams`

```foundation
fn ObjectStreams(self) bool
```

##### `RecompressLzw`

```foundation
fn RecompressLzw(self) bool
```

##### `RemoveMetadata`

```foundation
fn RemoveMetadata(self) bool
```

##### `RemoveThumbnails`

```foundation
fn RemoveThumbnails(self) bool
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other OptimizeOptions) bool
```

##### `SetColorDpi`

```foundation
fn SetColorDpi(self, value i32) void
```

##### `SetCompress`

```foundation
fn SetCompress(self, value bool) void
```

##### `SetDeduplicate`

```foundation
fn SetDeduplicate(self, value bool) void
```

##### `SetDownsample`

```foundation
fn SetDownsample(self, value bool) void
```

##### `SetJpegQuality`

```foundation
fn SetJpegQuality(self, value i32) void
```

##### `SetObjectStreams`

```foundation
fn SetObjectStreams(self, value bool) void
```

##### `SetRecompressLzw`

```foundation
fn SetRecompressLzw(self, value bool) void
```

##### `SetRemoveMetadata`

```foundation
fn SetRemoveMetadata(self, value bool) void
```

##### `SetRemoveThumbnails`

```foundation
fn SetRemoveThumbnails(self, value bool) void
```

### `OptimizeReport`

What making a document smaller did.

```foundation
struct OptimizeReport
```

Implements: `cells.Handle<OptimizeReport>`.

#### Methods

##### `After`

```foundation
fn After(self) i32
```

##### `Before`

```foundation
fn Before(self) i32
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) OptimizeReport
```

##### `DuplicatesMerged`

```foundation
fn DuplicatesMerged(self) i32
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `ImagesResampled`

```foundation
fn ImagesResampled(self) i32
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other OptimizeReport) bool
```

##### `StreamsCompressed`

```foundation
fn StreamsCompressed(self) i32
```

### `OutlineItem`

A bookmark with the ones inside it.

```foundation
struct OutlineItem
```

Implements: `cells.Handle<OutlineItem>`.

#### Methods

##### `Bold`

```foundation
fn Bold(self) bool
```

##### `Children`

```foundation
fn Children(self) cells.List<OutlineItem>
```

##### `Clone`

Returns another owner of the same bookmark.

```foundation
fn Clone(self) OutlineItem
```

##### `Color`

```foundation
fn Color(self) cells.List<f64>
```

##### `Depth`

```foundation
fn Depth(self) i32
```

##### `Id`

Returns a number of its own for every bookmark.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no bookmark.

```foundation
fn IsNull(self) bool
```

##### `Italic`

```foundation
fn Italic(self) bool
```

##### `Open`

```foundation
fn Open(self) bool
```

##### `Page`

```foundation
fn Page(self) i32
```

##### `Same`

Tells whether both are the same bookmark.

```foundation
fn Same(self, other OutlineItem) bool
```

##### `SetBold`

```foundation
fn SetBold(self, value bool) void
```

##### `SetChildren`

```foundation
fn SetChildren(self, value cells.List<OutlineItem>) void
```

##### `SetColor`

```foundation
fn SetColor(self, value cells.List<f64>) void
```

##### `SetDepth`

```foundation
fn SetDepth(self, value i32) void
```

##### `SetItalic`

```foundation
fn SetItalic(self, value bool) void
```

##### `SetOpen`

```foundation
fn SetOpen(self, value bool) void
```

##### `SetPage`

```foundation
fn SetPage(self, value i32) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, value String) void
```

##### `SetTop`

```foundation
fn SetTop(self, value f64) void
```

##### `SetUri`

```foundation
fn SetUri(self, value String) void
```

##### `Title`

```foundation
fn Title(self) String
```

##### `Top`

```foundation
fn Top(self) f64
```

##### `Uri`

```foundation
fn Uri(self) String
```

### `PreparedSignature`

A document written with room for a signature.

```foundation
struct PreparedSignature
```

Implements: `cells.Handle<PreparedSignature>`.

#### Methods

##### `Clone`

Returns another owner of the same document.

```foundation
fn Clone(self) PreparedSignature
```

##### `Finish`

Puts the signature in and returns the file.

```foundation
fn Finish(self, signature values.Octets) Result<values.Octets, values.Fault>
```

##### `IsNull`

Tells whether there is no document.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both are the same document.

```foundation
fn Same(self, other PreparedSignature) bool
```

##### `SignedBytes`

Returns the bytes that are signed.

```foundation
fn SignedBytes(self) values.Octets
```

### `PubSecUnlock`

Finds the seed of a document encrypted for certificates in its envelopes.

```foundation
struct PubSecUnlock
```

Implements: `cells.Handle<PubSecUnlock>`.

#### Methods

##### `Call`

Finds the seed.

```foundation
fn Call(self, recipients cells.List<values.Octets>) Result<values.Octets, values.Fault>
```

##### `Clone`

Returns another owner of the same function.

```foundation
fn Clone(self) PubSecUnlock
```

##### `IsNull`

Tells whether there is no function.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both are the same function.

```foundation
fn Same(self, other PubSecUnlock) bool
```

### `Rect`

A rectangle in the units of a page, with the origin at the bottom left.

```foundation
struct Rect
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

##### `Add`

Grows until the point is inside.

```foundation
fn Add(&self, x f64, y f64) void
```

##### `CenterInside`

Tells whether the middle is inside the other rectangle.

```foundation
fn CenterInside(self, other Rect) bool
```

##### `ContainsPoint`

Tells whether a point is inside.

```foundation
fn ContainsPoint(self, x f64, y f64) bool
```

##### `Height`

Returns the height.

```foundation
fn Height(self) f64
```

##### `Intersects`

Tells whether both share some area.

```foundation
fn Intersects(self, other Rect) bool
```

##### `IsEmpty`

Tells whether nothing was added yet.

```foundation
fn IsEmpty(self) bool
```

##### `OverlapRatio`

Returns the part of the area the other rectangle covers.

```foundation
fn OverlapRatio(self, other Rect) f64
```

##### `Union`

Grows until the other rectangle is inside.

```foundation
fn Union(&self, other Rect) void
```

##### `Width`

Returns the width.

```foundation
fn Width(self) f64
```

### `RedactionReport`

What a redaction removed.

```foundation
struct RedactionReport
```

Implements: `cells.Handle<RedactionReport>`.

#### Methods

##### `AnnotationsRemoved`

```foundation
fn AnnotationsRemoved(self) i32
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) RedactionReport
```

##### `GlyphsRemoved`

```foundation
fn GlyphsRemoved(self) i32
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `ImagesCleaned`

```foundation
fn ImagesCleaned(self) i32
```

##### `ImagesRemoved`

```foundation
fn ImagesRemoved(self) i32
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Leftovers`

```foundation
fn Leftovers(self) cells.List<String>
```

##### `PathsRemoved`

```foundation
fn PathsRemoved(self) i32
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other RedactionReport) bool
```

##### `Verified`

```foundation
fn Verified(self) bool
```

### `SanitizeReport`

The hidden information of a document.

```foundation
struct SanitizeReport
```

Implements: `cells.Handle<SanitizeReport>`.

#### Methods

##### `Actions`

```foundation
fn Actions(self) i32
```

##### `Attachments`

```foundation
fn Attachments(self) i32
```

##### `Bookmarks`

```foundation
fn Bookmarks(self) i32
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) SanitizeReport
```

##### `Comments`

```foundation
fn Comments(self) i32
```

##### `HiddenText`

```foundation
fn HiddenText(self) i32
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Layers`

```foundation
fn Layers(self) i32
```

##### `Links`

```foundation
fn Links(self) i32
```

##### `Metadata`

```foundation
fn Metadata(self) i32
```

##### `PrivateData`

```foundation
fn PrivateData(self) i32
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other SanitizeReport) bool
```

##### `Scripts`

```foundation
fn Scripts(self) i32
```

##### `Total`

```foundation
fn Total(self) i32
```

### `SaveOptions`

How a document is written.

```foundation
struct SaveOptions
```

Implements: `cells.Handle<SaveOptions>`.

#### Methods

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) SaveOptions
```

##### `CompressStreams`

```foundation
fn CompressStreams(self) bool
```

##### `DeflateLevel`

```foundation
fn DeflateLevel(self) i32
```

##### `GarbageCollect`

```foundation
fn GarbageCollect(self) bool
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `KeepEncryption`

```foundation
fn KeepEncryption(self) bool
```

##### `Mode`

```foundation
fn Mode(self) SaveMode
```

##### `RemoveSecurity`

```foundation
fn RemoveSecurity(self) bool
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other SaveOptions) bool
```

##### `SetCompressStreams`

```foundation
fn SetCompressStreams(self, value bool) void
```

##### `SetDeflateLevel`

```foundation
fn SetDeflateLevel(self, value i32) void
```

##### `SetGarbageCollect`

```foundation
fn SetGarbageCollect(self, value bool) void
```

##### `SetKeepEncryption`

```foundation
fn SetKeepEncryption(self, value bool) void
```

##### `SetMode`

```foundation
fn SetMode(self, value SaveMode) void
```

##### `SetNewSecurity`

Encrypts the document with new passwords or certificates.

```foundation
fn SetNewSecurity(self, value SecurityHandler) void
```

##### `SetRemoveSecurity`

```foundation
fn SetRemoveSecurity(self, value bool) void
```

### `ScanOptions`

How a scanned page is cleaned.

```foundation
struct ScanOptions
```

Implements: `cells.Handle<ScanOptions>`.

#### Methods

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) ScanOptions
```

##### `Deskew`

```foundation
fn Deskew(self) bool
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `JpegQuality`

```foundation
fn JpegQuality(self) i32
```

##### `RemoveBorders`

```foundation
fn RemoveBorders(self) bool
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other ScanOptions) bool
```

##### `SetDeskew`

```foundation
fn SetDeskew(self, value bool) void
```

##### `SetJpegQuality`

```foundation
fn SetJpegQuality(self, value i32) void
```

##### `SetRemoveBorders`

```foundation
fn SetRemoveBorders(self, value bool) void
```

##### `SetWhiten`

```foundation
fn SetWhiten(self, value bool) void
```

##### `Whiten`

```foundation
fn Whiten(self) bool
```

### `SecurityHandler`

How a document is encrypted.

```foundation
struct SecurityHandler
```

Implements: `cells.Handle<SecurityHandler>`.

#### Methods

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) SecurityHandler
```

##### `EncryptMetadata`

```foundation
fn EncryptMetadata(self) bool
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `KeyLength`

```foundation
fn KeyLength(self) i32
```

##### `OwnerAccess`

```foundation
fn OwnerAccess(self) bool
```

##### `P`

```foundation
fn P(self) i32
```

##### `PublicKey`

```foundation
fn PublicKey(self) bool
```

##### `Revision`

```foundation
fn Revision(self) i32
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other SecurityHandler) bool
```

##### `StreamMethod`

```foundation
fn StreamMethod(self) CryptMethod
```

##### `StringMethod`

```foundation
fn StringMethod(self) CryptMethod
```

##### `Version`

```foundation
fn Version(self) i32
```

### `SignatureInfo`

A signature of a document.

```foundation
struct SignatureInfo
```

Implements: `cells.Handle<SignatureInfo>`.

#### Methods

##### `ByteRange`

```foundation
fn ByteRange(self) cells.List<i64>
```

##### `Certification`

```foundation
fn Certification(self) bool
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) SignatureInfo
```

##### `Contents`

```foundation
fn Contents(self) values.Octets
```

##### `CoversWholeFile`

```foundation
fn CoversWholeFile(self) bool
```

##### `Date`

```foundation
fn Date(self) String
```

##### `DocMdp`

```foundation
fn DocMdp(self) i32
```

##### `Field`

```foundation
fn Field(self) String
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `IsTimestamp`

```foundation
fn IsTimestamp(self) bool
```

##### `Location`

```foundation
fn Location(self) String
```

##### `Page`

```foundation
fn Page(self) i32
```

##### `Reason`

```foundation
fn Reason(self) String
```

##### `Rect`

```foundation
fn Rect(self) Rect
```

##### `RevisionEnd`

```foundation
fn RevisionEnd(self) i64
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other SignatureInfo) bool
```

##### `Signer`

```foundation
fn Signer(self) String
```

##### `SubFilter`

```foundation
fn SubFilter(self) String
```

### `SignatureRequest`

A signature to make.

```foundation
struct SignatureRequest
```

Implements: `cells.Handle<SignatureRequest>`.

#### Methods

##### `AppearanceLines`

```foundation
fn AppearanceLines(self) cells.List<String>
```

##### `CertifyPermissions`

```foundation
fn CertifyPermissions(self) i32
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) SignatureRequest
```

##### `Contact`

```foundation
fn Contact(self) String
```

##### `FieldName`

```foundation
fn FieldName(self) String
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Location`

```foundation
fn Location(self) String
```

##### `Page`

```foundation
fn Page(self) i32
```

##### `Reason`

```foundation
fn Reason(self) String
```

##### `Rect`

```foundation
fn Rect(self) Rect
```

##### `Reserve`

```foundation
fn Reserve(self) i32
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other SignatureRequest) bool
```

##### `SetAppearanceLines`

```foundation
fn SetAppearanceLines(self, value cells.List<String>) void
```

##### `SetCertifyPermissions`

```foundation
fn SetCertifyPermissions(self, value i32) void
```

##### `SetContact`

```foundation
fn SetContact(self, value String) void
```

##### `SetFieldName`

```foundation
fn SetFieldName(self, value String) void
```

##### `SetLocation`

```foundation
fn SetLocation(self, value String) void
```

##### `SetPage`

```foundation
fn SetPage(self, value i32) void
```

##### `SetReason`

```foundation
fn SetReason(self, value String) void
```

##### `SetRect`

```foundation
fn SetRect(self, value Rect) void
```

##### `SetReserve`

```foundation
fn SetReserve(self, value i32) void
```

##### `SetSigner`

```foundation
fn SetSigner(self, value String) void
```

##### `SetSubFilter`

```foundation
fn SetSubFilter(self, value String) void
```

##### `SetTimestampOnly`

```foundation
fn SetTimestampOnly(self, value bool) void
```

##### `Signer`

```foundation
fn Signer(self) String
```

##### `SubFilter`

```foundation
fn SubFilter(self) String
```

##### `TimestampOnly`

```foundation
fn TimestampOnly(self) bool
```

### `TagNode`

A tag of the structure of a document.

```foundation
struct TagNode
```

Implements: `cells.Handle<TagNode>`.

#### Methods

##### `Alt`

```foundation
fn Alt(self) String
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) TagNode
```

##### `Depth`

```foundation
fn Depth(self) i32
```

##### `Dict`

```foundation
fn Dict(self) Obj
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Page`

```foundation
fn Page(self) i32
```

##### `Reference`

```foundation
fn Reference(self) Obj
```

##### `Role`

```foundation
fn Role(self) String
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other TagNode) bool
```

##### `Text`

```foundation
fn Text(self) String
```

### `TextBlock`

A block of text that can be edited.

```foundation
struct TextBlock
```

Implements: `cells.Handle<TextBlock>`.

#### Methods

##### `Box`

```foundation
fn Box(self) Rect
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) TextBlock
```

##### `Color`

```foundation
fn Color(self) cells.List<f64>
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `InForm`

```foundation
fn InForm(self) bool
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `LineHeight`

```foundation
fn LineHeight(self) f64
```

##### `Lines`

```foundation
fn Lines(self) cells.List<TextLine>
```

##### `Page`

```foundation
fn Page(self) i32
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other TextBlock) bool
```

##### `Size`

```foundation
fn Size(self) f64
```

##### `Text`

```foundation
fn Text(self) String
```

### `TextLine`

A line of a block of text.

```foundation
struct TextLine
```

Implements: `cells.Handle<TextLine>`.

#### Methods

##### `Baseline`

```foundation
fn Baseline(self) f64
```

##### `Box`

```foundation
fn Box(self) Rect
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) TextLine
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `Items`

```foundation
fn Items(self) cells.List<Item>
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other TextLine) bool
```

##### `Size`

```foundation
fn Size(self) f64
```

##### `Text`

```foundation
fn Text(self) String
```

### `Watermark`

Text or an image over the pages.

```foundation
struct Watermark
```

Implements: `cells.Handle<Watermark>`.

#### Methods

##### `Behind`

```foundation
fn Behind(self) bool
```

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) Watermark
```

##### `Color`

```foundation
fn Color(self) cells.List<f64>
```

##### `Family`

```foundation
fn Family(self) String
```

##### `FirstPage`

```foundation
fn FirstPage(self) i32
```

##### `Id`

Returns a number of its own for every record.

```foundation
fn Id(self) u64
```

##### `ImagePath`

```foundation
fn ImagePath(self) String
```

##### `IsNull`

Tells whether there is no record.

```foundation
fn IsNull(self) bool
```

##### `LastPage`

```foundation
fn LastPage(self) i32
```

##### `Opacity`

```foundation
fn Opacity(self) f64
```

##### `Rotation`

```foundation
fn Rotation(self) f64
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other Watermark) bool
```

##### `Scale`

```foundation
fn Scale(self) f64
```

##### `SetBehind`

```foundation
fn SetBehind(self, value bool) void
```

##### `SetColor`

```foundation
fn SetColor(self, value cells.List<f64>) void
```

##### `SetFamily`

```foundation
fn SetFamily(self, value String) void
```

##### `SetFirstPage`

```foundation
fn SetFirstPage(self, value i32) void
```

##### `SetImagePath`

```foundation
fn SetImagePath(self, value String) void
```

##### `SetLastPage`

```foundation
fn SetLastPage(self, value i32) void
```

##### `SetOpacity`

```foundation
fn SetOpacity(self, value f64) void
```

##### `SetRotation`

```foundation
fn SetRotation(self, value f64) void
```

##### `SetScale`

```foundation
fn SetScale(self, value f64) void
```

##### `SetSize`

```foundation
fn SetSize(self, value f64) void
```

##### `SetText`

```foundation
fn SetText(self, value String) void
```

##### `Size`

```foundation
fn Size(self) f64
```

##### `Text`

```foundation
fn Text(self) String
```

## Enums

### `ChangeKind`

What changed between two documents.

```foundation
enum ChangeKind
```

#### Methods

##### `Value`

Returns the number of the value.

```foundation
fn Value(self) i32
```

#### Variants

##### `Inserted`

```foundation
Inserted
```

##### `Deleted`

```foundation
Deleted
```

##### `Replaced`

```foundation
Replaced
```

##### `PageAdded`

```foundation
PageAdded
```

##### `PageRemoved`

```foundation
PageRemoved
```

### `CryptMethod`

A way to encrypt.

```foundation
enum CryptMethod
```

#### Methods

##### `Value`

Returns the number of the value.

```foundation
fn Value(self) i32
```

#### Variants

##### `None`

```foundation
None
```

##### `Rc4`

```foundation
Rc4
```

##### `Aesv2`

```foundation
Aesv2
```

##### `Aesv3`

```foundation
Aesv3
```

### `FieldType`

What a form field is.

```foundation
enum FieldType
```

#### Methods

##### `Value`

Returns the number of the value.

```foundation
fn Value(self) i32
```

#### Variants

##### `Text`

```foundation
Text
```

##### `Checkbox`

```foundation
Checkbox
```

##### `Radio`

```foundation
Radio
```

##### `Pushbutton`

```foundation
Pushbutton
```

##### `Combo`

```foundation
Combo
```

##### `List`

```foundation
List
```

##### `Signature`

```foundation
Signature
```

##### `Unknown`

```foundation
Unknown
```

### `ItemKind`

What something on a page is.

```foundation
enum ItemKind
```

#### Variants

##### `Text`

```foundation
Text
```

##### `Image`

```foundation
Image
```

##### `Path`

```foundation
Path
```

##### `Shading`

```foundation
Shading
```

### `SaveMode`

How much of a document is written.

```foundation
enum SaveMode
```

#### Methods

##### `Value`

Returns the number of the value.

```foundation
fn Value(self) i32
```

#### Variants

##### `Full`

```foundation
Full
```

##### `Incremental`

```foundation
Incremental
```

##### `Compact`

```foundation
Compact
```

### `Severity`

How much a broken rule matters.

```foundation
enum Severity
```

#### Methods

##### `Value`

Returns the number of the value.

```foundation
fn Value(self) i32
```

#### Variants

##### `Error`

```foundation
Error
```

##### `Warning`

```foundation
Warning
```

##### `Info`

```foundation
Info
```

### `ShapeKind`

What an annotation draws.

```foundation
enum ShapeKind
```

#### Methods

##### `Value`

Returns the number of the value.

```foundation
fn Value(self) i32
```

#### Variants

##### `Rectangle`

```foundation
Rectangle
```

##### `Ellipse`

```foundation
Ellipse
```

##### `Line`

```foundation
Line
```

##### `Arrow`

```foundation
Arrow
```

##### `Polygon`

```foundation
Polygon
```

##### `Polyline`

```foundation
Polyline
```

##### `Cloud`

```foundation
Cloud
```

## Functions

### `AnnotationsAdd`

Adds an annotation to a page and returns the reference to it.

```foundation
fn AnnotationsAdd(doc Document, page i32, annotation Obj) Obj
```

### `AnnotationsCollectFdfFields`

Gathers the values of the fields of an FDF file under their full names.

```foundation
fn AnnotationsCollectFdfFields(fdf Document, fields Obj, prefix String, given cells.Map<String, String>) void
```

### `AnnotationsCurrentState`

Returns the last review state of an annotation.

```foundation
fn AnnotationsCurrentState(all cells.List<AnnotInfo>, target AnnotInfo) String
```

### `AnnotationsDateNow`

Returns the date of now as a file keeps it.

```foundation
fn AnnotationsDateNow() String
```

### `AnnotationsExportFdf`

Writes the annotations and the values of the form as FDF.

```foundation
fn AnnotationsExportFdf(doc Document, pdfName String) values.Octets
```

### `AnnotationsExportXfdf`

Writes the annotations and the values of the form as XFDF.

```foundation
fn AnnotationsExportXfdf(doc Document, pdfName String) String
```

### `AnnotationsF`

Writes a number with at most three decimals.

```foundation
fn AnnotationsF(v f64) String
```

### `AnnotationsFileAttachment`

Attaches a file to a spot of a page.

```foundation
fn AnnotationsFileAttachment(doc Document, page i32, x f64, y f64, filename String, data values.Octets, author String, description String) Obj
```

### `AnnotationsFreeText`

Adds text over the page.

```foundation
fn AnnotationsFreeText(doc Document, page i32, rect Rect, value String, size f64, color cells.List<f64>, author String) Obj
```

### `AnnotationsImageStamp`

Adds a stamp with an image.

```foundation
fn AnnotationsImageStamp(doc Document, page i32, rect Rect, image Obj, author String, contents String) Obj
```

### `AnnotationsImportFdf`

Adds what an FDF file has and counts it.

```foundation
fn AnnotationsImportFdf(doc Document, data values.Octets) Result<i32, values.Fault>
```

### `AnnotationsImportXfdf`

Adds what an XFDF file has and counts it.

```foundation
fn AnnotationsImportXfdf(doc Document, source String) Result<i32, values.Fault>
```

### `AnnotationsInk`

Adds a drawing by hand.

```foundation
fn AnnotationsInk(doc Document, page i32, strokes cells.List<cells.List<f64>>, color cells.List<f64>, width f64, opacity f64, author String) Obj
```

### `AnnotationsLink`

Adds a link to an address, a page or a file.

```foundation
fn AnnotationsLink(doc Document, page i32, rect Rect, uri Option<String>, targetPage i32, targetTop f64, file Option<String>) Obj
```

### `AnnotationsList`

Lists the annotations of a page, or of every page for -1.

```foundation
fn AnnotationsList(doc Document, page i32) cells.List<AnnotInfo>
```

### `AnnotationsMarkup`

Marks lines of text.

```foundation
fn AnnotationsMarkup(doc Document, page i32, subtype String, lines cells.List<Rect>, color cells.List<f64>, opacity f64, author String, contents String) Obj
```

### `AnnotationsMarkupTypes`

Lists the kinds of annotation people make.

```foundation
fn AnnotationsMarkupTypes() cells.List<String>
```

### `AnnotationsNote`

Adds a note.

```foundation
fn AnnotationsNote(doc Document, page i32, x f64, y f64, value String, color cells.List<f64>, author String) Obj
```

### `AnnotationsParseColor`

Reads a colour such as #FFCC00, or gives the missing list.

```foundation
fn AnnotationsParseColor(s Option<String>) cells.List<f64>
```

### `AnnotationsParseDate`

Returns the seconds of a date of a file, or -1.

```foundation
fn AnnotationsParseDate(value String) i64
```

### `AnnotationsParseNumbers`

Reads numbers split by commas or semicolons.

```foundation
fn AnnotationsParseNumbers(s String) cells.List<f64>
```

### `AnnotationsRegenerateAppearance`

Draws an annotation again.

```foundation
fn AnnotationsRegenerateAppearance(doc Document, annotation Obj) void
```

### `AnnotationsRemove`

Removes an annotation of a page.

```foundation
fn AnnotationsRemove(doc Document, page i32, reference Obj) void
```

### `AnnotationsReply`

Answers an annotation.

```foundation
fn AnnotationsReply(doc Document, page i32, parent Obj, value String, author String) Obj
```

### `AnnotationsRgb`

Returns red, green and blue of a colour such as #ffcc00.

```foundation
fn AnnotationsRgb(hex String) cells.List<f64>
```

### `AnnotationsSetLinkTarget`

Changes where a link goes.

```foundation
fn AnnotationsSetLinkTarget(doc Document, annotation Obj, uri Option<String>, targetPage i32, targetTop f64, file Option<String>) void
```

### `AnnotationsSetState`

Sets the review state of an annotation.

```foundation
fn AnnotationsSetState(doc Document, page i32, parent Obj, state String, author String) Obj
```

### `AnnotationsShape`

Adds a shape.

```foundation
fn AnnotationsShape(doc Document, page i32, kind ShapeKind, points cells.List<f64>, color cells.List<f64>, fill cells.List<f64>, width f64, opacity f64, author String, contents String) Obj
```

### `AnnotationsStamp`

Adds a stamp with a word.

```foundation
fn AnnotationsStamp(doc Document, page i32, rect Rect, label String, color cells.List<f64>, author String) Obj
```

### `AnnotationsStripRefs`

Copies a value with everything it refers to, without streams.

```foundation
fn AnnotationsStripRefs(doc Document, v Obj) Obj
```

### `AnnotationsXfdfColor`

Writes a colour as XFDF does.

```foundation
fn AnnotationsXfdfColor(c cells.List<f64>) String
```

### `AnnotationsXfdfRect`

Writes a box as XFDF does.

```foundation
fn AnnotationsXfdfRect(r Rect) String
```

### `AnnotationsXmlEscape`

Escapes a text for XML.

```foundation
fn AnnotationsXmlEscape(s String) String
```

### `AttachmentsAdd`

Keeps a file in the document.

```foundation
fn AttachmentsAdd(doc Document, filename String, data values.Octets, description String) void
```

### `AttachmentsData`

Returns the bytes of a kept file.

```foundation
fn AttachmentsData(doc Document, info AttachmentInfo) values.Octets
```

### `AttachmentsIsPortfolio`

Tells whether the document is a portfolio.

```foundation
fn AttachmentsIsPortfolio(doc Document) bool
```

### `AttachmentsList`

Lists the files kept in the document.

```foundation
fn AttachmentsList(doc Document) cells.List<AttachmentInfo>
```

### `AttachmentsRemove`

Takes a file out of the document.

```foundation
fn AttachmentsRemove(doc Document, info AttachmentInfo) void
```

### `ChangeKindOf`

Returns the value with a number.

```foundation
fn ChangeKindOf(value i32) ChangeKind
```

### `CompareDocuments`

Compares two documents.

```foundation
fn CompareDocuments(a Document, b Document) CompareResult
```

### `CryptMethodOf`

Returns the value with a number.

```foundation
fn CryptMethodOf(value i32) CryptMethod
```

### `CryptoRandomBytes`

Returns random bytes.

```foundation
fn CryptoRandomBytes(amount i32) values.Octets
```

### `DocumentOpenBytes`

Reads a document from bytes.

```foundation
fn DocumentOpenBytes(data values.Octets, password String) Result<Document, values.Fault>
```

### `DocumentOpenFile`

Reads a document from a file.

```foundation
fn DocumentOpenFile(path String, password String) Result<Document, values.Fault>
```

### `EditorAddImage`

Puts an image on a page and returns its resource name.

```foundation
fn EditorAddImage(doc Document, page i32, image Obj, box Rect) String
```

### `EditorAddText`

Writes text on a page.

```foundation
fn EditorAddText(doc Document, page i32, x f64, y f64, value String, family String, size f64, color cells.List<f64>, width f64) EditResult
```

### `EditorBlocks`

Lists the blocks of text of a page.

```foundation
fn EditorBlocks(doc Document, page i32) cells.List<TextBlock>
```

### `EditorDeleteBlock`

Removes a block of text.

```foundation
fn EditorDeleteBlock(doc Document, page i32, block TextBlock) void
```

### `EditorDeleteImage`

Removes an image of a page.

```foundation
fn EditorDeleteImage(doc Document, page i32, info ImageInfo) bool
```

### `EditorMoveImage`

Moves an image of a page.

```foundation
fn EditorMoveImage(doc Document, page i32, info ImageInfo, target Rect) bool
```

### `EditorReplaceBlock`

Writes other text in the place of a block; an empty family and size 0 keep the ones it has.

```foundation
fn EditorReplaceBlock(doc Document, page i32, block TextBlock, value String, family Option<String>, size f64) EditResult
```

### `EditorReplaceImage`

Puts another image in the place of one of a page.

```foundation
fn EditorReplaceImage(doc Document, page i32, info ImageInfo, image Obj) bool
```

### `EditorUniqueResource`

Returns a resource name nobody uses.

```foundation
fn EditorUniqueResource(dict Obj, prefix String) String
```

### `FieldTypeOf`

Returns the value with a number.

```foundation
fn FieldTypeOf(value i32) FieldType
```

### `FormsApplyXfaToAcroform`

Copies the values of an XFA form to the plain form and counts them.

```foundation
fn FormsApplyXfaToAcroform(doc Document) i32
```

### `FormsCreateField`

Makes a field on a page.

```foundation
fn FormsCreateField(doc Document, page i32, kind FieldType, name String, rect Rect, options cells.List<String>, tooltip String, extraFlags i32) FieldInfo
```

### `FormsDetect`

Finds places of a page that look like fields.

```foundation
fn FormsDetect(doc Document, page i32) cells.List<DetectedField>
```

### `FormsDisplayValue`

Returns a value as the field shows it.

```foundation
fn FormsDisplayValue(info FieldInfo, raw String) String
```

### `FormsEnsureAcroform`

Returns the form, made when it is missing.

```foundation
fn FormsEnsureAcroform(doc Document) Obj
```

### `FormsExportCsv`

Returns the names and the values as CSV.

```foundation
fn FormsExportCsv(doc Document) String
```

### `FormsFdfFields`

Returns the values as the fields of an FDF file.

```foundation
fn FormsFdfFields(doc Document) Obj
```

### `FormsFind`

Finds a field by its full name, or returns the missing record.

```foundation
fn FormsFind(doc Document, name String) FieldInfo
```

### `FormsFlatten`

Draws the fields on the pages and removes the form.

```foundation
fn FormsFlatten(doc Document) void
```

### `FormsGenerateAppearance`

Draws a field again.

```foundation
fn FormsGenerateAppearance(doc Document, info FieldInfo) void
```

### `FormsHasXfa`

Tells whether the form is an XFA form.

```foundation
fn FormsHasXfa(doc Document) bool
```

### `FormsImportCsv`

Fills in the fields from a row of CSV and counts them.

```foundation
fn FormsImportCsv(doc Document, source String, row i32) i32
```

### `FormsImportValues`

Fills in the fields and counts them.

```foundation
fn FormsImportValues(doc Document, given cells.Map<String, String>) i32
```

### `FormsList`

Lists the form fields.

```foundation
fn FormsList(doc Document) cells.List<FieldInfo>
```

### `FormsRecalculate`

Works out the calculated fields and counts the changes.

```foundation
fn FormsRecalculate(doc Document) i32
```

### `FormsRemoveField`

Removes a field.

```foundation
fn FormsRemoveField(doc Document, info FieldInfo) void
```

### `FormsSetProperties`

Changes the properties that are given; -1 leaves the longest length and the missing list the options.

```foundation
fn FormsSetProperties(doc Document, info FieldInfo, newName Option<String>, tooltip Option<String>, required Option<bool>, readOnly Option<bool>, multiline Option<bool>, maxLen i32, options cells.List<String>) void
```

### `FormsSetScript`

Sets the script of a trigger; an empty one removes it.

```foundation
fn FormsSetScript(doc Document, info FieldInfo, trigger String, js String) void
```

### `FormsSetValue`

Sets the value of a field and draws it.

```foundation
fn FormsSetValue(doc Document, info FieldInfo, value String) void
```

### `FormsValidate`

Tells whether a value fits a field; message says why it does not.

```foundation
fn FormsValidate(info FieldInfo, value String, &message String) bool
```

### `FormsXfaValues`

Returns the values of an XFA form.

```foundation
fn FormsXfaValues(doc Document) cells.Map<String, String>
```

### `FormsXfdfFields`

Returns the values as the fields of an XFDF file.

```foundation
fn FormsXfdfFields(doc Document) String
```

### `ImagesDecode`

Decodes a picture of a document, or answers nothing when its format is not handled.

```foundation
fn ImagesDecode(doc Document, value Obj) Option<imaging.Raster>
```

### `ImagesFromFile`

Adds the image of a file to the document, with its size.

```foundation
fn ImagesFromFile(doc Document, path String, &width i32, &height i32) Result<Obj, values.Fault>
```

### `ImagesList`

Lists the images of a page.

```foundation
fn ImagesList(doc Document, page i32) cells.List<ImageInfo>
```

### `ImagesOriginal`

Returns an image as its own file, with the ending of its name.

```foundation
fn ImagesOriginal(doc Document, info ImageInfo, &extension String) Result<values.Octets, values.Fault>
```

### `ItemFont`

Returns the font of a run of text, or the missing font.

```foundation
fn ItemFont(reader Interpreter, item Item) FontInfo
```

### `LexerFind`

Finds a text in bytes, searching from a position and at most some bytes; -1 searches all.

```foundation
fn LexerFind(data values.Octets, needle String, from i32, limit i32) i32
```

### `LinearizerWrite`

Writes the document so that its first page shows while the rest arrives.

```foundation
fn LinearizerWrite(source Document) Result<values.Octets, values.Fault>
```

### `NewDocument`

Makes a document without pages.

```foundation
fn NewDocument() Document
```

### `NewHeaderFooter`

Makes a record with the usual values.

```foundation
fn NewHeaderFooter() HeaderFooter
```

### `NewInterpreter`

Makes a reader of pages.

```foundation
fn NewInterpreter() Interpreter
```

### `NewOcrWord`

Makes a recognized word.

```foundation
fn NewOcrWord(value String, box Rect) OcrWord
```

### `NewOp`

Makes an operator without operands.

```foundation
fn NewOp(name String) Op
```

### `NewOpWith`

Makes an operator with its operands.

```foundation
fn NewOpWith(name String, operands cells.List<Obj>) Op
```

### `NewOptimizeOptions`

Makes a record with the usual values.

```foundation
fn NewOptimizeOptions() OptimizeOptions
```

### `NewOptimizeReport`

Makes a record with the usual values.

```foundation
fn NewOptimizeReport() OptimizeReport
```

### `NewOutlineItem`

Makes a bookmark that goes nowhere yet.

```foundation
fn NewOutlineItem() OutlineItem
```

### `NewPubSecUnlock`

Keeps a function that finds the seed.

```foundation
fn NewPubSecUnlock($run fn(cells.List<values.Octets>) Result<values.Octets, values.Fault>) PubSecUnlock
```

### `NewSaveOptions`

Makes a record with the usual values.

```foundation
fn NewSaveOptions() SaveOptions
```

### `NewScanOptions`

Makes a record with the usual values.

```foundation
fn NewScanOptions() ScanOptions
```

### `NewSignatureRequest`

Makes a record with the usual values.

```foundation
fn NewSignatureRequest() SignatureRequest
```

### `NewWatermark`

Makes a record with the usual values.

```foundation
fn NewWatermark() Watermark
```

### `NoAnnotInfo`

Returns the missing record.

```foundation
fn NoAnnotInfo() AnnotInfo
```

### `NoAttachmentInfo`

Returns the missing record.

```foundation
fn NoAttachmentInfo() AttachmentInfo
```

### `NoChange`

Returns the missing record.

```foundation
fn NoChange() Change
```

### `NoCompareResult`

Returns the missing record.

```foundation
fn NoCompareResult() CompareResult
```

### `NoDetectedField`

Returns the missing record.

```foundation
fn NoDetectedField() DetectedField
```

### `NoDocument`

Returns the missing document.

```foundation
fn NoDocument() Document
```

### `NoEditResult`

Returns the missing record.

```foundation
fn NoEditResult() EditResult
```

### `NoFieldInfo`

Returns the missing record.

```foundation
fn NoFieldInfo() FieldInfo
```

### `NoFieldWidget`

Returns the missing record.

```foundation
fn NoFieldWidget() FieldWidget
```

### `NoFontInfo`

Returns the missing font.

```foundation
fn NoFontInfo() FontInfo
```

### `NoHeaderFooter`

Returns the missing record.

```foundation
fn NoHeaderFooter() HeaderFooter
```

### `NoImageInfo`

Returns the missing record.

```foundation
fn NoImageInfo() ImageInfo
```

### `NoIssue`

Returns the missing record.

```foundation
fn NoIssue() Issue
```

### `NoItem`

Returns the missing record.

```foundation
fn NoItem() Item
```

### `NoObj`

Returns the missing value.

```foundation
fn NoObj() Obj
```

### `NoOcrWord`

Returns the missing record.

```foundation
fn NoOcrWord() OcrWord
```

### `NoOp`

Returns the missing operator.

```foundation
fn NoOp() Op
```

### `NoOptimizeOptions`

Returns the missing record.

```foundation
fn NoOptimizeOptions() OptimizeOptions
```

### `NoOptimizeReport`

Returns the missing record.

```foundation
fn NoOptimizeReport() OptimizeReport
```

### `NoOutlineItem`

Returns the missing bookmark.

```foundation
fn NoOutlineItem() OutlineItem
```

### `NoPubSecUnlock`

Returns the missing function.

```foundation
fn NoPubSecUnlock() PubSecUnlock
```

### `NoRedactionReport`

Returns the missing record.

```foundation
fn NoRedactionReport() RedactionReport
```

### `NoSanitizeReport`

Returns the missing record.

```foundation
fn NoSanitizeReport() SanitizeReport
```

### `NoSaveOptions`

Returns the missing record.

```foundation
fn NoSaveOptions() SaveOptions
```

### `NoScanOptions`

Returns the missing record.

```foundation
fn NoScanOptions() ScanOptions
```

### `NoSecurityHandler`

Returns the missing record.

```foundation
fn NoSecurityHandler() SecurityHandler
```

### `NoSignatureInfo`

Returns the missing record.

```foundation
fn NoSignatureInfo() SignatureInfo
```

### `NoSignatureRequest`

Returns the missing record.

```foundation
fn NoSignatureRequest() SignatureRequest
```

### `NoTagNode`

Returns the missing record.

```foundation
fn NoTagNode() TagNode
```

### `NoTextBlock`

Returns the missing record.

```foundation
fn NoTextBlock() TextBlock
```

### `NoTextLine`

Returns the missing record.

```foundation
fn NoTextLine() TextLine
```

### `NoWatermark`

Returns the missing record.

```foundation
fn NoWatermark() Watermark
```

### `ObjArray`

Makes an empty array.

```foundation
fn ObjArray() Obj
```

### `ObjBoolean`

Makes a truth value.

```foundation
fn ObjBoolean(value bool) Obj
```

### `ObjDecodeText`

Returns the text of the bytes of a string.

```foundation
fn ObjDecodeText(data values.Octets) String
```

### `ObjDictionary`

Makes a dictionary without entries.

```foundation
fn ObjDictionary() Obj
```

### `ObjEncodeName`

Returns a name as written in a file.

```foundation
fn ObjEncodeName(value String) String
```

### `ObjFormatNumber`

Returns a number as written in a file.

```foundation
fn ObjFormatNumber(value f64) String
```

### `ObjInteger`

Makes a whole number.

```foundation
fn ObjInteger(value i64) Obj
```

### `ObjNameObj`

Makes a name.

```foundation
fn ObjNameObj(value String) Obj
```

### `ObjNames`

Makes an array of names.

```foundation
fn ObjNames(given cells.List<String>) Obj
```

### `ObjNone`

Makes the null of PDF.

```foundation
fn ObjNone() Obj
```

### `ObjNumber`

Makes a number, whole when it has no decimals.

```foundation
fn ObjNumber(value f64) Obj
```

### `ObjNumbers`

Makes an array of numbers.

```foundation
fn ObjNumbers(given cells.List<f64>) Obj
```

### `ObjReal`

Makes a real number.

```foundation
fn ObjReal(value f64) Obj
```

### `ObjReference`

Makes a reference to a numbered object.

```foundation
fn ObjReference(number i32, generation i32) Obj
```

### `ObjStr`

Makes a string from bytes.

```foundation
fn ObjStr(data values.Octets, hex bool) Obj
```

### `ObjText`

Makes a string from a text.

```foundation
fn ObjText(value String) Obj
```

### `OptimizerRun`

Makes the document smaller, returns it as a file and fills in the report.

```foundation
fn OptimizerRun(doc Document, options OptimizeOptions, report OptimizeReport) Result<values.Octets, values.Fault>
```

### `OutlineRead`

Lists all bookmarks from top to bottom, each with the ones inside it.

```foundation
fn OutlineRead(doc Document) cells.List<OutlineItem>
```

### `OutlineTargetOf`

Returns where a link or a bookmark goes: a page counted from 0 with the height on it, or an address.

```foundation
fn OutlineTargetOf(doc Document, item Obj, &page i32, &top f64, &uri String) void
```

### `OutlineTree`

Lists the outer bookmarks, each with the ones inside it.

```foundation
fn OutlineTree(doc Document) cells.List<OutlineItem>
```

### `OutlineWrite`

Replaces the bookmarks with these and the ones inside them.

```foundation
fn OutlineWrite(doc Document, items cells.List<OutlineItem>) void
```

### `PagesCrop`

Takes away some of the borders of pages.

```foundation
fn PagesCrop(doc Document, indices cells.List<i32>, left f64, bottom f64, right f64, top f64) void
```

### `PagesDelete`

Removes pages.

```foundation
fn PagesDelete(doc Document, indices cells.List<i32>) void
```

### `PagesDuplicate`

Copies a page after itself.

```foundation
fn PagesDuplicate(doc Document, index i32) void
```

### `PagesExtract`

Returns a document with some of the pages.

```foundation
fn PagesExtract(source Document, pages cells.List<i32>) Document
```

### `PagesInsertBlank`

Inserts an empty page and returns its position.

```foundation
fn PagesInsertBlank(doc Document, at i32, width f64, height f64) i32
```

### `PagesInsertFrom`

Copies pages of another document and returns their positions.

```foundation
fn PagesInsertFrom(doc Document, source Document, sourcePages cells.List<i32>, at i32) cells.List<i32>
```

### `PagesMerge`

Joins documents, with a bookmark for each one that has a title.

```foundation
fn PagesMerge(sources cells.List<Document>, titles cells.List<String>) Document
```

### `PagesMove`

Moves a page.

```foundation
fn PagesMove(doc Document, from i32, to i32) void
```

### `PagesPageLabel`

Returns the label of a page.

```foundation
fn PagesPageLabel(doc Document, index i32) String
```

### `PagesRange`

Lists the numbers from start up to end, without end.

```foundation
fn PagesRange(start i32, end i32) cells.List<i32>
```

### `PagesReorder`

Puts the pages in another order.

```foundation
fn PagesReorder(doc Document, order cells.List<i32>) void
```

### `PagesResize`

Gives pages another size, with their content scaled when asked.

```foundation
fn PagesResize(doc Document, indices cells.List<i32>, width f64, height f64, scale bool) void
```

### `PagesRotate`

Turns pages by some degrees.

```foundation
fn PagesRotate(doc Document, indices cells.List<i32>, degrees i32) void
```

### `PagesSetBox`

Sets a box of a page.

```foundation
fn PagesSetBox(doc Document, index i32, key String, box Rect) void
```

### `PagesSplitByOutline`

Splits at the pages of the bookmarks and gives their titles.

```foundation
fn PagesSplitByOutline(source Document, &titles cells.List<String>) cells.List<Document>
```

### `PagesSplitBySize`

Splits into files of at most some bytes.

```foundation
fn PagesSplitBySize(source Document, maxBytes i64) Result<cells.List<Document>, values.Fault>
```

### `PagesSplitEvery`

Splits after every some pages.

```foundation
fn PagesSplitEvery(source Document, count i32) cells.List<Document>
```

### `Parse`

Reads the operators of a content stream; damaged parts are skipped.

```foundation
fn Parse(data values.Octets) cells.List<Op>
```

### `PermissionsAccessibility`

Allows assistive technology to read the text.

```foundation
fn PermissionsAccessibility() i32
```

### `PermissionsAll`

Allows everything.

```foundation
fn PermissionsAll() i32
```

### `PermissionsAnnotate`

Allows comments.

```foundation
fn PermissionsAnnotate() i32
```

### `PermissionsAssemble`

Allows inserting, rotating and removing pages.

```foundation
fn PermissionsAssemble() i32
```

### `PermissionsCopy`

Allows copying text and images.

```foundation
fn PermissionsCopy() i32
```

### `PermissionsFillForms`

Allows filling in forms.

```foundation
fn PermissionsFillForms() i32
```

### `PermissionsModify`

Allows changing the document.

```foundation
fn PermissionsModify() i32
```

### `PermissionsPrint`

Allows printing.

```foundation
fn PermissionsPrint() i32
```

### `PermissionsPrintHigh`

Allows printing in full quality.

```foundation
fn PermissionsPrintHigh() i32
```

### `PermissionsToP`

Returns the number a file keeps for some permissions.

```foundation
fn PermissionsToP(flags i32) i32
```

### `RectEmpty`

Returns the rectangle nothing was added to.

```foundation
fn RectEmpty() Rect
```

### `RectOf`

Returns the rectangle between two corners in any order.

```foundation
fn RectOf(x1 f64, y1 f64, x2 f64, y2 f64) Rect
```

### `Rects`

Makes an empty list of rectangles.

```foundation
fn Rects() cells.List<Rect>
```

### `RedactionApply`

Removes what lies in the areas and paints them; the missing fill is black.

```foundation
fn RedactionApply(doc Document, page i32, areas cells.List<Rect>, fill cells.List<f64>, overlay String) RedactionReport
```

### `RedactionApplyMarked`

Removes everything that was marked.

```foundation
fn RedactionApplyMarked(doc Document) cells.List<RedactionReport>
```

### `RedactionFindText`

Finds the places of a page a pattern matches.

```foundation
fn RedactionFindText(doc Document, page i32, pattern gio.Regex) cells.List<Rect>
```

### `RedactionMark`

Marks an area to remove later.

```foundation
fn RedactionMark(doc Document, page i32, area Rect, overlay String, author String) Obj
```

### `SanitizerApply`

Removes hidden information; the bits are metadata, scripts, attachments, comments, hidden layers, hidden text,
form actions, external links, private data and bookmarks, from the lowest.

```foundation
fn SanitizerApply(doc Document, what i32) SanitizeReport
```

### `SanitizerInspect`

Counts the hidden information.

```foundation
fn SanitizerInspect(doc Document) SanitizeReport
```

### `SaveModeOf`

Returns the value with a number.

```foundation
fn SaveModeOf(value i32) SaveMode
```

### `ScansAddTextLayer`

Adds the recognized words under a scan and counts them.

```foundation
fn ScansAddTextLayer(doc Document, page i32, words cells.List<OcrWord>) i32
```

### `ScansCleanPage`

Cleans a scanned page and returns the angle that was corrected.

```foundation
fn ScansCleanPage(doc Document, page i32, options ScanOptions) Result<f64, values.Fault>
```

### `ScansFromImages`

Makes a document with a page for every image.

```foundation
fn ScansFromImages(paths cells.List<String>, pageWidth f64, pageHeight f64) Result<Document, values.Fault>
```

### `ScansHasTextLayer`

Tells whether a page has text.

```foundation
fn ScansHasTextLayer(doc Document, page i32) bool
```

### `ScansIsScanned`

Tells whether a page is a scan.

```foundation
fn ScansIsScanned(doc Document, page i32) bool
```

### `ScansMainImage`

Returns the scan that fills a page, or the missing record.

```foundation
fn ScansMainImage(doc Document, page i32) ImageInfo
```

### `ScansSkewAngle`

Returns how many degrees a scan is tilted by, between -6 and 6.

```foundation
fn ScansSkewAngle(source imaging.Raster) f64
```

### `SecurityHandlerCreateAes256`

Encrypts with AES-256 for a password to open and one to change the permissions.

```foundation
fn SecurityHandlerCreateAes256(userPassword String, ownerPassword String, permissions i32) SecurityHandler
```

### `SecurityHandlerCreatePubsec`

Encrypts for the certificates whose envelopes hold the seed.

```foundation
fn SecurityHandlerCreatePubsec(seed values.Octets, envelopes cells.List<values.Octets>, permissions i32) SecurityHandler
```

### `SecurityHandlerPubsecUnlocker`

Returns the function that opens documents encrypted for certificates.

```foundation
fn SecurityHandlerPubsecUnlocker() PubSecUnlock
```

### `Serialize`

Writes operators as a content stream.

```foundation
fn Serialize(ops cells.List<Op>) values.Octets
```

### `SetSecurityHandlerPubsecUnlocker`

Sets the function that opens documents encrypted for certificates.

```foundation
fn SetSecurityHandlerPubsecUnlocker(fresh PubSecUnlock) void
```

### `SeverityOf`

Returns the value with a number.

```foundation
fn SeverityOf(value i32) Severity
```

### `ShapeKindOf`

Returns the value with a number.

```foundation
fn ShapeKindOf(value i32) ShapeKind
```

### `SigningList`

Lists the signatures.

```foundation
fn SigningList(doc Document) cells.List<SignatureInfo>
```

### `SigningPrepare`

Writes the document with room for a signature.

```foundation
fn SigningPrepare(doc Document, request SignatureRequest) Result<PreparedSignature, values.Fault>
```

### `SigningRevision`

Returns the file as it was when it ended at a position.

```foundation
fn SigningRevision(data values.Octets, end i64) values.Octets
```

### `SigningSignedBytes`

Returns the bytes a signature covers.

```foundation
fn SigningSignedBytes(data values.Octets, range cells.List<i64>) values.Octets
```

### `StampsApplyHeaderFooter`

Writes headers and footers and counts the pages.

```foundation
fn StampsApplyHeaderFooter(doc Document, settings HeaderFooter) i32
```

### `StampsApplyWatermark`

Draws a watermark and counts the pages.

```foundation
fn StampsApplyWatermark(doc Document, mark Watermark) Result<i32, values.Fault>
```

