---
title: sinty.samples
description: Public Foundation API of sinty.samples, generated from the .fn sources.
sidebar:
  order: 45
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/samples).

## Types

### `DoubleItems`

Walks over the numbers in order.

```foundation
struct DoubleItems
```

Implements: `Iterator<f64>`.

#### Methods

##### `Next`

```foundation
fn Next(&self) Option<f64>
```

### `Doubles`

Double precision numbers kept side by side that several owners and threads share.

```foundation
struct Doubles
```

Implements: `cells.Handle<Doubles>`.

#### Methods

##### `Add`

```foundation
fn Add(self, value f64) void
```

##### `AddAll`

```foundation
fn AddAll(self, other Doubles) void
```

##### `AddRange`

Adds a run of other numbers at the end.

```foundation
fn AddRange(self, other Doubles, from i32, amount i32) void
```

##### `At`

Returns the number at a place, which must exist.

```foundation
fn At(self, index i32) f64
```

##### `Clear`

```foundation
fn Clear(self) void
```

##### `Clone`

```foundation
fn Clone(self) Doubles
```

##### `Contains`

```foundation
fn Contains(self, value f64) bool
```

##### `Copy`

Returns separate numbers with the same values.

```foundation
fn Copy(self) Doubles
```

##### `Data`

Returns the address of the number at a place, for a native library.

```foundation
fn Data(self, index i32) *f64
```

##### `Fill`

```foundation
fn Fill(self, value f64) void
```

##### `FillRange`

```foundation
fn FillRange(self, from i32, amount i32, value f64) void
```

##### `First`

```foundation
fn First(self) f64
```

##### `IndexOf`

```foundation
fn IndexOf(self, value f64) i32
```

##### `Insert`

```foundation
fn Insert(self, index i32, value f64) void
```

##### `IsEmpty`

```foundation
fn IsEmpty(self) bool
```

##### `IsNull`

Tells whether these are the missing numbers.

```foundation
fn IsNull(self) bool
```

##### `Items`

```foundation
fn Items(self) DoubleItems
```

##### `Last`

```foundation
fn Last(self) f64
```

##### `List`

Returns the numbers as a list of their own.

```foundation
fn List(self) cells.List<f64>
```

##### `RemoveAt`

```foundation
fn RemoveAt(self, index i32) f64
```

##### `Resize`

Changes how many numbers there are and fills the new places.

```foundation
fn Resize(self, size i32, fill f64) void
```

##### `Same`

Tells whether both owners reach the same numbers.

```foundation
fn Same(self, other Doubles) bool
```

##### `Set`

Stores a number at a place, which must exist.

```foundation
fn Set(self, index i32, value f64) void
```

##### `Size`

```foundation
fn Size(self) i32
```

##### `Slice`

Returns separate numbers with the values from one place up to another.

```foundation
fn Slice(self, from i32, to i32) Doubles
```

##### `Sort`

```foundation
fn Sort(self, compare fn(f64, f64) i32) void
```

##### `Truncate`

Keeps only the first numbers.

```foundation
fn Truncate(self, size i32) void
```

##### `Write`

Copies a run of other numbers to a place, also within the same ones.

```foundation
fn Write(self, at i32, other Doubles, from i32, amount i32) void
```

### `SingleItems`

Walks over the numbers in order.

```foundation
struct SingleItems
```

Implements: `Iterator<f64>`.

#### Methods

##### `Next`

```foundation
fn Next(&self) Option<f64>
```

### `Singles`

Single precision numbers kept side by side that several owners and threads share, such as samples or pixels.
They are read as f64 and rounded when stored.

```foundation
struct Singles
```

Implements: `cells.Handle<Singles>`.

#### Methods

##### `Add`

```foundation
fn Add(self, value f64) void
```

##### `AddAll`

```foundation
fn AddAll(self, other Singles) void
```

##### `AddRange`

Adds a run of other numbers at the end.

```foundation
fn AddRange(self, other Singles, from i32, amount i32) void
```

##### `At`

Returns the number at a place, which must exist.

```foundation
fn At(self, index i32) f64
```

##### `Clear`

```foundation
fn Clear(self) void
```

##### `Clone`

```foundation
fn Clone(self) Singles
```

##### `Contains`

```foundation
fn Contains(self, value f64) bool
```

##### `Copy`

Returns separate numbers with the same values.

```foundation
fn Copy(self) Singles
```

##### `Data`

Returns the address of the number at a place, for a native library.

```foundation
fn Data(self, index i32) *f32
```

##### `Fill`

```foundation
fn Fill(self, value f64) void
```

##### `FillRange`

```foundation
fn FillRange(self, from i32, amount i32, value f64) void
```

##### `First`

```foundation
fn First(self) f64
```

##### `Handle`

Returns the address of the run for native code, which takes its own share of it.

```foundation
fn Handle(self) u64
```

##### `IndexOf`

```foundation
fn IndexOf(self, value f64) i32
```

##### `Insert`

```foundation
fn Insert(self, index i32, value f64) void
```

##### `IsEmpty`

```foundation
fn IsEmpty(self) bool
```

##### `IsNull`

Tells whether these are the missing numbers.

```foundation
fn IsNull(self) bool
```

##### `Items`

```foundation
fn Items(self) SingleItems
```

##### `Last`

```foundation
fn Last(self) f64
```

##### `List`

Returns the numbers as a list of their own.

```foundation
fn List(self) cells.List<f64>
```

##### `RemoveAt`

```foundation
fn RemoveAt(self, index i32) f64
```

##### `Resize`

Changes how many numbers there are and fills the new places.

```foundation
fn Resize(self, size i32, fill f64) void
```

##### `Same`

Tells whether both owners reach the same numbers.

```foundation
fn Same(self, other Singles) bool
```

##### `Set`

Stores a number at a place, which must exist.

```foundation
fn Set(self, index i32, value f64) void
```

##### `Size`

```foundation
fn Size(self) i32
```

##### `Slice`

Returns separate numbers with the values from one place up to another.

```foundation
fn Slice(self, from i32, to i32) Singles
```

##### `Sort`

```foundation
fn Sort(self, compare fn(f64, f64) i32) void
```

##### `Truncate`

Keeps only the first numbers.

```foundation
fn Truncate(self, size i32) void
```

##### `Write`

Copies a run of other numbers to a place, also within the same ones.

```foundation
fn Write(self, at i32, other Singles, from i32, amount i32) void
```

## Functions

### `ClaimSingles`

Takes a run that native code made and hands over.

```foundation
fn ClaimSingles(handle u64) Singles
```

### `DoublesFilled`

Makes numbers that are all the same.

```foundation
fn DoublesFilled(length i32, value f64) Doubles
```

### `DoublesFrom`

Copies the numbers of a list.

```foundation
fn DoublesFrom(list cells.List<f64>) Doubles
```

### `DoublesOf`

```foundation
fn DoublesOf(values [f64]) Doubles
```

### `DoublesOfRaw`

Copies numbers a native library holds.

```foundation
fn DoublesOfRaw(data *const f64, length i32) Doubles
```

### `NewDoubles`

Makes numbers that are all zero.

```foundation
fn NewDoubles(length i32) Doubles
```

### `NewSingles`

Makes numbers that are all zero.

```foundation
fn NewSingles(length i32) Singles
```

### `NoDoubles`

Returns the missing numbers.

```foundation
fn NoDoubles() Doubles
```

### `NoSingles`

Returns the missing numbers.

```foundation
fn NoSingles() Singles
```

### `SinglesFilled`

Makes numbers that are all the same.

```foundation
fn SinglesFilled(length i32, value f64) Singles
```

### `SinglesFrom`

Copies the numbers of a list.

```foundation
fn SinglesFrom(list cells.List<f64>) Singles
```

### `SinglesOf`

```foundation
fn SinglesOf(values [f64]) Singles
```

### `SinglesOfRaw`

Copies numbers a native library holds.

```foundation
fn SinglesOfRaw(data *const f32, length i32) Singles
```
