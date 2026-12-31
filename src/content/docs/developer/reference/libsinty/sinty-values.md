---
title: sinty.values
description: Public Foundation API of sinty.values, generated from the .fn sources.
sidebar:
  order: 58
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/values).

## Types

### `Fault`

Says what went wrong: a code such as GLib.IOError.FAILED and a message for people.

```foundation
struct Fault
```

#### Fields

##### `Code`

```foundation
Code String
```

##### `Message`

```foundation
Message String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Fault
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Matches`

Tells whether the fault has a code, or belongs to a domain such as GLib.IOError.

```foundation
fn Matches(self, code String) bool
```

### `Folder`

The names in a folder, one after the other.

```foundation
struct Folder
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Folder
```

##### `ReadName`

Returns the next name, or nothing at the end.

```foundation
fn ReadName(self) Option<String>
```

##### `Rewind`

Starts again from the first name.

```foundation
fn Rewind(self) void
```

### `Grid`

Values in rows and columns that several owners share. Clones are the same grid.

```foundation
struct Grid<T>
```

#### Methods

##### `At`

```foundation
fn At(self, row i32, column i32) T
```

##### `Clone`

```foundation
fn Clone(self) Grid<T>
```

##### `Columns`

```foundation
fn Columns(self) i32
```

##### `Copy`

```foundation
fn Copy(self) Grid<T>
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Items`

```foundation
fn Items(self) cells.Items<T>
```

##### `Rows`

```foundation
fn Rows(self) i32
```

##### `Same`

```foundation
fn Same(self, other Grid<T>) bool
```

##### `Set`

```foundation
fn Set(self, row i32, column i32, $value T) void
```

##### `Size`

```foundation
fn Size(self) i32
```

### `OctetItems`

Walks over bytes in order.

```foundation
struct OctetItems
```

Implements: `Iterator<u8>`.

#### Methods

##### `Next`

```foundation
fn Next(&self) Option<u8>
```

### `Octets`

Bytes kept side by side that several owners share. Clones are the same bytes.

```foundation
struct Octets
```

Implements: `cells.Handle<Octets>`.

#### Methods

##### `Add`

```foundation
fn Add(self, value u8) void
```

##### `AddAll`

```foundation
fn AddAll(self, other Octets) void
```

##### `AddRange`

Adds a run of other bytes at the end.

```foundation
fn AddRange(self, other Octets, from i32, amount i32) void
```

##### `AddText`

```foundation
fn AddText(self, value String) void
```

##### `At`

Returns the byte at a place, or 0 past the end.

```foundation
fn At(self, index i32) u8
```

##### `Clear`

```foundation
fn Clear(self) void
```

##### `Clone`

```foundation
fn Clone(self) Octets
```

##### `Compare`

Orders the bytes like memcmp, a shorter run first.

```foundation
fn Compare(self, other Octets) i32
```

##### `Copy`

Returns separate bytes with the same values.

```foundation
fn Copy(self) Octets
```

##### `Data`

Returns the address of the first byte.

```foundation
fn Data(self) *void
```

##### `Equal`

Tells whether both hold equal bytes.

```foundation
fn Equal(self, other Octets) bool
```

##### `Hash`

```foundation
fn Hash(self) u32
```

##### `Id`

Tells these bytes apart from all others that live now.

```foundation
fn Id(self) u64
```

##### `IsEmpty`

```foundation
fn IsEmpty(self) bool
```

##### `IsNull`

Tells whether these are the missing bytes.

```foundation
fn IsNull(self) bool
```

##### `Items`

```foundation
fn Items(self) OctetItems
```

##### `Resize`

Changes how many bytes there are. New ones are zero.

```foundation
fn Resize(self, length i32) void
```

##### `Same`

Tells whether both owners reach the same bytes.

```foundation
fn Same(self, other Octets) bool
```

##### `Set`

```foundation
fn Set(self, index i32, value u8) void
```

##### `Size`

```foundation
fn Size(self) i32
```

##### `Slice`

Returns a copy of the bytes from one place up to another.

```foundation
fn Slice(self, from i32, to i32) Octets
```

##### `Text`

Returns the bytes as text. Broken characters are replaced.

```foundation
fn Text(self) String
```

##### `TextAt`

Returns a run of the bytes as text.

```foundation
fn TextAt(self, from i32, amount i32) String
```

##### `ToBytes`

Returns the bytes as an immutable copy.

```foundation
fn ToBytes(self) own bytes.Bytes
```

##### `Write`

Writes a run of other bytes at a place.

```foundation
fn Write(self, at i32, other Octets, from i32, amount i32) void
```

### `Stopwatch`

Measures seconds since it was started, as a GTimer; it runs from the moment it is made.

```foundation
struct Stopwatch
```

Implements: `cells.Handle<Stopwatch>`.

#### Methods

##### `Clone`

Returns another owner of the same stopwatch.

```foundation
fn Clone(self) Stopwatch
```

##### `Continue`

Goes on from the time where it was stopped.

```foundation
fn Continue(self) void
```

##### `Elapsed`

Returns the seconds that passed.

```foundation
fn Elapsed(self) f64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both are the same stopwatch.

```foundation
fn Same(self, other Stopwatch) bool
```

##### `Start`

Starts from zero.

```foundation
fn Start(self) void
```

##### `Stop`

Holds the time where it is.

```foundation
fn Stop(self) void
```

### `Var`

Keeps a local that closures and the code around them both change. Clones are the same local.

```foundation
struct Var<T>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Var<T>
```

##### `Get`

Returns a copy of the value.

```foundation
fn Get(self) T
```

##### `Set`

```foundation
fn Set(self, $value T) void
```

## Functions

### `AbsI32`

```foundation
fn AbsI32(value i32) i32
```

### `AbsI64`

```foundation
fn AbsI64(value i64) i64
```

### `AddI32`

Adds with the overflow of two's complement numbers.

```foundation
fn AddI32(a i32, b i32) i32
```

### `AddI64`

Adds with the overflow of two's complement numbers.

```foundation
fn AddI64(a i64, b i64) i64
```

### `AddKeys`

Adds every value of a list to a set.

```foundation
fn AddKeys<K>(target cells.Set<K>, source cells.List<K>) void
```

### `AddU32`

Adds two numbers and starts again from zero after the largest one.

```foundation
fn AddU32(a u32, b u32) u32
```

### `AddU64`

Adds two numbers and starts again from zero after the largest one.

```foundation
fn AddU64(a u64, b u64) u64
```

### `AsciiDown`

Returns the text with the letters A to Z in lowercase.

```foundation
fn AsciiDown(value String) String
```

### `AsciiUp`

Returns the text with the letters a to z in uppercase.

```foundation
fn AsciiUp(value String) String
```

### `Assert`

Stops the program when a condition that must hold does not.

```foundation
fn Assert(held bool) void
```

### `BaseName`

Returns the last part of a path.

```foundation
fn BaseName(path String) String
```

### `ByteOfF64`

Drops the fraction like a C cast.

```foundation
fn ByteOfF64(value f64) u8
```

### `ByteOfI16`

Converts like a C cast.

```foundation
fn ByteOfI16(value i16) u8
```

### `ByteOfI32`

Converts like a C cast.

```foundation
fn ByteOfI32(value i32) u8
```

### `ByteOfI64`

Converts like a C cast.

```foundation
fn ByteOfI64(value i64) u8
```

### `ByteOfI8`

Converts like a C cast.

```foundation
fn ByteOfI8(value i8) u8
```

### `ByteOfU16`

Converts like a C cast.

```foundation
fn ByteOfU16(value u16) u8
```

### `ByteOfU32`

Converts like a C cast.

```foundation
fn ByteOfU32(value u32) u8
```

### `ByteOfU64`

Converts like a C cast.

```foundation
fn ByteOfU64(value u64) u8
```

### `ByteText`

Returns a text of one byte, which may be a part of a character.

```foundation
fn ByteText(value u8) String
```

### `ClampI64`

```foundation
fn ClampI64(value i64, low i64, high i64) i64
```

### `ClampU32`

```foundation
fn ClampU32(value u32, low u32, high u32) u32
```

### `Collate`

Compares two texts by the rules of the language.

```foundation
fn Collate(left String, right String) i32
```

### `CollationKey`

Returns a text that sorts by its bytes as value sorts in a language such as "it" or "de_DE", or in the current one
when language is empty or unknown.

```foundation
fn CollationKey(value String, language String) String
```

### `CompareBytes`

Orders two runs of the same length like memcmp.

```foundation
fn CompareBytes(left Octets, leftAt i32, right Octets, rightAt i32, amount i32) i32
```

### `CompareInts`

```foundation
fn CompareInts(left i32, right i32) i32
```

### `CompareReals`

```foundation
fn CompareReals(left f64, right f64) i32
```

### `Debug`

Writes a line only when G_MESSAGES_DEBUG asks for it.

```foundation
fn Debug(value String) void
```

### `DecodeBase64`

Reads bytes written in base 64 and skips every other character.

```foundation
fn DecodeBase64(value String) Octets
```

### `DigitValue`

Returns the value of a decimal digit, or -1.

```foundation
fn DigitValue(value u32) i32
```

### `DirectoryName`

Returns the path of the directory that holds a path.

```foundation
fn DirectoryName(path String) String
```

### `Down`

Returns the lowercase text.

```foundation
fn Down(value String) String
```

### `EitherText`

Returns the first text when it is there, or the second.

```foundation
fn EitherText($first Option<String>, $second Option<String>) Option<String>
```

### `EncodeBase64`

Writes bytes in base 64.

```foundation
fn EncodeBase64(data Octets) String
```

### `EnvironmentText`

Returns an environment variable.

```foundation
fn EnvironmentText(name String) Option<String>
```

### `Escaped`

Returns the text with control, quote and non ASCII bytes written as escapes, but for the kept ones.

```foundation
fn Escaped(value String, kept String) String
```

### `FileExists`

```foundation
fn FileExists(path String) bool
```

### `FileMode`

Returns the permission bits of a file, or -1 when it is not there.

```foundation
fn FileMode(path String) i32
```

### `Fixed`

Writes a number with so many decimals.

```foundation
fn Fixed(value f64, decimals i32) String
```

### `FlagsFilled`

```foundation
fn FlagsFilled(size i32, value bool) cells.List<bool>
```

### `FlagsOf`

```foundation
fn FlagsOf(values [bool]) cells.List<bool>
```

### `FormatLong`

Writes a whole number with one printf conversion such as %02x.

```foundation
fn FormatLong(value i64, shape String) String
```

### `FormatReal`

Writes a number with one printf conversion such as %+.2f, always with a point.

```foundation
fn FormatReal(value f64, shape String) String
```

### `Gap`

Returns the number that stands for a missing one.

```foundation
fn Gap() f64
```

### `General`

Writes a number with so many significant digits.

```foundation
fn General(value f64, precision i32) String
```

### `GridOf`

Lays out a list of values in rows of so many columns.

```foundation
fn GridOf<T>($values cells.List<T>, columns i32) Grid<T>
```

### `Hash`

Returns the number g_str_hash gives for a text.

```foundation
fn Hash(value String) u32
```

### `Hex`

Writes a number in lowercase hexadecimal with at least so many digits.

```foundation
fn Hex(value u64, width i32) String
```

### `HexDigitValue`

Returns the value of a hexadecimal digit, or -1.

```foundation
fn HexDigitValue(value u32) i32
```

### `HexUpper`

Writes a number in uppercase hexadecimal with at least so many digits.

```foundation
fn HexUpper(value u64, width i32) String
```

### `HighestLong`

Returns the largest number of 64 bits.

```foundation
fn HighestLong() i64
```

### `HomeDirectory`

```foundation
fn HomeDirectory() String
```

### `InfinitySign`

Returns 1 or -1 for an infinite number with that sign, or 0.

```foundation
fn InfinitySign(value f64) i32
```

### `InsertAll`

Inserts copies of the values of a list at a place of another.

```foundation
fn InsertAll<T>(target cells.List<T>, index i32, source cells.List<T>) void
```

### `IntOfF64`

Drops the fraction like a C cast.

```foundation
fn IntOfF64(value f64) i32
```

### `IntOfI64`

Converts like a C cast.

```foundation
fn IntOfI64(value i64) i32
```

### `IntOfU32`

Converts like a C cast.

```foundation
fn IntOfU32(value u32) i32
```

### `IntOfU64`

Converts like a C cast.

```foundation
fn IntOfU64(value u64) i32
```

### `IntsFilled`

```foundation
fn IntsFilled(size i32, value i32) cells.List<i32>
```

### `IsChar`

Tells whether a number is a character of Unicode.

```foundation
fn IsChar(value u32) bool
```

### `IsControl`

```foundation
fn IsControl(value u32) bool
```

### `IsDirectory`

```foundation
fn IsDirectory(path String) bool
```

### `IsExecutable`

```foundation
fn IsExecutable(path String) bool
```

### `IsGap`

Tells whether a number stands for a missing one.

```foundation
fn IsGap(value f64) bool
```

### `IsHexDigit`

```foundation
fn IsHexDigit(value u32) bool
```

### `IsInfinite`

```foundation
fn IsInfinite(value f64) bool
```

### `IsLower`

```foundation
fn IsLower(value u32) bool
```

### `IsMark`

```foundation
fn IsMark(value u32) bool
```

### `IsPrintable`

```foundation
fn IsPrintable(value u32) bool
```

### `IsPunctuation`

```foundation
fn IsPunctuation(value u32) bool
```

### `IsRegularFile`

```foundation
fn IsRegularFile(path String) bool
```

### `IsUpper`

```foundation
fn IsUpper(value u32) bool
```

### `IsUtf8`

Tells whether a text read from outside holds only whole UTF-8 characters and no zero byte.

```foundation
fn IsUtf8(value String) bool
```

### `IsWide`

```foundation
fn IsWide(value u32) bool
```

### `JoinPath`

Joins the parts of a path with one slash between them.

```foundation
fn JoinPath(parts [String]) String
```

### `LanguageNames`

Returns the languages of messages from the most to the least wanted, ending with C.

```foundation
fn LanguageNames() cells.List<String>
```

### `LastIndexOf`

Returns the byte where the last such part starts, not before a place, or -1.

```foundation
fn LastIndexOf(value String, part String, from i32) i32
```

### `LastIndexOfChar`

Returns the byte where a character last stands, not before a place, or -1.

```foundation
fn LastIndexOfChar(value String, wanted u32, from i32) i32
```

### `ListDirectory`

Returns the names in a directory, sorted, without the directory itself and its parent.

```foundation
fn ListDirectory(path String) Result<cells.List<String>, Fault>
```

### `LoginShell`

Returns the login shell in the account of the person, or "".

```foundation
fn LoginShell() String
```

### `LongOfF64`

Drops the fraction like a C cast.

```foundation
fn LongOfF64(value f64) i64
```

### `LongOfU64`

Converts like a C cast.

```foundation
fn LongOfU64(value u64) i64
```

### `LowerChar`

```foundation
fn LowerChar(value u32) u32
```

### `LowestLong`

Returns the smallest number of 64 bits.

```foundation
fn LowestLong() i64
```

### `MakeDirectories`

Makes a directory and the ones above it. Returns 0 when it is there.

```foundation
fn MakeDirectories(path String) i32
```

### `MakePrivateDirectories`

Makes a directory and the ones above it, open only to the person. Returns 0 when it is there.

```foundation
fn MakePrivateDirectories(path String) i32
```

### `MaxLong`

```foundation
fn MaxLong(left i64, right i64) i64
```

### `MaxUint`

```foundation
fn MaxUint(left u32, right u32) u32
```

### `MinLong`

```foundation
fn MinLong(left i64, right i64) i64
```

### `MinUint`

```foundation
fn MinUint(left u32, right u32) u32
```

### `MonotonicMicros`

Returns the microseconds of a clock that never goes back.

```foundation
fn MonotonicMicros() i64
```

### `MulI32`

Multiplies with the overflow of two's complement numbers.

```foundation
fn MulI32(a i32, b i32) i32
```

### `MulI64`

Multiplies with the overflow of two's complement numbers.

```foundation
fn MulI64(a i64, b i64) i64
```

### `MulU32`

Multiplies and keeps the low 32 bits.

```foundation
fn MulU32(a u32, b u32) u32
```

### `MulU64`

Multiplies and keeps the low 64 bits.

```foundation
fn MulU64(a u64, b u64) u64
```

### `Must`

Returns a value that is known to be there, and stops the program otherwise.

```foundation
fn Must<T>($value Option<T>) T
```

### `NewFault`

```foundation
fn NewFault(code String, message String) Fault
```

### `NewFlagVar`

```foundation
fn NewFlagVar(value bool) Var<bool>
```

### `NewGrid`

Makes a grid from an empty list, filled with one value.

```foundation
fn NewGrid<T>($empty cells.List<T>, rows i32, columns i32, fill T) Grid<T>
```

### `NewIntVar`

```foundation
fn NewIntVar(value i32) Var<i32>
```

### `NewOctets`

Makes bytes that are all zero.

```foundation
fn NewOctets(length i32) Octets
```

### `NewRealVar`

```foundation
fn NewRealVar(value f64) Var<f64>
```

### `NewStopwatch`

```foundation
fn NewStopwatch() Stopwatch
```

### `NewTextVar`

```foundation
fn NewTextVar($value String) Var<String>
```

### `NewUuid`

Returns a new random identifier such as the ones uuidgen writes.

```foundation
fn NewUuid() String
```

### `NewVar`

Makes a shared local. The function copies a value.

```foundation
fn NewVar<T>($value T, $copy fn(T) T) Var<T>
```

### `NoFault`

Returns the absence of a fault.

```foundation
fn NoFault() Fault
```

### `NoGrid`

```foundation
fn NoGrid<T>() Grid<T>
```

### `NoOctets`

Returns the missing bytes.

```foundation
fn NoOctets() Octets
```

### `NoStopwatch`

```foundation
fn NoStopwatch() Stopwatch
```

### `OctetsOf`

Makes a buffer from bytes.

```foundation
fn OctetsOf(values [u8]) Octets
```

### `OctetsOfBytes`

Copies immutable bytes.

```foundation
fn OctetsOfBytes(data bytes.Bytes) Octets
```

### `OctetsOfInts`

```foundation
fn OctetsOfInts(values [i32]) Octets
```

### `OctetsOfRaw`

Copies raw bytes.

```foundation
fn OctetsOfRaw(data *const u8, length u64) Octets
```

### `OctetsOfText`

Returns the bytes of a text.

```foundation
fn OctetsOfText(value String) Octets
```

### `OpenFolder`

Opens a folder to read the names in it.

```foundation
fn OpenFolder(path String) Result<Folder, Fault>
```

### `PadLeft`

Fills with blanks on the left up to a width in characters.

```foundation
fn PadLeft(value String, width i32) String
```

### `PadRight`

Fills with blanks on the right up to a width in characters.

```foundation
fn PadRight(value String, width i32) String
```

### `PadZero`

Fills a number with zeros after its sign up to a width.

```foundation
fn PadZero(value String, width i32) String
```

### `ParseLong`

Reads the whole number a text starts with, or 0.

```foundation
fn ParseLong(value String, base i32) i64
```

### `ParseReal`

Reads the number a text starts with, or 0.

```foundation
fn ParseReal(value String) f64
```

### `ParseUlong`

Reads the whole number without a sign a text starts with, written as in C with 0x or 0 in front of other bases, or 0.

```foundation
fn ParseUlong(value String) u64
```

### `PlainList`

Copies the plain list that widgets give into a shared list of texts.

```foundation
fn PlainList(plain texts.List) cells.List<String>
```

### `PlainTexts`

Copies a shared list of texts into the plain list that widgets take.

```foundation
fn PlainTexts(list cells.List<String>) texts.List
```

### `Print`

```foundation
fn Print(value String) void
```

### `PrintError`

```foundation
fn PrintError(value String) void
```

### `RandomBetween`

Returns a whole number from the first up to but not including the last.

```foundation
fn RandomBetween(first i32, last i32) i32
```

### `RandomReal`

Returns a number from 0 up to but not including 1.

```foundation
fn RandomReal() f64
```

### `RandomUint`

```foundation
fn RandomUint() u32
```

### `RawText`

Returns a run of the bytes as a C string: as they are, up to the first zero byte.

```foundation
fn RawText(data Octets, from i32, amount i32) String
```

### `ReadFile`

Reads a whole file.

```foundation
fn ReadFile(path String) Result<Octets, Fault>
```

### `ReadLong`

Reads the whole number a text starts with in a base and returns how many bytes it takes.

```foundation
fn ReadLong(value String, base i32, &result i64) i32
```

### `ReadReal`

Reads the number a text starts with and returns how many bytes it takes, 0 when there is none.

```foundation
fn ReadReal(value String, &result f64) i32
```

### `RealMicros`

Returns the microseconds since 1970.

```foundation
fn RealMicros() i64
```

### `RealName`

Returns the full name of the person, or the login name.

```foundation
fn RealName() String
```

### `RealOfI64`

```foundation
fn RealOfI64(value i64) f64
```

### `RealOfU64`

```foundation
fn RealOfU64(value u64) f64
```

### `RealText`

Writes a number the way double.to_string does.

```foundation
fn RealText(value f64) String
```

### `RealsFilled`

```foundation
fn RealsFilled(size i32, value f64) cells.List<f64>
```

### `RemoveAll`

Removes every value that another list holds.

```foundation
fn RemoveAll<T>(target cells.List<T>, source cells.List<T>) void
```

### `RemoveFile`

Removes a file or an empty directory. Returns 0 when it is gone.

```foundation
fn RemoveFile(path String) i32
```

### `RenameFile`

Moves a file over another. Returns 0 when it is done.

```foundation
fn RenameFile(from String, to String) i32
```

### `RepeatText`

Returns a character so many times.

```foundation
fn RepeatText(value u32, times i32) String
```

### `ReplaceFile`

Replaces the document of a person: a read only file is refused, a file with other names keeps them,
and one in a folder that takes no new files is written in place.

```foundation
fn ReplaceFile(path String, data Octets) Result<bool, Fault>
```

### `Replaced`

Returns the text with every old part replaced.

```foundation
fn Replaced(value String, old String, fresh String) String
```

### `RetainAll`

Keeps only the values that another list holds.

```foundation
fn RetainAll<T>(target cells.List<T>, source cells.List<T>) void
```

### `Reversed`

Returns the characters in the opposite order.

```foundation
fn Reversed(value String) String
```

### `Say`

Writes a line for people who read the log.

```foundation
fn Say(value String) void
```

### `SetAll`

Copies every entry of a map into another.

```foundation
fn SetAll<K, V>(target cells.Map<K, V>, source cells.Map<K, V>) void
```

### `Shared`

Moves the items of a standard list into a shared list, in the same order.

```foundation
fn Shared<T>($found own collections.List<T>, $copy fn(T) T, $same fn(T, T) bool) cells.List<T>
```

### `ShlI32`

Shifts left and drops the bits that leave the number.

```foundation
fn ShlI32(value i32, count i32) i32
```

### `ShlI64`

Shifts left and drops the bits that leave the number.

```foundation
fn ShlI64(value i64, count i32) i64
```

### `ShlU32`

Shifts left and drops the bits that leave the number.

```foundation
fn ShlU32(value u32, count i32) u32
```

### `ShlU64`

Shifts left and drops the bits that leave the number.

```foundation
fn ShlU64(value u64, count i32) u64
```

### `ShortOfF64`

Drops the fraction like a C cast.

```foundation
fn ShortOfF64(value f64) i16
```

### `ShortOfI32`

Converts like a C cast.

```foundation
fn ShortOfI32(value i32) i16
```

### `ShortOfI64`

Converts like a C cast.

```foundation
fn ShortOfI64(value i64) i16
```

### `ShortOfU16`

Converts like a C cast.

```foundation
fn ShortOfU16(value u16) i16
```

### `ShortOfU32`

Converts like a C cast.

```foundation
fn ShortOfU32(value u32) i16
```

### `ShortOfU64`

Converts like a C cast.

```foundation
fn ShortOfU64(value u64) i16
```

### `Signed`

Puts a plus before a number that has no sign.

```foundation
fn Signed($value String) String
```

### `Single`

Rounds a number to the nearest one a 32 bit float can hold.

```foundation
fn Single(value f64) f64
```

### `SmallOfF64`

Drops the fraction like a C cast.

```foundation
fn SmallOfF64(value f64) i8
```

### `SmallOfI16`

Converts like a C cast.

```foundation
fn SmallOfI16(value i16) i8
```

### `SmallOfI32`

Converts like a C cast.

```foundation
fn SmallOfI32(value i32) i8
```

### `SmallOfI64`

Converts like a C cast.

```foundation
fn SmallOfI64(value i64) i8
```

### `SmallOfU16`

Converts like a C cast.

```foundation
fn SmallOfU16(value u16) i8
```

### `SmallOfU32`

Converts like a C cast.

```foundation
fn SmallOfU32(value u32) i8
```

### `SmallOfU64`

Converts like a C cast.

```foundation
fn SmallOfU64(value u64) i8
```

### `SmallOfU8`

Converts like a C cast.

```foundation
fn SmallOfU8(value u8) i8
```

### `SplitSet`

Splits a text at any character of a set.

```foundation
fn SplitSet(value String, separators String) cells.List<String>
```

### `SubI32`

Subtracts with the overflow of two's complement numbers.

```foundation
fn SubI32(a i32, b i32) i32
```

### `SubI64`

Subtracts with the overflow of two's complement numbers.

```foundation
fn SubI64(a i64, b i64) i64
```

### `SubU32`

Subtracts and goes on from the largest number below zero.

```foundation
fn SubU32(a u32, b u32) u32
```

### `SubU64`

Subtracts and goes on from the largest number below zero.

```foundation
fn SubU64(a u64, b u64) u64
```

### `SystemDataDirectories`

```foundation
fn SystemDataDirectories() cells.List<String>
```

### `TemporaryDirectory`

```foundation
fn TemporaryDirectory() String
```

### `TextFrom`

Returns the bytes from a place up to the first zero byte.

```foundation
fn TextFrom(data Octets, from i32) String
```

### `TextList`

```foundation
fn TextList(values [String]) cells.List<String>
```

### `TextsFilled`

```foundation
fn TextsFilled(size i32, value String) cells.List<String>
```

### `TryInt`

```foundation
fn TryInt(value String, &result i32) bool
```

### `TryIntIn`

Reads a text that is only a whole number in a base and fits in 32 bits.

```foundation
fn TryIntIn(value String, base i32, &result i32) bool
```

### `TryLong`

Reads a text that is a whole number and nothing else, and that fits in 64 bits.

```foundation
fn TryLong(value String, &result i64) bool
```

### `TryLongIn`

Reads a text that is only a whole number in a base.

```foundation
fn TryLongIn(value String, base i32, &result i64) bool
```

### `TryReal`

Reads a text that is a number and nothing else, and that a double can hold.

```foundation
fn TryReal(value String, &result f64) bool
```

### `TryUint`

```foundation
fn TryUint(value String, &result u32) bool
```

### `TryUlong`

```foundation
fn TryUlong(value String, &result u64) bool
```

### `TryUlongIn`

Reads a text that is only a whole number in a base; the digits before anything else are kept in the result.

```foundation
fn TryUlongIn(value String, base i32, &result u64) bool
```

### `UintOfF64`

Drops the fraction like a C cast.

```foundation
fn UintOfF64(value f64) u32
```

### `UintOfI16`

Converts like a C cast.

```foundation
fn UintOfI16(value i16) u32
```

### `UintOfI32`

Converts like a C cast.

```foundation
fn UintOfI32(value i32) u32
```

### `UintOfI64`

Converts like a C cast.

```foundation
fn UintOfI64(value i64) u32
```

### `UintOfI8`

Converts like a C cast.

```foundation
fn UintOfI8(value i8) u32
```

### `UintOfU64`

Converts like a C cast.

```foundation
fn UintOfU64(value u64) u32
```

### `UlongOfF64`

Drops the fraction like a C cast.

```foundation
fn UlongOfF64(value f64) u64
```

### `UlongOfI16`

Converts like a C cast.

```foundation
fn UlongOfI16(value i16) u64
```

### `UlongOfI32`

Converts like a C cast.

```foundation
fn UlongOfI32(value i32) u64
```

### `UlongOfI64`

Converts like a C cast.

```foundation
fn UlongOfI64(value i64) u64
```

### `UlongOfI8`

Converts like a C cast.

```foundation
fn UlongOfI8(value i8) u64
```

### `Unescaped`

Returns the text with the escapes replaced by what they stand for.

```foundation
fn Unescaped(value String) String
```

### `Up`

Returns the uppercase text.

```foundation
fn Up(value String) String
```

### `UpperChar`

```foundation
fn UpperChar(value u32) u32
```

### `UserCacheDirectory`

```foundation
fn UserCacheDirectory() String
```

### `UserConfigDirectory`

```foundation
fn UserConfigDirectory() String
```

### `UserDataDirectory`

```foundation
fn UserDataDirectory() String
```

### `UserName`

```foundation
fn UserName() String
```

### `UserRuntimeDirectory`

The folder for files that live as long as the session, or the cache folder when the session has none.

```foundation
fn UserRuntimeDirectory() String
```

### `UshortOfF64`

Drops the fraction like a C cast.

```foundation
fn UshortOfF64(value f64) u16
```

### `UshortOfI16`

Converts like a C cast.

```foundation
fn UshortOfI16(value i16) u16
```

### `UshortOfI32`

Converts like a C cast.

```foundation
fn UshortOfI32(value i32) u16
```

### `UshortOfI64`

Converts like a C cast.

```foundation
fn UshortOfI64(value i64) u16
```

### `UshortOfI8`

Converts like a C cast.

```foundation
fn UshortOfI8(value i8) u16
```

### `UshortOfU32`

Converts like a C cast.

```foundation
fn UshortOfU32(value u32) u16
```

### `UshortOfU64`

Converts like a C cast.

```foundation
fn UshortOfU64(value u64) u16
```

### `ValidText`

Returns the text with each broken byte replaced by the replacement character.

```foundation
fn ValidText(value String) String
```

### `ValueOr`

Returns a value that may be missing, or another one instead.

```foundation
fn ValueOr<T>($value Option<T>, $fallback T) T
```

### `Warn`

```foundation
fn Warn(value String) void
```

### `WriteFile`

Replaces a file as a whole: the old one stays until the new one is complete.

```foundation
fn WriteFile(path String, data Octets) Result<bool, Fault>
```

### `WritePrivateFile`

Replaces a file as a whole and leaves it readable only to the person, also when it was open before.

```foundation
fn WritePrivateFile(path String, data Octets) Result<bool, Fault>
```
