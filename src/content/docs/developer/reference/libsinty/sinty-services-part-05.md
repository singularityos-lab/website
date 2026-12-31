---
title: sinty.services part 5 of 5
description: Public Foundation API of sinty.services, part 5 of 5, generated from the .fn sources.
sidebar:
  order: 47.833333333333336
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/services).

Part 5 of 5 of the sinty.services reference (52 declarations).

- [Package overview](/developer/reference/libsinty/sinty-services/)
- [Previous part](/developer/reference/libsinty/sinty-services-part-04/)

## Functions

### `UPowerStateDischarging`

```foundation
fn UPowerStateDischarging() u32
```

### `UPowerStateFullyCharged`

```foundation
fn UPowerStateFullyCharged() u32
```

### `UPowerStateUnknown`

UpDeviceState values.

```foundation
fn UPowerStateUnknown() u32
```

### `Uint32Of`

Returns a u32 property of an a{sv} dictionary, or a fallback.

```foundation
fn Uint32Of(properties sinty.Variant, key String, fallback u32) u32
```

### `Uint64Of`

Returns a u64 property of an a{sv} dictionary, or a fallback.

```foundation
fn Uint64Of(properties sinty.Variant, key String, fallback u64) u64
```

### `UnshareFiles`

Removes links, and the copies uploaded for them, one after the other.

```foundation
fn UnshareFiles(shared col.Vec<SharedFile>, stop concurrent.Cancellation, $done fn(Result<void, CloudError>) void) void
```

### `UpdateLocale`

Sets locale settings, keeping the current ones they do not replace.

Done gets an empty text or the error.

```foundation
fn UpdateLocale(bus sinty.Bus, settings texts.List, current texts.List, $done fn(String) void) void
```

### `UpdateProviderCurrent`

Returns the update provider once it was found, or none while the
system is still being probed.

```foundation
fn UpdateProviderCurrent() Option<UpdateProvider>
```

### `UpdateProviderDefault`

Finds the update service of the system, once per process, and hands
the provider to ready; later calls get the same provider.

```foundation
fn UpdateProviderDefault($ready fn(UpdateProvider) void) void
```

### `UpdateStateOf`

Reads a state name such as up-to-date; unknown names are Unknown.

```foundation
fn UpdateStateOf(value String) UpdateState
```

### `UpdateSunSchedule`

Writes today's sunset and sunrise of a position into the sun schedule
settings.

```foundation
fn UpdateSunSchedule(place SunPlace) void
```

### `UpdatedObject`

Reads an answer body as a JSON object; anything else is empty.

```foundation
fn UpdatedObject(body String) own tree.Object
```

### `UpdatedRequest`

Sends an HTTP request to the updated daemon on a worker thread and
hands done the body of a 2xx answer, or the error; each step waits at
most seconds.

```foundation
fn UpdatedRequest(method String, path String, seconds u32, $done fn(Result<String, String>) void) void
```

### `UpdatedSocket`

Returns the local socket of the system image update service.

```foundation
fn UpdatedSocket() String
```

### `UserAutostartDirectory`

Returns the directory of the user autostart entries.

```foundation
fn UserAutostartDirectory() String
```

### `ValidConsentToken`

Tells whether a consent token of the updated daemon is 64 hexadecimal
digits.

```foundation
fn ValidConsentToken(token String) bool
```

### `VariantInts`

Makes an "ai" value of a list of i32 values.

```foundation
fn VariantInts(values Ints) sinty.Variant
```

### `VerifyFirmwareChecksum`

Checks a downloaded file against a hexadecimal SHA-1, SHA-256 or
SHA-512 checksum; any other length is not checked.

```foundation
fn VerifyFirmwareChecksum(path String, expected String) Result<void, String>
```

### `VoiceDefault`

Telephony.Voice.get_default.

```foundation
fn VoiceDefault() Voice
```

### `VoiceOf`

Chooses the first modem by object path and gives incoming calls priority.

```foundation
fn VoiceOf(objects sinty.Variant) VoiceState
```

### `VoiceTone`

Sends a DTMF tone over an active call.

```foundation
fn VoiceTone(bus sinty.Bus, path String, tone String, $done fn(String) void) void
```

### `VolumeMonitorDefault`

Returns the monitor of volumes and mounts, which follows UDisks2 and the mount table from
the first call on.

```foundation
fn VolumeMonitorDefault() VolumeMonitor
```

### `VolumeSizeText`

Writes a size the way a volume without a label is named, such as 64 GB.

```foundation
fn VolumeSizeText(size u64) String
```

### `WatchAccountCollections`

Announces the edits and syncs other processes make to the collections of one capability.

```foundation
fn WatchAccountCollections(content String) void
```

### `WatchAccountUsers`

Reports users added to or deleted from the accounts service.

The handler gets the object path and true for an added user.

```foundation
fn WatchAccountUsers(bus sinty.Bus, $changed fn(String, bool) void) [2]u32
```

### `WatchBackgroundApps`

Reports changes of the background apps and of the monitor itself.

```foundation
fn WatchBackgroundApps(bus sinty.Bus, $changed fn() void) [2]u32
```

### `WatchCarKit`

Reports car kit signals; AccessRequested gives the address, name and
kind, other signals empty texts.

```foundation
fn WatchCarKit(bus sinty.Bus, $changed fn(String, String, String, String) void) u32
```

### `WatchCarLink`

Reports car link property changes and changes of the paired radios.

```foundation
fn WatchCarLink(bus sinty.Bus, $changed fn(Option<sinty.Variant>) void) [2]u32
```

### `WatchDeviceAccess`

Reports changes of the grants of a device.

```foundation
fn WatchDeviceAccess(bus sinty.Bus, device String, $changed fn() void) u32
```

### `WatchDriveHealth`

Follows the changes the service announces; returns the subscription
to pass to StopWatchingDriveHealth, or 0 without a system bus.

```foundation
fn WatchDriveHealth($changed fn(DriveHealthChange) void) u32
```

### `WatchFanChannels`

Reports when the fan channels change.

```foundation
fn WatchFanChannels(bus sinty.Bus, $changed fn() void) u32
```

### `WatchFirmware`

Calls a handler when fwupd reports a change of its devices or state:
every signal of its interface, Changed and the Device ones; returns the
subscription for sinty.Bus.Unsubscribe.

```foundation
fn WatchFirmware(bus sinty.Bus, $changed fn() void) u32
```

### `WatchHomeHub`

Reports home changes, with an empty device id, and doorbell rings, with
the camera id and the snapshot path.

```foundation
fn WatchHomeHub(bus sinty.Bus, $changed fn(String, String) void) [2]u32
```

### `WatchLocale`

Reports changes of the system locale settings.

```foundation
fn WatchLocale(bus sinty.Bus, $changed fn() void) u32
```

### `WatchMediaPlayers`

Reports media players that appear, with true, or leave, with false.

```foundation
fn WatchMediaPlayers(bus sinty.Bus, $changed fn(String, bool) void) u32
```

### `WatchMinutes`

Calls tick at the start of every minute, as clocks in the panel need.

```foundation
fn WatchMinutes($tick fn() void) own MinuteClock
```

### `WatchNavigation`

Reports changed navigation properties, to Apply on a state.

```foundation
fn WatchNavigation(bus sinty.Bus, $changed fn(sinty.Variant) void) u32
```

### `WatchNavigationService`

Reports when the navigation service appears or goes away.

```foundation
fn WatchNavigationService(bus sinty.Bus, $changed fn(bool) void) u32
```

### `WatchNowPlaying`

Reports changes of what a media player plays.

```foundation
fn WatchNowPlaying(bus sinty.Bus, player String, $changed fn() void) u32
```

### `WatchOfonoCalls`

Reports calls oFono adds, with true, or removes, with false, by object
path.

```foundation
fn WatchOfonoCalls(bus sinty.Bus, $changed fn(String, bool) void) [2]u32
```

### `WatchOnBattery`

Calls a handler with the new value whenever the system goes on or off
battery.

```foundation
fn WatchOnBattery(bus sinty.Bus, $changed fn(bool) void) u32
```

### `WatchOrganization`

Reports changes of the management state.

```foundation
fn WatchOrganization(bus sinty.Bus, $changed fn() void) u32
```

### `WatchPermissions`

Reports changed entries; the handler gets the table and the id.

```foundation
fn WatchPermissions(bus sinty.Bus, $changed fn(String, String) void) u32
```

### `WatchPowerProfile`

Reports changes of the active profile of a daemon; the handler gets the
new profile, or an empty text when it must be read again.

```foundation
fn WatchPowerProfile(bus sinty.Bus, serviceName String, $changed fn(String) void) u32
```

### `WatchPowerProfilesDaemons`

Reports when either power profiles daemon appears or goes away.

```foundation
fn WatchPowerProfilesDaemons(bus sinty.Bus, $changed fn() void) [2]u32
```

### `WatchPowerState`

Reports changes of the display device, to read the state again.

```foundation
fn WatchPowerState(bus sinty.Bus, $changed fn() void) u32
```

### `WatchProperties`

Reports property changes of an interface.

The handler gets the changed values as a{sv} and the names of the
properties that changed without a value.

```foundation
fn WatchProperties(bus sinty.Bus, remote Remote, $changed fn(sinty.Variant, texts.List) void) u32
```

### `WatchSignal`

Reports a signal of an interface; the handler gets its parameters.

```foundation
fn WatchSignal(bus sinty.Bus, remote Remote, member String, $handler fn(sinty.Variant) void) u32
```

### `WatchTimedate`

Reports every change of the clock settings.

```foundation
fn WatchTimedate(bus sinty.Bus, $changed fn() void) u32
```

### `WatchUDisks`

Runs changed once a burst of UDisks2 changes settles: objects or
interfaces added or removed, or properties changed. The watch lives
until Stop.

```foundation
fn WatchUDisks(bus sinty.Bus, $changed fn() void) UDisksWatch
```

### `WatchVoice`

Reports changes to modems, calls and call states on the system bus.

```foundation
fn WatchVoice(bus sinty.Bus, $changed fn() void) [3]u32
```

### `WithdrawHubItem`

Withdraws an item from the hub, when the hub runs.

```foundation
fn WithdrawHubItem(bus sinty.Bus, account String, id String) void
```
