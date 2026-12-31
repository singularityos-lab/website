---
title: sinty.platform
description: Public Foundation API of sinty.platform, generated from the .fn sources.
sidebar:
  order: 36
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/platform).

## Types

### `Checksum`

A digest being computed, for several owners.

```foundation
struct Checksum
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Checksum
```

##### `Copy`

Returns a new digest that has seen the same bytes.

```foundation
fn Copy(self) Checksum
```

##### `GetDigest`

Returns the bytes of the digest and closes it.

```foundation
fn GetDigest(self) values.Octets
```

##### `GetString`

Returns the digest in hexadecimal and closes it.

```foundation
fn GetString(self) String
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Reset`

```foundation
fn Reset(self) void
```

##### `Same`

```foundation
fn Same(self, other Checksum) bool
```

##### `Update`

Adds the first bytes, or all of them when the count is negative.

```foundation
fn Update(self, data values.Octets, count i32) void
```

##### `UpdateText`

```foundation
fn UpdateText(self, value String) void
```

### `Date`

A day of the Gregorian calendar, counted from 1 for the first day of year 1; 0 is no day.

```foundation
struct Date
```

#### Fields

##### `Julian`

```foundation
Julian u32
```

#### Methods

##### `AddDays`

```foundation
fn AddDays(self, days u32) Date
```

##### `AddMonths`

```foundation
fn AddMonths(self, months u32) Date
```

##### `AddYears`

```foundation
fn AddYears(self, years i32) Date
```

##### `Compare`

```foundation
fn Compare(self, other Date) i32
```

##### `DaysBetween`

Returns the days from this day to another.

```foundation
fn DaysBetween(self, other Date) i32
```

##### `GetDay`

```foundation
fn GetDay(self) i32
```

##### `GetDayOfYear`

```foundation
fn GetDayOfYear(self) i32
```

##### `GetJulian`

```foundation
fn GetJulian(self) u32
```

##### `GetMonth`

```foundation
fn GetMonth(self) i32
```

##### `GetWeekday`

Returns 1 for Monday to 7 for Sunday, 0 for no day.

```foundation
fn GetWeekday(self) i32
```

##### `GetYear`

```foundation
fn GetYear(self) i32
```

##### `IsNull`

Tells whether there is no date.

```foundation
fn IsNull(self) bool
```

##### `IsValid`

```foundation
fn IsValid(self) bool
```

##### `SubtractDays`

```foundation
fn SubtractDays(self, days u32) Date
```

##### `SubtractMonths`

```foundation
fn SubtractMonths(self, months u32) Date
```

### `DateTime`

A moment in a time zone, for several owners; the null one stands for a date that does not exist.

```foundation
struct DateTime
```

#### Methods

##### `Add`

```foundation
fn Add(self, micros i64) DateTime
```

##### `AddDays`

```foundation
fn AddDays(self, days i32) DateTime
```

##### `AddFull`

```foundation
fn AddFull(self, years i32, months i32, days i32, hours i32, minutes i32, seconds f64) DateTime
```

##### `AddHours`

```foundation
fn AddHours(self, hours i32) DateTime
```

##### `AddMinutes`

```foundation
fn AddMinutes(self, minutes i32) DateTime
```

##### `AddMonths`

```foundation
fn AddMonths(self, months i32) DateTime
```

##### `AddSeconds`

```foundation
fn AddSeconds(self, seconds f64) DateTime
```

##### `AddWeeks`

```foundation
fn AddWeeks(self, weeks i32) DateTime
```

##### `AddYears`

```foundation
fn AddYears(self, years i32) DateTime
```

##### `Clone`

```foundation
fn Clone(self) DateTime
```

##### `Compare`

```foundation
fn Compare(self, other DateTime) i32
```

##### `Difference`

Returns the microseconds since another moment.

```foundation
fn Difference(self, begin DateTime) i64
```

##### `Equal`

```foundation
fn Equal(self, other DateTime) bool
```

##### `Format`

Writes the moment by a pattern in the language of the user, empty when the pattern is wrong.

```foundation
fn Format(self, pattern String) String
```

##### `FormatIso8601`

```foundation
fn FormatIso8601(self) String
```

##### `GetDayOfMonth`

```foundation
fn GetDayOfMonth(self) i32
```

##### `GetDayOfWeek`

```foundation
fn GetDayOfWeek(self) i32
```

##### `GetDayOfYear`

```foundation
fn GetDayOfYear(self) i32
```

##### `GetHour`

```foundation
fn GetHour(self) i32
```

##### `GetMicrosecond`

```foundation
fn GetMicrosecond(self) i32
```

##### `GetMinute`

```foundation
fn GetMinute(self) i32
```

##### `GetMonth`

```foundation
fn GetMonth(self) i32
```

##### `GetSecond`

```foundation
fn GetSecond(self) i32
```

##### `GetSeconds`

```foundation
fn GetSeconds(self) f64
```

##### `GetTimezone`

```foundation
fn GetTimezone(self) TimeZone
```

##### `GetTimezoneAbbreviation`

```foundation
fn GetTimezoneAbbreviation(self) String
```

##### `GetUtcOffset`

```foundation
fn GetUtcOffset(self) i64
```

##### `GetWeekNumberingYear`

```foundation
fn GetWeekNumberingYear(self) i32
```

##### `GetWeekOfYear`

```foundation
fn GetWeekOfYear(self) i32
```

##### `GetYear`

```foundation
fn GetYear(self) i32
```

##### `GetYmd`

```foundation
fn GetYmd(self, &year i32, &month i32, &day i32) void
```

##### `Hash`

```foundation
fn Hash(self) u32
```

##### `IsDaylightSavings`

```foundation
fn IsDaylightSavings(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Plain`

Returns the date for functions of sit.gio.

```foundation
fn Plain(self) gio.DateTime
```

##### `Same`

```foundation
fn Same(self, other DateTime) bool
```

##### `ToLocal`

```foundation
fn ToLocal(self) DateTime
```

##### `ToTimezone`

```foundation
fn ToTimezone(self, zone TimeZone) DateTime
```

##### `ToUnix`

```foundation
fn ToUnix(self) i64
```

##### `ToUnixUsec`

```foundation
fn ToUnixUsec(self) i64
```

##### `ToUtc`

```foundation
fn ToUtc(self) DateTime
```

### `File`

The name of a file, for several owners; the file itself need not exist.

```foundation
struct File
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) File
```

##### `Copy`

Copies the file with its permissions to another place, over an old file only when asked.

```foundation
fn Copy(self, target File, overwrite bool) Result<bool, values.Fault>
```

##### `Delete`

```foundation
fn Delete(self) Result<bool, values.Fault>
```

##### `Equal`

Tells whether both name the same file.

```foundation
fn Equal(self, other File) bool
```

##### `GetBasename`

```foundation
fn GetBasename(self) Option<String>
```

##### `GetChild`

```foundation
fn GetChild(self, name String) File
```

##### `GetParent`

Returns the folder that holds the file, or the null file for the top one.

```foundation
fn GetParent(self) File
```

##### `GetParseName`

```foundation
fn GetParseName(self) String
```

##### `GetPath`

Returns the path, when the file is on this machine.

```foundation
fn GetPath(self) Option<String>
```

##### `GetUri`

```foundation
fn GetUri(self) String
```

##### `GetUriScheme`

```foundation
fn GetUriScheme(self) Option<String>
```

##### `IsDirectory`

```foundation
fn IsDirectory(self) bool
```

##### `IsNative`

```foundation
fn IsNative(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `LoadContents`

Reads the whole file.

```foundation
fn LoadContents(self) Result<values.Octets, values.Fault>
```

##### `QueryExists`

```foundation
fn QueryExists(self) bool
```

##### `ReplaceContents`

Replaces the contents and keeps the permissions, the owner and the other names of the file.

```foundation
fn ReplaceContents(self, data values.Octets) Result<bool, values.Fault>
```

##### `ResolveRelativePath`

```foundation
fn ResolveRelativePath(self, name String) File
```

##### `Same`

```foundation
fn Same(self, other File) bool
```

### `FileEnumerator`

The files of a folder, one after the other.

```foundation
struct FileEnumerator
```

Implements: `cells.Handle<FileEnumerator>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) FileEnumerator
```

##### `Close`

```foundation
fn Close(self) bool
```

##### `GetChild`

```foundation
fn GetChild(self, info FileInfo) File
```

##### `GetContainer`

```foundation
fn GetContainer(self) File
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `NextFile`

Returns the next file, or no information after the last one.

```foundation
fn NextFile(self) FileInfo
```

##### `NextFiles`

Returns up to some files at once; none is left when the list is empty.

```foundation
fn NextFiles(self, count i32) cells.List<FileInfo>
```

##### `Same`

```foundation
fn Same(self, other FileEnumerator) bool
```

### `FileInfo`

What a file system tells about a file, for several owners.

```foundation
struct FileInfo
```

Implements: `cells.Handle<FileInfo>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) FileInfo
```

##### `GetAccessDateTime`

```foundation
fn GetAccessDateTime(self) DateTime
```

##### `GetAttributeBoolean`

```foundation
fn GetAttributeBoolean(self, name String) bool
```

##### `GetAttributeByteString`

```foundation
fn GetAttributeByteString(self, name String) Option<String>
```

##### `GetAttributeInt32`

```foundation
fn GetAttributeInt32(self, name String) i32
```

##### `GetAttributeInt64`

```foundation
fn GetAttributeInt64(self, name String) i64
```

##### `GetAttributeString`

```foundation
fn GetAttributeString(self, name String) Option<String>
```

##### `GetAttributeUint32`

```foundation
fn GetAttributeUint32(self, name String) u32
```

##### `GetAttributeUint64`

Returns a number the file system keeps under an attribute name, or 0.

```foundation
fn GetAttributeUint64(self, name String) u64
```

##### `GetContentType`

Returns the type of the contents, found from the name and the first bytes.

```foundation
fn GetContentType(self) Option<String>
```

##### `GetCreationDateTime`

```foundation
fn GetCreationDateTime(self) DateTime
```

##### `GetDisplayName`

```foundation
fn GetDisplayName(self) String
```

##### `GetEditName`

```foundation
fn GetEditName(self) String
```

##### `GetFileType`

```foundation
fn GetFileType(self) FileKind
```

##### `GetIconName`

Returns the name of the icon of the type of the file.

```foundation
fn GetIconName(self) Option<String>
```

##### `GetIsBackup`

```foundation
fn GetIsBackup(self) bool
```

##### `GetIsHidden`

Tells whether the name starts with a dot or the folder lists it in its .hidden file.

```foundation
fn GetIsHidden(self) bool
```

##### `GetIsSymlink`

```foundation
fn GetIsSymlink(self) bool
```

##### `GetModificationDateTime`

```foundation
fn GetModificationDateTime(self) DateTime
```

##### `GetName`

```foundation
fn GetName(self) String
```

##### `GetSize`

```foundation
fn GetSize(self) i64
```

##### `GetSymlinkTarget`

```foundation
fn GetSymlinkTarget(self) Option<String>
```

##### `HasAttribute`

```foundation
fn HasAttribute(self, name String) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other FileInfo) bool
```

### `FileMonitor`

A watch on a file or folder, for several owners. It reports until Cancel is called.

```foundation
struct FileMonitor
```

Implements: `cells.Handle<FileMonitor>`.

#### Methods

##### `Cancel`

```foundation
fn Cancel(self) bool
```

##### `Clone`

```foundation
fn Clone(self) FileMonitor
```

##### `Disconnect`

```foundation
fn Disconnect(self, id u64) void
```

##### `IsCancelled`

```foundation
fn IsCancelled(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `OnChanged`

Calls a function with the file, the other file of a move and what happened.

```foundation
fn OnChanged(self, $changed fn(File, File, FileChange) void) u64
```

##### `Same`

```foundation
fn Same(self, other FileMonitor) bool
```

##### `SetRateLimit`

```foundation
fn SetRateLimit(self, _milliseconds i32) void
```

### `Hmac`

A keyed digest being computed, for several owners.

```foundation
struct Hmac
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Hmac
```

##### `GetDigest`

```foundation
fn GetDigest(self) values.Octets
```

##### `GetString`

```foundation
fn GetString(self) String
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other Hmac) bool
```

##### `Update`

```foundation
fn Update(self, data values.Octets, count i32) void
```

### `KeyFile`

A file of groups with keys and values, for several owners.

```foundation
struct KeyFile
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) KeyFile
```

##### `GetBoolean`

```foundation
fn GetBoolean(self, group String, key String) Result<bool, values.Fault>
```

##### `GetDouble`

```foundation
fn GetDouble(self, group String, key String) Result<f64, values.Fault>
```

##### `GetGroups`

```foundation
fn GetGroups(self) cells.List<String>
```

##### `GetInt64`

```foundation
fn GetInt64(self, group String, key String) Result<i64, values.Fault>
```

##### `GetInteger`

```foundation
fn GetInteger(self, group String, key String) Result<i32, values.Fault>
```

##### `GetKeys`

```foundation
fn GetKeys(self, group String) Result<cells.List<String>, values.Fault>
```

##### `GetLocaleString`

Returns a text in the language of the user.

```foundation
fn GetLocaleString(self, group String, key String) Result<String, values.Fault>
```

##### `GetStartGroup`

```foundation
fn GetStartGroup(self) Option<String>
```

##### `GetString`

```foundation
fn GetString(self, group String, key String) Result<String, values.Fault>
```

##### `GetStringList`

```foundation
fn GetStringList(self, group String, key String) Result<cells.List<String>, values.Fault>
```

##### `GetUint64`

```foundation
fn GetUint64(self, group String, key String) Result<u64, values.Fault>
```

##### `GetValue`

Returns a value as it is written.

```foundation
fn GetValue(self, group String, key String) Result<String, values.Fault>
```

##### `HasGroup`

```foundation
fn HasGroup(self, group String) bool
```

##### `HasKey`

```foundation
fn HasKey(self, group String, key String) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `LoadFromBytes`

```foundation
fn LoadFromBytes(self, data values.Octets, flags i32) Result<bool, values.Fault>
```

##### `LoadFromData`

Reads the file from a text, replacing what was there.

```foundation
fn LoadFromData(self, source String, flags i32) Result<bool, values.Fault>
```

##### `LoadFromFile`

```foundation
fn LoadFromFile(self, path String, flags i32) Result<bool, values.Fault>
```

##### `RemoveGroup`

```foundation
fn RemoveGroup(self, group String) Result<bool, values.Fault>
```

##### `RemoveKey`

```foundation
fn RemoveKey(self, group String, key String) Result<bool, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other KeyFile) bool
```

##### `SaveToFile`

```foundation
fn SaveToFile(self, path String) Result<bool, values.Fault>
```

##### `SetBoolean`

```foundation
fn SetBoolean(self, group String, key String, value bool) void
```

##### `SetDouble`

```foundation
fn SetDouble(self, group String, key String, value f64) void
```

##### `SetInt64`

```foundation
fn SetInt64(self, group String, key String, value i64) void
```

##### `SetInteger`

```foundation
fn SetInteger(self, group String, key String, value i32) void
```

##### `SetString`

```foundation
fn SetString(self, group String, key String, value String) void
```

##### `SetStringList`

```foundation
fn SetStringList(self, group String, key String, items cells.List<String>) void
```

##### `SetUint64`

```foundation
fn SetUint64(self, group String, key String, value u64) void
```

##### `SetValue`

Sets a value as it is to be written.

```foundation
fn SetValue(self, group String, key String, value String) void
```

##### `ToData`

Returns the whole text of the file.

```foundation
fn ToData(self) String
```

### `MatchInfo`

The current match of a search, for several owners.

```foundation
struct MatchInfo
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) MatchInfo
```

##### `Fetch`

Returns the text of a group, empty when it took no part.

```foundation
fn Fetch(self, group i32) Option<String>
```

##### `FetchAll`

Returns the texts of all groups.

```foundation
fn FetchAll(self) cells.List<String>
```

##### `FetchNamed`

Returns the text of a named group.

```foundation
fn FetchNamed(self, name String) Option<String>
```

##### `FetchPos`

Gives the bytes a group covers, -1 twice when it took no part.

```foundation
fn FetchPos(self, group i32, &begin i32, &end i32) bool
```

##### `GetMatchCount`

Counts the groups up to the last one that took part, the whole match included.

```foundation
fn GetMatchCount(self) i32
```

##### `GetString`

Returns the searched text.

```foundation
fn GetString(self) String
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Matches`

Tells whether there is a current match.

```foundation
fn Matches(self) bool
```

##### `Next`

Moves to the next match.

```foundation
fn Next(self) bool
```

##### `Same`

```foundation
fn Same(self, other MatchInfo) bool
```

### `Rand`

A generator of numbers for several owners; the same seed gives the same numbers.

```foundation
struct Rand
```

#### Methods

##### `Boolean`

```foundation
fn Boolean(self) bool
```

##### `Clone`

```foundation
fn Clone(self) Rand
```

##### `DoubleRange`

```foundation
fn DoubleRange(self, begin f64, end f64) f64
```

##### `IntRange`

Returns a number from the first to just under the last.

```foundation
fn IntRange(self, begin i32, end i32) i32
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `NextDouble`

Returns a number from 0 to just under 1.

```foundation
fn NextDouble(self) f64
```

##### `NextInt`

```foundation
fn NextInt(self) u32
```

##### `Same`

```foundation
fn Same(self, other Rand) bool
```

##### `SetSeed`

```foundation
fn SetSeed(self, seed u32) void
```

### `Regex`

A compiled pattern for several owners.

```foundation
struct Regex
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Regex
```

##### `GetCaptureCount`

```foundation
fn GetCaptureCount(self) i32
```

##### `GetPattern`

```foundation
fn GetPattern(self) String
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Match`

Looks for the first match.

```foundation
fn Match(self, subject String) MatchInfo
```

##### `MatchFrom`

Looks for the first match from a byte on.

```foundation
fn MatchFrom(self, subject String, start i32) MatchInfo
```

##### `Matches`

Tells whether the pattern matches somewhere.

```foundation
fn Matches(self, subject String) bool
```

##### `Replace`

Replaces every match by a text where \1, \g<1>, \0 and \g<name> stand for groups and \n, \t and the like
for characters.

```foundation
fn Replace(self, subject String, start i32, fresh String) Result<String, values.Fault>
```

##### `ReplaceLiteral`

Replaces every match by plain text.

```foundation
fn ReplaceLiteral(self, subject String, start i32, fresh String) Result<String, values.Fault>
```

##### `ReplaceWith`

Replaces every match by what the function writes, until it returns true.

```foundation
fn ReplaceWith(self, subject String, start i32, write fn(MatchInfo, cells.Writer) bool) Result<String, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other Regex) bool
```

##### `Split`

Cuts a text at every match, into at most so many parts when the limit is above 0; the groups of the
pattern become parts too.

```foundation
fn Split(self, subject String, limit i32) cells.List<String>
```

### `TimeZone`

A time zone for several owners.

```foundation
struct TimeZone
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) TimeZone
```

##### `FindInterval`

Returns the interval that holds a universal time in seconds, or -1.

```foundation
fn FindInterval(self, time i64) i32
```

##### `GetAbbreviation`

```foundation
fn GetAbbreviation(self, interval i32) String
```

##### `GetIdentifier`

```foundation
fn GetIdentifier(self) String
```

##### `GetOffset`

```foundation
fn GetOffset(self, interval i32) i32
```

##### `IsDst`

```foundation
fn IsDst(self, interval i32) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other TimeZone) bool
```

## Enums

### `ChecksumType`

The kinds of digest.

```foundation
enum ChecksumType
```

#### Methods

##### `GetLength`

Counts the bytes of a digest.

```foundation
fn GetLength(self) i32
```

#### Variants

##### `Md5`

```foundation
Md5
```

##### `Sha1`

```foundation
Sha1
```

##### `Sha256`

```foundation
Sha256
```

##### `Sha512`

```foundation
Sha512
```

##### `Sha384`

```foundation
Sha384
```

### `FileChange`

What happened to a watched file.

```foundation
enum FileChange
```

#### Methods

##### `Same`

```foundation
fn Same(self, other FileChange) bool
```

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Changed`

```foundation
Changed
```

##### `ChangesDone`

```foundation
ChangesDone
```

##### `Deleted`

```foundation
Deleted
```

##### `Created`

```foundation
Created
```

##### `AttributeChanged`

```foundation
AttributeChanged
```

##### `PreUnmount`

```foundation
PreUnmount
```

##### `Unmounted`

```foundation
Unmounted
```

##### `Moved`

```foundation
Moved
```

##### `Renamed`

```foundation
Renamed
```

##### `MovedIn`

```foundation
MovedIn
```

##### `MovedOut`

```foundation
MovedOut
```

### `FileKind`

The kind of a file.

```foundation
enum FileKind
```

#### Methods

##### `Same`

```foundation
fn Same(self, other FileKind) bool
```

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Unknown`

```foundation
Unknown
```

##### `Regular`

```foundation
Regular
```

##### `Directory`

```foundation
Directory
```

##### `SymbolicLink`

```foundation
SymbolicLink
```

##### `Special`

```foundation
Special
```

## Functions

### `Acosh`

```foundation
fn Acosh(value f64) f64
```

### `Asinh`

```foundation
fn Asinh(value f64) f64
```

### `Atanh`

```foundation
fn Atanh(value f64) f64
```

### `BesselJ`

Returns the Bessel function of the first kind of an integer order.

```foundation
fn BesselJ(order i32, value f64) f64
```

### `BesselJ0`

```foundation
fn BesselJ0(value f64) f64
```

### `BesselJ1`

```foundation
fn BesselJ1(value f64) f64
```

### `BesselY`

Returns the Bessel function of the second kind of an integer order.

```foundation
fn BesselY(order i32, value f64) f64
```

### `BesselY0`

```foundation
fn BesselY0(value f64) f64
```

### `BesselY1`

```foundation
fn BesselY1(value f64) f64
```

### `CaseFold`

Returns a text without case, for comparing.

```foundation
fn CaseFold(value String) String
```

### `ComputeForOctets`

```foundation
fn ComputeForOctets(kind ChecksumType, data values.Octets) String
```

### `ComputeForText`

```foundation
fn ComputeForText(kind ChecksumType, value String) String
```

### `Convert`

Converts bytes from one charset to another.

```foundation
fn Convert(data values.Octets, to String, from String) Result<values.Octets, values.Fault>
```

### `CopyFile`

Copies a file with its permissions; the flags are those of GLib.FileCopyFlags.

```foundation
fn CopyFile(source File, target File, flags u32) Result<bool, values.Fault>
```

### `Cosh`

```foundation
fn Cosh(value f64) f64
```

### `CurrentDirectory`

Returns the folder the program runs in.

```foundation
fn CurrentDirectory() String
```

### `DateOf`

Returns a day, or no day when it does not exist.

```foundation
fn DateOf(day i32, month i32, year i32) Date
```

### `DateOfJulian`

Returns the day with a number.

```foundation
fn DateOfJulian(julian u32) Date
```

### `DateTimeFromIso8601`

Reads an ISO 8601 text; the zone is used when the text names none.

```foundation
fn DateTimeFromIso8601(value String, zone TimeZone) DateTime
```

### `DateTimeFromUnixLocal`

```foundation
fn DateTimeFromUnixLocal(seconds i64) DateTime
```

### `DateTimeFromUnixUtc`

```foundation
fn DateTimeFromUnixUtc(seconds i64) DateTime
```

### `DateTimeLocal`

```foundation
fn DateTimeLocal(year i32, month i32, day i32, hour i32, minute i32, seconds f64) DateTime
```

### `DateTimeNow`

```foundation
fn DateTimeNow(zone TimeZone) DateTime
```

### `DateTimeNowLocal`

```foundation
fn DateTimeNowLocal() DateTime
```

### `DateTimeNowUtc`

```foundation
fn DateTimeNowUtc() DateTime
```

### `DateTimeOf`

Returns a date of sit.gio as a shared date.

```foundation
fn DateTimeOf(value gio.DateTime) DateTime
```

### `DateTimeUtc`

```foundation
fn DateTimeUtc(year i32, month i32, day i32, hour i32, minute i32, seconds f64) DateTime
```

### `DaysInMonth`

Counts the days of a month, 0 when there is no such month.

```foundation
fn DaysInMonth(month i32, year i32) i32
```

### `DigestOf`

Returns the digest of some bytes.

```foundation
fn DigestOf(kind ChecksumType, data values.Octets) values.Octets
```

### `EnumerateChildren`

Lists a folder.

```foundation
fn EnumerateChildren(file File, follow bool) Result<FileEnumerator, values.Fault>
```

### `Erf`

```foundation
fn Erf(value f64) f64
```

### `Erfc`

Returns one minus the error function without losing small tails.

```foundation
fn Erfc(value f64) f64
```

### `Expm1`

```foundation
fn Expm1(value f64) f64
```

### `FaultOfErrno`

Returns an error number of the system as a fault of GLib.IOError, with a text before the reason.

```foundation
fn FaultOfErrno(errno i32, before String) values.Fault
```

### `FaultOfIo`

Returns an error of a file operation as a fault of GLib.IOError.

```foundation
fn FaultOfIo(error gio.GioError) values.Fault
```

### `FileForCommandLine`

Names a file by a path or an address, as people write it.

```foundation
fn FileForCommandLine(name String) File
```

### `FileForPath`

Names a file by its path; a relative one starts at the current folder.

```foundation
fn FileForPath(path String) File
```

### `FileForUri`

```foundation
fn FileForUri(uri String) File
```

### `Gamma`

```foundation
fn Gamma(value f64) f64
```

### `GuessContentType`

Guesses the content type of a file from its name and what it holds.

```foundation
fn GuessContentType(name String, data values.Octets) String
```

### `HexText`

Returns bytes in hexadecimal.

```foundation
fn HexText(data values.Octets) String
```

### `HmacOf`

Returns the keyed digest of some bytes.

```foundation
fn HmacOf(kind ChecksumType, key values.Octets, data values.Octets) values.Octets
```

### `IsLeapYear`

Tells whether a year has 366 days.

```foundation
fn IsLeapYear(year i32) bool
```

### `KeepComments`

Keeps the comments of the file.

```foundation
fn KeepComments() i32
```

### `KeepTranslations`

Keeps the texts of every language.

```foundation
fn KeepTranslations() i32
```

### `KnownRegex`

Compiles a pattern that is known to be right.

```foundation
fn KnownRegex(pattern String, options i32) Regex
```

### `Log1p`

```foundation
fn Log1p(value f64) f64
```

### `LogGamma`

Returns the natural logarithm of the absolute value of the gamma function.

```foundation
fn LogGamma(value f64) f64
```

### `MakeDirectory`

```foundation
fn MakeDirectory(file File) Result<bool, values.Fault>
```

### `MakeDirectoryWithParents`

Makes a folder and the ones above it; an existing folder is a fault.

```foundation
fn MakeDirectoryWithParents(file File) Result<bool, values.Fault>
```

### `MakeTemporaryFolder`

Makes a new private folder in the temporary folder of the session; the pattern ends with XXXXXX.

```foundation
fn MakeTemporaryFolder(pattern String) Result<String, values.Fault>
```

### `MonitorFile`

Watches a file, or the files of a folder.

```foundation
fn MonitorFile(file File, folder bool) Result<FileMonitor, values.Fault>
```

### `MoveFile`

Moves a file or folder; between file systems a file is copied and removed. The flags are those of GLib.FileCopyFlags.

```foundation
fn MoveFile(source File, target File, flags u32) Result<bool, values.Fault>
```

### `NewChecksum`

```foundation
fn NewChecksum(kind ChecksumType) Checksum
```

### `NewDateTime`

Makes a moment, or the null one when the date does not exist.

```foundation
fn NewDateTime(zone TimeZone, year i32, month i32, day i32, hour i32, minute i32, seconds f64) DateTime
```

### `NewHmac`

```foundation
fn NewHmac(kind ChecksumType, key values.Octets) Hmac
```

### `NewKeyFile`

Makes an empty file.

```foundation
fn NewKeyFile() KeyFile
```

### `NewRand`

```foundation
fn NewRand() Rand
```

### `NewRandWithSeed`

```foundation
fn NewRandWithSeed(seed u32) Rand
```

### `NewRegex`

Compiles a pattern; the options are RegexCaseless and the others, combined with |.

```foundation
fn NewRegex(pattern String, options i32) Result<Regex, values.Fault>
```

### `NewTimeZone`

Returns a zone by name, or universal time when nobody knows it.

```foundation
fn NewTimeZone(name String) TimeZone
```

### `NoChecksum`

```foundation
fn NoChecksum() Checksum
```

### `NoDate`

Returns no day.

```foundation
fn NoDate() Date
```

### `NoDateTime`

Returns the null moment.

```foundation
fn NoDateTime() DateTime
```

### `NoFile`

```foundation
fn NoFile() File
```

### `NoFileEnumerator`

```foundation
fn NoFileEnumerator() FileEnumerator
```

### `NoFileInfo`

```foundation
fn NoFileInfo() FileInfo
```

### `NoFileMonitor`

```foundation
fn NoFileMonitor() FileMonitor
```

### `NoHmac`

```foundation
fn NoHmac() Hmac
```

### `NoKeyFile`

```foundation
fn NoKeyFile() KeyFile
```

### `NoMatchInfo`

Returns the null search.

```foundation
fn NoMatchInfo() MatchInfo
```

### `NoRand`

```foundation
fn NoRand() Rand
```

### `NoRegex`

Returns the null pattern.

```foundation
fn NoRegex() Regex
```

### `NoTimeZone`

Returns the null time zone.

```foundation
fn NoTimeZone() TimeZone
```

### `NormalizeAll`

Returns a text with its characters taken apart and variants such as ligatures replaced by plain ones.

```foundation
fn NormalizeAll(value String) String
```

### `NormalizeAllCompose`

Returns a text with accents joined to their letters and variants replaced by plain ones.

```foundation
fn NormalizeAllCompose(value String) String
```

### `NormalizeDefault`

Returns a text with its characters taken apart: accents become characters of their own.

```foundation
fn NormalizeDefault(value String) String
```

### `NormalizeDefaultCompose`

Returns a text with accents joined to their letters.

```foundation
fn NormalizeDefaultCompose(value String) String
```

### `OpenTemporary`

Makes a new empty file in the temporary folder of the session and returns its path; XXXXXX in the name becomes free letters.

```foundation
fn OpenTemporary(pattern String) Result<String, values.Fault>
```

### `OsInfo`

Returns a line of the description of the system, such as PRETTY_NAME.

```foundation
fn OsInfo(key String) Option<String>
```

### `ParseXml`

Reads an XML document in the encoding it declares; the result is null when it cannot be read.

```foundation
fn ParseXml(data values.Octets, options i32) xmldoc.Document
```

### `PathOfUri`

Returns the path of a file address.

```foundation
fn PathOfUri(uri String) Option<String>
```

### `QueryFileKind`

Returns the kind of a file, unknown when it does not exist.

```foundation
fn QueryFileKind(file File, follow bool) FileKind
```

### `QueryInfo`

Asks the file system about a file; follow looks through a symbolic link.

```foundation
fn QueryInfo(file File, follow bool) Result<FileInfo, values.Fault>
```

### `RegexCaseless`

Matches letters of both cases.

```foundation
fn RegexCaseless() i32
```

### `RegexDotAll`

Lets a dot match line ends.

```foundation
fn RegexDotAll() i32
```

### `RegexEscape`

Returns a pattern that matches a text as it is.

```foundation
fn RegexEscape(value String) String
```

### `RegexExtended`

Ignores blanks and comments in the pattern.

```foundation
fn RegexExtended() i32
```

### `RegexMatchSimple`

Tells whether a pattern matches somewhere in a text.

```foundation
fn RegexMatchSimple(pattern String, subject String, options i32) bool
```

### `RegexMultiline`

Lets ^ and $ match at every line.

```foundation
fn RegexMultiline() i32
```

### `RegexOptimize`

Asks for a faster pattern; it changes no result.

```foundation
fn RegexOptimize() i32
```

### `RegexSplitSimple`

Cuts a text at every match of a pattern.

```foundation
fn RegexSplitSimple(pattern String, subject String, options i32) cells.List<String>
```

### `RenameOver`

Moves a file over another; the fault holds only the reason of the system.

```foundation
fn RenameOver(from String, to String) Result<bool, values.Fault>
```

### `SetEnvironment`

Sets a variable of this process, over the one that is there when over is set.

```foundation
fn SetEnvironment(name String, value String, over bool) bool
```

### `SetModifiedTime`

Gives a file a new time of change, in seconds.

```foundation
fn SetModifiedTime(file File, seconds u64) Result<bool, values.Fault>
```

### `SetUnixMode`

Gives a file new permissions.

```foundation
fn SetUnixMode(file File, mode u32) Result<bool, values.Fault>
```

### `Sinh`

```foundation
fn Sinh(value f64) f64
```

### `TimeZoneIdentifier`

Returns a zone by name, or the null zone when nobody knows it.

```foundation
fn TimeZoneIdentifier(name String) TimeZone
```

### `TimeZoneLocal`

Returns the time zone of the system.

```foundation
fn TimeZoneLocal() TimeZone
```

### `TimeZoneOffset`

Returns the zone so many seconds east of Greenwich.

```foundation
fn TimeZoneOffset(seconds i32) TimeZone
```

### `TimeZoneUtc`

```foundation
fn TimeZoneUtc() TimeZone
```

### `TrashFile`

```foundation
fn TrashFile(file File) Result<bool, values.Fault>
```

### `UnicharType`

Returns the general category of a character, numbered as GLib numbers it.

```foundation
fn UnicharType(code u32) i32
```

### `UnsetEnvironment`

```foundation
fn UnsetEnvironment(name String) void
```

### `UriEscape`

Escapes a part of an address.

```foundation
fn UriEscape(value String, kept String, allowUtf8 bool) String
```

### `UriOfPath`

Returns the file address of a path.

```foundation
fn UriOfPath(path String) Option<String>
```

### `UriPeekScheme`

Returns the scheme of an address.

```foundation
fn UriPeekScheme(value String) Option<String>
```

### `UriUnescape`

Undoes the escapes of an address, or returns nothing when one is wrong or gives a refused character.

```foundation
fn UriUnescape(value String, refused String) Option<String>
```

### `ValidDay`

Tells whether a day exists.

```foundation
fn ValidDay(day i32, month i32, year i32) bool
```
