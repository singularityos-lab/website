---
title: sinty.cells
description: Public Foundation API of sinty.cells, generated from the .fn sources.
sidebar:
  order: 5
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/cells).

## Types

### `Bell`

Lets a thread sleep until another one has work for it. Every ring ends one wait, also a later one.

```foundation
struct Bell
```

#### Methods

##### `Clone`

Another handle on the same bell.

```foundation
fn Clone(self) Bell
```

##### `Ring`

Ends one wait.

```foundation
fn Ring(self) void
```

##### `Wait`

Blocks the calling thread until the bell rings.

```foundation
fn Wait(self) void
```

##### `WaitUpTo`

Blocks the calling thread until the bell rings or the milliseconds pass; tells whether it rang.

```foundation
fn WaitUpTo(self, milliseconds i64) bool
```

### `Cell`

Keeps a record that several owners read and change. Clones reach the same record, which is dropped with
the last of them. The null cell holds nothing.

```foundation
struct Cell<T>
```

#### Methods

##### `Clone`

Returns another owner of the same record.

```foundation
fn Clone(self) Cell<T>
```

##### `Edit`

Changes the record. The visitor must not reach the same record again.

```foundation
fn Edit(self, change fn(&T) void) void
```

##### `Id`

Returns a number no other record has, or 0 for the null cell.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether this cell holds nothing.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both reach the same record.

```foundation
fn Same(self, other Cell<T>) bool
```

##### `Weak`

Returns a reference that does not keep the record.

```foundation
fn Weak(self) Weak<T>
```

##### `With`

Reads the record. The visitor must not reach the same record again.

```foundation
fn With(self, visit fn(T) void) void
```

### `Items`

Gives the values of a list one after another.

```foundation
struct Items<T>
```

Implements: `Iterator<T>`.

#### Methods

##### `Next`

```foundation
fn Next(&self) Option<T>
```

### `List`

Keeps values in order for several owners. Clones are the same list.

```foundation
struct List<T>
```

Implements: `Handle<List<T>>`.

#### Methods

##### `Add`

```foundation
fn Add(self, $item T) void
```

##### `AddAll`

Adds copies of the values of another list.

```foundation
fn AddAll(self, other List<T>) void
```

##### `At`

Returns a copy of the value at a place, which must exist.

```foundation
fn At(self, index i32) T
```

##### `Clear`

```foundation
fn Clear(self) void
```

##### `Clone`

```foundation
fn Clone(self) List<T>
```

##### `Contains`

```foundation
fn Contains(self, item T) bool
```

##### `Copy`

Returns a new list with copies of all the values.

```foundation
fn Copy(self) List<T>
```

##### `Each`

Reads every value in order without copying it. The visitor must not reach the list.

```foundation
fn Each(self, visit fn(i32, T) void) void
```

##### `EditAt`

Changes one value in place. The change must not reach the list.

```foundation
fn EditAt(self, index i32, change fn(&T) void) void
```

##### `First`

```foundation
fn First(self) T
```

##### `IndexOf`

Returns the place of the first equal value, or -1.

```foundation
fn IndexOf(self, item T) i32
```

##### `Insert`

```foundation
fn Insert(self, index i32, $item T) void
```

##### `IsEmpty`

```foundation
fn IsEmpty(self) bool
```

##### `IsNull`

Tells whether this is the null list.

```foundation
fn IsNull(self) bool
```

##### `Items`

Returns the values one after another, following the list as it changes.

```foundation
fn Items(self) Items<T>
```

##### `Last`

```foundation
fn Last(self) T
```

##### `Remove`

Removes the first value equal to the given one.

```foundation
fn Remove(self, item T) bool
```

##### `RemoveAll`

Removes every value that the other list has too, and tells whether there was one.

```foundation
fn RemoveAll(self, other List<T>) bool
```

##### `RemoveAt`

```foundation
fn RemoveAt(self, index i32) T
```

##### `Resize`

Makes the list so long, filling new places with copies of a value.

```foundation
fn Resize(self, size i32, fill T) void
```

##### `RetainAll`

Keeps only the values that the other list has too, and tells whether another one was removed.

```foundation
fn RetainAll(self, other List<T>) bool
```

##### `Reverse`

```foundation
fn Reverse(self) void
```

##### `Same`

Tells whether both are the same list.

```foundation
fn Same(self, other List<T>) bool
```

##### `Set`

```foundation
fn Set(self, index i32, $item T) void
```

##### `Size`

Counts the values. The null list has none.

```foundation
fn Size(self) i32
```

##### `Slice`

Returns a new list with copies of the values from one place up to another.

```foundation
fn Slice(self, from i32, to i32) List<T>
```

##### `Sort`

Orders the values, keeping the order of equal ones.

```foundation
fn Sort(self, compare fn(T, T) i32) void
```

##### `Truncate`

Keeps only the first values.

```foundation
fn Truncate(self, size i32) void
```

##### `Visit`

Reads one value without copying it. The visitor must not reach the list.

```foundation
fn Visit(self, index i32, visit fn(T) void) void
```

### `Map`

Keeps values by key, in the order the keys came, for several owners. Clones are the same map.

```foundation
struct Map<K, V>
```

Implements: `Handle<Map<K, V>>`.

#### Methods

##### `At`

Returns a copy of the value of a key that must be there.

```foundation
fn At(self, key K) V
```

##### `Clear`

```foundation
fn Clear(self) void
```

##### `Clone`

```foundation
fn Clone(self) Map<K, V>
```

##### `Copy`

Returns a new map with copies of the entries.

```foundation
fn Copy(self) Map<K, V>
```

##### `Get`

Returns a copy of the value of a key.

```foundation
fn Get(self, key K) Option<V>
```

##### `Has`

```foundation
fn Has(self, key K) bool
```

##### `IsEmpty`

```foundation
fn IsEmpty(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Keys`

```foundation
fn Keys(self) List<K>
```

##### `Ordered`

Returns an empty map with the same rules, whose keys and values come sorted.

```foundation
fn Ordered(self, $order fn(K, K) i32) Map<K, V>
```

##### `Same`

```foundation
fn Same(self, other Map<K, V>) bool
```

##### `Set`

```foundation
fn Set(self, $key K, $value V) void
```

##### `Size`

```foundation
fn Size(self) i32
```

##### `Take`

Removes a key and returns its value.

```foundation
fn Take(self, key K) Option<V>
```

##### `Unset`

Removes a key and tells whether it was there.

```foundation
fn Unset(self, key K) bool
```

##### `Values`

Returns copies of the values, in the order of the keys. Two of them are never equal.

```foundation
fn Values(self) List<V>
```

### `Routine`

Keeps a function that several owners call. While it runs, the same function can be called again, which the
record of a Cell does not allow. The null routine holds nothing.

```foundation
struct Routine<F>
```

#### Methods

##### `Clone`

Returns another owner of the same function.

```foundation
fn Clone(self) Routine<F>
```

##### `Id`

Returns a number no other routine or record has, or 0 for the null routine.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether this routine holds nothing.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both hold the same function.

```foundation
fn Same(self, other Routine<F>) bool
```

##### `With`

Hands the function to a visitor that calls it.

```foundation
fn With(self, visit fn(F) void) void
```

### `Set`

Keeps distinct values in the order they came, for several owners.

```foundation
struct Set<K>
```

Implements: `Handle<Set<K>>`.

#### Methods

##### `Add`

Adds a value and tells whether it was missing.

```foundation
fn Add(self, $key K) bool
```

##### `Clear`

```foundation
fn Clear(self) void
```

##### `Clone`

```foundation
fn Clone(self) Set<K>
```

##### `Copy`

```foundation
fn Copy(self) Set<K>
```

##### `Has`

```foundation
fn Has(self, key K) bool
```

##### `IsEmpty`

```foundation
fn IsEmpty(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Keys`

```foundation
fn Keys(self) List<K>
```

##### `Ordered`

Returns an empty set with the same rules, whose keys come sorted.

```foundation
fn Ordered(self, $order fn(K, K) i32) Set<K>
```

##### `Remove`

```foundation
fn Remove(self, key K) bool
```

##### `Same`

```foundation
fn Same(self, other Set<K>) bool
```

##### `Size`

```foundation
fn Size(self) i32
```

### `Signal`

Calls every connected handler when something happens. Clones share the handlers.

```foundation
struct Signal<T>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Signal<T>
```

##### `Connect`

Adds a handler and returns the number that disconnects it.

```foundation
fn Connect(self, $handler fn(T) void) u64
```

##### `Disconnect`

```foundation
fn Disconnect(self, id u64) void
```

##### `Emit`

Calls the handlers in the order they were connected.

```foundation
fn Emit(self, value T) void
```

### `Signal0`

Calls every connected handler when something that carries nothing happens.

```foundation
struct Signal0
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Signal0
```

##### `Connect`

```foundation
fn Connect(self, $handler fn() void) u64
```

##### `Disconnect`

```foundation
fn Disconnect(self, id u64) void
```

##### `Emit`

```foundation
fn Emit(self) void
```

### `Weak`

Reaches a record without keeping it.

```foundation
struct Weak<T>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Weak<T>
```

##### `Get`

Returns an owner of the record, or the null cell when the record is gone.

```foundation
fn Get(self) Cell<T>
```

### `Writer`

Builds a long text piece by piece, for several owners.

```foundation
struct Writer
```

#### Methods

##### `Append`

```foundation
fn Append(self, value String) void
```

##### `AppendChar`

```foundation
fn AppendChar(self, value u32) void
```

##### `Clone`

```foundation
fn Clone(self) Writer
```

##### `Erase`

Removes so many bytes from a place, up to the end when negative.

```foundation
fn Erase(self, from i32, count i32) void
```

##### `Insert`

```foundation
fn Insert(self, at i32, value String) void
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Len`

```foundation
fn Len(self) i32
```

##### `Prepend`

```foundation
fn Prepend(self, value String) void
```

##### `Text`

```foundation
fn Text(self) String
```

##### `Truncate`

Keeps only the first bytes.

```foundation
fn Truncate(self, size i32) void
```

## Contracts

### `Handle`

A handle to something several owners share. Lists, maps and records are handles.

```foundation
contract Handle<T>
```

#### Methods

##### `Clone`

Returns another owner of the same thing.

```foundation
fn Clone(self) T
```

##### `Same`

Tells whether both reach the same thing.

```foundation
fn Same(self, other T) bool
```

## Functions

### `Between`

Returns the bytes between two places, counted from the end when negative.

```foundation
fn Between(value String, from i32, to i32) String
```

### `ByteAt`

Returns the byte at a place, or 0 past the end.

```foundation
fn ByteAt(value String, at i32) u8
```

### `Change`

Changes the record and returns what the change computes.

```foundation
fn Change<T, R>(cell Cell<T>, change fn(&T) R) R
```

### `CharAt`

Returns the character that starts at a byte, or 0 past the end.

```foundation
fn CharAt(value String, at i32) u32
```

### `CharCount`

Returns the number of characters.

```foundation
fn CharCount(value String) i32
```

### `CharOffset`

Returns the byte where the numbered character starts.

```foundation
fn CharOffset(value String, number i32) i32
```

### `CharText`

Returns the text of one character.

```foundation
fn CharText(value u32) String
```

### `Chomp`

Removes the blanks at the end.

```foundation
fn Chomp(value String) String
```

### `Chug`

Removes the blanks at the start.

```foundation
fn Chug(value String) String
```

### `CompareInts`

Orders numbers from the smallest.

```foundation
fn CompareInts(left i32, right i32) i32
```

### `CompareLongs`

```foundation
fn CompareLongs(left i64, right i64) i32
```

### `CompareTexts`

Orders texts by their bytes.

```foundation
fn CompareTexts(left String, right String) i32
```

### `CompareUints`

```foundation
fn CompareUints(left u32, right u32) i32
```

### `CopyOption`

Copies a text that may be missing.

```foundation
fn CopyOption(value Option<String>) Option<String>
```

### `EscapeMarkup`

Returns the text with the markup characters escaped.

```foundation
fn EscapeMarkup(value String) String
```

### `Flags`

Makes an empty list of yes and no values.

```foundation
fn Flags() List<bool>
```

### `Handles`

Makes an empty list of handles, compared by identity.

```foundation
fn Handles<T Handle<T>>() List<T>
```

### `HasText`

```foundation
fn HasText(value Option<String>) bool
```

### `IndexOf`

Returns the byte where a part starts, searching from a place, or -1.

```foundation
fn IndexOf(value String, part String, from i32) i32
```

### `IndexOfChar`

Returns the byte where a character first stands, searching from a place, or -1.

```foundation
fn IndexOfChar(value String, wanted u32, from i32) i32
```

### `IntMap`

Makes an empty map with number keys.

```foundation
fn IntMap<V>($copy fn(V) V) Map<i32, V>
```

### `IntSet`

```foundation
fn IntSet() Set<i32>
```

### `Ints`

Makes an empty list of whole numbers.

```foundation
fn Ints() List<i32>
```

### `IntsOf`

Makes a list of the given whole numbers.

```foundation
fn IntsOf(values [i32]) List<i32>
```

### `Invoke`

Computes a value with the function of a routine.

```foundation
fn Invoke<F, R>(routine Routine<F>, compute fn(F) R) R
```

### `IsAlphanumeric`

```foundation
fn IsAlphanumeric(value u32) bool
```

### `IsDigit`

```foundation
fn IsDigit(value u32) bool
```

### `IsLetter`

```foundation
fn IsLetter(value u32) bool
```

### `IsSpace`

```foundation
fn IsSpace(value u32) bool
```

### `IsText`

Tells whether a text is there and equal to another.

```foundation
fn IsText(value Option<String>, other String) bool
```

### `Join`

```foundation
fn Join(separator String, parts List<String>) String
```

### `JoinOptions`

Puts a separator between parts, a missing part counts as an empty one.

```foundation
fn JoinOptions(separator String, parts List<Option<String>>) String
```

### `Kept`

Copies the value of an option field without moving it.

```foundation
fn Kept<T collections.Cloner<T>>(held Option<T>) Option<T>
```

### `LastIndexOf`

Returns the byte where the last such part starts, or -1.

```foundation
fn LastIndexOf(value String, part String) i32
```

### `Length`

Returns the length in bytes.

```foundation
fn Length(value String) i32
```

### `LongMap`

Makes an empty map with wide number keys.

```foundation
fn LongMap<V>($copy fn(V) V) Map<i64, V>
```

### `LongSet`

```foundation
fn LongSet() Set<i64>
```

### `Look`

Looks at the value of an option field without moving it.

```foundation
fn Look<T>(held Option<T>, use fn(T) void) void
```

### `NewBell`

```foundation
fn NewBell() Bell
```

### `NewCell`

Puts a value in a new cell.

```foundation
fn NewCell<T>($value T) Cell<T>
```

### `NewList`

Makes an empty list. The functions copy a value and tell whether two are equal.

```foundation
fn NewList<T>($copy fn(T) T, $same fn(T, T) bool) List<T>
```

### `NewMap`

Makes an empty map. The functions copy a key, compare two, number one, and copy a value.

```foundation
fn NewMap<K, V>($copyKey fn(K) K, $same fn(K, K) bool, $hash fn(K) u64, $copy fn(V) V) Map<K, V>
```

### `NewRoutine`

Puts a function in a new routine.

```foundation
fn NewRoutine<F>($call F) Routine<F>
```

### `NewSet`

Makes an empty set of any other keys. The functions copy a key, compare two and number one.

```foundation
fn NewSet<K>($copyKey fn(K) K, $same fn(K, K) bool, $hash fn(K) u64) Set<K>
```

### `NewSignal`

```foundation
fn NewSignal<T>() Signal<T>
```

### `NewSignal0`

```foundation
fn NewSignal0() Signal0
```

### `NewWriter`

```foundation
fn NewWriter() Writer
```

### `NewWriterWith`

```foundation
fn NewWriterWith(value String) Writer
```

### `NextChar`

Reads the character at a byte and moves past it. Returns false at the end.

```foundation
fn NextChar(value String, &at i32, &found u32) bool
```

### `NullCell`

Returns the cell that holds nothing.

```foundation
fn NullCell<T>() Cell<T>
```

### `NullList`

Returns the null list.

```foundation
fn NullList<T>() List<T>
```

### `NullMap`

```foundation
fn NullMap<K, V>() Map<K, V>
```

### `NullRoutine`

Returns the routine that holds nothing.

```foundation
fn NullRoutine<F>() Routine<F>
```

### `NullSet`

```foundation
fn NullSet<K>() Set<K>
```

### `NullWeak`

Returns the weak reference to nothing.

```foundation
fn NullWeak<T>() Weak<T>
```

### `NullWriter`

Returns a writer that is not there: IsNull is true.

```foundation
fn NullWriter() Writer
```

### `Octets`

Makes an empty list of bytes.

```foundation
fn Octets() List<u8>
```

### `OptionalTexts`

Makes an empty list of texts that may be missing.

```foundation
fn OptionalTexts() List<Option<String>>
```

### `Or`

Returns a text that may be missing, or another one instead.

```foundation
fn Or(value Option<String>, fallback String) String
```

### `OrEmpty`

```foundation
fn OrEmpty(value Option<String>) String
```

### `Peek`

Computes something from the value of an option field without moving it, or gives missing.

```foundation
fn Peek<T, R>(held Option<T>, $missing R, compute fn(T) R) R
```

### `PreviousChar`

Moves back to the start of the character before a byte. Returns false at the start.

```foundation
fn PreviousChar(value String, &at i32, &found u32) bool
```

### `Read`

Computes a value from the record.

```foundation
fn Read<T, R>(cell Cell<T>, compute fn(T) R) R
```

### `Reals`

Makes an empty list of real numbers.

```foundation
fn Reals() List<f64>
```

### `RealsOf`

Makes a list of the given real numbers.

```foundation
fn RealsOf(values [f64]) List<f64>
```

### `Replace`

Returns the text with every occurrence of a part replaced.

```foundation
fn Replace(value String, part String, fresh String) String
```

### `SameOption`

Tells whether both texts are missing or both are equal.

```foundation
fn SameOption(left Option<String>, right Option<String>) bool
```

### `Split`

Cuts a text at every separator, into at most so many parts when the limit is above 0. The empty text gives
no part.

```foundation
fn Split(value String, separator String, limit i32) List<String>
```

### `Strip`

Removes the blanks at both ends.

```foundation
fn Strip(value String) String
```

### `Substring`

Returns the bytes from a place on, all of them when the length is negative.

```foundation
fn Substring(value String, offset i32, length i32) String
```

### `TextMap`

Makes an empty map with text keys.

```foundation
fn TextMap<V>($copy fn(V) V) Map<String, V>
```

### `TextSet`

```foundation
fn TextSet() Set<String>
```

### `TextTable`

Makes an empty map from texts to texts.

```foundation
fn TextTable() Map<String, String>
```

### `Texts`

Makes an empty list of texts.

```foundation
fn Texts() List<String>
```

### `TextsOf`

Makes a list of the given texts.

```foundation
fn TextsOf(values [String]) List<String>
```

### `UintMap`

Makes an empty map with unsigned keys; copy duplicates a value.

```foundation
fn UintMap<V>($copy fn(V) V) Map<u32, V>
```

### `UintSet`

Makes an empty set of unsigned numbers.

```foundation
fn UintSet() Set<u32>
```

### `UseThreads`

Lets several threads reach the same records, one visit at a time. Call it at the start of the program,
before any other thread runs.

```foundation
fn UseThreads() void
```
