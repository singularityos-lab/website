---
title: sinty.services part 4 of 5
description: Public Foundation API of sinty.services, part 4 of 5, generated from the .fn sources.
sidebar:
  order: 47.666666666666664
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/services).

Part 4 of 5 of the sinty.services reference (250 declarations).

- [Package overview](/developer/reference/libsinty/sinty-services/)
- [Previous part](/developer/reference/libsinty/sinty-services-part-03/)
- [Next part](/developer/reference/libsinty/sinty-services-part-05/)

## Functions

### `NewCollabPlayTogether`

Creates a session to play a kind of media with others.

```foundation
fn NewCollabPlayTogether(kind String, title String, hosting bool) CollabPlayTogether
```

### `NewCollabRecord`

Creates a record without parts.

```foundation
fn NewCollabRecord() CollabRecord
```

### `NewCollabSession`

Creates a session, not live yet, that shares a model under a kind and a title.

```foundation
fn NewCollabSession(kind String, title String, model CollabShared) CollabSession
```

### `NewCollabText`

Creates a shared text that starts with some content.

```foundation
fn NewCollabText(initial String) CollabText
```

### `NewCollabTextBinding`

Binds a shared text to how an app reads and writes its own; the setter also gets who changed it.

```foundation
fn NewCollabTextBinding(model CollabText, $getter fn() String, $setter fn(String, String) void) CollabTextBinding
```

### `NewCollabUnitsBinding`

Binds a shared document to the items of an app; the setter gets the items others changed or removed and who did.

```foundation
fn NewCollabUnitsBinding(model CollabDocument, $getter fn() col.Map<String>, $setter fn(col.Map<Option<String>>, String) void) CollabUnitsBinding
```

### `NewComponent`

Makes an empty component with an upper case name.

```foundation
fn NewComponent(name String) Component
```

### `NewContentLine`

Makes a line with an upper case name.

```foundation
fn NewContentLine(name String, value String) ContentLine
```

### `NewDownloadProgress`

Creates a counter with an unknown total.

```foundation
fn NewDownloadProgress() DownloadProgress
```

### `NewGameMode`

Returns game mode over a session and a system bus, probed once.

```foundation
fn NewGameMode(session sinty.Bus, systemBus Option<sinty.Bus>) GameMode
```

### `NewHubItem`

Returns a new unread item.

```foundation
fn NewHubItem(account String, id String, kind HubItemKind) HubItem
```

### `NewInts`

Returns an empty list of i32 values.

```foundation
fn NewInts() Ints
```

### `NewLocaleManager`

Returns a locale manager connected to systemd-localed.

```foundation
fn NewLocaleManager() LocaleManager
```

### `NewNearbyVisibilityRow`

Creates the row, following the visibility of this device.

```foundation
fn NewNearbyVisibilityRow() NearbyVisibilityRow
```

### `NewPowerManager`

Returns a power manager that reads the display device and follows it.

```foundation
fn NewPowerManager() PowerManager
```

### `NewRemote`

Makes the address of an interface of an object.

```foundation
fn NewRemote(name String, path String, iface String) Remote
```

### `NewUtilizationMonitor`

Returns a stopped monitor of the machine; Release drops it once it is
no longer used.

```foundation
fn NewUtilizationMonitor() UtilizationMonitor
```

### `NextKeyboardLayout`

Returns the layout after the one in use, wrapping around.

```foundation
fn NextKeyboardLayout() String
```

### `NightLightFromKey`

Names the setting that holds the start of the night.

```foundation
fn NightLightFromKey() String
```

### `NightLightManagerDefault`

Returns the night light manager of the process.

```foundation
fn NightLightManagerDefault() NightLightManager
```

### `NightLightNeedsSun`

Tells whether the sun schedule has to be brought up to date.

```foundation
fn NightLightNeedsSun() bool
```

### `NightLightToKey`

Names the setting that holds the end of the night.

```foundation
fn NightLightToKey() String
```

### `NoCarLink`

Returns the state before the service answers.

```foundation
fn NoCarLink() CarLinkState
```

### `NoNavigation`

Returns an idle navigation state.

```foundation
fn NoNavigation() NavigationState
```

### `NoOrganization`

Returns the state of a device without management.

```foundation
fn NoOrganization() OrganizationState
```

### `NoPowerState`

Returns the state shown when UPower does not answer.

```foundation
fn NoPowerState() PowerState
```

### `NothingPlaying`

Returns the state when no player is followed.

```foundation
fn NothingPlaying() NowPlaying
```

### `NowPlayingCacheDefault`

Returns the cache every view shares, starting it on first use.

```foundation
fn NowPlayingCacheDefault() NowPlayingCache
```

### `NowPlayingOf`

Reads the player properties, an a{sv}, into what is playing.

```foundation
fn NowPlayingOf(player String, appId String, values sinty.Variant) NowPlaying
```

### `OfonoCallCount`

Counts the voice calls oFono reports across all modems.

```foundation
fn OfonoCallCount(bus sinty.Bus) i32
```

### `OfonoHasModems`

Tells whether oFono runs on the system bus with at least one modem.

```foundation
fn OfonoHasModems(bus sinty.Bus) bool
```

### `OnSharedFolderAdded`

Adds a handler called when a folder starts to be shared.

```foundation
fn OnSharedFolderAdded($handler fn(SharedFolder) void) i32
```

### `OnSharedFolderRemoved`

Adds a handler called when a folder is no longer shared; the folder still answers during the call.

```foundation
fn OnSharedFolderRemoved($handler fn(SharedFolder) void) i32
```

### `OpenCloudFile`

Asks for a file in an online account and gives its downloaded copy, or nothing when the person cancels. Kinds
holds the media types to show besides folders; an empty list shows every file.

```foundation
fn OpenCloudFile(parent sit.IsWindow, kinds texts.List, $done fn(Option<CloudFile>) void) void
```

### `OpenNearbyApp`

Opens the nearby devices app on a device and page, or the settings when
the app is not installed; empty texts open the app as it is.

```foundation
fn OpenNearbyApp(deviceId String, page String) void
```

### `OpenNearbySettings`

Opens the connected devices page of the desktop settings.

```foundation
fn OpenNearbySettings() void
```

### `OpenSettingsPage`

Asks the desktop shell to open a Settings page.

```foundation
fn OpenSettingsPage(bus sinty.Bus, page String) void
```

### `OpenUDisks`

Opens a live view of UDisks2. Done gets the view, or what went wrong when there is no system bus.

```foundation
fn OpenUDisks($done fn(Option<UDisksClient>, String) void) void
```

### `OrganizationProblemOf`

Sorts an agent error into a problem.

```foundation
fn OrganizationProblemOf(failure String) OrganizationProblem
```

### `OrganizationRemote`

Returns the address of the device management agent on the system bus.

```foundation
fn OrganizationRemote() Remote
```

### `PackageFromId`

Reads a PackageKit package id, name;version;arch;data.

```foundation
fn PackageFromId(packageId String, summary String, security bool) UpdatePackage
```

### `PackageKitHistoryEntry`

Turns one PackageKit old transaction into a history entry.

```foundation
fn PackageKitHistoryEntry(timespec String, succeeded bool, role u32, data String) UpdateHistoryEntry
```

### `ParseBackgroundApps`

Reads the apps of an aa{sv} BackgroundApps value, skipping those
without an app id.

```foundation
fn ParseBackgroundApps(list sinty.Variant) own collections.Queue<BackgroundApp>
```

### `ParseCloudMount`

Reads a drive from the dictionary the mount service lists.

```foundation
fn ParseCloudMount(values sinty.Variant) CloudMount
```

### `ParsePermissions`

Reads the entries of an a{sas} permissions value.

```foundation
fn ParsePermissions(permissions sinty.Variant) own collections.Queue<PermissionEntry>
```

### `PermissionStoreRemote`

Returns the address of the portal permission store.

```foundation
fn PermissionStoreRemote() Remote
```

### `PickMediaPlayer`

Picks the media player to follow: the first that plays, else the first
one on the bus; an empty text when there is none.

```foundation
fn PickMediaPlayer(bus sinty.Bus) String
```

### `PolicyKioskApp`

Returns the key with the app a kiosk runs.

```foundation
fn PolicyKioskApp() String
```

### `PolicyScreenLockAfter`

Returns the key with the longest screen lock delay allowed, in seconds.

```foundation
fn PolicyScreenLockAfter() String
```

### `PolicySigninNoticeText`

Returns the key with the text of the sign-in notice.

```foundation
fn PolicySigninNoticeText() String
```

### `PolicySigninNoticeTitle`

Returns the key with the title of the sign-in notice.

```foundation
fn PolicySigninNoticeTitle() String
```

### `PolicyUpdatesDeferDays`

Returns the key with the days updates are deferred.

```foundation
fn PolicyUpdatesDeferDays() String
```

### `PolicyUpdatesWindow`

Returns the key with the window updates are installed in.

```foundation
fn PolicyUpdatesWindow() String
```

### `PolicyUsbStorage`

Returns the key that allows or blocks USB storage.

```foundation
fn PolicyUsbStorage() String
```

### `PortalAutostartApp`

Returns the app an autostart entry was made for by a portal, or an
empty text.

```foundation
fn PortalAutostartApp(file keyfile.KeyFile) String
```

### `PowerActionsDefault`

Returns the shared power actions, resolving the backend on first use.

```foundation
fn PowerActionsDefault() PowerActions
```

### `PowerActionsLockOnSuspend`

Tells whether the screen locks before the machine suspends.

```foundation
fn PowerActionsLockOnSuspend() bool
```

### `PowerConfigValue`

Reads a value of singularity/power.conf.

```foundation
fn PowerConfigValue(group String, key String, fallback String) String
```

### `PowerProfilesBackend`

Returns the address of a power profiles daemon: 0 is the current
UPower name, 1 the older net.hadess one.

```foundation
fn PowerProfilesBackend(index usize) Remote
```

### `PowerProfilesManagerDefault`

Returns the power profiles manager of the process, started on first
use.

```foundation
fn PowerProfilesManagerDefault() PowerProfilesManager
```

### `PowerStateOf`

Reads a power state out of the display device properties.

```foundation
fn PowerStateOf(values sinty.Variant) PowerState
```

### `PrivacyCategories`

Lists the categories in the order the privacy page shows them.

```foundation
fn PrivacyCategories() [9]PrivacyCategory
```

### `PrivacyLeasesCategoryFor`

Returns the privacy category of a permission store entry, or "".

```foundation
fn PrivacyLeasesCategoryFor(table String, id String) String
```

### `PrivacyLeasesGrant`

Replaces the lease of an app for a category; Always drops it.

```foundation
fn PrivacyLeasesGrant(appId String, category String, kind LeaseKind) void
```

### `PrivacyLeasesLoad`

Reads the stored leases.

```foundation
fn PrivacyLeasesLoad() col.Vec<PrivacyLease>
```

### `PrivacyLeasesPath`

Returns where the leases are stored.

```foundation
fn PrivacyLeasesPath() String
```

### `PrivacyLeasesSave`

Stores the leases.

```foundation
fn PrivacyLeasesSave(leases col.Vec<PrivacyLease>) void
```

### `PrivacyLeasesTableFor`

Returns the permission store table and id of a privacy category.

```foundation
fn PrivacyLeasesTableFor(category String) Option<LeaseTable>
```

### `PrivacyUsagePath`

Returns where privacy usage is recorded.

```foundation
fn PrivacyUsagePath() String
```

### `PrivacyUsageWindow`

Returns how long privacy usage is listed, a week in microseconds.

```foundation
fn PrivacyUsageWindow() i64
```

### `ProbePermissionStore`

Tells whether the permission store answers.

```foundation
fn ProbePermissionStore(bus sinty.Bus, $done fn(bool) void) void
```

### `PublishHubItem`

Publishes an item to the hub, when the hub runs.

```foundation
fn PublishHubItem(bus sinty.Bus, item HubItem) void
```

### `PushCalendarItem`

Uploads one pending edit and returns its server identity and revision.

```foundation
fn PushCalendarItem(account sinty.Variant, remote CalendarRemote, item CalendarItem) Result<CalendarItem, CalendarSyncError>
```

### `PutCollectionItem`

Creates or replaces an item locally and schedules a sync; it works offline.

```foundation
fn PutCollectionItem(remote CalendarRemote, uid String, data String) bool
```

### `QuitApp`

Asks an app to quit through its quit action; done tells whether it
answered.

```foundation
fn QuitApp(bus sinty.Bus, appId String, $done fn(bool) void) void
```

### `ReadBackgroundApps`

Reads the apps running in the background; done gets nothing when the
monitor does not answer.

```foundation
fn ReadBackgroundApps(bus sinty.Bus, $done fn($Option<own collections.Queue<BackgroundApp>>) void) void
```

### `ReadCarLink`

Reads the car link state; done gets nothing when the service is absent.

```foundation
fn ReadCarLink(bus sinty.Bus, $done fn(Option<CarLinkState>) void) void
```

### `ReadDeviceAccess`

Reads what an app was allowed for a device of the permission store.

```foundation
fn ReadDeviceAccess(bus sinty.Bus, appId String, device String, $done fn(DeviceAnswer) void) void
```

### `ReadFanChannels`

Reads the fan channels; done gets nothing when the service is absent.

```foundation
fn ReadFanChannels(bus sinty.Bus, $done fn($Option<own collections.Queue<FanControlChannel>>) void) void
```

### `ReadFirewall`

Reads the firewall state; an error when the firewall does not answer.

```foundation
fn ReadFirewall(bus sinty.Bus, backend FirewallBackend) Result<own FirewallStatus, String>
```

### `ReadFirmwareDaemon`

Reads the daemon properties; it blocks, so call it from a worker.

```foundation
fn ReadFirmwareDaemon(bus sinty.Bus) Result<FirmwareDaemon, String>
```

### `ReadHomeState`

Reads the home state; nothing when the hub does not run.

```foundation
fn ReadHomeState(bus sinty.Bus) Option<own HomeState>
```

### `ReadHostname`

Reads the computer names from hostnamed, unless sharing.conf turns the
backend off; done gets the names and whether they can change.

```foundation
fn ReadHostname(bus sinty.Bus, extraDirectory String, $done fn(HostnameState) void) void
```

### `ReadLocale`

Reads the system locale settings, such as LANG=it_IT.UTF-8.

```foundation
fn ReadLocale(bus sinty.Bus, $done fn(texts.List) void) void
```

### `ReadManagedPolicy`

Reads the text values of a policy file; an unreadable or malformed file
gives no values.

```foundation
fn ReadManagedPolicy(path String) PolicyValues
```

### `ReadNavigation`

Reads the navigation state; done gets nothing without a service.

```foundation
fn ReadNavigation(bus sinty.Bus, $done fn(Option<sinty.Variant>) void) void
```

### `ReadNightLightPlan`

Reads the night light settings and the clock into a plan.

```foundation
fn ReadNightLightPlan() NightLightPlan
```

### `ReadNowPlaying`

Reads what a media player plays; done gets nothing when it does not
answer.

```foundation
fn ReadNowPlaying(bus sinty.Bus, player String, appId String, $done fn(Option<NowPlaying>) void) void
```

### `ReadOnBattery`

Reads whether the system runs on battery; false when UPower does not
answer.

```foundation
fn ReadOnBattery(bus sinty.Bus, $done fn(bool) void) void
```

### `ReadOnBatteryNow`

Reads whether the system runs on battery with a blocking call, as
up_client_new_full followed by up_client_get_on_battery; the error when
UPower cannot be reached.

```foundation
fn ReadOnBatteryNow(bus sinty.Bus) Result<bool, String>
```

### `ReadOrganization`

Reads the management state of the device from the system bus.

```foundation
fn ReadOrganization(bus sinty.Bus, $done fn(OrganizationState) void) void
```

### `ReadPowerProfile`

Finds the power profiles daemon and reads the active profile.

```foundation
fn ReadPowerProfile(bus sinty.Bus, $done fn(PowerProfileState) void) void
```

### `ReadPowerState`

Reads the battery state of the display device.

```foundation
fn ReadPowerState(bus sinty.Bus, $done fn(PowerState) void) void
```

### `ReadRemovableUsage`

Fills in the filesystem size and free space of mounted media; this
reads the disk, so run it off the main thread.

```foundation
fn ReadRemovableUsage(media col.Vec<RemovableMedium>) col.Vec<RemovableMedium>
```

### `ReadTimedate`

Reads the clock settings; done gets nothing when timedated is absent.

```foundation
fn ReadTimedate(bus sinty.Bus, $done fn(Option<TimedateState>) void) void
```

### `ReadUDisks`

Reads every object UDisks2 exports; done gets nothing when the service
is missing or the call fails.

```foundation
fn ReadUDisks(bus sinty.Bus, $done fn(Option<UDisksObjects>) void) void
```

### `ReadUDisksSync`

Reads every object UDisks2 exports and waits for the reply; gives nothing
when the service is missing or the call fails.

```foundation
fn ReadUDisksSync(bus sinty.Bus) Option<UDisksObjects>
```

### `ReadUpdatedReply`

Reads an HTTP answer of the updated daemon: the body when the status
is 2xx, otherwise the error it names.

```foundation
fn ReadUpdatedReply(raw String) Result<String, String>
```

### `ReadVoice`

Reads the modem, current call and optional microphone state.

```foundation
fn ReadVoice(bus sinty.Bus, $done fn(VoiceState) void) void
```

### `RecentPrivacyUsage`

Lists the uses within a window before now, newest first; now 0 means
the current time.

```foundation
fn RecentPrivacyUsage(path String, now i64, window i64) own collections.Queue<UsageEntry>
```

### `RecordPrivacyUsage`

Records that an app used a kind of access at a time in microseconds,
0 meaning now; earlier records do not replace later ones.

```foundation
fn RecordPrivacyUsage(path String, appId String, category String, when i64) bool
```

### `RecordStreamingTitle`

Moves a watched title to the top of the twenty most recent titles.

```foundation
fn RecordStreamingTitle(title StreamingTitle, platformId String) void
```

### `RefreshAccountCalendars`

Requests an immediate sync for each active account.

```foundation
fn RefreshAccountCalendars() void
```

### `RefreshAccountCollections`

Discovers the collections of every followed account again and syncs them.

```foundation
fn RefreshAccountCollections(content String) void
```

### `RefreshFirmwareMetadata`

Downloads the metadata of every enabled remote and hands it to fwupd;
returns how many remotes were refreshed. It blocks.

```foundation
fn RefreshFirmwareMetadata(bus sinty.Bus) Result<i32, String>
```

### `RefreshStreaming`

Refreshes the featured catalog without discarding a usable cache on failure.

```foundation
task RefreshStreaming() bool
```

### `RegisterColorProfile`

Hands a profile file to colord; returns an empty text or the error.

```foundation
fn RegisterColorProfile(bus sinty.Bus, path String) String
```

### `RegisterHubAccount`

Registers an account with the hub, when the hub runs.

```foundation
fn RegisterHubAccount(bus sinty.Bus, account HubAccount) void
```

### `RejectCarPairing`

Refuses the radio asking to pair; returns an empty text or the error.

```foundation
fn RejectCarPairing(bus sinty.Bus) String
```

### `RememberDeviceAccess`

Remembers whether an app may use a device.

```foundation
fn RememberDeviceAccess(bus sinty.Bus, appId String, device String, allowed bool, $done fn(bool) void) void
```

### `RemoteErrorName`

Returns the D-Bus error name of a GDBus error message, or an empty text.

```foundation
fn RemoteErrorName(message String) String
```

### `RemovableMediaIn`

Lists the removable media in a UDisks2 snapshot, leaving out drives that
hold system volumes. Usage is not filled in; see ReadRemovableUsage.

```foundation
fn RemovableMediaIn(objects UDisksObjects) col.Vec<RemovableMedium>
```

### `RemovableMonitorDefault`

Returns the monitor of removable media, which follows UDisks2 from the
first call on.

```foundation
fn RemovableMonitorDefault() RemovableMonitor
```

### `RemoveCarCertificate`

Removes the installed certificate; returns an empty text or the error.

```foundation
fn RemoveCarCertificate(bus sinty.Bus) String
```

### `RemoveCollectionItem`

Deletes an item locally and schedules a sync.

```foundation
fn RemoveCollectionItem(remote CalendarRemote, uid String) bool
```

### `RemoveGrant`

Takes a grant away; tells whether it is gone.

```foundation
fn RemoveGrant(bus sinty.Bus, category PrivacyCategory, grant Grant) bool
```

### `RemoveHomeBridge`

Removes a bridge; returns an empty text or the error.

```foundation
fn RemoveHomeBridge(bus sinty.Bus, id String) String
```

### `RemoveSharedLink`

Removes a link that was made for a file already online.

```foundation
fn RemoveSharedLink(link SharedLink, $done fn(Result<void, CloudError>) void) void
```

### `ResetFanFirmware`

Gives a fan back to the firmware; done gets an empty text or the error.

```foundation
fn ResetFanFirmware(bus sinty.Bus, id String, $done fn(String) void) void
```

### `ResourceMonitorDefault`

Returns the shared resource monitor.

```foundation
fn ResourceMonitorDefault() ResourceMonitor
```

### `RevokeFirewallApp`

Closes the ports of an app; returns an empty text or the error.

```foundation
fn RevokeFirewallApp(bus sinty.Bus, backend FirewallBackend, id String) String
```

### `RunDownload`

Runs one transfer per cancellation handle, reporting back on the UI.

```foundation
fn RunDownload<T>(stop concurrent.Cancellation, counter DownloadProgress, $work transferable fn(concurrent.Cancellation, DownloadProgress) T, $done fn(T) void) bool
```

### `RunOnCloud`

Runs work with a drive on a worker thread, then gives the drive, with what it learned, and the result back on
the thread of the interface.

```foundation
fn RunOnCloud<T transferable>(drive CloudDrive, $work transferable fn(&CloudDrive) T, $done fn(CloudDrive, $T) void) bool
```

### `SafeHeadphoneVolume`

Returns the output volume in percent above which long listening on
headphones can harm hearing.

```foundation
fn SafeHeadphoneVolume() f64
```

### `SaveCloudFile`

Asks where in an online account a local file goes, uploads it and gives the uploaded file, or nothing when the
person cancels. Later saves can call SaveBack on the result.

```foundation
fn SaveCloudFile(parent sit.IsWindow, source String, suggested String, $done fn(Option<CloudFile>) void) void
```

### `ScheduleCalendarSync`

Merge repeated edits before starting the next sync.

```foundation
fn ScheduleCalendarSync(provider String) void
```

### `ScreenTargetsDefault`

Returns the screens this desktop can be shown on.

```foundation
fn ScreenTargetsDefault() ScreenTargets
```

### `SecurityAttrOf`

Reads a security attribute from an a{sv} dictionary of fwupd.

```foundation
fn SecurityAttrOf(values sinty.Variant) SecurityAttr
```

### `SelectKeyboardLayout`

Makes a layout the one in use and the first input source.

```foundation
fn SelectKeyboardLayout(id String) void
```

### `ServerHost`

Returns the host of a server address, without scheme and path.

```foundation
fn ServerHost(server String) String
```

### `ServicePresent`

Tells whether a bus name has an owner or can be started; it blocks.

```foundation
fn ServicePresent(bus sinty.Bus, name String) bool
```

### `ServicePresentAsync`

Tells done whether a bus name has an owner or can be started.

```foundation
fn ServicePresentAsync(bus sinty.Bus, name String, $done fn(bool) void) void
```

### `SessionManagerDefault`

Returns the session manager of the process.

```foundation
fn SessionManagerDefault() SessionManager
```

### `SetAccountAutomaticLogin`

Turns automatic login of a user on or off.

```foundation
fn SetAccountAutomaticLogin(bus sinty.Bus, path String, enabled bool, $done fn(String) void) void
```

### `SetAccountIconFile`

Sets the picture file of a user.

```foundation
fn SetAccountIconFile(bus sinty.Bus, path String, file String, $done fn(String) void) void
```

### `SetAccountLocked`

Locks or unlocks a user.

```foundation
fn SetAccountLocked(bus sinty.Bus, path String, locked bool, $done fn(String) void) void
```

### `SetAccountPassword`

Sets the password of a user with a hint.

```foundation
fn SetAccountPassword(bus sinty.Bus, path String, password String, hint String, $done fn(String) void) void
```

### `SetAccountRealName`

Sets the full name of a user.

```foundation
fn SetAccountRealName(bus sinty.Bus, path String, name String, $done fn(String) void) void
```

### `SetAccountType`

Makes a user standard (0) or an administrator (1).

```foundation
fn SetAccountType(bus sinty.Bus, path String, accountType i32, $done fn(String) void) void
```

### `SetAccountUserName`

Sets the login name of a user.

```foundation
fn SetAccountUserName(bus sinty.Bus, path String, name String, $done fn(String) void) void
```

### `SetBrightnessSoftwareBackend`

Sets how software dimming reaches the screen: the backend gets the
connector and the fraction of full brightness. Dimming asked for before
is passed on at once.

```foundation
fn SetBrightnessSoftwareBackend($backend fn(String, f64) void) void
```

### `SetCarAccess`

Sets what a car may read; returns an empty text or the error.

```foundation
fn SetCarAccess(bus sinty.Bus, address String, kind String, state String) String
```

### `SetCarTrustMode`

Sets the trust mode; returns an empty text or the error.

```foundation
fn SetCarTrustMode(bus sinty.Bus, mode String) String
```

### `SetChargeThreshold`

Turns the charge end threshold of a battery on or off through UPower.

Done gets an empty text or the error.

```foundation
fn SetChargeThreshold(bus sinty.Bus, batteryName String, enabled bool, $done fn(String) void) void
```

### `SetComputerName`

Sets the pretty name and the static name made from it.

Done gets an empty text or the error.

```foundation
fn SetComputerName(bus sinty.Bus, pretty String, $done fn(String) void) void
```

### `SetDesktopAccountString`

Stores a value of the current user under the com.singularity.Desktop
extension of the accounts service, where the greeter reads it.

```foundation
fn SetDesktopAccountString(bus sinty.Bus, key String, value String, $done fn(String) void) void
```

### `SetFanCurve`

Sets the curve of a fan; done gets an empty text or the error.

```foundation
fn SetFanCurve(bus sinty.Bus, id String, temps Ints, percents Ints, $done fn(String) void) void
```

### `SetFirewallEnabled`

Switches the Sinty Desktop firewall on or off; firewalld is left to the system.
Returns an empty text or the error.

```foundation
fn SetFirewallEnabled(bus sinty.Bus, backend FirewallBackend, enabled bool) String
```

### `SetFirewallProfile`

Sets the home or public profile; returns an empty text or the error.

```foundation
fn SetFirewallProfile(bus sinty.Bus, backend FirewallBackend, profile system.FirewallProfile) String
```

### `SetGrantAllowed`

Switches a store grant on or off; done tells whether the store took it.

```foundation
fn SetGrantAllowed(bus sinty.Bus, category PrivacyCategory, grant Grant, allowed bool, $done fn(bool) void) void
```

### `SetHomeDevice`

Sets attributes of a device, an a{sv}; returns an empty text or the
error.

```foundation
fn SetHomeDevice(bus sinty.Bus, id String, attributes sinty.Variant) String
```

### `SetLastLinkAccess`

```foundation
fn SetLastLinkAccess(access LinkAccess) void
```

### `SetLastLinkAccount`

```foundation
fn SetLastLinkAccount(id String) void
```

### `SetLocalRtc`

Makes the hardware clock keep local time or UTC.

```foundation
fn SetLocalRtc(bus sinty.Bus, local bool, $done fn(String) void) void
```

### `SetNightLightTemperature`

Sets the night colour temperature, kept inside the range.

```foundation
fn SetNightLightTemperature(kelvin i32) void
```

### `SetNtp`

Turns network time on or off; done gets an empty text or the error.

```foundation
fn SetNtp(bus sinty.Bus, active bool, $done fn(String) void) void
```

### `SetPermission`

Stores the values of an app for an id of a table.

```foundation
fn SetPermission(bus sinty.Bus, table String, id String, appId String, values texts.List, $done fn(bool) void) void
```

### `SetPowerProfile`

Sets the active profile; done gets an empty text or the error.

```foundation
fn SetPowerProfile(bus sinty.Bus, serviceName String, profile String, $done fn(String) void) void
```

### `SetProperty`

Writes one property; done gets an empty text or the error.

```foundation
fn SetProperty(bus sinty.Bus, remote Remote, property String, value sinty.Variant, $done fn(String) void) void
```

### `SetSessionBrightness`

Sets a backlight or LED level through the login session, which lets the
user write it without root.

Subsystem is backlight or leds; done gets an empty text or the error.

```foundation
fn SetSessionBrightness(bus sinty.Bus, subsystem String, name String, level u32, $done fn(String) void) void
```

### `SetTime`

Sets the clock to microseconds since 1970 UTC.

```foundation
fn SetTime(bus sinty.Bus, microseconds i64, $done fn(String) void) void
```

### `SetTimezone`

Sets the system time zone; done gets an empty text or the error.

```foundation
fn SetTimezone(bus sinty.Bus, zone String, $done fn(String) void) void
```

### `SettingBool`

Reads a boolean setting, or a fallback when the key is not installed.

```foundation
fn SettingBool(schema String, key String, fallback bool) bool
```

### `SettingDouble`

Reads a real setting, or a fallback when the key is not installed.

```foundation
fn SettingDouble(schema String, key String, fallback f64) f64
```

### `SettingInt`

Reads an integer setting, or a fallback when the key is not installed.

```foundation
fn SettingInt(schema String, key String, fallback i32) i32
```

### `SettingText`

Reads a text setting, or a fallback when the key is not installed.

```foundation
fn SettingText(schema String, key String, fallback String) String
```

### `SettingsToast`

Makes a toast that says text. When a Settings page is named, it stays ten seconds with a button that opens the page.

```foundation
fn SettingsToast(message String, page String) sinty.LiveToast
```

### `Share`

Opens the share sheet over a window.

```foundation
fn Share(parent sit.Window, content ShareContent) ShareSheet
```

### `ShareCloudEntry`

Opens the share sheet for a file of an online account.

```foundation
fn ShareCloudEntry(parent sit.Window, accountId String, entryId String, name String, isFolder bool) ShareSheet
```

### `ShareContentForFiles`

Content made of files, given as paths or URIs.

```foundation
fn ShareContentForFiles(files texts.List) ShareContent
```

### `ShareContentForLocation`

Content made of a file of an online account.

```foundation
fn ShareContentForLocation(location CloudLocation) ShareContent
```

### `ShareContentForText`

```foundation
fn ShareContentForText(value String, title String) ShareContent
```

### `ShareContentForUris`

```foundation
fn ShareContentForUris(uris texts.List, title String) ShareContent
```

### `ShareFile`

Makes a link to a local file and gives it back on the thread of the interface: to its copy online when it has one, else to a new copy uploaded to the account.

```foundation
fn ShareFile(path String, account Option<LinkSharing>, access LinkAccess, expires Option<gio.DateTime>, $done fn(Result<SharedFile, CloudError>) void) void
```

### `ShareFiles`

Shares files, given as paths or URIs.

```foundation
fn ShareFiles(parent sit.Window, files texts.List) ShareSheet
```

### `ShareText`

```foundation
fn ShareText(parent sit.Window, value String, title String) ShareSheet
```

### `ShareUris`

```foundation
fn ShareUris(parent sit.Window, uris texts.List, title String) ShareSheet
```

### `ShareWithoutWindow`

Opens the share sheet of an application that has no window.

```foundation
fn ShareWithoutWindow(application Option<sit.Application>, content ShareContent) ShareSheet
```

### `SharedFolderForAccount`

The live folder an account stands for.

```foundation
fn SharedFolderForAccount(account String) Option<SharedFolder>
```

### `SharedFolderHosting`

The live folder that shares a path from here.

```foundation
fn SharedFolderHosting(path String) Option<SharedFolder>
```

### `SharedFolderKind`

The kind of session a live folder uses.

```foundation
fn SharedFolderKind() String
```

### `SharedFolderMaxEntries`

The most files and folders one live folder shows.

```foundation
fn SharedFolderMaxEntries() i32
```

### `SharedFolderScan`

Reads the files of a folder as the entries of a live folder.

```foundation
fn SharedFolderScan(folder String) col.Map<String>
```

### `SharedFolders`

The folders shared live, from here and with this person.

```foundation
fn SharedFolders() col.Vec<SharedFolder>
```

### `ShellWords`

Splits a command line into words as a shell does, honouring single and
double quotes and backslashes; returns an empty list when unbalanced.

```foundation
fn ShellWords(line String) texts.List
```

### `ShouldShowMount`

Tells whether a file manager shows a mount point, given its mount options.

```foundation
fn ShouldShowMount(path String, options String) bool
```

### `SintyFirewallStatus`

Reads a Sinty Desktop firewall Status reply, (bsa(sbss)).

```foundation
fn SintyFirewallStatus(reply sinty.Variant) own FirewallStatus
```

### `SintyPowerRemote`

Returns the address of the Sinty Desktop power daemon.

```foundation
fn SintyPowerRemote() Remote
```

### `SortHistoryNewestFirst`

Sorts history entries newest first.

```foundation
fn SortHistoryNewestFirst(&entries col.Vec<UpdateHistoryEntry>) void
```

### `StartAccountCollections`

Keeps the collections of one capability (calendar, tasks or contacts) in step with the online accounts.

Every enabled account is synced at once, every five minutes and when the network comes back; subscribe with ConnectCollections.

```foundation
fn StartAccountCollections(content String) void
```

### `StaticHostName`

Turns a pretty name into a valid static host name, such as my-laptop.

```foundation
fn StaticHostName(pretty String) String
```

### `StopAccountCalendars`

Retires the active account sets and their timers.

```foundation
fn StopAccountCalendars() void
```

### `StopAccountCollections`

Retires the account sets of one capability and their timers.

```foundation
fn StopAccountCollections(content String) void
```

### `StopBackgroundApp`

Stops a background app: its quit action first, then the stop command.

Done tells whether the app was stopped.

```foundation
fn StopBackgroundApp(bus sinty.Bus, app BackgroundApp, $done fn(bool) void) void
```

### `StopWatchingDriveHealth`

Stops following the changes of a WatchDriveHealth subscription.

```foundation
fn StopWatchingDriveHealth(subscription u32) void
```

### `StoreColorProfile`

Remembers the profile of a display in the desktop settings; an empty
path forgets it.

```foundation
fn StoreColorProfile(displayKey String, path String) void
```

### `StoredColorProfile`

Returns the profile remembered for a display in the desktop settings,
or an empty text.

```foundation
fn StoredColorProfile(displayKey String) String
```

### `StreamingCached`

Loads recent watches or featured titles for the current locale.

```foundation
fn StreamingCached(history bool) col.Vec<StreamingTitle>
```

### `StreamingCatalogDefault`

Returns the catalog of films and series shared by the application.

```foundation
fn StreamingCatalogDefault() StreamingCatalog
```

### `StreamingFeatured`

Ranks installed providers first within JustWatch results.

```foundation
fn StreamingFeatured(source String, limit i32) col.Vec<StreamingTitle>
```

### `StreamingLocale`

Chooses the first language and country pair from the locale environment.

```foundation
fn StreamingLocale() StreamingRegion
```

### `StreamingPlatformFor`

Looks up a supported service by its catalog identifier.

```foundation
fn StreamingPlatformFor(id String) Option<StreamingPlatform>
```

### `StreamingService`

Maps backend package identifiers and deep links to a known provider.

```foundation
fn StreamingService(name String, url String) String
```

### `StringsOf`

Returns an "as" property of an a{sv} dictionary, or an empty list.

```foundation
fn StringsOf(properties sinty.Variant, key String) texts.List
```

### `StripRemoteError`

Strips the remote error name GDBus prefixes to a D-Bus error message.

```foundation
fn StripRemoteError(message String) String
```

### `Suspend`

Suspends the machine through the login manager.

Done gets an empty text or the error. A caller that locks the screen
first does so before calling this, as LockOnSuspend says.

```foundation
fn Suspend(bus sinty.Bus, $done fn(String) void) void
```

### `SyncCloudFileBack`

Uploads a local path when it is the working copy of an online file. Gives false for an ordinary file.

```foundation
fn SyncCloudFileBack(local String, $done fn(bool, Option<CloudError>) void) void
```

### `SyncCollection`

Syncs the account that owns the collection now.

```foundation
fn SyncCollection(remote CalendarRemote) void
```

### `SyncCollectionNow`

Uploads the edits of a collection and downloads what changed, returning the edits the server refused.

Blocks: call it from a worker with a profile from AccountProfile.

```foundation
fn SyncCollectionNow(account sinty.Variant, remote CalendarRemote) Result<i32, CalendarSyncError>
```

### `TextOf`

Returns a text property of an a{sv} dictionary, or a fallback.

```foundation
fn TextOf(properties sinty.Variant, key String, fallback String) String
```

### `TimedateRemote`

Returns the address of systemd-timedated on the system bus.

```foundation
fn TimedateRemote() Remote
```

### `TimezonePlace`

Returns the position of the local time zone, as the sun schedule uses
before a location arrives.

```foundation
fn TimezonePlace() SunPlace
```

### `TodoToGoogle`

Converts the first VTODO of an iCalendar text into a Google Tasks resource.

```foundation
fn TodoToGoogle(source String) Result<String, CalendarSyncError>
```

### `TodoToGraph`

Converts the first VTODO of an iCalendar text into a Microsoft To Do task body.

```foundation
fn TodoToGraph(source String) Result<String, CalendarSyncError>
```

### `ToggleHomeDevice`

Switches a device to the other state.

```foundation
fn ToggleHomeDevice(bus sinty.Bus, device HomeDevice) String
```

### `ToggleNightLight`

Flips night light on or off.

```foundation
fn ToggleNightLight() void
```

### `TrackAccountCalendars`

Starts and retires account sets from a ListAccounts reply.

```foundation
fn TrackAccountCalendars(rows sinty.Variant) texts.List
```

### `TrackAccountCollections`

Follows the accounts that offer one capability (calendar, tasks or contacts), from a ListAccounts reply.

```foundation
fn TrackAccountCollections(content String, rows sinty.Variant) texts.List
```

### `UDisksAlignment`

The space partitions are aligned to.

```foundation
fn UDisksAlignment() u64
```

### `UDisksAta`

Names the UDisks2 interface of ATA drives.

```foundation
fn UDisksAta() String
```

### `UDisksBlock`

Names the UDisks2 block device interface.

```foundation
fn UDisksBlock() String
```

### `UDisksDrive`

Names the UDisks2 drive interface.

```foundation
fn UDisksDrive() String
```

### `UDisksEncrypted`

Names the UDisks2 encrypted device interface.

```foundation
fn UDisksEncrypted() String
```

### `UDisksFilesystem`

Names the UDisks2 filesystem interface.

```foundation
fn UDisksFilesystem() String
```

### `UDisksJob`

Names the UDisks2 job interface.

```foundation
fn UDisksJob() String
```

### `UDisksLoop`

Names the UDisks2 loop device interface.

```foundation
fn UDisksLoop() String
```

### `UDisksManager`

Names the UDisks2 manager interface.

```foundation
fn UDisksManager() String
```

### `UDisksManagerPath`

Names the object that carries the UDisks2 manager.

```foundation
fn UDisksManagerPath() String
```

### `UDisksNoLimit`

How long a call that works on a whole device may take.

```foundation
fn UDisksNoLimit() i32
```

### `UDisksNoOptions`

An options dictionary with nothing in it.

```foundation
fn UDisksNoOptions() sinty.Variant
```

### `UDisksNvme`

Names the UDisks2 interface of NVMe controllers.

```foundation
fn UDisksNvme() String
```

### `UDisksOption`

An options dictionary with one entry.

```foundation
fn UDisksOption(key String, value sinty.Variant) sinty.Variant
```

### `UDisksPartition`

Names the UDisks2 partition interface.

```foundation
fn UDisksPartition() String
```

### `UDisksService`

Names the UDisks2 service on the system bus.

```foundation
fn UDisksService() String
```

### `UDisksSwap`

Names the UDisks2 swap space interface.

```foundation
fn UDisksSwap() String
```

### `UDisksTable`

Names the UDisks2 partition table interface.

```foundation
fn UDisksTable() String
```

### `UDisksWords`

Text of a byte string, a string or an object path.

```foundation
fn UDisksWords(value sinty.Variant) String
```

### `UPowerClientDefault`

up_client_new_full: None when the system bus cannot be reached.

```foundation
fn UPowerClientDefault() Option<UPowerClient>
```

### `UPowerDeviceFor`

Finds the UPower object of a battery named like BAT0, or an empty text.

```foundation
fn UPowerDeviceFor(bus sinty.Bus, batteryName String, exact bool) String
```

### `UPowerKindBattery`

```foundation
fn UPowerKindBattery() u32
```

### `UPowerKindHeadphones`

```foundation
fn UPowerKindHeadphones() u32
```

### `UPowerKindHeadset`

```foundation
fn UPowerKindHeadset() u32
```

### `UPowerKindLinePower`

```foundation
fn UPowerKindLinePower() u32
```

### `UPowerKindMediaPlayer`

```foundation
fn UPowerKindMediaPlayer() u32
```

### `UPowerKindPhone`

```foundation
fn UPowerKindPhone() u32
```

### `UPowerKindTablet`

```foundation
fn UPowerKindTablet() u32
```

### `UPowerKindUnknown`

UpDeviceKind values.

```foundation
fn UPowerKindUnknown() u32
```

### `UPowerKindUps`

```foundation
fn UPowerKindUps() u32
```

### `UPowerRemote`

Returns the address of the UPower daemon itself.

```foundation
fn UPowerRemote() Remote
```

### `UPowerStateCharging`

```foundation
fn UPowerStateCharging() u32
```

