---
title: sinty.xml
description: Public Foundation API of sinty.xml, generated from the .fn sources.
sidebar:
  order: 63
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/xml).

## Types

### `Tree`

A tree of XML elements kept in flat lists; a node is its position.
Each node has a qualified name, text and attributes in written order.

```foundation
struct Tree
```

#### Fields

##### `Root`

Holds the root element of a parsed document, or -1.

```foundation
Root i32
```

#### Methods

##### `Add`

Makes a child with a name, and text when it is not empty.

```foundation
fn Add(&self, parent i32, name String, content String) i32
```

##### `AllText`

Returns the text of a node and all its descendants in order.

```foundation
fn AllText(self, node i32) String
```

##### `Append`

Makes a node the last child of a parent and returns the child.

```foundation
fn Append(&self, parent i32, child i32) i32
```

##### `Attr`

Returns an attribute, or an empty text when it is missing.

```foundation
fn Attr(self, node i32, name String) String
```

##### `AttributeNames`

Returns the attribute names of a node in written order.

```foundation
fn AttributeNames(self, node i32) texts.List
```

##### `Child`

Returns the first child with a local name, or -1.

```foundation
fn Child(self, node i32, local String) i32
```

##### `ChildAt`

Returns the child at a position, or -1.

```foundation
fn ChildAt(self, node i32, position i32) i32
```

##### `ChildCount`

Counts the children of a node.

```foundation
fn ChildCount(self, node i32) i32
```

##### `Children`

Returns the children of a node in order.

```foundation
fn Children(self, node i32) num.Numbers
```

##### `ChildrenNamed`

Returns the children with a local name in order.

```foundation
fn ChildrenNamed(self, node i32, local String) num.Numbers
```

##### `Clone`

Returns a separate copy of the whole tree.

```foundation
fn Clone(self) Tree
```

##### `Copy`

Copies a node of this tree with its descendants as a new root.

```foundation
fn Copy(&self, node i32) i32
```

##### `CopyFrom`

Copies a node of another tree, with its descendants, into this one
as a new root and returns it.

```foundation
fn CopyFrom(&self, source Tree, node i32) i32
```

##### `Count`

Counts the nodes ever made in the tree.

```foundation
fn Count(self) i32
```

##### `Find`

Returns the node itself or its first descendant with a local name,
depth first, or -1.

```foundation
fn Find(self, node i32, local String) i32
```

##### `First`

Returns the first child of a node, or -1.

```foundation
fn First(self, node i32) i32
```

##### `GetAttr`

Returns an attribute by its name or by its local name when the
prefix is not xmlns, or nothing.

```foundation
fn GetAttr(self, node i32, name String) Option<String>
```

##### `HasAttr`

Reports whether a node has an attribute.

```foundation
fn HasAttr(self, node i32, name String) bool
```

##### `Local`

Returns the name of a node without its prefix.

```foundation
fn Local(self, node i32) String
```

##### `Name`

Returns the qualified name of a node, such as m:oMath.

```foundation
fn Name(self, node i32) String
```

##### `NewNode`

Makes a node with no parent and returns it.

```foundation
fn NewNode(&self, name String) i32
```

##### `Next`

Returns the next sibling of a node, or -1.

```foundation
fn Next(self, node i32) i32
```

##### `Parent`

Returns the parent of a node, or -1 for a root.

```foundation
fn Parent(self, node i32) i32
```

##### `Prefix`

Returns the prefix of a node name, or an empty text.

```foundation
fn Prefix(self, node i32) String
```

##### `SetAttr`

Sets an attribute, replacing one with the same name.

```foundation
fn SetAttr(&self, node i32, name String, value String) void
```

##### `SetName`

Renames a node.

```foundation
fn SetName(&self, node i32, name String) void
```

##### `SetText`

Replaces the text directly inside a node.

```foundation
fn SetText(&self, node i32, value String) void
```

##### `Tail`

Returns the text of a node written after its last child.

```foundation
fn Tail(self, node i32) String
```

##### `Text`

Returns the text directly inside a node.

```foundation
fn Text(self, node i32) String
```

##### `ToXml`

Writes a node and its descendants as XML, indented when pretty.

```foundation
fn ToXml(self, node i32, pretty bool) String
```

## Functions

### `AfterColon`

Returns the part of a name after its first colon, or the whole name.

```foundation
fn AfterColon(name String) String
```

### `BeforeColon`

Returns the part of a name before its first colon, or an empty text.

```foundation
fn BeforeColon(name String) String
```

### `Escape`

Escapes a text for XML, dropping control characters other than tab,
carriage return and line feed.

```foundation
fn Escape(value String) String
```

### `NewTree`

Makes an empty tree.

```foundation
fn NewTree() Tree
```

### `Parse`

Reads an XML text into a tree the way GLib's markup parser does: names
keep their prefixes, comments, declarations and instructions are
skipped, CDATA is text, text cut off by the end is dropped, and on an
error the elements read so far are kept. The root is -1 when the text
held no element.

```foundation
fn Parse(source String) Tree
```

### `ParseStrict`

Reads an XML text like Parse but gives nothing when the markup parser
would report an error, such as a bad entity or an element left open.

```foundation
fn ParseStrict(source String) Option<Tree>
```

### `Uc`

Returns the character of a code point as text.

```foundation
fn Uc(code u64) String
```
