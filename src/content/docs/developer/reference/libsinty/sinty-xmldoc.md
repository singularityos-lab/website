---
title: sinty.xmldoc
description: Public Foundation API of sinty.xmldoc, generated from the .fn sources.
sidebar:
  order: 64
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/xmldoc).

## Types

### `Declaration`

A namespace an element declares; the default one has an empty prefix.

```foundation
struct Declaration
```

#### Fields

##### `Prefix`

```foundation
Prefix String
```

##### `Href`

```foundation
Href String
```

### `Document`

A parsed document; its nodes live as long as one clone of it.

```foundation
struct Document
```

#### Methods

##### `Clone`

Another reference to the same document.

```foundation
fn Clone(self) Document
```

##### `CopyRoot`

Copies a node with everything inside it, makes the copy the root and returns it.

```foundation
fn CopyRoot(self, node Node) Node
```

##### `IsNull`

Reports whether this is no document.

```foundation
fn IsNull(self) bool
```

##### `Root`

The root element, or a null node.

```foundation
fn Root(self) Node
```

##### `Same`

Reports whether both are the same document.

```foundation
fn Same(self, other Document) bool
```

##### `Write`

The whole document as text, with its declaration.

```foundation
fn Write(self) String
```

### `Namespace`

The namespace of a node, or null.

```foundation
struct Namespace
```

#### Methods

##### `Href`

The address of the namespace.

```foundation
fn Href(self) Option<String>
```

##### `IsNull`

Reports whether the node has no namespace.

```foundation
fn IsNull(self) bool
```

##### `Prefix`

The prefix, if there is one.

```foundation
fn Prefix(self) Option<String>
```

### `Node`

A node of a document, or null; it is valid while its Document is.

```foundation
struct Node
```

#### Methods

##### `Children`

The first child of any kind.

```foundation
fn Children(self) Node
```

##### `Content`

The text of the node and everything inside it.

```foundation
fn Content(self) String
```

##### `DeclarationAt`

A namespace declared on the element itself, in written order.

```foundation
fn DeclarationAt(self, index i32) Option<Declaration>
```

##### `Declare`

Declares a namespace on the element.

```foundation
fn Declare(self, href String, prefix String) void
```

##### `Dump`

The markup of the node, as libxml writes it.

```foundation
fn Dump(self, level i32, format bool) String
```

##### `FindNs`

Tells whether a namespace prefix is known at this node; href gets its address.

```foundation
fn FindNs(self, prefix String, &href Option<String>) bool
```

##### `Id`

Returns a number that stays the same for this node and differs from every other one, 0 for null.

```foundation
fn Id(self) u64
```

##### `IsElement`

Reports whether this is an element.

```foundation
fn IsElement(self) bool
```

##### `IsElementNamed`

Reports whether this is an element with a local name.

```foundation
fn IsElementNamed(self, name String) bool
```

##### `IsNull`

Reports whether this is no node.

```foundation
fn IsNull(self) bool
```

##### `Kind`

The node kind, such as ElementNode, or 0 for null.

```foundation
fn Kind(self) i32
```

##### `Last`

The last child of any kind.

```foundation
fn Last(self) Node
```

##### `Name`

The name without its prefix.

```foundation
fn Name(self) String
```

##### `Named`

Compares the name without its prefix.

```foundation
fn Named(self, name String) bool
```

##### `Next`

The next sibling of any kind.

```foundation
fn Next(self) Node
```

##### `Ns`

The namespace of the node.

```foundation
fn Ns(self) Namespace
```

##### `NsHref`

The namespace address, if the node has a namespace.

```foundation
fn NsHref(self) Option<String>
```

##### `NsPrefix`

The namespace prefix, if the node has one.

```foundation
fn NsPrefix(self) Option<String>
```

##### `NsProp`

An attribute of a namespace.

```foundation
fn NsProp(self, name String, space String) Option<String>
```

##### `Parent`

The parent node.

```foundation
fn Parent(self) Node
```

##### `Prev`

The previous sibling of any kind.

```foundation
fn Prev(self) Node
```

##### `Prop`

An attribute whatever its namespace.

```foundation
fn Prop(self, name String) Option<String>
```

##### `Properties`

The first attribute; the others follow through Next.

```foundation
fn Properties(self) Node
```

##### `Remove`

Takes the node out of its document and frees it with all it holds.

```foundation
fn Remove(self) void
```

##### `Same`

Reports whether both are the same node.

```foundation
fn Same(self, other Node) bool
```

##### `SetNsProp`

Sets an attribute in the namespace of a node or attribute of the same document.

```foundation
fn SetNsProp(self, space Namespace, name String, value String) void
```

##### `SetProp`

Sets an attribute.

```foundation
fn SetProp(self, name String, value String) void
```

##### `Text`

The text of a text, CDATA or comment node, or what follows the name of a processing instruction.

```foundation
fn Text(self) Option<String>
```

##### `UnsetProp`

Removes an attribute and tells whether it was there.

```foundation
fn UnsetProp(self, name String) bool
```

### `PathValue`

The value of an XPath expression, or null; its nodes belong to the document, which it keeps.

```foundation
struct PathValue
```

#### Methods

##### `Clone`

Another reference to the same value.

```foundation
fn Clone(self) PathValue
```

##### `Count`

Counts the nodes of a node set.

```foundation
fn Count(self) i32
```

##### `IsNull`

Reports whether this is no value.

```foundation
fn IsNull(self) bool
```

##### `Kind`

The kind of the value.

```foundation
fn Kind(self) PathKind
```

##### `NodeAt`

A node of a node set, or null.

```foundation
fn NodeAt(self, index i32) Node
```

##### `Number`

The number of a numeric value.

```foundation
fn Number(self) f64
```

##### `Same`

```foundation
fn Same(self, other PathValue) bool
```

##### `Text`

The text of a text value.

```foundation
fn Text(self) String
```

##### `Truth`

The truth of a boolean value.

```foundation
fn Truth(self) bool
```

## Enums

### `PathKind`

What an XPath expression gives.

```foundation
enum PathKind
```

#### Variants

##### `Undefined`

```foundation
Undefined
```

##### `NodeSet`

```foundation
NodeSet
```

##### `Boolean`

```foundation
Boolean
```

##### `Number`

```foundation
Number
```

##### `Text`

```foundation
Text
```

## Functions

### `AttributeNode`

The kind of an attribute node.

```foundation
fn AttributeNode() i32
```

### `CDataNode`

The kind of a CDATA section.

```foundation
fn CDataNode() i32
```

### `CommentNode`

The kind of a comment.

```foundation
fn CommentNode() i32
```

### `ElementNode`

The kind of an element node.

```foundation
fn ElementNode() i32
```

### `Evaluate`

Evaluates an XPath expression over a document; the result is null when the expression is wrong.

```foundation
fn Evaluate(document Document, expression String) PathValue
```

### `Huge`

Lifts the built-in size limits of the parser.

```foundation
fn Huge() i32
```

### `InstructionNode`

The kind of a processing instruction.

```foundation
fn InstructionNode() i32
```

### `NewDocument`

Makes an empty document of an XML version such as "1.0".

```foundation
fn NewDocument(version String) Document
```

### `NoBlanks`

Drops text nodes that hold only blanks.

```foundation
fn NoBlanks() i32
```

### `NoCData`

Turns CDATA sections into text nodes.

```foundation
fn NoCData() i32
```

### `NoDocument`

The null document.

```foundation
fn NoDocument() Document
```

### `NoEntities`

Replaces entities by their text.

```foundation
fn NoEntities() i32
```

### `NoError`

Keeps parse errors off standard error.

```foundation
fn NoError() i32
```

### `NoNet`

Refuses network access while parsing.

```foundation
fn NoNet() i32
```

### `NoNode`

The null node.

```foundation
fn NoNode() Node
```

### `NoPathValue`

The null value.

```foundation
fn NoPathValue() PathValue
```

### `NoWarning`

Keeps parse warnings off standard error.

```foundation
fn NoWarning() i32
```

### `Parse`

Reads a document from its text; the result is null when it cannot be read.

```foundation
fn Parse(source String, options i32) Document
```

### `ParseHtml`

Reads a page of HTML in UTF-8, however broken; the options are those of Parse.

```foundation
fn ParseHtml(source String, options i32) Document
```

### `ParseRaw`

Reads a document from bytes in the encoding it declares; the result is null when it cannot be read.

```foundation
fn ParseRaw(data *const u8, length u64, options i32) Document
```

### `Read`

Reads a document from its text.

```foundation
fn Read(source String, options i32) Option<Document>
```

### `Recover`

Parser options, combined with `|`.

```foundation
fn Recover() i32
```

### `TextNode`

The kind of a text node.

```foundation
fn TextNode() i32
```
