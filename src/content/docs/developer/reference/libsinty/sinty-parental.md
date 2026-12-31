---
title: sinty.parental
description: Public Foundation API of sinty.parental, generated from the .fn sources.
sidebar:
  order: 32
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/parental).

## Types

### `AppUsage`

The time one app was used.

```foundation
struct AppUsage
```

Implements: `col.Cloner<AppUsage>`.

#### Fields

##### `AppId`

```foundation
AppId String
```

##### `Seconds`

```foundation
Seconds i64
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) AppUsage
```

### `Config`

The parental controls settings of the system.

```foundation
struct Config
```

#### Fields

##### `SourcePath`

```foundation
SourcePath String
```

#### Methods

##### `Backend`

Returns where policies are kept: file, malcontent or auto.

```foundation
fn Backend(self) String
```

##### `GetString`

Returns a setting, or the fallback when it is missing or empty.

```foundation
fn GetString(self, group String, key String, fallback String) String
```

##### `PolicyDirectory`

Returns the folder that holds one policy file per account.

```foundation
fn PolicyDirectory(self) String
```

##### `UsageDirectoryFor`

Returns the usage folder of an account.

```foundation
fn UsageDirectoryFor(self, userName String, home String) String
```

##### `UsageDirectoryTemplate`

Returns the usage folder with %h for the home and %u for the account.

```foundation
fn UsageDirectoryTemplate(self) String
```

##### `UsageRetentionDays`

Returns how many days of usage are kept, 7 to 3650.

```foundation
fn UsageRetentionDays(self) i32
```

### `FilePolicyStore`

Keeps one policy file per account in a folder and saves through the
parental controls service.

```foundation
struct FilePolicyStore
```

#### Fields

##### `Directory`

```foundation
Directory String
```

##### `Command`

```foundation
Command String
```

#### Methods

##### `Load`

Reads the policy of an account; no limits when there is none.

```foundation
fn Load(self, userName String) Policy
```

##### `Name`

Returns the store name.

```foundation
fn Name(self) String
```

##### `PathFor`

Returns the policy file of an account, or empty for an unsafe name.

```foundation
fn PathFor(self, userName String) String
```

##### `Save`

Saves a policy; the done handler gets an empty text on success or the
reason it failed.

```foundation
fn Save(self, policy Policy, $done fn(String) void) void
```

### `JsonUsageStore`

Owns a usage store until it is released.

```foundation
struct JsonUsageStore
```

#### Methods

##### `Release`

Drops the usage held in memory; what was not flushed is lost.

```foundation
fn Release(self) void
```

##### `Store`

Returns the store.

```foundation
fn Store(self) UsageStore
```

### `MalcontentMirrorStore`

Keeps policies in files and mirrors them to malcontent through
AccountsService.

```foundation
struct MalcontentMirrorStore
```

#### Fields

##### `Files`

```foundation
Files FilePolicyStore
```

#### Methods

##### `Load`

Reads the policy of an account.

```foundation
fn Load(self, userName String) Policy
```

##### `Name`

Returns the store name.

```foundation
fn Name(self) String
```

##### `PathFor`

Returns the policy file of an account.

```foundation
fn PathFor(self, userName String) String
```

##### `Save`

Saves a policy, then mirrors it to malcontent; a failed mirror is
only logged.

```foundation
fn Save(self, policy Policy, $done fn(String) void) void
```

### `Policy`

The limits a guardian set for one account.

```foundation
struct Policy
```

#### Fields

##### `UserName`

```foundation
UserName String
```

##### `BlockedApps`

```foundation
BlockedApps texts.List
```

##### `DailyLimitMinutes`

```foundation
DailyLimitMinutes i32
```

##### `WarningMinutes`

```foundation
WarningMinutes i32
```

##### `BedtimeEnabled`

```foundation
BedtimeEnabled bool
```

##### `BedtimeStart`

```foundation
BedtimeStart i32
```

##### `BedtimeEnd`

```foundation
BedtimeEnd i32
```

##### `WebFilterEnabled`

```foundation
WebFilterEnabled bool
```

##### `WebAllowListedOnly`

```foundation
WebAllowListedOnly bool
```

##### `BlockedSites`

```foundation
BlockedSites texts.List
```

##### `AllowedSites`

```foundation
AllowedSites texts.List
```

#### Methods

##### `BlocksApp`

Tells whether the app may not run.

```foundation
fn BlocksApp(self, appId String) bool
```

##### `BlocksUri`

Tells whether the web filter keeps the page from opening.

```foundation
fn BlocksUri(self, uri String) bool
```

##### `Copy`

Returns an independent copy.

```foundation
fn Copy(self) Policy
```

##### `Evaluate`

Judges the moment against the limits.

```foundation
fn Evaluate(self, minuteOfDay i32, usedSeconds i64) Verdict
```

##### `InBedtime`

Tells whether the minute of the day falls in bedtime.

```foundation
fn InBedtime(self, minuteOfDay i32) bool
```

##### `IsActive`

Tells whether any limit applies.

```foundation
fn IsActive(self) bool
```

##### `MinutesUntilBedtime`

Returns the minutes until bedtime starts, 0 during bedtime and -1
without one.

```foundation
fn MinutesUntilBedtime(self, minuteOfDay i32) i32
```

##### `SecondsLeft`

Returns the seconds of screen time left today, or -1 without a limit.

```foundation
fn SecondsLeft(self, usedSeconds i64) i64
```

##### `SetAppBlocked`

Adds the app to the blocked list or takes it off.

```foundation
fn SetAppBlocked(&self, appId String, blocked bool) void
```

##### `ToData`

Writes the policy as key file text.

```foundation
fn ToData(self) String
```

### `PolicyStore`

The store policies are read from and saved to.

```foundation
struct PolicyStore
```

#### Fields

##### `Files`

```foundation
Files FilePolicyStore
```

##### `Mirror`

```foundation
Mirror bool
```

#### Methods

##### `Load`

Reads the policy of an account.

```foundation
fn Load(self, userName String) Policy
```

##### `Name`

Returns file or malcontent.

```foundation
fn Name(self) String
```

##### `PathFor`

Returns the policy file of an account.

```foundation
fn PathFor(self, userName String) String
```

##### `Save`

Saves a policy; the done handler gets an empty text on success or the
reason it failed.

```foundation
fn Save(self, policy Policy, $done fn(String) void) void
```

### `UsageStore`

The daily app usage of one account, kept in a JSON file. Copies share the usage.

```foundation
struct UsageStore
```

#### Methods

##### `Add`

Adds seconds of use of an app to a day.

```foundation
fn Add(self, day String, appId String, seconds i64) void
```

##### `Clear`

Forgets every day and writes the empty file.

```foundation
fn Clear(self) Result<void, String>
```

##### `Day`

Returns the apps used on a day, most used first.

```foundation
fn Day(self, day String) col.Vec<AppUsage>
```

##### `Flush`

Writes the usage to the file when it changed.

```foundation
fn Flush(self) Result<void, String>
```

##### `Load`

Reads the file again, dropping what was not saved.

```foundation
fn Load(self) void
```

##### `Path`

Returns the file the usage is kept in.

```foundation
fn Path(self) String
```

##### `Readable`

Tells whether the file could be read; false when access was denied.

```foundation
fn Readable(self) bool
```

### `WebFilter`

Applies the web limits of the signed-in account, following changes to
its policy file.

```foundation
struct WebFilter
```

#### Methods

##### `Active`

Tells whether websites are filtered.

```foundation
fn Active(self) bool
```

##### `Blocks`

Tells whether the address may not open.

```foundation
fn Blocks(self, uri String) bool
```

## Enums

### `Verdict`

What the policy says about the session at a given moment.

```foundation
enum Verdict
```

#### Variants

##### `Allowed`

```foundation
Allowed
```

##### `Warning`

```foundation
Warning
```

##### `LimitReached`

```foundation
LimitReached
```

##### `Bedtime`

```foundation
Bedtime
```

## Functions

### `AppFilterEntries`

Returns the malcontent app filter entries for the blocked apps: flatpak
refs and program paths.

```foundation
fn AppFilterEntries(policy Policy) texts.List
```

### `ConfigDefault`

Returns the system settings, read once.

```foundation
fn ConfigDefault() Config
```

### `ConfigFromFile`

Reads the settings from one file.

```foundation
fn ConfigFromFile(file String) Config
```

### `DayKey`

Returns the day key of a moment, YYYY-MM-DD.

```foundation
fn DayKey(moment gio.DateTime) String
```

### `FoldUsage`

Keeps the first entries and adds the rest up under one other entry.

```foundation
fn FoldUsage(apps col.Vec<AppUsage>, keep i32, otherId String) col.Vec<AppUsage>
```

### `FormatDuration`

Writes a duration for people: minutes, or hours and minutes.

```foundation
fn FormatDuration(seconds i64) String
```

### `FormatMinutes`

Writes minutes of the day as HH:MM.

```foundation
fn FormatMinutes(minutes i32) String
```

### `HostOf`

```foundation
fn HostOf(uri String) String
```

### `MalcontentAvailable`

Tells whether AccountsService carries the malcontent interfaces.

```foundation
fn MalcontentAvailable() bool
```

### `NewJsonUsageStore`

Opens the usage kept in a file, holding days for the given number of
days when saved.

```foundation
fn NewJsonUsageStore(file String, retentionDays i32) JsonUsageStore
```

### `NewPolicy`

Returns a policy with no limits for the account.

```foundation
fn NewPolicy(userName String) Policy
```

### `NormalizeAppId`

Returns the app id without the .desktop suffix, in lower case.

```foundation
fn NormalizeAppId(appId String) String
```

### `NormalizeSite`

Reduces a site entry to the host it names, without www.

```foundation
fn NormalizeSite(site String) String
```

### `ParseMinutes`

Reads a HH:MM time as minutes of the day, or the fallback.

```foundation
fn ParseMinutes(hhmm String, fallback i32) i32
```

### `PolicyFromData`

Reads a policy from key file text.

```foundation
fn PolicyFromData(userName String, data String) Result<Policy, String>
```

### `PolicyStoreDefault`

Returns the store policies are kept in, chosen once from the settings.

```foundation
fn PolicyStoreDefault() PolicyStore
```

### `ReloadConfig`

Reads the settings again from the first system folder that has them.

```foundation
fn ReloadConfig() void
```

### `ServiceAvailable`

Tells, through the done handler, whether the parental controls service
can be reached on the system bus.

```foundation
fn ServiceAvailable($done fn(bool) void) void
```

### `TotalAt`

Returns the total at a position of WeekTotals.

```foundation
fn TotalAt(totals col.Vec<i64>, index i32) i64
```

### `UsageStoreFor`

Opens the usage of an account.

```foundation
fn UsageStoreFor(userName String, home String) JsonUsageStore
```

### `UsageTotal`

Adds up the seconds of a list.

```foundation
fn UsageTotal(apps col.Vec<AppUsage>) i64
```

### `ValidUserName`

Tells whether an account name is safe to use as a file name.

```foundation
fn ValidUserName(userName String) bool
```

### `WebFilterDefault`

Returns the web filter of the signed-in account.

```foundation
fn WebFilterDefault() WebFilter
```

### `WeekApps`

Returns the apps used in the seven days ending with the given one, most
used first.

```foundation
fn WeekApps(store UsageStore, lastDay gio.DateTime) col.Vec<AppUsage>
```

### `WeekTotals`

Returns the totals of the seven days ending with the given one, oldest
first.

```foundation
fn WeekTotals(store UsageStore, lastDay gio.DateTime) col.Vec<i64>
```
