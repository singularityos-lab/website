---
title: sinty.json
description: Public Foundation API of sinty.json, generated from the .fn sources.
sidebar:
  order: 19
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/json).

## Types

### `Member`

One member of a Members object.

```foundation
struct Member
```

#### Fields

##### `Key`

```foundation
Key String
```

##### `Value`

```foundation
Value tree.Value
```

### `Members`

A JSON object kept as json-glib's JsonObject keeps it: members in insertion order, setting an existing
member replaces its value in place, removing one keeps the order of the rest.

```foundation
struct Members
```

#### Methods

##### `BoolOr`

json_object_get_boolean_member_with_default.

```foundation
fn BoolOr(self, key String, fallback bool) bool
```

##### `Exchange`

Swaps the value of a member in place, as editing the node json_object_get_member returns; nothing when absent.

```foundation
fn Exchange(&self, key String, $value tree.Value) Option<tree.Value>
```

##### `Has`

json_object_has_member.

```foundation
fn Has(self, key String) bool
```

##### `Len`

json_object_get_size.

```foundation
fn Len(self) i32
```

##### `Remove`

json_object_remove_member.

```foundation
fn Remove(&self, key String) void
```

##### `Set`

json_object_set_member: replaces in place, appends a new member.

```foundation
fn Set(&self, key String, $value tree.Value) void
```

##### `SetBool`

json_object_set_boolean_member.

```foundation
fn SetBool(&self, key String, value bool) void
```

##### `SetText`

json_object_set_string_member.

```foundation
fn SetText(&self, key String, value String) void
```

##### `Take`

Removes a member and gives its value back.

```foundation
fn Take(&self, key String) Option<tree.Value>
```

### `Writer`

Writes JSON the way json-glib's JsonBuilder and JsonGenerator do
together, in the pretty form with two-space indentation or in the
compact form, keeping members in the order they are written.

```foundation
struct Writer
```

#### Methods

##### `AddBooleanValue`

Writes a boolean value.

```foundation
fn AddBooleanValue(&self, value bool) void
```

##### `AddDoubleValue`

Writes a floating point value as JsonGenerator does: %.17g in the C
locale, with ".0" added when that leaves no point and no exponent.

```foundation
fn AddDoubleValue(&self, value f64) void
```

##### `AddIntValue`

Writes an integer value.

```foundation
fn AddIntValue(&self, value i64) void
```

##### `AddNullValue`

Writes a null value.

```foundation
fn AddNullValue(&self) void
```

##### `AddRawValue`

Writes JSON text produced by another Writer as one value, the way
JsonBuilder takes a finished node: every token goes through this
writer again, so separators and indentation follow its own form.

```foundation
fn AddRawValue(&self, json String) void
```

##### `AddStringValue`

Writes a string value.

```foundation
fn AddStringValue(&self, value String) void
```

##### `AddValue`

Writes a parsed value as JsonGenerator writes the node json-glib parsed from the same text:
members in document order, integers as gint64, fractions as doubles.

```foundation
fn AddValue(&self, $value tree.Value) void
```

##### `BeginArray`

Starts an array, as a value or as the root.

```foundation
fn BeginArray(&self) void
```

##### `BeginObject`

Starts an object, as a value or as the root.

```foundation
fn BeginObject(&self) void
```

##### `EndArray`

Closes the innermost array.

```foundation
fn EndArray(&self) void
```

##### `EndObject`

Closes the innermost object.

```foundation
fn EndObject(&self) void
```

##### `SetMemberName`

Names the member the next value belongs to.

```foundation
fn SetMemberName(&self, name String) void
```

##### `Text`

Returns the text written so far.

```foundation
fn Text(self) String
```

## Functions

### `BoolOf`

Reads a value as a boolean the way json-glib's json_node_get_boolean
does: numbers are true when they are not zero and anything other than
a boolean or a number is false.

```foundation
fn BoolOf(value tree.Value) bool
```

### `DoubleOf`

Reads a value as a double the way json-glib's json_node_get_double
does: integers convert, booleans give 0 or 1 and anything else gives 0.

```foundation
fn DoubleOf(value tree.Value) f64
```

### `DoubleText`

Returns a floating point value spelled the way JsonGenerator writes it.

```foundation
fn DoubleText(value f64) String
```

### `ErrorText`

Describes a parse error the way json-glib words its messages: the
line and column of the offending byte in source, then the reason.

```foundation
fn ErrorText(source String, error tree.Error) String
```

### `IntOf`

Reads a value as an integer the way json-glib's json_node_get_int
does: integers saturate at the i64 range, fractions truncate toward
zero, booleans give 0 or 1 and anything else gives 0.

```foundation
fn IntOf(value tree.Value) i64
```

### `MembersObject`

Gives the members back as a parsed object, in order.

```foundation
fn MembersObject($members Members) own tree.Object
```

### `MembersOf`

The members of a parsed object, in document order.

```foundation
fn MembersOf($object own tree.Object) Members
```

### `MembersText`

Writes the members as JsonGenerator writes the object.

```foundation
fn MembersText($members Members, pretty bool) String
```

### `NewIndentedWriter`

Returns a writer whose pretty form indents each level by some spaces.

```foundation
fn NewIndentedWriter(pretty bool, indent i32) Writer
```

### `NewMembers`

An empty object.

```foundation
fn NewMembers() Members
```

### `NewWriter`

Returns a writer for the pretty or the compact form.

```foundation
fn NewWriter(pretty bool) Writer
```

### `TakeArray`

Takes a member out of an object when it is an array.

```foundation
fn TakeArray(&object tree.Object, key String) Option<own tree.Array>
```

### `TakeBool`

Takes a member out of an object and returns it as a boolean when it is
one, otherwise the fallback.

```foundation
fn TakeBool(&object tree.Object, key String, fallback bool) bool
```

### `TakeInt`

Takes a member out of an object and reads it as IntOf does, or returns
the fallback when it is missing.

```foundation
fn TakeInt(&object tree.Object, key String, fallback i64) i64
```

### `TakeObject`

Takes a member out of an object when it is itself an object.

```foundation
fn TakeObject(&object tree.Object, key String) Option<own tree.Object>
```

### `TakeText`

Takes a member out of an object and returns a copy of its text, or the
fallback when it is missing or not a string.

```foundation
fn TakeText(&object tree.Object, key String, fallback String) String
```

### `TextOf`

Returns a copy of the text of a value, or nothing when the value is
not a string, as json-glib's json_node_get_string does.

```foundation
fn TextOf(value tree.Value) Option<String>
```
