---
title: sinty.collections
description: Public Foundation API of sinty.collections, generated from the .fn sources.
sidebar:
  order: 10
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/collections).

## Types

### `Map`

Values found by a text key, kept in key order.

```foundation
struct Map<V>
```

#### Methods

##### `Clear`

Removes every entry.

```foundation
fn Clear(&self) void
```

##### `Each`

Reads every entry in key order.

```foundation
fn Each(self, visit fn(String, V) void) void
```

##### `Edit`

Changes the value of a key in place; reports whether there was one.

```foundation
fn Edit(&self, key String, change fn(&V) void) bool
```

##### `Has`

Reports whether a key has a value.

```foundation
fn Has(self, key String) bool
```

##### `IndexOf`

Returns the position of a key in key order, or -1.

```foundation
fn IndexOf(self, key String) i32
```

##### `IsEmpty`

Reports whether the map holds nothing.

```foundation
fn IsEmpty(self) bool
```

##### `KeyAt`

Returns the key at a position in key order.

```foundation
fn KeyAt(self, index i32) String
```

##### `Len`

Counts the entries.

```foundation
fn Len(self) i32
```

##### `PutAt`

Puts a value back at a position.

```foundation
fn PutAt(&self, index i32, $value V) void
```

##### `Remove`

Takes a key and its value out of the map.

```foundation
fn Remove(&self, key String) Option<V>
```

##### `Set`

Gives a key a value, dropping the value it had.

```foundation
fn Set(&self, key String, $value V) void
```

##### `TakeAt`

Moves the value at a position out; put it back with PutAt.

```foundation
fn TakeAt(&self, index i32) V
```

##### `Visit`

Reads the value of a key in place; reports whether there was one.

```foundation
fn Visit(self, key String, visit fn(V) void) bool
```

##### `VisitAt`

Reads the value at a position in key order.

```foundation
fn VisitAt(self, index i32, visit fn(V) void) void
```

### `Vec`

A growable list of values read and written by position.

A value is read in place with Visit, moved out with Take and back with
Put; values that implement Cloner can be copied out with At. An empty list
owns no memory.

```foundation
struct Vec<T>
```

#### Methods

##### `Clear`

Removes every value.

```foundation
fn Clear(&self) void
```

##### `Each`

Reads every value in order with its position.

```foundation
fn Each(self, visit fn(i32, T) void) void
```

##### `Edit`

Changes the value at a position in place.

```foundation
fn Edit(&self, index i32, change fn(&T) void) void
```

##### `Insert`

Puts a value before a position; the length is a valid position.

```foundation
fn Insert(&self, index i32, $value T) void
```

##### `IsEmpty`

Reports whether the list holds nothing.

```foundation
fn IsEmpty(self) bool
```

##### `Len`

Counts the values.

```foundation
fn Len(self) i32
```

##### `Pop`

Takes out the last value.

```foundation
fn Pop(&self) Option<T>
```

##### `Push`

Adds a value at the end.

```foundation
fn Push(&self, $value T) void
```

##### `Put`

Puts a value at a position inside the list, dropping the value that
was there.

```foundation
fn Put(&self, index i32, $value T) void
```

##### `RemoveAt`

Takes out the value at a position, closing the gap.

```foundation
fn RemoveAt(&self, index i32) T
```

##### `Reverse`

Reverses the order of the values.

```foundation
fn Reverse(&self) void
```

##### `Sort`

Sorts the values with a comparison that returns a negative number,
zero or a positive number; equal values keep their order.

```foundation
fn Sort(&self, compare fn(T, T) i32) void
```

##### `Swap`

Exchanges the values at two positions.

```foundation
fn Swap(&self, first i32, second i32) void
```

##### `Take`

Moves the value at a position out, leaving the place empty until a
value is put back with Put. An empty or missing place stops the
program.

```foundation
fn Take(&self, index i32) T
```

##### `Truncate`

Keeps only the first values.

```foundation
fn Truncate(&self, length i32) void
```

##### `Visit`

Reads the value at a position in place.

```foundation
fn Visit(self, index i32, visit fn(T) void) void
```

## Contracts

### `Cloner`

A value that can make a separate copy of itself.

```foundation
contract Cloner<T>
```

#### Methods

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) T
```

## Functions

### `At`

Returns a copy of the value at a position.

```foundation
fn At<T Cloner<T>>(list Vec<T>, index i32) T
```

### `CloneInts`

Returns a copy of a list of whole numbers.

```foundation
fn CloneInts(list Vec<i32>) Vec<i32>
```

### `CloneMap`

Returns a separate map with copies of every value.

```foundation
fn CloneMap<V Cloner<V>>(map Map<V>) Map<V>
```

### `CloneTexts`

Returns a copy of a list of texts.

```foundation
fn CloneTexts(list Vec<String>) Vec<String>
```

### `CloneVec`

Returns a separate list with copies of every value.

```foundation
fn CloneVec<T Cloner<T>>(list Vec<T>) Vec<T>
```

### `Get`

Returns a copy of the value of a key.

```foundation
fn Get<V Cloner<V>>(map Map<V>, key String) Option<V>
```

### `HasInt`

Reports whether a list of whole numbers holds a value.

```foundation
fn HasInt(list Vec<i32>, wanted i32) bool
```

### `HasText`

Reports whether a list of texts holds a value.

```foundation
fn HasText(list Vec<String>, wanted String) bool
```

### `IntAt`

Returns the whole number at a position.

```foundation
fn IntAt(list Vec<i32>, index i32) i32
```

### `NewMap`

Makes an empty map.

```foundation
fn NewMap<V>() Map<V>
```

### `NewVec`

Makes an empty list.

```foundation
fn NewVec<T>() Vec<T>
```

### `NumberAt`

Returns the number at a position.

```foundation
fn NumberAt(list Vec<f64>, index i32) f64
```

### `PointerAt`

Returns the pointer at a position.

```foundation
fn PointerAt(list Vec<*void>, index i32) *void
```

### `RealAt`

Returns the real number at a position.

```foundation
fn RealAt(list Vec<f64>, index i32) f64
```

### `TextAt`

Returns a copy of the text at a position.

```foundation
fn TextAt(list Vec<String>, index i32) String
```
