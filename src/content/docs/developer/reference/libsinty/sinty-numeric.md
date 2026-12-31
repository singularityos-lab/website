---
title: sinty.numeric
description: Public Foundation API of sinty.numeric, generated from the .fn sources.
sidebar:
  order: 31
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/numeric).

## Types

### `Floats`

A fixed length run of single precision numbers kept in native memory;
values are read as f64 and rounded to f32 when stored.

```foundation
struct Floats
```

#### Methods

##### `At`

Returns the number at a position.

```foundation
fn At(self, position i32) f64
```

##### `Copy`

Returns a separate copy.

```foundation
fn Copy(self) Floats
```

##### `CopyFrom`

Copies count numbers from a position of another run to a position of
this one; the ranges are clipped to both runs.

```foundation
fn CopyFrom(&self, at i32, source Floats, from i32, amount i32) void
```

##### `Data`

Returns the native storage for a foreign call.

SAFETY: the pointer is valid while the run is alive.

```foundation
fn Data(self) *const f32
```

##### `Fill`

Sets every number to a value.

```foundation
fn Fill(&self, value f64) void
```

##### `Handle`

Returns the native handle, for a native library that fills runs made by
sinty_floats_new; it stays owned by this run.

```foundation
fn Handle(self) u64
```

##### `Len`

Counts the numbers.

```foundation
fn Len(self) i32
```

##### `MutableData`

Returns the writable native storage for a foreign call.

SAFETY: the pointer is valid while the run is alive.

```foundation
fn MutableData(&self) *f32
```

##### `Set`

Stores a number at a position, rounded to single precision.

```foundation
fn Set(&self, position i32, value f64) void
```

##### `Share`

Returns another owner of the same values, for a worker thread or a
second holder; a change made through one is seen by all.

```foundation
fn Share(self) Floats
```

##### `View`

Returns a view that other threads may use while this run is alive;
threads must write to separate positions.

```foundation
fn View(self) FloatsView
```

### `FloatsView`

A borrowed view of a run of single precision numbers that can be copied
to worker threads; it is valid while the run it came from is alive.

```foundation
struct FloatsView
```

#### Methods

##### `At`

Returns the number at a position.

```foundation
fn At(self, position i32) f64
```

##### `DataAt`

Returns the native storage from a position for a foreign call.

SAFETY: the pointer is valid while the run is alive.

```foundation
fn DataAt(self, position i32) *f32
```

##### `Len`

Counts the numbers.

```foundation
fn Len(self) i32
```

##### `Set`

Stores a number at a position, rounded to single precision.

```foundation
fn Set(self, position i32, value f64) void
```

### `Ints`

A fixed length run of whole numbers kept in native memory.

```foundation
struct Ints
```

#### Methods

##### `At`

Returns the number at a position.

```foundation
fn At(self, position i32) i32
```

##### `Copy`

Returns a separate copy.

```foundation
fn Copy(self) Ints
```

##### `CopyFrom`

Copies count numbers from a position of another run to a position of
this one; the ranges are clipped to both runs.

```foundation
fn CopyFrom(&self, at i32, source Ints, from i32, amount i32) void
```

##### `Data`

Returns the native storage for a foreign call.

SAFETY: the pointer is valid while the run is alive.

```foundation
fn Data(self) *const i32
```

##### `Fill`

Sets every number to a value.

```foundation
fn Fill(&self, value i32) void
```

##### `Handle`

Returns the native handle, for a native library that fills runs made by
sinty_ints_new; it stays owned by this run.

```foundation
fn Handle(self) u64
```

##### `Len`

Counts the numbers.

```foundation
fn Len(self) i32
```

##### `MutableData`

Returns the writable native storage for a foreign call.

SAFETY: the pointer is valid while the run is alive.

```foundation
fn MutableData(&self) *i32
```

##### `Set`

Stores a number at a position.

```foundation
fn Set(&self, position i32, value i32) void
```

##### `Share`

Returns another owner of the same values, for a worker thread or a
second holder; a change made through one is seen by all.

```foundation
fn Share(self) Ints
```

##### `View`

Returns a view that other threads may use while this run is alive;
threads must write to separate positions.

```foundation
fn View(self) IntsView
```

### `IntsView`

A borrowed view of a run of whole numbers that can be copied
to worker threads; it is valid while the run it came from is alive.

```foundation
struct IntsView
```

#### Methods

##### `At`

Returns the number at a position.

```foundation
fn At(self, position i32) i32
```

##### `DataAt`

Returns the native storage from a position for a foreign call.

SAFETY: the pointer is valid while the run is alive.

```foundation
fn DataAt(self, position i32) *i32
```

##### `Len`

Counts the numbers.

```foundation
fn Len(self) i32
```

##### `Set`

Stores a number at a position.

```foundation
fn Set(self, position i32, value i32) void
```

### `Numbers`

A growable list of real numbers, read and written by position.

Geometry, images and charts keep their points, pixels and series in it
as plain runs of numbers.

```foundation
struct Numbers
```

#### Methods

##### `Append`

Adds all of another list at the end.

```foundation
fn Append(&self, other Numbers) void
```

##### `AppendRange`

Adds a run of another list at the end, from a position up to
another one that is not included.

```foundation
fn AppendRange(&self, other Numbers, from i32, to i32) void
```

##### `At`

Returns the number at a position; a position outside the list
stops the program.

```foundation
fn At(self, position i32) f64
```

##### `Clear`

Empties the list.

```foundation
fn Clear(&self) void
```

##### `Copy`

Returns a separate list with the same numbers.

```foundation
fn Copy(self) Numbers
```

##### `Data`

Returns the native storage of the numbers for a foreign call.

SAFETY: the pointer is valid until the numbers change or are dropped,
and may be null when the list is empty.

```foundation
fn Data(self) *const f64
```

##### `Insert`

Puts a number before a position; the length is a valid position.

```foundation
fn Insert(&self, position i32, value f64) void
```

##### `IsEmpty`

Reports whether the list holds nothing.

```foundation
fn IsEmpty(self) bool
```

##### `Last`

Returns the last number, or zero for an empty list.

```foundation
fn Last(self) f64
```

##### `Len`

Counts the numbers.

```foundation
fn Len(self) i32
```

##### `Push`

Adds a number at the end.

```foundation
fn Push(&self, value f64) void
```

##### `Push2`

Adds two numbers at the end.

```foundation
fn Push2(&self, first f64, second f64) void
```

##### `Remove`

Takes out a run of numbers starting at a position.

```foundation
fn Remove(&self, position i32, amount i32) void
```

##### `Reverse`

Reverses the order of groups of numbers, each group as many
numbers long as stride, keeping each group in its own order.

```foundation
fn Reverse(&self, stride i32) void
```

##### `Set`

Puts a number at a position inside the list.

```foundation
fn Set(&self, position i32, value f64) void
```

##### `Share`

Returns another owner of the same values, for a worker thread or a
second holder; a change made through one is seen by all.

```foundation
fn Share(self) Numbers
```

##### `Sort`

Sorts the numbers from the smallest.

```foundation
fn Sort(&self) void
```

##### `Truncate`

Keeps only the first numbers.

```foundation
fn Truncate(&self, length i32) void
```

### `Octets`

A fixed length run of bytes kept in native memory.

```foundation
struct Octets
```

#### Methods

##### `AppendBytes`

Adds bytes at the end.

```foundation
fn AppendBytes(&self, data bytes.Bytes) Result<void, bytes.Error>
```

##### `AppendRange`

Adds a run of another one at the end.

```foundation
fn AppendRange(&self, other Octets, from i32, amount i32) void
```

##### `AppendText`

Adds the bytes of a text at the end.

```foundation
fn AppendText(&self, value String) void
```

##### `At`

Returns the byte at a position.

```foundation
fn At(self, position i32) i32
```

##### `Data`

Returns the native storage for a foreign call.

SAFETY: the pointer is valid until the run changes size or is dropped.

```foundation
fn Data(self) *const u8
```

##### `Handle`

Returns the native handle, for a native library that fills runs made by
sinty_octets_new; it stays owned by this run.

```foundation
fn Handle(self) u64
```

##### `Len`

Counts the bytes.

```foundation
fn Len(self) i32
```

##### `MutableData`

Returns the writable native storage for a foreign call.

SAFETY: the pointer is valid until the run changes size or is dropped.

```foundation
fn MutableData(&self) *u8
```

##### `Push`

Adds the low eight bits of a value at the end.

```foundation
fn Push(&self, value i32) void
```

##### `Resize`

Grows or shrinks the run; new bytes are zero.

```foundation
fn Resize(&self, length i32) void
```

##### `Set`

Stores the low eight bits of a value at a position.

```foundation
fn Set(&self, position i32, value i32) void
```

##### `Share`

Returns another owner of the same values, for a worker thread or a
second holder; a change made through one is seen by all.

```foundation
fn Share(self) Octets
```

##### `Slice`

Copies part of the run into a new one.

```foundation
fn Slice(self, from i32, amount i32) Octets
```

##### `ToBytes`

Copies the bytes out.

```foundation
fn ToBytes(self) Result<own bytes.Bytes, bytes.Error>
```

##### `View`

Returns a view that other threads may use while this run is alive;
threads must write to separate positions.

```foundation
fn View(self) OctetsView
```

### `OctetsView`

A borrowed view of a run of bytes that can be copied to worker threads;
it is valid while the run it came from is alive.

```foundation
struct OctetsView
```

#### Methods

##### `At`

Returns the byte at a position.

```foundation
fn At(self, position i32) i32
```

##### `Set`

Stores the low eight bits of a value at a position.

```foundation
fn Set(self, position i32, value i32) void
```

### `Random`

A Mersenne Twister (MT19937) that gives the same numbers as GLib's
GRand for the same seed.

```foundation
struct Random
```

#### Methods

##### `IntRange`

Returns a whole number from begin up to, not including, end.

```foundation
fn IntRange(&self, begin i32, end i32) i32
```

##### `NextDouble`

Returns a number from 0 up to, not including, 1.

```foundation
fn NextDouble(&self) f64
```

##### `NextU32`

Returns the next number from 0 to 2^32 - 1.

```foundation
fn NextU32(&self) u64
```

## Functions

### `Abs`

Returns a number without its sign.

```foundation
fn Abs(value f64) f64
```

### `Acos`

Returns the angle in radians whose cosine is the value.

```foundation
fn Acos(value f64) f64
```

### `Asin`

Returns the angle in radians whose sine is the value.

```foundation
fn Asin(value f64) f64
```

### `Atan`

Returns the angle in radians whose tangent is the value.

```foundation
fn Atan(value f64) f64
```

### `Atan2`

Returns the angle in radians of the point (x, y) from the x axis.

```foundation
fn Atan2(y f64, x f64) f64
```

### `Cbrt`

Returns the cube root.

```foundation
fn Cbrt(value f64) f64
```

### `Ceil`

Returns the smallest whole number that is not below the value.

```foundation
fn Ceil(value f64) f64
```

### `CeilInt`

Returns the whole number just above the value as an integer.

```foundation
fn CeilInt(value f64) i32
```

### `ClaimFloats`

Takes ownership of a run a native library made with sinty_floats_new, or
gives nothing for a zero handle.

```foundation
fn ClaimFloats(handle u64) Option<Floats>
```

### `ClaimInts`

Takes ownership of a run a native library made with sinty_ints_new, or
gives nothing for a zero handle.

```foundation
fn ClaimInts(handle u64) Option<Ints>
```

### `ClaimOctets`

Takes ownership of a run a native library made with sinty_octets_new, or
gives nothing for a zero handle.

```foundation
fn ClaimOctets(handle u64) Option<Octets>
```

### `Clamp`

Returns a number kept between two bounds.

```foundation
fn Clamp(value f64, low f64, high f64) f64
```

### `ClampInt`

Returns a whole number kept between two bounds.

```foundation
fn ClampInt(value i32, low i32, high i32) i32
```

### `Cos`

Returns the cosine of an angle in radians.

```foundation
fn Cos(angle f64) f64
```

### `Exp`

Returns e raised to a power.

```foundation
fn Exp(power f64) f64
```

### `Fixed`

Writes a number with fixed decimals.

```foundation
fn Fixed(value f64, decimals u32) String
```

### `Floor`

Returns the largest whole number that is not above the value.

```foundation
fn Floor(value f64) f64
```

### `FloorInt`

Returns the whole number just below the value as an integer.

```foundation
fn FloorInt(value f64) i32
```

### `Hypot`

Returns the length of the hypotenuse of a right triangle.

```foundation
fn Hypot(x f64, y f64) f64
```

### `Infinity`

Returns a number larger than any other.

```foundation
fn Infinity() f64
```

### `Int`

Returns the whole part of a number toward zero; a number outside the
range of 32 bits gives the nearest bound, and one that is not a number
gives 0.

```foundation
fn Int(value f64) i32
```

### `Int64`

Returns the whole part of a real number as a 64-bit integer.

```foundation
fn Int64(value f64) i64
```

### `Int64Of`

Turns a whole number into a 64-bit integer.

```foundation
fn Int64Of(value i32) i64
```

### `IntOf`

Narrows a signed 64-bit number to i32, clamping it to the i32 range.

```foundation
fn IntOf(value i64) i32
```

### `IntOfWide`

Narrows an unsigned 64-bit number to i32, clamping it to 2147483647.

```foundation
fn IntOfWide(value u64) i32
```

### `IntOfWrapping`

Narrows a signed 64-bit number to i32 keeping its low 32 bits, as a C cast does.

```foundation
fn IntOfWrapping(value i64) i32
```

### `IsFinite`

Reports whether a value is a finite number.

```foundation
fn IsFinite(value f64) bool
```

### `IsNaN`

Reports whether a value is not a number.

```foundation
fn IsNaN(value f64) bool
```

### `Log`

Returns the natural logarithm.

```foundation
fn Log(value f64) f64
```

### `Log10`

Returns the logarithm in base 10.

```foundation
fn Log10(value f64) f64
```

### `Log2`

Returns the logarithm in base 2.

```foundation
fn Log2(value f64) f64
```

### `LongOf`

Turns an unsigned 64-bit number into i64, clamping it to the i64 maximum.

```foundation
fn LongOf(value u64) i64
```

### `LongOfReal`

Returns the whole part of a real number toward zero as i64; a number
outside the range gives the nearest bound, and one that is not a number
gives 0.

```foundation
fn LongOfReal(value f64) i64
```

### `Max`

Returns the larger of two numbers.

```foundation
fn Max(left f64, right f64) f64
```

### `MaxInt`

Returns the larger of two whole numbers.

```foundation
fn MaxInt(left i32, right i32) i32
```

### `MaxReal`

Returns the largest finite double precision number.

```foundation
fn MaxReal() f64
```

### `Min`

Returns the smaller of two numbers.

```foundation
fn Min(left f64, right f64) f64
```

### `MinInt`

Returns the smaller of two whole numbers.

```foundation
fn MinInt(left i32, right i32) i32
```

### `Mod`

Returns the remainder of a division, with the sign of the value.

```foundation
fn Mod(value f64, divisor f64) f64
```

### `NewFloats`

Makes a run of zeros.

```foundation
fn NewFloats(length i32) Floats
```

### `NewInts`

Makes a run of zeros.

```foundation
fn NewInts(length i32) Ints
```

### `NewNumbers`

Makes an empty list of numbers.

```foundation
fn NewNumbers() Numbers
```

### `NewOctets`

Makes a run of zero bytes.

```foundation
fn NewOctets(length i32) Octets
```

### `NewRandom`

Makes a generator from a seed.

```foundation
fn NewRandom(seed u32) Random
```

### `NumbersOf`

Makes a list of numbers from a fixed run of them.

```foundation
fn NumbersOf(values [f64]) Numbers
```

### `OctetsOf`

Copies bytes into a native run.

```foundation
fn OctetsOf(data bytes.Bytes) Result<Octets, bytes.Error>
```

### `ParseInt`

Reads a whole number the way Vala's int.parse does: ParseInt64, then
the low 32 bits as a signed value, as the C cast to int keeps them.

```foundation
fn ParseInt(value String) i32
```

### `ParseInt64`

Reads a whole number the way Vala's int64.parse does through
g_ascii_strtoll in base 10: leading ASCII white space, an optional
sign, then digits up to the first other byte. Values out of range
saturate and a text without digits gives 0.

```foundation
fn ParseInt64(value String) i64
```

### `ParseReal`

Reads a number written in decimal, or nothing when the text does not
begin with one.

```foundation
fn ParseReal(value String) Option<f64>
```

### `Pi`

Returns the ratio of a circle to its diameter.

```foundation
fn Pi() f64
```

### `Pow`

Returns a base raised to a power.

```foundation
fn Pow(base f64, power f64) f64
```

### `ProcessorCount`

Counts the processors this program may run on.

```foundation
fn ProcessorCount() i32
```

### `Real`

Turns a whole number into a real number.

```foundation
fn Real(value i32) f64
```

### `RealOfUnsigned`

Turns an unsigned whole number into a real number.

```foundation
fn RealOfUnsigned(value u64) f64
```

### `Round`

Returns the nearest whole number, a half going away from zero.

```foundation
fn Round(value f64) f64
```

### `RoundF32`

Rounds a number to the nearest single precision value.

```foundation
fn RoundF32(value f64) f64
```

### `RoundInt`

Returns the nearest whole number as an integer.

```foundation
fn RoundInt(value f64) i32
```

### `Shortest`

Writes a number with the fewest digits that read back as it.

```foundation
fn Shortest(value f64) String
```

### `Sin`

Returns the sine of an angle in radians.

```foundation
fn Sin(angle f64) f64
```

### `SingleBits`

Returns the 32 bits of the single precision number nearest to a value,
the layout files and wire formats use.

```foundation
fn SingleBits(value f64) u32
```

### `SingleOfBits`

Returns the number held by 32 bits in single precision.

```foundation
fn SingleOfBits(bits u32) f64
```

### `Sqrt`

Returns the square root.

```foundation
fn Sqrt(value f64) f64
```

### `Tan`

Returns the tangent of an angle in radians.

```foundation
fn Tan(angle f64) f64
```

### `Tanh`

Returns the hyperbolic tangent.

```foundation
fn Tanh(value f64) f64
```

### `Trunc`

Returns the whole part of a number toward zero, as a real number.

```foundation
fn Trunc(value f64) f64
```

### `TryParseDouble`

Reads a whole text as a real number the way Vala's double.try_parse
does through g_ascii_strtod: the number must reach the end of the text
and stay within the normal range, as a result out of range sets ERANGE.
An empty text reads as 0.

```foundation
fn TryParseDouble(value String) Option<f64>
```

### `TryParseInt64`

Reads a whole text as a number the way Vala's int64.try_parse does
through g_ascii_strtoll in base 0: leading ASCII white space, a sign,
then a 0x prefix for hexadecimal, a leading 0 for octal, or decimal
digits, which must reach the end of the text and fit in 64 bits. An
empty text reads as 0.

```foundation
fn TryParseInt64(value String) Option<i64>
```

### `UnsignedOf`

Narrows a signed 64-bit number to u32, clamping it to 0 and 4294967295.

```foundation
fn UnsignedOf(value i64) u32
```

### `UnsignedOfReal`

Returns the whole part of a real number toward zero as u32; a negative
number or one that is not a number gives 0.

```foundation
fn UnsignedOfReal(value f64) u32
```

### `UnsignedOfWide`

Narrows an unsigned 64-bit number to u32, clamping it to 4294967295.

```foundation
fn UnsignedOfWide(value u64) u32
```

### `WideOf`

Turns a signed 64-bit number into u64, a negative one giving 0.

```foundation
fn WideOf(value i64) u64
```

### `WideOfReal`

Returns the whole part of a real number toward zero as u64; a negative
number or one that is not a number gives 0.

```foundation
fn WideOfReal(value f64) u64
```
