---
title: sinty.pdfpreview
description: Public Foundation API of sinty.pdfpreview, generated from the .fn sources.
sidebar:
  order: 35
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/pdfpreview).

## Functions

### `IsPdfType`

Tells whether a file of this type gets its first page as the icon.

```foundation
fn IsPdfType(contentType String) bool
```

### `PdfIconFile`

The PNG file that shows the first page of a document at a size in points, or nothing when it cannot be drawn. The file stays
in the cache folder until the document changes. It blocks, so call it from a worker.

```foundation
fn PdfIconFile(path String, size i32) String
```

### `RenderPdfIcon`

Draws the first page of a document on white paper, its longer side as many pixels as asked, as PNG data.

```foundation
fn RenderPdfIcon(path String, pixels i32) Option<values.Octets>
```

### `RepairHairlineContent`

Repairs the drawing instructions of one page; the result is null when nothing had to change.

```foundation
fn RepairHairlineContent(content values.Octets) values.Octets
```

### `RepairHairlines`

Turns filled rectangles without a width or a height, which would not be seen, into thin lines. The result is null when
the document has none or cannot be read.

```foundation
fn RepairHairlines(data values.Octets, password Option<String>) values.Octets
```
