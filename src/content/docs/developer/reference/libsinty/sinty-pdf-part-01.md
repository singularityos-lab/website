---
title: sinty.pdf part 1 of 2
description: Public Foundation API of sinty.pdf, part 1 of 2, generated from the .fn sources.
sidebar:
  order: 33.333333333333336
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/pdf).

Part 1 of 2 of the sinty.pdf reference (250 declarations).

- [Package overview](/developer/reference/libsinty/sinty-pdf/)
- [Next part](/developer/reference/libsinty/sinty-pdf-part-02/)

## Types

### `AddedImage`

Holds an image object added from a file with its size in pixels.

```foundation
struct AddedImage
```

#### Fields

##### `Reference`

Holds the reference to the image object.

```foundation
Reference i32
```

##### `Width`

Holds the width in pixels.

```foundation
Width i32
```

##### `Height`

Holds the height in pixels.

```foundation
Height i32
```

### `AnnotationInfo`

Holds what a reader shows about one annotation.

```foundation
struct AnnotationInfo
```

Implements: `col.Cloner<AnnotationInfo>`.

#### Fields

##### `Page`

Holds the page index.

```foundation
Page i32
```

##### `Reference`

Holds the reference to the annotation.

```foundation
Reference i32
```

##### `Dictionary`

Holds the annotation dictionary.

```foundation
Dictionary i32
```

##### `Subtype`

Holds the annotation subtype, such as Highlight or Text.

```foundation
Subtype String
```

##### `Box`

Holds the rectangle on the page.

```foundation
Box Rect
```

##### `Author`

Holds the name of who wrote it.

```foundation
Author String
```

##### `Contents`

Holds the comment text.

```foundation
Contents String
```

##### `Subject`

Holds the subject line.

```foundation
Subject String
```

##### `Modified`

Holds the date of the last change, as the PDF writes it.

```foundation
Modified String
```

##### `Name`

Holds the unique name, or the icon name of a note.

```foundation
Name String
```

##### `ReplyTo`

Holds the object number of the annotation this replies to, or -1.

```foundation
ReplyTo i32
```

##### `Number`

Holds the object number of the annotation, which replies name.

```foundation
Number i32
```

##### `State`

Holds the review or marked state a reply sets.

```foundation
State String
```

##### `StateModel`

Holds the state model: Review or Marked.

```foundation
StateModel String
```

##### `HasColor`

Tells whether the annotation has a colour.

```foundation
HasColor bool
```

##### `Red`

Holds the red part of the colour.

```foundation
Red f64
```

##### `Green`

Holds the green part of the colour.

```foundation
Green f64
```

##### `Blue`

Holds the blue part of the colour.

```foundation
Blue f64
```

##### `Flags`

Holds the annotation flags.

```foundation
Flags i32
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) AnnotationInfo
```

##### `IsReply`

Tells whether the annotation answers another one.

```foundation
fn IsReply(self) bool
```

### `AttachmentInfo`

Holds one file a document carries, in its attachment list or behind a
page annotation.

```foundation
struct AttachmentInfo
```

Implements: `col.Cloner<AttachmentInfo>`.

#### Fields

##### `Name`

Holds the file name.

```foundation
Name String
```

##### `Description`

Holds the description.

```foundation
Description String
```

##### `Size`

Holds the size in bytes, or -1 when unknown.

```foundation
Size i32
```

##### `Page`

Holds the page of the annotation, or -1 for the attachment list.

```foundation
Page i32
```

##### `Spec`

Holds the file specification dictionary.

```foundation
Spec i32
```

##### `Annotation`

Holds the annotation reference, or -1.

```foundation
Annotation i32
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) AttachmentInfo
```

### `CMap`

Holds what a CMap stream says: code space ranges, the text each code
stands for, and the CID each code selects.

```foundation
struct CMap
```

#### Fields

##### `Cids`

Holds the CID each code selects.

```foundation
Cids CodeTable
```

##### `HasCidRanges`

Tells whether the CMap maps codes to CIDs.

```foundation
HasCidRanges bool
```

#### Methods

##### `CodeFor`

Returns the code whose text is a given text, or -1; with byteOnly,
only codes under 256 count.

```foundation
fn CodeFor(self, wanted String, byteOnly bool) i32
```

##### `CodeLength`

Returns how many bytes the code starting at a position takes.

```foundation
fn CodeLength(self, data num.Octets, position i32) i32
```

##### `HasUnicode`

Tells whether a code has a text.

```foundation
fn HasUnicode(self, code i32) bool
```

##### `Unicode`

Returns the text a code stands for, or empty.

```foundation
fn Unicode(self, code i32) String
```

### `Change`

Holds one difference between two documents.

```foundation
struct Change
```

Implements: `col.Cloner<Change>`.

#### Fields

##### `Kind`

Holds what changed.

```foundation
Kind ChangeKind
```

##### `PageA`

Holds the page in the first document, or -1.

```foundation
PageA i32
```

##### `PageB`

Holds the page in the second document, or -1.

```foundation
PageB i32
```

##### `OldText`

Holds the text as it was.

```foundation
OldText String
```

##### `NewText`

Holds the text as it is now.

```foundation
NewText String
```

##### `BoxesA`

Holds the boxes of the old words in the first document.

```foundation
BoxesA col.Vec<Rect>
```

##### `BoxesB`

Holds the boxes of the new words in the second document.

```foundation
BoxesB col.Vec<Rect>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) Change
```

### `CodeTable`

Maps character codes to numbers, densely for codes under 65536.

```foundation
struct CodeTable
```

#### Methods

##### `Codes`

Calls visit for every code in ascending order, dense codes first.

```foundation
fn Codes(self) num.Numbers
```

##### `Get`

Returns the value for a code, or -1 when there is none; values are
never negative.

```foundation
fn Get(self, code i32) f64
```

##### `Has`

Tells whether a code has a number.

```foundation
fn Has(self, code i32) bool
```

##### `Len`

Counts the codes that have a number.

```foundation
fn Len(self) i32
```

##### `Put`

Sets the number for a code.

```foundation
fn Put(&self, code i32, value f64) void
```

### `Codes`

Holds one character code read from a string and how many bytes it
took, as pairs in a list.

```foundation
struct Codes
```

#### Fields

##### `Values`

Holds the codes in order.

```foundation
Values num.Numbers
```

##### `Lengths`

Holds the bytes each code took.

```foundation
Lengths num.Numbers
```

#### Methods

##### `Code`

Returns a code.

```foundation
fn Code(self, index i32) i32
```

##### `Len`

Counts the codes.

```foundation
fn Len(self) i32
```

##### `Length`

Returns the bytes a code took.

```foundation
fn Length(self, index i32) i32
```

### `CompareResult`

Holds every difference found and how many of each kind.

```foundation
struct CompareResult
```

#### Fields

##### `Changes`

Holds the differences in reading order.

```foundation
Changes col.Vec<Change>
```

##### `InsertedWords`

Counts the words added.

```foundation
InsertedWords i32
```

##### `DeletedWords`

Counts the words removed.

```foundation
DeletedWords i32
```

##### `Replaced`

Counts the replacements.

```foundation
Replaced i32
```

##### `PagesAdded`

Counts the pages added.

```foundation
PagesAdded i32
```

##### `PagesRemoved`

Counts the pages removed.

```foundation
PagesRemoved i32
```

##### `PagesA`

Counts the pages of the first document.

```foundation
PagesA i32
```

##### `PagesB`

Counts the pages of the second document.

```foundation
PagesB i32
```

#### Methods

##### `Identical`

Tells whether no difference was found.

```foundation
fn Identical(self) bool
```

### `ComplianceIssue`

Holds one way a document breaks a standard such as PDF/A or PDF/X.

```foundation
struct ComplianceIssue
```

Implements: `col.Cloner<ComplianceIssue>`.

#### Fields

##### `Rule`

Holds the clause of the standard.

```foundation
Rule String
```

##### `Level`

Holds how much it matters.

```foundation
Level Severity
```

##### `Page`

Holds the page it is on, or -1 for the whole document.

```foundation
Page i32
```

##### `Message`

Describes the issue.

```foundation
Message String
```

##### `Fixable`

Tells whether a conversion can fix it.

```foundation
Fixable bool
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) ComplianceIssue
```

### `ContentStream`

Holds a content stream the interpreter read: the page itself or a form
it draws.

```foundation
struct ContentStream
```

#### Fields

##### `Number`

Holds the object number of a form, or -1 for the page.

```foundation
Number i32
```

##### `Stream`

Holds the form stream, or -1 for the page.

```foundation
Stream i32
```

##### `Operations`

Holds the operators.

```foundation
Operations Operations
```

##### `Resources`

Holds the resources the operators use.

```foundation
Resources i32
```

##### `Modified`

Tells whether the operators changed since reading.

```foundation
Modified bool
```

### `Conversion`

Holds the issues left after a conversion and the options the document
must be saved with to conform.

```foundation
struct Conversion
```

#### Fields

##### `Issues`

Holds what still breaks the standard.

```foundation
Issues col.Vec<ComplianceIssue>
```

##### `Save`

Holds how to save the converted document.

```foundation
Save SaveOptions
```

### `CsvRow`

Holds the cells of one CSV row.

```foundation
struct CsvRow
```

Implements: `col.Cloner<CsvRow>`.

#### Fields

##### `Cells`

Holds the cells in order.

```foundation
Cells col.Vec<String>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) CsvRow
```

### `DetectedField`

Holds a place on a page that looks like it wants a field.

```foundation
struct DetectedField
```

Implements: `col.Cloner<DetectedField>`.

#### Fields

##### `Kind`

Holds the kind of field it looks like.

```foundation
Kind FieldType
```

##### `Page`

Holds the page index.

```foundation
Page i32
```

##### `Box`

Holds the rectangle the field would take.

```foundation
Box Rect
```

##### `Name`

Holds a name read from the label next to it.

```foundation
Name String
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) DetectedField
```

### `Document`

Holds a PDF file: its bytes, the values read from it and the table
that says where each numbered object lives. Values are read when first
asked for; edits replace them and saving writes the result.

```foundation
struct Document
```

#### Fields

##### `Objects`

Holds every value read or made for this document.

```foundation
Objects Objects
```

##### `Trailer`

Holds the trailer dictionary.

```foundation
Trailer i32
```

##### `Version`

Holds the PDF version, such as 1.7.

```foundation
Version String
```

##### `Repaired`

Tells that the cross-reference table was rebuilt from a scan.

```foundation
Repaired bool
```

##### `Fonts`

Holds the fonts embedded for new text until the document is saved.

```foundation
Fonts FontRegistry
```

#### Methods

##### `Add`

Adds a value as a new indirect object and returns its number.

```foundation
fn Add(&self, value i32) i32
```

##### `AddReference`

Adds a value as a new indirect object and returns a reference to it.

```foundation
fn AddReference(&self, value i32) i32
```

##### `AppendPageContent`

Adds content after the page content, or before it with prepend; the
page content is wrapped in a saved graphics state when appending.

```foundation
fn AppendPageContent(&self, index i32, content num.Octets, prepend bool) void
```

##### `Catalog`

Returns the document catalog.

```foundation
fn Catalog(&self) i32
```

##### `Changed`

Tells whether an object differs from what was read.

```foundation
fn Changed(self, number i32) bool
```

##### `Data`

Returns the bytes the document was read from.

```foundation
fn Data(self) num.Octets
```

##### `Delete`

Marks an object as deleted.

```foundation
fn Delete(&self, number i32) void
```

##### `Deleted`

Tells whether an object was deleted.

```foundation
fn Deleted(self, number i32) bool
```

##### `Encrypted`

Tells whether the document is encrypted.

```foundation
fn Encrypted(self) bool
```

##### `Fetch`

Returns an object by number, reading it on first use; -1 when the
object is missing, deleted or unreadable.

```foundation
fn Fetch(&self, number i32) i32
```

##### `Generation`

Returns the generation of an object.

```foundation
fn Generation(self, number i32) i32
```

##### `HasChanges`

Tells whether anything changed since the document was read or saved.

```foundation
fn HasChanges(self) bool
```

##### `Info`

Returns the document information dictionary, making one if needed.

```foundation
fn Info(&self) i32
```

##### `InfoIfPresent`

Returns the information dictionary, or -1 when there is none.

```foundation
fn InfoIfPresent(&self) i32
```

##### `InvalidatePages`

Forgets the page list after the page tree changed.

```foundation
fn InvalidatePages(&self) void
```

##### `Known`

Tells whether the table has an entry for an object number.

```foundation
fn Known(self, number i32) bool
```

##### `LoadAll`

Reads every object.

```foundation
fn LoadAll(&self) void
```

##### `Lookup`

Returns the resolved value of a dictionary entry, or a null value.

```foundation
fn Lookup(&self, dictionary i32, key String) i32
```

##### `MakeStream`

Makes a stream holding content, compressed when that helps.

```foundation
fn MakeStream(&self, content num.Octets, compress bool) i32
```

##### `NextNumber`

Returns the smallest object number not in use.

```foundation
fn NextNumber(self) i32
```

##### `Numbers`

Returns the object numbers that have an entry.

```foundation
fn Numbers(self) num.Numbers
```

##### `OwnerAccess`

Tells whether the owner password or a certificate opened the document.

```foundation
fn OwnerAccess(self) bool
```

##### `Page`

Returns the dictionary of a page.

```foundation
fn Page(&self, index i32) i32
```

##### `PageAttribute`

Returns a page entry, looking up the page tree for inherited
ones.

```foundation
fn PageAttribute(&self, page i32, key String) i32
```

##### `PageBox`

Returns a page box as left, bottom, right and top, falling back to
the media box and then to US Letter.

```foundation
fn PageBox(&self, index i32, key String) num.Numbers
```

##### `PageContent`

Returns the decoded content of a page, its streams joined.

```foundation
fn PageContent(&self, index i32) num.Octets
```

##### `PageCount`

Counts the pages.

```foundation
fn PageCount(&self) i32
```

##### `PageNumberOf`

Returns the index of the page with an object number, or -1.

```foundation
fn PageNumberOf(&self, number i32) i32
```

##### `PageReferences`

Returns references to every page in order.

```foundation
fn PageReferences(&self) num.Numbers
```

##### `PageResources`

Returns the resources of a page; with create the page gets its own
copy of inherited ones or a new empty set.

```foundation
fn PageResources(&self, index i32, create bool) i32
```

##### `PageRotation`

Returns the page rotation in degrees from 0 to 270.

```foundation
fn PageRotation(&self, index i32) i32
```

##### `Permissions`

Returns the permission bits of an encrypted document, or all of them.

```foundation
fn Permissions(self) i32
```

##### `Protection`

Returns how the document is encrypted; the empty security when it is not.

```foundation
fn Protection(self) Security
```

##### `Reachable`

Returns the numbers of the objects reachable from the trailer.

```foundation
fn Reachable(&self) num.Numbers
```

##### `Replace`

Replaces the value of an object.

```foundation
fn Replace(&self, number i32, value i32) void
```

##### `Resolve`

Follows references to the value they name, giving up after 32.

```foundation
fn Resolve(&self, value i32) i32
```

##### `SetPageContent`

Replaces the content of a page.

```foundation
fn SetPageContent(&self, index i32, content num.Octets) void
```

##### `SetStreamData`

Replaces the data of a stream, compressed when that helps.

```foundation
fn SetStreamData(&self, stream i32, content num.Octets, compress bool) void
```

##### `StreamData`

Returns the decoded data of a stream, or no bytes.

```foundation
fn StreamData(&self, value i32) num.Octets
```

##### `SubArray`

Returns a dictionary entry that is an array, adding one if needed.

```foundation
fn SubArray(&self, parent i32, key String) i32
```

##### `SubDictionary`

Returns a dictionary entry that is a dictionary, adding one if needed.

```foundation
fn SubDictionary(&self, parent i32, key String) i32
```

##### `UnlockWithCertificate`

Opens a document encrypted for certificates; unlock receives the
recipient envelopes and returns the decrypted seed.

```foundation
fn UnlockWithCertificate(&self, unlock fn(Recipients) Result<num.Octets, String>) Result<void, PdfError>
```

### `EditResult`

Tells how a text edit went.

```foundation
struct EditResult
```

#### Fields

##### `Substituted`

Tells whether another font had to stand in for the original.

```foundation
Substituted bool
```

##### `FontFamily`

Holds the family of the font the new text is drawn with.

```foundation
FontFamily String
```

##### `Message`

Holds why the edit failed, or empty.

```foundation
Message String
```

### `EmbeddedFont`

Holds a font embedded for new text. The document owns its file.

```foundation
struct EmbeddedFont
```

#### Fields

##### `Ready`

Tells whether a font file was found and opened.

```foundation
Ready bool
```

##### `Slot`

Holds the place of the font in the document registry.

```foundation
Slot i32
```

##### `Reference`

Holds the reference to the font dictionary, filled in when the
document is saved.

```foundation
Reference i32
```

##### `PostScriptName`

Holds the PostScript name of the font.

```foundation
PostScriptName String
```

##### `Cff`

Tells whether the glyphs are CFF outlines.

```foundation
Cff bool
```

##### `Ascent`

Holds the ascent in glyph units.

```foundation
Ascent f64
```

##### `Descent`

Holds the descent in glyph units.

```foundation
Descent f64
```

##### `CapHeight`

Holds the height of capital letters in glyph units.

```foundation
CapHeight f64
```

##### `Box`

Holds the box every glyph fits in.

```foundation
Box num.Numbers
```

##### `Path`

Holds the path of the font file.

```foundation
Path String
```

#### Methods

##### `Advance`

Returns the advance of a character in thousandths of an em.

```foundation
fn Advance(self, character i32) f64
```

##### `Covers`

Tells whether the font draws every visible character of a text.

```foundation
fn Covers(self, value String) bool
```

##### `Encode`

Writes text as two-byte glyph numbers, recording the glyphs used.

```foundation
fn Encode(self, &document Document, value String) num.Octets
```

##### `Family`

Returns the family name of the font file, or its PostScript name.

```foundation
fn Family(self) String
```

##### `Hex`

Writes text as a hex string operand.

```foundation
fn Hex(self, &document Document, value String) String
```

##### `Measure`

Returns the width of a text at a size.

```foundation
fn Measure(self, value String, size f64) f64
```

### `EncodedText`

Holds text written in a font's codes.

```foundation
struct EncodedText
```

#### Fields

##### `Data`

Holds the encoded bytes.

```foundation
Data num.Octets
```

##### `Complete`

Tells whether every character had a code.

```foundation
Complete bool
```

### `ExtractedImage`

Holds the data of an image as a file and its extension.

```foundation
struct ExtractedImage
```

#### Fields

##### `Data`

Holds the file data.

```foundation
Data num.Octets
```

##### `Extension`

Holds the extension without a dot: jpg, jp2 or png.

```foundation
Extension String
```

### `FieldChanges`

Holds the properties SetFieldProperties changes; a None leaves one
as it is.

```foundation
struct FieldChanges
```

#### Fields

##### `Name`

Holds a new name.

```foundation
Name Option<String>
```

##### `Tooltip`

Holds a new tooltip; an empty one removes it.

```foundation
Tooltip Option<String>
```

##### `Required`

Holds whether the field must be filled in.

```foundation
Required Option<bool>
```

##### `ReadOnly`

Holds whether the field cannot be changed.

```foundation
ReadOnly Option<bool>
```

##### `Multiline`

Holds whether a text field takes several lines.

```foundation
Multiline Option<bool>
```

##### `MaxLen`

Holds the most characters: above 0 sets it, 0 removes it, below 0
leaves it.

```foundation
MaxLen i32
```

##### `Options`

Holds new choices.

```foundation
Options Option<col.Vec<String>>
```

### `FieldInfo`

Holds what a form field is and what it holds.

```foundation
struct FieldInfo
```

Implements: `col.Cloner<FieldInfo>`.

#### Fields

##### `Name`

Holds the full name, parts joined with dots.

```foundation
Name String
```

##### `Partial`

Holds the last part of the name.

```foundation
Partial String
```

##### `Kind`

Holds the kind of field.

```foundation
Kind FieldType
```

##### `Value`

Holds the value; list fields with several choices join them with
new lines.

```foundation
Value String
```

##### `DefaultValue`

Holds the value a reset goes back to.

```foundation
DefaultValue String
```

##### `Options`

Holds the values a choice field offers.

```foundation
Options col.Vec<String>
```

##### `OptionLabels`

Holds the label shown for each option.

```foundation
OptionLabels col.Vec<String>
```

##### `Reference`

Holds the reference to the field.

```foundation
Reference i32
```

##### `Dictionary`

Holds the field dictionary.

```foundation
Dictionary i32
```

##### `Widgets`

Holds the places the field shows.

```foundation
Widgets col.Vec<FieldWidget>
```

##### `Flags`

Holds the field flags.

```foundation
Flags i32
```

##### `MaxLen`

Holds the most characters a text field takes, or 0.

```foundation
MaxLen i32
```

##### `Quadding`

Holds the alignment: 0 left, 1 centred, 2 right.

```foundation
Quadding i32
```

##### `Look`

Holds the default appearance operators.

```foundation
Look String
```

##### `Tooltip`

Holds the description shown as a tooltip.

```foundation
Tooltip String
```

##### `FormatScript`

Holds the format script.

```foundation
FormatScript String
```

##### `CalculateScript`

Holds the calculate script.

```foundation
CalculateScript String
```

##### `ValidateScript`

Holds the validate script.

```foundation
ValidateScript String
```

##### `KeystrokeScript`

Holds the keystroke script.

```foundation
KeystrokeScript String
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) FieldInfo
```

##### `Comb`

Tells whether a text field spreads its characters over equal cells.

```foundation
fn Comb(self) bool
```

##### `EditableCombo`

Tells whether a combo box also takes typed values.

```foundation
fn EditableCombo(self) bool
```

##### `MultiSelect`

Tells whether a list takes several choices.

```foundation
fn MultiSelect(self) bool
```

##### `Multiline`

Tells whether a text field takes several lines.

```foundation
fn Multiline(self) bool
```

##### `Password`

Tells whether a text field hides what is typed.

```foundation
fn Password(self) bool
```

##### `ReadOnly`

Tells whether the field cannot be changed.

```foundation
fn ReadOnly(self) bool
```

##### `Required`

Tells whether the field must be filled in.

```foundation
fn Required(self) bool
```

### `FieldLook`

Holds the font, size and colour a default appearance string sets.

```foundation
struct FieldLook
```

#### Fields

##### `Font`

Holds the font resource name.

```foundation
Font String
```

##### `Size`

Holds the size, 0 meaning fit the field.

```foundation
Size f64
```

##### `Red`

Holds the red part of the colour.

```foundation
Red f64
```

##### `Green`

Holds the green part of the colour.

```foundation
Green f64
```

##### `Blue`

Holds the blue part of the colour.

```foundation
Blue f64
```

### `FieldWidget`

Holds one place on a page where a field shows.

```foundation
struct FieldWidget
```

Implements: `col.Cloner<FieldWidget>`.

#### Fields

##### `Page`

Holds the page index, or -1 when the widget is on no page.

```foundation
Page i32
```

##### `Box`

Holds the rectangle on the page.

```foundation
Box Rect
```

##### `Reference`

Holds the reference to the widget annotation.

```foundation
Reference i32
```

##### `Dictionary`

Holds the widget dictionary.

```foundation
Dictionary i32
```

##### `OnState`

Holds the name of the on appearance of a check box or radio button.

```foundation
OnState String
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) FieldWidget
```

### `FontFile`

Holds an OpenType or TrueType font program, read with HarfBuzz. Its
owner frees it with Close.

```foundation
struct FontFile
```

#### Methods

##### `Advance`

Returns the advance of a glyph in font units.

```foundation
fn Advance(self, glyph u32) i32
```

##### `Close`

Frees the font program; copies of this value must not be used
afterwards.

```foundation
fn Close(&self) void
```

##### `Data`

Returns the whole font program.

```foundation
fn Data(self) num.Octets
```

##### `Family`

Returns the family name the font file gives, or empty.

```foundation
fn Family(self) String
```

##### `Glyph`

Returns the glyph for a character, or 0 when the font lacks it.

```foundation
fn Glyph(self, code u32) u32
```

##### `IsCff`

Tells whether the outlines are CFF rather than TrueType.

```foundation
fn IsCff(self) bool
```

##### `Metric`

Returns a metric in font units: 0 ascent, 1 descent, 2 cap height,
then the bounding box left, bottom, right and top.

```foundation
fn Metric(self, which i32) i32
```

##### `PostScriptName`

Returns the PostScript name with characters PDF names forbid
removed.

```foundation
fn PostScriptName(self) String
```

##### `Ready`

Tells whether a font program was read.

```foundation
fn Ready(self) bool
```

##### `Subset`

Returns the font program with only the given glyphs, keeping glyph
numbers, or an empty run when HarfBuzz cannot subset it.

```foundation
fn Subset(self, glyphs num.Numbers) num.Octets
```

##### `Upem`

Returns the font units per em.

```foundation
fn Upem(self) i32
```

### `FontInfo`

Holds what is known about a font a page uses, for reading its text and
widths and for writing new text with it.

```foundation
struct FontInfo
```

Implements: `col.Cloner<FontInfo>`.

#### Fields

##### `ResourceName`

Holds the name the page resources give the font.

```foundation
ResourceName String
```

##### `Subtype`

Holds the font subtype, such as Type1 or Type0.

```foundation
Subtype String
```

##### `BaseFont`

Holds the PostScript name of the font.

```foundation
BaseFont String
```

##### `IsCid`

Tells whether the font uses multi-byte CID codes.

```foundation
IsCid bool
```

##### `IsType3`

Tells whether glyphs are drawn by content streams.

```foundation
IsType3 bool
```

##### `Embedded`

Tells whether the font file is in the document.

```foundation
Embedded bool
```

##### `Subset`

Tells whether the embedded font holds only some glyphs.

```foundation
Subset bool
```

##### `Symbolic`

Tells whether the font uses its own character set.

```foundation
Symbolic bool
```

##### `HasEncoding`

Tells whether Encoding holds a CMap.

```foundation
HasEncoding bool
```

##### `Encoding`

Holds the CMap a CID font reads codes with.

```foundation
Encoding CMap
```

##### `Identity`

Tells whether codes are two byte CIDs as they are.

```foundation
Identity bool
```

##### `HasToUnicode`

Tells whether ToUnicode holds a CMap.

```foundation
HasToUnicode bool
```

##### `ToUnicode`

Holds the text each code stands for.

```foundation
ToUnicode CMap
```

##### `Widths`

Holds the width of each code in glyph units.

```foundation
Widths CodeTable
```

##### `DefaultWidth`

Holds the width of CIDs with no own width.

```foundation
DefaultWidth f64
```

##### `MissingWidth`

Holds the width of codes with no own width.

```foundation
MissingWidth f64
```

##### `Ascent`

Holds how far glyphs reach above the baseline.

```foundation
Ascent f64
```

##### `Descent`

Holds how far glyphs reach below the baseline.

```foundation
Descent f64
```

##### `FontMatrix`

Holds the matrix from glyph space to text space.

```foundation
FontMatrix num.Numbers
```

##### `Dictionary`

Holds the font dictionary.

```foundation
Dictionary i32
```

#### Methods

##### `CidFor`

Returns the CID a code selects.

```foundation
fn CidFor(self, code i32) i32
```

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) FontInfo
```

##### `Close`

Frees the font programs this font opened.

```foundation
fn Close(&self) void
```

##### `Decode`

Splits a string operand into character codes.

```foundation
fn Decode(self, data num.Octets) Codes
```

##### `Encode`

Writes text in this font's codes; Complete tells whether every
character could be written.

```foundation
fn Encode(self, value String) EncodedText
```

##### `EncodeCharacter`

Returns the code that writes a character, or -1.

```foundation
fn EncodeCharacter(self, character i32) i32
```

##### `FamilyHint`

Returns a fontconfig pattern for an installed font that looks like
this one.

```foundation
fn FamilyHint(self) String
```

##### `HasGlyph`

Tells whether the font can draw a character, which subset fonts
often cannot.

```foundation
fn HasGlyph(self, character i32) bool
```

##### `Unicode`

Returns the text a code stands for, or empty.

```foundation
fn Unicode(self, code i32) String
```

##### `Width`

Returns the advance of a code in thousandths of an em.

```foundation
fn Width(self, code i32) f64
```

### `FontMatch`

Holds the file fontconfig picked for a pattern.

```foundation
struct FontMatch
```

#### Fields

##### `Path`

Holds the path of the font file.

```foundation
Path String
```

##### `Index`

Holds the face index inside the file.

```foundation
Index i32
```

### `FontRegistry`

Keeps the fonts a document embeds while it is edited: their files and
the glyphs written with them, until FinishFonts writes them out.

```foundation
struct FontRegistry
```

#### Methods

##### `Len`

Counts the fonts embedded so far.

```foundation
fn Len(self) i32
```

##### `Use`

Records that a glyph was written with a font, once.

```foundation
fn Use(&self, slot i32, glyph u32, character i32) void
```

### `Glyph`

Holds one character drawn by a text operator.

```foundation
struct Glyph
```

Implements: `col.Cloner<Glyph>`.

#### Fields

##### `Element`

Holds the position of the string in a TJ array, or 0.

```foundation
Element i32
```

##### `Offset`

Holds the byte offset of the code in its string.

```foundation
Offset i32
```

##### `Length`

Holds how many bytes the code took in the string.

```foundation
Length i32
```

##### `Code`

Holds the character code.

```foundation
Code i32
```

##### `Text`

Holds the text the code stands for.

```foundation
Text String
```

##### `Box`

Holds the box the glyph covers on the page.

```foundation
Box Rect
```

##### `Width`

Holds the width in text space units.

```foundation
Width f64
```

##### `Advance`

Holds how far the next glyph starts, spacing included.

```foundation
Advance f64
```

##### `Space`

Tells whether the glyph is a space.

```foundation
Space bool
```

##### `OriginX`

Holds the horizontal page position of its origin.

```foundation
OriginX f64
```

##### `OriginY`

Holds the vertical page position of its origin.

```foundation
OriginY f64
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) Glyph
```

### `HeaderFooter`

Describes headers, footers and Bates numbers to print on pages. Each
text may hold the fields <<page>>, <<pages>>, <<date>>, <<time>>,
<<bates>> and <<file>>.

```foundation
struct HeaderFooter
```

#### Fields

##### `TopLeft`

Holds the text at the top left.

```foundation
TopLeft String
```

##### `TopCenter`

Holds the text at the top centre.

```foundation
TopCenter String
```

##### `TopRight`

Holds the text at the top right.

```foundation
TopRight String
```

##### `BottomLeft`

Holds the text at the bottom left.

```foundation
BottomLeft String
```

##### `BottomCenter`

Holds the text at the bottom centre.

```foundation
BottomCenter String
```

##### `BottomRight`

Holds the text at the bottom right.

```foundation
BottomRight String
```

##### `Family`

Holds the font pattern.

```foundation
Family String
```

##### `Size`

Holds the font size.

```foundation
Size f64
```

##### `Red`

Holds the red part of the colour.

```foundation
Red f64
```

##### `Green`

Holds the green part of the colour.

```foundation
Green f64
```

##### `Blue`

Holds the blue part of the colour.

```foundation
Blue f64
```

##### `MarginX`

Holds the distance from the left and right edges.

```foundation
MarginX f64
```

##### `MarginY`

Holds the distance from the top and bottom edges.

```foundation
MarginY f64
```

##### `FirstPage`

Holds the first page index.

```foundation
FirstPage i32
```

##### `LastPage`

Holds the last page index, or -1 for the last page.

```foundation
LastPage i32
```

##### `StartNumber`

Holds the number the first page shows.

```foundation
StartNumber i32
```

##### `BatesPrefix`

Holds the text before a Bates number.

```foundation
BatesPrefix String
```

##### `BatesSuffix`

Holds the text after a Bates number.

```foundation
BatesSuffix String
```

##### `BatesDigits`

Holds the digits a Bates number is padded to.

```foundation
BatesDigits i32
```

##### `BatesStart`

Holds the first Bates number.

```foundation
BatesStart i32
```

##### `FileName`

Holds the file name the <<file>> field shows.

```foundation
FileName String
```

### `HiddenInfo`

Chooses which kinds of hidden information Sanitize removes.

```foundation
struct HiddenInfo
```

#### Fields

##### `Metadata`

Selects the document information and XMP metadata.

```foundation
Metadata bool
```

##### `JavaScript`

Selects document and form scripts.

```foundation
JavaScript bool
```

##### `Attachments`

Selects embedded files.

```foundation
Attachments bool
```

##### `Comments`

Selects comments and their popups.

```foundation
Comments bool
```

##### `HiddenLayers`

Selects layers that are switched off.

```foundation
HiddenLayers bool
```

##### `HiddenText`

Selects invisible text, such as an OCR layer.

```foundation
HiddenText bool
```

##### `FormActions`

Selects actions that run, launch or submit something.

```foundation
FormActions bool
```

##### `ExternalLinks`

Selects links to web pages and other files.

```foundation
ExternalLinks bool
```

##### `PrivateData`

Selects application data, thumbnails and templates.

```foundation
PrivateData bool
```

##### `Bookmarks`

Selects bookmarks.

```foundation
Bookmarks bool
```

### `ImageInfo`

Describes one image a page draws.

```foundation
struct ImageInfo
```

Implements: `col.Cloner<ImageInfo>`.

#### Fields

##### `Page`

Holds the page index.

```foundation
Page i32
```

##### `Item`

Holds the content item that draws the image.

```foundation
Item Item
```

##### `Name`

Holds the resource name of an image object, or empty for an inline
image.

```foundation
Name String
```

##### `XObject`

Holds the image object as found in the resources, or -1.

```foundation
XObject i32
```

##### `PixelWidth`

Holds the width in pixels.

```foundation
PixelWidth i32
```

##### `PixelHeight`

Holds the height in pixels.

```foundation
PixelHeight i32
```

##### `Filter`

Holds the last filter of the image data, such as DCTDecode.

```foundation
Filter String
```

##### `DpiX`

Holds the horizontal resolution on the page in dots per inch.

```foundation
DpiX f64
```

##### `DpiY`

Holds the vertical resolution on the page in dots per inch.

```foundation
DpiY f64
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) ImageInfo
```

### `Interpreter`

Runs the operators of a page and records what each one draws, where,
and with which font, so text can be read, found and changed.

```foundation
struct Interpreter
```

#### Fields

##### `Page`

Holds the page index last read.

```foundation
Page i32
```

##### `Items`

Holds what the page draws, in drawing order.

```foundation
Items col.Vec<Item>
```

#### Methods

##### `Close`

Frees the font programs read for this page.

```foundation
fn Close(&self) void
```

##### `CommitForms`

Writes back the forms whose operators were changed.

```foundation
fn CommitForms(&self, &document Document) void
```

##### `ContentCount`

Counts the content streams: the page and the forms it draws.

```foundation
fn ContentCount(self) i32
```

##### `FontAt`

Returns a copy of a font the page uses.

```foundation
fn FontAt(self, index i32) FontInfo
```

##### `FontCount`

Counts the fonts read so far.

```foundation
fn FontCount(self) i32
```

##### `FontNamed`

Returns the font a resource name selects, reading it once.

```foundation
fn FontNamed(&self, &document Document, resources i32, name String, content i32) i32
```

##### `PageFont`

Returns the font a resource name selects in the page resources.

```foundation
fn PageFont(&self, &document Document, name String) i32
```

##### `PageText`

Returns the text of the page in reading order of its operators,
with line breaks and spaces where glyphs jump.

```foundation
fn PageText(self) String
```

##### `PutContent`

Gives back a content stream taken with TakeContent.

```foundation
fn PutContent(&self, index i32, $content ContentStream) void
```

##### `RunOperations`

Reads a list of operators with given resources as if they were a
page.

```foundation
fn RunOperations(&self, &document Document, $list Operations, resources i32) void
```

##### `RunPage`

Reads the content of a page.

```foundation
fn RunPage(&self, &document Document, index i32) void
```

##### `TakeContent`

Moves a content stream out to read or change it; PutContent must
give it back.

```foundation
fn TakeContent(&self, index i32) ContentStream
```

### `Item`

Holds one thing a page draws: a run of text, an image, a filled or
stroked path, or a shading.

```foundation
struct Item
```

Implements: `col.Cloner<Item>`.

#### Fields

##### `Kind`

Holds what the item is.

```foundation
Kind ItemKind
```

##### `Operation`

Holds the operator that draws it.

```foundation
Operation i32
```

##### `Start`

Holds the first operator of a path.

```foundation
Start i32
```

##### `Content`

Holds the content it lives in: 0 for the page, more for a form.

```foundation
Content i32
```

##### `Box`

Holds the box it covers on the page.

```foundation
Box Rect
```

##### `XObject`

Holds the resource name of a drawn picture.

```foundation
XObject String
```

##### `Font`

Holds the font in the interpreter, or -1.

```foundation
Font i32
```

##### `FontSize`

Holds the font size of a text item.

```foundation
FontSize f64
```

##### `RenderMode`

Holds the text render mode; 3 is invisible.

```foundation
RenderMode i32
```

##### `Ctm`

Holds the transformation matrix in effect.

```foundation
Ctm Matrix
```

##### `TextMatrix`

Holds the text matrix at the start of a text item.

```foundation
TextMatrix Matrix
```

##### `CharSpacing`

Holds the extra space after each character.

```foundation
CharSpacing f64
```

##### `WordSpacing`

Holds the extra space after each space.

```foundation
WordSpacing f64
```

##### `HorizontalScale`

Holds the horizontal scale in percent.

```foundation
HorizontalScale f64
```

##### `Rise`

Holds the text rise.

```foundation
Rise f64
```

##### `Red`

Holds the red part of the fill colour.

```foundation
Red f64
```

##### `Green`

Holds the green part of the fill colour.

```foundation
Green f64
```

##### `Blue`

Holds the blue part of the fill colour.

```foundation
Blue f64
```

##### `Block`

Holds the text block the item belongs to, or -1.

```foundation
Block i32
```

##### `Top`

Holds the page operator that leads to it through forms.

```foundation
Top i32
```

##### `Mcid`

Holds the marked content id it sits in, or -1.

```foundation
Mcid i32
```

##### `Artifact`

Tells whether it sits in an artifact, such as a header.

```foundation
Artifact bool
```

##### `Glyphs`

Holds the glyphs of a text item.

```foundation
Glyphs col.Vec<Glyph>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) Item
```

##### `Text`

Returns the text of a text item.

```foundation
fn Text(self) String
```

### `JpegHeader`

Holds what the header of a JPEG file tells.

```foundation
struct JpegHeader
```

#### Fields

##### `Width`

Holds the width in pixels.

```foundation
Width i32
```

##### `Height`

Holds the height in pixels.

```foundation
Height i32
```

##### `Components`

Holds 1 for grey, 3 for colour, 4 for CMYK.

```foundation
Components i32
```

##### `Adobe`

Tells whether an Adobe marker inverts CMYK values.

```foundation
Adobe bool
```

### `Lexer`

Reads PDF tokens and values out of part of a byte run.

```foundation
struct Lexer
```

#### Fields

##### `Position`

Holds the next byte to read.

```foundation
Position i32
```

##### `End`

Holds the byte after the last one to read.

```foundation
End i32
```

#### Methods

##### `AtEnd`

Tells whether the whole part was read.

```foundation
fn AtEnd(self) bool
```

##### `Parse`

Reads one value into a set of values.

```foundation
fn Parse(&self, data num.Octets, &objects Objects) Result<i32, PdfError>
```

##### `PeekWord`

Reads the next bare word and goes back.

```foundation
fn PeekWord(&self, data num.Octets) String
```

##### `ReadHex`

Reads a hex string at its opening angle bracket.

```foundation
fn ReadHex(&self, data num.Octets) num.Octets
```

##### `ReadLiteral`

Reads a literal string at its opening parenthesis.

```foundation
fn ReadLiteral(&self, data num.Octets) num.Octets
```

##### `ReadName`

Reads a name after its slash, decoding #xx escapes.

```foundation
fn ReadName(&self, data num.Octets) String
```

##### `SkipSpace`

Skips white space and comments.

```foundation
fn SkipSpace(&self, data num.Octets) void
```

##### `Word`

Reads the next bare word.

```foundation
fn Word(&self, data num.Octets) String
```

### `Matrix`

Holds a PDF transformation matrix [a b c d e f].

```foundation
struct Matrix
```

#### Fields

##### `A`

Holds the horizontal scale part.

```foundation
A f64
```

##### `B`

Holds the vertical shear part.

```foundation
B f64
```

##### `C`

Holds the horizontal shear part.

```foundation
C f64
```

##### `D`

Holds the vertical scale part.

```foundation
D f64
```

##### `E`

Holds the horizontal move.

```foundation
E f64
```

##### `F`

Holds the vertical move.

```foundation
F f64
```

#### Methods

##### `ApplyRect`

Returns the bounds of a transformed rectangle.

```foundation
fn ApplyRect(self, left f64, bottom f64, right f64, top f64) Rect
```

##### `Inverse`

Returns the inverse, or the identity when there is none.

```foundation
fn Inverse(self) Matrix
```

##### `Multiply`

Returns this transformation followed by another.

```foundation
fn Multiply(self, other Matrix) Matrix
```

##### `ScaleX`

Returns how much the matrix stretches horizontally.

```foundation
fn ScaleX(self) f64
```

##### `ScaleY`

Returns how much the matrix stretches vertically.

```foundation
fn ScaleY(self) f64
```

##### `X`

Returns the horizontal position of a transformed point.

```foundation
fn X(self, x f64, y f64) f64
```

##### `Y`

Returns the vertical position of a transformed point.

```foundation
fn Y(self, x f64, y f64) f64
```

### `Merger`

Builds one document out of several, one after the other, with an
optional bookmark for each.

```foundation
struct Merger
```

#### Fields

##### `Document`

Holds the document being built.

```foundation
Document Document
```

#### Methods

##### `Add`

Appends every page of a document; an empty title adds no bookmark.

```foundation
fn Add(&self, &source Document, title String) void
```

##### `Finish`

Writes the bookmarks and returns the result.

```foundation
fn Finish(&self) void
```

### `NewField`

Describes a field to create.

```foundation
struct NewField
```

#### Fields

##### `Page`

Holds the page index.

```foundation
Page i32
```

##### `Kind`

Holds the kind of field.

```foundation
Kind FieldType
```

##### `Name`

Holds the name; radio buttons sharing a name form one group.

```foundation
Name String
```

##### `Box`

Holds the rectangle on the page.

```foundation
Box Rect
```

##### `Options`

Holds the choices, or the on state of a check box or radio button.

```foundation
Options col.Vec<String>
```

##### `Tooltip`

Holds the description shown as a tooltip.

```foundation
Tooltip String
```

##### `Flags`

Holds flags added to the ones the kind sets.

```foundation
Flags i32
```

### `NewText`

Holds where and how new text is drawn.

```foundation
struct NewText
```

#### Fields

##### `X`

Holds the left edge of the first baseline.

```foundation
X f64
```

##### `Y`

Holds the height of the first baseline.

```foundation
Y f64
```

##### `Value`

Holds the text; line breaks start new lines.

```foundation
Value String
```

##### `Family`

Holds a font pattern such as "serif:bold".

```foundation
Family String
```

##### `Size`

Holds the font size.

```foundation
Size f64
```

##### `Red`

Holds the red part of the colour, from 0 to 1.

```foundation
Red f64
```

##### `Green`

Holds the green part of the colour, from 0 to 1.

```foundation
Green f64
```

##### `Blue`

Holds the blue part of the colour, from 0 to 1.

```foundation
Blue f64
```

##### `Width`

Holds the width to wrap at, or 0 to keep lines as given.

```foundation
Width f64
```

### `Objects`

Holds PDF values in flat lists; a value is its position. Strings and
stream data live in one byte heap, names and keywords as texts, and
arrays and dictionaries as linked lists of their items.

```foundation
struct Objects
```

#### Methods

##### `Add`

Adds an item at the end of an array.

```foundation
fn Add(&self, list i32, value i32) void
```

##### `Array`

Makes an empty array.

```foundation
fn Array(&self) i32
```

##### `At`

Returns the item of an array at a position, or a null value.

```foundation
fn At(&self, value i32, position i32) i32
```

##### `Boolean`

Makes a boolean.

```foundation
fn Boolean(&self, value bool) i32
```

##### `BooleanOf`

Returns a boolean, or the fallback when the value is not one.

```foundation
fn BooleanOf(self, value i32, fallback bool) bool
```

##### `Clone`

Copies a value and everything inside it.

```foundation
fn Clone(&self, value i32) i32
```

##### `Count`

Counts the values ever made.

```foundation
fn Count(self) i32
```

##### `Data`

Copies out the bytes of a string or stream.

```foundation
fn Data(self, value i32) num.Octets
```

##### `DataAt`

Returns the byte at a position of a string or stream.

```foundation
fn DataAt(self, value i32, position i32) i32
```

##### `DataLength`

Counts the bytes of a string or stream.

```foundation
fn DataLength(self, value i32) i32
```

##### `Dictionary`

Makes an empty dictionary.

```foundation
fn Dictionary(&self) i32
```

##### `Get`

Returns the value of a dictionary entry, or -1 when it has none.

```foundation
fn Get(self, dictionary i32, key String) i32
```

##### `Has`

Tells whether a dictionary has an entry.

```foundation
fn Has(self, dictionary i32, key String) bool
```

##### `Integer`

Makes a whole number.

```foundation
fn Integer(&self, value i64) i32
```

##### `IntegerOf`

Returns a whole number, or the fallback when the value is not one.

```foundation
fn IntegerOf(self, value i32, fallback i32) i32
```

##### `Is`

Tells whether a value is of a kind.

```foundation
fn Is(self, value i32, kind Kind) bool
```

##### `IsDictionary`

Tells whether a value holds dictionary entries.

```foundation
fn IsDictionary(self, value i32) bool
```

##### `IsHex`

Tells whether a string is written in hex.

```foundation
fn IsHex(self, value i32) bool
```

##### `IsKeyword`

Tells whether a value is a keyword, and that keyword when wanted is
set.

```foundation
fn IsKeyword(self, value i32, wanted String) bool
```

##### `IsName`

Tells whether a value is a name, and that name when wanted is set.

```foundation
fn IsName(self, value i32, wanted String) bool
```

##### `IsNumber`

Tells whether a value is a number.

```foundation
fn IsNumber(self, value i32) bool
```

##### `Items`

Returns the items of an array in order.

```foundation
fn Items(self, value i32) num.Numbers
```

##### `Keys`

Returns the keys of a dictionary in written order.

```foundation
fn Keys(self, dictionary i32) col.Vec<String>
```

##### `Keyword`

Makes an operator or other bare keyword.

```foundation
fn Keyword(&self, value String) i32
```

##### `KindOf`

Returns what a value is.

```foundation
fn KindOf(self, value i32) Kind
```

##### `Len`

Counts the items of an array or the entries of a dictionary.

```foundation
fn Len(self, value i32) i32
```

##### `Name`

Makes a name, written without its slash.

```foundation
fn Name(&self, value String) i32
```

##### `Names`

Makes an array of names.

```foundation
fn Names(&self, values col.Vec<String>) i32
```

##### `Null`

Makes a null value.

```foundation
fn Null(&self) i32
```

##### `Number`

Makes a whole number when the value has no fraction, else a real.

```foundation
fn Number(&self, value f64) i32
```

##### `NumberOf`

Returns a number, or the fallback when the value is not one.

```foundation
fn NumberOf(self, value i32, fallback f64) f64
```

##### `Numbers`

Makes an array of numbers.

```foundation
fn Numbers(&self, values num.Numbers) i32
```

##### `Real`

Makes a real number.

```foundation
fn Real(&self, value f64) i32
```

##### `Reference`

Makes a reference to an indirect object.

```foundation
fn Reference(&self, number i32, generation i32) i32
```

##### `ReferenceGeneration`

Returns the generation of a reference.

```foundation
fn ReferenceGeneration(self, value i32) i32
```

##### `ReferenceNumber`

Returns the object number of a reference.

```foundation
fn ReferenceNumber(self, value i32) i32
```

##### `Remove`

Removes a dictionary entry.

```foundation
fn Remove(&self, dictionary i32, key String) void
```

##### `Retarget`

Points every reference to an object listed in table at the object
number the table gives for it; a table entry of 0 keeps the
reference. Returns how many references changed.

```foundation
fn Retarget(&self, table num.Numbers) i32
```

##### `Set`

Sets a dictionary entry, keeping its place when it exists.

```foundation
fn Set(&self, dictionary i32, key String, value i32) void
```

##### `SetData`

Replaces the data of a stream or string.

```foundation
fn SetData(&self, value i32, source num.Octets) void
```

##### `Stream`

Makes a stream with a dictionary, which it takes, and data.

```foundation
fn Stream(&self, dictionary i32, source num.Octets, from i32, amount i32) i32
```

##### `String`

Makes a string out of part of a byte run; hex says how to write it.

```foundation
fn String(&self, source num.Octets, from i32, amount i32, hex bool) i32
```

##### `Text`

Makes a string holding a text: plain bytes when it is ASCII, else
UTF-16BE with a byte order mark.

```foundation
fn Text(&self, value String) i32
```

##### `TextOf`

Returns the text of a name or string, decoding PDF text strings.

```foundation
fn TextOf(self, value i32) String
```

##### `ToText`

Returns a value written in PDF syntax.

```foundation
fn ToText(self, value i32) String
```

##### `WordOf`

Returns the name or keyword of a value, or an empty text.

```foundation
fn WordOf(self, value i32) String
```

##### `Write`

Writes a value in PDF syntax; a stream writes its dictionary only.

```foundation
fn Write(self, value i32, &out num.Octets) void
```

### `OcrWord`

Holds a word read from a scanned page and where it is on the page.

```foundation
struct OcrWord
```

Implements: `col.Cloner<OcrWord>`.

#### Fields

##### `Text`

Holds the text.

```foundation
Text String
```

##### `Box`

Holds the box on the page.

```foundation
Box Rect
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) OcrWord
```

### `Operations`

Holds the operators of a content stream. Operands live in Objects; an
operator is its position, and inline image data sits in one byte run.

```foundation
struct Operations
```

#### Fields

##### `Objects`

Holds the values the operands point to.

```foundation
Objects Objects
```

#### Methods

##### `Add`

Adds an operator with its operands.

```foundation
fn Add(&self, name String, operands num.Numbers) i32
```

##### `AddInline`

Adds an inline image with its dictionary and data.

```foundation
fn AddInline(&self, dictionary i32, data num.Octets, from i32, amount i32) i32
```

##### `Count`

Counts the operands of an operator.

```foundation
fn Count(self, index i32) i32
```

##### `InlineData`

Returns the data of an inline image operator.

```foundation
fn InlineData(self, index i32) num.Octets
```

##### `Insert`

Inserts an operator before the one at a position.

```foundation
fn Insert(&self, at i32, name String, operands num.Numbers) void
```

##### `Len`

Counts the operators.

```foundation
fn Len(self) i32
```

##### `Name`

Returns the name of an operator, such as Tj.

```foundation
fn Name(self, index i32) String
```

##### `Number`

Returns an operand as a number, or 0.

```foundation
fn Number(self, index i32, position i32) f64
```

##### `Operand`

Returns an operand, or -1 when there is none at that position.

```foundation
fn Operand(self, index i32, position i32) i32
```

##### `RemoveAt`

Removes the operator at a position.

```foundation
fn RemoveAt(&self, index i32) void
```

##### `Replace`

Replaces an operator and its operands, keeping its place.

```foundation
fn Replace(&self, index i32, name String, operands num.Numbers) void
```

##### `Serialize`

Writes every operator, skipping those marked in skipped.

```foundation
fn Serialize(self, skipped num.Numbers) num.Octets
```

##### `WriteOperation`

Writes one operator in content stream syntax.

```foundation
fn WriteOperation(self, index i32, &out num.Octets) void
```

### `OptimizeOptions`

Holds the choices for making a document smaller.

```foundation
struct OptimizeOptions
```

#### Fields

##### `ColorDpi`

Holds the resolution colour images are brought down to.

```foundation
ColorDpi i32
```

##### `JpegQuality`

Holds the JPEG quality of images brought down, from 1 to 100.

```foundation
JpegQuality i32
```

##### `Downsample`

Tells whether images above the resolution are brought down.

```foundation
Downsample bool
```

##### `Deduplicate`

Tells whether identical streams are stored once.

```foundation
Deduplicate bool
```

##### `Compress`

Tells whether streams are compressed.

```foundation
Compress bool
```

##### `ObjectStreams`

Tells whether small objects are packed into object streams.

```foundation
ObjectStreams bool
```

##### `RemoveMetadata`

Tells whether document information and XMP metadata are removed.

```foundation
RemoveMetadata bool
```

##### `RemoveThumbnails`

Tells whether page thumbnails are removed.

```foundation
RemoveThumbnails bool
```

##### `RecompressLzw`

Tells whether LZW streams are compressed again with Flate.

```foundation
RecompressLzw bool
```

### `OptimizeReport`

Tells what an optimization did.

```foundation
struct OptimizeReport
```

#### Fields

##### `Before`

Holds the size in bytes before.

```foundation
Before i32
```

##### `After`

Holds the size in bytes after.

```foundation
After i32
```

##### `ImagesResampled`

Counts the images brought down to a lower resolution.

```foundation
ImagesResampled i32
```

##### `DuplicatesMerged`

Counts the duplicate streams merged.

```foundation
DuplicatesMerged i32
```

##### `StreamsCompressed`

Counts the streams compressed again.

```foundation
StreamsCompressed i32
```

### `Optimized`

Holds a smaller copy of a document and what was done to get it.

```foundation
struct Optimized
```

#### Fields

##### `Data`

Holds the saved document.

```foundation
Data num.Octets
```

##### `Report`

Tells what was done.

```foundation
Report OptimizeReport
```

### `OutlineItem`

Holds one bookmark. A list of bookmarks is kept in reading order, each
with its depth: an item is the child of the closest earlier item one
level up.

```foundation
struct OutlineItem
```

Implements: `col.Cloner<OutlineItem>`.

#### Fields

##### `Title`

Holds the title.

```foundation
Title String
```

##### `Page`

Holds the page index, or -1 when the bookmark goes elsewhere.

```foundation
Page i32
```

##### `Top`

Holds the height to scroll to on the page, or -1.

```foundation
Top f64
```

##### `Uri`

Holds the link or file a bookmark opens instead of a page.

```foundation
Uri String
```

##### `Depth`

Holds the level, 0 for the top.

```foundation
Depth i32
```

##### `Open`

Tells whether its children show when the file opens.

```foundation
Open bool
```

##### `Bold`

Tells whether the title is bold.

```foundation
Bold bool
```

##### `Italic`

Tells whether the title is italic.

```foundation
Italic bool
```

##### `HasColor`

Tells whether the title has a colour.

```foundation
HasColor bool
```

##### `Red`

Holds the red part of the colour.

```foundation
Red f64
```

##### `Green`

Holds the green part of the colour.

```foundation
Green f64
```

##### `Blue`

Holds the blue part of the colour.

```foundation
Blue f64
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) OutlineItem
```

### `OutlineSplit`

Holds the parts of a split by bookmarks: page ranges and titles.

```foundation
struct OutlineSplit
```

#### Fields

##### `Ranges`

Holds first and last page index pairs.

```foundation
Ranges num.Numbers
```

##### `Titles`

Holds the title of each range.

```foundation
Titles col.Vec<String>
```

### `PageWords`

Holds the words of one page in reading order.

```foundation
struct PageWords
```

Implements: `col.Cloner<PageWords>`.

#### Fields

##### `Words`

Holds the words.

```foundation
Words col.Vec<Word>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) PageWords
```

### `PdfError`

Holds why reading or writing a PDF failed.

```foundation
struct PdfError
```

#### Fields

##### `Kind`

Holds what went wrong.

```foundation
Kind Failure
```

##### `Message`

Holds a description for logs.

```foundation
Message String
```

### `PreparedSignature`

Holds a document saved with room for a signature, waiting for the
signature bytes.

```foundation
struct PreparedSignature
```

#### Fields

##### `Data`

Holds the whole file.

```foundation
Data num.Octets
```

##### `ByteRange`

Holds the four byte range numbers: two runs that leave out the
signature.

```foundation
ByteRange num.Numbers
```

##### `ContentsOffset`

Holds where the hexadecimal signature starts.

```foundation
ContentsOffset i32
```

##### `ContentsLength`

Holds how many hexadecimal digits fit.

```foundation
ContentsLength i32
```

#### Methods

##### `Finish`

Writes the signature into its place and returns the signed file.

```foundation
fn Finish(&self, signature num.Octets) Result<num.Octets, PdfError>
```

##### `SignedBytes`

Returns the bytes the signature must cover.

```foundation
fn SignedBytes(self) num.Octets
```

### `Recipients`

Holds the recipient envelopes of a certificate-encrypted document, one
after the other in one run.

```foundation
struct Recipients
```

#### Fields

##### `Data`

Holds every envelope, one after the other.

```foundation
Data num.Octets
```

##### `Lengths`

Holds the length of each envelope.

```foundation
Lengths num.Numbers
```

#### Methods

##### `Add`

Adds an envelope.

```foundation
fn Add(&self, envelope num.Octets) void
```

##### `At`

Copies out one envelope.

```foundation
fn At(self, index i32) num.Octets
```

##### `Len`

Counts the envelopes.

```foundation
fn Len(self) i32
```

### `Rect`

Holds a rectangle by its lower left and upper right corners.

```foundation
struct Rect
```

Implements: `col.Cloner<Rect>`.

#### Fields

##### `Left`

Holds the left edge.

```foundation
Left f64
```

##### `Bottom`

Holds the bottom edge.

```foundation
Bottom f64
```

##### `Right`

Holds the right edge.

```foundation
Right f64
```

##### `Top`

Holds the top edge.

```foundation
Top f64
```

#### Methods

##### `Add`

Grows the rectangle to hold a point.

```foundation
fn Add(&self, x f64, y f64) void
```

##### `CenterInside`

Tells whether the centre of this rectangle is inside another.

```foundation
fn CenterInside(self, other Rect) bool
```

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) Rect
```

##### `Contains`

Tells whether a point is inside.

```foundation
fn Contains(self, x f64, y f64) bool
```

##### `Height`

Returns the height.

```foundation
fn Height(self) f64
```

##### `Intersects`

Tells whether two rectangles overlap.

```foundation
fn Intersects(self, other Rect) bool
```

##### `IsEmpty`

Tells whether the rectangle holds no point.

```foundation
fn IsEmpty(self) bool
```

##### `Numbers`

Returns the corners as left, bottom, right and top.

```foundation
fn Numbers(self) num.Numbers
```

##### `OverlapRatio`

Returns the share of this rectangle that another covers.

```foundation
fn OverlapRatio(self, other Rect) f64
```

##### `Union`

Grows the rectangle to hold another.

```foundation
fn Union(&self, other Rect) void
```

##### `Width`

Returns the width.

```foundation
fn Width(self) f64
```

### `RedactionReport`

Tells what a redaction removed and whether anything is still visible
under the redacted areas.

```foundation
struct RedactionReport
```

Implements: `col.Cloner<RedactionReport>`.

#### Fields

##### `GlyphsRemoved`

Holds how many characters were removed.

```foundation
GlyphsRemoved i32
```

##### `ImagesRemoved`

Holds how many pictures were removed whole.

```foundation
ImagesRemoved i32
```

##### `ImagesCleaned`

Holds how many pictures were kept with the area painted black.

```foundation
ImagesCleaned i32
```

##### `PathsRemoved`

Holds how many drawn shapes were removed.

```foundation
PathsRemoved i32
```

##### `AnnotationsRemoved`

Holds how many annotations were removed.

```foundation
AnnotationsRemoved i32
```

##### `Verified`

Tells whether a second reading found nothing left in the areas.

```foundation
Verified bool
```

##### `Leftovers`

Describes what is still visible in the areas.

```foundation
Leftovers col.Vec<String>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) RedactionReport
```

### `SanitizeReport`

Counts what was found or removed, by kind.

```foundation
struct SanitizeReport
```

#### Fields

##### `Metadata`

Counts metadata entries.

```foundation
Metadata i32
```

##### `Scripts`

Counts scripts.

```foundation
Scripts i32
```

##### `Attachments`

Counts embedded files.

```foundation
Attachments i32
```

##### `Comments`

Counts comments.

```foundation
Comments i32
```

##### `Layers`

Counts hidden layers.

```foundation
Layers i32
```

##### `HiddenText`

Counts runs of invisible text.

```foundation
HiddenText i32
```

##### `Actions`

Counts actions.

```foundation
Actions i32
```

##### `Links`

Counts external links.

```foundation
Links i32
```

##### `PrivateData`

Counts pieces of private data.

```foundation
PrivateData i32
```

##### `Bookmarks`

Counts bookmarks.

```foundation
Bookmarks i32
```

#### Methods

##### `Total`

Adds every count up.

```foundation
fn Total(self) i32
```

### `SaveOptions`

Holds the choices for saving a document.

```foundation
struct SaveOptions
```

#### Fields

##### `Mode`

Holds how the file is written.

```foundation
Mode SaveMode
```

##### `CompressStreams`

Tells whether plain streams get compressed.

```foundation
CompressStreams bool
```

##### `GarbageCollect`

Tells whether unreachable objects are dropped.

```foundation
GarbageCollect bool
```

##### `KeepEncryption`

Tells whether an encrypted file stays encrypted.

```foundation
KeepEncryption bool
```

##### `RemoveSecurity`

Tells whether encryption is removed.

```foundation
RemoveSecurity bool
```

##### `NewSecurity`

Holds the handler a full save encrypts with when Encrypt is set.

```foundation
NewSecurity Security
```

##### `Encrypt`

Tells whether a full save encrypts with NewSecurity.

```foundation
Encrypt bool
```

##### `Version`

Holds the PDF version to write, or empty for the document's own.

```foundation
Version String
```

##### `DeflateLevel`

Holds the compression level, 1 to 9.

```foundation
DeflateLevel i32
```

### `ScanOptions`

Chooses how CleanScannedPage improves a scanned page.

```foundation
struct ScanOptions
```

#### Fields

##### `Deskew`

Tells whether the page is turned straight.

```foundation
Deskew bool
```

##### `Whiten`

Tells whether the paper is made white.

```foundation
Whiten bool
```

##### `RemoveBorders`

Tells whether dark borders left by the scanner are removed.

```foundation
RemoveBorders bool
```

##### `JpegQuality`

Holds the JPEG quality the cleaned image is stored with.

```foundation
JpegQuality i32
```

### `Script`

Runs the small part of JavaScript that form scripts use: if and else,
variables, event.value and event.rc, getField, arithmetic, comparison,
logic, Math and number conversions.

```foundation
struct Script
```

#### Fields

##### `EventValue`

Holds event.value as the script left it.

```foundation
EventValue ScriptValue
```

##### `EventRc`

Holds event.rc as the script left it.

```foundation
EventRc ScriptValue
```

#### Methods

##### `Run`

Runs the whole script; returns false when it used something not
handled or ran too long.

```foundation
fn Run(&self) bool
```

### `ScriptDate`

Holds a calendar date.

```foundation
struct ScriptDate
```

#### Fields

##### `Year`

Holds the year.

```foundation
Year i32
```

##### `Month`

Holds the month, from 1 to 12.

```foundation
Month i32
```

##### `Day`

Holds the day of the month.

```foundation
Day i32
```

### `ScriptValue`

Holds a value the form script language works with: a number or a text.

```foundation
struct ScriptValue
```

Implements: `col.Cloner<ScriptValue>`.

#### Fields

##### `IsText`

Tells whether the value is a text.

```foundation
IsText bool
```

##### `Number`

Holds the number, or the number the text reads as.

```foundation
Number f64
```

##### `Text`

Holds the text, or the number written out.

```foundation
Text String
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) ScriptValue
```

##### `Display`

Returns the value as a person reads it: whole numbers without a
decimal point.

```foundation
fn Display(self) String
```

##### `ToNumber`

Returns the value as a number; texts that are no number give 0.

```foundation
fn ToNumber(self) f64
```

##### `Truthy`

Tells whether the value counts as true.

```foundation
fn Truthy(self) bool
```

### `Security`

Holds the keys and rules of an encrypted document.

```foundation
struct Security
```

#### Fields

##### `Revision`

Holds the revision of the standard handler.

```foundation
Revision i32
```

##### `Version`

Holds the version of the encryption algorithm.

```foundation
Version i32
```

##### `KeyLength`

Holds the key length in bytes.

```foundation
KeyLength i32
```

##### `Permissions`

Holds the permission bits.

```foundation
Permissions i32
```

##### `EncryptMetadata`

Tells whether the metadata stream is encrypted too.

```foundation
EncryptMetadata bool
```

##### `OwnerAccess`

Tells whether the owner password opened the document.

```foundation
OwnerAccess bool
```

##### `PublicKey`

Tells whether the document is encrypted for certificates.

```foundation
PublicKey bool
```

##### `StreamMethod`

Holds the method streams use.

```foundation
StreamMethod CryptMethod
```

##### `StringMethod`

Holds the method strings use.

```foundation
StringMethod CryptMethod
```

##### `Recipients`

Holds the certificate envelopes.

```foundation
Recipients Recipients
```

#### Methods

##### `Authenticate`

Checks a password, as owner first, and keeps the file key.

```foundation
fn Authenticate(&self, password String) bool
```

##### `Copy`

Returns an independent copy of the handler.

```foundation
fn Copy(self) Security
```

##### `Decrypt`

Decrypts a string or stream of an object.

```foundation
fn Decrypt(self, data num.Octets, number i32, generation i32, text bool) num.Octets
```

##### `Encrypt`

Encrypts a string or stream of an object.

```foundation
fn Encrypt(self, data num.Octets, number i32, generation i32, text bool) num.Octets
```

##### `SetFirstId`

Replaces the first file identifier the keys are bound to.

```foundation
fn SetFirstId(&self, id num.Octets) void
```

##### `ToDictionary`

Writes the encryption dictionary.

```foundation
fn ToDictionary(self, &objects Objects) i32
```

### `SignatureInfo`

Holds what a signature in a document says.

```foundation
struct SignatureInfo
```

Implements: `col.Cloner<SignatureInfo>`.

#### Fields

##### `Field`

Holds the name of the signature field.

```foundation
Field String
```

##### `Signer`

Holds the name of the signer.

```foundation
Signer String
```

##### `Reason`

Holds the reason for signing.

```foundation
Reason String
```

##### `Location`

Holds where the document was signed.

```foundation
Location String
```

##### `Date`

Holds the signing date as the PDF writes it.

```foundation
Date String
```

##### `SubFilter`

Holds the signature format.

```foundation
SubFilter String
```

##### `ByteRange`

Holds the four byte range numbers.

```foundation
ByteRange num.Numbers
```

##### `Contents`

Holds the signature bytes without trailing padding.

```foundation
Contents num.Octets
```

##### `CoversWholeFile`

Tells whether the signature covers the file up to its end.

```foundation
CoversWholeFile bool
```

##### `RevisionEnd`

Holds where the signed revision ends.

```foundation
RevisionEnd i64
```

##### `IsTimestamp`

Tells whether this is a document time stamp.

```foundation
IsTimestamp bool
```

##### `Page`

Holds the page of the signature widget, or -1.

```foundation
Page i32
```

##### `Box`

Holds the rectangle of the signature widget.

```foundation
Box Rect
```

##### `Certification`

Tells whether this signature certifies the document.

```foundation
Certification bool
```

##### `DocMdp`

Holds the DocMDP permission level of a certification.

```foundation
DocMdp i32
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) SignatureInfo
```

### `SignatureRequest`

Describes a signature to add to a document.

```foundation
struct SignatureRequest
```

#### Fields

##### `FieldName`

Holds the name of the signature field to sign or make.

```foundation
FieldName String
```

##### `Page`

Holds the page of a new field, or -1 for the first page.

```foundation
Page i32
```

##### `Box`

Holds the rectangle of a new field; an empty one makes it invisible.

```foundation
Box Rect
```

##### `Signer`

Holds the name of the signer.

```foundation
Signer String
```

##### `Reason`

Holds the reason for signing.

```foundation
Reason String
```

##### `Location`

Holds where the document was signed.

```foundation
Location String
```

##### `Contact`

Holds how to reach the signer.

```foundation
Contact String
```

##### `SubFilter`

Holds the signature format, such as ETSI.CAdES.detached.

```foundation
SubFilter String
```

##### `Reserve`

Holds how many bytes are kept for the signature.

```foundation
Reserve i32
```

##### `TimestampOnly`

Tells whether this is a document time stamp rather than a signature.

```foundation
TimestampOnly bool
```

##### `AppearanceLines`

Holds the lines of text the visible signature shows.

```foundation
AppearanceLines col.Vec<String>
```

##### `HasPicture`

Tells whether Picture holds a picture for the visible signature.

```foundation
HasPicture bool
```

##### `Picture`

Holds a picture shown on the left of the visible signature.

```foundation
Picture imaging.Raster
```

##### `CertifyPermissions`

Holds the DocMDP permission level of a certification, or 0.

```foundation
CertifyPermissions i32
```

### `TagNode`

Holds one element of a document's structure tree.

```foundation
struct TagNode
```

Implements: `col.Cloner<TagNode>`.

#### Fields

##### `Reference`

Holds the reference to the element.

```foundation
Reference i32
```

##### `Dictionary`

Holds the element dictionary.

```foundation
Dictionary i32
```

##### `Role`

Holds the structure type, such as P, H1 or Figure.

```foundation
Role String
```

##### `Page`

Holds the page it sits on, or -1.

```foundation
Page i32
```

##### `Text`

Holds the text it marks.

```foundation
Text String
```

##### `Alt`

Holds its alternate text.

```foundation
Alt String
```

##### `Depth`

Holds how deep it sits in the tree.

```foundation
Depth i32
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) TagNode
```

### `Target`

Holds where a destination or action leads.

```foundation
struct Target
```

#### Fields

##### `Page`

Holds the page index, or -1.

```foundation
Page i32
```

##### `Top`

Holds the height on the page, or -1.

```foundation
Top f64
```

##### `Uri`

Holds a link or file, or nothing.

```foundation
Uri String
```

### `TextBlock`

Holds lines of text that read as one paragraph.

```foundation
struct TextBlock
```

Implements: `col.Cloner<TextBlock>`.

#### Fields

##### `Page`

Holds the page index.

```foundation
Page i32
```

##### `Box`

Holds the area the lines cover.

```foundation
Box Rect
```

##### `Lines`

Holds the lines from top to bottom.

```foundation
Lines col.Vec<TextLine>
```

##### `Size`

Holds the font size on the page.

```foundation
Size f64
```

##### `LineHeight`

Holds the distance between baselines.

```foundation
LineHeight f64
```

##### `Font`

Holds the font of the first item in the interpreter, or -1.

```foundation
Font i32
```

##### `Red`

Holds the red part of the fill colour, from 0 to 1.

```foundation
Red f64
```

##### `Green`

Holds the green part of the fill colour, from 0 to 1.

```foundation
Green f64
```

##### `Blue`

Holds the blue part of the fill colour, from 0 to 1.

```foundation
Blue f64
```

##### `InForm`

Tells whether some of the text is drawn by a form.

```foundation
InForm bool
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) TextBlock
```

##### `Items`

Returns copies of every item of every line.

```foundation
fn Items(self) col.Vec<Item>
```

##### `Text`

Returns the lines joined by line breaks.

```foundation
fn Text(self) String
```

### `TextLine`

Holds the text items that sit on one baseline next to each other.

```foundation
struct TextLine
```

Implements: `col.Cloner<TextLine>`.

#### Fields

##### `Items`

Holds the items in drawing order.

```foundation
Items col.Vec<Item>
```

##### `Box`

Holds the area the items cover.

```foundation
Box Rect
```

##### `Baseline`

Holds the height of the baseline.

```foundation
Baseline f64
```

##### `Size`

Holds the largest text height on the line.

```foundation
Size f64
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) TextLine
```

##### `Text`

Returns the text, with a space where glyphs leave a wide gap.

```foundation
fn Text(self) String
```

### `Watermark`

Describes a text or picture laid across pages.

```foundation
struct Watermark
```

#### Fields

##### `Text`

Holds the text, used when no picture is set.

```foundation
Text String
```

##### `ImagePath`

Holds the path of a JPEG or PNG picture, or nothing.

```foundation
ImagePath String
```

##### `Family`

Holds the font pattern.

```foundation
Family String
```

##### `Size`

Holds the font size.

```foundation
Size f64
```

##### `Red`

Holds the red part of the colour.

```foundation
Red f64
```

##### `Green`

Holds the green part of the colour.

```foundation
Green f64
```

##### `Blue`

Holds the blue part of the colour.

```foundation
Blue f64
```

##### `Opacity`

Holds the opacity, from 0 to 1.

```foundation
Opacity f64
```

##### `Rotation`

Holds the angle in degrees.

```foundation
Rotation f64
```

##### `Scale`

Holds the picture width as a share of the page width.

```foundation
Scale f64
```

##### `Behind`

Tells whether it goes under the page content.

```foundation
Behind bool
```

##### `FirstPage`

Holds the first page index.

```foundation
FirstPage i32
```

##### `LastPage`

Holds the last page index, or -1 for the last page.

```foundation
LastPage i32
```

### `Word`

Holds a word of a page and where it is.

```foundation
struct Word
```

Implements: `col.Cloner<Word>`.

#### Fields

##### `Text`

Holds the text.

```foundation
Text String
```

##### `Box`

Holds the box it covers on the page.

```foundation
Box Rect
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) Word
```

## Enums

### `ChangeKind`

Tells what changed between two documents.

```foundation
enum ChangeKind
```

#### Variants

##### `Inserted`

Means words were added.

```foundation
Inserted
```

##### `Deleted`

Means words were removed.

```foundation
Deleted
```

##### `Replaced`

Means words were replaced by others.

```foundation
Replaced
```

##### `PageAdded`

Means a page was added.

```foundation
PageAdded
```

##### `PageRemoved`

Means a page was removed.

```foundation
PageRemoved
```

### `CryptMethod`

Says how a security handler encrypts strings or streams.

```foundation
enum CryptMethod
```

#### Variants

##### `Plain`

Leaves data as it is.

```foundation
Plain
```

##### `Rc4`

Uses RC4.

```foundation
Rc4
```

##### `AesV2`

Uses AES with a 128 bit key.

```foundation
AesV2
```

##### `AesV3`

Uses AES with a 256 bit key.

```foundation
AesV3
```

### `Failure`

Says why reading a PDF failed.

```foundation
enum Failure
```

#### Variants

##### `Malformed`

Means the file breaks the PDF syntax.

```foundation
Malformed
```

##### `Unsupported`

Means the file uses something not handled.

```foundation
Unsupported
```

##### `Password`

Means the file needs a password.

```foundation
Password
```

##### `Failed`

Means an operation could not be done.

```foundation
Failed
```

### `FieldType`

Tells what kind of form field a field is.

```foundation
enum FieldType
```

#### Variants

##### `Text`

Takes typed text.

```foundation
Text
```

##### `Checkbox`

Is ticked or not.

```foundation
Checkbox
```

##### `Radio`

Picks one choice out of a group.

```foundation
Radio
```

##### `Pushbutton`

Runs an action and holds no value.

```foundation
Pushbutton
```

##### `Combo`

Picks one choice from a drop-down.

```foundation
Combo
```

##### `List`

Picks one or more choices from a list.

```foundation
List
```

##### `Signature`

Holds a digital signature.

```foundation
Signature
```

##### `Unknown`

Is of a kind this module does not know.

```foundation
Unknown
```

### `ItemKind`

Lists what a content item draws.

```foundation
enum ItemKind
```

#### Variants

##### `Text`

Is a run of text one operator shows.

```foundation
Text
```

##### `Image`

Is a picture.

```foundation
Image
```

##### `Path`

Is a filled or stroked path.

```foundation
Path
```

##### `Shading`

Is a shading painted over an area.

```foundation
Shading
```

### `Kind`

Says what a PDF value is.

```foundation
enum Kind
```

#### Variants

##### `Null`

Is the null object.

```foundation
Null
```

##### `Boolean`

Is true or false.

```foundation
Boolean
```

##### `Integer`

Is a whole number.

```foundation
Integer
```

##### `Real`

Is a number with decimals.

```foundation
Real
```

##### `Text`

Is a string.

```foundation
Text
```

##### `Name`

Is a name, such as /Type.

```foundation
Name
```

##### `Array`

Is an array.

```foundation
Array
```

##### `Dictionary`

Is a dictionary.

```foundation
Dictionary
```

##### `Stream`

Is a dictionary with data.

```foundation
Stream
```

##### `Reference`

Is a reference to a numbered object.

```foundation
Reference
```

##### `Keyword`

Is a bare keyword, such as a content operator.

```foundation
Keyword
```

### `SaveMode`

Says how a document is written.

```foundation
enum SaveMode
```

#### Variants

##### `Full`

Writes every object again with a new cross-reference table.

```foundation
Full
```

##### `Incremental`

Appends the changed objects after the original bytes.

```foundation
Incremental
```

##### `Compact`

Writes again with small objects packed into object streams.

```foundation
Compact
```

### `Severity`

Tells how much a compliance issue matters.

```foundation
enum Severity
```

#### Variants

##### `Error`

Breaks conformance.

```foundation
Error
```

##### `Warning`

May cause trouble in some workflows.

```foundation
Warning
```

##### `Information`

Is only worth knowing.

```foundation
Information
```

### `ShapeKind`

Lists the kinds of shape an annotation can draw.

```foundation
enum ShapeKind
```

#### Variants

##### `Rectangle`

Draws a rectangle.

```foundation
Rectangle
```

##### `Ellipse`

Draws an ellipse.

```foundation
Ellipse
```

##### `Line`

Draws a straight line.

```foundation
Line
```

##### `Arrow`

Draws a line with an arrow head at its end.

```foundation
Arrow
```

##### `Polygon`

Draws a closed shape through points.

```foundation
Polygon
```

##### `Polyline`

Draws an open line through points.

```foundation
Polyline
```

##### `Cloud`

Draws a closed shape with a cloudy border.

```foundation
Cloud
```

## Functions

### `AcroForm`

Returns the form dictionary, or -1 when the document has no form.

```foundation
fn AcroForm(&document Document) i32
```

### `AddAnnotation`

Adds an annotation to a page and returns a reference to it.

```foundation
fn AddAnnotation(&document Document, page i32, annotation i32) i32
```

### `AddAttachment`

Adds a file to the attachment list, numbering the name when it is
taken.

```foundation
fn AddAttachment(&document Document, filename String, data num.Octets, description String) void
```

### `AddFileAttachment`

Attaches a file to a page behind a pushpin icon.

```foundation
fn AddFileAttachment(&document Document, page i32, x f64, y f64, filename String, data num.Octets, author String, description String) i32
```

### `AddFreeText`

Places text in a box on the page.

```foundation
fn AddFreeText(&document Document, page i32, box Rect, value String, size f64, color num.Numbers, author String) i32
```

### `AddImage`

Draws an image object in a box on a page and returns its resource name.

```foundation
fn AddImage(&document Document, page i32, image i32, box Rect) String
```

### `AddImageStamp`

Places an image, such as a drawn signature, as a stamp.

```foundation
fn AddImageStamp(&document Document, page i32, box Rect, image i32, author String, contents String) i32
```

### `AddInk`

Draws freehand strokes. Points hold every stroke one after the other;
lengths hold how many numbers each stroke takes.

```foundation
fn AddInk(&document Document, page i32, points num.Numbers, lengths num.Numbers, color num.Numbers, width f64, opacity f64, author String) i32
```

### `AddLink`

Adds a link over a box to a web address, a file, or a page.

```foundation
fn AddLink(&document Document, page i32, box Rect, uri String, targetPage i32, targetTop f64, file String) i32
```

### `AddMarkup`

Marks text lines with a highlight, underline, strike out or squiggle.
Lines hold left, bottom, right and top for each line.

```foundation
fn AddMarkup(&document Document, page i32, subtype String, lines num.Numbers, color num.Numbers, opacity f64, author String, contents String) i32
```

### `AddNote`

Adds a sticky note with its top left corner at a point.

```foundation
fn AddNote(&document Document, page i32, x f64, y f64, value String, color num.Numbers, author String) i32
```

### `AddReply`

Adds a reply to an annotation.

```foundation
fn AddReply(&document Document, page i32, parent i32, value String, author String) i32
```

### `AddShape`

Draws a shape annotation through the given points: two corners for
rectangles and ellipses, two ends for lines, vertices otherwise. An
empty fill leaves the shape open.

```foundation
fn AddShape(&document Document, page i32, kind ShapeKind, points num.Numbers, color num.Numbers, fill num.Numbers, width f64, opacity f64, author String, contents String) i32
```

### `AddSrgbIntent`

Adds an sRGB output intent of a subtype, such as GTS_PDFA1.

```foundation
fn AddSrgbIntent(&document Document, subtype String) void
```

### `AddStamp`

Adds a rubber stamp with a label in a rounded frame.

```foundation
fn AddStamp(&document Document, page i32, box Rect, label String, color num.Numbers, author String) i32
```

### `AddText`

Draws new text on a page with an embedded installed font.

```foundation
fn AddText(&document Document, page i32, added NewText) EditResult
```

### `AddTextLayer`

Lays invisible text over a scanned page so it can be searched and
copied, each word stretched over its box. Returns how many words were
added.

```foundation
fn AddTextLayer(&document Document, page i32, words col.Vec<OcrWord>) i32
```

### `AesDecrypt`

Decrypts with AES in CBC mode; unpad removes valid PKCS#7 padding.

```foundation
fn AesDecrypt(key num.Octets, iv num.Octets, data num.Octets, unpad bool) num.Octets
```

### `AesEncrypt`

Encrypts with AES in CBC mode; pad adds PKCS#7 padding.

```foundation
fn AesEncrypt(key num.Octets, iv num.Octets, data num.Octets, pad bool) num.Octets
```

### `AllHiddenInfo`

Selects every kind of hidden information except bookmarks.

```foundation
fn AllHiddenInfo() HiddenInfo
```

### `Appearance`

Makes an appearance dictionary whose normal look is a form drawing the
given content in a box.

```foundation
fn Appearance(&document Document, box Rect, content String, resources i32) i32
```

### `ApplyHeaderFooter`

Prints headers and footers on a range of pages and returns how many
pages got one.

```foundation
fn ApplyHeaderFooter(&document Document, settings HeaderFooter) i32
```

### `ApplyMarkedRedactions`

Applies every Redact annotation in a document and returns one report
per page that had any.

```foundation
fn ApplyMarkedRedactions(&document Document) col.Vec<RedactionReport>
```

### `ApplyWatermark`

Lays a watermark across a range of pages and returns how many pages
got one.

```foundation
fn ApplyWatermark(&document Document, mark Watermark) Result<i32, PdfError>
```

### `ApplyXfaToAcroForm`

Copies the XFA values into the matching AcroForm fields and returns
how many were filled.

```foundation
fn ApplyXfaToAcroForm(&document Document) i32
```

### `Ascii85`

Decodes ASCII85Decode data.

```foundation
fn Ascii85(data num.Octets) num.Octets
```

### `AsciiHex`

Decodes ASCIIHexDecode data.

```foundation
fn AsciiHex(data num.Octets) num.Octets
```

### `AttachmentData`

Returns the bytes of an attached file.

```foundation
fn AttachmentData(&document Document, info AttachmentInfo) num.Octets
```

### `AutoTag`

Tags a document for accessibility: builds a structure tree with
headings, paragraphs and figures from the page layout, marks headers
and footers repeated across pages as artifacts, and sets the language
and title. Returns how many structure elements it made.

```foundation
fn AutoTag(&document Document, language String, title String) i32
```

### `BlankFont`

Makes a font that knows no codes, widths or program yet.

```foundation
fn BlankFont(name String) FontInfo
```

### `BlocksFrom`

Groups the text a page draws into paragraphs.

```foundation
fn BlocksFrom(interpreter Interpreter, page i32) col.Vec<TextBlock>
```

### `CheckPdfa`

Lists how a document breaks a PDF/A level such as 1b, 2b, 2u or 3b.

```foundation
fn CheckPdfa(&document Document, level String) col.Vec<ComplianceIssue>
```

### `CheckPdfua`

Lists how a document breaks PDF/UA-1.

```foundation
fn CheckPdfua(&document Document) col.Vec<ComplianceIssue>
```

### `CheckPdfx`

Lists how a document breaks a PDF/X version such as 1a, 3 or 4.

```foundation
fn CheckPdfx(&document Document, version String) col.Vec<ComplianceIssue>
```

### `CleanScannedPage`

Straightens, cleans and whitens the scan on a page and stores it again
as JPEG. Returns the angle the page was turned by.

```foundation
fn CleanScannedPage(&document Document, page i32, options ScanOptions) Result<f64, PdfError>
```

### `CmykProfilePath`

Returns the path of a CMYK output profile installed on the system,
preferring a FOGRA39 or coated one, or nothing when there is none.

```foundation
fn CmykProfilePath() String
```

### `CollectNumberTree`

Collects the keys and values of a number tree.

```foundation
fn CollectNumberTree(&document Document, node i32, &out num.Numbers, depth i32) void
```

### `ColorFromHex`

Reads a #rrggbb colour, falling back to red.

```foundation
fn ColorFromHex(hex String) num.Numbers
```

### `CommitEdits`

Writes the page content and every changed form back to the document.

```foundation
fn CommitEdits(&document Document, &interpreter Interpreter) void
```

### `CompareDocuments`

Compares the text of two documents page by page: pages are paired by
how many words they share, then the words of each pair are compared.

```foundation
fn CompareDocuments(&a Document, &b Document) CompareResult
```

### `ConvertPdfa`

Converts a document to a PDF/A level: embeds missing fonts, removes
scripts and forbidden content, adds an output intent and metadata.
Returns what still breaks the level and how to save the result.

```foundation
fn ConvertPdfa(&document Document, level String) Conversion
```

### `ConvertPdfx`

Converts a document to a PDF/X version: embeds fonts, sets trim boxes,
turns RGB into CMYK for PDF/X-1a and declares the output intent.
Returns what still breaks the version and how to save the result.

```foundation
fn ConvertPdfx(&document Document, version String) Conversion
```

### `CreateField`

Adds a field with one widget on a page and draws it.

```foundation
fn CreateField(&document Document, request NewField) FieldInfo
```

### `CropPages`

Trims the margins off the crop box of pages.

```foundation
fn CropPages(&document Document, indices num.Numbers, left f64, bottom f64, right f64, top f64) void
```

### `CurrentState`

Returns the latest review state set on an annotation.

```foundation
fn CurrentState(all col.Vec<AnnotationInfo>, target AnnotationInfo) String
```

### `DateNow`

Returns the current local time as a PDF date.

```foundation
fn DateNow() String
```

### `Decode`

Applies the filters of a stream to its data; with stopAtImage an image
codec ends decoding and returns the data it would take.

```foundation
fn Decode(&objects Objects, data num.Octets, filter i32, parameters i32, stopAtImage bool) Result<num.Octets, PdfError>
```

### `DecodeImage`

Decodes an image object to RGB pixels, or nothing when its format is
not handled.

```foundation
fn DecodeImage(&document Document, value i32) Option<imaging.Raster>
```

### `DecodeText`

Decodes PDF string bytes into a text: UTF-16BE or UTF-8 with a byte
order mark, otherwise PDFDocEncoding.

```foundation
fn DecodeText(data num.Octets) String
```

### `Deduplicate`

Stores identical streams once and points every reference at the copy
kept. Returns how many streams were merged.

```foundation
fn Deduplicate(&document Document) i32
```

### `Deflate`

Compresses data as a zlib stream at a level from 0 to 9.

```foundation
fn Deflate(data num.Octets, level i32) Result<num.Octets, PdfError>
```

### `DeleteBlock`

Removes the text of a paragraph.

```foundation
fn DeleteBlock(&document Document, page i32, block TextBlock) void
```

### `DeleteImage`

Removes an image from a page.

```foundation
fn DeleteImage(&document Document, page i32, info ImageInfo) bool
```

### `DeletePages`

Removes pages, and the bookmarks that led to them.

```foundation
fn DeletePages(&document Document, indices num.Numbers) void
```

### `DestinationTarget`

Returns the page and height a destination leads to.

```foundation
fn DestinationTarget(&document Document, destination i32) Target
```

### `DetectFields`

Finds lines, boxes and squares on a page that look like empty form
fields and names each one after the label next to it.

```foundation
fn DetectFields(&document Document, page i32) col.Vec<DetectedField>
```

### `DiffWords`

Finds the words that differ between two pages with a longest common
subsequence and adds them to result.

```foundation
fn DiffWords(a col.Vec<Word>, b col.Vec<Word>, pageA i32, pageB i32, &result CompareResult) void
```

### `Digest`

Returns the digest of some bytes.

```foundation
fn Digest(kind gio.ChecksumType, data num.Octets) num.Octets
```

### `DigestText`

Returns the MD5 digest of some bytes as hex, to tell contents apart.

```foundation
fn DigestText(data num.Octets) String
```

### `DisplayValue`

Returns the value as the field shows it: run through its format
script, or the label of the chosen option.

```foundation
fn DisplayValue(info FieldInfo, raw String) String
```

### `DocumentFromImages`

Makes a document with one page per picture. With no page size each
page takes the picture size at 150 dpi, at most A4; with one, pictures
are centred and the page is turned to match each picture.

```foundation
fn DocumentFromImages(paths col.Vec<String>, width f64, height f64) Result<Document, PdfError>
```

### `Downsample`

Brings images drawn above the chosen resolution down to it. Returns how
many images were replaced.

```foundation
fn Downsample(&document Document, options OptimizeOptions) i32
```

### `DropDestinations`

Removes the destinations of bookmarks that lead to removed pages.

```foundation
fn DropDestinations(&document Document, removed num.Numbers) void
```

### `DuplicatePage`

Puts a copy of a page, without its annotations, right after it.

```foundation
fn DuplicatePage(&document Document, index i32) void
```

### `EllipsePath`

Returns a path of four curves tracing the ellipse inside a box.

```foundation
fn EllipsePath(box Rect) String
```

### `EmbedSubstitute`

Embeds a system font in place of a simple font the document does not
carry, keeping its widths so the text does not move. Returns false
when no usable font was found.

```foundation
fn EmbedSubstitute(&document Document, reference i32) bool
```

### `EmptyRect`

Returns a rectangle that holds nothing yet.

```foundation
fn EmptyRect() Rect
```

### `EncodeName`

Writes a name with its slash, escaping bytes PDF does not allow bare.

```foundation
fn EncodeName(name String) String
```

### `EncodePdfDoc`

Writes a text in PDFDocEncoding; Complete tells whether nothing had to
be replaced by a question mark.

```foundation
fn EncodePdfDoc(value String) EncodedText
```

### `EncodeText`

Turns a text into PDF string bytes: plain when it is ASCII, else
UTF-16BE with a byte order mark.

```foundation
fn EncodeText(value String) num.Octets
```

### `EnsureAcroForm`

Returns the form dictionary, making it when the document has none.

```foundation
fn EnsureAcroForm(&document Document) i32
```

### `ExpandStamp`

Fills in the fields of a header or footer text for one page.

```foundation
fn ExpandStamp(template String, page i32, total i32, number i32, settings HeaderFooter) String
```

### `ExportCsv`

Writes the field names and values as two CSV rows.

```foundation
fn ExportCsv(&document Document) String
```

### `ExtractImage`

Returns an image as a file: JPEG and JPEG 2000 data as stored, other
images as PNG with their soft mask as alpha.

```foundation
fn ExtractImage(&document Document, info ImageInfo) Result<ExtractedImage, PdfError>
```

### `ExtractPages`

Makes a new document out of some pages of another, with its plain
information entries.

```foundation
fn ExtractPages(&source Document, pages num.Numbers) Document
```

### `FdfFields`

Writes the field values as the Fields array of an FDF file.

```foundation
fn FdfFields(&document Document) i32
```

### `FileSpec`

Makes a file specification that embeds a file and returns a reference
to it.

```foundation
fn FileSpec(&document Document, filename String, data num.Octets, description String) i32
```

### `Find`

Finds a run of text in bytes from a position, before a limit when it is
not -1; returns -1 when it is not there.

```foundation
fn Find(data num.Octets, needle String, from i32, limit i32) i32
```

### `FindField`

Finds a field by its full name.

```foundation
fn FindField(&document Document, name String) Option<FieldInfo>
```

### `FindFontFamily`

Returns the installed family whose squashed name is the longest prefix
of a compact name such as "MinionPro", or empty.

```foundation
fn FindFontFamily(compact String) String
```

### `FindLast`

Finds the last run of text in bytes at or before a position.

```foundation
fn FindLast(data num.Octets, needle String, from i32) i32
```

### `FindName`

Finds a name in a name tree.

```foundation
fn FindName(&document Document, node i32, name String, depth i32) i32
```

### `FindRedactionAreas`

Finds where a regular expression matches the text of a page and
returns one rectangle per line of each match, ready for Redact.

```foundation
fn FindRedactionAreas(&document Document, page i32, pattern gio.Regex) col.Vec<Rect>
```

### `FinishFonts`

Writes out every embedded font that text was written with, as a subset
Type0 font with a ToUnicode map.

```foundation
fn FinishFonts(&document Document) void
```

### `FlattenForm`

Draws every field into its page and removes the form.

```foundation
fn FlattenForm(&document Document) void
```

### `FlattenPages`

Makes the page tree one level deep, copying inherited attributes into
each page, and returns the root node.

```foundation
fn FlattenPages(&document Document) i32
```

### `FontEmbedded`

Tells whether a font carries its program in the document.

```foundation
fn FontEmbedded(&document Document, reference i32) bool
```

### `FontFileFromData`

Reads a font program held in memory.

```foundation
fn FontFileFromData(data num.Octets, index i32) FontFile
```

### `FontForPattern`

Embeds the installed font fontconfig picks for a pattern, reusing one
the document already embeds from the same file.

```foundation
fn FontForPattern(&document Document, pattern String) EmbeddedFont
```

### `FontName`

Returns the PostScript name a font declares.

```foundation
fn FontName(&document Document, reference i32) String
```

### `FormatNumber`

Writes a number the way PDF expects: whole numbers bare, others with
at most six decimals and no trailing zeros.

```foundation
fn FormatNumber(value f64) String
```

### `FormatScriptDate`

Writes a date with an Acrobat pattern such as "dd-mmm-yyyy"; letters
other than y, m and d are kept as written.

```foundation
fn FormatScriptDate(date ScriptDate, pattern String) String
```

### `GenerateAppearance`

Draws the appearance of every widget of a field from its value.

```foundation
fn GenerateAppearance(&document Document, &info FieldInfo) void
```

### `GlyphToUnicode`

Returns the character an Adobe glyph name stands for, such as
"eacute" or "uni00E9", or 0.

```foundation
fn GlyphToUnicode(glyph String) i32
```

### `Greyscale`

Returns the brightness of each pixel of a three channel raster.

```foundation
fn Greyscale(source imaging.Raster) num.Octets
```

### `HasTextLayer`

Tells whether a page has any text, visible or not.

```foundation
fn HasTextLayer(&document Document, page i32) bool
```

### `HasXfa`

Tells whether the form also carries an XFA description.

```foundation
fn HasXfa(&document Document) bool
```

### `HashModern`

Hashes a password the way revisions 5 and 6 do.

```foundation
fn HashModern(password num.Octets, salt num.Octets, userKey num.Octets, revision i32) num.Octets
```

### `HexValue`

Returns the value of a hex digit, or -1.

```foundation
fn HexValue(code i32) i32
```

### `HiddenGroups`

Returns the object numbers of the optional content groups that are
switched off when the document opens.

```foundation
fn HiddenGroups(&document Document) num.Numbers
```

### `Identity`

Returns the matrix that changes nothing.

```foundation
fn Identity() Matrix
```

### `ImageFromFile`

Adds a JPEG or PNG file as an image object. JPEG files are stored as
they are; other files are decoded and turned upright first.

```foundation
fn ImageFromFile(&document Document, path String) Result<AddedImage, PdfError>
```

### `ImportCsv`

Fills fields from a CSV whose first row holds field names; row picks
the data row, counted from 0.

```foundation
fn ImportCsv(&document Document, source String, row i32) i32
```

### `ImportObject`

Copies a value from another document into this one, with every object
it refers to; map remembers which source objects were already copied.
A page loses its Parent so that it can be put into this page tree.

```foundation
fn ImportObject(&target Document, &source Document, value i32, &map num.Numbers) i32
```

### `ImportPage`

Copies a page of another document into this one and returns a
reference to it; links into the source, form fields and popups stay
behind.

```foundation
fn ImportPage(&target Document, &source Document, index i32, &map num.Numbers) i32
```

### `ImportValues`

Fills fields by full name, recalculates, and returns how many were
filled.

```foundation
fn ImportValues(&document Document, values col.Map<String>) i32
```

### `Inflate`

Inflates zlib data, falling back to a bare deflate stream; a damaged
tail keeps what was decoded before it.

```foundation
fn Inflate(data num.Octets) Result<num.Octets, PdfError>
```

### `InsertBlankPage`

Inserts an empty page and returns where it went.

```foundation
fn InsertBlankPage(&document Document, at i32, width f64, height f64) i32
```

### `InsertPagesFrom`

Inserts pages of another document at a position and returns their new
indices.

```foundation
fn InsertPagesFrom(&document Document, &source Document, pages num.Numbers, at i32) num.Numbers
```

### `InspectHidden`

Counts the hidden information in a document without changing it.

```foundation
fn InspectHidden(&document Document) SanitizeReport
```

### `IsDelimiter`

Tells whether a byte ends a PDF token.

```foundation
fn IsDelimiter(code i32) bool
```

### `IsImageCodec`

Tells whether a filter is an image codec that the image code decodes.

```foundation
fn IsImageCodec(filter String) bool
```

### `IsMarkupType`

Tells whether an annotation subtype is a markup annotation, the kind
readers list as comments.

```foundation
fn IsMarkupType(subtype String) bool
```

### `IsPortfolio`

Tells whether a document is a portfolio of files.

```foundation
fn IsPortfolio(&document Document) bool
```

### `IsScanned`

Tells whether a page is a scan: one large picture and almost no
visible text.

```foundation
fn IsScanned(&document Document, page i32) bool
```

### `IsSpace`

Tells whether a byte is PDF white space.

```foundation
fn IsSpace(code i32) bool
```

### `JpegImage`

Adds a JPEG file as an image object and returns a reference to it.

```foundation
fn JpegImage(&document Document, data num.Octets) Result<i32, PdfError>
```

### `Letters`

Writes a number as letters: a to z, then aa to zz, and so on.

```foundation
fn Letters(value i32) String
```

### `Linearize`

Writes a document for fast web view: the first page and everything it
needs come first, with hint tables, so a viewer can show it before the
whole file has arrived.

```foundation
fn Linearize(&source Document) Result<num.Octets, PdfError>
```

### `ListAnnotations`

Lists the annotations of one page, or of every page when page is -1.

```foundation
fn ListAnnotations(&document Document, page i32) col.Vec<AnnotationInfo>
```

### `ListAttachments`

Lists the files a document carries, the attachment list first.

```foundation
fn ListAttachments(&document Document) col.Vec<AttachmentInfo>
```

### `ListFields`

Lists every field of the form, in the order the form lists them.

```foundation
fn ListFields(&document Document) col.Vec<FieldInfo>
```

### `ListImages`

Lists the images a page draws with their resolution on the page.

```foundation
fn ListImages(&document Document, page i32) col.Vec<ImageInfo>
```

### `ListSignatures`

Lists the signatures in a document, in field order.

```foundation
fn ListSignatures(&document Document) col.Vec<SignatureInfo>
```

### `LoadFont`

Reads a font a page refers to; a damaged font still gives defaults.

```foundation
fn LoadFont(&document Document, reference i32, name String) FontInfo
```

### `Lzw`

Decodes LZWDecode data; early is the EarlyChange parameter.

```foundation
fn Lzw(data num.Octets, early i32) num.Octets
```

### `MacToUnicode`

Returns the character a MacRomanEncoding code stands for.

```foundation
fn MacToUnicode(code i32) i32
```

### `MainImage`

Returns the image that covers most of a page when it covers at least
six tenths of it, as a scan does.

```foundation
fn MainImage(&document Document, page i32) Option<ImageInfo>
```

### `MakeDestination`

Makes a destination array for a page and height.

```foundation
fn MakeDestination(&document Document, page i32, top f64) i32
```

### `MarkRedaction`

Marks an area of a page for redaction with a Redact annotation, to be
applied later by ApplyMarkedRedactions.

```foundation
fn MarkRedaction(&document Document, page i32, area Rect, label String, author String) i32
```

### `MatchFont`

Asks fontconfig for the best file for a pattern such as
"sans-serif:bold"; the path is empty when nothing matched.

```foundation
fn MatchFont(pattern String) FontMatch
```

### `MatrixOf`

Makes a matrix from its six numbers.

```foundation
fn MatrixOf(a f64, b f64, c f64, d f64, e f64, f f64) Matrix
```

### `MeasureOriginal`

Returns the width of a text drawn with a font the document already
uses.

```foundation
fn MeasureOriginal(font FontInfo, value String, size f64) f64
```

### `MergedDocument`

Finishes a merge and returns the document it built.

```foundation
fn MergedDocument($merger Merger) Document
```

### `MoveImage`

Moves and resizes an image so it fills a new box.

```foundation
fn MoveImage(&document Document, page i32, info ImageInfo, target Rect) bool
```

### `MovePage`

Moves one page to another position.

```foundation
fn MovePage(&document Document, from i32, to i32) void
```

### `NewCMap`

Makes an empty CMap.

```foundation
fn NewCMap() CMap
```

### `NewCertificateSecurity`

Makes an AES-256 certificate security handler from a seed and the
envelopes that carry it to each recipient.

```foundation
fn NewCertificateSecurity(seed num.Octets, envelopes Recipients, permissions i32) Security
```

### `NewCodeTable`

Makes an empty table.

```foundation
fn NewCodeTable() CodeTable
```

### `NewDocument`

Makes a document with one empty page tree.

```foundation
fn NewDocument() Document
```

### `NewFontRegistry`

Makes an empty registry.

```foundation
fn NewFontRegistry() FontRegistry
```

### `NewHeaderFooter`

Makes a header and footer description with nothing to print.

```foundation
fn NewHeaderFooter() HeaderFooter
```

### `NewInterpreter`

Makes an interpreter with nothing read yet.

```foundation
fn NewInterpreter() Interpreter
```

### `NewLexer`

Makes a lexer over a part of a byte run; end -1 means to the end.

```foundation
fn NewLexer(data num.Octets, from i32, end i32) Lexer
```

### `NewMerger`

Starts a merge into a new document.

```foundation
fn NewMerger() Merger
```

### `NewObjects`

Makes an empty set of values.

```foundation
fn NewObjects() Objects
```

### `NewOperations`

Makes an empty operator list.

```foundation
fn NewOperations() Operations
```

### `NewOptimizeOptions`

Makes the usual choices: 150 dpi images at quality 75, everything
compressed and packed, thumbnails removed, metadata kept.

```foundation
fn NewOptimizeOptions() OptimizeOptions
```

### `NewOutlineItem`

Makes a bookmark to a page.

```foundation
fn NewOutlineItem(title String, page i32, depth i32) OutlineItem
```

### `NewPasswordSecurity`

Makes an AES-256 Standard security handler for new passwords.

```foundation
fn NewPasswordSecurity(userPassword String, ownerPassword String, permissions i32) Security
```

### `NewRecipients`

Makes an empty list of envelopes.

```foundation
fn NewRecipients() Recipients
```

### `NewSaveOptions`

Makes the options of a plain full save.

```foundation
fn NewSaveOptions() SaveOptions
```

### `NewScanOptions`

Makes the usual scan options: every step on, quality 85.

```foundation
fn NewScanOptions() ScanOptions
```

### `NewSignatureRequest`

Makes a request for an invisible CAdES signature in Signature1.

```foundation
fn NewSignatureRequest() SignatureRequest
```

### `NewWatermark`

Makes a watermark description with the usual look and no text.

```foundation
fn NewWatermark() Watermark
```

### `NoFieldChanges`

Makes a change set that changes nothing.

```foundation
fn NoFieldChanges() FieldChanges
```

### `NoHiddenInfo`

Selects nothing.

```foundation
fn NoHiddenInfo() HiddenInfo
```

### `NoSecurity`

Returns a handler that encrypts nothing, for documents without one.

```foundation
fn NoSecurity() Security
```

### `OpenBytes`

Reads a document from bytes; password opens an encrypted one.

```foundation
fn OpenBytes(data num.Octets, password String) Result<Document, PdfError>
```

### `OpenCertifiedBytes`

Reads a document from bytes; unlock receives the recipient envelopes of
one encrypted for certificates and returns the decrypted seed.

```foundation
fn OpenCertifiedBytes(data num.Octets, password String, unlock fn(Recipients) Result<num.Octets, String>) Result<Document, PdfError>
```

### `OpenFile`

Reads a document from a file.

```foundation
fn OpenFile(path String, password String) Result<Document, PdfError>
```

### `OpenFontFile`

Reads a font file from disk.

```foundation
fn OpenFontFile(path String, index i32) FontFile
```

### `OpenPublicSecurity`

Reads a certificate security handler; unlock gets the recipient
envelopes and returns the decrypted seed, with the permissions after
its first 20 bytes.

```foundation
fn OpenPublicSecurity(&objects Objects, encrypt i32, unlock fn(Recipients) Result<num.Octets, String>) Result<Security, PdfError>
```

### `OpenStandardSecurity`

Reads a Standard security handler and checks the password against it.

```foundation
fn OpenStandardSecurity(&objects Objects, encrypt i32, firstId num.Octets, password String) Result<Security, PdfError>
```

### `Optimize`

Makes a document smaller and returns it saved.

```foundation
fn Optimize(&document Document, options OptimizeOptions) Result<Optimized, PdfError>
```

### `PageLabel`

Returns the label a page shows, from the PageLabels tree.

```foundation
fn PageLabel(&document Document, index i32) String
```

### `PageRange`

Returns the indices from start up to before end.

```foundation
fn PageRange(start i32, end i32) num.Numbers
```

### `PageWordList`

Splits the text of a page into words with their boxes.

```foundation
fn PageWordList(&document Document, page i32) col.Vec<Word>
```

### `ParseCMap`

Reads a CMap stream, skipping what it cannot read.

```foundation
fn ParseCMap(data num.Octets) CMap
```

### `ParseContent`

Reads the operators of a content stream; damaged parts are skipped.

```foundation
fn ParseContent(data num.Octets) Operations
```

### `ParseCsv`

Reads CSV text into rows of cells; commas and semicolons both
separate cells.

```foundation
fn ParseCsv(source String) col.Vec<CsvRow>
```

### `ParseDate`

Returns the moment a PDF date names in Unix seconds, or -1 when the
text holds no date.

```foundation
fn ParseDate(value String) i64
```

### `ParseInteger`

Reads a whole number written with an optional sign.

```foundation
fn ParseInteger(word String) Option<i64>
```

### `ParseLook`

Reads the font, size and colour out of a default appearance string.

```foundation
fn ParseLook(source String) FieldLook
```

