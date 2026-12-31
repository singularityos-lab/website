---
title: sinty.services part 3 of 5
description: Public Foundation API of sinty.services, part 3 of 5, generated from the .fn sources.
sidebar:
  order: 47.5
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/services).

Part 3 of 5 of the sinty.services reference (250 declarations).

- [Package overview](/developer/reference/libsinty/sinty-services/)
- [Previous part](/developer/reference/libsinty/sinty-services-part-02/)
- [Next part](/developer/reference/libsinty/sinty-services-part-04/)

## Functions

### `CollabPick`

Lets the person pick someone nearby from a menu; with a link handler it also offers an invitation link.

```foundation
fn CollabPick(anchor sit.Widget, sessionsOnly bool, $picked fn(CollabPerson) void, $link Option<fn() void>) void
```

### `CollabPlayDrift`

How far two players may drift before one follows the other, in milliseconds.

```foundation
fn CollabPlayDrift() i64
```

### `CollabRelayOff`

```foundation
fn CollabRelayOff() String
```

### `CollabSendTo`

Lets the person pick someone and sends them an item; sent runs once it left.

```foundation
fn CollabSendTo(anchor sit.Widget, kind String, title String, payload String, body String, $sent fn(CollabPerson) void) void
```

### `CollabShowLink`

Shows an invitation link in a dialog that copies it.

```foundation
fn CollabShowLink(anchor sit.Widget, link String) void
```

### `CollabValidPath`

Tells whether a relative path stays inside the shared folder.

```foundation
fn CollabValidPath(path String) bool
```

### `CollectionAccounts`

Returns the ids of the followed accounts that offer the capability, in the order the service lists them.

```foundation
fn CollectionAccounts(content String) texts.List
```

### `CollectionFromDescriptor`

Reads the descriptor of a collection written with WriteDescriptor.

```foundation
fn CollectionFromDescriptor(account String, &row json.Object) Option<CalendarRemote>
```

### `CollectionItem`

Reads one item that is not deleted.

```foundation
fn CollectionItem(remote CalendarRemote, uid String) Option<CalendarItem>
```

### `CollectionLastSync`

Returns the Unix time of the last successful sync, or 0.

```foundation
fn CollectionLastSync(remote CalendarRemote) i64
```

### `CollectionPending`

Counts the local edits the server does not have yet.

```foundation
fn CollectionPending(remote CalendarRemote) i32
```

### `CollectionRenamed`

Returns the identifier an item has now when the server changed it, or empty.

```foundation
fn CollectionRenamed(remote CalendarRemote, uid String) String
```

### `CollectionsDiscoveryError`

Returns the most recent error listing the collections of one capability of an account.

```foundation
fn CollectionsDiscoveryError(content String, id String) String
```

### `ColorProfilesDefault`

Returns the color profiles of the process, choosing the backend on first use.

```foundation
fn ColorProfilesDefault() ColorProfiles
```

### `ColordAvailable`

Tells whether colord runs or can be started on the system bus.

```foundation
fn ColordAvailable(bus sinty.Bus) bool
```

### `ColordDeviceId`

Returns the colord device id of a display.

```foundation
fn ColordDeviceId(displayKey String) String
```

### `ColordProfiles`

Lists the display profiles colord knows plus those in the user
directory, sorted by title.

```foundation
fn ColordProfiles(bus sinty.Bus) own collections.Queue<system.ColorProfile>
```

### `CommissionHomeDevice`

Commissions a device through a bridge with its pairing code.

```foundation
fn CommissionHomeDevice(bus sinty.Bus, bridge String, code String) String
```

### `ComponentFindUid`

Returns the UID of the first VEVENT, VTODO or VJOURNAL inside a VCALENDAR,
or of a VCARD, or an empty text.

```foundation
fn ComponentFindUid(source String) String
```

### `ComponentParse`

Parses the first top-level component of a text.

```foundation
fn ComponentParse(source String) Option<Component>
```

### `ComponentParseAll`

Parses every top-level component of a text.

```foundation
fn ComponentParseAll(source String) col.Vec<Component>
```

### `ComponentUnfold`

Joins folded lines (RFC 5545 section 3.1).

```foundation
fn ComponentUnfold(source String) texts.List
```

### `ConfigValue`

Reads a value of a Singularity configuration file, such as the Backend
of the [Suspend] group of singularity/power.conf.

Looks in the system configuration directories, then in the extra one,
and uses the first file that can be read; returns the fallback when it
has no such value.

```foundation
fn ConfigValue(file String, group String, key String, fallback String, extraDirectory String) String
```

### `ConfiguredKeyboardLayouts`

Lists the configured layouts, the one in use first when it is missing.

```foundation
fn ConfiguredKeyboardLayouts() texts.List
```

### `ConfirmCarPairing`

Confirms the code a radio shows; tells whether the service accepted it.

```foundation
fn ConfirmCarPairing(bus sinty.Bus, code String) bool
```

### `ConnectCalendarStatus`

Subscribes to account calendar changes on the main thread.

```foundation
fn ConnectCalendarStatus($changed fn() void) i32
```

### `ConnectCollections`

Subscribes to the collections of one capability (calendar, tasks or contacts) on the main thread.

```foundation
fn ConnectCollections(content String, $changed fn() void) i32
```

### `ContactToGraph`

Converts a vCard into a Microsoft Graph contact body.

```foundation
fn ContactToGraph(source String) Result<String, CalendarSyncError>
```

### `ContentLineEscapeText`

Escapes TEXT values (backslash, comma, semicolon, newline).

```foundation
fn ContentLineEscapeText(value String) String
```

### `ContentLineFold`

Folds a line at 75 octets without splitting UTF-8 sequences.

```foundation
fn ContentLineFold(line String) String
```

### `ContentLineParse`

Parses one unfolded line, or returns none when it has no colon.

```foundation
fn ContentLineParse(line String) Option<ContentLine>
```

### `ContentLineUnescapeText`

Removes TEXT escaping.

```foundation
fn ContentLineUnescapeText(value String) String
```

### `ControlMediaPlayer`

Sends PlayPause, Next or Previous to a media player.

```foundation
fn ControlMediaPlayer(bus sinty.Bus, player String, method String) void
```

### `CopyCloudEntryLink`

Opens the share sheet over a window and copies a link to a file of an online account.

```foundation
fn CopyCloudEntryLink(parent sit.Window, accountId String, entryId String, name String, isFolder bool) ShareSheet
```

### `CopyShareLink`

Opens the share sheet over a window and copies a link to files, given as paths or URIs.

```foundation
fn CopyShareLink(parent sit.Window, files texts.List) ShareSheet
```

### `CoverCachePath`

Returns where the cover of the playing track is kept.

```foundation
fn CoverCachePath() String
```

### `CoverSourceOf`

Tells where a cover address points.

```foundation
fn CoverSourceOf(url String) CoverSource
```

### `CreateAccountTaskList`

Creates a task list on a Google or Microsoft account and returns it; blocks, call it from a worker.

```foundation
fn CreateAccountTaskList(account sinty.Variant, name String) Result<CalendarRemote, CalendarSyncError>
```

### `CreateAccountUser`

Creates a user; done gets its object path, or an empty path and the error.

```foundation
fn CreateAccountUser(bus sinty.Bus, name String, fullName String, accountType i32, $done fn(String, String) void) void
```

### `CurrentKeyboardLayout`

Returns the keyboard layout in use, such as it or us+intl.

```foundation
fn CurrentKeyboardLayout() String
```

### `CurrentUserName`

Returns the login name of the process user.

```foundation
fn CurrentUserName() String
```

### `DateTimeManagerDefault`

Returns the clock settings manager of the process, connected on first
use.

```foundation
fn DateTimeManagerDefault() DateTimeManager
```

### `DefaultHubActions`

Returns the actions an item kind offers when its app names none: reply,
reply-all, forward, call, message, accept or decline.

```foundation
fn DefaultHubActions(kind HubItemKind) own collections.Queue<HubAction>
```

### `DefaultLinkAccount`

The account links are made with unless the person picks another one.

```foundation
fn DefaultLinkAccount() Option<LinkSharing>
```

### `DeleteAccountUser`

Deletes a user, and its files when asked.

```foundation
fn DeleteAccountUser(bus sinty.Bus, uid u64, removeFiles bool, $done fn(String) void) void
```

### `DeletePermission`

Removes the values of an app for an id of a table.

```foundation
fn DeletePermission(bus sinty.Bus, table String, id String, appId String, $done fn(bool) void) void
```

### `DeletePermissionEntry`

Removes an id and all its app entries from a table.

```foundation
fn DeletePermissionEntry(bus sinty.Bus, table String, id String, $done fn(bool) void) void
```

### `DeliverHubAction`

Sends an item action to the app that owns the item, through its
hub-action application action.

```foundation
fn DeliverHubAction(bus sinty.Bus, appId String, account String, id String, actionName String) void
```

### `DetectFirewall`

Picks the firewall from Backend in singularity/firewall.conf: none,
sinty, firewalld or auto, which prefers the Sinty Desktop firewall.

```foundation
fn DetectFirewall(bus sinty.Bus) FirewallBackend
```

### `DeviceAnswerOf`

Reads what an app was allowed in an a{sas} permissions value.

```foundation
fn DeviceAnswerOf(permissions sinty.Variant, appId String) DeviceAnswer
```

### `DialVoice`

Creates and starts a voice call, reporting any failure to the dialer.

```foundation
fn DialVoice(bus sinty.Bus, modem String, number String, $done fn(String) void) void
```

### `DisconnectCalendarStatus`

Removes a calendar status subscription.

```foundation
fn DisconnectCalendarStatus(id i32) void
```

### `DisconnectCollections`

Removes a subscription made with ConnectCollections.

```foundation
fn DisconnectCollections(content String, id i32) void
```

### `DiscoverCalendars`

Lists event calendars for an enabled Online Accounts entry on a worker.

```foundation
fn DiscoverCalendars(account sinty.Variant) Result<col.Vec<CalendarRemote>, CalendarSyncError>
```

### `DisplayDeviceRemote`

Returns the address of the UPower display device, the summary of the
batteries the panel shows.

```foundation
fn DisplayDeviceRemote() Remote
```

### `DoorFor`

Finds the door to open for a doorbell camera: an unlocked-capable lock
in the camera's room, else the first reachable locked one.

```foundation
fn DoorFor($devices own collections.Queue<HomeDevice>, cameraRoom String) Option<HomeDevice>
```

### `DoubleOf`

Returns an f64 property of an a{sv} dictionary, or a fallback.

```foundation
fn DoubleOf(properties sinty.Variant, key String, fallback f64) f64
```

### `DownloadCloudFile`

Downloads an entry into a fresh working copy. Blocks: call it from a worker.

```foundation
fn DownloadCloudFile(&drive CloudDrive, entry CloudEntry, stop concurrent.Cancellation, progress fn(i64, i64) void) Result<CloudFile, CloudError>
```

### `DownloadFile`

Streams a file on a worker and calls progress on that worker.

```foundation
fn DownloadFile(offer DownloadSpec, stop concurrent.Cancellation, progress fn(i32) void) Result<void, String>
```

### `DriveConditionParse`

Reads a condition as the service spells it.

```foundation
fn DriveConditionParse(state String) DriveCondition
```

### `DriveHealthAll`

Asks for every drive the service remembers; the handler gets an empty
list when the service is absent.

```foundation
fn DriveHealthAll($done fn(col.Vec<DriveHealth>) void) void
```

### `DriveHealthBusName`

Returns the D-Bus name of the disk health service.

```foundation
fn DriveHealthBusName() String
```

### `DriveHealthFromVariant`

Reads one drive record, or nothing when it has another shape.

```foundation
fn DriveHealthFromVariant(value sinty.Variant) Option<DriveHealth>
```

### `DriveHealthInterface`

Returns the interface of the disk health service.

```foundation
fn DriveHealthInterface() String
```

### `DriveHealthLookup`

Asks for what is known about the drive behind a block device; the
handler gets nothing when the service does not know it or is absent.

```foundation
fn DriveHealthLookup(device String, $done fn(Option<DriveHealth>) void) void
```

### `DriveHealthObjectPath`

Returns the object path of the disk health service.

```foundation
fn DriveHealthObjectPath() String
```

### `DriveHealthReasonText`

Explains one reason the service gives.

```foundation
fn DriveHealthReasonText(reason String) String
```

### `DriveHealthReportBackup`

Tells the service how a backup to the drive behind a device went.

```foundation
fn DriveHealthReportBackup(device String, ok bool, detail String) void
```

### `DriveHealthSignature`

Returns the D-Bus type of one drive record.

```foundation
fn DriveHealthSignature() String
```

### `DriveMountFor`

Returns the mount of a block device or of one of its partitions, such
as /dev/sdb1 for /dev/sdb. Nothing when none is mounted.

```foundation
fn DriveMountFor(device String) Option<DriveMount>
```

### `EjectRemovable`

Unmounts and locks every volume of a drive, then powers it off or
ejects it, off the main thread. Done gets .None on success.

```foundation
fn EjectRemovable(drive String, $done fn(EjectProblem) void) void
```

### `EnrollOrganization`

Enrolls the device with a server, an enrollment code and a device name.

Done gets nothing on success, else the problem and the agent message.

```foundation
fn EnrollOrganization(bus sinty.Bus, server String, token String, name String, $done fn(Option<OrganizationProblem>, String) void) void
```

### `EqualizerBandCount`

How many bands the equalizer has.

```foundation
fn EqualizerBandCount() i32
```

### `EqualizerBandLabel`

Returns the short label of a band, such as "125" or "2k".

```foundation
fn EqualizerBandLabel(band i32) String
```

### `EqualizerClampGain`

Clamps a gain to the band range, rounded to a tenth of a dB.

```foundation
fn EqualizerClampGain(gain f64) f64
```

### `EqualizerFilterChainConf`

Writes the PipeWire filter-chain configuration of an equalizer.

```foundation
fn EqualizerFilterChainConf(node String, description String, target String, gains [10]f64) String
```

### `EqualizerFindPreset`

Returns a preset by identifier.

```foundation
fn EqualizerFindPreset(id String) Option<EqualizerPreset>
```

### `EqualizerFormatGain`

Writes a gain for people, such as "+3.5 dB" or "0 dB".

```foundation
fn EqualizerFormatGain(gain f64) String
```

### `EqualizerFrequency`

Returns the center frequency of a band in Hz.

```foundation
fn EqualizerFrequency(band i32) i32
```

### `EqualizerIsFlat`

Tells whether every band is at 0 dB.

```foundation
fn EqualizerIsFlat(gains [10]f64) bool
```

### `EqualizerManagerDefault`

Returns the equalizer of the process, started on first use.

```foundation
fn EqualizerManagerDefault() EqualizerManager
```

### `EqualizerMatchPreset`

Returns the preset whose gains match, or "custom".

```foundation
fn EqualizerMatchPreset(gains [10]f64) String
```

### `EqualizerMaxGain`

The highest gain of a band, in dB.

```foundation
fn EqualizerMaxGain() f64
```

### `EqualizerMinGain`

The lowest gain of a band, in dB.

```foundation
fn EqualizerMinGain() f64
```

### `EqualizerNodeName`

Returns the PipeWire node name of the equalizer for an output.

```foundation
fn EqualizerNodeName(device String) String
```

### `EqualizerNormalize`

Returns gains clamped to the band range.

```foundation
fn EqualizerNormalize(gains [10]f64) [10]f64
```

### `EqualizerPreamp`

Returns the preamp that keeps the loudest band from clipping.

```foundation
fn EqualizerPreamp(gains [10]f64) f64
```

### `EqualizerPresetAt`

Returns a preset by position, in the order they are offered.

```foundation
fn EqualizerPresetAt(index i32) EqualizerPreset
```

### `EqualizerPresetCount`

Returns how many presets there are.

```foundation
fn EqualizerPresetCount() i32
```

### `EqualizerStorePath`

Returns the file profiles are kept in.

```foundation
fn EqualizerStorePath() String
```

### `FanControlRemote`

Returns the address of the Sinty Desktop fan control service.

```foundation
fn FanControlRemote() Remote
```

### `FetchAccountUser`

Reads one user by object path; done gets nothing when it is gone.

```foundation
fn FetchAccountUser(bus sinty.Bus, path String, $done fn(Option<AccountUser>) void) void
```

### `FetchCalendar`

Fetches a complete event snapshot. Errors preserve the mirror.

```foundation
fn FetchCalendar(account sinty.Variant, remote CalendarRemote) Result<col.Vec<CalendarItem>, CalendarSyncError>
```

### `FetchCover`

Fetches a remote cover, an http or https address, into the cache;
tells whether the cache now holds it. Run it off the main loop.

```foundation
task FetchCover($url String) bool
```

### `FetchFirmwareToCache`

Downloads an address, or copies a local file, into the firmware cache
and returns its path; it blocks, so call it from a worker.

```foundation
fn FetchFirmwareToCache(uri String) Result<String, String>
```

### `FetchStreamingImage`

Returns the cached image path after a bounded download.

```foundation
task FetchStreamingImage($url String) String
```

### `FindAccountUserById`

Finds the object path of a user by user id.

```foundation
fn FindAccountUserById(bus sinty.Bus, id i64, $done fn(String, String) void) void
```

### `FindAccountUserByName`

Finds the object path of a user by login name.

Done gets the path, or an empty path and the error.

```foundation
fn FindAccountUserByName(bus sinty.Bus, name String, $done fn(String, String) void) void
```

### `FirewallManagerDefault`

FirewallManager.get_default.

```foundation
fn FirewallManagerDefault() FirewallManager
```

### `FirmwareCacheDirectory`

Returns the directory that keeps firmware downloads.

```foundation
fn FirmwareCacheDirectory() String
```

### `FirmwareCachePath`

Returns where a download of an address is kept in the cache.

```foundation
fn FirmwareCachePath(uri String) String
```

### `FirmwareDeviceOf`

Reads a device from an a{sv} dictionary of fwupd.

```foundation
fn FirmwareDeviceOf(values sinty.Variant) FirmwareDevice
```

### `FirmwareDevices`

Lists the devices fwupd knows with their releases on offer, those with
an update first; it blocks, so call it from a worker.

```foundation
fn FirmwareDevices(bus sinty.Bus) Result<col.Vec<FirmwareDevice>, String>
```

### `FirmwareHistory`

Lists the firmware updates done, newest first; it blocks.

```foundation
fn FirmwareHistory(bus sinty.Bus) Result<col.Vec<UpdateHistoryEntry>, String>
```

### `FirmwareHistoryEntry`

Turns one fwupd history dictionary into a history entry.

```foundation
fn FirmwareHistoryEntry(values sinty.Variant) UpdateHistoryEntry
```

### `FirmwareReleaseOf`

Reads a release from an a{sv} dictionary of fwupd.

```foundation
fn FirmwareReleaseOf(values sinty.Variant) FirmwareRelease
```

### `FirmwareRemoteOf`

Reads a remote from an a{sv} dictionary of fwupd.

```foundation
fn FirmwareRemoteOf(values sinty.Variant) FirmwareRemote
```

### `FirmwareRemotes`

Lists the sources of firmware metadata; it blocks.

```foundation
fn FirmwareRemotes(bus sinty.Bus) Result<col.Vec<FirmwareRemote>, String>
```

### `FirmwareSecurityAttrs`

Lists the host security attributes; it blocks.

```foundation
fn FirmwareSecurityAttrs(bus sinty.Bus) Result<col.Vec<SecurityAttr>, String>
```

### `FirmwareServicePresent`

Tells whether fwupd runs or can be started on the system bus.

```foundation
fn FirmwareServicePresent(bus sinty.Bus) bool
```

### `ForgetCar`

Forgets a car; returns an empty text or the error.

```foundation
fn ForgetCar(bus sinty.Bus, address String) String
```

### `ForgetCarRadio`

Forgets a paired radio; returns an empty text or the error.

```foundation
fn ForgetCarRadio(bus sinty.Bus, fingerprint String) String
```

### `FormatDistance`

Formats a distance in metres as "120 m" or "1.4 km".

```foundation
fn FormatDistance(meters f64) String
```

### `GameModeManagerDefault`

Returns the game mode manager of the process, probed on first use.

```foundation
fn GameModeManagerDefault() GameModeManager
```

### `GetAllProperties`

Reads every property of an interface as an a{sv} dictionary.

```foundation
fn GetAllProperties(bus sinty.Bus, remote Remote, $done fn(Option<sinty.Variant>) void) void
```

### `GetProperty`

Reads one property, unboxed.

```foundation
fn GetProperty(bus sinty.Bus, remote Remote, property String, $done fn(Option<sinty.Variant>) void) void
```

### `HandsFreeCallActive`

Tells whether a Bluetooth headset microphone is open, which means a
call runs when there is no modem: the audio sources include a
bluez_input one.

```foundation
fn HandsFreeCallActive(sourceNames texts.List) bool
```

### `HangUpVoice`

Ends the selected call.

```foundation
fn HangUpVoice(bus sinty.Bus, path String, $done fn(String) void) void
```

### `HapticKeyPress`

Plays the haptic tick of a key press when the user wants one.

```foundation
fn HapticKeyPress() void
```

### `HapticsDefault`

Returns the shared haptics.

```foundation
fn HapticsDefault() Haptics
```

### `HomeBridges`

Lists the bridges.

```foundation
fn HomeBridges(bus sinty.Bus) own collections.Queue<HomeBridge>
```

### `HomeDeviceKindOf`

Reads a device kind the hub names.

```foundation
fn HomeDeviceKindOf(id String) HomeDeviceKind
```

### `HomeHubActivateScene`

Singularity.Home.Hub.activate_scene.

```foundation
fn HomeHubActivateScene(self HomeHub, scene HomeScene, $done fn(String) void) void
```

### `HomeHubAddBridge`

Singularity.Home.Hub.add_bridge.

```foundation
fn HomeHubAddBridge(self HomeHub, kind String, address String, token String, $done fn(Result<String, String>) void) void
```

### `HomeHubAvailable`

```foundation
fn HomeHubAvailable(self HomeHub) bool
```

### `HomeHubCommission`

Singularity.Home.Hub.commission.

```foundation
fn HomeHubCommission(self HomeHub, bridge String, code String, $done fn(String) void) void
```

### `HomeHubDefault`

Singularity.Home.Hub.get_default.

```foundation
fn HomeHubDefault() HomeHub
```

### `HomeHubDevice`

Singularity.Home.Hub.device.

```foundation
fn HomeHubDevice(self HomeHub, id String) Option<HomeDevice>
```

### `HomeHubDevices`

```foundation
fn HomeHubDevices(self HomeHub) col.Vec<HomeDevice>
```

### `HomeHubDisconnectChanged`

```foundation
fn HomeHubDisconnectChanged(self HomeHub, id i32) void
```

### `HomeHubDisconnectDoorbell`

```foundation
fn HomeHubDisconnectDoorbell(self HomeHub, id i32) void
```

### `HomeHubDoorFor`

Singularity.Home.Hub.door_for.

```foundation
fn HomeHubDoorFor(self HomeHub, camera Option<HomeDevice>) Option<HomeDevice>
```

### `HomeHubFirstOf`

Singularity.Home.Hub.first_of.

```foundation
fn HomeHubFirstOf(self HomeHub, kind HomeDeviceKind) Option<HomeDevice>
```

### `HomeHubInRoom`

Singularity.Home.Hub.in_room.

```foundation
fn HomeHubInRoom(self HomeHub, room String) col.Vec<HomeDevice>
```

### `HomeHubListBridges`

Singularity.Home.Hub.list_bridges.

```foundation
fn HomeHubListBridges(self HomeHub, $done fn(Result<col.Vec<HomeBridge>, String>) void) void
```

### `HomeHubMoveDevice`

Singularity.Home.Hub.move_device.

```foundation
fn HomeHubMoveDevice(self HomeHub, device HomeDevice, room String, $done fn(String) void) void
```

### `HomeHubOnChanged`

```foundation
fn HomeHubOnChanged(self HomeHub, $handler fn() void) i32
```

### `HomeHubOnDoorbell`

```foundation
fn HomeHubOnDoorbell(self HomeHub, $handler fn(Option<HomeDevice>, String) void) i32
```

### `HomeHubRemote`

Returns the address of the home hub on the system bus.

```foundation
fn HomeHubRemote() Remote
```

### `HomeHubRemoveBridge`

Singularity.Home.Hub.remove_bridge.

```foundation
fn HomeHubRemoveBridge(self HomeHub, id String, $done fn(String) void) void
```

### `HomeHubRooms`

```foundation
fn HomeHubRooms(self HomeHub) col.Vec<HomeRoom>
```

### `HomeHubScenes`

```foundation
fn HomeHubScenes(self HomeHub) col.Vec<HomeScene>
```

### `HomeHubSetDevice`

Singularity.Home.Hub.set_device.

```foundation
fn HomeHubSetDevice(self HomeHub, device HomeDevice, attrs sinty.Variant, $done fn(String) void) void
```

### `HomeHubToggle`

Singularity.Home.Hub.toggle.

```foundation
fn HomeHubToggle(self HomeHub, device HomeDevice, $done fn(String) void) void
```

### `HomeStateOf`

Reads a GetState reply, (a(ss)a(ssssa{sv})a(sss)).

```foundation
fn HomeStateOf(reply sinty.Variant) own HomeState
```

### `HostDisplayName`

Returns the name a computer shows: the pretty name, else the host name.

```foundation
fn HostDisplayName(pretty String, hostname String) String
```

### `HostSharedFolder`

Starts to share a folder from here; Invite then says with whom. An empty title is the name of the folder.

```foundation
fn HostSharedFolder(folder String, readOnly bool, title String) SharedFolder
```

### `HostnameBackendChoice`

Reads the Backend choice of the [Hostname] group of sharing.conf.

Looks in the system configuration directories, then in the extra one.

```foundation
fn HostnameBackendChoice(extraDirectory String) String
```

### `HostnameRemote`

Returns the address of systemd-hostnamed on the system bus.

```foundation
fn HostnameRemote() Remote
```

### `HsiHasRuntimeIssue`

Tells whether a host security id reports a runtime issue, a ! after
the level.

```foundation
fn HsiHasRuntimeIssue(hostSecurityId String) bool
```

### `HsiLevel`

Returns the HSI level of a host security id such as HSI:2!, or -1.

```foundation
fn HsiLevel(hostSecurityId String) i32
```

### `HttpRead`

Fetches an address with GET and reads at most limit bytes of the body.
Blocks: call it from a worker. Returns the transport error as text.

```foundation
fn HttpRead(url String, accept String, agent String, timeoutSeconds u32, limit u64) Result<HttpReply, String>
```

### `HubAccountKindOf`

Reads an account kind key; unknown keys are voicemail.

```foundation
fn HubAccountKindOf(key String) HubAccountKind
```

### `HubAccountOf`

Reads an account from an a{sv} dictionary; none without an id.

```foundation
fn HubAccountOf(value sinty.Variant) Option<HubAccount>
```

### `HubActionName`

Returns the action name apps install to receive hub actions.

```foundation
fn HubActionName() String
```

### `HubActionOf`

Reads an encoded action; none without an id and a label field.

```foundation
fn HubActionOf(spec String) Option<HubAction>
```

### `HubAppAddress`

Returns the bus name and object path of an app id.

```foundation
fn HubAppAddress(appId String) texts.List
```

### `HubBusName`

Returns the bus name of the hub.

```foundation
fn HubBusName() String
```

### `HubItemKindOf`

Reads an item kind key; unknown keys are notifications.

```foundation
fn HubItemKindOf(key String) HubItemKind
```

### `HubItemOf`

Reads an item from an a{sv} dictionary; none without id or account.

```foundation
fn HubItemOf(value sinty.Variant) Option<HubItem>
```

### `IcalUtc`

Formats a time as an iCalendar UTC date-time.

```foundation
fn IcalUtc(moment gio.DateTime) String
```

### `ImportCarCertificate`

Installs a certificate and its key; returns an empty text or the error.

```foundation
fn ImportCarCertificate(bus sinty.Bus, certificate String, key String) String
```

### `ImportColorProfile`

Imports a profile file into the user directory and registers it with
the backend; nothing when the file is not a display profile.

```foundation
fn ImportColorProfile(bus sinty.Bus, backend ColorBackend, source String) Option<system.ColorProfile>
```

### `InstallFirmware`

Downloads a release, checks it and installs it on a device. It blocks.

```foundation
fn InstallFirmware(bus sinty.Bus, device FirmwareDevice, release FirmwareRelease) Result<void, String>
```

### `InstallHubAction`

Lets the hub act on the items of an application; the handler gets the account, the item id and the action name.

```foundation
fn InstallHubAction(application sinty.Application, $handler fn(String, String, String) void) void
```

### `Int32Of`

Returns an i32 property of an a{sv} dictionary, or a fallback.

```foundation
fn Int32Of(properties sinty.Variant, key String, fallback i32) i32
```

### `Int64Of`

Returns an i64 property of an a{sv} dictionary, or a fallback.

```foundation
fn Int64Of(properties sinty.Variant, key String, fallback i64) i64
```

### `IntsOf`

Returns an "ai" property of an a{sv} dictionary, or an empty list.

```foundation
fn IntsOf(properties sinty.Variant, key String) Ints
```

### `IsKeptOffline`

Tells whether a file or folder of a drive is kept offline.

```foundation
fn IsKeptOffline(path String) bool
```

### `JoinSharedFolder`

Opens a folder another person shares.

```foundation
fn JoinSharedFolder(session String, title String, snapshot String, role String, from String) SharedFolder
```

### `KbdBrightnessManagerDefault`

Returns the keyboard backlight manager of the process.

```foundation
fn KbdBrightnessManagerDefault() KbdBrightnessManager
```

### `KeyHapticsEnabled`

Tells whether keys give haptic feedback, as the desktop settings say.

```foundation
fn KeyHapticsEnabled() bool
```

### `KeyboardLayoutsDefault`

Returns the shared keyboard layouts.

```foundation
fn KeyboardLayoutsDefault() KeyboardLayouts
```

### `KeyboardLayoutsShortLabel`

Returns the upper-case short label of a layout id such as us+intl.

```foundation
fn KeyboardLayoutsShortLabel(id String) String
```

### `KnownSecurityExplanation`

Returns why a known host security attribute matters, or an empty text.

```foundation
fn KnownSecurityExplanation(id String) String
```

### `KnownSecurityTitle`

Returns the title of a known host security attribute, or an empty
text.

```foundation
fn KnownSecurityTitle(id String) String
```

### `LastLinkAccess`

The access of the last link.

```foundation
fn LastLinkAccess() LinkAccess
```

### `LastLinkAccount`

The account the last link was made with.

```foundation
fn LastLinkAccount() String
```

### `LastPrivacyUsage`

Returns the last time an app used a kind of access, or 0.

```foundation
fn LastPrivacyUsage(path String, appId String, category String) i64
```

### `LaunchInTerminal`

Launches a command through the desktop's default terminal.

```foundation
fn LaunchInTerminal(command String) bool
```

### `LeaseKindFromId`

Reads a stored lease kind name.

```foundation
fn LeaseKindFromId(id String) LeaseKind
```

### `LeaseKindLabel`

Names a lease kind for people.

```foundation
fn LeaseKindLabel(kind LeaseKind) String
```

### `LeaseKindToId`

Returns the stored name of a lease kind.

```foundation
fn LeaseKindToId(kind LeaseKind) String
```

### `LeaveOrganization`

Removes the device from its organization, as EnrollOrganization reports.

```foundation
fn LeaveOrganization(bus sinty.Bus, $done fn(Option<OrganizationProblem>, String) void) void
```

### `LinkAccessFromId`

The access a name of the settings stands for; anything unknown only lets people look.

```foundation
fn LinkAccessFromId(id String) LinkAccess
```

### `LinkAccessId`

The name of an access in the settings.

```foundation
fn LinkAccessId(access LinkAccess) String
```

### `LinkAccessLabel`

The name of an access for the person.

```foundation
fn LinkAccessLabel(access LinkAccess) String
```

### `LinkAccounts`

The accounts that keep files and can make links.

```foundation
fn LinkAccounts() col.Vec<LinkSharing>
```

### `LinkCloudLocation`

Makes a link to a file that is already online and gives it back on the thread of the interface.

```foundation
fn LinkCloudLocation(location CloudLocation, access LinkAccess, expires Option<gio.DateTime>, $done fn(Result<SharedLink, CloudError>) void) void
```

### `LinkSharingForAccount`

The link service of an account the interface knows, or nothing when the account cannot make links.

```foundation
fn LinkSharingForAccount(accountId String) Option<LinkSharing>
```

### `ListAccountUsers`

Lists the object paths of the cached users.

```foundation
fn ListAccountUsers(bus sinty.Bus, $done fn(texts.List) void) void
```

### `ListColorProfiles`

Lists the display profiles of a backend, sorted by title.

```foundation
fn ListColorProfiles(bus sinty.Bus, backend ColorBackend) own collections.Queue<system.ColorProfile>
```

### `ListPermissionIds`

Lists the ids of a table; done gets nothing when the store is absent.

```foundation
fn ListPermissionIds(bus sinty.Bus, table String, $done fn(Option<texts.List>) void) void
```

### `ListRemoteFolder`

Lists a folder of the network, such as "smb://" or "sftp://host/folder", through the virtual file system service. The callback gets
the entries, or what went wrong; servers that need to be mounted first are not mounted here.

```foundation
fn ListRemoteFolder(address String, $done fn(col.Vec<RemoteEntry>, String) void) void
```

### `LoadAccountContacts`

Reads the vCards of every account that shares its contacts, then refreshes them from the servers.

```foundation
fn LoadAccountContacts($done fn(texts.List) void) void
```

### `LoadGrants`

Lists the grants of a category; store categories read the portal
permission store on the session bus.

```foundation
fn LoadGrants(bus sinty.Bus, category PrivacyCategory) own collections.Queue<Grant>
```

### `LocalHostName`

Returns the host name of the machine as the kernel knows it.

```foundation
fn LocalHostName() String
```

### `LocalHostnameState`

The names this computer has without hostnamed.

```foundation
fn LocalHostnameState() HostnameState
```

### `LocaleManagerEffectiveKeyboardLayout`

Returns the keyboard layout in use as Before and its variant as After.

```foundation
fn LocaleManagerEffectiveKeyboardLayout(settings gio.Settings) texts.Halves
```

### `LocaleManagerKeyboardLayoutsFor`

Returns the keyboard layouts that suit a locale, ending with us.

```foundation
fn LocaleManagerKeyboardLayoutsFor(locale String) texts.List
```

### `LocaleRemote`

Returns the address of systemd-localed on the system bus.

```foundation
fn LocaleRemote() Remote
```

### `LocateCloudFile`

Where the file of a local path lives online, or nothing for an ordinary file.

```foundation
fn LocateCloudFile(path String) Option<CloudLocation>
```

### `LocateForNightLight`

Asks GeoClue for the position, for the sun schedule.

Done runs once, when a position arrives; nothing runs when GeoClue does
not answer within 30 seconds or the user turned location off.

```foundation
fn LocateForNightLight(bus sinty.Bus, $done fn(SunPlace) void) own LocationRequest
```

### `LocationAllowed`

Tells whether the user lets the desktop use the location.

```foundation
fn LocationAllowed() bool
```

### `LockOnSuspend`

Tells whether the screen locks before the machine suspends.

```foundation
fn LockOnSuspend() bool
```

### `LoginManagerName`

Names the init that runs login sessions: logind or elogind.

```foundation
fn LoginManagerName() String
```

### `LoginManagerRemote`

Returns the address of the login manager on the system bus.

```foundation
fn LoginManagerRemote() Remote
```

### `LookupPermissions`

Reads the app entries of an id of a table.

```foundation
fn LookupPermissions(bus sinty.Bus, table String, id String, $done fn($Option<own collections.Queue<PermissionEntry>>) void) void
```

### `ManagedPolicyDefault`

Returns the policy of the device, read from the file the environment
names or the default one, and followed for good.

```foundation
fn ManagedPolicyDefault() ManagedPolicy
```

### `ManagedPolicyDefaultPath`

Returns the policy file an organization installs on a managed device.

```foundation
fn ManagedPolicyDefaultPath() String
```

### `ManagedPolicyEnv`

Returns the variable that points the policy at another file.

```foundation
fn ManagedPolicyEnv() String
```

### `MarkupToText`

Turns the AppStream markup of release notes into plain text: list items
become bullet lines, paragraphs are kept apart by one empty line.

```foundation
fn MarkupToText(markup String) String
```

### `MediaPlayerAppId`

Reads the desktop entry a media player names.

```foundation
fn MediaPlayerAppId(bus sinty.Bus, name String) String
```

### `MediaPlayerRemote`

Returns the address of the player interface of a media player.

```foundation
fn MediaPlayerRemote(name String) Remote
```

### `MicrophoneClientsDefault`

Returns the process wide microphone users.

```foundation
fn MicrophoneClientsDefault() MicrophoneClients
```

### `MicrophoneClientsQuery`

Returns every microphone user: the local ones first, then the apps
PipeWire reports. Blocks on the PipeWire graph; run it off the UI thread.

```foundation
fn MicrophoneClientsQuery() col.Vec<system.CameraClient>
```

### `MobileNetworkDefault`

MobileNetwork.get_default.

```foundation
fn MobileNetworkDefault() MobileNetwork
```

### `MobileNetworkEsimSlot`

MobileNetwork.ESIM_SLOT.

```foundation
fn MobileNetworkEsimSlot() u32
```

### `MobileNetworkSimSlot`

MobileNetwork.SIM_SLOT.

```foundation
fn MobileNetworkSimSlot() u32
```

### `ModemErrorText`

Explains a modem error to the user.

```foundation
fn ModemErrorText(message String) String
```

### `ModemErrorToast`

Makes the toast of a modem error. When a Settings page fixes it, the toast stays ten seconds and its
Settings button posts code; the page is ModemSettingsPage of the message.

```foundation
fn ModemErrorToast(message String, code u64) sinty.Toast
```

### `ModemProblemOf`

Sorts a modem D-Bus error message by what the user can do about it.

```foundation
fn ModemProblemOf(message String) ModemProblem
```

### `ModemSettingsPage`

Returns the Settings page that fixes a modem error, or an empty text.

```foundation
fn ModemSettingsPage(message String) String
```

### `MountVolumeAsking`

Mounts a volume, asking for its passphrase when none is kept. The callback gets the mount point or what went wrong; it is not
called when the person gives up.

```foundation
fn MountVolumeAsking(volume Volume, parent Option<sit.Window>, $done fn(String, String) void) void
```

### `MoveHomeDevice`

Moves a device to a room.

```foundation
fn MoveHomeDevice(bus sinty.Bus, device HomeDevice, room String) String
```

### `MuteVoice`

Changes microphone mute on supported calls.

```foundation
fn MuteVoice(bus sinty.Bus, path String, muted bool, $done fn(String) void) void
```

### `NavigationRemote`

Returns the address of the Sinty Desktop navigation status service.

```foundation
fn NavigationRemote() Remote
```

### `NavigationStatusDefault`

NavigationStatus.get_default.

```foundation
fn NavigationStatusDefault() NavigationStatus
```

### `NavigationStatusFormatDistance`

NavigationStatus.format_distance.

```foundation
fn NavigationStatusFormatDistance(meters f64) String
```

### `NearbyAppDesktopId`

Returns the desktop file id of the nearby devices app.

```foundation
fn NearbyAppDesktopId() String
```

### `NearbyAppInstalled`

Tells whether the nearby devices app is installed.

```foundation
fn NearbyAppInstalled() bool
```

### `NearbyBusName`

Returns the bus name of the nearby devices service.

```foundation
fn NearbyBusName() String
```

### `NearbyClientDefault`

Returns the client of the nearby devices service of the session,
following the service from the first call on.

```foundation
fn NearbyClientDefault() NearbyClient
```

### `NearbyDeviceOf`

Reads a device out of a dictionary the service sends; name, kind and icon
are kept when the dictionary leaves them out.

```foundation
fn NearbyDeviceOf(dict sinty.Variant, name String, kind String, icon String) NearbyDevice
```

### `NearbyFeatureDescription`

Returns what a feature does.

```foundation
fn NearbyFeatureDescription(plugin String) String
```

### `NearbyFeatureTitle`

Returns the title of a feature.

```foundation
fn NearbyFeatureTitle(plugin String) String
```

### `NearbyFlagOf`

Returns the boolean of a dictionary entry, false when absent.

```foundation
fn NearbyFlagOf(dict sinty.Variant, key String) bool
```

### `NearbyIntOf`

Returns a 32 or 64 bit integer entry of a dictionary, 0 when absent.

```foundation
fn NearbyIntOf(dict sinty.Variant, key String) i64
```

### `NearbyInterface`

Returns the interface of the nearby devices service.

```foundation
fn NearbyInterface() String
```

### `NearbyObjectPath`

Returns the object path of the nearby devices service.

```foundation
fn NearbyObjectPath() String
```

### `NearbyPlugins`

Returns the features a paired device can offer, in settings order.

```foundation
fn NearbyPlugins() texts.List
```

### `NearbyTextOf`

Returns the text of a dictionary entry, or a fallback.

```foundation
fn NearbyTextOf(dict sinty.Variant, key String, fallback String) String
```

### `NearbyVisibilities`

Returns the visibility modes, from the most private.

```foundation
fn NearbyVisibilities() texts.List
```

### `NearbyVisibilityDetail`

Returns what a visibility mode lets others do.

```foundation
fn NearbyVisibilityDetail(mode String) String
```

### `NearbyVisibilityLabel`

Returns the name of a visibility mode.

```foundation
fn NearbyVisibilityLabel(mode String) String
```

### `NewAccountUser`

NewAccountUser: an empty user, for callers that fill it from a lookup.

```foundation
fn NewAccountUser() AccountUser
```

### `NewCall`

new Telephony.Call(path).

```foundation
fn NewCall(path String) Call
```

### `NewCallMonitor`

Returns a call monitor; without oFono modems it follows the audio inputs.

```foundation
fn NewCallMonitor() CallMonitor
```

### `NewCollabDocument`

Creates an empty shared document.

```foundation
fn NewCollabDocument() CollabDocument
```

### `NewCollabFileShare`

Creates a share that sends its messages with a function.

```foundation
fn NewCollabFileShare($whisper fn(String) void) CollabFileShare
```

