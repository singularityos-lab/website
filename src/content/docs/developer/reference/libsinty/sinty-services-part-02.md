---
title: sinty.services part 2 of 5
description: Public Foundation API of sinty.services, part 2 of 5, generated from the .fn sources.
sidebar:
  order: 47.333333333333336
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/services).

Part 2 of 5 of the sinty.services reference (222 declarations).

- [Package overview](/developer/reference/libsinty/sinty-services/)
- [Previous part](/developer/reference/libsinty/sinty-services-part-01/)
- [Next part](/developer/reference/libsinty/sinty-services-part-03/)

## Types

### `MountPassword`

What a person answered when a volume asked for a passphrase.

```foundation
struct MountPassword
```

#### Fields

##### `Password`

```foundation
Password String
```

##### `Save`

```foundation
Save PasswordSave
```

### `NavigationState`

Holds the turn-by-turn state an app shares.

```foundation
struct NavigationState
```

#### Fields

##### `Active`

Tells whether a route is running.

```foundation
Active bool
```

##### `Maneuver`

Names the next maneuver, such as turn-left.

```foundation
Maneuver String
```

##### `ManeuverDistance`

Holds the distance to the maneuver in metres.

```foundation
ManeuverDistance f64
```

##### `Instruction`

Holds the spoken instruction.

```foundation
Instruction String
```

##### `Street`

Holds the current street.

```foundation
Street String
```

##### `Destination`

Holds the destination.

```foundation
Destination String
```

##### `RemainingDistance`

Holds the distance left in metres.

```foundation
RemainingDistance f64
```

##### `Arrival`

Holds the arrival time in seconds since 1970, 0 when unknown.

```foundation
Arrival i64
```

##### `AppId`

Holds the id of the navigating app.

```foundation
AppId String
```

#### Methods

##### `Apply`

Applies changed properties of the service.

```foundation
fn Apply(&self, values sinty.Variant) void
```

##### `ArrivalLabel`

Returns the local arrival time as HH:MM, or an empty text.

```foundation
fn ArrivalLabel(self) String
```

##### `ManeuverIcon`

Returns the symbolic icon of the next maneuver.

```foundation
fn ManeuverIcon(self) String
```

### `NavigationStatus`

NavigationStatus: the route a navigation app reports on dev.sinty.Navigation1.

```foundation
struct NavigationStatus
```

#### Methods

##### `Active`

```foundation
fn Active(self) bool
```

##### `AppId`

```foundation
fn AppId(self) String
```

##### `Arrival`

```foundation
fn Arrival(self) i64
```

##### `ArrivalLabel`

NavigationStatus.arrival_label.

```foundation
fn ArrivalLabel(self) String
```

##### `ConnectChanged`

Signal changed.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `Destination`

```foundation
fn Destination(self) String
```

##### `DisconnectChanged`

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Instruction`

```foundation
fn Instruction(self) String
```

##### `Maneuver`

```foundation
fn Maneuver(self) String
```

##### `ManeuverDistance`

```foundation
fn ManeuverDistance(self) f64
```

##### `ManeuverIcon`

NavigationStatus.maneuver_icon.

```foundation
fn ManeuverIcon(self) String
```

##### `RemainingDistance`

```foundation
fn RemainingDistance(self) f64
```

##### `Street`

```foundation
fn Street(self) String
```

### `NearbyAppDrag`

Holds an app dragged towards a device.

```foundation
struct NearbyAppDrag
```

#### Fields

##### `DeviceId`

Holds the id of the device.

```foundation
DeviceId String
```

##### `AppId`

Holds the id of the app.

```foundation
AppId String
```

##### `State`

Holds the state of the drag.

```foundation
State String
```

##### `Mode`

Holds whether the app moves or is shown.

```foundation
Mode String
```

##### `Output`

Holds the output the drag is on.

```foundation
Output String
```

##### `Side`

Holds the side of the output.

```foundation
Side String
```

##### `Position`

Holds the position along the side.

```foundation
Position f64
```

### `NearbyClient`

Follows the nearby devices service of the session: its devices, its
settings and its events.

```foundation
struct NearbyClient
```

#### Methods

##### `AccountClipboard`

Tells whether the clipboard follows the account.

```foundation
fn AccountClipboard(self) bool
```

##### `AppTargets`

Returns the devices apps can go to.

```foundation
fn AppTargets(self) col.Vec<NearbyDevice>
```

##### `Available`

Tells whether the service runs or can be started.

```foundation
fn Available(self) bool
```

##### `BluetoothAvailable`

Tells whether Bluetooth can be used.

```foundation
fn BluetoothAvailable(self) bool
```

##### `BluetoothSendFiles`

Sends files to a Bluetooth address; done gets the transfer id, or an
empty text and the error.

```foundation
fn BluetoothSendFiles(self, address String, uris texts.List, $done fn(String, String) void) void
```

##### `Call`

Calls a method of the service; reply names the reply type, or is
empty to accept any reply. Done gets the reply, or nothing and the
error.

```foundation
fn Call(self, method String, parameters sinty.Variant, reply String, $done fn(Option<sinty.Variant>, String) void) void
```

##### `ChooseVisibility`

Chooses a visibility mode, then reads the state again.

```foundation
fn ChooseVisibility(self, mode String) void
```

##### `ClipboardMinutes`

Returns how long a shared clipboard stays, in minutes.

```foundation
fn ClipboardMinutes(self) i32
```

##### `ClipboardSynced`

Tells whether the clipboard is synced now.

```foundation
fn ClipboardSynced(self) bool
```

##### `ConnectChanged`

Adds a handler for changes and returns an id for DisconnectChanged.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `DeviceName`

Returns the name others see for this device.

```foundation
fn DeviceName(self) String
```

##### `Devices`

Returns the devices the service knows, in its order.

```foundation
fn Devices(self) col.Vec<NearbyDevice>
```

##### `DisconnectChanged`

Removes a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Discoverable`

Tells whether this device can be found by others.

```foundation
fn Discoverable(self) bool
```

##### `FeaturesForSettings`

Returns the features shown in the settings of a device, or of the
service when no device is given.

```foundation
fn FeaturesForSettings(self, device Option<NearbyDevice>) texts.List
```

##### `Find`

Returns the device with an id, if the service knows it.

```foundation
fn Find(self, id String) Option<NearbyDevice>
```

##### `InUseElsewhere`

Returns the paired device used most recently somewhere else.

```foundation
fn InUseElsewhere(self) Option<NearbyDevice>
```

##### `InputDevices`

Returns the devices that share or can share keyboard and pointer.

```foundation
fn InputDevices(self) col.Vec<NearbyDevice>
```

##### `List`

Calls a method that returns a list of dictionaries; done gets the
dictionaries, none on failure.

```foundation
fn List(self, method String, parameters sinty.Variant, $done fn(col.Vec<sinty.Variant>) void) void
```

##### `MoveApp`

Moves an app to a device; done gets the reply text, or an empty
text and the error.

```foundation
fn MoveApp(self, deviceId String, appId String, $done fn(String, String) void) void
```

##### `MoveApps`

Moves apps to a device one after the other.

```foundation
fn MoveApps(self, deviceId String, appIds texts.List) void
```

##### `OnAppDragged`

Calls a handler with the device id, app id, state, mode, output, side
and position of an app dragged towards a device.

```foundation
fn OnAppDragged(self, $handler fn(NearbyAppDrag) void) void
```

##### `OnChanged`

Calls a handler whenever the devices or the settings change.

```foundation
fn OnChanged(self, $handler fn() void) void
```

##### `OnClipboardReceived`

Calls a handler with text a device put on the shared clipboard and
the id of the device.

```foundation
fn OnClipboardReceived(self, $handler fn(String, String) void) void
```

##### `OnConversationsChanged`

Calls a handler with the id of a device whose conversations changed.

```foundation
fn OnConversationsChanged(self, $handler fn(String) void) void
```

##### `OnDeviceChanged`

Calls a handler with the id of a device that changed.

```foundation
fn OnDeviceChanged(self, $handler fn(String) void) void
```

##### `OnEdgePressing`

Calls a handler while the pointer presses on the edge to a device.

```foundation
fn OnEdgePressing(self, $handler fn(NearbyEdgePress) void) void
```

##### `OnEdgePushed`

Calls a handler with the output, side, position and length of an
edge the pointer pushed through.

```foundation
fn OnEdgePushed(self, $handler fn(String, String, f64, f64) void) void
```

##### `OnMediaChanged`

Calls a handler with the id of a device whose media changed.

```foundation
fn OnMediaChanged(self, $handler fn(String) void) void
```

##### `OnNotificationsChanged`

Calls a handler with the id of a device whose notifications changed.

```foundation
fn OnNotificationsChanged(self, $handler fn(String) void) void
```

##### `OnPairRequested`

Calls a handler with the id, name and code of a device that asks to
pair.

```foundation
fn OnPairRequested(self, $handler fn(String, String, String) void) void
```

##### `OnReceivedFilesChanged`

Calls a handler when the received files change.

```foundation
fn OnReceivedFilesChanged(self, $handler fn() void) void
```

##### `OnTransferFinished`

Calls a handler with the id, outcome and detail of a finished
transfer.

```foundation
fn OnTransferFinished(self, $handler fn(String, bool, String) void) void
```

##### `OnTransferProgress`

Calls a handler with the id, bytes done and bytes in all of a
transfer.

```foundation
fn OnTransferProgress(self, $handler fn(String, i64, i64) void) void
```

##### `OnTransferRequested`

Calls a handler with the batch id, device id, summary and size of
files a device wants to send.

```foundation
fn OnTransferRequested(self, $handler fn(String, String, String, i64) void) void
```

##### `OnTransferStarted`

Calls a handler with the transfer id, device id, name, size and
direction of a transfer that started.

```foundation
fn OnTransferStarted(self, $handler fn(String, String, String, i64, bool) void) void
```

##### `PlaceInput`

Places the edge to a device on an output; done gets an empty text or
the error.

```foundation
fn PlaceInput(self, id String, output String, side String, start i32, end i32, $done fn(String) void) void
```

##### `ReceiveFolder`

Returns the folder received files go to.

```foundation
fn ReceiveFolder(self) String
```

##### `Receivers`

Returns the devices files can be sent to.

```foundation
fn Receivers(self) col.Vec<NearbyDevice>
```

##### `Refresh`

Reads the devices and the settings of the service again.

```foundation
fn Refresh(self) void
```

##### `RefreshThen`

Asks for the devices again and tells when the answer was taken.

```foundation
fn RefreshThen(self, $done fn() void) void
```

##### `RemoveInput`

Removes the edge to a device; done gets an empty text or the error.

```foundation
fn RemoveInput(self, id String, $done fn(String) void) void
```

##### `RunCommandsAllowed`

Tells whether paired devices may run commands here.

```foundation
fn RunCommandsAllowed(self) bool
```

##### `Running`

Tells whether the service runs.

```foundation
fn Running(self) bool
```

##### `Scan`

Looks for devices nearby.

```foundation
fn Scan(self) void
```

##### `SendClipboard`

Puts text on the clipboard of the paired devices.

```foundation
fn SendClipboard(self, value String) void
```

##### `SetActive`

Tells the service whether someone uses this device.

```foundation
fn SetActive(self, active bool) void
```

##### `SetServiceProperty`

Sets a property of the service, then reads the state again; done
gets an empty text or the error.

```foundation
fn SetServiceProperty(self, property String, value sinty.Variant, $done fn(String) void) void
```

##### `ShareFiles`

Shares files with a device; done gets the transfer id, or an empty
text and the error.

```foundation
fn ShareFiles(self, id String, uris texts.List, $done fn(String, String) void) void
```

##### `SignedIn`

Tells whether an account is signed in.

```foundation
fn SignedIn(self) bool
```

##### `Simple`

Calls a method without a reply, logs a failure and reads the state
again soon; done runs when the call is over.

```foundation
fn Simple(self, method String, parameters sinty.Variant, $done fn() void) void
```

##### `Start`

Starts the service when it can be started and reads its state.

```foundation
fn Start(self) void
```

##### `UsableDevices`

Returns the paired devices that can be reached.

```foundation
fn UsableDevices(self) col.Vec<NearbyDevice>
```

##### `Visibility`

Returns the visibility mode.

```foundation
fn Visibility(self) String
```

##### `VisibilityStatus`

Returns the visibility mode in a few words, with the minutes left
while everyone sees this device.

```foundation
fn VisibilityStatus(self) String
```

##### `VisibleUntil`

Returns when everyone stops seeing this device, in seconds since
1970, or 0.

```foundation
fn VisibleUntil(self) i64
```

### `NearbyDevice`

Holds what the nearby service reports about one device.

```foundation
struct NearbyDevice
```

Implements: `col.Cloner<NearbyDevice>`.

#### Fields

##### `Id`

Holds the id the service gives the device.

```foundation
Id String
```

##### `Name`

Holds the name shown for the device.

```foundation
Name String
```

##### `DeviceType`

Holds phone, tablet, laptop or desktop.

```foundation
DeviceType String
```

##### `IconName`

Holds the symbolic icon of the device.

```foundation
IconName String
```

##### `Reachable`

Tells whether the device can be reached now.

```foundation
Reachable bool
```

##### `Paired`

Tells whether the device is paired.

```foundation
Paired bool
```

##### `PairState`

Holds none, incoming or requested.

```foundation
PairState String
```

##### `Verification`

Holds the code both sides show while pairing.

```foundation
Verification String
```

##### `Battery`

Holds the battery level in percent, or -1 when unknown.

```foundation
Battery i32
```

##### `Charging`

Tells whether the device charges.

```foundation
Charging bool
```

##### `InUse`

Tells whether someone uses the device now.

```foundation
InUse bool
```

##### `ActiveAt`

Holds when the device was last used, in seconds since 1970.

```foundation
ActiveAt i64
```

##### `AlwaysAllowFiles`

Tells whether files from the device are taken without asking.

```foundation
AlwaysAllowFiles bool
```

##### `Address`

Holds the network or Bluetooth address of the device.

```foundation
Address String
```

##### `Plugins`

Holds the features the device offers.

```foundation
Plugins texts.List
```

##### `SupportsSms`

Tells whether the device sends and receives text messages.

```foundation
SupportsSms bool
```

##### `SupportsFind`

Tells whether the device can be made to ring.

```foundation
SupportsFind bool
```

##### `SupportsMedia`

Tells whether the device shares media controls.

```foundation
SupportsMedia bool
```

##### `SupportsSintyAi`

Tells whether the device can ask Sinty AI.

```foundation
SupportsSintyAi bool
```

##### `CanShowDesktopOn`

Tells whether this desktop can be shown on the device.

```foundation
CanShowDesktopOn bool
```

##### `CanShowDesktopOf`

Tells whether the desktop of the device can be shown here.

```foundation
CanShowDesktopOf bool
```

##### `ShowingDesktopOf`

Tells whether the desktop of the device is shown here now.

```foundation
ShowingDesktopOf bool
```

##### `HasConversations`

Tells whether the device has message conversations.

```foundation
HasConversations bool
```

##### `CanShareInput`

Tells whether keyboard and pointer can be shared with the device.

```foundation
CanShareInput bool
```

##### `CanMoveApps`

Tells whether apps can be moved to the device.

```foundation
CanMoveApps bool
```

##### `CanShowApps`

Tells whether apps can be shown on the device.

```foundation
CanShowApps bool
```

##### `InputOutput`

Holds the output whose edge leads to the device.

```foundation
InputOutput String
```

##### `InputSide`

Holds the side of that output.

```foundation
InputSide String
```

##### `InputStart`

Holds where the shared edge starts.

```foundation
InputStart i32
```

##### `InputEnd`

Holds where the shared edge ends.

```foundation
InputEnd i32
```

##### `InputState`

Holds the state of the shared input.

```foundation
InputState String
```

##### `NotificationCount`

Holds how many notifications the device shows.

```foundation
NotificationCount i32
```

##### `Relayed`

Tells whether the device is reached over the internet.

```foundation
Relayed bool
```

##### `CanReceive`

Tells whether the device takes files without pairing.

```foundation
CanReceive bool
```

##### `Protocol`

Holds the protocol the device speaks.

```foundation
Protocol String
```

#### Methods

##### `BatteryIcon`

Returns the battery icon of the device.

```foundation
fn BatteryIcon(self) String
```

##### `CanSendTo`

Tells whether files can be sent to the device.

```foundation
fn CanSendTo(self) bool
```

##### `Clone`

Returns a separate copy of the device.

```foundation
fn Clone(self) NearbyDevice
```

##### `FullIconName`

Returns the full color icon of the device.

```foundation
fn FullIconName(self) String
```

##### `HasPlugin`

Tells whether the device offers a feature.

```foundation
fn HasPlugin(self, plugin String) bool
```

##### `IsComputer`

Tells whether the device is a computer rather than a phone or tablet.

```foundation
fn IsComputer(self) bool
```

##### `Pairable`

Tells whether the device can be paired.

```foundation
fn Pairable(self) bool
```

##### `Placed`

Tells whether the device has a shared edge on an output.

```foundation
fn Placed(self) bool
```

##### `ProtocolName`

Returns the name of the protocol the device speaks.

```foundation
fn ProtocolName(self) String
```

##### `StatusText`

Returns the state of the device in a few words.

```foundation
fn StatusText(self) String
```

##### `TakesApps`

Tells whether apps can go to the device.

```foundation
fn TakesApps(self) bool
```

##### `Usable`

Tells whether the device is paired and reachable.

```foundation
fn Usable(self) bool
```

### `NearbyEdgePress`

Holds a press of the pointer on the edge to a device.

```foundation
struct NearbyEdgePress
```

#### Fields

##### `DeviceId`

Holds the id of the device.

```foundation
DeviceId String
```

##### `Name`

Holds the name of the device.

```foundation
Name String
```

##### `Output`

Holds the output the edge is on.

```foundation
Output String
```

##### `Side`

Holds the side of the output.

```foundation
Side String
```

##### `Position`

Holds the position along the side.

```foundation
Position f64
```

##### `Progress`

Holds how far the press went, from 0 to 1.

```foundation
Progress f64
```

### `NearbyVisibilityRow`

The row of the settings that chooses who can see this device.

```foundation
struct NearbyVisibilityRow
```

#### Fields

##### `Row`

```foundation
Row sinty.SelectionRow
```

#### Methods

##### `OnModeChosen`

Calls a handler with the mode the user picked.

```foundation
fn OnModeChosen(self, $handler fn(String) void) void
```

### `NightLightManager`

Keeps night light for the whole process: reads the settings and the
schedule, follows the sun when asked, and pushes the colour temperature
to a backend, easing between on and off.

```foundation
struct NightLightManager
```

#### Methods

##### `ConnectChanged`

Calls handler whenever night light turns on or off or changes
temperature.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `DisconnectChanged`

Removes a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Enabled`

Tells whether night light shows now.

```foundation
fn Enabled(self) bool
```

##### `FromKey`

Names the setting that holds the start of the night.

```foundation
fn FromKey(self) String
```

##### `HasLocation`

Tells whether a position for the sun schedule is known.

```foundation
fn HasLocation(self) bool
```

##### `Latitude`

Returns the latitude of the sun schedule.

```foundation
fn Latitude(self) f64
```

##### `Longitude`

Returns the longitude of the sun schedule.

```foundation
fn Longitude(self) f64
```

##### `Refresh`

Reads the settings and the schedule again and applies them.

```foundation
fn Refresh(self) void
```

##### `SetAdaptive`

Turns the schedule on or off.

```foundation
fn SetAdaptive(self, adaptive bool) void
```

##### `SetBackend`

Hands the temperatures to a backend; it gets the maximum to reset.
Setting one applies the current state to it.

```foundation
fn SetBackend(self, $push fn(i32) void) void
```

##### `SetEase`

Eases transitions along a motion curve instead of linearly.

```foundation
fn SetEase(self, curve sinty.Curve) void
```

##### `SetLocation`

Uses a position for the sun schedule.

```foundation
fn SetLocation(self, latitude f64, longitude f64, source String) void
```

##### `SetScheduleFrom`

Sets the start of the night, as HH:MM.

```foundation
fn SetScheduleFrom(self, clock String) void
```

##### `SetScheduleTo`

Sets the end of the night, as HH:MM.

```foundation
fn SetScheduleTo(self, clock String) void
```

##### `SetTemperature`

Sets the night colour temperature, kept inside the range.

```foundation
fn SetTemperature(self, kelvin i32) void
```

##### `SetTransitionMs`

Sets how long switching on or off eases, in milliseconds.

```foundation
fn SetTransitionMs(self, milliseconds u32) void
```

##### `ShownTemperature`

Returns the temperature the backend shows now.

```foundation
fn ShownTemperature(self) i32
```

##### `SunSource`

Names where the sun schedule takes the position from: location,
timezone or an empty text.

```foundation
fn SunSource(self) String
```

##### `ToKey`

Names the setting that holds the end of the night.

```foundation
fn ToKey(self) String
```

##### `Toggle`

Flips the saved switch, as the quick setting does.

```foundation
fn Toggle(self) void
```

##### `TransitionMs`

Returns how long switching on or off eases, in milliseconds.

```foundation
fn TransitionMs(self) u32
```

### `NightLightPlan`

Holds what night light should show now, as the settings say.

```foundation
struct NightLightPlan
```

#### Fields

##### `Active`

Tells whether night light is on now.

```foundation
Active bool
```

##### `Temperature`

Holds the temperature to show, neutral when off.

```foundation
Temperature i32
```

##### `NightTemperature`

Holds the temperature chosen for the night.

```foundation
NightTemperature i32
```

##### `Adaptive`

Tells whether night light follows a schedule.

```foundation
Adaptive bool
```

##### `RecheckSeconds`

Holds the seconds until the plan must be read again, 0 when it
does not change by itself.

```foundation
RecheckSeconds i32
```

### `NowPlaying`

Describes what a media player plays.

```foundation
struct NowPlaying
```

#### Fields

##### `Player`

Holds the bus name of the player, or an empty text when none plays.

```foundation
Player String
```

##### `AppId`

Holds the desktop entry of the player.

```foundation
AppId String
```

##### `Title`

Holds the title of the track.

```foundation
Title String
```

##### `Artist`

Holds the artists, joined by commas.

```foundation
Artist String
```

##### `Playing`

Tells whether the player is playing.

```foundation
Playing bool
```

##### `LengthMicroseconds`

Holds the length of the track in microseconds, or 0.

```foundation
LengthMicroseconds i64
```

##### `PositionMicroseconds`

Holds the position read from the player in microseconds.

```foundation
PositionMicroseconds i64
```

##### `SampledMicroseconds`

Holds the monotonic time the position was read at.

```foundation
SampledMicroseconds i64
```

##### `ArtUrl`

Holds the address of the cover art, or an empty text.

```foundation
ArtUrl String
```

#### Methods

##### `Active`

Tells whether a player is followed.

```foundation
fn Active(self) bool
```

##### `Differs`

Tells whether another reading shows a different track or state.

```foundation
fn Differs(self, other NowPlaying) bool
```

##### `Position`

Returns the position now, moving on while the track plays.

```foundation
fn Position(self) i64
```

### `NowPlayingCache`

```foundation
struct NowPlayingCache
```

#### Methods

##### `Active`

Tells whether a player is followed.

```foundation
fn Active(self) bool
```

##### `AppId`

Returns the desktop entry of the player.

```foundation
fn AppId(self) String
```

##### `Artist`

Returns the artists of the track, joined by commas.

```foundation
fn Artist(self) String
```

##### `ConnectChanged`

Calls handler whenever what plays changes.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `CoverPath`

Returns the cached cover file, or "" without a cover.

```foundation
fn CoverPath(self) String
```

##### `CoverSerial`

Counts the covers loaded so far, so views can tell a new cover from
the same path.

```foundation
fn CoverSerial(self) u32
```

##### `DisconnectChanged`

Removes a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `LengthUs`

Returns the length of the track in microseconds, or 0.

```foundation
fn LengthUs(self) i64
```

##### `Next`

Skips to the next track.

```foundation
fn Next(self) void
```

##### `PlayPause`

Toggles playback.

```foundation
fn PlayPause(self) void
```

##### `Playing`

Tells whether the player is playing.

```foundation
fn Playing(self) bool
```

##### `PositionUs`

Returns where the track is now in microseconds.

```foundation
fn PositionUs(self) i64
```

##### `Previous`

Goes back to the previous track.

```foundation
fn Previous(self) void
```

##### `Title`

Returns the title of the track.

```foundation
fn Title(self) String
```

### `OrganizationState`

Describes the organization that manages this device.

```foundation
struct OrganizationState
```

#### Fields

##### `Available`

Tells whether the agent is installed.

```foundation
Available bool
```

##### `Enrolled`

Tells whether the device is enrolled.

```foundation
Enrolled bool
```

##### `Server`

Holds the address of the management server.

```foundation
Server String
```

##### `Device`

Holds the device name the server knows.

```foundation
Device String
```

##### `Group`

Holds the group the device belongs to.

```foundation
Group String
```

### `PermissionEntry`

Holds the values one app has for a permission entry.

```foundation
struct PermissionEntry
```

#### Fields

##### `AppId`

Holds the app id.

```foundation
AppId String
```

##### `Values`

Holds the values, such as yes or no.

```foundation
Values texts.List
```

#### Methods

##### `Allowed`

Tells whether the entry grants the permission.

```foundation
fn Allowed(self) bool
```

##### `First`

Returns the first value, or an empty text.

```foundation
fn First(self) String
```

### `PolicyValues`

Holds the text values of a policy, key by key.

```foundation
struct PolicyValues
```

#### Fields

##### `Keys`

Holds the keys, in file order.

```foundation
Keys texts.List
```

##### `Values`

Holds the value of each key.

```foundation
Values texts.List
```

### `PowerActions`

Suspends the machine and locks the screen, through the suspend backend
power.conf chooses.

```foundation
struct PowerActions
```

#### Methods

##### `CanSuspend`

Tells whether the machine can suspend.

```foundation
fn CanSuspend(self) bool
```

##### `ConnectAboutToSuspend`

Calls handler just before the machine suspends.

```foundation
fn ConnectAboutToSuspend(self, $handler fn() void) i32
```

##### `ConnectCanSuspendChanged`

Calls handler when CanSuspend changes.

```foundation
fn ConnectCanSuspendChanged(self, $handler fn() void) i32
```

##### `DisconnectAboutToSuspend`

Disconnects a handler ConnectAboutToSuspend returned.

```foundation
fn DisconnectAboutToSuspend(self, id i32) void
```

##### `DisconnectCanSuspendChanged`

Disconnects a handler ConnectCanSuspendChanged returned.

```foundation
fn DisconnectCanSuspendChanged(self, id i32) void
```

##### `LockScreen`

Locks the screen.

```foundation
fn LockScreen(self) void
```

##### `Resolve`

Finds the suspend backend, then calls done.

```foundation
fn Resolve(self, $done fn() void) void
```

##### `Suspend`

Locks the screen when power.conf asks, then suspends; done gets an
empty text or the error.

```foundation
fn Suspend(self, $done fn(String) void) void
```

##### `SuspendBackendName`

Names the suspend backend in use, or an empty text when none is.

```foundation
fn SuspendBackendName(self) String
```

### `PowerManager`

Follows the UPower display device: the charge, the charging state and the
icon the shell shows for the batteries.

```foundation
struct PowerManager
```

#### Methods

##### `ConnectStateChanged`

Calls handler after every change of the state.

```foundation
fn ConnectStateChanged(self, $handler fn() void) i32
```

##### `DisconnectStateChanged`

Disconnects a handler ConnectStateChanged returned.

```foundation
fn DisconnectStateChanged(self, id i32) void
```

##### `IconName`

Returns the symbolic icon of the batteries.

```foundation
fn IconName(self) String
```

##### `IsCharging`

Tells whether the batteries charge.

```foundation
fn IsCharging(self) bool
```

##### `IsPresent`

Tells whether a battery or UPS is present.

```foundation
fn IsPresent(self) bool
```

##### `Percentage`

Returns the charge in percent.

```foundation
fn Percentage(self) f64
```

##### `TimeToEmpty`

Returns the seconds left on battery, 0 when unknown.

```foundation
fn TimeToEmpty(self) i64
```

##### `TimeToFull`

Returns the seconds to a full charge, 0 when unknown.

```foundation
fn TimeToFull(self) i64
```

### `PowerProfileState`

Holds the power profile and the daemon that serves it.

```foundation
struct PowerProfileState
```

#### Fields

##### `Available`

Tells whether a power profiles daemon answered.

```foundation
Available bool
```

##### `ActiveProfile`

Holds the active profile: power-saver, balanced or performance.

```foundation
ActiveProfile String
```

##### `ServiceName`

Holds the bus name of the daemon that answered, or an empty text.

```foundation
ServiceName String
```

### `PowerProfilesManager`

Follows the active power profile of whichever power profiles daemon
runs, and sets it.

```foundation
struct PowerProfilesManager
```

#### Methods

##### `ActiveProfile`

Returns the active profile: power-saver, balanced or performance.

```foundation
fn ActiveProfile(self) String
```

##### `Available`

Tells whether a power profiles daemon answers.

```foundation
fn Available(self) bool
```

##### `ConnectProfileChanged`

Calls handler whenever the active profile changes; returns an id for DisconnectProfileChanged.

```foundation
fn ConnectProfileChanged(self, $handler fn() void) i32
```

##### `DisconnectProfileChanged`

Removes a handler added with ConnectProfileChanged.

```foundation
fn DisconnectProfileChanged(self, id i32) void
```

##### `OnProfileChanged`

Calls a handler whenever the profile or the availability changes.

```foundation
fn OnProfileChanged(self, $handler fn() void) void
```

##### `ServiceName`

Returns the bus name of the daemon in use, or an empty text.

```foundation
fn ServiceName(self) String
```

##### `SetProfile`

Sets the active profile; on failure the real profile is read back.

```foundation
fn SetProfile(self, profile String) void
```

### `PowerState`

Holds the battery state the panel shows.

```foundation
struct PowerState
```

#### Fields

##### `Percentage`

Holds the charge in percent.

```foundation
Percentage f64
```

##### `IsCharging`

Tells whether the batteries charge.

```foundation
IsCharging bool
```

##### `IsPresent`

Tells whether a battery or UPS is present.

```foundation
IsPresent bool
```

##### `IconName`

Holds the symbolic icon.

```foundation
IconName String
```

##### `TimeToEmpty`

Holds the seconds left on battery, 0 when unknown.

```foundation
TimeToEmpty i64
```

##### `TimeToFull`

Holds the seconds to a full charge, 0 when unknown.

```foundation
TimeToFull i64
```

### `PrivacyLease`

A permission granted for a limited time.

```foundation
struct PrivacyLease
```

Implements: `col.Cloner<PrivacyLease>`.

#### Fields

##### `AppId`

```foundation
AppId String
```

##### `Category`

```foundation
Category String
```

##### `Kind`

```foundation
Kind LeaseKind
```

##### `Granted`

```foundation
Granted i64
```

##### `Until`

```foundation
Until i64
```

##### `Used`

```foundation
Used bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) PrivacyLease
```

##### `Detail`

Describes how long the permission lasts.

```foundation
fn Detail(self) String
```

### `Remote`

Addresses one interface of one object on a bus.

```foundation
struct Remote
```

#### Fields

##### `Name`

Holds the bus name of the service.

```foundation
Name String
```

##### `Path`

Holds the object path.

```foundation
Path String
```

##### `Interface`

Holds the interface name.

```foundation
Interface String
```

### `RemoteEntry`

One entry of a folder on the network.

```foundation
struct RemoteEntry
```

Implements: `col.Cloner<RemoteEntry>`.

#### Fields

##### `Location`

The address of the entry.

```foundation
Location String
```

##### `Name`

```foundation
Name String
```

##### `IsFolder`

```foundation
IsFolder bool
```

##### `Hidden`

```foundation
Hidden bool
```

##### `Size`

```foundation
Size i64
```

##### `Modified`

```foundation
Modified i64
```

##### `ContentType`

```foundation
ContentType String
```

##### `IconName`

```foundation
IconName String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) RemoteEntry
```

### `RemovableMedium`

A removable drive that holds a volume the user may open or eject.

```foundation
struct RemovableMedium
```

Implements: `col.Cloner<RemovableMedium>`.

#### Fields

##### `Drive`

Holds the UDisks2 path of the drive.

```foundation
Drive String
```

##### `Title`

Holds the volume label, or the vendor and model; "" when unknown.

```foundation
Title String
```

##### `IconName`

Holds the full color icon name.

```foundation
IconName String
```

##### `SymbolicIcon`

Holds the symbolic icon name.

```foundation
SymbolicIcon String
```

##### `MountPoint`

Holds where the first volume is mounted, or "".

```foundation
MountPoint String
```

##### `Size`

Holds the size in bytes.

```foundation
Size u64
```

##### `Free`

Holds the free bytes, when HasUsage.

```foundation
Free u64
```

##### `HasUsage`

Tells whether Size and Free come from the mounted filesystem.

```foundation
HasUsage bool
```

##### `Busy`

Tells whether it is being ejected.

```foundation
Busy bool
```

##### `Problem`

Holds why the last eject failed.

```foundation
Problem EjectProblem
```

#### Methods

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) RemovableMedium
```

##### `Mounted`

Tells whether a volume of it is mounted.

```foundation
fn Mounted(self) bool
```

##### `UsedFraction`

Returns the used share of the filesystem, from 0 to 1.

```foundation
fn UsedFraction(self) f64
```

### `RemovableMonitor`

Follows the removable media of the system through UDisks2.

```foundation
struct RemovableMonitor
```

#### Methods

##### `AnyMounted`

Tells whether a volume of any medium is mounted.

```foundation
fn AnyMounted(self) bool
```

##### `Disconnect`

Stops a handler added with OnChanged.

```foundation
fn Disconnect(self, id i32) void
```

##### `Eject`

Ejects a medium, unless it is being ejected already.

```foundation
fn Eject(self, drive String) void
```

##### `Media`

Lists the media, with the usage of mounted ones.

```foundation
fn Media(self) col.Vec<RemovableMedium>
```

##### `OnChanged`

Runs handler after the media change, and returns an id for
Disconnect.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

### `ResourceMonitor`

Watches memory and processor use and raises an alert when either stays
high.

```foundation
struct ResourceMonitor
```

#### Methods

##### `ConnectAlert`

Calls a handler with the summary, body and icon of each alert.

```foundation
fn ConnectAlert(self, $handler fn(String, String, String) void) i32
```

##### `DisconnectAlert`

Removes a handler added with ConnectAlert.

```foundation
fn DisconnectAlert(self, id i32) void
```

##### `Start`

Starts checking every few seconds.

```foundation
fn Start(self) void
```

##### `Stop`

Stops checking.

```foundation
fn Stop(self) void
```

### `ScreenTarget`

A screen that can show this one: a device nearby, or a television or projector of the network.

```foundation
struct ScreenTarget
```

Implements: `col.Cloner<ScreenTarget>`.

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

##### `OnNetwork`

```foundation
OnNetwork bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) ScreenTarget
```

##### `Description`

Says what happens when the screen is chosen.

```foundation
fn Description(self) String
```

### `ScreenTargets`

The screens this desktop can be shown on.

```foundation
struct ScreenTargets
```

#### Methods

##### `IsShowing`

Tells whether a screen shows this one now.

```foundation
fn IsShowing(self, target ScreenTarget) bool
```

##### `OnChanged`

Calls a handler when the screens or their state change.

```foundation
fn OnChanged(self, $handler fn() void) void
```

##### `OnFailed`

Calls a handler with the reason when a screen could not be used.

```foundation
fn OnFailed(self, $handler fn(String) void) void
```

##### `Search`

Looks for the screens of the network.

```foundation
fn Search(self) void
```

##### `SearchIfStale`

Looks for the screens again when the last search is more than a minute old.

```foundation
fn SearchIfStale(self) void
```

##### `Searching`

Tells whether the network is being searched now.

```foundation
fn Searching(self) bool
```

##### `Show`

Shows this desktop on a screen.

```foundation
fn Show(self, target ScreenTarget) void
```

##### `Showing`

Returns the screen of the network that shows this one, or an empty text.

```foundation
fn Showing(self) String
```

##### `Start`

Follows the service that finds the screens.

```foundation
fn Start(self) void
```

##### `Stop`

Stops showing this desktop on a screen of the network.

```foundation
fn Stop(self) void
```

##### `Targets`

Lists the devices that can show this desktop, then the screens of the network.

```foundation
fn Targets(self) col.Vec<ScreenTarget>
```

### `SecurityAttr`

Describes one host security attribute fwupd checks, such as Secure
Boot or the IOMMU.

```foundation
struct SecurityAttr
```

Implements: `col.Cloner<SecurityAttr>`.

#### Fields

##### `AppstreamId`

Holds the AppStream id, such as org.fwupd.hsi.Iommu.

```foundation
AppstreamId String
```

##### `Name`

Holds the name fwupd gives.

```foundation
Name String
```

##### `Summary`

Holds the summary fwupd gives.

```foundation
Summary String
```

##### `Description`

Holds the description fwupd gives, as markup.

```foundation
Description String
```

##### `Level`

Holds the HSI level it belongs to.

```foundation
Level u32
```

##### `Result`

Holds the fwupd result code.

```foundation
Result u32
```

##### `Flags`

Holds the fwupd attribute flags.

```foundation
Flags u64
```

#### Methods

##### `Advice`

Returns who can fix a failing attribute, or an empty text.

```foundation
fn Advice(self) String
```

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) SecurityAttr
```

##### `Explanation`

Returns why the attribute matters.

```foundation
fn Explanation(self) String
```

##### `Failing`

Tells whether the check failed and matters.

```foundation
fn Failing(self) bool
```

##### `Obsoleted`

Tells whether a better attribute replaces this one.

```foundation
fn Obsoleted(self) bool
```

##### `ResultText`

Returns what is wrong, in a few words.

```foundation
fn ResultText(self) String
```

##### `Success`

Tells whether the check passed.

```foundation
fn Success(self) bool
```

##### `Title`

Returns the title to show.

```foundation
fn Title(self) String
```

### `SessionManager`

Locks, ends and powers off the session of the user.

```foundation
struct SessionManager
```

#### Methods

##### `ConnectLockedChanged`

Calls handler whenever the lock screen starts or ends.

```foundation
fn ConnectLockedChanged(self, $handler fn() void) i32
```

##### `ConnectSessionEnding`

Calls handler right before the session ends, so listeners can save
what they need; handlers run synchronously.

```foundation
fn ConnectSessionEnding(self, $handler fn() void) i32
```

##### `DisconnectLockedChanged`

Removes a handler added with ConnectLockedChanged.

```foundation
fn DisconnectLockedChanged(self, id i32) void
```

##### `DisconnectSessionEnding`

Removes a handler added with ConnectSessionEnding.

```foundation
fn DisconnectSessionEnding(self, id i32) void
```

##### `LockScreen`

Locks the screen with the Singularity lock screen, else the login
manager, the screen saver or a known external locker.

```foundation
fn LockScreen(self) void
```

##### `Lockdown`

Drops the quick unlock and locks the screen, so only the password
opens it again.

```foundation
fn Lockdown(self) void
```

##### `Locked`

Tells whether the Singularity lock screen this process started runs.

```foundation
fn Locked(self) bool
```

##### `LockscreenPid`

Returns the process id of the running lock screen, or 0.

```foundation
fn LockscreenPid(self) i32
```

##### `Logout`

Ends the session through the login manager.

```foundation
fn Logout(self) void
```

##### `Reboot`

Restarts the machine, as Shutdown does.

```foundation
fn Reboot(self) void
```

##### `Shutdown`

Powers the machine off: through the session broker on Sinty OS,
else the login manager.

```foundation
fn Shutdown(self) void
```

##### `Suspend`

Suspends the machine through the login manager.

```foundation
fn Suspend(self) void
```

### `ShareContent`

What the share sheet hands to a target: files, links or a text.

```foundation
struct ShareContent
```

Implements: `col.Cloner<ShareContent>`.

#### Fields

##### `Files`

Holds the files as URIs.

```foundation
Files texts.List
```

##### `Uris`

```foundation
Uris texts.List
```

##### `Text`

```foundation
Text String
```

##### `Title`

```foundation
Title String
```

##### `Location`

A file of an online account, or nothing.

```foundation
Location Option<CloudLocation>
```

#### Methods

##### `AllMatch`

Tells whether every file is of one of the types; an empty list takes all.

```foundation
fn AllMatch(self, mimeTypes texts.List) bool
```

##### `Clone`

```foundation
fn Clone(self) ShareContent
```

##### `ContentTypes`

The content type of every file.

```foundation
fn ContentTypes(self) texts.List
```

##### `Count`

Counts the files, or the links, or the text.

```foundation
fn Count(self) i32
```

##### `HasFiles`

```foundation
fn HasFiles(self) bool
```

##### `HasText`

```foundation
fn HasText(self) bool
```

##### `HasUris`

```foundation
fn HasUris(self) bool
```

##### `Icon`

```foundation
fn Icon(self) gio.Icon
```

##### `LinkOrText`

The links one per line, or the text.

```foundation
fn LinkOrText(self) String
```

##### `SummarySubtitle`

```foundation
fn SummarySubtitle(self) String
```

##### `SummaryTitle`

```foundation
fn SummaryTitle(self) String
```

### `ShareSheet`

The dialog that shares files, links or a text with other apps, devices and accounts.

```foundation
struct ShareSheet
```

#### Methods

##### `BeginWork`

Shows a spinner with a label until EndWork, and gives the work the user may cancel.

```foundation
fn BeginWork(self, label String, detail String) ShareWork
```

##### `CanToast`

Tells whether the parent window can show a toast.

```foundation
fn CanToast(self) bool
```

##### `CancelWork`

Cancels the work in progress.

```foundation
fn CancelWork(self) void
```

##### `Content`

What the sheet shares.

```foundation
fn Content(self) ShareContent
```

##### `EndWork`

```foundation
fn EndWork(self) void
```

##### `Finish`

Closes the sheet once its target did its work.

```foundation
fn Finish(self) void
```

##### `HoldClipboard`

Keeps the application alive for two minutes, so what it copied can still be pasted.

```foundation
fn HoldClipboard(self) void
```

##### `ParentWindow`

The window the sheet was opened from.

```foundation
fn ParentWindow(self) Option<sit.Window>
```

##### `RunTarget`

Runs a target by its id, when it takes the content, once the online accounts are known.

```foundation
fn RunTarget(self, id String) void
```

##### `ShowError`

```foundation
fn ShowError(self, title String, message String) void
```

##### `ShowHome`

Goes back to the targets.

```foundation
fn ShowHome(self) void
```

##### `ShowPage`

Shows a page of a target, with a button that goes back.

```foundation
fn ShowPage(self, title String, page sit.Widget) void
```

##### `ShowQr`

Shows a text as a QR code to scan, save or copy.

```foundation
fn ShowQr(self, value String) void
```

##### `ShowStatus`

```foundation
fn ShowStatus(self, iconName String, title String, message String) void
```

##### `ShowToast`

```foundation
fn ShowToast(self, title String) void
```

##### `UpdateFraction`

Shows how much of the work is done; an unknown total shows a spinner.

```foundation
fn UpdateFraction(self, done i64, total i64) void
```

##### `UpdateWork`

```foundation
fn UpdateWork(self, label String, detail String) void
```

##### `Window`

The window of the sheet itself.

```foundation
fn Window(self) Option<sit.Window>
```

##### `Working`

```foundation
fn Working(self) bool
```

### `ShareWork`

One piece of work of a share sheet, which the user may cancel.

```foundation
struct ShareWork
```

#### Methods

##### `Cancelled`

Tells whether the user cancelled the work or the sheet is gone.

```foundation
fn Cancelled(self) bool
```

##### `OnCancel`

Runs a handler when the user cancels the work.

```foundation
fn OnCancel(self, $handler fn() void) void
```

### `SharedFile`

A file that has a public link.

```foundation
struct SharedFile
```

Implements: `col.Cloner<SharedFile>`.

#### Fields

##### `Link`

```foundation
Link SharedLink
```

##### `Uploaded`

The copy uploaded to make the link, or nothing when the file was already online.

```foundation
Uploaded Option<CloudEntry>
```

##### `Source`

Local path of the file, or an empty text.

```foundation
Source String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) SharedFile
```

### `SharedFolder`

A folder shared live: the person who shares it hosts it, the others read it through a drive.

```foundation
struct SharedFolder
```

Implements: `col.Cloner<SharedFolder>`.

#### Methods

##### `Account`

The account that stands for the folder in lists of drives.

```foundation
fn Account(self) Option<sinty.Account>
```

##### `Clone`

```foundation
fn Clone(self) SharedFolder
```

##### `DisconnectChanged`

Removes a handler added with OnChanged.

```foundation
fn DisconnectChanged(self, handler i32) void
```

##### `Drive`

The files of the folder. Take it on the thread of the interface.

```foundation
fn Drive(self) Option<CloudDrive>
```

##### `Folder`

The path of a folder shared from here.

```foundation
fn Folder(self) String
```

##### `Hosting`

Tells whether it is shared from here.

```foundation
fn Hosting(self) bool
```

##### `Invite`

Asks who to share it with; the callback gets the person who was invited.

```foundation
fn Invite(self, anchor sit.Widget, $invited fn(CollabPerson) void) void
```

##### `OnChanged`

Adds a handler called when a file of the folder changes.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Owner`

The person who shares it, or "" when it is shared from here.

```foundation
fn Owner(self) String
```

##### `ReadOnly`

Tells whether the others may only look.

```foundation
fn ReadOnly(self) bool
```

##### `Stop`

Ends the session and forgets the folder.

```foundation
fn Stop(self) void
```

##### `Title`

The name of the folder.

```foundation
fn Title(self) String
```

### `SharedLink`

A public link to a file of an online account.

```foundation
struct SharedLink
```

Implements: `col.Cloner<SharedLink>`.

#### Fields

##### `AccountId`

```foundation
AccountId String
```

##### `EntryId`

```foundation
EntryId String
```

##### `ShareId`

Identifier of the permission or share on the server.

```foundation
ShareId String
```

##### `Url`

```foundation
Url String
```

##### `Access`

```foundation
Access LinkAccess
```

##### `ExpiresAt`

When the link stops working, in seconds since 1970, or 0 when it never does.

```foundation
ExpiresAt i64
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) SharedLink
```

##### `Expires`

When the link stops working, or nothing.

```foundation
fn Expires(self) Option<gio.DateTime>
```

### `SinkInput`

Describes a stream an app plays.

```foundation
struct SinkInput
```

Implements: `col.Cloner<SinkInput>`.

#### Fields

##### `Index`

Holds the PulseAudio index.

```foundation
Index u32
```

##### `Name`

Holds the stream name.

```foundation
Name String
```

##### `AppName`

Holds the name of the app.

```foundation
AppName String
```

##### `IconName`

Names the icon of the app.

```foundation
IconName String
```

##### `Volume`

Holds the volume in percent.

```foundation
Volume f64
```

##### `IsMuted`

Tells whether the stream is muted.

```foundation
IsMuted bool
```

##### `Pid`

Holds the process id of the app, or 0.

```foundation
Pid i32
```

##### `Binary`

Holds the program of the app, or an empty text.

```foundation
Binary String
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) SinkInput
```

### `StreamingCatalog`

Holds featured titles and what was watched last.

```foundation
struct StreamingCatalog
```

#### Methods

##### `DisconnectFeaturedChanged`

Stops a handler of the featured titles.

```foundation
fn DisconnectFeaturedChanged(self, id i32) void
```

##### `DisconnectHistoryChanged`

Stops a handler of the history.

```foundation
fn DisconnectHistoryChanged(self, id i32) void
```

##### `Featured`

Returns the featured titles.

```foundation
fn Featured(self) col.Vec<StreamingTitle>
```

##### `History`

Returns the titles watched last, the newest first.

```foundation
fn History(self) col.Vec<StreamingTitle>
```

##### `Image`

Fetches an image, scaled to fit a size in pixels; done gets nothing when it cannot be shown.

```foundation
fn Image(self, url String, width i32, height i32, $done fn(Option<sit.Texture>) void) void
```

##### `OnFeaturedChanged`

Calls a handler when the featured titles or the state change.

```foundation
fn OnFeaturedChanged(self, $handler fn() void) i32
```

##### `OnHistoryChanged`

Calls a handler when the history changes.

```foundation
fn OnHistoryChanged(self, $handler fn() void) i32
```

##### `Record`

Notes that a title was opened on a platform.

```foundation
fn Record(self, title StreamingTitle, platformId String) void
```

##### `Refresh`

Asks for the featured titles again when the last answer is six hours old.

```foundation
fn Refresh(self) void
```

##### `State`

Returns how far the catalog is.

```foundation
fn State(self) StreamingState
```

### `StreamingOffer`

One supported way to watch a title.

```foundation
struct StreamingOffer
```

Implements: `col.Cloner<StreamingOffer>`.

#### Fields

##### `Platform`

Catalog identifier of the provider.

```foundation
Platform String
```

##### `Url`

Unverified link returned by the backend.

```foundation
Url String
```

##### `Logo`

Provider artwork.

```foundation
Logo String
```

#### Methods

##### `Clone`

Copies the offer.

```foundation
fn Clone(self) StreamingOffer
```

##### `Link`

Returns a validated link or the landing page.

```foundation
fn Link(self) String
```

### `StreamingPlatform`

Identifies a streaming service and its installed web app.

```foundation
struct StreamingPlatform
```

#### Fields

##### `Id`

Stable identifier used in the viewing history.

```foundation
Id String
```

##### `Name`

Service display name.

```foundation
Name String
```

##### `Home`

Landing page for titles without a supported deep link.

```foundation
Home String
```

#### Methods

##### `AppId`

Returns the desktop app identifier registered by the browser.

```foundation
fn AppId(self) String
```

##### `Installed`

Reports whether the user installed this service as an app.

```foundation
fn Installed(self) bool
```

##### `Serves`

Checks the scheme and exact DNS suffix before following a provider link.

```foundation
fn Serves(self, url String) bool
```

### `StreamingRegion`

Locale sent to the streaming catalog.

```foundation
struct StreamingRegion
```

#### Fields

##### `Country`

ISO country code.

```foundation
Country String
```

##### `Language`

ISO language code.

```foundation
Language String
```

### `StreamingTitle`

Movie or series from the featured catalog or watch history.

```foundation
struct StreamingTitle
```

Implements: `col.Cloner<StreamingTitle>`.

#### Fields

##### `Id`

Backend-qualified title identifier.

```foundation
Id String
```

##### `Series`

True for a series.

```foundation
Series bool
```

##### `Name`

Localized title and synopsis.

```foundation
Name String
```

##### `Overview`

Plain-text synopsis.

```foundation
Overview String
```

##### `Backdrop`

Hero image URL.

```foundation
Backdrop String
```

##### `Poster`

Portrait poster URL.

```foundation
Poster String
```

##### `Year`

Original release year.

```foundation
Year i64
```

##### `Offers`

Streaming offers, excluding rentals and purchases.

```foundation
Offers col.Vec<StreamingOffer>
```

##### `LastPlatform`

Most recently used platform, empty outside history.

```foundation
LastPlatform String
```

##### `Opened`

Last time opened in Unix seconds.

```foundation
Opened i64
```

#### Methods

##### `Clone`

Copies the title and its offers.

```foundation
fn Clone(self) StreamingTitle
```

##### `Offer`

Returns the offer for a service, or an installed service by preference.

```foundation
fn Offer(self, id String) Option<StreamingOffer>
```

### `StreamsFound`

Tells whether streams of a process were found and whether all of them
are muted.

```foundation
struct StreamsFound
```

#### Fields

##### `Found`

Tells whether any stream matched.

```foundation
Found bool
```

##### `Muted`

Tells whether every matching stream is muted.

```foundation
Muted bool
```

### `SunPlace`

Holds where the sun schedule takes the position from.

```foundation
struct SunPlace
```

#### Fields

##### `Known`

Tells whether a position is known.

```foundation
Known bool
```

##### `Latitude`

Holds the latitude.

```foundation
Latitude f64
```

##### `Longitude`

Holds the longitude.

```foundation
Longitude f64
```

##### `Source`

Names the source: location, timezone or an empty text.

```foundation
Source String
```

### `TimedateState`

Holds the clock settings of timedated.

```foundation
struct TimedateState
```

#### Fields

##### `Timezone`

Holds the time zone id, such as Europe/Rome.

```foundation
Timezone String
```

##### `NtpActive`

Tells whether the clock follows network time.

```foundation
NtpActive bool
```

##### `LocalRtc`

Tells whether the hardware clock keeps local time.

```foundation
LocalRtc bool
```

### `UDisksClient`

A live view of UDisks2 that follows every change of its objects.

```foundation
struct UDisksClient
```

#### Methods

##### `All`

```foundation
fn All(self) col.Vec<UDisksObject>
```

##### `Available`

Tells whether the service answered.

```foundation
fn Available(self) bool
```

##### `BlockForDrive`

The block device of a whole drive.

```foundation
fn BlockForDrive(self, drive UDisksObject) Option<UDisksObject>
```

##### `CanFormat`

Asks whether a kind of filesystem can be made. Done gets the answer, the program that is missing and the problem.

```foundation
fn CanFormat(self, kind String, $done fn(bool, String, String) void) void
```

##### `Cleartext`

The unlocked side of an encrypted device.

```foundation
fn Cleartext(self, encrypted UDisksObject) Option<UDisksObject>
```

##### `Clone`

```foundation
fn Clone(self) UDisksClient
```

##### `Disconnect`

```foundation
fn Disconnect(self, handler i32) void
```

##### `DriveBehind`

The drive of a block device, also when it is the unlocked side of an encrypted one.

```foundation
fn DriveBehind(self, block UDisksObject) Option<UDisksObject>
```

##### `DriveForBlock`

```foundation
fn DriveForBlock(self, block UDisksObject) Option<UDisksObject>
```

##### `Drives`

The drives in their sort order.

```foundation
fn Drives(self) col.Vec<UDisksObject>
```

##### `JobsFor`

The jobs that work on an object.

```foundation
fn JobsFor(self, target UDisksObject) col.Vec<UDisksObject>
```

##### `Layout`

The partitions and the free space of a disk; the logical partitions follow the extended one that holds them.

```foundation
fn Layout(self, disk UDisksObject) col.Vec<UDisksSegment>
```

##### `Lookup`

```foundation
fn Lookup(self, path String) Option<UDisksObject>
```

##### `LoopDevices`

The attached disk images.

```foundation
fn LoopDevices(self) col.Vec<UDisksObject>
```

##### `LoopSetup`

Attaches a disk image as a drive. Done gets the path of the new object, or "" and the problem.

```foundation
fn LoopSetup(self, file String, readOnly bool, $done fn(String, String) void) void
```

##### `OnChanged`

Runs handler after the objects changed; the id is for Disconnect.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Partitions`

The partitions of a table, in the order they have on the disk.

```foundation
fn Partitions(self, table UDisksObject) col.Vec<UDisksObject>
```

### `UDisksObject`

One object of UDisks2, such as a drive or a block device; its properties come from the last reading.

```foundation
struct UDisksObject
```

Implements: `col.Cloner<UDisksObject>`.

#### Fields

##### `Path`

```foundation
Path String
```

#### Methods

##### `Call`

Calls a method; limit is in milliseconds, or -1 for the usual one. Done gets the reply, or the problem.

```foundation
fn Call(self, iface String, method String, parameters sinty.Variant, limit i32, $done fn(Option<sinty.Variant>, String) void) void
```

##### `Clone`

```foundation
fn Clone(self) UDisksObject
```

##### `Device`

The device file, preferring its stable name.

```foundation
fn Device(self) String
```

##### `Flag`

```foundation
fn Flag(self, iface String, name String) bool
```

##### `Has`

Tells whether the object has an interface.

```foundation
fn Has(self, iface String) bool
```

##### `MountPoints`

Where the filesystem of the object is mounted.

```foundation
fn MountPoints(self) texts.List
```

##### `Mounted`

```foundation
fn Mounted(self) bool
```

##### `Open`

Calls a method that opens the device; done gets the descriptor, which it must close, or -1 and the problem.

```foundation
fn Open(self, method String, parameters sinty.Variant, $done fn(i32, String) void) void
```

##### `Property`

```foundation
fn Property(self, iface String, name String) Option<sinty.Variant>
```

##### `Real`

```foundation
fn Real(self, iface String, name String) f64
```

##### `Run`

Calls a method that takes only options and answers nothing; done gets "" or the problem.

```foundation
fn Run(self, iface String, method String, $done fn(String) void) void
```

##### `Same`

```foundation
fn Same(self, other UDisksObject) bool
```

##### `Signed`

```foundation
fn Signed(self, iface String, name String) i64
```

##### `Text`

A string, object path or byte string property, or "".

```foundation
fn Text(self, iface String, name String) String
```

##### `Unsigned`

```foundation
fn Unsigned(self, iface String, name String) u64
```

### `UDisksObjects`

The objects UDisks2 exported when they were read, with their interfaces
and properties.

```foundation
struct UDisksObjects
```

#### Methods

##### `BlockForDrive`

Returns the whole-disk block device of a drive, or "".

```foundation
fn BlockForDrive(self, drive String) String
```

##### `Cleartext`

Returns the unlocked device of an encrypted one, or "".

```foundation
fn Cleartext(self, encrypted String) String
```

##### `Device`

Returns the device file of a block device, preferring its stable name.

```foundation
fn Device(self, path String) String
```

##### `Drives`

Lists the drives in their sort order.

```foundation
fn Drives(self) texts.List
```

##### `Flag`

Returns a boolean property, or false.

```foundation
fn Flag(self, path String, iface String, name String) bool
```

##### `Has`

Tells whether the object at path has an interface.

```foundation
fn Has(self, path String, iface String) bool
```

##### `MountPoints`

Lists where a filesystem is mounted.

```foundation
fn MountPoints(self, path String) texts.List
```

##### `Partitions`

Lists the partitions of a partition table.

```foundation
fn Partitions(self, table String) texts.List
```

##### `Paths`

Lists the paths of every object.

```foundation
fn Paths(self) texts.List
```

##### `Property`

Returns a property of an interface, if it is there.

```foundation
fn Property(self, path String, iface String, name String) Option<sinty.Variant>
```

##### `Text`

Returns a string, object path or byte string property, or "".

```foundation
fn Text(self, path String, iface String, name String) String
```

##### `Unsigned`

Returns an integer property as an unsigned number, or 0.

```foundation
fn Unsigned(self, path String, iface String, name String) u64
```

### `UDisksSegment`

A stretch of a disk: a partition, or free space when it has no block device.

```foundation
struct UDisksSegment
```

Implements: `col.Cloner<UDisksSegment>`.

#### Fields

##### `Block`

```foundation
Block Option<UDisksObject>
```

##### `Offset`

```foundation
Offset u64
```

##### `Size`

```foundation
Size u64
```

##### `Free`

```foundation
Free bool
```

##### `Extended`

The partition that holds the logical ones.

```foundation
Extended bool
```

##### `Logical`

```foundation
Logical bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) UDisksSegment
```

##### `Holds`

Tells whether the stretch is a given block device.

```foundation
fn Holds(self, path String) bool
```

### `UDisksWatch`

Follows UDisks2 objects coming, going and changing.

```foundation
struct UDisksWatch
```

#### Methods

##### `Stop`

Stops the watch.

```foundation
fn Stop(self) void
```

### `UPowerClient`

UpClient: the devices UPower knows, kept current from its signals.

```foundation
struct UPowerClient
```

#### Methods

##### `ConnectDeviceAdded`

UpClient::device-added.

```foundation
fn ConnectDeviceAdded(self, $handler fn(UPowerDevice) void) i32
```

##### `ConnectDeviceChanged`

notify on any UpDevice: the device after its properties changed.

```foundation
fn ConnectDeviceChanged(self, $handler fn(UPowerDevice) void) i32
```

##### `ConnectDeviceRemoved`

UpClient::device-removed: the object path of the device.

```foundation
fn ConnectDeviceRemoved(self, $handler fn(String) void) i32
```

##### `Devices`

up_client_get_devices2.

```foundation
fn Devices(self) col.Vec<UPowerDevice>
```

##### `DisconnectDeviceAdded`

```foundation
fn DisconnectDeviceAdded(self, id i32) void
```

##### `DisconnectDeviceChanged`

```foundation
fn DisconnectDeviceChanged(self, id i32) void
```

##### `DisconnectDeviceRemoved`

```foundation
fn DisconnectDeviceRemoved(self, id i32) void
```

### `UPowerDevice`

UpDevice: the properties of one UPower device as last reported.

```foundation
struct UPowerDevice
```

Implements: `col.Cloner<UPowerDevice>`.

#### Fields

##### `ObjectPath`

```foundation
ObjectPath String
```

##### `NativePath`

```foundation
NativePath String
```

##### `Model`

```foundation
Model String
```

##### `Vendor`

```foundation
Vendor String
```

##### `Serial`

```foundation
Serial String
```

##### `Kind`

```foundation
Kind u32
```

##### `State`

```foundation
State u32
```

##### `Percentage`

```foundation
Percentage f64
```

##### `IsPresent`

```foundation
IsPresent bool
```

##### `IconName`

```foundation
IconName String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) UPowerDevice
```

### `UpdateHistoryEntry`

Describes one entry of an update history: a system update, a package
transaction or a firmware update.

```foundation
struct UpdateHistoryEntry
```

Implements: `col.Cloner<UpdateHistoryEntry>`.

#### Fields

##### `Title`

Holds what happened, ready to show.

```foundation
Title String
```

##### `Detail`

Holds the details, such as the version or the packages.

```foundation
Detail String
```

##### `Time`

Holds the time in seconds since 1970, 0 when unknown.

```foundation
Time i64
```

##### `Success`

Tells whether the update went in.

```foundation
Success bool
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) UpdateHistoryEntry
```

### `UpdatePackage`

Describes one package an update brings.

```foundation
struct UpdatePackage
```

Implements: `col.Cloner<UpdatePackage>`.

#### Fields

##### `Name`

Holds the package name.

```foundation
Name String
```

##### `Version`

Holds the version.

```foundation
Version String
```

##### `Summary`

Holds a one-line summary.

```foundation
Summary String
```

##### `Security`

Tells whether it fixes a security problem.

```foundation
Security bool
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) UpdatePackage
```

### `UpdateProvider`

Follows the update service of the system: an atomic image provider on
D-Bus, the updated daemon, PackageKit or none. Get it with
UpdateProviderDefault.

```foundation
struct UpdateProvider
```

#### Methods

##### `ApplyLive`

Applies a ready image update without a restart, when LiveClass
allows it.

```foundation
fn ApplyLive(self, $done fn(String) void) void
```

##### `AutomaticDownload`

Reads whether the system downloads updates on its own; done gets the
setting, or none and the error.

```foundation
fn AutomaticDownload(self, $done fn(Option<bool>, String) void) void
```

##### `AvailableVersion`

Returns the version on offer.

```foundation
fn AvailableVersion(self) String
```

##### `CanCancel`

Tells whether a running download can be stopped.

```foundation
fn CanCancel(self) bool
```

##### `CanDownload`

Tells whether downloading is a step of its own.

```foundation
fn CanDownload(self) bool
```

##### `CanSchedule`

Tells whether an update can be set to apply at the next restart.

```foundation
fn CanSchedule(self) bool
```

##### `CanUnschedule`

Tells whether a scheduled update can be put off.

```foundation
fn CanUnschedule(self) bool
```

##### `CancelDownload`

Stops a running download.

```foundation
fn CancelDownload(self, $done fn(String) void) void
```

##### `Check`

Looks for updates; done gets an empty text or the error.

```foundation
fn Check(self, $done fn(String) void) void
```

##### `ConnectChanged`

Calls a handler whenever anything the provider reports changes,
until DisconnectChanged runs with the returned id.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `CurrentVersion`

Returns the running version.

```foundation
fn CurrentVersion(self) String
```

##### `Description`

Says how the system is updated.

```foundation
fn Description(self) String
```

##### `DisconnectChanged`

Stops a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Download`

Fetches the update on offer; done gets an empty text or the error.

```foundation
fn Download(self, $done fn(String) void) void
```

##### `DownloadSize`

Returns the download size in bytes.

```foundation
fn DownloadSize(self) u64
```

##### `HasHistory`

Tells whether the provider keeps a history.

```foundation
fn HasHistory(self) bool
```

##### `HeldUntil`

Returns until when the update is held, in seconds since 1970.

```foundation
fn HeldUntil(self) i64
```

##### `History`

Lists the updates done, newest first; done gets the list and an
empty text, or the error.

```foundation
fn History(self, $done fn(col.Vec<UpdateHistoryEntry>, String) void) void
```

##### `Kind`

Names the backend: atomic, image, packagekit or none.

```foundation
fn Kind(self) String
```

##### `LastCheck`

Returns the last check in seconds since 1970, 0 when never.

```foundation
fn LastCheck(self) i64
```

##### `LastError`

Returns the last error.

```foundation
fn LastError(self) String
```

##### `LiveClass`

Returns how a ready image update applies without a restart: silent,
reload or relogin; empty when it needs a restart.

```foundation
fn LiveClass(self) String
```

##### `Name`

Returns the name shown for what is updated.

```foundation
fn Name(self) String
```

##### `OnChanged`

Calls a handler whenever anything the provider reports changes.

```foundation
fn OnChanged(self, $handler fn() void) void
```

##### `Packages`

Returns the packages the update brings.

```foundation
fn Packages(self) col.Vec<UpdatePackage>
```

##### `Progress`

Returns the progress from 0 to 1, or -1 when unknown.

```foundation
fn Progress(self) f64
```

##### `ReleaseNotes`

Returns the release notes.

```foundation
fn ReleaseNotes(self) String
```

##### `Schedule`

Sets the update to apply at the next restart.

```foundation
fn Schedule(self, $done fn(String) void) void
```

##### `SetAutomaticDownload`

Turns automatic downloads by the system on or off.

```foundation
fn SetAutomaticDownload(self, enabled bool, $done fn(String) void) void
```

##### `State`

Returns where the update stands.

```foundation
fn State(self) UpdateState
```

##### `SystemDownloads`

Tells whether the system itself downloads updates on its own.

```foundation
fn SystemDownloads(self) bool
```

##### `Unschedule`

Puts off a scheduled update.

```foundation
fn Unschedule(self, $done fn(String) void) void
```

### `UsageEntry`

Describes the last time an app used a kind of access.

```foundation
struct UsageEntry
```

#### Fields

##### `AppId`

Holds the app id.

```foundation
AppId String
```

##### `Category`

Holds the category name.

```foundation
Category String
```

##### `When`

Holds the wall clock time in microseconds.

```foundation
When i64
```

### `UtilizationMonitor`

Measures processor, memory, swap, disk and file system use every few
seconds and reports each pass.

```foundation
struct UtilizationMonitor
```

#### Methods

##### `ConnectUpdated`

Calls handler after every pass.

```foundation
fn ConnectUpdated(self, $handler fn() void) i32
```

##### `CpuFraction`

Returns the busy share of all cores, or -1 until two samples exist.

```foundation
fn CpuFraction(self) f64
```

##### `DisconnectUpdated`

Removes a handler added with ConnectUpdated.

```foundation
fn DisconnectUpdated(self, id i32) void
```

##### `Disks`

Returns the disks of the last pass.

```foundation
fn Disks(self) own collections.Queue<system.UtilizationReading>
```

##### `Filesystems`

Returns the file systems known so far.

```foundation
fn Filesystems(self) own collections.Queue<system.CapacityReading>
```

##### `FsIntervalSeconds`

Returns the file system capacity poll period in seconds.

```foundation
fn FsIntervalSeconds(self) u32
```

##### `IntervalSeconds`

Returns the poll period in seconds.

```foundation
fn IntervalSeconds(self) u32
```

##### `MemoryFraction`

Returns the share of memory in use, or -1 before it was read.

```foundation
fn MemoryFraction(self) f64
```

##### `MemoryTotalBytes`

Returns the memory size in bytes.

```foundation
fn MemoryTotalBytes(self) u64
```

##### `MemoryUsedBytes`

Returns the memory in use in bytes.

```foundation
fn MemoryUsedBytes(self) u64
```

##### `PerCpu`

Returns the cores of the last pass.

```foundation
fn PerCpu(self) own collections.Queue<system.UtilizationReading>
```

##### `Poll`

Runs one pass now.

```foundation
fn Poll(self) void
```

##### `ProcRoot`

Returns the root /proc is read from; empty means the real one.

```foundation
fn ProcRoot(self) String
```

##### `RefreshFilesystems`

Measures the file systems now instead of waiting for the next round.

```foundation
fn RefreshFilesystems(self) void
```

##### `Release`

Stops polling and drops the state of the monitor.

```foundation
fn Release(self) void
```

##### `Running`

Tells whether the monitor polls.

```foundation
fn Running(self) bool
```

##### `SetFsIntervalSeconds`

Sets the file system capacity poll period in seconds.

```foundation
fn SetFsIntervalSeconds(self, seconds u32) void
```

##### `SetIntervalSeconds`

Sets the poll period in seconds.

```foundation
fn SetIntervalSeconds(self, seconds u32) void
```

##### `SetProcRoot`

Reads /proc from another root, for tests.

```foundation
fn SetProcRoot(self, root String) void
```

##### `Start`

Starts polling; the first pass runs at once.

```foundation
fn Start(self) void
```

##### `Stop`

Stops polling and drops the file system probes in flight.

```foundation
fn Stop(self) void
```

##### `SwapFraction`

Returns the share of swap in use, or -1 without swap.

```foundation
fn SwapFraction(self) f64
```

### `Voice`

Telephony.Voice: voice calls through ModemManager.

```foundation
struct Voice
```

#### Methods

##### `Accept`

Voice.accept.

```foundation
fn Accept(self, call Call, $done fn(Result<void, String>) void) void
```

##### `Available`

Voice.available.

```foundation
fn Available(self) bool
```

##### `Calls`

Voice.calls.

```foundation
fn Calls(self) col.Vec<Call>
```

##### `Dial`

Voice.dial.

```foundation
fn Dial(self, number String, $done fn(Result<Call, String>) void) void
```

##### `DisconnectCallAdded`

```foundation
fn DisconnectCallAdded(self, id i32) void
```

##### `DisconnectCallChanged`

```foundation
fn DisconnectCallChanged(self, id i32) void
```

##### `DisconnectModemsChanged`

```foundation
fn DisconnectModemsChanged(self, id i32) void
```

##### `HangUp`

Voice.hang_up.

```foundation
fn HangUp(self, call Call, $done fn(Result<void, String>) void) void
```

##### `Modem`

Voice.modem.

```foundation
fn Modem(self) String
```

##### `OnCallAdded`

Signal call_added.

```foundation
fn OnCallAdded(self, $handler fn(Call) void) i32
```

##### `OnCallChanged`

Signal call_changed.

```foundation
fn OnCallChanged(self, $handler fn(Call) void) i32
```

##### `OnModemsChanged`

Signal modems_changed.

```foundation
fn OnModemsChanged(self, $handler fn() void) i32
```

##### `Refresh`

Voice.refresh.

```foundation
fn Refresh(self, $done fn() void) void
```

##### `SendTone`

Voice.send_tone.

```foundation
fn SendTone(self, call Call, tone String, $done fn(Result<void, String>) void) void
```

##### `SetMute`

Voice.set_mute.

```foundation
fn SetMute(self, call Call, on bool, $done fn(Result<void, String>) void) void
```

##### `Start`

Voice.start.

```foundation
fn Start(self, $done fn() void) void
```

### `VoiceState`

Holds the selected voice modem and the call shown on the phone screen.

```foundation
struct VoiceState
```

#### Fields

##### `Modem`

Voice modem object path or an empty string when unavailable.

```foundation
Modem String
```

##### `Path`

Current call object path or an empty string when idle.

```foundation
Path String
```

##### `Number`

Remote telephone number.

```foundation
Number String
```

##### `Incoming`

Incoming direction reported by the modem.

```foundation
Incoming bool
```

##### `State`

ModemManager call state, zero when idle.

```foundation
State i32
```

##### `CanMute`

Indicates whether the modem supports microphone mute.

```foundation
CanMute bool
```

##### `Muted`

Current microphone mute state.

```foundation
Muted bool
```

### `Volume`

A volume that can be mounted, as a file manager lists it.

```foundation
struct Volume
```

Implements: `col.Cloner<Volume>`.

#### Fields

##### `Id`

The UDisks2 object of the block device.

```foundation
Id String
```

##### `Name`

```foundation
Name String
```

##### `Icons`

Icon names, the preferred one first.

```foundation
Icons texts.List
```

##### `Device`

```foundation
Device String
```

##### `Uuid`

```foundation
Uuid String
```

##### `Drive`

```foundation
Drive String
```

##### `MountPoint`

Where the volume is mounted, or "".

```foundation
MountPoint String
```

##### `Encrypted`

```foundation
Encrypted bool
```

##### `CanEject`

```foundation
CanEject bool
```

##### `Origin`

The drive, the image file or the device it is on, as a request for a passphrase names it.

```foundation
Origin String
```

##### `Padlock`

Its icon carries a padlock, so it is not one of the plain names of Icons.

```foundation
Padlock bool
```

#### Methods

##### `CanMount`

```foundation
fn CanMount(self) bool
```

##### `Clone`

```foundation
fn Clone(self) Volume
```

### `VolumeMonitor`

Lists the volumes and mounts of the system as GVolumeMonitor does.

```foundation
struct VolumeMonitor
```

#### Methods

##### `Disconnect`

```foundation
fn Disconnect(self, id i32) void
```

##### `MountVolume`

Mounts a volume, unlocking it with a passphrase when it is encrypted. Done gets the
mount point and "", or "" and the problem.

```foundation
fn MountVolume(self, volume Volume, passphrase String, $done fn(String, String) void) void
```

##### `Mounts`

```foundation
fn Mounts(self) col.Vec<Mount>
```

##### `OnChanged`

Runs handler after a volume or a mount comes, goes or changes; the id is for Disconnect.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Refresh`

Reads the volumes again.

```foundation
fn Refresh(self) void
```

##### `Unmount`

Unmounts a mounted folder. Done gets "" on success, or the problem.

```foundation
fn Unmount(self, path String, $done fn(String) void) void
```

##### `Volumes`

```foundation
fn Volumes(self) col.Vec<Volume>
```

## Enums

### `AgoUnit`

Names the unit of a time since a use.

```foundation
enum AgoUnit
```

#### Variants

##### `Never`

Not used, or the time is in the future.

```foundation
Never
```

##### `JustNow`

Less than a minute ago.

```foundation
JustNow
```

##### `Minutes`

Minutes ago.

```foundation
Minutes
```

##### `Hours`

Hours ago.

```foundation
Hours
```

##### `Days`

Days ago.

```foundation
Days
```

### `BrightnessMethod`

Tells how the brightness of a display is set.

```foundation
enum BrightnessMethod
```

#### Variants

##### `Backlight`

The backlight of an internal panel.

```foundation
Backlight
```

##### `Ddc`

DDC/CI on an external monitor.

```foundation
Ddc
```

##### `Software`

A dimming layer drawn over the display.

```foundation
Software
```

### `CallState`

Telephony.CallState.

```foundation
enum CallState
```

#### Methods

##### `IsLive`

CallState.is_live.

```foundation
fn IsLive(self) bool
```

#### Variants

##### `Unknown`

```foundation
Unknown
```

##### `Dialing`

```foundation
Dialing
```

##### `RingingOut`

```foundation
RingingOut
```

##### `RingingIn`

```foundation
RingingIn
```

##### `Active`

```foundation
Active
```

##### `Held`

```foundation
Held
```

##### `Waiting`

```foundation
Waiting
```

##### `Terminated`

```foundation
Terminated
```

### `CloudFailure`

Why an operation on the files of an account failed.

```foundation
enum CloudFailure
```

#### Variants

##### `Other`

```foundation
Other
```

##### `Network`

```foundation
Network
```

##### `Cancelled`

```foundation
Cancelled
```

##### `NeedsSignIn`

```foundation
NeedsSignIn
```

##### `NotAllowed`

```foundation
NotAllowed
```

##### `NotFound`

```foundation
NotFound
```

##### `Conflict`

```foundation
Conflict
```

##### `Exists`

```foundation
Exists
```

##### `Invalid`

```foundation
Invalid
```

##### `Protocol`

```foundation
Protocol
```

##### `Unsupported`

```foundation
Unsupported
```

### `CollabModel`

What a shared model holds.

```foundation
enum CollabModel
```

#### Variants

##### `Document`

```foundation
Document
```

##### `Text`

```foundation
Text
```

##### `Record`

```foundation
Record
```

### `ColorBackend`

Names where color profiles are kept.

```foundation
enum ColorBackend
```

#### Variants

##### `Files`

Profiles are plain files and assignments live in the settings.

```foundation
Files
```

##### `Colord`

colord keeps profiles and devices.

```foundation
Colord
```

### `CoverSource`

Names where the cover of a track comes from.

```foundation
enum CoverSource
```

#### Variants

##### `Missing`

There is no cover.

```foundation
Missing
```

##### `Local`

The cover is a local file, copied to the cache.

```foundation
Local
```

##### `Remote`

The cover must be fetched over the network with FetchCover.

```foundation
Remote
```

### `DeviceAnswer`

Names what an app was allowed for a device such as camera, microphone
or speakers.

```foundation
enum DeviceAnswer
```

#### Variants

##### `Allowed`

Was allowed.

```foundation
Allowed
```

##### `Refused`

Was refused.

```foundation
Refused
```

##### `Unknown`

Was never asked, or the store does not answer.

```foundation
Unknown
```

### `DriveCondition`

How worn a drive is, as the disk health service judges it.

```foundation
enum DriveCondition
```

#### Variants

##### `Unknown`

Not checked yet.

```foundation
Unknown
```

##### `Good`

No problems found.

```foundation
Good
```

##### `Watch`

A few errors, nothing to worry about yet.

```foundation
Watch
```

##### `Worn`

Worn: the files should move to another drive.

```foundation
Worn
```

##### `Failing`

Failing: the files should be copied now.

```foundation
Failing
```

### `EjectProblem`

Why ejecting a medium failed.

```foundation
enum EjectProblem
```

#### Variants

##### `None`

```foundation
None
```

##### `Busy`

```foundation
Busy
```

##### `NotAuthorized`

```foundation
NotAuthorized
```

##### `Failed`

```foundation
Failed
```

### `FirewallBackend`

Names the firewall serviceName the desktop drives.

```foundation
enum FirewallBackend
```

#### Variants

##### `Missing`

No firewall serviceName.

```foundation
Missing
```

##### `Sinty Desktop`

The Sinty Desktop firewall, dev.sinty.Firewall1.

```foundation
Sinty Desktop
```

##### `Firewalld`

firewalld.

```foundation
Firewalld
```

### `HomeDeviceKind`

Names what a home device is.

```foundation
enum HomeDeviceKind
```

#### Methods

##### `IconName`

Returns the icon of the kind.

```foundation
fn IconName(self) String
```

##### `Toggles`

Tells whether the device switches on and off.

```foundation
fn Toggles(self) bool
```

#### Variants

##### `Light`

Is a light.

```foundation
Light
```

##### `Plug`

Is a smart plug.

```foundation
Plug
```

##### `Thermostat`

Is a thermostat.

```foundation
Thermostat
```

##### `Lock`

Is a door lock.

```foundation
Lock
```

##### `Camera`

Is a camera.

```foundation
Camera
```

##### `Cover`

Is a blind or shutter.

```foundation
Cover
```

##### `Sensor`

Is a sensor.

```foundation
Sensor
```

##### `Speaker`

Is a speaker.

```foundation
Speaker
```

##### `Other`

Is anything else.

```foundation
Other
```

### `HubAccountKind`

Names what an account feeds into the hub.

```foundation
enum HubAccountKind
```

#### Methods

##### `Key`

Returns the key used on the bus.

```foundation
fn Key(self) String
```

#### Variants

##### `Notifications`

Notifications.

```foundation
Notifications
```

##### `Messaging`

Messaging.

```foundation
Messaging
```

##### `TextMessages`

Text messages.

```foundation
TextMessages
```

##### `Email`

Mail.

```foundation
Email
```

##### `Social`

Social updates.

```foundation
Social
```

##### `Calls`

Calls.

```foundation
Calls
```

##### `Voicemail`

Voicemail.

```foundation
Voicemail
```

### `HubItemKind`

Names what a hub item is.

```foundation
enum HubItemKind
```

#### Methods

##### `AppId`

Returns the app that opens the item, or an empty text.

```foundation
fn AppId(self) String
```

##### `IconName`

Returns the icon of the item.

```foundation
fn IconName(self, unread bool) String
```

##### `Key`

Returns the key used on the bus.

```foundation
fn Key(self) String
```

#### Variants

##### `Email`

A mail.

```foundation
Email
```

##### `TextMessage`

A text message.

```foundation
TextMessage
```

##### `Chat`

A chat message.

```foundation
Chat
```

##### `Call`

A call.

```foundation
Call
```

##### `MissedCall`

A missed call.

```foundation
MissedCall
```

##### `Voicemail`

A voicemail.

```foundation
Voicemail
```

##### `Invite`

A calendar invitation.

```foundation
Invite
```

##### `Social`

A social update.

```foundation
Social
```

##### `Notification`

Any other notification.

```foundation
Notification
```

### `LeaseKind`

How long an app keeps a permission it was granted.

```foundation
enum LeaseKind
```

#### Variants

##### `Once`

```foundation
Once
```

##### `Hour`

```foundation
Hour
```

##### `WhileOpen`

```foundation
WhileOpen
```

##### `Always`

```foundation
Always
```

### `LinkAccess`

What the people who have a link may do with the file.

```foundation
enum LinkAccess
```

#### Variants

##### `View`

```foundation
View
```

##### `Edit`

```foundation
Edit
```

### `MobileCommand`

```foundation
enum MobileCommand
```

#### Variants

##### `SetRadio`

```foundation
SetRadio
```

##### `SetLteOnly`

```foundation
SetLteOnly
```

##### `SetData`

```foundation
SetData
```

##### `SetRoaming`

```foundation
SetRoaming
```

##### `SetApn`

```foundation
SetApn
```

##### `GetImei`

```foundation
GetImei
```

##### `SendPin`

```foundation
SendPin
```

##### `SendPuk`

```foundation
SendPuk
```

##### `ChangePin`

```foundation
ChangePin
```

##### `SearchNetworks`

```foundation
SearchNetworks
```

##### `SelectNetwork`

```foundation
SelectNetwork
```

##### `GetEid`

```foundation
GetEid
```

##### `ListProfiles`

```foundation
ListProfiles
```

##### `EnableProfile`

```foundation
EnableProfile
```

##### `DisableProfile`

```foundation
DisableProfile
```

##### `RenameProfile`

```foundation
RenameProfile
```

##### `DeleteProfile`

```foundation
DeleteProfile
```

##### `AddProfile`

```foundation
AddProfile
```

##### `SendNotifications`

```foundation
SendNotifications
```

##### `SelectSlot`

```foundation
SelectSlot
```

##### `RestartService`

```foundation
RestartService
```

##### `RestartModem`

```foundation
RestartModem
```

##### `Diagnostics`

```foundation
Diagnostics
```

##### `SetStandby`

```foundation
SetStandby
```

##### `SetDataLine`

```foundation
SetDataLine
```

##### `ModemRequest`

```foundation
ModemRequest
```

### `ModemProblem`

Names why a modem call failed, so the interface can explain it.

```foundation
enum ModemProblem
```

#### Variants

##### `Unauthorized`

The user did not give permission.

```foundation
Unauthorized
```

##### `NotRegistered`

No mobile network is registered.

```foundation
NotRegistered
```

##### `IncorrectPassword`

A code was wrong.

```foundation
IncorrectPassword
```

##### `NoEsimChip`

The eSIM chip did not answer.

```foundation
NoEsimChip
```

##### `NoEsimProfile`

The eSIM profile is gone.

```foundation
NoEsimProfile
```

##### `EsimActive`

The eSIM profile is active and cannot be deleted.

```foundation
EsimActive
```

##### `InvalidActivationCode`

The text is not an activation code.

```foundation
InvalidActivationCode
```

##### `ConfirmationNeeded`

The carrier asks for a confirmation code.

```foundation
ConfirmationNeeded
```

##### `InvalidName`

The profile name is too long.

```foundation
InvalidName
```

##### `InvalidAccessPoint`

The access point name is not valid.

```foundation
InvalidAccessPoint
```

##### `ServiceMissing`

The modem service does not run.

```foundation
ServiceMissing
```

##### `TimedOut`

The modem took too long.

```foundation
TimedOut
```

##### `Other`

Another error; its text is in the message.

```foundation
Other
```

### `OrganizationProblem`

Names why the agent refused a request.

```foundation
enum OrganizationProblem
```

#### Variants

##### `NotAvailable`

The agent is not installed.

```foundation
NotAvailable
```

##### `Invalid`

The request was malformed.

```foundation
Invalid
```

##### `Refused`

The organization did not accept the enrollment code.

```foundation
Refused
```

##### `Denied`

The user may not change management.

```foundation
Denied
```

##### `Failed`

Anything else.

```foundation
Failed
```

### `PasswordSave`

How long a passphrase is kept.

```foundation
enum PasswordSave
```

#### Variants

##### `Never`

```foundation
Never
```

##### `ForSession`

```foundation
ForSession
```

##### `Permanently`

```foundation
Permanently
```

### `PermissionTable`

Names the permission store tables the desktop uses.

```foundation
enum PermissionTable
```

#### Methods

##### `Name`

Returns the table name the store knows.

```foundation
fn Name(self) String
```

#### Variants

##### `Devices`

Holds camera, microphone and speaker grants.

```foundation
Devices
```

##### `Location`

Holds location grants.

```foundation
Location
```

##### `Background`

Holds background running grants.

```foundation
Background
```

##### `Notifications`

Holds notification grants.

```foundation
Notifications
```

##### `Screencast`

Holds screen cast grants.

```foundation
Screencast
```

##### `RemoteDesktop`

Holds remote desktop grants.

```foundation
RemoteDesktop
```

##### `GlobalShortcuts`

Holds global shortcut grants.

```foundation
GlobalShortcuts
```

##### `Screenshot`

Holds screenshot grants.

```foundation
Screenshot
```

### `PrivacyCategory`

Names a kind of access the privacy page lists.

```foundation
enum PrivacyCategory
```

#### Methods

##### `Name`

Returns the name the category is stored under.

```foundation
fn Name(self) String
```

##### `NeedsStore`

Tells whether the grants live in the portal permission store.

```foundation
fn NeedsStore(self) bool
```

#### Variants

##### `Camera`

Uses the camera.

```foundation
Camera
```

##### `Microphone`

Uses the microphone.

```foundation
Microphone
```

##### `Location`

Reads the location.

```foundation
Location
```

##### `Screenshot`

Takes screenshots.

```foundation
Screenshot
```

##### `Screencast`

Records or shares the screen.

```foundation
Screencast
```

##### `Background`

Runs in the background.

```foundation
Background
```

##### `Autostart`

Starts at login.

```foundation
Autostart
```

##### `Shortcuts`

Holds global shortcuts.

```foundation
Shortcuts
```

##### `Notifications`

Sends notifications.

```foundation
Notifications
```

### `StreamingState`

Tells how far the streaming catalog is.

```foundation
enum StreamingState
```

#### Variants

##### `Loading`

The first answer is still on its way.

```foundation
Loading
```

##### `Ready`

Featured titles are known.

```foundation
Ready
```

##### `Offline`

Nothing is cached and the service does not answer.

```foundation
Offline
```

### `UpdateState`

Names where an update stands.

```foundation
enum UpdateState
```

#### Methods

##### `Busy`

Tells whether the provider is working.

```foundation
fn Busy(self) bool
```

##### `Name`

Returns the name UpdateStateOf reads back.

```foundation
fn Name(self) String
```

#### Variants

##### `Unknown`

Not known yet.

```foundation
Unknown
```

##### `Idle`

Nothing happening.

```foundation
Idle
```

##### `Checking`

Looking for updates.

```foundation
Checking
```

##### `UpToDate`

Nothing new.

```foundation
UpToDate
```

##### `Available`

An update can be fetched.

```foundation
Available
```

##### `Downloading`

Fetching an update.

```foundation
Downloading
```

##### `Ready`

Fetched and ready to apply.

```foundation
Ready
```

##### `Scheduled`

Set to apply at the next restart.

```foundation
Scheduled
```

##### `Failed`

The last step failed.

```foundation
Failed
```

##### `Held`

Held back by policy.

```foundation
Held
```

## Functions

### `AcceptVoice`

Answers an incoming call.

```foundation
fn AcceptVoice(bus sinty.Bus, path String, $done fn(String) void) void
```

### `AccountCalendarById`

Looks up an online calendar by its provider id.

```foundation
fn AccountCalendarById(provider String) Option<CalendarRemote>
```

### `AccountCalendarCompose`

```foundation
fn AccountCalendarCompose(evt sinty.CalendarEvent, previous Option<String>) String
```

### `AccountCalendarDirectory`

Returns the event mirror directory for a valid account id.

```foundation
fn AccountCalendarDirectory(id String) String
```

### `AccountCalendarItems`

Returns the events visible in the local mirror, including pending edits.

```foundation
fn AccountCalendarItems(remote CalendarRemote) col.Vec<CalendarItem>
```

### `AccountCalendarProviderFrom`

provider as AccountCalendarProvider.

```foundation
fn AccountCalendarProviderFrom(provider sinty.CalendarProvider) Option<AccountCalendarProvider>
```

### `AccountCalendars`

Restores the collection list without contacting the account service.

```foundation
fn AccountCalendars(account String) col.Vec<CalendarRemote>
```

### `AccountCalendarsRefreshOnline`

Syncs every online calendar now.

```foundation
fn AccountCalendarsRefreshOnline() void
```

### `AccountCalendarsRegisterAll`

Registers the calendars of every online account with the manager.

```foundation
fn AccountCalendarsRegisterAll(manager sinty.CalendarManager) void
```

### `AccountCalendarsStop`

```foundation
fn AccountCalendarsStop() void
```

### `AccountCheck`

Turns a refused answer into the matching error; answers with a 2xx status pass.

```foundation
fn AccountCheck(reply AccountReply) Option<CalendarSyncError>
```

### `AccountCollections`

Restores the collections of one capability (calendar, tasks or contacts) without contacting the account service.

```foundation
fn AccountCollections(account String, content String) col.Vec<CalendarRemote>
```

### `AccountCollectionsReady`

Tells whether the accounts were read, so an empty list means there is no account.

```foundation
fn AccountCollectionsReady(content String) bool
```

### `AccountContentApi`

Returns the web interface behind a capability of an account: caldav, carddav, graph, google, ews or an empty text.

```foundation
fn AccountContentApi(account sinty.Variant) String
```

### `AccountContentDirectory`

Returns the folder with the mirrors of one capability of an account.

```foundation
fn AccountContentDirectory(account String, content String) String
```

### `AccountDavDelete`

Deletes a resource; one that is already gone is not an error.

```foundation
fn AccountDavDelete(account sinty.Variant, url String, ifMatch String) Result<void, CalendarSyncError>
```

### `AccountDavHref`

Returns the address of a multistatus response as the server wrote it.

```foundation
fn AccountDavHref(doc xml.Tree, response i32) String
```

### `AccountDavMkcol`

Creates a folder.

```foundation
fn AccountDavMkcol(account sinty.Variant, url String) Result<void, CalendarSyncError>
```

### `AccountDavMove`

Moves or renames a resource.

```foundation
fn AccountDavMove(account sinty.Variant, url String, destination String, overwrite bool) Result<void, CalendarSyncError>
```

### `AccountDavProperty`

Returns the property node of a multistatus response, or -1.

```foundation
fn AccountDavProperty(doc xml.Tree, response i32, name String) i32
```

### `AccountDavPut`

Uploads a resource and returns its new tag, empty when the server sent none.

```foundation
fn AccountDavPut(account sinty.Variant, url String, mime String, body bytes.Bytes, ifMatch String, createOnly bool) Result<String, CalendarSyncError>
```

### `AccountDavQuery`

Sends PROPFIND or REPORT and parses the multistatus answer.

```foundation
fn AccountDavQuery(account sinty.Variant, method String, url String, depth String, body String) Result<xml.Tree, CalendarSyncError>
```

### `AccountDavValue`

Returns the text of a property the server reported with a 2xx status in a multistatus response, or an empty text.

```foundation
fn AccountDavValue(doc xml.Tree, response i32, name String) String
```

### `AccountHeaders`

Makes a header list with one entry.

```foundation
fn AccountHeaders(name String, value String) col.Vec<AccountHeader>
```

### `AccountProfile`

Reads the profile of an account for one capability; blocks, call it from a worker.

```foundation
fn AccountProfile(id String, content String) Option<sinty.Variant>
```

### `AccountResolve`

Resolves a reference of a response against the address it came from.

```foundation
fn AccountResolve(base String, reference String) String
```

### `AccountSend`

Sends a request with the credentials of an account and returns the answer whatever its status.

A rejected token is renewed once; a second rejection asks the user to sign in again. Credentials stay on the original host.
Blocks: call it from a worker with a profile from AccountProfile.

```foundation
fn AccountSend(account sinty.Variant, method String, url String, mime String, body bytes.Bytes, headers col.Vec<AccountHeader>) Result<AccountReply, CalendarSyncError>
```

### `AccountUserRemote`

Returns the address of one user object of the accounts service.

```foundation
fn AccountUserRemote(path String) Remote
```

### `AccountsRemote`

Returns the address of the accounts service manager.

```foundation
fn AccountsRemote() Remote
```

### `AccountsServiceCreateUser`

AccountsService.create_user.

```foundation
fn AccountsServiceCreateUser(self AccountsService, name String, fullName String, accountType i32, $done fn(Result<AccountUser, String>) void) void
```

### `AccountsServiceDefault`

AccountsService.get_default.

```foundation
fn AccountsServiceDefault() AccountsService
```

### `AccountsServiceDeleteUser`

AccountsService.delete_user.

```foundation
fn AccountsServiceDeleteUser(self AccountsService, user AccountUser, removeFiles bool, $done fn(String) void) void
```

### `AccountsServiceDisconnectUserAdded`

```foundation
fn AccountsServiceDisconnectUserAdded(self AccountsService, id i32) void
```

### `AccountsServiceDisconnectUserRemoved`

```foundation
fn AccountsServiceDisconnectUserRemoved(self AccountsService, id i32) void
```

### `AccountsServiceFetchUser`

AccountsService.fetch_user.

```foundation
fn AccountsServiceFetchUser(self AccountsService, path String, $done fn(Option<AccountUser>) void) void
```

### `AccountsServiceGetCurrentUser`

AccountsService.get_current_user.

```foundation
fn AccountsServiceGetCurrentUser(self AccountsService, $done fn(Option<AccountUser>) void) void
```

### `AccountsServiceListUsers`

AccountsService.list_users.

```foundation
fn AccountsServiceListUsers(self AccountsService, $done fn(col.Vec<AccountUser>) void) void
```

### `AccountsServiceSetAccountType`

AccountsService.set_account_type.

```foundation
fn AccountsServiceSetAccountType(self AccountsService, user AccountUser, accountType i32, $done fn(String) void) void
```

### `AccountsServiceSetDesktopString`

AccountsService.set_desktop_string.

```foundation
fn AccountsServiceSetDesktopString(self AccountsService, key String, value String, $done fn(String) void) void
```

### `AccountsServiceSetLocked`

AccountsService.set_locked.

```foundation
fn AccountsServiceSetLocked(self AccountsService, user AccountUser, locked bool, $done fn(String) void) void
```

### `AccountsServiceSetPassword`

AccountsService.set_password.

```foundation
fn AccountsServiceSetPassword(self AccountsService, user AccountUser, password String, $done fn(String) void) void
```

### `AccountsServiceSetUserIcon`

AccountsService.set_user_icon.

```foundation
fn AccountsServiceSetUserIcon(self AccountsService, user AccountUser, path String, $done fn(String) void) void
```

### `AccountsServiceUserAdded`

AccountsService.user_added.

```foundation
fn AccountsServiceUserAdded(self AccountsService, $handler fn(AccountUser) void) i32
```

### `AccountsServiceUserRemoved`

AccountsService.user_removed.

```foundation
fn AccountsServiceUserRemoved(self AccountsService, $handler fn(AccountUser) void) i32
```

### `ActivateHomeScene`

Activates a scene.

```foundation
fn ActivateHomeScene(bus sinty.Bus, id String) String
```

### `AddAccountCollection`

Lists a collection made with CreateAccountTaskList next to the known ones.

```foundation
fn AddAccountCollection(remote CalendarRemote) bool
```

### `AddCloudLocator`

Adds a function that tells where the file of a local path lives online.

```foundation
fn AddCloudLocator($locator fn(String) Option<CloudLocation>) void
```

### `AddHomeBridge`

Adds a bridge; returns its id, or the error.

```foundation
fn AddHomeBridge(bus sinty.Bus, kind String, address String, token String) Result<String, String>
```

### `AddShareAction`

Adds the "share" action to a window; the source gives what to share, or nothing.

```foundation
fn AddShareAction(window sinty.AppWindow, name String, $source fn() Option<ShareContent>) void
```

### `AgoOf`

Returns how long ago a use was, both times in microseconds.

```foundation
fn AgoOf(then i64, now i64) Ago
```

### `AllowFirewallApp`

Opens ports for an app; returns an empty text or the error. The id must
pass ValidFirewallId and the ports ValidFirewallPorts.

```foundation
fn AllowFirewallApp(bus sinty.Bus, backend FirewallBackend, id String, label String, ports texts.List, publicToo bool) String
```

### `AppAudioDefault`

Returns the mixer of the process, loaded on first use.

```foundation
fn AppAudioDefault() AppAudio
```

### `AppAudioDuckLevel`

How much other sounds are lowered while someone talks.

```foundation
fn AppAudioDuckLevel() f64
```

### `AppAudioPath`

Returns the file the mixer keeps its memory in.

```foundation
fn AppAudioPath() String
```

### `AppendContinueMenu`

Adds a "Send To" submenu that moves the apps to a nearby device that takes
apps, and tells whether it was added.

```foundation
fn AppendContinueMenu(menu sinty.ContextMenu, appIds texts.List) bool
```

### `ApplyCarLink`

Applies changed car link properties to a state.

```foundation
fn ApplyCarLink(state CarLinkState, values sinty.Variant) CarLinkState
```

### `ApplyHomeAttributes`

Applies an a{sv} of device attributes to a device.

```foundation
fn ApplyHomeAttributes($device HomeDevice, values sinty.Variant) HomeDevice
```

### `ApplyTimezone`

Makes the process follow a time zone, as the clock settings change.

```foundation
fn ApplyTimezone(zone String) void
```

### `AppsDisplayName`

Names an app for people, from its sandbox entry or its desktop entry.

```foundation
fn AppsDisplayName(appId String) String
```

### `AskMountPassword`

Asks for the passphrase of a volume. The first line of the message is its title; done is not called when the person gives up.

```foundation
fn AskMountPassword(parent Option<sit.Window>, message String, $done fn(MountPassword) void) void
```

### `AssignColorProfile`

Assigns a profile to a display, an empty path removing it, and
remembers it in the settings; returns an empty text or the error.

```foundation
fn AssignColorProfile(bus sinty.Bus, backend ColorBackend, displayKey String, vendor String, model String, serial String, path String) String
```

### `AssignedColorProfile`

Returns the profile assigned to a display, or an empty text.

```foundation
fn AssignedColorProfile(bus sinty.Bus, backend ColorBackend, displayKey String) String
```

### `AudioAppKey`

Returns the key that names the app of a stream: its id, else its
program, else its name.

```foundation
fn AudioAppKey(appId String, binary String, appName String) String
```

### `AudioFriendlyDescription`

Returns a short name for a device from its description and form
factor.

```foundation
fn AudioFriendlyDescription(raw String, formFactor String) String
```

### `AudioInvalidIndex`

Returns the index PulseAudio uses for no device.

```foundation
fn AudioInvalidIndex() u32
```

### `AudioIsHeadphones`

Tells whether an output is headphones or a headset: by its form factor
when it reports one, else by the jack of its active port, else by its
name.

```foundation
fn AudioIsHeadphones(formFactor String, port String, description String) bool
```

### `AudioManagerDefault`

Returns the audio manager of the process, connected on first use.

```foundation
fn AudioManagerDefault() AudioManager
```

### `BackgroundAppsBusName`

BackgroundApps.BUS_NAME.

```foundation
fn BackgroundAppsBusName() String
```

### `BackgroundAppsConfigFile`

BackgroundApps.CONFIG_FILE.

```foundation
fn BackgroundAppsConfigFile() String
```

### `BackgroundAppsDefault`

BackgroundApps.get_default.

```foundation
fn BackgroundAppsDefault() BackgroundApps
```

### `BackgroundAppsDefaultStopCommand`

BackgroundApps.DEFAULT_STOP_COMMAND.

```foundation
fn BackgroundAppsDefaultStopCommand() String
```

### `BackgroundAppsInterface`

BackgroundApps.INTERFACE.

```foundation
fn BackgroundAppsInterface() String
```

### `BackgroundAppsObjectPath`

BackgroundApps.OBJECT_PATH.

```foundation
fn BackgroundAppsObjectPath() String
```

### `BackgroundAppsParse`

BackgroundApps.parse.

```foundation
fn BackgroundAppsParse(list sinty.Variant) col.Vec<BackgroundApp>
```

### `BackgroundAppsStopArgv`

BackgroundApps.stop_argv.

```foundation
fn BackgroundAppsStopArgv(template String, app BackgroundApp) texts.List
```

### `BackgroundAppsStopCommandTemplate`

BackgroundApps.stop_command_template.

```foundation
fn BackgroundAppsStopCommandTemplate() String
```

### `BackgroundMonitorRemote`

Returns the address of the background apps monitor of the portal.

```foundation
fn BackgroundMonitorRemote() Remote
```

### `BackgroundStopArguments`

Returns the stop command of an app as program and arguments, empty
when the template does not parse as g_shell_parse_argv reads it.

```foundation
fn BackgroundStopArguments(template String, app BackgroundApp) texts.List
```

### `BackgroundStopTemplate`

Returns the command that stops a background app, from the [Stop] group
of singularity/background-apps.conf, with {instance} and {app_id}.

```foundation
fn BackgroundStopTemplate() String
```

### `BatteryHistory`

Reads the charge history of a battery, oldest first; done gets nothing
when UPower does not know the battery.

```foundation
fn BatteryHistory(bus sinty.Bus, batteryName String, seconds u32, points u32, $done fn($Option<own collections.Queue<HistoryPoint>>) void) void
```

### `BatteryManagerDefault`

Returns the shared battery manager, reading the batteries on first use.

```foundation
fn BatteryManagerDefault() BatteryManager
```

### `BatteryManagerLimitPercent`

Holds the charge end threshold the desktop sets when limiting charge.

```foundation
fn BatteryManagerLimitPercent() i32
```

### `BatterySysfsPath`

Returns the power_supply directory power.conf points batteries at.

```foundation
fn BatterySysfsPath() String
```

### `BluetoothIconFor`

Returns the symbolic icon for a BlueZ device icon name.

```foundation
fn BluetoothIconFor(icon String) String
```

### `BluetoothManagerDefault`

Returns the Bluetooth manager of the process, connected to BlueZ on
first use.

```foundation
fn BluetoothManagerDefault() BluetoothManager
```

### `BoolOf`

Returns a boolean property of an a{sv} dictionary, or a fallback.

```foundation
fn BoolOf(properties sinty.Variant, key String, fallback bool) bool
```

### `BrightnessHardwareToLevel`

Maps a hardware percentage into the 0-100 level within limits.

```foundation
fn BrightnessHardwareToLevel(hardware f64, min f64, max f64) f64
```

### `BrightnessLevelToHardware`

Maps a 0-100 level into a hardware percentage within limits.

```foundation
fn BrightnessLevelToHardware(level f64, min f64, max f64) f64
```

### `BrightnessManagerDefault`

Returns the brightness manager of the process, created on first use.

```foundation
fn BrightnessManagerDefault() BrightnessManager
```

### `BrightnessMethodLabel`

Returns the name of a brightness method.

```foundation
fn BrightnessMethodLabel(method BrightnessMethod) String
```

### `BrightnessSoftwareFloor`

Returns the lowest fraction software dimming goes down to.

```foundation
fn BrightnessSoftwareFloor() f64
```

### `BrightnessSoftwareFraction`

Returns the dimming fraction for a hardware percentage.

```foundation
fn BrightnessSoftwareFraction(hardware f64) f64
```

### `CacheLocalCover`

Copies a local cover, a file:// address, into the cache; tells whether
the cache now holds it.

```foundation
fn CacheLocalCover(url String) bool
```

### `CalendarDiscoveryError`

Returns the most recent error listing calendars for this account.

```foundation
fn CalendarDiscoveryError(account String) String
```

### `CalendarRemoteTag`

A missing collection tag means the caller must fetch the snapshot.

```foundation
fn CalendarRemoteTag(account sinty.Variant, remote CalendarRemote) Result<String, CalendarSyncError>
```

### `CalendarStatus`

Reads the last sync result for one collection.

```foundation
fn CalendarStatus(remote CalendarRemote) CalendarSyncStatus
```

### `CalibrateCommand`

Returns the calibration command from singularity/color.conf, Command in
[Calibrate], when its program is installed; else an empty text.

```foundation
fn CalibrateCommand() String
```

### `CallMethod`

Calls a method; done gets the reply, or nothing and the error.

```foundation
fn CallMethod(bus sinty.Bus, remote Remote, method String, parameters sinty.Variant, $done fn(Option<sinty.Variant>, String) void) void
```

### `CallStateFrom`

The CallState of a ModemManager MMCallState value.

```foundation
fn CallStateFrom(value i32) CallState
```

### `CallUDisks`

Calls a UDisks2 method that takes only an options dictionary, with no
options. Done gets "" on success, or the D-Bus error.

```foundation
fn CallUDisks(bus sinty.Bus, path String, iface String, method String, $done fn(String) void) void
```

### `CallUDisksSync`

Calls a UDisks2 method that takes only an options dictionary, with no
options, and waits for the reply. Gives "" on success, or the D-Bus error.

```foundation
fn CallUDisksSync(bus sinty.Bus, path String, iface String, method String) String
```

### `CanSuspend`

Tells whether power.conf and the login manager allow suspending.

```foundation
fn CanSuspend(bus sinty.Bus, $done fn(bool) void) void
```

### `CarAccesses`

Lists the cars the car kit knows.

```foundation
fn CarAccesses(bus sinty.Bus) own collections.Queue<CarAccess>
```

### `CarKitRemote`

Returns the address of the car kit, which shares contacts and messages.

```foundation
fn CarKitRemote() Remote
```

### `CarLinkRemote`

Returns the address of the car link service on the session bus.

```foundation
fn CarLinkRemote() Remote
```

### `CarRadios`

Lists the paired radios.

```foundation
fn CarRadios(bus sinty.Bus) own collections.Queue<CarRadio>
```

### `ChangeCalendarItem`

Transforms the current iCalendar data under the shared lock. None removes
the item, an empty payload rejects the change.

```foundation
fn ChangeCalendarItem(remote CalendarRemote, uid String, create bool, $change fn(String) Option<String>) bool
```

### `ChargeLimitAllowed`

Tells whether power.conf lets the desktop set charge limits.

```foundation
fn ChargeLimitAllowed() bool
```

### `ChooseColorBackend`

Picks the backend from singularity/color.conf, Backend in [Profiles]:
files, colord or auto.

```foundation
fn ChooseColorBackend(bus sinty.Bus) ColorBackend
```

### `ClearCover`

Removes the cached cover.

```foundation
fn ClearCover() void
```

### `CloudCacheDirectory`

Directory of the local working copies of an account.

```foundation
fn CloudCacheDirectory(account String) String
```

### `CloudDriveForAccount`

The drive of an account that keeps files, or nothing. Blocks: call it from a worker.

```foundation
fn CloudDriveForAccount(id String) Option<CloudDrive>
```

### `CloudDriveForAppData`

The private storage of applications in an account: the application folder of Google Drive and OneDrive, or a
hidden folder on a WebDAV server. Nothing outside it can be reached. Blocks: call it from a worker.

```foundation
fn CloudDriveForAppData(id String, stop concurrent.Cancellation) Result<Option<CloudDrive>, CloudError>
```

### `CloudDriveForMount`

A drive over a folder where an account is mounted.

```foundation
fn CloudDriveForMount(id String, folder String) CloudDrive
```

### `CloudFileFor`

The origin of a working copy opened from an online account, or nothing for an ordinary local file.

```foundation
fn CloudFileFor(local String) Option<CloudFile>
```

### `CloudGoogleExportType`

The media type a document of Google is exported to, or an empty text.

```foundation
fn CloudGoogleExportType(kind String) String
```

### `CloudGuessType`

The media type of a file from its name.

```foundation
fn CloudGuessType(name String) String
```

### `CloudHttpDate`

The time of an RFC 1123 date such as the one of getlastmodified in seconds since 1970, or 0.

```foundation
fn CloudHttpDate(value String) i64
```

### `CloudMountsDefault`

```foundation
fn CloudMountsDefault() CloudMounts
```

### `CloudReceive`

Downloads the body of an address of an account into sink a piece at a time.
progress hears the bytes received and the size of the whole file, or -1. Blocks: call it from a worker.

```foundation
fn CloudReceive(account sinty.Variant, url String, expected i64, stop concurrent.Cancellation, progress fn(i64, i64) void, sink fn(bytes.Bytes) Result<void, String>) Result<void, CloudError>
```

### `CloudSendFile`

Sends a part of a file as the body of a request and returns the answer whatever its status.
authorize is false for upload addresses that already carry their permission: those must not get the credentials.
Blocks: call it from a worker.

```foundation
fn CloudSendFile(account sinty.Variant, method String, url String, mime String, body CloudUpload, headers col.Vec<AccountHeader>, authorize bool, stop concurrent.Cancellation, progress fn(i64, i64) void) Result<AccountReply, CloudError>
```

### `CloudUploadsUrl`

Address of the upload area a Nextcloud server has beside a files folder, or an empty text.

```foundation
fn CloudUploadsUrl(root String) String
```

### `CollabBusName`

```foundation
fn CollabBusName() String
```

### `CollabClientDefault`

Returns the process wide collaboration client.

```foundation
fn CollabClientDefault() CollabClient
```

### `CollabDecode`

Reads a JSON object, or nothing when the text holds anything else.

```foundation
fn CollabDecode(data String) Option<own tree.Object>
```

### `CollabDiff`

Finds the one replacement that turns a text into another.

```foundation
fn CollabDiff(before String, after String) CollabDifference
```

### `CollabFileChunk`

How many bytes of a file travel in one message.

```foundation
fn CollabFileChunk() u64
```

### `CollabFileMaxSize`

The largest file that can be shared, in bytes.

```foundation
fn CollabFileMaxSize() i64
```

### `CollabInstalled`

Tells whether a collaboration provider is installed.

```foundation
fn CollabInstalled() bool
```

### `CollabInterface`

```foundation
fn CollabInterface() String
```

### `CollabIsRemoteUri`

Tells whether an address is on the web.

```foundation
fn CollabIsRemoteUri(uri String) bool
```

### `CollabKindLabel`

Names a shared item kind for people.

```foundation
fn CollabKindLabel(kind String) String
```

### `CollabLooksLikeLink`

Tells whether text is an invitation link.

```foundation
fn CollabLooksLikeLink(value String) bool
```

### `CollabNearbyInterface`

```foundation
fn CollabNearbyInterface() String
```

### `CollabNearbyPath`

```foundation
fn CollabNearbyPath() String
```

### `CollabNeedsSeek`

Tells whether a player is too far from the others.

```foundation
fn CollabNeedsSeek(local i64, shared i64) bool
```

### `CollabObjectPath`

```foundation
fn CollabObjectPath() String
```

