---
title: sinty.mathobjects
description: Public Foundation API of sinty.mathobjects, generated from the .fn sources.
sidebar:
  order: 26
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/mathobjects).

## Types

### `AutoCorrect`

The automatic corrections that all the editors of the program share.

```foundation
struct AutoCorrect
```

Implements: `cells.Handle<AutoCorrect>`.

#### Methods

##### `AddFunction`

```foundation
fn AddFunction(self, name String) void
```

##### `Clone`

```foundation
fn Clone(self) AutoCorrect
```

##### `Enabled`

```foundation
fn Enabled(self) bool
```

##### `ForgetChanged`

```foundation
fn ForgetChanged(self, id u64) void
```

##### `Functions`

```foundation
fn Functions(self) cells.List<String>
```

##### `IsCustom`

```foundation
fn IsCustom(self, key String) bool
```

##### `IsDefault`

```foundation
fn IsDefault(self, key String) bool
```

##### `IsFunction`

```foundation
fn IsFunction(self, name String) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Keys`

```foundation
fn Keys(self) cells.List<String>
```

##### `Lookup`

```foundation
fn Lookup(self, key String) Option<String>
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn() void) u64
```

##### `OperatorKeys`

```foundation
fn OperatorKeys(self) cells.List<String>
```

##### `RemoveEntry`

```foundation
fn RemoveEntry(self, key String) void
```

##### `RemoveFunction`

```foundation
fn RemoveFunction(self, name String) void
```

##### `ReplaceOutsideMath`

```foundation
fn ReplaceOutsideMath(self) bool
```

##### `Reset`

```foundation
fn Reset(self) void
```

##### `Same`

```foundation
fn Same(self, other AutoCorrect) bool
```

##### `Save`

```foundation
fn Save(self) Result<bool, values.Fault>
```

##### `SetEnabled`

```foundation
fn SetEnabled(self, value bool) void
```

##### `SetEntry`

```foundation
fn SetEntry(self, key String, replacement String) void
```

##### `SetReplaceOutsideMath`

```foundation
fn SetReplaceOutsideMath(self, value bool) void
```

### `Equation`

An equation of a document: its MathML, how it stands in the text and the picture the Formula program made of it.

```foundation
struct Equation
```

Implements: `cells.Handle<Equation>`.

#### Methods

##### `AscentPt`

```foundation
fn AscentPt(self) f64
```

##### `Clone`

```foundation
fn Clone(self) Equation
```

##### `ContentProvider`

Returns the equation in every form other programs take from the clipboard.

```foundation
fn ContentProvider(self) sit.ContentProvider
```

##### `DescentPt`

```foundation
fn DescentPt(self) f64
```

##### `Display`

```foundation
fn Display(self) bool
```

##### `Edit`

Opens the equation in the Formula program and takes what the person inserts; the fiber waits until it closes.

```foundation
fn Edit(self, parent Option<sit.Window>) bool
```

##### `EmitChanged`

```foundation
fn EmitChanged(self) void
```

##### `ForgetChanged`

```foundation
fn ForgetChanged(self, id u64) void
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Justification`

```foundation
fn Justification(self) equations.Justification
```

##### `Label`

```foundation
fn Label(self) Option<String>
```

##### `Latex`

```foundation
fn Latex(self) String
```

##### `Mathml`

```foundation
fn Mathml(self) String
```

##### `MathmlForDisplay`

```foundation
fn MathmlForDisplay(self) String
```

##### `MaxWidthPt`

```foundation
fn MaxWidthPt(self) f64
```

##### `Numbered`

```foundation
fn Numbered(self) bool
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn() void) u64
```

##### `Paint`

```foundation
fn Paint(self, cr sit.Canvas, x f64, baseline f64, zoom f64) void
```

##### `Picture`

```foundation
fn Picture(self) drawing.Picture
```

##### `Render`

Asks the Formula program for the picture and the size of the equation; the fiber waits, the interface does not.

```foundation
fn Render(self, fontSizePt f64, scale f64, cancellable streams.Cancellable) bool
```

##### `Rendered`

```foundation
fn Rendered(self) bool
```

##### `Same`

```foundation
fn Same(self, other Equation) bool
```

##### `SetDisplay`

```foundation
fn SetDisplay(self, value bool) void
```

##### `SetJustification`

```foundation
fn SetJustification(self, value equations.Justification) void
```

##### `SetLabel`

```foundation
fn SetLabel(self, value Option<String>) void
```

##### `SetMathml`

```foundation
fn SetMathml(self, value String) void
```

##### `SetMaxWidthPt`

```foundation
fn SetMaxWidthPt(self, value f64) void
```

##### `SetNumbered`

```foundation
fn SetNumbered(self, value bool) void
```

##### `Speech`

```foundation
fn Speech(self) String
```

##### `Texture`

```foundation
fn Texture(self) Option<sit.Texture>
```

##### `ToOdfObject`

```foundation
fn ToOdfObject(self) String
```

##### `ToOmml`

```foundation
fn ToOmml(self) String
```

##### `ToOmmlHtml`

```foundation
fn ToOmmlHtml(self) String
```

##### `ToWordHtml`

```foundation
fn ToWordHtml(self) String
```

##### `WidthPt`

```foundation
fn WidthPt(self) f64
```

### `UserGallery`

The equations the user kept, shared by the whole program.

```foundation
struct UserGallery
```

Implements: `cells.Handle<UserGallery>`.

#### Methods

##### `Add`

```foundation
fn Add(self, name String, category String, mathml String, latex String) equations.GalleryEntry
```

##### `Categories`

```foundation
fn Categories(self) cells.List<String>
```

##### `Clone`

```foundation
fn Clone(self) UserGallery
```

##### `Find`

```foundation
fn Find(self, id String) Option<equations.GalleryEntry>
```

##### `ForgetChanged`

```foundation
fn ForgetChanged(self, id u64) void
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Items`

```foundation
fn Items(self) cells.List<equations.GalleryEntry>
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn() void) u64
```

##### `Remove`

```foundation
fn Remove(self, id String) void
```

##### `Rename`

```foundation
fn Rename(self, id String, name String, category String) void
```

##### `Same`

```foundation
fn Same(self, other UserGallery) bool
```

##### `Save`

```foundation
fn Save(self) Result<bool, values.Fault>
```

## Functions

### `AutoCorrectGetDefault`

Returns the corrections of the user, the same for the whole program.

```foundation
fn AutoCorrectGetDefault() AutoCorrect
```

### `EquationFromClipboard`

Reads an equation from the clipboard, null when the data holds none.

```foundation
fn EquationFromClipboard(mime String, data values.Octets) Equation
```

### `EquationFromOdfObject`

Reads the content of an OpenDocument formula object, null when it holds no equation.

```foundation
fn EquationFromOdfObject(content String) Equation
```

### `EquationFromOmml`

Reads Office Math markup, null when there is none in it.

```foundation
fn EquationFromOmml(markup String) Equation
```

### `NewAutoCorrect`

Opens the corrections kept in a file and follows it.

```foundation
fn NewAutoCorrect(path String) AutoCorrect
```

### `NewEquation`

```foundation
fn NewEquation() Equation
```

### `NewEquationFromLatex`

```foundation
fn NewEquationFromLatex(latex String) Equation
```

### `NewEquationFromMathml`

```foundation
fn NewEquationFromMathml(mathml String) Equation
```

### `NewGalleryEntries`

Makes an empty list of gallery entries.

```foundation
fn NewGalleryEntries() cells.List<equations.GalleryEntry>
```

### `NewUserGallery`

Opens the gallery kept in a file and follows it.

```foundation
fn NewUserGallery(path String) UserGallery
```

### `NoAutoCorrect`

```foundation
fn NoAutoCorrect() AutoCorrect
```

### `NoEquation`

```foundation
fn NoEquation() Equation
```

### `NoUserGallery`

```foundation
fn NoUserGallery() UserGallery
```

### `UserGalleryGetDefault`

Returns the gallery of the user, the same for the whole program.

```foundation
fn UserGalleryGetDefault() UserGallery
```
