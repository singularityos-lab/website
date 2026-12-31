---
title: sinty.jsondoc
description: Public Foundation API of sinty.jsondoc, generated from the .fn sources.
sidebar:
  order: 20
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/jsondoc).

## Types

### `Array`

Nodes in a row. Clones are the same array.

```foundation
struct Array
```

#### Methods

##### `AddArrayElement`

```foundation
fn AddArrayElement(self, value Array) void
```

##### `AddBooleanElement`

```foundation
fn AddBooleanElement(self, value bool) void
```

##### `AddDoubleElement`

```foundation
fn AddDoubleElement(self, value f64) void
```

##### `AddElement`

```foundation
fn AddElement(self, $node Node) void
```

##### `AddIntElement`

```foundation
fn AddIntElement(self, value i64) void
```

##### `AddNullElement`

```foundation
fn AddNullElement(self) void
```

##### `AddObjectElement`

```foundation
fn AddObjectElement(self, value Object) void
```

##### `AddStringElement`

```foundation
fn AddStringElement(self, value String) void
```

##### `Clone`

```foundation
fn Clone(self) Array
```

##### `ForeachElement`

Calls a visitor for every element there is now, in order.

```foundation
fn ForeachElement(self, visit fn(Array, u32, Node) void) void
```

##### `GetArrayElement`

```foundation
fn GetArrayElement(self, index u32) Array
```

##### `GetBooleanElement`

```foundation
fn GetBooleanElement(self, index u32) bool
```

##### `GetDoubleElement`

```foundation
fn GetDoubleElement(self, index u32) f64
```

##### `GetElement`

The node at a place, or a nil one past the end.

```foundation
fn GetElement(self, index u32) Node
```

##### `GetElements`

The nodes in order.

```foundation
fn GetElements(self) cells.List<Node>
```

##### `GetIntElement`

```foundation
fn GetIntElement(self, index u32) i64
```

##### `GetLength`

Counts the elements.

```foundation
fn GetLength(self) u32
```

##### `GetNullElement`

```foundation
fn GetNullElement(self, index u32) bool
```

##### `GetObjectElement`

```foundation
fn GetObjectElement(self, index u32) Object
```

##### `GetStringElement`

```foundation
fn GetStringElement(self, index u32) String
```

##### `IsNull`

Reports whether this is no array.

```foundation
fn IsNull(self) bool
```

##### `RemoveElement`

Removes the node at a place.

```foundation
fn RemoveElement(self, index u32) void
```

##### `Same`

Reports whether both are the same array.

```foundation
fn Same(self, other Array) bool
```

### `Builder`

Builds a node step by step. Clones build the same node.

```foundation
struct Builder
```

#### Methods

##### `AddBooleanValue`

```foundation
fn AddBooleanValue(self, value bool) void
```

##### `AddDoubleValue`

```foundation
fn AddDoubleValue(self, value f64) void
```

##### `AddIntValue`

```foundation
fn AddIntValue(self, value i64) void
```

##### `AddNullValue`

```foundation
fn AddNullValue(self) void
```

##### `AddStringValue`

```foundation
fn AddStringValue(self, value String) void
```

##### `AddValue`

Adds a finished node.

```foundation
fn AddValue(self, node Node) void
```

##### `BeginArray`

Opens an array.

```foundation
fn BeginArray(self) void
```

##### `BeginObject`

Opens an object.

```foundation
fn BeginObject(self) void
```

##### `Clone`

```foundation
fn Clone(self) Builder
```

##### `EndArray`

Closes the innermost array.

```foundation
fn EndArray(self) void
```

##### `EndObject`

Closes the innermost object.

```foundation
fn EndObject(self) void
```

##### `GetRoot`

The finished node, or a nil one.

```foundation
fn GetRoot(self) Node
```

##### `Reset`

Forgets what was built.

```foundation
fn Reset(self) void
```

##### `SetMemberName`

Names the next value of the open object.

```foundation
fn SetMemberName(self, name String) void
```

### `Generator`

Writes JSON, for several owners.

```foundation
struct Generator
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Generator
```

##### `GetIndent`

```foundation
fn GetIndent(self) i32
```

##### `GetPretty`

```foundation
fn GetPretty(self) bool
```

##### `GetRoot`

```foundation
fn GetRoot(self) Node
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other Generator) bool
```

##### `SetIndent`

Chooses the spaces of one level in the pretty form, two at first.

```foundation
fn SetIndent(self, indent i32) void
```

##### `SetPretty`

Chooses to write one member a line.

```foundation
fn SetPretty(self, pretty bool) void
```

##### `SetRoot`

```foundation
fn SetRoot(self, root Node) void
```

##### `ToData`

```foundation
fn ToData(self) String
```

##### `ToFile`

```foundation
fn ToFile(self, path String) Result<bool, values.Fault>
```

### `Node`

One JSON value. Clones hold the same object or array; scalars are copied.

```foundation
struct Node
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Node
```

##### `Equal`

Compares two nodes by what they hold.

```foundation
fn Equal(self, other Node) bool
```

##### `GetArray`

The array, or a nil one.

```foundation
fn GetArray(self) Array
```

##### `GetBoolean`

The truth value; numbers are true unless zero.

```foundation
fn GetBoolean(self) bool
```

##### `GetDouble`

The number as a real.

```foundation
fn GetDouble(self) f64
```

##### `GetInt`

The number as an integer; fractions lose their decimals.

```foundation
fn GetInt(self) i64
```

##### `GetNodeType`

The kind of the node.

```foundation
fn GetNodeType(self) NodeType
```

##### `GetObject`

The object, or a nil one.

```foundation
fn GetObject(self) Object
```

##### `GetString`

The text, when the node is a string.

```foundation
fn GetString(self) Option<String>
```

##### `GetValueKind`

The kind of the scalar, Invalid for anything else.

```foundation
fn GetValueKind(self) ValueKind
```

##### `HoldsNull`

Reports whether this is a JSON null.

```foundation
fn HoldsNull(self) bool
```

##### `IsNull`

Reports whether this is no node at all, which differs from a JSON null.

```foundation
fn IsNull(self) bool
```

##### `SetArray`

Makes the node hold an array.

```foundation
fn SetArray(&self, value Array) void
```

##### `SetBoolean`

Makes the node a truth value.

```foundation
fn SetBoolean(&self, value bool) void
```

##### `SetDouble`

Makes the node a real.

```foundation
fn SetDouble(&self, value f64) void
```

##### `SetInt`

Makes the node an integer.

```foundation
fn SetInt(&self, value i64) void
```

##### `SetObject`

Makes the node hold an object.

```foundation
fn SetObject(&self, value Object) void
```

##### `SetString`

Makes the node a string.

```foundation
fn SetString(&self, value String) void
```

##### `Text`

The text, or an empty one.

```foundation
fn Text(self) String
```

### `Object`

Named nodes in the order they were first set. Clones are the same object.

```foundation
struct Object
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Object
```

##### `FindStringMember`

The text of a member, when it is a string.

```foundation
fn FindStringMember(self, name String) Option<String>
```

##### `ForeachMember`

Calls a visitor for the members there are now, in order.

```foundation
fn ForeachMember(self, visit fn(Object, String, Node) void) void
```

##### `GetArrayMember`

The array of a member, or a nil one.

```foundation
fn GetArrayMember(self, name String) Array
```

##### `GetBooleanMember`

The truth of a member, or false.

```foundation
fn GetBooleanMember(self, name String) bool
```

##### `GetBooleanMemberWithDefault`

The truth of a member, or the fallback when it is missing or null.

```foundation
fn GetBooleanMemberWithDefault(self, name String, fallback bool) bool
```

##### `GetDoubleMember`

The real of a member, or 0.

```foundation
fn GetDoubleMember(self, name String) f64
```

##### `GetDoubleMemberWithDefault`

The real of a member, or the fallback when it is missing or null.

```foundation
fn GetDoubleMemberWithDefault(self, name String, fallback f64) f64
```

##### `GetIntMember`

The integer of a member, or 0.

```foundation
fn GetIntMember(self, name String) i64
```

##### `GetIntMemberWithDefault`

The integer of a member, or the fallback when it is missing or null.

```foundation
fn GetIntMemberWithDefault(self, name String, fallback i64) i64
```

##### `GetMember`

The node of a member, or a nil one.

```foundation
fn GetMember(self, name String) Node
```

##### `GetMembers`

The names of the members in order.

```foundation
fn GetMembers(self) cells.List<String>
```

##### `GetNullMember`

Reports whether a member is null.

```foundation
fn GetNullMember(self, name String) bool
```

##### `GetObjectMember`

The object of a member, or a nil one.

```foundation
fn GetObjectMember(self, name String) Object
```

##### `GetSize`

Counts the members.

```foundation
fn GetSize(self) u32
```

##### `GetStringMember`

The text of a member, or an empty one.

```foundation
fn GetStringMember(self, name String) String
```

##### `GetStringMemberWithDefault`

The text of a member, or the fallback when it is missing or null.

```foundation
fn GetStringMemberWithDefault(self, name String, fallback String) String
```

##### `GetValues`

The nodes of the members in order.

```foundation
fn GetValues(self) cells.List<Node>
```

##### `HasMember`

Reports whether a member exists, also when it is null.

```foundation
fn HasMember(self, name String) bool
```

##### `IsNull`

Reports whether this is no object.

```foundation
fn IsNull(self) bool
```

##### `RemoveMember`

Removes a member.

```foundation
fn RemoveMember(self, name String) void
```

##### `Same`

Reports whether both are the same object.

```foundation
fn Same(self, other Object) bool
```

##### `SetArrayMember`

```foundation
fn SetArrayMember(self, name String, value Array) void
```

##### `SetBooleanMember`

```foundation
fn SetBooleanMember(self, name String, value bool) void
```

##### `SetDoubleMember`

```foundation
fn SetDoubleMember(self, name String, value f64) void
```

##### `SetIntMember`

```foundation
fn SetIntMember(self, name String, value i64) void
```

##### `SetMember`

Sets a member; a new one goes last.

```foundation
fn SetMember(self, name String, $node Node) void
```

##### `SetNullMember`

```foundation
fn SetNullMember(self, name String) void
```

##### `SetObjectMember`

```foundation
fn SetObjectMember(self, name String, value Object) void
```

##### `SetStringMember`

```foundation
fn SetStringMember(self, name String, value String) void
```

### `Parser`

Reads JSON and keeps the root of the last document, for several owners.

```foundation
struct Parser
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Parser
```

##### `GetRoot`

Returns the root, null when nothing was read.

```foundation
fn GetRoot(self) Node
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `LoadFromData`

Reads a document from a text.

```foundation
fn LoadFromData(self, source String) Result<bool, values.Fault>
```

##### `LoadFromFile`

Reads a document from a file.

```foundation
fn LoadFromFile(self, path String) Result<bool, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other Parser) bool
```

## Enums

### `NodeType`

The kinds of a node.

```foundation
enum NodeType
```

#### Variants

##### `Object`

```foundation
Object
```

##### `Array`

```foundation
Array
```

##### `Value`

```foundation
Value
```

##### `Null`

```foundation
Null
```

### `ValueKind`

The kinds of a scalar inside a node.

```foundation
enum ValueKind
```

#### Variants

##### `Invalid`

```foundation
Invalid
```

##### `Bool`

```foundation
Bool
```

##### `Int`

```foundation
Int
```

##### `Real`

```foundation
Real
```

##### `Text`

```foundation
Text
```

## Functions

### `ArrayNode`

A node that holds an array; a nil one makes a JSON null.

```foundation
fn ArrayNode(value Array) Node
```

### `BoolNode`

A truth node.

```foundation
fn BoolNode(value bool) Node
```

### `FromText`

Reads a node from a text.

```foundation
fn FromText(source String) Result<Node, values.Fault>
```

### `IntNode`

An integer node.

```foundation
fn IntNode(value i64) Node
```

### `NewArray`

An empty array.

```foundation
fn NewArray() Array
```

### `NewBuilder`

A builder with nothing in it.

```foundation
fn NewBuilder() Builder
```

### `NewGenerator`

```foundation
fn NewGenerator() Generator
```

### `NewNode`

An empty node of a kind, as Json.Node (type) makes it.

```foundation
fn NewNode(kind NodeType) Node
```

### `NewObject`

An empty object.

```foundation
fn NewObject() Object
```

### `NewParser`

```foundation
fn NewParser() Parser
```

### `NoArray`

No array.

```foundation
fn NoArray() Array
```

### `NoBuilder`

The null builder.

```foundation
fn NoBuilder() Builder
```

### `NoGenerator`

```foundation
fn NoGenerator() Generator
```

### `NoNode`

No node.

```foundation
fn NoNode() Node
```

### `NoObject`

No object.

```foundation
fn NoObject() Object
```

### `NoParser`

```foundation
fn NoParser() Parser
```

### `NullNode`

A JSON null.

```foundation
fn NullNode() Node
```

### `ObjectNode`

A node that holds an object; a nil one makes a JSON null.

```foundation
fn ObjectNode(value Object) Node
```

### `Parse`

Reads JSON text; the error is the message json-glib gives. Blank text gives a nil node.

```foundation
fn Parse(source String) Result<Node, String>
```

### `RealNode`

A real node.

```foundation
fn RealNode(value f64) Node
```

### `TextNode`

A string node.

```foundation
fn TextNode(value String) Node
```

### `ToIndentedString`

The JSON text of a node; the pretty form indents each level by some spaces.

```foundation
fn ToIndentedString(node Node, pretty bool, indent i32) String
```

### `ToString`

The JSON text of a node, laid out as json-glib does.

```foundation
fn ToString(node Node, pretty bool) String
```
