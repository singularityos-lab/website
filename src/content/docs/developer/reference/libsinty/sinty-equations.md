---
title: sinty.equations
description: Public Foundation API of sinty.equations, generated from the .fn sources.
sidebar:
  order: 13
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/equations).

## Types

### `AutoCorrect`

The math autocorrect list: replacements typed as words such as \alpha
or operators such as ->, and the names written upright as functions.
Changes made by the user are kept apart from the defaults in a JSON
file.

```foundation
struct AutoCorrect
```

#### Fields

##### `Path`

Holds the JSON file the list is kept in.

```foundation
Path String
```

##### `Enabled`

Tells whether replacements happen at all.

```foundation
Enabled bool
```

##### `ReplaceOutsideMath`

Tells whether replacements happen outside equations too.

```foundation
ReplaceOutsideMath bool
```

#### Methods

##### `AddFunction`

Adds a function name; reports whether the list changed.

```foundation
fn AddFunction(&self, name String) bool
```

##### `Functions`

Returns the function names in order.

```foundation
fn Functions(self) texts.List
```

##### `IsCustom`

Reports whether a key was added or changed by the user.

```foundation
fn IsCustom(self, key String) bool
```

##### `IsDefault`

Reports whether a key holds its default replacement.

```foundation
fn IsDefault(self, key String) bool
```

##### `IsFunction`

Reports whether a name is written upright as a function.

```foundation
fn IsFunction(self, name String) bool
```

##### `Keys`

Returns every key in order.

```foundation
fn Keys(self) texts.List
```

##### `Lookup`

Returns the replacement of a key, or nothing when there is none or
the list is off.

```foundation
fn Lookup(self, key String) Option<String>
```

##### `OperatorKeys`

Returns the keys that are not backslash words, longest first.

```foundation
fn OperatorKeys(self) texts.List
```

##### `Reload`

Reads the file again over the defaults, as after it changed on
disk.

```foundation
fn Reload(&self) void
```

##### `RemoveEntry`

Removes a key; reports whether it was there.

```foundation
fn RemoveEntry(&self, key String) bool
```

##### `RemoveFunction`

Removes a function name; reports whether it was there.

```foundation
fn RemoveFunction(&self, name String) bool
```

##### `ReplaceWord`

Returns the replacement of a typed word; single characters other
than backslash words are left alone.

```foundation
fn ReplaceWord(self, word String) Option<String>
```

##### `Reset`

Puts back the defaults and turns the list on inside equations only.

```foundation
fn Reset(&self) void
```

##### `Save`

Writes the user's changes to the file: what differs from the
defaults, what was removed, and the switches.

```foundation
fn Save(self) Result<void, String>
```

##### `SetEntry`

Sets the replacement of a key; reports whether the list changed.

```foundation
fn SetEntry(&self, key String, replacement String) bool
```

### `ConvertedMath`

MathML read from Office Math, with how it was laid out.

```foundation
struct ConvertedMath
```

#### Fields

##### `Mathml`

Holds the MathML document.

```foundation
Mathml String
```

##### `Display`

Tells whether the equation stood in its own paragraph.

```foundation
Display bool
```

##### `Justification`

Holds the justification of a displayed equation.

```foundation
Justification Justification
```

### `Equation`

An equation kept as MathML, with how it sits in the text: displayed
on its own line or inline, its justification and its number.

```foundation
struct Equation
```

#### Fields

##### `Display`

Tells whether the equation stands on its own line.

```foundation
Display bool
```

##### `Justification`

Holds how a displayed equation lines up.

```foundation
Justification Justification
```

##### `Numbered`

Tells whether a displayed equation is numbered.

```foundation
Numbered bool
```

##### `Label`

Holds the identifier references point at, or an empty text.

```foundation
Label String
```

##### `MaxWidthPt`

Holds the width to break lines at, in points, or 0.

```foundation
MaxWidthPt f64
```

#### Methods

##### `KeptMathml`

Returns the MathML as it is kept, without converting LaTeX.

```foundation
fn KeptMathml(self) String
```

##### `Latex`

Returns the LaTeX source: the text given and not yet converted, or
the TeX annotation of the MathML, or an empty text.

```foundation
fn Latex(self) String
```

##### `Mathml`

Returns the MathML, turning LaTeX given earlier into MathML through
the equation editor when it is installed.

```foundation
fn Mathml(&self) String
```

##### `MathmlForDisplay`

Returns the MathML with the display and justification written on
the root element.

```foundation
fn MathmlForDisplay(&self) String
```

##### `PendingLatex`

Returns the LaTeX not yet converted into MathML, if any.

```foundation
fn PendingLatex(self) Option<String>
```

##### `SetMathml`

Replaces the MathML, dropping LaTeX not yet converted.

```foundation
fn SetMathml(&self, value String) void
```

##### `Speech`

Returns the equation read aloud, or a note that it is empty.

```foundation
fn Speech(&self) String
```

##### `ToOdfObject`

Returns the equation as the content of an ODF formula object.

```foundation
fn ToOdfObject(&self) String
```

##### `ToOmml`

Returns the equation as Office Math markup.

```foundation
fn ToOmml(&self) String
```

##### `ToOmmlHtml`

Returns the equation as Office Math markup for HTML.

```foundation
fn ToOmmlHtml(&self) String
```

##### `ToWordHtml`

Returns HTML that Word pastes as an equation and other programs as
MathML.

```foundation
fn ToWordHtml(&self) String
```

### `GalleryEntry`

An equation the user kept in the gallery.

```foundation
struct GalleryEntry
```

#### Fields

##### `Id`

Holds the identifier.

```foundation
Id String
```

##### `Name`

Holds the name shown.

```foundation
Name String
```

##### `Category`

Holds the category, or an empty text.

```foundation
Category String
```

##### `Mathml`

Holds the MathML.

```foundation
Mathml String
```

##### `Latex`

Holds the LaTeX source, or an empty text.

```foundation
Latex String
```

##### `Created`

Holds when it was added, in seconds since 1970.

```foundation
Created i64
```

#### Methods

##### `Clone`

Returns another copy of the entry.

```foundation
fn Clone(self) GalleryEntry
```

##### `ToEquation`

Returns the entry as an equation.

```foundation
fn ToEquation(self) Equation
```

### `NumberFormat`

How equation numbers are written.

```foundation
struct NumberFormat
```

#### Fields

##### `Style`

Holds the enclosing style.

```foundation
Style NumberStyle
```

##### `Prefix`

Holds text written before the number.

```foundation
Prefix String
```

##### `WithChapter`

Tells whether the chapter number comes first.

```foundation
WithChapter bool
```

##### `Separator`

Holds the text between chapter and number.

```foundation
Separator String
```

##### `Start`

Holds the first number, again in each chapter.

```foundation
Start i32
```

#### Methods

##### `Bare`

Writes a number without its enclosing marks.

```foundation
fn Bare(self, value i32, chapter i32) String
```

##### `Format`

Writes a number with its marks.

```foundation
fn Format(self, value i32, chapter i32) String
```

##### `Wrap`

Encloses a label in the marks of the style.

```foundation
fn Wrap(self, label String) String
```

### `UserGallery`

The user's own equations, kept in a JSON file.

```foundation
struct UserGallery
```

#### Fields

##### `Path`

Holds the JSON file.

```foundation
Path String
```

#### Methods

##### `Add`

Adds an equation under a name and category and returns the entry;
a blank name becomes "Equation".

```foundation
fn Add(&self, name String, category String, mathml String, latex String) GalleryEntry
```

##### `Categories`

Returns the categories in use, sorted, each once.

```foundation
fn Categories(self) texts.List
```

##### `Find`

Returns the entry with an identifier, or nothing.

```foundation
fn Find(self, id String) Option<GalleryEntry>
```

##### `Items`

Returns copies of the entries in the order they were added.

```foundation
fn Items(self) col.Vec<GalleryEntry>
```

##### `Reload`

Reads the file again, as after it changed on disk.

```foundation
fn Reload(&self) void
```

##### `Remove`

Removes an entry; reports whether it was there.

```foundation
fn Remove(&self, id String) bool
```

##### `Rename`

Renames an entry and moves it to a category; reports whether it
was there.

```foundation
fn Rename(&self, id String, name String, category String) bool
```

##### `Save`

Writes the gallery to its file.

```foundation
fn Save(self) Result<void, String>
```

## Enums

### `Justification`

How a display equation lines up in its paragraph.

```foundation
enum Justification
```

#### Variants

##### `CenterGroup`

Centres the group and lines the equations up inside it.

```foundation
CenterGroup
```

##### `Center`

Centres each equation.

```foundation
Center
```

##### `Left`

Puts each equation at the left.

```foundation
Left
```

##### `Right`

Puts each equation at the right.

```foundation
Right
```

### `NumberStyle`

How an equation number is enclosed.

```foundation
enum NumberStyle
```

#### Variants

##### `Parens`

Writes (1).

```foundation
Parens
```

##### `Brackets`

Writes [1].

```foundation
Brackets
```

##### `Plain`

Writes 1.

```foundation
Plain
```

## Functions

### `AssignNumbers`

Numbers the displayed, numbered equations in order, starting again
in each chapter when the format names chapters. Equations without a
number get an empty label.

```foundation
fn AssignNumbers(equations col.Vec<Equation>, numbers NumberFormat, chapters num.Numbers) texts.List
```

### `CombiningAccent`

Returns the combining form of an accent mark, or the mark itself.

```foundation
fn CombiningAccent(mark String) String
```

### `CssToHex`

Turns a CSS colour, hexadecimal or one of a few names, into six
upper case hexadecimal digits; anything else is black.

```foundation
fn CssToHex(value String) String
```

### `DecodeAutoCorrect`

Turns {hhhh} code points of four to six hexadecimal digits into
characters, leaving everything else as written.

```foundation
fn DecodeAutoCorrect(value String) String
```

### `DefaultAutoCorrect`

Returns the user's autocorrect list from its usual file.

```foundation
fn DefaultAutoCorrect() AutoCorrect
```

### `DefaultAutoCorrectPath`

Returns the autocorrect file: SINGULARITY_MATH_AUTOCORRECT when set,
otherwise math-autocorrect.json in the user's Singularity settings.

```foundation
fn DefaultAutoCorrectPath() String
```

### `DefaultGalleryPath`

Returns the gallery file: SINGULARITY_EQUATION_GALLERY when set,
otherwise equations/gallery.json in the user's Singularity data.

```foundation
fn DefaultGalleryPath() String
```

### `DefaultUserGallery`

Returns the user's gallery from its usual file.

```foundation
fn DefaultUserGallery() UserGallery
```

### `DescribeMath`

Reads MathML aloud as words: fractions, powers, roots, limits,
matrices and symbols by name. An empty text when the MathML does not
parse.

```foundation
fn DescribeMath(mathml String) String
```

### `EmOf`

Returns the width of a MathML length in em; unknown units count as em.

```foundation
fn EmOf(value String) f64
```

### `EquationEditorAvailable`

Reports whether the equation editor is installed.

```foundation
fn EquationEditorAvailable() bool
```

### `EquationFromClipboard`

Makes an equation from clipboard data: Office Math, MathML, or HTML
that holds either. Nothing when the data holds no equation.

```foundation
fn EquationFromClipboard(mime String, data bytes.Bytes) Option<Equation>
```

### `EquationFromLatex`

Makes an equation from LaTeX; it becomes MathML when first asked for.

```foundation
fn EquationFromLatex(latex String) Equation
```

### `EquationFromMathml`

Makes an equation from MathML, reading display and justification
from its root element.

```foundation
fn EquationFromMathml(mathml String) Equation
```

### `EquationFromOdfObject`

Makes an equation from the content of an ODF formula object, or
nothing when it holds no MathML.

```foundation
fn EquationFromOdfObject(content String) Option<Equation>
```

### `EquationFromOmml`

Makes an equation from Office Math markup, or nothing when there is
none in it.

```foundation
fn EquationFromOmml(omml String) Option<Equation>
```

### `EquationHelperProgram`

Returns the equation editor program: SINGULARITY_EQUATION_HELPER when
set, otherwise singularity-formula.

```foundation
fn EquationHelperProgram() String
```

### `FirstCode`

Returns the code point of the first character, or 0 for an empty
text.

```foundation
fn FirstCode(value String) u64
```

### `Hex`

Returns the character of a hexadecimal code point as text.

```foundation
fn Hex(code String) String
```

### `IsDefaultFunction`

Reports whether a name is one of the default function names.

```foundation
fn IsDefaultFunction(name String) bool
```

### `IsIntegral`

Reports whether a character is an integral sign.

```foundation
fn IsIntegral(ch String) bool
```

### `IsNary`

Reports whether a character is an n-ary operator such as a sum.

```foundation
fn IsNary(ch String) bool
```

### `IsRelation`

Reports whether a character is a relation such as equals.

```foundation
fn IsRelation(ch String) bool
```

### `JustificationToMathml`

Returns the MathML value of a justification.

```foundation
fn JustificationToMathml(jc Justification) String
```

### `JustificationToOmml`

Returns the OMML value of a justification.

```foundation
fn JustificationToOmml(jc Justification) String
```

### `MathmlFromOmml`

Converts Office Math markup into MathML, telling whether it was a
displayed paragraph and how it was justified.

```foundation
fn MathmlFromOmml(omml String) ConvertedMath
```

### `MathmlNamespace`

The MathML name space.

```foundation
fn MathmlNamespace() String
```

### `NamedEntity`

Returns the character a named entity stands for, or nothing.

```foundation
fn NamedEntity(name String) Option<String>
```

### `NewAutoCorrect`

Makes the list kept in a file, read from it when it exists.

```foundation
fn NewAutoCorrect(path String) AutoCorrect
```

### `NewEquation`

Makes an empty displayed equation.

```foundation
fn NewEquation() Equation
```

### `NewEquationLabel`

Makes a new random equation label such as eq-1a2b3c4d.

```foundation
fn NewEquationLabel() String
```

### `NewNumberFormat`

Returns the usual format: (1), starting at one, without chapters.

```foundation
fn NewNumberFormat() NumberFormat
```

### `NewUserGallery`

Makes the gallery kept in a file, read from it when it exists.

```foundation
fn NewUserGallery(path String) UserGallery
```

### `NumberReferences`

Maps the label of each numbered equation to the number written for
it, for cross references.

```foundation
fn NumberReferences(equations col.Vec<Equation>, numbers NumberFormat, chapters num.Numbers) col.Map<String>
```

### `NumberStyleName`

Returns the stored name of a number style.

```foundation
fn NumberStyleName(style NumberStyle) String
```

### `OdfMediaType`

The media type of an ODF formula object.

```foundation
fn OdfMediaType() String
```

### `OmmlFromMathml`

Converts MathML into Office Math markup: a paragraph with its
justification when displayed, an inline oMath otherwise, and the
name space Word uses inside HTML when asked. Function names the user
added to autocorrect count as functions.

```foundation
fn OmmlFromMathml(mathml String, display bool, jc Justification, html bool) String
```

### `OmmlHtmlNamespace`

The OMML name space Word uses inside HTML.

```foundation
fn OmmlHtmlNamespace() String
```

### `OmmlMime`

The clipboard type of Office Math markup.

```foundation
fn OmmlMime() String
```

### `OmmlNamespace`

The OMML name space.

```foundation
fn OmmlNamespace() String
```

### `Parse`

Reads MathML or Office Math into a tree the way GLib's markup parser
does, after dropping a byte order mark and a document type and turning
MathML named entities into characters. On an error the elements read so
far are kept; the root is -1 when the text held no element.

```foundation
fn Parse(xml String) x.Tree
```

### `ParseJustification`

Reads a justification from OMML or MathML; unknown values centre the
group.

```foundation
fn ParseJustification(value String) Justification
```

### `ParseNumberStyle`

Reads a number style by its stored name; unknown names give Parens.

```foundation
fn ParseNumberStyle(name String) NumberStyle
```

### `RuneCount`

Counts the characters of a text.

```foundation
fn RuneCount(value String) i32
```

### `SpaceFor`

Returns the space characters closest to a width in em.

```foundation
fn SpaceFor(em f64) String
```

### `SpacingAccent`

Returns the spacing form of a combining accent, or the mark itself.

```foundation
fn SpacingAccent(mark String) String
```

### `SymbolName`

Returns the spoken name of a symbol or Greek letter, or the symbol
itself.

```foundation
fn SymbolName(ch String) String
```

### `TidySpeech`

Collapses runs of white space, drops the space before commas and
trims the ends.

```foundation
fn TidySpeech(value String) String
```

### `Uc`

Returns the character of a code point as text.

```foundation
fn Uc(code u64) String
```

### `UnwrapNumber`

Drops the parentheses or brackets around a label.

```foundation
fn UnwrapNumber(label String) String
```

### `WordNamespace`

The WordprocessingML name space.

```foundation
fn WordNamespace() String
```
