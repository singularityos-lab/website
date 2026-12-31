---
title: sinty.services part 1 of 5
description: Public Foundation API of sinty.services, part 1 of 5, generated from the .fn sources.
sidebar:
  order: 47.166666666666664
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/services).

Part 1 of 5 of the sinty.services reference (107 declarations).

- [Package overview](/developer/reference/libsinty/sinty-services/)
- [Next part](/developer/reference/libsinty/sinty-services-part-02/)

## Types

### `AccountCalendarProvider`

Singularity.Calendar.AccountCalendarProvider.

```foundation
struct AccountCalendarProvider
```

#### Fields

##### `Id`

```foundation
Id String
```

#### Methods

##### `AccountId`

```foundation
fn AccountId(self) String
```

##### `AccountName`

```foundation
fn AccountName(self) String
```

##### `AddEvent`

```foundation
fn AddEvent(self, evt sinty.CalendarEvent) void
```

##### `Color`

```foundation
fn Color(self) String
```

##### `DeleteEvent`

```foundation
fn DeleteEvent(self, eventId String) void
```

##### `ExportFile`

```foundation
fn ExportFile(self, filePath String, $done fn($Result<void, String>) void) void
```

##### `FindEvent`

```foundation
fn FindEvent(self, eventId String) Option<sinty.CalendarEvent>
```

##### `GetEvents`

```foundation
fn GetEvents(self, start gio.DateTime, end gio.DateTime, $done fn($Result<col.Vec<sinty.CalendarEvent>, String>) void) void
```

##### `Id`

```foundation
fn Id(self) String
```

##### `ImportFile`

```foundation
fn ImportFile(self, filePath String, $done fn($Result<void, String>) void) void
```

##### `IsVisible`

```foundation
fn IsVisible(self) bool
```

##### `LastError`

```foundation
fn LastError(self) String
```

##### `LastSync`

```foundation
fn LastSync(self) i64
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Offline`

```foundation
fn Offline(self) bool
```

##### `ReadOnly`

```foundation
fn ReadOnly(self) bool
```

##### `RememberVisibility`

```foundation
fn RememberVisibility(self) void
```

##### `SetIsVisible`

```foundation
fn SetIsVisible(self, value bool) void
```

##### `Syncing`

```foundation
fn Syncing(self) bool
```

##### `UpdateEvent`

```foundation
fn UpdateEvent(self, evt sinty.CalendarEvent) void
```

### `AccountHeader`

A request header of an account request.

```foundation
struct AccountHeader
```

Implements: `col.Cloner<AccountHeader>`.

#### Fields

##### `Name`

```foundation
Name String
```

##### `Value`

```foundation
Value String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) AccountHeader
```

### `AccountReply`

The answer of a server to an account request.

```foundation
struct AccountReply
```

#### Fields

##### `Status`

HTTP status.

```foundation
Status u32
```

##### `Url`

Address that answered, after redirects.

```foundation
Url String
```

#### Methods

##### `Bytes`

Returns the body.

```foundation
fn Bytes(self) own bytes.Bytes
```

##### `Header`

Returns a response header.

```foundation
fn Header(&self, name String) Option<String>
```

##### `Ok`

Tells whether the status is 2xx.

```foundation
fn Ok(self) bool
```

##### `Text`

Returns the body as text, or an empty text when it is not UTF-8.

```foundation
fn Text(self) String
```

### `AccountUser`

Describes a user of the accounts service.

```foundation
struct AccountUser
```

Implements: `col.Cloner<AccountUser>`.

#### Fields

##### `Path`

Holds the object path of the user.

```foundation
Path String
```

##### `UserName`

Holds the login name.

```foundation
UserName String
```

##### `RealName`

Holds the full name.

```foundation
RealName String
```

##### `AccountType`

Holds 0 for a standard user and 1 for an administrator.

```foundation
AccountType i32
```

##### `AutomaticLogin`

Tells whether the user logs in without a password.

```foundation
AutomaticLogin bool
```

##### `HomeDirectory`

Holds the home directory.

```foundation
HomeDirectory String
```

##### `Shell`

Holds the login shell.

```foundation
Shell String
```

##### `IconFile`

Holds the picture file.

```foundation
IconFile String
```

##### `Locked`

Tells whether the account is locked.

```foundation
Locked bool
```

##### `Uid`

Holds the user id.

```foundation
Uid u64
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) AccountUser
```

### `AccountsService`

Users.AccountsService.

```foundation
struct AccountsService
```

#### Methods

##### `CreateUser`

```foundation
fn CreateUser(self, name String, fullName String, accountType i32, $done fn(Result<AccountUser, String>) void) void
```

##### `DeleteUser`

```foundation
fn DeleteUser(self, user AccountUser, removeFiles bool, $done fn(String) void) void
```

##### `DisconnectUserAdded`

```foundation
fn DisconnectUserAdded(self, id i32) void
```

##### `DisconnectUserRemoved`

```foundation
fn DisconnectUserRemoved(self, id i32) void
```

##### `FetchUser`

```foundation
fn FetchUser(self, path String, $done fn(Option<AccountUser>) void) void
```

##### `GetCurrentUser`

```foundation
fn GetCurrentUser(self, $done fn(Option<AccountUser>) void) void
```

##### `ListUsers`

```foundation
fn ListUsers(self, $done fn(col.Vec<AccountUser>) void) void
```

##### `SetAccountType`

```foundation
fn SetAccountType(self, user AccountUser, accountType i32, $done fn(String) void) void
```

##### `SetDesktopString`

```foundation
fn SetDesktopString(self, key String, value String, $done fn(String) void) void
```

##### `SetLocked`

```foundation
fn SetLocked(self, user AccountUser, locked bool, $done fn(String) void) void
```

##### `SetPassword`

```foundation
fn SetPassword(self, user AccountUser, password String, $done fn(String) void) void
```

##### `SetUserIcon`

```foundation
fn SetUserIcon(self, user AccountUser, path String, $done fn(String) void) void
```

##### `UserAdded`

```foundation
fn UserAdded(self, $handler fn(AccountUser) void) i32
```

##### `UserRemoved`

```foundation
fn UserRemoved(self, $handler fn(AccountUser) void) i32
```

### `Ago`

Tells how long ago something was used, as a unit and an amount.

```foundation
struct Ago
```

#### Fields

##### `Unit`

Holds the unit.

```foundation
Unit AgoUnit
```

##### `Amount`

Holds the amount of units.

```foundation
Amount i64
```

### `AppAudio`

Remembers per-app volume, limit and output, lowers other sounds while
someone talks, and keeps a history of the sounds played.

```foundation
struct AppAudio
```

#### Methods

##### `ClearHistory`

Forgets the sounds played.

```foundation
fn ClearHistory(self) void
```

##### `DuckForVoice`

Tells whether other sounds are lowered during calls and voice.

```foundation
fn DuckForVoice(self) bool
```

##### `Ducking`

Tells whether other sounds are lowered right now.

```foundation
fn Ducking(self) bool
```

##### `Export`

Writes what is remembered for an app as JSON, or nothing.

```foundation
fn Export(self, appId String) Option<String>
```

##### `FollowCalls`

Lowers other sounds while a call is active.

```foundation
fn FollowCalls(self, voiceActive bool) void
```

##### `History`

Returns the sounds played, newest first.

```foundation
fn History(self) col.Vec<AppAudioEvent>
```

##### `Import`

Reads what is remembered for an app from JSON.

```foundation
fn Import(self, appId String, source String) bool
```

##### `MaxOf`

Returns the highest volume a stream may play at.

```foundation
fn MaxOf(self, index u32) f64
```

##### `OnChanged`

Adds a handler run when a policy or the ducking changes.

```foundation
fn OnChanged(self, $handler fn() void) void
```

##### `OnHistoryChanged`

Adds a handler run when the history changes.

```foundation
fn OnHistoryChanged(self, $handler fn() void) void
```

##### `OutputOf`

Returns the output a stream plays on.

```foundation
fn OutputOf(self, index u32) String
```

##### `Policy`

Returns what is remembered for an app.

```foundation
fn Policy(self, key String) AppAudioPolicy
```

##### `SetDuckForVoice`

Lowers other sounds during calls and voice, or stops doing so.

```foundation
fn SetDuckForVoice(self, value bool) void
```

##### `SetMax`

Sets the highest volume an app may play at.

```foundation
fn SetMax(self, key String, max f64) void
```

##### `SetOutput`

Moves a stream to an output and remembers it for its app.

```foundation
fn SetOutput(self, index u32, sinkName String) void
```

##### `SetVolume`

Sets the volume of a stream and remembers it for its app.

```foundation
fn SetVolume(self, index u32, value f64) void
```

### `AppAudioEvent`

A sound an app played: who and when, and for how long.

```foundation
struct AppAudioEvent
```

Implements: `col.Cloner<AppAudioEvent>`.

#### Fields

##### `Key`

The stream key of the app.

```foundation
Key String
```

##### `Name`

The name of the app.

```foundation
Name String
```

##### `IconName`

The icon of the app.

```foundation
IconName String
```

##### `Started`

When it started, in seconds since 1970.

```foundation
Started i64
```

##### `Seconds`

How long it played, in seconds.

```foundation
Seconds i64
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) AppAudioEvent
```

### `AppAudioPolicy`

What the mixer remembers for one app.

```foundation
struct AppAudioPolicy
```

Implements: `col.Cloner<AppAudioPolicy>`.

#### Fields

##### `Key`

The stream key of the app.

```foundation
Key String
```

##### `Volume`

The volume chosen, or -1 when none was.

```foundation
Volume f64
```

##### `Max`

The highest volume the app may play at.

```foundation
Max f64
```

##### `Output`

The output the app plays on, or empty for the default one.

```foundation
Output String
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) AppAudioPolicy
```

##### `Empty`

Tells whether nothing was chosen for the app.

```foundation
fn Empty(self) bool
```

### `AudioDevice`

Describes an output or input device.

```foundation
struct AudioDevice
```

Implements: `col.Cloner<AudioDevice>`.

#### Fields

##### `Index`

Holds the PulseAudio index.

```foundation
Index u32
```

##### `Name`

Holds the PulseAudio name.

```foundation
Name String
```

##### `Description`

Holds the description the driver gives.

```foundation
Description String
```

##### `FriendlyName`

Holds a short name for people.

```foundation
FriendlyName String
```

##### `IsDefault`

Tells whether it is the default device.

```foundation
IsDefault bool
```

##### `IconName`

Names the icon of the device.

```foundation
IconName String
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) AudioDevice
```

### `AudioManager`

Follows the volume, mute and devices of the PulseAudio or PipeWire
server, the streams apps play, and mono output.

```foundation
struct AudioManager
```

#### Methods

##### `ConnectDevicesChanged`

Calls handler whenever devices come or go; returns an id for DisconnectDevicesChanged.

```foundation
fn ConnectDevicesChanged(self, $handler fn() void) i32
```

##### `ConnectMaxVolumeChanged`

Calls handler whenever the highest volume changes; returns an id for
DisconnectMaxVolumeChanged.

```foundation
fn ConnectMaxVolumeChanged(self, $handler fn() void) i32
```

##### `ConnectStateChanged`

Calls handler whenever the volume, mute or device state changes; returns an id for DisconnectStateChanged.

```foundation
fn ConnectStateChanged(self, $handler fn() void) i32
```

##### `DefaultSinkDescription`

Returns the description of the default output.

```foundation
fn DefaultSinkDescription(self) String
```

##### `DefaultSinkFriendly`

Returns a short name of the default output.

```foundation
fn DefaultSinkFriendly(self) String
```

##### `DefaultSinkIcon`

Names the icon of the default output.

```foundation
fn DefaultSinkIcon(self) String
```

##### `DefaultSinkIndex`

Returns the index of the default output.

```foundation
fn DefaultSinkIndex(self) u32
```

##### `DefaultSourceIndex`

Returns the index of the default input.

```foundation
fn DefaultSourceIndex(self) u32
```

##### `DisconnectDevicesChanged`

Removes a handler added with ConnectDevicesChanged.

```foundation
fn DisconnectDevicesChanged(self, id i32) void
```

##### `DisconnectMaxVolumeChanged`

Removes a handler added with ConnectMaxVolumeChanged.

```foundation
fn DisconnectMaxVolumeChanged(self, id i32) void
```

##### `DisconnectStateChanged`

Removes a handler added with ConnectStateChanged.

```foundation
fn DisconnectStateChanged(self, id i32) void
```

##### `FindStreams`

Finds the streams of a process and its children, or of apps whose
name contains a hint.

```foundation
fn FindStreams(self, pid i32, hints texts.List) StreamsFound
```

##### `Headphones`

Tells whether the default output plays into headphones.

```foundation
fn Headphones(self) bool
```

##### `HearingRisk`

Tells whether headphones play louder than SafeHeadphoneVolume.

```foundation
fn HearingRisk(self) bool
```

##### `IconName`

Names the icon for the output volume.

```foundation
fn IconName(self) String
```

##### `InputMuted`

Tells whether the input is muted.

```foundation
fn InputMuted(self) bool
```

##### `InputVolume`

Returns the input volume in percent.

```foundation
fn InputVolume(self) f64
```

##### `IsMuted`

Tells whether the output is muted.

```foundation
fn IsMuted(self) bool
```

##### `MaxVolume`

Returns the highest output volume: 100, or 150 when
overamplification is allowed.

```foundation
fn MaxVolume(self) f64
```

##### `Mono`

Tells whether all audio plays as mono.

```foundation
fn Mono(self) bool
```

##### `MoveApp`

Moves an app stream to another output.

```foundation
fn MoveApp(self, index u32, sinkName String) void
```

##### `OnDevicesChanged`

Calls a handler whenever devices come or go.

```foundation
fn OnDevicesChanged(self, $handler fn() void) void
```

##### `OnExternalVolumeChanged`

Calls a handler when another program changes the output volume.

```foundation
fn OnExternalVolumeChanged(self, $handler fn() void) void
```

##### `OnMixerChanged`

Calls a handler whenever the streams of apps change.

```foundation
fn OnMixerChanged(self, $handler fn() void) void
```

##### `OnStateChanged`

Calls a handler whenever volume, mute or the default devices change.

```foundation
fn OnStateChanged(self, $handler fn() void) void
```

##### `Refresh`

Reads every device and stream again.

```foundation
fn Refresh(self) void
```

##### `SetAppMute`

Mutes or unmutes an app stream.

```foundation
fn SetAppMute(self, index u32, muted bool) void
```

##### `SetDefaultSink`

Makes an output the default.

```foundation
fn SetDefaultSink(self, name String) void
```

##### `SetDefaultSource`

Makes an input the default.

```foundation
fn SetDefaultSource(self, name String) void
```

##### `SetMono`

Plays all audio as mono on every output: a one channel remap sink
in front of the chosen output becomes the default, and switching
output moves it along.

```foundation
fn SetMono(self, enabled bool) void
```

##### `SetSinkRedirect`

Sets which output really plays when the server names another, such
as a virtual one; the redirect gets the name and returns the real
one or an empty text.

```foundation
fn SetSinkRedirect(self, $redirect fn(String) String) void
```

##### `SetStreamsMuted`

Mutes or unmutes the streams FindStreams would find.

```foundation
fn SetStreamsMuted(self, pid i32, hints texts.List, muted bool) void
```

##### `SinkInputs`

Lists the streams apps play.

```foundation
fn SinkInputs(self) col.Vec<SinkInput>
```

##### `SinkName`

Returns the name of an output, or an empty text.

```foundation
fn SinkName(self, index u32) String
```

##### `Sinks`

Lists the outputs.

```foundation
fn Sinks(self) col.Vec<AudioDevice>
```

##### `Sources`

Lists the inputs that are not monitors of outputs.

```foundation
fn Sources(self) col.Vec<AudioDevice>
```

##### `StreamKey`

Returns the app key of a stream.

```foundation
fn StreamKey(self, index u32) String
```

##### `StreamRole`

Returns the media role of a stream.

```foundation
fn StreamRole(self, index u32) String
```

##### `StreamSink`

Returns the output a stream plays on.

```foundation
fn StreamSink(self, index u32) u32
```

##### `ToggleInputMute`

Mutes or unmutes the input.

```foundation
fn ToggleInputMute(self) void
```

##### `ToggleMute`

Mutes or unmutes the output.

```foundation
fn ToggleMute(self) void
```

##### `UpdateAppVolume`

Sets the volume of one app stream in percent.

```foundation
fn UpdateAppVolume(self, index u32, value f64) void
```

##### `UpdateInputVolume`

Sets the input volume in percent.

```foundation
fn UpdateInputVolume(self, value f64) void
```

##### `UpdateVolume`

Sets the output volume in percent; raising it unmutes.

```foundation
fn UpdateVolume(self, value f64) void
```

##### `Volume`

Returns the output volume in percent.

```foundation
fn Volume(self) f64
```

### `BackgroundApp`

Describes an app running in the background.

```foundation
struct BackgroundApp
```

#### Fields

##### `AppId`

Holds the app id.

```foundation
AppId String
```

##### `Instance`

Holds the sandbox instance id.

```foundation
Instance String
```

##### `Message`

Holds what the app says it does.

```foundation
Message String
```

#### Methods

##### `DisplayName`

Returns the name of the app from its desktop file, or its id.

```foundation
fn DisplayName(self) String
```

##### `Icon`

Returns the icon of the app from its desktop file.

```foundation
fn Icon(self) Option<gio.Icon>
```

### `BackgroundApps`

BackgroundApps: the apps the portal reports as running in the background.

```foundation
struct BackgroundApps
```

#### Methods

##### `Available`

BackgroundApps.available.

```foundation
fn Available(self) bool
```

##### `List`

BackgroundApps.list.

```foundation
fn List(self) col.Vec<BackgroundApp>
```

##### `OnChanged`

BackgroundApps.changed.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Refresh`

BackgroundApps.refresh.

```foundation
fn Refresh(self, $done fn() void) void
```

##### `Start`

BackgroundApps.start.

```foundation
fn Start(self, $done fn() void) void
```

##### `Stop`

BackgroundApps.stop.

```foundation
fn Stop(self, app BackgroundApp, $done fn(bool) void) void
```

### `BatteryManager`

Keeps the system batteries and their charge limit, shared by the process.

```foundation
struct BatteryManager
```

#### Methods

##### `Battery`

Returns the battery at index, in name order.

```foundation
fn Battery(self, index i32) system.BatteryHealth
```

##### `BatteryCount`

Returns how many batteries were found.

```foundation
fn BatteryCount(self) i32
```

##### `ChargeLimitActive`

Tells whether a battery stops charging at the limit.

```foundation
fn ChargeLimitActive(self) bool
```

##### `ChargeLimitAvailable`

Tells whether a battery takes a charge limit the backend can set.

```foundation
fn ChargeLimitAvailable(self) bool
```

##### `ChargeLimitBackend`

Names the charge limit backend, or "" when charge limits are turned off.

```foundation
fn ChargeLimitBackend(self) String
```

##### `ConnectChanged`

Calls handler after the batteries are read again.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `DisconnectChanged`

Disconnects a handler ConnectChanged returned.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `History`

Reads the charge history of a battery, oldest first.

```foundation
fn History(self, batteryName String, seconds u32, points u32, $done fn(col.Vec<HistoryPoint>) void) void
```

##### `Primary`

Returns the first battery, or nothing when the machine has none.

```foundation
fn Primary(self) Option<system.BatteryHealth>
```

##### `Refresh`

Reads the batteries again and reports the change.

```foundation
fn Refresh(self) void
```

##### `SetChargeLimited`

Limits every battery that takes it to the charge limit, or lifts the
limit, then reads the batteries again; done gets "" or the last error.

```foundation
fn SetChargeLimited(self, limited bool, $done fn(String) void) void
```

##### `SysfsRoot`

Returns the power_supply directory the batteries are read from.

```foundation
fn SysfsRoot(self) String
```

### `BluetoothDeviceInfo`

Describes one Bluetooth device BlueZ knows about.

```foundation
struct BluetoothDeviceInfo
```

Implements: `col.Cloner<BluetoothDeviceInfo>`.

#### Fields

##### `Path`

Holds the BlueZ object path.

```foundation
Path String
```

##### `Name`

Holds the name, the alias or the address.

```foundation
Name String
```

##### `Address`

Holds the hardware address.

```foundation
Address String
```

##### `Icon`

Holds the BlueZ icon name, such as audio-headset.

```foundation
Icon String
```

##### `Paired`

Tells whether the device is paired.

```foundation
Paired bool
```

##### `Connected`

Tells whether the device is connected.

```foundation
Connected bool
```

##### `Rssi`

Holds the signal strength.

```foundation
Rssi i32
```

##### `Battery`

Holds the battery percentage, or -1 when unknown.

```foundation
Battery i32
```

#### Methods

##### `Clone`

Returns a separate copy of the device.

```foundation
fn Clone(self) BluetoothDeviceInfo
```

### `BluetoothManager`

Follows the Bluetooth adapter and devices of BlueZ for the whole process
and turns the radio, discovery and device connections on and off.

```foundation
struct BluetoothManager
```

#### Methods

##### `ConnectDevice`

Pairs when needed, trusts and connects a device.

```foundation
fn ConnectDevice(self, path String) void
```

##### `ConnectDeviceAdded`

Calls handler with the path of each device that appears.

```foundation
fn ConnectDeviceAdded(self, $handler fn(String) void) i32
```

##### `ConnectDeviceChanged`

Calls handler with the path of each device whose state changes.

```foundation
fn ConnectDeviceChanged(self, $handler fn(String) void) i32
```

##### `ConnectDeviceRemoved`

Calls handler with the path of each device that goes.

```foundation
fn ConnectDeviceRemoved(self, $handler fn(String) void) i32
```

##### `ConnectStateChanged`

Calls handler when the adapter appears, goes, or changes power or
discovery.

```foundation
fn ConnectStateChanged(self, $handler fn() void) i32
```

##### `ConnectingPath`

Returns the path of the device being connected, or "".

```foundation
fn ConnectingPath(self) String
```

##### `Devices`

Returns the known devices in the order BlueZ reported them.

```foundation
fn Devices(self) col.Vec<BluetoothDeviceInfo>
```

##### `DisconnectDevice`

Disconnects a device.

```foundation
fn DisconnectDevice(self, path String) void
```

##### `DisconnectDeviceAdded`

Removes a handler added with ConnectDeviceAdded.

```foundation
fn DisconnectDeviceAdded(self, id i32) void
```

##### `DisconnectDeviceChanged`

Removes a handler added with ConnectDeviceChanged.

```foundation
fn DisconnectDeviceChanged(self, id i32) void
```

##### `DisconnectDeviceRemoved`

Removes a handler added with ConnectDeviceRemoved.

```foundation
fn DisconnectDeviceRemoved(self, id i32) void
```

##### `DisconnectStateChanged`

Removes a handler added with ConnectStateChanged.

```foundation
fn DisconnectStateChanged(self, id i32) void
```

##### `GetConnectedDevice`

Returns the first connected device.

```foundation
fn GetConnectedDevice(self) Option<BluetoothDeviceInfo>
```

##### `IsAvailable`

Tells whether an adapter is present.

```foundation
fn IsAvailable(self) bool
```

##### `IsDiscovering`

Tells whether the adapter is searching for devices.

```foundation
fn IsDiscovering(self) bool
```

##### `IsPowered`

Tells whether the adapter radio is on.

```foundation
fn IsPowered(self) bool
```

##### `Refresh`

Reconciles the device list with BlueZ and searches again when the
radio is on.

```foundation
fn Refresh(self) void
```

##### `RemoveDevice`

Forgets a device on the adapter.

```foundation
fn RemoveDevice(self, path String) void
```

##### `SetPower`

Turns the adapter radio on or off, ending discovery first.

```foundation
fn SetPower(self, power bool) void
```

##### `StartDiscovery`

Starts searching for devices.

```foundation
fn StartDiscovery(self) void
```

##### `StopDiscovery`

Stops searching for devices.

```foundation
fn StopDiscovery(self) void
```

### `BrightnessManager`

Follows the brightness of every display whose brightness can be set.

```foundation
struct BrightnessManager
```

#### Methods

##### `Brightness`

Returns the 0-100 level of the primary display.

```foundation
fn Brightness(self) f64
```

##### `ConnectChanged`

Calls handler whenever the primary level changes; returns an id for DisconnectChanged.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `DisconnectChanged`

Removes a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Displays`

Returns every display whose brightness can be set, internal panel
first.

```foundation
fn Displays(self) col.Vec<DisplayBrightness>
```

##### `ForConnector`

Returns the display on a connector, if it is known.

```foundation
fn ForConnector(self, connector String) Option<DisplayBrightness>
```

##### `OnChanged`

Calls a handler whenever the primary level changes.

```foundation
fn OnChanged(self, $handler fn() void) void
```

##### `OnDisplaysChanged`

Calls a handler whenever displays come or go.

```foundation
fn OnDisplaysChanged(self, $handler fn() void) void
```

##### `Primary`

Returns the internal panel, or the first display.

```foundation
fn Primary(self) Option<DisplayBrightness>
```

##### `ResetSoftware`

Puts every software-dimmed display back to full brightness.

```foundation
fn ResetSoftware(self) void
```

##### `SetLevel`

Sets the 0-100 level of the primary display, within its limits.

```foundation
fn SetLevel(self, percent f64) void
```

##### `StepDown`

Lowers the primary level by ten.

```foundation
fn StepDown(self) void
```

##### `StepUp`

Raises the primary level by ten.

```foundation
fn StepUp(self) void
```

### `CalendarItem`

A local iCalendar item with its remote revision.

```foundation
struct CalendarItem
```

Implements: `col.Cloner<CalendarItem>`.

#### Fields

##### `Uid`

Unique identifier of the event in the mirror.

```foundation
Uid String
```

##### `Href`

Server address or item id, empty until creation completes.

```foundation
Href String
```

##### `Etag`

Revision used to detect conflicting edits.

```foundation
Etag String
```

##### `Data`

iCalendar text of the event.

```foundation
Data String
```

##### `State`

Local state, either clean, new, modified or deleted.

```foundation
State String
```

#### Methods

##### `Clone`

Returns a separate copy of the calendar item.

```foundation
fn Clone(self) CalendarItem
```

### `CalendarRemote`

A server calendar and the account that owns it.

```foundation
struct CalendarRemote
```

Implements: `col.Cloner<CalendarRemote>`.

#### Fields

##### `AccountId`

Online account that owns this collection.

```foundation
AccountId String
```

##### `Kind`

Server protocol stored in the account index.

```foundation
Kind String
```

##### `Url`

Collection URL or Graph API base.

```foundation
Url String
```

##### `RemoteId`

Graph calendar identifier, empty for DAV and Exchange.

```foundation
RemoteId String
```

##### `Name`

Calendar name reported by the provider.

```foundation
Name String
```

##### `Color`

Server color, empty to derive one from the identifier.

```foundation
Color String
```

##### `ReadOnly`

Whether the server forbids calendar edits.

```foundation
ReadOnly bool
```

#### Methods

##### `Clone`

Returns a separate copy of the calendar descriptor.

```foundation
fn Clone(self) CalendarRemote
```

##### `DisplayColor`

Uses the server color or derives one from the collection id.

```foundation
fn DisplayColor(self) String
```

##### `Id`

Returns the stable remote collection identifier.

```foundation
fn Id(self) String
```

##### `MirrorPath`

Returns the local file shared by calendar clients.

```foundation
fn MirrorPath(self) String
```

##### `ProviderId`

Returns the identifier used in calendar preferences.

```foundation
fn ProviderId(self) String
```

##### `WriteDescriptor`

Writes the descriptor used by the account index and mirror.

```foundation
fn WriteDescriptor(self, &writer sjson.Writer) void
```

### `CalendarSyncError`

Only transport failures mark a collection offline.

```foundation
struct CalendarSyncError
```

Implements: `col.Cloner<CalendarSyncError>`.

#### Fields

##### `Offline`

Whether the latest request failed to reach the server.

```foundation
Offline bool
```

##### `Conflict`

Whether the server revision changed since the last read.

```foundation
Conflict bool
```

##### `Message`

Description of the failed operation.

```foundation
Message String
```

#### Methods

##### `Clone`

Returns a separate copy of the sync error.

```foundation
fn Clone(self) CalendarSyncError
```

### `CalendarSyncStatus`

Sync results are local to the tracker, never part of the mirror.

```foundation
struct CalendarSyncStatus
```

#### Fields

##### `Offline`

Whether the latest request failed to reach the server.

```foundation
Offline bool
```

##### `LastError`

Latest sync error, empty after a successful sync.

```foundation
LastError String
```

##### `Syncing`

Whether a request for this collection is in progress.

```foundation
Syncing bool
```

##### `Conflicts`

Number of conflicts resolved in favor of the server.

```foundation
Conflicts i32
```

### `Call`

Telephony.Call.

```foundation
struct Call
```

#### Fields

##### `Path`

```foundation
Path String
```

##### `Number`

```foundation
Number String
```

##### `Incoming`

```foundation
Incoming bool
```

##### `State`

```foundation
State CallState
```

##### `Started`

```foundation
Started i64
```

##### `Answered`

```foundation
Answered i64
```

##### `CanMute`

```foundation
CanMute bool
```

##### `Muted`

```foundation
Muted bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Call
```

### `CallMonitor`

Tells whether a voice call is up: oFono calls on phones, otherwise a
Bluetooth hands-free input.

```foundation
struct CallMonitor
```

#### Methods

##### `AudioManager`

Returns the audio manager the fallback reads.

```foundation
fn AudioManager(self) AudioManager
```

##### `ConnectChanged`

Calls handler when VoiceActive changes.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `DisconnectChanged`

Disconnects a handler ConnectChanged returned.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `VoiceActive`

Tells whether a call is active.

```foundation
fn VoiceActive(self) bool
```

### `CarAccess`

Describes what a car may read.

```foundation
struct CarAccess
```

#### Fields

##### `Address`

Holds the Bluetooth address of the car.

```foundation
Address String
```

##### `Name`

Holds the car name.

```foundation
Name String
```

##### `Contacts`

Holds the contacts state.

```foundation
Contacts String
```

##### `Messages`

Holds the messages state.

```foundation
Messages String
```

### `CarLinkState`

Describes the link with a car head unit.

```foundation
struct CarLinkState
```

#### Fields

##### `Connected`

Tells whether a head unit is connected.

```foundation
Connected bool
```

##### `HeadUnit`

Holds the name of the head unit.

```foundation
HeadUnit String
```

##### `Identity`

Holds the certificate fingerprint of this phone.

```foundation
Identity String
```

##### `IdentityName`

Holds the name in the certificate.

```foundation
IdentityName String
```

##### `IdentityEnds`

Holds when the certificate ends.

```foundation
IdentityEnds String
```

##### `TrustMode`

Holds open, known or certificate.

```foundation
TrustMode String
```

##### `LastRefusal`

Holds why the last radio was refused.

```foundation
LastRefusal String
```

##### `PairingCode`

Holds the code a radio asks to confirm, or an empty text.

```foundation
PairingCode String
```

##### `PairingName`

Holds the name of the radio asking to pair.

```foundation
PairingName String
```

### `CarRadio`

Describes a paired radio.

```foundation
struct CarRadio
```

#### Fields

##### `Fingerprint`

Holds the certificate fingerprint.

```foundation
Fingerprint String
```

##### `Name`

Holds the radio name.

```foundation
Name String
```

##### `Added`

Holds when it was paired.

```foundation
Added String
```

### `CloudDrive`

The files of an online account behind one interface: WebDAV (Nextcloud, ownCloud, any other server), Google
Drive, OneDrive, Sinty Cloud, or a drive that is mounted as a folder.

The operations block: run them on a worker, for example with RunOnCloud. The value remembers what the listings
taught it, so keep using the one RunOnCloud gives back.

```foundation
struct CloudDrive
```

Implements: `col.Cloner<CloudDrive>`.

#### Fields

##### `AccountId`

Identifier of the account.

```foundation
AccountId String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CloudDrive
```

##### `CreateFolder`

Creates a folder.

```foundation
fn CreateFolder(&self, parent String, name String) Result<CloudEntry, CloudError>
```

##### `Delete`

Deletes a file or folder.

```foundation
fn Delete(&self, entry CloudEntry) Result<void, CloudError>
```

##### `Download`

Downloads a file to a local path; a file already there is only replaced once the download is complete.

```foundation
fn Download(&self, entry CloudEntry, destination String, stop concurrent.Cancellation, progress fn(i64, i64) void) Result<void, CloudError>
```

##### `DownloadTo`

Gives the content of a file to sink a piece at a time, without keeping it in memory.

```foundation
fn DownloadTo(&self, entry CloudEntry, stop concurrent.Cancellation, progress fn(i64, i64) void, sink fn(bytes.Bytes) Result<void, String>) Result<void, CloudError>
```

##### `IsMounted`

Tells whether the drive is a folder where the account is mounted.

```foundation
fn IsMounted(self) bool
```

##### `List`

Lists a folder.

```foundation
fn List(&self, folder String, stop concurrent.Cancellation) Result<col.Vec<CloudEntry>, CloudError>
```

##### `Move`

Moves a file or folder into another folder; an empty name keeps the one it has.

```foundation
fn Move(&self, entry CloudEntry, folder String, name String) Result<CloudEntry, CloudError>
```

##### `Quota`

Reads how much of the storage is used, or nothing when the provider does not tell.

```foundation
fn Quota(&self) Result<Option<CloudQuota>, CloudError>
```

##### `Rename`

Renames a file or folder.

```foundation
fn Rename(&self, entry CloudEntry, name String) Result<CloudEntry, CloudError>
```

##### `Replace`

Replaces the content of a file.

```foundation
fn Replace(&self, entry CloudEntry, source String, stop concurrent.Cancellation, progress fn(i64, i64) void) Result<CloudEntry, CloudError>
```

##### `ReplaceIfMatch`

Replaces the content of a file only while the server still has the version tag expected.

```foundation
fn ReplaceIfMatch(&self, entry CloudEntry, source String, expected String, stop concurrent.Cancellation, progress fn(i64, i64) void) Result<CloudEntry, CloudError>
```

##### `RootId`

Identifier of the top folder.

```foundation
fn RootId(self) String
```

##### `Stat`

Reads one entry.

```foundation
fn Stat(&self, id String, stop concurrent.Cancellation) Result<CloudEntry, CloudError>
```

##### `Upload`

Uploads a local file into a folder, replacing a file with the same name. Large files go up in parts.

```foundation
fn Upload(&self, folder String, name String, source String, stop concurrent.Cancellation, progress fn(i64, i64) void) Result<CloudEntry, CloudError>
```

### `CloudEntry`

A file or folder in the storage of an online account.

```foundation
struct CloudEntry
```

Implements: `col.Cloner<CloudEntry>`.

#### Fields

##### `Id`

Identifier inside the drive: a path for WebDAV, an opaque id otherwise.

```foundation
Id String
```

##### `ParentId`

Identifier of the parent folder, or an empty text when unknown.

```foundation
ParentId String
```

##### `Name`

File name.

```foundation
Name String
```

##### `IsFolder`

True for folders.

```foundation
IsFolder bool
```

##### `Size`

Size in bytes, or -1 when unknown.

```foundation
Size i64
```

##### `Modified`

Last modification in seconds since 1970, or 0 when unknown.

```foundation
Modified i64
```

##### `ContentType`

Media type, or an empty text.

```foundation
ContentType String
```

##### `Etag`

Version tag, or an empty text.

```foundation
Etag String
```

##### `ExportType`

Media type a document of the provider's own format is exported to when downloaded, or an empty text.

```foundation
ExportType String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CloudEntry
```

##### `Icon`

Icon for the content type, with the generic fallbacks of the type.

```foundation
fn Icon(self) gio.Icon
```

##### `IconName`

Themed icon name of the content type.

```foundation
fn IconName(self) String
```

### `CloudError`

A failed operation on the files of an account, with a message for the person.

```foundation
struct CloudError
```

Implements: `col.Cloner<CloudError>`.

#### Fields

##### `Kind`

```foundation
Kind CloudFailure
```

##### `Message`

```foundation
Message String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CloudError
```

##### `Stopped`

Tells whether the operation was stopped on purpose.

```foundation
fn Stopped(self) bool
```

### `CloudFile`

A file of an online account opened with OpenCloudFile: a local working copy and where it came from, so saving
can upload it again. The origin is written beside the working copy, so an app that only keeps the local path
finds it again with CloudFileFor.

```foundation
struct CloudFile
```

Implements: `col.Cloner<CloudFile>`.

#### Fields

##### `AccountId`

Identifier of the account.

```foundation
AccountId String
```

##### `Entry`

The entry on the server.

```foundation
Entry CloudEntry
```

##### `Local`

Local working copy.

```foundation
Local String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CloudFile
```

##### `SaveBack`

Uploads the working copy over the file on the server and gives the entry the server has now. Documents that
only exist in the provider's own format go up as a new file beside the original. Blocks: call it from a worker.

```foundation
fn SaveBack(self, stop concurrent.Cancellation) Result<CloudFile, CloudError>
```

### `CloudLocation`

Where a file lives in an online account.

```foundation
struct CloudLocation
```

Implements: `col.Cloner<CloudLocation>`.

#### Fields

##### `AccountId`

```foundation
AccountId String
```

##### `EntryId`

```foundation
EntryId String
```

##### `Name`

```foundation
Name String
```

##### `IsFolder`

```foundation
IsFolder bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CloudLocation
```

### `CloudMount`

The files of one online account shown as a real folder. Every program can use the folder like any other.

```foundation
struct CloudMount
```

Implements: `col.Cloner<CloudMount>`.

#### Fields

##### `AccountId`

```foundation
AccountId String
```

##### `Name`

Account name, also the name of the folder.

```foundation
Name String
```

##### `Path`

Folder to show to the user, ~/Cloud/NAME.

```foundation
Path String
```

##### `Mountpoint`

Where the drive is mounted; Path is a link to it.

```foundation
Mountpoint String
```

##### `Provider`

Provider identifier, such as "google".

```foundation
Provider String
```

##### `ProviderName`

```foundation
ProviderName String
```

##### `IconName`

```foundation
IconName String
```

##### `Status`

"online", "syncing", "offline" or "attention".

```foundation
Status String
```

##### `Pending`

Files saved locally and not uploaded yet.

```foundation
Pending u32
```

##### `Used`

Bytes used on the server, or -1 when unknown.

```foundation
Used i64
```

##### `Total`

Storage size on the server, or -1 when unknown.

```foundation
Total i64
```

##### `CanShare`

True when Link can make sharing links for this drive.

```foundation
CanShare bool
```

##### `Transferred`

Bytes moved so far by the running transfers.

```foundation
Transferred i64
```

##### `TransferSize`

Total size of the running transfers, or 0 when there are none.

```foundation
TransferSize i64
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CloudMount
```

##### `Contains`

Tells whether a path is the drive folder or inside it.

```foundation
fn Contains(self, path String) bool
```

##### `SymbolicIconName`

Symbolic glyph of the provider, for sidebar rows.

```foundation
fn SymbolicIconName(self) String
```

### `CloudMounts`

Online account drives mounted as folders by the cloud mount service. Each account with its Files capability switched on
appears as ~/Cloud/NAME; files are downloaded when opened and uploaded when closed.

```foundation
struct CloudMounts
```

#### Methods

##### `Available`

False when the service is not installed or not running.

```foundation
fn Available(self) bool
```

##### `Disconnect`

```foundation
fn Disconnect(self, id i32) void
```

##### `ForAccount`

The drive of an account, when it is mounted.

```foundation
fn ForAccount(self, id String) Option<CloudMount>
```

##### `ForPath`

The drive a local path belongs to.

```foundation
fn ForPath(self, path String) Option<CloudMount>
```

##### `Link`

Makes a sharing link for a file of a drive; done receives the link and the problem, one of them empty.

```foundation
fn Link(self, path String, $done fn(String, String) void) void
```

##### `Load`

Loads the list once, starting the service when it is installed; the list follows the service afterwards.

```foundation
fn Load(self) void
```

##### `Mount`

Mounts the drive of an account again after Unmount; done receives the problem, or "".

```foundation
fn Mount(self, id String, $done fn(String) void) void
```

##### `Mounts`

The mounted drives.

```foundation
fn Mounts(self) col.Vec<CloudMount>
```

##### `OnChanged`

Runs handler after a drive was mounted, unmounted or changed status; the id is for Disconnect.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Refresh`

Reloads the list from the service.

```foundation
fn Refresh(self, $done fn() void) void
```

##### `SetKeepOffline`

Keeps files, or every file of folders, downloaded so that they open without a connection, or lets the cache drop them.

```foundation
fn SetKeepOffline(self, paths texts.List, keep bool, $done fn(String) void) void
```

##### `Unmount`

Unmounts a drive until Mount is called or the session starts again. Changes not uploaded yet are uploaded next time.

```foundation
fn Unmount(self, id String, $done fn(String) void) void
```

### `CloudQuota`

Storage used in an online account.

```foundation
struct CloudQuota
```

#### Fields

##### `Used`

Bytes in use.

```foundation
Used i64
```

##### `Total`

Bytes the account can hold, or -1 when unlimited or unknown.

```foundation
Total i64
```

#### Methods

##### `Free`

Bytes still free, or -1 when unknown.

```foundation
fn Free(self) i64
```

### `CloudUpload`

A part of a local file that goes up as the body of a request.

```foundation
struct CloudUpload
```

#### Fields

##### `Path`

```foundation
Path String
```

##### `Offset`

```foundation
Offset i64
```

##### `Length`

```foundation
Length i64
```

### `CollabChange`

A document value another person set, or removed when it holds nothing.

```foundation
struct CollabChange
```

#### Fields

##### `Key`

```foundation
Key String
```

##### `Value`

```foundation
Value Option<String>
```

##### `Author`

```foundation
Author String
```

### `CollabClient`

The process wide collaboration client.

```foundation
struct CollabClient
```

#### Methods

##### `Accept`

Accepts an offer.

```foundation
fn Accept(self, offer String, $done fn(String) void) void
```

##### `Available`

Tells whether a provider is installed and someone can be reached.

```foundation
fn Available(self) bool
```

##### `ConnectEnded`

Adds a handler called with the session that ended.

```foundation
fn ConnectEnded(self, $handler fn(String) void) i32
```

##### `ConnectJoined`

Adds a handler called with the session and the name of who joined.

```foundation
fn ConnectJoined(self, $handler fn(String, String) void) i32
```

##### `ConnectLeft`

Adds a handler called with the session and the name of who left.

```foundation
fn ConnectLeft(self, $handler fn(String, String) void) i32
```

##### `ConnectLinksChanged`

Adds a handler for invitation link changes and returns its id.

```foundation
fn ConnectLinksChanged(self, $handler fn() void) i32
```

##### `ConnectOfferClosed`

Adds a handler called with the offer that closed.

```foundation
fn ConnectOfferClosed(self, $handler fn(String) void) i32
```

##### `ConnectOffered`

Adds a handler called with an offer, who made it, its kind, its
title and whether it invites to a live session.

```foundation
fn ConnectOffered(self, $handler fn(String, String, String, String, bool) void) i32
```

##### `ConnectPeopleChanged`

Adds a handler for people changes and returns its id.

```foundation
fn ConnectPeopleChanged(self, $handler fn() void) i32
```

##### `ConnectRaw`

Adds a handler called with the session, the author and the data of
every message received.

```foundation
fn ConnectRaw(self, $handler fn(String, String, String) void) i32
```

##### `ConnectSessionsChanged`

Adds a handler for session list changes and returns its id.

```foundation
fn ConnectSessionsChanged(self, $handler fn() void) i32
```

##### `CreateLink`

Creates an invitation link for a session.

```foundation
fn CreateLink(self, session String, $done fn(String, String) void) void
```

##### `Decline`

Declines an offer.

```foundation
fn Decline(self, offer String, $done fn(String) void) void
```

##### `DisconnectEnded`

Removes a handler added with ConnectEnded.

```foundation
fn DisconnectEnded(self, id i32) void
```

##### `DisconnectJoined`

Removes a handler added with ConnectJoined.

```foundation
fn DisconnectJoined(self, id i32) void
```

##### `DisconnectLeft`

Removes a handler added with ConnectLeft.

```foundation
fn DisconnectLeft(self, id i32) void
```

##### `DisconnectLinksChanged`

Removes a handler added with ConnectLinksChanged.

```foundation
fn DisconnectLinksChanged(self, id i32) void
```

##### `DisconnectOfferClosed`

Removes a handler added with ConnectOfferClosed.

```foundation
fn DisconnectOfferClosed(self, id i32) void
```

##### `DisconnectOffered`

Removes a handler added with ConnectOffered.

```foundation
fn DisconnectOffered(self, id i32) void
```

##### `DisconnectPeopleChanged`

Removes a handler added with ConnectPeopleChanged.

```foundation
fn DisconnectPeopleChanged(self, id i32) void
```

##### `DisconnectRaw`

Removes a handler added with ConnectRaw.

```foundation
fn DisconnectRaw(self, id i32) void
```

##### `DisconnectSessionsChanged`

Removes a handler added with ConnectSessionsChanged.

```foundation
fn DisconnectSessionsChanged(self, id i32) void
```

##### `GetEnabled`

Reads whether collaboration is turned on.

```foundation
fn GetEnabled(self, $done fn(bool) void) void
```

##### `Invite`

Invites a person to a session.

```foundation
fn Invite(self, session String, person String, $done fn(String) void) void
```

##### `JoinLink`

Joins a session from an invitation link.

```foundation
fn JoinLink(self, link String, $done fn(String) void) void
```

##### `Leave`

Leaves a session.

```foundation
fn Leave(self, session String, $done fn(String) void) void
```

##### `People`

Returns the people last listed by the provider.

```foundation
fn People(self) col.Vec<CollabPerson>
```

##### `Records`

Calls a listing method and returns its dictionaries.

```foundation
fn Records(self, method String, $done fn(Option<sinty.Variant>) void) void
```

##### `RefreshPeople`

Lists the people again and announces the change.

```foundation
fn RefreshPeople(self, $done fn() void) void
```

##### `Relay`

Reads the relay setting and the default relay.

```foundation
fn Relay(self, $done fn(String, String) void) void
```

##### `RemoveLink`

Removes an invitation link.

```foundation
fn RemoveLink(self, id String, $done fn(String) void) void
```

##### `RemovePerson`

Removes a person from a session.

```foundation
fn RemovePerson(self, session String, person String, $done fn(String) void) void
```

##### `Replay`

Returns the snapshot and the edits of a session, or no edits when it
cannot be read.

```foundation
fn Replay(self, session String, $done fn(String, Option<texts.List>) void) void
```

##### `Send`

Sends an item to a person.

```foundation
fn Send(self, person String, kind String, title String, payload String, body String, $done fn(String) void) void
```

##### `SendRaw`

Sends raw data to a session.

```foundation
fn SendRaw(self, session String, data String) void
```

##### `Sessions`

Lists the live sessions.

```foundation
fn Sessions(self, $done fn(col.Vec<CollabSessionInfo>) void) void
```

##### `SetEnabled`

Turns collaboration on or off, then lists the people again.

```foundation
fn SetEnabled(self, on bool, $done fn() void) void
```

##### `SetRelay`

Changes the relay setting.

```foundation
fn SetRelay(self, value String, $done fn(String) void) void
```

##### `Share`

Shares an item live with a person and returns the session id.

```foundation
fn Share(self, person String, kind String, title String, snapshot String, readOnly bool, $done fn(String, String) void) void
```

##### `UpdateSnapshot`

Stores a new snapshot of a session.

```foundation
fn UpdateSnapshot(self, session String, snapshot String) void
```

##### `Whisper`

Sends data that is not kept in the session history.

```foundation
fn Whisper(self, session String, data String) void
```

### `CollabDifference`

What changed between two texts, in characters.

```foundation
struct CollabDifference
```

#### Fields

##### `Start`

```foundation
Start i32
```

##### `Removed`

```foundation
Removed i32
```

##### `Inserted`

```foundation
Inserted String
```

### `CollabDocument`

Named values several people edit at once; the last edit of each wins.

```foundation
struct CollabDocument
```

Implements: `col.Cloner<CollabDocument>`.

#### Fields

##### `Shared`

```foundation
Shared CollabShared
```

#### Methods

##### `Adopt`

Keeps the way this app writes a known value without sharing an edit.

```foundation
fn Adopt(self, key String, value String) void
```

##### `Clone`

```foundation
fn Clone(self) CollabDocument
```

##### `ConnectChanged`

Adds a handler for the values others change.

```foundation
fn ConnectChanged(self, $handler fn(CollabChange) void) i32
```

##### `DisconnectChanged`

Removes a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, handler i32) void
```

##### `Get`

Returns a value, or nothing when it is not set.

```foundation
fn Get(self, key String) Option<String>
```

##### `Keys`

Returns the names of the values set, in order.

```foundation
fn Keys(self) col.Vec<String>
```

##### `LoadValues`

Replaces the values without sharing an edit.

```foundation
fn LoadValues(self, values col.Map<String>) void
```

##### `Remove`

Removes a value and shares the edit.

```foundation
fn Remove(self, key String) void
```

##### `Set`

Sets a value and shares the edit.

```foundation
fn Set(self, key String, value String) void
```

##### `Update`

Shares what differs from the current values and returns how many do.

```foundation
fn Update(self, current col.Map<String>) i32
```

##### `Values`

Returns every value set.

```foundation
fn Values(self) col.Map<String>
```

### `CollabFileArrival`

A file another person sent here.

```foundation
struct CollabFileArrival
```

#### Fields

##### `Path`

```foundation
Path String
```

##### `Author`

```foundation
Author String
```

### `CollabFileProblem`

Why a transfer ended without the file.

```foundation
struct CollabFileProblem
```

#### Fields

##### `Cancelled`

Tells whether this side cancelled it.

```foundation
Cancelled bool
```

##### `Refused`

Tells whether the other side, or a rule, refused it.

```foundation
Refused bool
```

##### `Message`

Says what happened.

```foundation
Message String
```

### `CollabFileProgress`

How much of a file went by.

```foundation
struct CollabFileProgress
```

#### Fields

##### `Path`

```foundation
Path String
```

##### `Done`

```foundation
Done i64
```

##### `Total`

```foundation
Total i64
```

### `CollabFileShare`

Sends files of a folder to the people of a session and takes theirs, through messages of the session.

```foundation
struct CollabFileShare
```

#### Fields

##### `Id`

```foundation
Id u64
```

#### Methods

##### `Cancel`

Stops a transfer; its callback is told that it was cancelled.

```foundation
fn Cancel(self, id String) void
```

##### `ConnectProgress`

Adds a handler called while a file goes by.

```foundation
fn ConnectProgress(self, $handler fn(CollabFileProgress) void) i32
```

##### `ConnectUploaded`

Adds a handler called when another person added a file here.

```foundation
fn ConnectUploaded(self, $handler fn(CollabFileArrival) void) i32
```

##### `DisconnectProgress`

Removes a handler added with ConnectProgress.

```foundation
fn DisconnectProgress(self, id i32) void
```

##### `DisconnectUploaded`

Removes a handler added with ConnectUploaded.

```foundation
fn DisconnectUploaded(self, id i32) void
```

##### `Fetch`

Asks the others for a file and writes it to a destination; the callback gets what went wrong, or nothing.
Returns the id Cancel takes.

```foundation
fn Fetch(self, path String, destination String, $done fn(Option<CollabFileProblem>) void) String
```

##### `Handle`

Handles a message of the session.

```foundation
fn Handle(self, author String, data String) void
```

##### `Release`

Forgets the share and what it was sending.

```foundation
fn Release(self) void
```

##### `Resolve`

Returns the file a shared path stands for, or nothing when it is not shared.

```foundation
fn Resolve(self, path String) Option<String>
```

##### `Root`

Returns the shared folder, or empty.

```foundation
fn Root(self) String
```

##### `Serve`

Shares a folder.

```foundation
fn Serve(self, folder String) void
```

##### `ServeFile`

Shares one file, under a name.

```foundation
fn ServeFile(self, path String, name String) void
```

##### `SetAcceptUploads`

Chooses whether others may add files to the shared folder.

```foundation
fn SetAcceptUploads(self, accept bool) void
```

##### `Upload`

Sends a file to the shared folder of the others; the callback gets what went wrong, or nothing.
Returns the id Cancel takes.

```foundation
fn Upload(self, source String, path String, replaceExisting bool, $done fn(Option<CollabFileProblem>) void) String
```

### `CollabInsertion`

Text another person typed.

```foundation
struct CollabInsertion
```

#### Fields

##### `Offset`

```foundation
Offset i32
```

##### `Content`

```foundation
Content String
```

##### `Author`

```foundation
Author String
```

### `CollabPerson`

Someone who can receive shared items or join a live session.

```foundation
struct CollabPerson
```

Implements: `col.Cloner<CollabPerson>`.

#### Fields

##### `Id`

```foundation
Id String
```

##### `Name`

```foundation
Name String
```

##### `IconName`

```foundation
IconName String
```

##### `ProviderName`

```foundation
ProviderName String
```

##### `CanJoin`

```foundation
CanJoin bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CollabPerson
```

### `CollabPlayTogether`

Plays the same media at the same moment with the people of a session.

```foundation
struct CollabPlayTogether
```

Implements: `col.Cloner<CollabPlayTogether>`.

#### Fields

##### `Id`

```foundation
Id u64
```

##### `Session`

```foundation
Session CollabSession
```

#### Methods

##### `CancelFetch`

Stops getting the media.

```foundation
fn CancelFetch(self, transfer String) void
```

##### `Clone`

Returns another handle of the same session.

```foundation
fn Clone(self) CollabPlayTogether
```

##### `ConnectEnded`

Adds a handler called when the session is over.

```foundation
fn ConnectEnded(self, $handler fn() void) i32
```

##### `ConnectMediaChanged`

Adds a handler called when another person chooses something else to play.

```foundation
fn ConnectMediaChanged(self, $handler fn() void) i32
```

##### `ConnectProgress`

Connects a handler called while the media is copied.

```foundation
fn ConnectProgress(self, $handler fn(CollabFileProgress) void) i32
```

##### `ConnectRemoteState`

Adds a handler called when another person plays, pauses or seeks.

```foundation
fn ConnectRemoteState(self, $handler fn(CollabPlayback) void) i32
```

##### `Current`

Returns what everybody should be playing now.

```foundation
fn Current(self) Option<CollabPlayback>
```

##### `DisconnectProgress`

Removes a handler added with ConnectProgress.

```foundation
fn DisconnectProgress(self, id i32) void
```

##### `FetchMedia`

Gets what plays, copying the file here when it is one; the callback gets its address, or what went wrong.

```foundation
fn FetchMedia(self, $done fn(String, Option<CollabFileProblem>) void) String
```

##### `HasMedia`

Tells whether there is something to play.

```foundation
fn HasMedia(self) bool
```

##### `Hosting`

Tells whether this computer started the session.

```foundation
fn Hosting(self) bool
```

##### `Join`

Joins a session another person started.

```foundation
fn Join(self, session String, snapshot String, role String, hostName String) void
```

##### `MediaTitle`

Returns the title of what plays.

```foundation
fn MediaTitle(self) String
```

##### `ReadOnly`

Tells whether this person may only watch.

```foundation
fn ReadOnly(self) bool
```

##### `Release`

Forgets the session.

```foundation
fn Release(self) void
```

##### `Report`

Tells the others what this player does, unless they already know.

```foundation
fn Report(self, playing bool, position i64, rate f64) void
```

##### `SetMedia`

Chooses what everybody plays and returns what went wrong, or empty.

```foundation
fn SetMedia(self, uri String, title String) String
```

##### `Stop`

Ends the session and forgets it.

```foundation
fn Stop(self, $done fn() void) void
```

### `CollabPlayback`

What everybody plays.

```foundation
struct CollabPlayback
```

#### Fields

##### `Playing`

```foundation
Playing bool
```

##### `Position`

```foundation
Position i64
```

##### `Rate`

```foundation
Rate f64
```

##### `Author`

```foundation
Author String
```

### `CollabPresence`

What another person says about themselves, as a JSON object.

```foundation
struct CollabPresence
```

#### Fields

##### `Author`

```foundation
Author String
```

##### `State`

```foundation
State String
```

### `CollabRecord`

Named shared models that travel in one session.

```foundation
struct CollabRecord
```

Implements: `col.Cloner<CollabRecord>`.

#### Fields

##### `Shared`

```foundation
Shared CollabShared
```

#### Methods

##### `Add`

Adds a part under a name not taken yet.

```foundation
fn Add(self, name String, part CollabShared) void
```

##### `Clone`

```foundation
fn Clone(self) CollabRecord
```

##### `Document`

Returns a part that is a document.

```foundation
fn Document(self, name String) Option<CollabDocument>
```

##### `Names`

Returns the names of the parts in the order they were added.

```foundation
fn Names(self) col.Vec<String>
```

##### `Part`

Returns a part.

```foundation
fn Part(self, name String) Option<CollabShared>
```

##### `Text`

Returns a part that is a text.

```foundation
fn Text(self, name String) Option<CollabText>
```

### `CollabRemoval`

Characters another person removed.

```foundation
struct CollabRemoval
```

#### Fields

##### `Offset`

```foundation
Offset i32
```

##### `Length`

```foundation
Length i32
```

##### `Author`

```foundation
Author String
```

### `CollabSession`

A model shared live with other people. Copies of the handle name the same session.

```foundation
struct CollabSession
```

Implements: `col.Cloner<CollabSession>`.

#### Fields

##### `State`

```foundation
State u64
```

#### Methods

##### `Active`

Tells whether the session is live.

```foundation
fn Active(self) bool
```

##### `Clone`

```foundation
fn Clone(self) CollabSession
```

##### `ConnectClosed`

Adds a handler called when the session ends or is left.

```foundation
fn ConnectClosed(self, $handler fn() void) i32
```

##### `ConnectPersonJoined`

Adds a handler called with the name of who joins.

```foundation
fn ConnectPersonJoined(self, $handler fn(String) void) i32
```

##### `ConnectPersonLeft`

Adds a handler called with the name of who leaves.

```foundation
fn ConnectPersonLeft(self, $handler fn(String) void) i32
```

##### `CreateLink`

Creates an invitation link, starting the session when needed. Done gets the link and the problem.

```foundation
fn CreateLink(self, readOnly bool, $done fn(String, String) void) void
```

##### `DisconnectClosed`

Removes a handler added with ConnectClosed.

```foundation
fn DisconnectClosed(self, id i32) void
```

##### `DisconnectPersonJoined`

Removes a handler added with ConnectPersonJoined.

```foundation
fn DisconnectPersonJoined(self, id i32) void
```

##### `DisconnectPersonLeft`

Removes a handler added with ConnectPersonLeft.

```foundation
fn DisconnectPersonLeft(self, id i32) void
```

##### `Hosting`

Tells whether this computer hosts the session.

```foundation
fn Hosting(self) bool
```

##### `Id`

Returns the id of the session, or empty while it is not live.

```foundation
fn Id(self) String
```

##### `Join`

Joins a session after its snapshot was loaded into the model.

```foundation
fn Join(self, session String, hostName String) void
```

##### `Kind`

Returns the kind of item shared.

```foundation
fn Kind(self) String
```

##### `Model`

Returns the shared model.

```foundation
fn Model(self) CollabShared
```

##### `People`

Returns the names of the others in the session.

```foundation
fn People(self) col.Vec<String>
```

##### `PickAndShare`

Lets the person pick who to share with; shared runs once they were invited.

```foundation
fn PickAndShare(self, anchor sit.Widget, $shared fn(CollabPerson) void) void
```

##### `RefreshSnapshot`

Stores what the model holds now for those who join later.

```foundation
fn RefreshSnapshot(self) void
```

##### `Release`

Forgets the session without leaving it; the model stays.

```foundation
fn Release(self) void
```

##### `Resume`

Takes up a session that is still live, applying every edit made so far.

```foundation
fn Resume(self, session String, asHost bool, hostName String, $done fn(bool) void) void
```

##### `SetTitle`

Changes the title people see when invited.

```foundation
fn SetTitle(self, title String) void
```

##### `ShareLink`

Creates an invitation link and shows it.

```foundation
fn ShareLink(self, anchor sit.Widget, readOnly bool) void
```

##### `ShareWith`

Shares the model with a person, starting the session when needed. Done gets the problem, or empty.

```foundation
fn ShareWith(self, person CollabPerson, readOnly bool, $done fn(String) void) void
```

##### `Stop`

Leaves the session.

```foundation
fn Stop(self, $done fn() void) void
```

##### `Title`

Returns the title people see.

```foundation
fn Title(self) String
```

### `CollabSessionInfo`

A live session this computer hosts or takes part in.

```foundation
struct CollabSessionInfo
```

Implements: `col.Cloner<CollabSessionInfo>`.

#### Fields

##### `Id`

```foundation
Id String
```

##### `Kind`

```foundation
Kind String
```

##### `Title`

```foundation
Title String
```

##### `Hosting`

```foundation
Hosting bool
```

##### `HostName`

```foundation
HostName String
```

##### `People`

```foundation
People texts.List
```

##### `PeopleIds`

```foundation
PeopleIds texts.List
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CollabSessionInfo
```

### `CollabShared`

A model several people edit at once. Copies of the handle name the same model.

```foundation
struct CollabShared
```

Implements: `col.Cloner<CollabShared>`.

#### Fields

##### `Id`

```foundation
Id u64
```

#### Methods

##### `Attach`

Attaches the model to a session and sends the edits waiting.

```foundation
fn Attach(self, session String) void
```

##### `Attached`

Tells whether the model is attached to a session.

```foundation
fn Attached(self) bool
```

##### `Clone`

```foundation
fn Clone(self) CollabShared
```

##### `ConnectAfterRemote`

Adds a handler that runs after edits from others were applied.

```foundation
fn ConnectAfterRemote(self, $handler fn() void) i32
```

##### `ConnectBeforeRemote`

Adds a handler that runs before edits from others are applied.

```foundation
fn ConnectBeforeRemote(self, $handler fn() void) i32
```

##### `ConnectEnded`

Adds a handler that runs when the session of the model ends.

```foundation
fn ConnectEnded(self, $handler fn() void) i32
```

##### `ConnectPresence`

Adds a handler for what others say about themselves.

```foundation
fn ConnectPresence(self, $handler fn(CollabPresence) void) i32
```

##### `Detach`

Detaches the model from its session.

```foundation
fn Detach(self) void
```

##### `DisconnectAfterRemote`

Removes a handler added with ConnectAfterRemote.

```foundation
fn DisconnectAfterRemote(self, handler i32) void
```

##### `DisconnectBeforeRemote`

Removes a handler added with ConnectBeforeRemote.

```foundation
fn DisconnectBeforeRemote(self, handler i32) void
```

##### `DisconnectEnded`

Removes a handler added with ConnectEnded.

```foundation
fn DisconnectEnded(self, handler i32) void
```

##### `DisconnectPresence`

Removes a handler added with ConnectPresence.

```foundation
fn DisconnectPresence(self, handler i32) void
```

##### `Flush`

Sends the edits waiting now.

```foundation
fn Flush(self) void
```

##### `Kind`

Returns what the model holds.

```foundation
fn Kind(self) CollabModel
```

##### `Load`

Replaces what the model holds with a snapshot.

```foundation
fn Load(self, snapshot String) void
```

##### `Merge`

Applies a message another person sent.

```foundation
fn Merge(self, author String, data String) void
```

##### `Release`

Forgets the model with its parts and handlers.

```foundation
fn Release(self) void
```

##### `Session`

Returns the session the model is attached to, or empty.

```foundation
fn Session(self) String
```

##### `SetPresence`

Tells the others a JSON object about the person here.

```foundation
fn SetPresence(self, state String) void
```

##### `Site`

Returns the short id that marks the edits made here.

```foundation
fn Site(self) String
```

##### `Snapshot`

Writes everything the model holds.

```foundation
fn Snapshot(self) String
```

##### `TakeOutgoing`

Takes the edits waiting as one message, or nothing without any.

```foundation
fn TakeOutgoing(self) Option<String>
```

### `CollabText`

Text several people type in at once; every edit is kept.

```foundation
struct CollabText
```

Implements: `col.Cloner<CollabText>`.

#### Fields

##### `Shared`

```foundation
Shared CollabShared
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CollabText
```

##### `ConnectInserted`

Adds a handler for the text others type.

```foundation
fn ConnectInserted(self, $handler fn(CollabInsertion) void) i32
```

##### `ConnectRemoved`

Adds a handler for the characters others remove.

```foundation
fn ConnectRemoved(self, $handler fn(CollabRemoval) void) i32
```

##### `Content`

Returns the text everyone sees.

```foundation
fn Content(self) String
```

##### `Delete`

Deletes characters from an offset and shares the edit.

```foundation
fn Delete(self, offset i32, length i32) void
```

##### `DisconnectInserted`

Removes a handler added with ConnectInserted.

```foundation
fn DisconnectInserted(self, handler i32) void
```

##### `DisconnectRemoved`

Removes a handler added with ConnectRemoved.

```foundation
fn DisconnectRemoved(self, handler i32) void
```

##### `Insert`

Inserts text at a character offset and shares the edit.

```foundation
fn Insert(self, offset i32, value String) void
```

##### `Length`

Counts the characters.

```foundation
fn Length(self) i32
```

### `CollabTextBinding`

Keeps a text an app edits its own way equal to a shared text.

```foundation
struct CollabTextBinding
```

Implements: `col.Cloner<CollabTextBinding>`.

#### Fields

##### `Id`

```foundation
Id u64
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CollabTextBinding
```

##### `LocalChanged`

Shares what the person here changed since the last call.

```foundation
fn LocalChanged(self) void
```

##### `Release`

Stops the binding; the shared text stays.

```foundation
fn Release(self) void
```

##### `Shared`

Returns the shared text.

```foundation
fn Shared(self) CollabText
```

### `CollabUnitsBinding`

Keeps the items of an app equal to the values of a shared document.

```foundation
struct CollabUnitsBinding
```

Implements: `col.Cloner<CollabUnitsBinding>`.

#### Fields

##### `Id`

```foundation
Id u64
```

#### Methods

##### `AdoptLocal`

Takes how this app writes every item it already shares.

```foundation
fn AdoptLocal(self) void
```

##### `AdoptLocalKeys`

Takes some of the values as they are now, without telling the others.

```foundation
fn AdoptLocalKeys(self, keys col.Vec<String>) void
```

##### `Clone`

```foundation
fn Clone(self) CollabUnitsBinding
```

##### `Document`

Returns the shared document.

```foundation
fn Document(self) CollabDocument
```

##### `LocalChanged`

Shares what the person here changed since the last call.

```foundation
fn LocalChanged(self) void
```

##### `Release`

Stops the binding; the shared document stays.

```foundation
fn Release(self) void
```

### `ColorProfileImport`

The result of an import: the stored profile, or the reason it was refused.

```foundation
struct ColorProfileImport
```

#### Fields

##### `Path`

Holds the path of the stored profile; "" when the import failed.

```foundation
Path String
```

##### `Title`

Holds the title of the stored profile.

```foundation
Title String
```

##### `Problem`

Holds why the file was refused; "" on success.

```foundation
Problem String
```

### `ColorProfiles`

The color profiles of the displays and where they are kept, shared by
the process.

```foundation
struct ColorProfiles
```

#### Methods

##### `Assign`

Assigns a profile to a display, an empty path removing it, and
reports an empty text or the error.

```foundation
fn Assign(self, displayKey String, vendor String, model String, serial String, path String, $done fn(String) void) void
```

##### `BackendName`

Names the backend in use: files or colord.

```foundation
fn BackendName(self) String
```

##### `CalibrateCommand`

Returns the calibration command, or an empty text when none is installed.

```foundation
fn CalibrateCommand(self) String
```

##### `ConnectChanged`

Calls handler after a profile was imported or assigned; returns an id for DisconnectChanged.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `DisconnectChanged`

Removes a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `GetAssigned`

Reports the profile assigned to a display, or an empty text.

```foundation
fn GetAssigned(self, displayKey String, $done fn(String) void) void
```

##### `ImportProfile`

Copies a profile into the user directory and registers it.

```foundation
fn ImportProfile(self, source String, $done fn(ColorProfileImport) void) void
```

##### `ListProfiles`

Lists the display profiles off the main thread, sorted by title.

```foundation
fn ListProfiles(self, $done fn(col.Vec<system.ColorProfile>) void) void
```

### `Component`

An iCalendar or vCard component (VCALENDAR, VEVENT, VTODO, VCARD...) with
its lines and nested components, keeping unknown properties.

```foundation
struct Component
```

Implements: `col.Cloner<Component>`.

#### Fields

##### `Name`

Upper case component name.

```foundation
Name String
```

##### `Lines`

Lines in document order.

```foundation
Lines col.Vec<ContentLine>
```

##### `Children`

Nested components.

```foundation
Children col.Vec<Component>
```

#### Methods

##### `AddValue`

Adds a line without removing others.

```foundation
fn AddValue(&self, lineName String, rawValue String) void
```

##### `Clone`

```foundation
fn Clone(self) Component
```

##### `GetChild`

Returns the first nested component with a name.

```foundation
fn GetChild(self, childName String) Option<Component>
```

##### `GetLine`

Returns the first line with a name.

```foundation
fn GetLine(self, lineName String) Option<ContentLine>
```

##### `GetLines`

Returns every line with a name.

```foundation
fn GetLines(self, lineName String) col.Vec<ContentLine>
```

##### `GetText`

Returns the unescaped text of the first line with a name, or an
empty text.

```foundation
fn GetText(self, lineName String) String
```

##### `GetValue`

Returns the raw value of the first line with a name, or an empty text.

```foundation
fn GetValue(self, lineName String) String
```

##### `Remove`

Removes every line with a name.

```foundation
fn Remove(&self, lineName String) void
```

##### `SetText`

Replaces every line with a name by one escaped text value.

```foundation
fn SetText(&self, lineName String, value String) void
```

##### `SetValue`

Replaces every line with a name by one raw value.

```foundation
fn SetValue(&self, lineName String, rawValue String) void
```

##### `ToText`

Serialises the component with CRLF line endings.

```foundation
fn ToText(self) String
```

### `ContentLine`

One content line of an iCalendar (RFC 5545) or vCard (RFC 6350) object:
NAME;PARAM=VALUE:value.

```foundation
struct ContentLine
```

Implements: `col.Cloner<ContentLine>`.

#### Fields

##### `Name`

Upper case property name, without any group prefix.

```foundation
Name String
```

##### `Value`

Raw value, still escaped.

```foundation
Value String
```

##### `Group`

Group prefix of vCard lines (item1.EMAIL), or an empty text.

```foundation
Group String
```

##### `Keys`

Parameter names, upper case, in the order they were set.

```foundation
Keys col.Vec<String>
```

##### `Values`

Parameter values, matching Keys.

```foundation
Values col.Vec<String>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) ContentLine
```

##### `Param`

Returns a parameter, or none.

```foundation
fn Param(self, key String) Option<String>
```

##### `SetParam`

Sets a parameter, replacing one with the same name.

```foundation
fn SetParam(&self, key String, value String) void
```

##### `Text`

The value with TEXT escaping removed.

```foundation
fn Text(self) String
```

##### `ToText`

Serialises the line, folded at 75 octets.

```foundation
fn ToText(self) String
```

### `DateTimeManager`

Follows the clock settings of timedated: the time zone and whether the
clock follows network time.

```foundation
struct DateTimeManager
```

#### Methods

##### `NtpActive`

Tells whether the clock follows network time.

```foundation
fn NtpActive(self) bool
```

##### `OnStateChanged`

Adds a handler run whenever the clock settings change.

```foundation
fn OnStateChanged(self, $handler fn() void) void
```

##### `SetNtp`

Turns network time on or off.

```foundation
fn SetNtp(self, active bool) void
```

##### `SetTime`

Sets the clock to microseconds since 1970 UTC.

```foundation
fn SetTime(self, microseconds i64) void
```

##### `Timezone`

Returns the time zone id, such as Europe/Rome.

```foundation
fn Timezone(self) String
```

##### `UpdateTimezone`

Sets the system time zone.

```foundation
fn UpdateTimezone(self, zone String) void
```

### `DisplayBrightness`

Holds the brightness of one connected display: the internal panel
through its backlight, or an external monitor through DDC/CI.

The level runs 0-100 and is mapped into the display's minimum and
maximum brightness limits before it reaches the hardware.

```foundation
struct DisplayBrightness
```

#### Methods

##### `Clone`

Returns a copy of the handle.

```foundation
fn Clone(self) DisplayBrightness
```

##### `ConnectChanged`

Calls handler whenever the level changes; returns an id for DisconnectChanged.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `Connector`

Returns the connector name, such as eDP-1.

```foundation
fn Connector(self) String
```

##### `DisconnectChanged`

Removes a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `EdidId`

Returns the stable id of the panel, or an empty text.

```foundation
fn EdidId(self) String
```

##### `Emissive`

Tells whether the panel makes its own light.

```foundation
fn Emissive(self) bool
```

##### `InternalPanel`

Tells whether this is the internal panel.

```foundation
fn InternalPanel(self) bool
```

##### `MaxPercent`

Returns the highest hardware percentage the level maps to.

```foundation
fn MaxPercent(self) f64
```

##### `Method`

Returns how the brightness is set.

```foundation
fn Method(self) BrightnessMethod
```

##### `MinPercent`

Returns the lowest hardware percentage the level maps to.

```foundation
fn MinPercent(self) f64
```

##### `OnChanged`

Calls a handler whenever the level changes.

```foundation
fn OnChanged(self, $handler fn() void) void
```

##### `Percent`

Returns the 0-100 level.

```foundation
fn Percent(self) f64
```

##### `SavesEnergy`

Tells whether lowering the level saves energy.

```foundation
fn SavesEnergy(self) bool
```

##### `SetLevel`

Sets the 0-100 level, mapped into the display's brightness limits.

```foundation
fn SetLevel(self, percent f64) void
```

##### `SetLimits`

Stores new minimum and maximum brightness percentages.

```foundation
fn SetLimits(self, min f64, max f64) void
```

### `DownloadProgress`

Shares one progress value between the worker and the UI.

```foundation
struct DownloadProgress
```

#### Methods

##### `Clone`

Returns a handle to the same counter.

```foundation
fn Clone(self) DownloadProgress
```

##### `Get`

Returns the last percentage reported by the worker.

```foundation
fn Get(self) i32
```

##### `Set`

Records the percentage, or -1 for an unknown total.

```foundation
fn Set(self, percent i32) void
```

### `DownloadSpec`

Describes a streaming transfer to a caller-owned temporary file.
A zero limit permits any size. An empty checksum skips verification.

```foundation
struct DownloadSpec
```

#### Fields

##### `Url`

Source address.

```foundation
Url String
```

##### `Destination`

Temporary file written by the transfer.

```foundation
Destination String
```

##### `Agent`

User agent sent with the request.

```foundation
Agent String
```

##### `Sha256`

Expected SHA-256 digest, if supplied.

```foundation
Sha256 String
```

##### `Size`

Expected bytes for progress reporting.

```foundation
Size i64
```

##### `Limit`

Maximum accepted bytes, or zero for no limit.

```foundation
Limit u64
```

### `DriveHealth`

Holds what the disk health service knows about one removable drive.

```foundation
struct DriveHealth
```

Implements: `col.Cloner<DriveHealth>`.

#### Fields

##### `Key`

The stable key the service keeps the drive under.

```foundation
Key String
```

##### `Device`

The block device while it is plugged in, otherwise empty.

```foundation
Device String
```

##### `Name`

The name of the drive.

```foundation
Name String
```

##### `Serial`

The serial number, or empty.

```foundation
Serial String
```

##### `Size`

The size it reports, in bytes.

```foundation
Size u64
```

##### `Condition`

How worn it is.

```foundation
Condition DriveCondition
```

##### `Reasons`

Why it is judged so, such as "fake-capacity".

```foundation
Reasons texts.List
```

##### `LastSeen`

When it was last seen, in Unix seconds.

```foundation
LastSeen i64
```

##### `RealSize`

The space it really has when it lies about its size, or 0.

```foundation
RealSize u64
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) DriveHealth
```

##### `Explain`

Explains every reason, one per line.

```foundation
fn Explain(self) String
```

##### `IconName`

Returns the icon for the condition.

```foundation
fn IconName(self) String
```

##### `Summary`

Describes the condition in a short sentence.

```foundation
fn Summary(self) String
```

##### `Troubled`

Tells whether the drive is worn or failing.

```foundation
fn Troubled(self) bool
```

### `DriveHealthChange`

Holds one change the service announces.

```foundation
struct DriveHealthChange
```

#### Fields

##### `Key`

The key of the drive.

```foundation
Key String
```

##### `Condition`

Its new condition.

```foundation
Condition DriveCondition
```

##### `Reasons`

Why.

```foundation
Reasons texts.List
```

##### `Alert`

Whether the change deserves an alert.

```foundation
Alert bool
```

### `DriveMount`

A mounted filesystem on a block device, with the UDisks2 drive that holds it.

```foundation
struct DriveMount
```

#### Fields

##### `Device`

Holds the device file of the mounted volume, such as /dev/sdb1.

```foundation
Device String
```

##### `Drive`

Holds the UDisks2 path of the drive.

```foundation
Drive String
```

##### `MountPoint`

Holds the first mount point of the volume.

```foundation
MountPoint String
```

#### Methods

##### `Eject`

Unmounts every volume of the drive and ejects or powers it off, off
the main thread. Done gets .None on success.

```foundation
fn Eject(self, $done fn(EjectProblem) void) void
```

### `EqualizerManager`

Runs an equalizer per output, by starting PipeWire filter chains and
routing the default output through them.

```foundation
struct EqualizerManager
```

#### Methods

##### `Available`

Tells whether an equalizer backend works on this system.

```foundation
fn Available(self) bool
```

##### `BackendName`

Returns the backend name, "pipewire" or "none".

```foundation
fn BackendName(self) String
```

##### `ConnectChanged`

Calls handler whenever routing or equalizer state changes; returns an id for DisconnectChanged.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `DisconnectChanged`

Removes a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `IsActive`

Tells whether an equalizer runs now.

```foundation
fn IsActive(self) bool
```

##### `IsEqualizing`

Tells whether an output plays through the equalizer.

```foundation
fn IsEqualizing(self, sinkName String) bool
```

##### `IsVirtual`

Tells whether an output name is one of the equalizer's own sinks.

```foundation
fn IsVirtual(self, sinkName String) bool
```

##### `OnChanged`

Adds a handler run when the state or a profile changes.

```foundation
fn OnChanged(self, $handler fn() void) void
```

##### `OutputDescription`

Returns the description of that output.

```foundation
fn OutputDescription(self) String
```

##### `OutputDevice`

Returns the real output the equalizer follows.

```foundation
fn OutputDevice(self) String
```

##### `ProfileFor`

Returns the profile kept for an output.

```foundation
fn ProfileFor(self, device String) EqualizerProfile
```

##### `Ready`

Tells whether the backend probe finished.

```foundation
fn Ready(self) bool
```

##### `RoutedDefault`

Returns the real output behind the default one.

```foundation
fn RoutedDefault(self) String
```

##### `SaveProfile`

Stores a profile and applies it.

```foundation
fn SaveProfile(self, profile EqualizerProfile) void
```

##### `Shutdown`

Stops every equalizer and routes back to the real output.

```foundation
fn Shutdown(self) void
```

### `EqualizerPreset`

A named set of band gains.

```foundation
struct EqualizerPreset
```

#### Fields

##### `Id`

The stable identifier.

```foundation
Id String
```

##### `Name`

The name shown to people.

```foundation
Name String
```

##### `Gains`

The gain of each band in dB.

```foundation
Gains [10]f64
```

### `EqualizerProfile`

What the equalizer remembers for one output.

```foundation
struct EqualizerProfile
```

#### Fields

##### `Device`

The output it applies to.

```foundation
Device String
```

##### `Enabled`

Whether the equalizer runs on that output.

```foundation
Enabled bool
```

##### `Preset`

The preset chosen, or "custom".

```foundation
Preset String
```

##### `Gains`

The gain of each band in dB.

```foundation
Gains [10]f64
```

#### Methods

##### `Copy`

Returns an independent copy with normalized gains.

```foundation
fn Copy(self) EqualizerProfile
```

### `FanControlChannel`

Describes one fan the fan control service can drive.

```foundation
struct FanControlChannel
```

#### Fields

##### `Id`

Holds the channel id.

```foundation
Id String
```

##### `Hwmon`

Holds the hwmon chip path.

```foundation
Hwmon String
```

##### `PwmChannel`

Holds the PWM channel number.

```foundation
PwmChannel i32
```

##### `Label`

Holds the label.

```foundation
Label String
```

##### `Method`

Names the control method, empty when the fan is not tunable.

```foundation
Method String
```

##### `Active`

Names who drives the fan now, such as firmware.

```foundation
Active String
```

##### `Reason`

Explains why the fan is not tunable.

```foundation
Reason String
```

##### `CritMillidegrees`

Holds the critical temperature in millidegrees.

```foundation
CritMillidegrees i32
```

##### `MinPercent`

Holds the lowest duty in percent.

```foundation
MinPercent i32
```

##### `MaxPoints`

Holds the most curve points.

```foundation
MaxPoints i32
```

##### `Temps`

Holds the curve temperatures in degrees.

```foundation
Temps Ints
```

##### `Percents`

Holds the curve duties in percent.

```foundation
Percents Ints
```

#### Methods

##### `Tunable`

Tells whether the curve of the fan can change.

```foundation
fn Tunable(self) bool
```

### `FirewallManager`

FirewallManager.

```foundation
struct FirewallManager
```

#### Methods

##### `AllowApp`

FirewallManager.allow_app.

```foundation
fn AllowApp(self, id String, label String, ports texts.List, publicToo bool) Result<void, String>
```

##### `Backend`

FirewallManager.backend.

```foundation
fn Backend(self) FirewallBackend
```

##### `Current`

FirewallManager.current.

```foundation
fn Current(self) Option<own FirewallStatus>
```

##### `Detect`

FirewallManager.detect.

```foundation
fn Detect(self) FirewallBackend
```

##### `OnChanged`

FirewallManager.changed.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Ready`

FirewallManager.ready.

```foundation
fn Ready(self) bool
```

##### `Refresh`

FirewallManager.refresh.

```foundation
fn Refresh(self) Option<own FirewallStatus>
```

##### `RegisterApp`

FirewallManager.register_app.

```foundation
fn RegisterApp(self, id String, label String, ports texts.List, publicToo bool) bool
```

##### `RegisterAppAsync`

RegisterApp off the main thread, as the authorization dialog can take a while.

```foundation
fn RegisterAppAsync(self, id String, label String, ports texts.List, publicToo bool) void
```

##### `RevokeApp`

FirewallManager.revoke_app.

```foundation
fn RevokeApp(self, id String) Result<void, String>
```

##### `SetEnabled`

FirewallManager.set_enabled.

```foundation
fn SetEnabled(self, enabled bool) Result<void, String>
```

##### `SetProfile`

FirewallManager.set_profile.

```foundation
fn SetProfile(self, profile system.FirewallProfile) Result<void, String>
```

##### `UnregisterApp`

FirewallManager.unregister_app.

```foundation
fn UnregisterApp(self, id String) bool
```

### `FirewallStatus`

Holds what the firewall reports.

```foundation
struct FirewallStatus
```

#### Fields

##### `Enabled`

Tells whether the firewall filters traffic.

```foundation
Enabled bool
```

##### `CanToggle`

Tells whether the desktop may switch it.

```foundation
CanToggle bool
```

##### `Profile`

Holds the profile.

```foundation
Profile system.FirewallProfile
```

##### `Zone`

Holds the zone name.

```foundation
Zone String
```

##### `Rules`

Holds the rules.

```foundation
Rules own collections.Queue<system.FirewallRule>
```

### `FirmwareDaemon`

Holds what the fwupd daemon reports about itself.

```foundation
struct FirmwareDaemon
```

#### Fields

##### `DaemonVersion`

Holds the daemon version.

```foundation
DaemonVersion String
```

##### `HostSecurityId`

Holds the host security id, such as HSI:2.

```foundation
HostSecurityId String
```

##### `PendingReboot`

Tells whether an update waits for a restart.

```foundation
PendingReboot bool
```

### `FirmwareDevice`

Describes a device whose firmware fwupd knows.

```foundation
struct FirmwareDevice
```

Implements: `col.Cloner<FirmwareDevice>`.

#### Fields

##### `Id`

Holds the fwupd device id.

```foundation
Id String
```

##### `Name`

Holds the name.

```foundation
Name String
```

##### `Vendor`

Holds the vendor.

```foundation
Vendor String
```

##### `Version`

Holds the running firmware version.

```foundation
Version String
```

##### `Summary`

Holds a one-line summary.

```foundation
Summary String
```

##### `Plugin`

Names the fwupd plugin.

```foundation
Plugin String
```

##### `UpdateError`

Holds the error of the last update.

```foundation
UpdateError String
```

##### `Flags`

Holds the fwupd device flags.

```foundation
Flags u64
```

##### `UpdateState`

Holds the state of the last update.

```foundation
UpdateState u32
```

##### `Icons`

Holds the icon names.

```foundation
Icons texts.List
```

##### `Upgrades`

Holds the releases on offer, newest first.

```foundation
Upgrades col.Vec<FirmwareRelease>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) FirmwareDevice
```

##### `Latest`

Returns the newest release on offer, if any.

```foundation
fn Latest(self) Option<FirmwareRelease>
```

##### `NeedsRestart`

Tells whether an update waits for a restart.

```foundation
fn NeedsRestart(self) bool
```

##### `RequiresAc`

Tells whether the computer must be plugged in to update.

```foundation
fn RequiresAc(self) bool
```

##### `Updatable`

Tells whether the firmware can be updated.

```foundation
fn Updatable(self) bool
```

### `FirmwareRelease`

Describes one firmware release offered for a device.

```foundation
struct FirmwareRelease
```

Implements: `col.Cloner<FirmwareRelease>`.

#### Fields

##### `Version`

Holds the version.

```foundation
Version String
```

##### `Name`

Holds the name.

```foundation
Name String
```

##### `Summary`

Holds a one-line summary.

```foundation
Summary String
```

##### `Notes`

Holds the release notes as plain text.

```foundation
Notes String
```

##### `Uri`

Holds where the release can be downloaded.

```foundation
Uri String
```

##### `Checksum`

Holds the expected checksum, hexadecimal.

```foundation
Checksum String
```

##### `RemoteId`

Names the remote that offers it.

```foundation
RemoteId String
```

##### `Size`

Holds the size in bytes.

```foundation
Size u64
```

##### `Urgency`

Holds how urgent the release is, 0 when unknown.

```foundation
Urgency u32
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) FirmwareRelease
```

### `FirmwareRemote`

Describes a source of firmware metadata.

```foundation
struct FirmwareRemote
```

Implements: `col.Cloner<FirmwareRemote>`.

#### Fields

##### `Id`

Holds the id.

```foundation
Id String
```

##### `Title`

Holds the title.

```foundation
Title String
```

##### `Uri`

Holds the metadata address.

```foundation
Uri String
```

##### `Enabled`

Tells whether it is enabled.

```foundation
Enabled bool
```

##### `Kind`

Holds the fwupd remote kind; 1 downloads metadata.

```foundation
Kind u32
```

##### `Modified`

Holds when the metadata changed, in seconds since 1970.

```foundation
Modified u64
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) FirmwareRemote
```

##### `Downloads`

Tells whether its metadata is downloaded from an address.

```foundation
fn Downloads(self) bool
```

### `GameMode`

Drives game mode: Feral GameMode on the session bus when it runs, else a
held performance profile of the power profiles daemon.

```foundation
struct GameMode
```

#### Fields

##### `Available`

Tells whether game mode can be turned on.

```foundation
Available bool
```

##### `Active`

Tells whether game mode is on, by this desktop or another client.

```foundation
Active bool
```

##### `Requested`

Tells whether this desktop asked for game mode.

```foundation
Requested bool
```

##### `HeldElsewhere`

Tells whether another client holds game mode.

```foundation
HeldElsewhere bool
```

#### Methods

##### `Activate`

Turns game mode on; tells whether the state changed.

```foundation
fn Activate(&self, reason String) bool
```

##### `Deactivate`

Turns game mode off; tells whether the state changed.

```foundation
fn Deactivate(&self) bool
```

##### `OnFullscreenApp`

Follows a full screen app when automatic game mode is on.

```foundation
fn OnFullscreenApp(&self, appId String, fullscreen bool) bool
```

##### `Probe`

Finds a GameMode daemon or a power profiles daemon; tells whether
the state changed.

```foundation
fn Probe(&self) bool
```

##### `ReadClients`

Reads how many clients hold Feral GameMode; tells whether the state
changed.

```foundation
fn ReadClients(&self) bool
```

### `GameModeManager`

Keeps game mode for the whole process: whether it is available, on,
asked for here or held by another client, and turns it on and off.

```foundation
struct GameModeManager
```

#### Methods

##### `Activate`

Turns game mode on; the reason names who asked.

```foundation
fn Activate(self, reason String) void
```

##### `Active`

Tells whether game mode is on.

```foundation
fn Active(self) bool
```

##### `AutoMode`

Tells whether game mode turns on by itself for full screen apps.

```foundation
fn AutoMode(self) bool
```

##### `Available`

Tells whether game mode can be turned on.

```foundation
fn Available(self) bool
```

##### `ConnectStateChanged`

Calls handler whenever Game Mode turns on or off; returns an id for DisconnectStateChanged.

```foundation
fn ConnectStateChanged(self, $handler fn() void) i32
```

##### `Deactivate`

Turns game mode off.

```foundation
fn Deactivate(self) void
```

##### `DisconnectStateChanged`

Removes a handler added with ConnectStateChanged.

```foundation
fn DisconnectStateChanged(self, id i32) void
```

##### `HeldElsewhere`

Tells whether another client holds game mode.

```foundation
fn HeldElsewhere(self) bool
```

##### `OnFullscreenApp`

Follows a full screen app when automatic game mode is on.

```foundation
fn OnFullscreenApp(self, appId String, fullscreen bool) void
```

##### `OnStateChanged`

Calls a handler whenever the state changes.

```foundation
fn OnStateChanged(self, $handler fn() void) void
```

##### `Requested`

Tells whether this process asked for game mode.

```foundation
fn Requested(self) bool
```

### `Grant`

Describes what one app was granted.

```foundation
struct Grant
```

#### Fields

##### `Category`

Holds the category name.

```foundation
Category String
```

##### `AppId`

Holds the app id.

```foundation
AppId String
```

##### `Key`

Holds what identifies the grant: store tokens joined by new lines,
an autostart file or a shortcut id.

```foundation
Key String
```

##### `Description`

Holds the shortcut description, or an empty text.

```foundation
Description String
```

##### `Accelerator`

Holds the shortcut accelerator, or an empty text.

```foundation
Accelerator String
```

##### `HasSwitch`

Tells whether the grant can be switched on and off.

```foundation
HasSwitch bool
```

##### `Active`

Tells whether the grant is on.

```foundation
Active bool
```

##### `Count`

Holds how many saved sessions a screen cast grant restores.

```foundation
Count i32
```

##### `LastUsed`

Holds the wall clock time of the last use in microseconds, or 0.

```foundation
LastUsed i64
```

##### `UsedMonotonic`

Holds the monotonic time of the last use the store keeps, or 0.

```foundation
UsedMonotonic i64
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Grant
```

### `Haptics`

Drives the vibration motor: key taps follow the keyboard-haptic-feedback
setting, pulses always play.

```foundation
struct Haptics
```

#### Methods

##### `Available`

Tells whether the device has a vibration motor.

```foundation
fn Available(self) bool
```

##### `Key`

Gives the short tap of a key press.

```foundation
fn Key(self) void
```

##### `KeysEnabled`

Tells whether key taps vibrate.

```foundation
fn KeysEnabled(self) bool
```

##### `Pulse`

Vibrates for a time in milliseconds with a strength from 0 to 65535.

```foundation
fn Pulse(self, ms u32, strength u16) void
```

### `HistoryPoint`

Holds one point of the charge history of a battery.

```foundation
struct HistoryPoint
```

Implements: `col.Cloner<HistoryPoint>`.

#### Fields

##### `Time`

Holds the time in seconds since 1970.

```foundation
Time u32
```

##### `Value`

Holds the charge in percent.

```foundation
Value f64
```

#### Methods

##### `Clone`

Returns a copy for collections.

```foundation
fn Clone(self) HistoryPoint
```

### `HomeBridge`

Describes a bridge to another home system.

```foundation
struct HomeBridge
```

Implements: `col.Cloner<HomeBridge>`.

#### Fields

##### `Id`

Holds the bridge id.

```foundation
Id String
```

##### `Kind`

Holds the bridge kind.

```foundation
Kind String
```

##### `Address`

Holds the bridge address.

```foundation
Address String
```

##### `Status`

Holds connected, connecting, rejected or offline with a reason.

```foundation
Status String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) HomeBridge
```

##### `Connected`

Tells whether the bridge is connected.

```foundation
fn Connected(self) bool
```

### `HomeDevice`

Describes a device and its last known state.

```foundation
struct HomeDevice
```

Implements: `col.Cloner<HomeDevice>`.

#### Fields

##### `Id`

Holds the device id.

```foundation
Id String
```

##### `Name`

Holds the device name.

```foundation
Name String
```

##### `Room`

Holds the room id.

```foundation
Room String
```

##### `Kind`

Holds the kind.

```foundation
Kind HomeDeviceKind
```

##### `On`

Tells whether it is on, locked or open.

```foundation
On bool
```

##### `Level`

Holds the level from 0 to 1, or -1 without one.

```foundation
Level f64
```

##### `HasTemperature`

Tells whether a temperature is known.

```foundation
HasTemperature bool
```

##### `Temperature`

Holds the temperature.

```foundation
Temperature f64
```

##### `HasTarget`

Tells whether a target temperature is known.

```foundation
HasTarget bool
```

##### `Target`

Holds the target temperature.

```foundation
Target f64
```

##### `HasHumidity`

Tells whether a humidity is known.

```foundation
HasHumidity bool
```

##### `Humidity`

Holds the humidity in percent.

```foundation
Humidity f64
```

##### `Snapshot`

Holds the path of the latest camera snapshot.

```foundation
Snapshot String
```

##### `Reachable`

Tells whether the hub reaches the device.

```foundation
Reachable bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) HomeDevice
```

##### `LevelPercent`

Returns the level in percent, rounded.

```foundation
fn LevelPercent(self) i64
```

### `HomeHub`

Singularity.Home.Hub.

```foundation
struct HomeHub
```

### `HomeRoom`

Describes a room.

```foundation
struct HomeRoom
```

Implements: `col.Cloner<HomeRoom>`.

#### Fields

##### `Id`

Holds the room id.

```foundation
Id String
```

##### `Name`

Holds the room name.

```foundation
Name String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) HomeRoom
```

### `HomeScene`

Describes a scene.

```foundation
struct HomeScene
```

#### Fields

##### `Id`

Holds the scene id.

```foundation
Id String
```

##### `Name`

Holds the scene name.

```foundation
Name String
```

##### `Icon`

Holds the scene icon.

```foundation
Icon String
```

### `HomeState`

Holds what the home hub reported.

```foundation
struct HomeState
```

#### Fields

##### `Rooms`

Holds the rooms.

```foundation
Rooms own collections.Queue<HomeRoom>
```

##### `Devices`

Holds the devices.

```foundation
Devices own collections.Queue<HomeDevice>
```

##### `Scenes`

Holds the scenes.

```foundation
Scenes own collections.Queue<HomeScene>
```

### `HostnameState`

Holds the computer names and how they can change.

```foundation
struct HostnameState
```

#### Fields

##### `Hostname`

Holds the static host name.

```foundation
Hostname String
```

##### `PrettyName`

Holds the pretty name, possibly empty.

```foundation
PrettyName String
```

##### `Backend`

Names the backend: hostnamed or none.

```foundation
Backend String
```

##### `CanChange`

Tells whether the names can change.

```foundation
CanChange bool
```

### `HttpReply`

The answer of a server to a plain request.

```foundation
struct HttpReply
```

#### Fields

##### `Status`

HTTP status code.

```foundation
Status u32
```

##### `Data`

Body as text, empty when there is none.

```foundation
Data String
```

### `HubAccount`

Describes an account that feeds the hub.

```foundation
struct HubAccount
```

#### Fields

##### `Id`

Holds the account id.

```foundation
Id String
```

##### `Name`

Holds the name shown.

```foundation
Name String
```

##### `Detail`

Holds a second line, such as the address.

```foundation
Detail String
```

##### `IconName`

Holds the icon.

```foundation
IconName String
```

##### `Kind`

Tells what the account feeds.

```foundation
Kind HubAccountKind
```

##### `AppId`

Holds the app behind the account.

```foundation
AppId String
```

#### Methods

##### `Copy`

Returns an independent copy.

```foundation
fn Copy(self) HubAccount
```

##### `ToVariant`

Returns the account as an a{sv} dictionary.

```foundation
fn ToVariant(self) sinty.Variant
```

### `HubAction`

Describes an action offered on an item.

```foundation
struct HubAction
```

#### Fields

##### `Id`

Holds the action id passed back to the app.

```foundation
Id String
```

##### `Label`

Holds the label; empty for the default actions, which the interface
names from the id.

```foundation
Label String
```

##### `IconName`

Holds the icon.

```foundation
IconName String
```

#### Methods

##### `Encode`

Returns the action as id, label and icon separated by tabs.

```foundation
fn Encode(self) String
```

### `HubItem`

Describes one item in the hub.

```foundation
struct HubItem
```

#### Fields

##### `Id`

Holds the item id within its account.

```foundation
Id String
```

##### `Account`

Holds the account id.

```foundation
Account String
```

##### `Kind`

Tells what the item is.

```foundation
Kind HubItemKind
```

##### `Sender`

Holds the sender.

```foundation
Sender String
```

##### `Subject`

Holds the subject.

```foundation
Subject String
```

##### `Preview`

Holds a short preview.

```foundation
Preview String
```

##### `Timestamp`

Holds the time in seconds since 1970.

```foundation
Timestamp i64
```

##### `Unread`

Tells whether it was not read yet.

```foundation
Unread bool
```

##### `Priority`

Tells whether it is important.

```foundation
Priority bool
```

##### `Flagged`

Tells whether it is flagged.

```foundation
Flagged bool
```

##### `Attachment`

Tells whether it carries files.

```foundation
Attachment bool
```

##### `Count`

Counts the grouped items, at least 1.

```foundation
Count i32
```

##### `AppId`

Holds the app that opens it.

```foundation
AppId String
```

##### `Target`

Holds what the app opens.

```foundation
Target String
```

##### `Icon`

Holds an icon.

```foundation
Icon String
```

##### `Body`

Holds the plain body.

```foundation
Body String
```

##### `Markup`

Holds the body as markup.

```foundation
Markup String
```

##### `Files`

Holds attached file addresses.

```foundation
Files texts.List
```

##### `Actions`

Holds encoded actions, see HubAction.

```foundation
Actions texts.List
```

#### Methods

##### `Copy`

Returns an independent copy.

```foundation
fn Copy(self) HubItem
```

##### `Key`

Returns the key that tells items apart across accounts.

```foundation
fn Key(self) String
```

##### `ToVariant`

Returns the item as an a{sv} dictionary.

```foundation
fn ToVariant(self) sinty.Variant
```

### `Ints`

Holds a list of i32 values.

```foundation
struct Ints
```

#### Methods

##### `Append`

Appends a value.

```foundation
fn Append(&self, value i32) void
```

##### `At`

Returns the value at a position, or 0.

```foundation
fn At(self, index i32) i32
```

##### `Len`

Counts the values.

```foundation
fn Len(self) i32
```

### `KbdBrightnessManager`

Follows the keyboard backlight for the whole process and sets its level
through logind.

```foundation
struct KbdBrightnessManager
```

#### Methods

##### `Available`

Tells whether the machine has a keyboard backlight.

```foundation
fn Available(self) bool
```

##### `Brightness`

Returns the brightness in percent.

```foundation
fn Brightness(self) f64
```

##### `ConnectChanged`

Calls handler whenever the level changes.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `ConnectHardwareChanged`

Calls handler when the firmware changes the level by itself.

```foundation
fn ConnectHardwareChanged(self, $handler fn() void) i32
```

##### `DisconnectChanged`

Removes a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `DisconnectHardwareChanged`

Removes a handler added with ConnectHardwareChanged.

```foundation
fn DisconnectHardwareChanged(self, id i32) void
```

##### `Levels`

Counts the steps, off included.

```foundation
fn Levels(self) i32
```

##### `LightKey`

Handles the keyboard light key: when the firmware already moved the
level, reports it; otherwise steps to the next level.

```foundation
fn LightKey(self) void
```

##### `SetLevel`

Sets the level in percent, rounded down to a hardware step.

```foundation
fn SetLevel(self, percent f64) void
```

##### `StepDown`

Lowers the level by one step.

```foundation
fn StepDown(self) void
```

##### `StepUp`

Raises the level by one step.

```foundation
fn StepUp(self) void
```

##### `Toggle`

Turns the light fully on when off, off otherwise.

```foundation
fn Toggle(self) void
```

### `KeyboardLayouts`

Lists the keyboard layouts the user set up and switches between them.

```foundation
struct KeyboardLayouts
```

#### Methods

##### `Configured`

Lists the configured layout ids, the active one first when missing.

```foundation
fn Configured(self) texts.List
```

##### `ConnectChanged`

Calls handler when the layouts or the active one change.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `Current`

Returns the active layout id, such as us or de+nodeadkeys.

```foundation
fn Current(self) String
```

##### `DisconnectChanged`

Disconnects a handler ConnectChanged returned.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Next`

Returns the layout after the active one.

```foundation
fn Next(self) String
```

##### `Select`

Makes a layout id active and first among the input sources.

```foundation
fn Select(self, id String) void
```

### `LeaseTable`

The permission store table and id behind a privacy category.

```foundation
struct LeaseTable
```

#### Fields

##### `Table`

```foundation
Table String
```

##### `Id`

```foundation
Id String
```

### `LinkSharing`

Makes and removes public links to the files of an account: Google Drive, OneDrive, Nextcloud or ownCloud.

```foundation
struct LinkSharing
```

Implements: `col.Cloner<LinkSharing>`.

#### Fields

##### `AccountId`

Identifier of the account.

```foundation
AccountId String
```

##### `AccountName`

Name of the account for the person.

```foundation
AccountName String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) LinkSharing
```

##### `CreateLink`

Makes a link on a worker and gives it back on the thread of the interface.

```foundation
fn CreateLink(self, entry CloudEntry, access LinkAccess, expires Option<gio.DateTime>, $done fn(Result<SharedLink, CloudError>) void) void
```

##### `PathOf`

The path of an entry from the top folder of the person, the way the sharing service names it.

```foundation
fn PathOf(self, entryId String) String
```

##### `RemoveLink`

Removes a link on a worker; a link that is already gone counts as removed.

```foundation
fn RemoveLink(self, link SharedLink, $done fn(Result<void, CloudError>) void) void
```

##### `SupportsEdit`

Tells whether a link can let people change the file.

```foundation
fn SupportsEdit(self) bool
```

##### `SupportsExpiry`

Tells whether a link can stop working at a date.

```foundation
fn SupportsExpiry(self) bool
```

### `LocaleManager`

Follows systemd-localed: the system locale settings, such as
LANG=it_IT.UTF-8, and changes to them.

```foundation
struct LocaleManager
```

#### Methods

##### `ConnectStateChanged`

Calls handler after every change of the locale settings.

```foundation
fn ConnectStateChanged(self, $handler fn() void) i32
```

##### `CurrentLocale`

Returns the locale settings in effect.

```foundation
fn CurrentLocale(self) texts.List
```

##### `DisconnectStateChanged`

Disconnects a handler ConnectStateChanged returned.

```foundation
fn DisconnectStateChanged(self, id i32) void
```

##### `GetAvailableLocales`

Lists the locales the system can generate or has installed.

```foundation
fn GetAvailableLocales(self) texts.List
```

##### `GetFormatsValue`

Returns the LC_TIME value, falling back to LANG.

```foundation
fn GetFormatsValue(self) String
```

##### `GetLangValue`

Returns the LANG value, or an empty text.

```foundation
fn GetLangValue(self) String
```

##### `UpdateLocale`

Sets locale settings, keeping the current ones they do not replace.

```foundation
fn UpdateLocale(self, localeSettings texts.List) void
```

### `LocationRequest`

Holds a running GeoClue request of the position.

Keep it until done ran; dropping it earlier cancels the request.

```foundation
struct LocationRequest
```

### `ManagedPolicy`

Reads the policy an organization sets on a managed device: a JSON
object of text values, followed as the file changes.

```foundation
struct ManagedPolicy
```

#### Methods

##### `Has`

Tells whether a key is set.

```foundation
fn Has(self, key String) bool
```

##### `Int`

Returns a key as a 32-bit number, or the fallback when it is not set
or not a number in range.

```foundation
fn Int(self, key String, fallback i32) i32
```

##### `Managed`

Tells whether any policy is set.

```foundation
fn Managed(self) bool
```

##### `OnChanged`

Calls a handler whenever the policy changes.

```foundation
fn OnChanged(self, $handler fn() void) void
```

##### `Text`

Returns the text of a key, or nothing when it is not set.

```foundation
fn Text(self, key String) Option<String>
```

### `MicrophoneClients`

Tracks the microphone users inside this process, such as dictation,
next to the apps PipeWire reports.

```foundation
struct MicrophoneClients
```

#### Methods

##### `Acquire`

Records a user of the microphone with the label people see.

```foundation
fn Acquire(self, id String, label String) void
```

##### `ConnectChanged`

Adds a handler for changes and returns its id.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `DisconnectChanged`

Removes a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `InUse`

Tells whether something in this process uses the microphone.

```foundation
fn InUse(self) bool
```

##### `Labels`

Returns the labels of the local users, oldest first.

```foundation
fn Labels(self) texts.List
```

##### `LocalClients`

Returns the local users as clients.

```foundation
fn LocalClients(self) col.Vec<system.CameraClient>
```

##### `LocalIds`

Returns the ids of the local users, oldest first.

```foundation
fn LocalIds(self) texts.List
```

##### `Release`

Forgets a user of the microphone.

```foundation
fn Release(self, id String) void
```

### `MinuteClock`

Holds a timer that fires at the start of every minute.

Keep it while the clock is shown; dropping it stops the timer.

```foundation
struct MinuteClock
```

### `MobileNetwork`

MobileNetwork.

```foundation
struct MobileNetwork
```

#### Methods

##### `Apn`

```foundation
fn Apn(self) String
```

##### `Available`

```foundation
fn Available(self) bool
```

##### `CallsReady`

```foundation
fn CallsReady(self) bool
```

##### `DataEnabled`

```foundation
fn DataEnabled(self) bool
```

##### `DataUsed`

```foundation
fn DataUsed(self) u64
```

##### `DisconnectChanged`

Disconnect a changed handler.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `FailedReason`

```foundation
fn FailedReason(self) u32
```

##### `HasModes`

```foundation
fn HasModes(self) bool
```

##### `HasSettings`

```foundation
fn HasSettings(self) bool
```

##### `HasUsage`

```foundation
fn HasUsage(self) bool
```

##### `HasVoice`

```foundation
fn HasVoice(self) bool
```

##### `ListProfiles`

MobileNetwork.list_profiles.

```foundation
fn ListProfiles(self, $done fn(col.Vec<MobileProfile>, String) void) void
```

##### `LteOnly`

```foundation
fn LteOnly(self) bool
```

##### `OnChanged`

MobileNetwork.changed.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `OperatorName`

```foundation
fn OperatorName(self) String
```

##### `Refresh`

MobileNetwork.refresh.

```foundation
fn Refresh(self, $done fn() void) void
```

##### `Registration`

```foundation
fn Registration(self) u32
```

##### `Revision`

```foundation
fn Revision(self) String
```

##### `Roaming`

```foundation
fn Roaming(self) bool
```

##### `RoamingEnabled`

```foundation
fn RoamingEnabled(self) bool
```

##### `Run`

MobileNetwork.run.

```foundation
fn Run(self, command MobileCommand, args Option<sinty.Variant>, $done fn(Option<sinty.Variant>, String) void) void
```

##### `SearchOperators`

MobileNetwork.search_operators.

```foundation
fn SearchOperators(self, $done fn(col.Vec<MobileOperator>, String) void) void
```

##### `SignalQuality`

```foundation
fn SignalQuality(self) u32
```

##### `SimMissing`

```foundation
fn SimMissing(self) bool
```

##### `State`

```foundation
fn State(self) i32
```

##### `Supported`

```foundation
fn Supported(self) bool
```

##### `Technology`

```foundation
fn Technology(self) u32
```

##### `UnlockRequired`

```foundation
fn UnlockRequired(self) u32
```

### `MobileOperator`

```foundation
struct MobileOperator
```

#### Fields

##### `Code`

```foundation
Code String
```

##### `Status`

```foundation
Status u32
```

### `MobileProfile`

```foundation
struct MobileProfile
```

#### Fields

##### `Iccid`

```foundation
Iccid String
```

##### `Name`

```foundation
Name String
```

##### `Nickname`

```foundation
Nickname String
```

##### `Provider`

```foundation
Provider String
```

##### `Enabled`

```foundation
Enabled bool
```

#### Methods

##### `Title`

```foundation
fn Title(self) String
```

### `Mount`

A mounted file system a person can open.

```foundation
struct Mount
```

Implements: `col.Cloner<Mount>`.

#### Fields

##### `Path`

```foundation
Path String
```

##### `Name`

```foundation
Name String
```

##### `Icons`

```foundation
Icons texts.List
```

##### `Device`

```foundation
Device String
```

##### `Volume`

The Id of the volume it belongs to, or "".

```foundation
Volume String
```

##### `CanEject`

```foundation
CanEject bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Mount
```

