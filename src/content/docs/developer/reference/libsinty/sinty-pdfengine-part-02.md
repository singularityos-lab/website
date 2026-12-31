---
title: sinty.pdfengine part 2 of 2
description: Public Foundation API of sinty.pdfengine, part 2 of 2, generated from the .fn sources.
sidebar:
  order: 34.666666666666664
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/pdfengine).

Part 2 of 2 of the sinty.pdfengine reference (13 declarations).

- [Package overview](/developer/reference/libsinty/sinty-pdfengine/)
- [Previous part](/developer/reference/libsinty/sinty-pdfengine-part-01/)

## Functions

### `StampsRemovePagination`

Removes headers, footers or watermarks made before and counts the pages.

```foundation
fn StampsRemovePagination(doc Document, subtype String) i32
```

### `StandardsCheckPdfa`

Lists the rules of PDF/A the document breaks.

```foundation
fn StandardsCheckPdfa(doc Document, level String) cells.List<Issue>
```

### `StandardsCheckPdfua`

Lists the rules of PDF/UA the document breaks.

```foundation
fn StandardsCheckPdfua(doc Document) cells.List<Issue>
```

### `StandardsCheckPdfx`

Lists the rules of PDF/X the document breaks.

```foundation
fn StandardsCheckPdfx(doc Document, version String) cells.List<Issue>
```

### `StandardsConvertPdfa`

Converts to PDF/A, returns the rules still broken and how to write the document.

```foundation
fn StandardsConvertPdfa(doc Document, level String, &save SaveOptions) cells.List<Issue>
```

### `StandardsConvertPdfx`

Converts to PDF/X, returns the rules still broken and how to write the document.

```foundation
fn StandardsConvertPdfx(doc Document, version String, &save SaveOptions) cells.List<Issue>
```

### `StandardsPdfaPart`

The level of PDF/A the document says it follows, such as 2b, or nothing.

```foundation
fn StandardsPdfaPart(doc Document) String
```

### `TagsAutoTag`

Adds tags to the pages and counts them.

```foundation
fn TagsAutoTag(doc Document, language String, title String) i32
```

### `TagsRead`

Lists the tags in reading order.

```foundation
fn TagsRead(doc Document) cells.List<TagNode>
```

### `TagsReorder`

Puts the tags in another order.

```foundation
fn TagsReorder(doc Document, order cells.List<TagNode>) void
```

### `TagsSetAlt`

Sets the description of a tag.

```foundation
fn TagsSetAlt(doc Document, node TagNode, alt String) void
```

### `TagsSetRole`

Sets the role of a tag.

```foundation
fn TagsSetRole(doc Document, node TagNode, role String) void
```

### `WriteOp`

Writes one operator at the end of a content stream.

```foundation
fn WriteOp(out values.Octets, op Op) void
```
