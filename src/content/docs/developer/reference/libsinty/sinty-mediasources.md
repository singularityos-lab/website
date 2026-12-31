---
title: sinty.mediasources
description: Public Foundation API of sinty.mediasources, generated from the .fn sources.
sidebar:
  order: 28
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/mediasources).

## Types

### `AccountLink`

An account a source uses, from the desktop or with its own secret.

```foundation
struct AccountLink
```

Implements: `col.Cloner<AccountLink>`.

#### Fields

##### `Id`

```foundation
Id String
```

##### `Title`

```foundation
Title String
```

##### `Server`

```foundation
Server String
```

##### `Provider`

```foundation
Provider String
```

##### `Account`

```foundation
Account Option<sinty.Account>
```

##### `Username`

```foundation
Username String
```

##### `Secret`

```foundation
Secret String
```

##### `Mechanism`

```foundation
Mechanism String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) AccountLink
```

##### `Credentials`

Gives what signs the requests of a capability; refresh asks for a new token.

```foundation
fn Credentials(self, capability sinty.AccountsCapability, refresh bool, $done fn(Result<sinty.AccountsCredentials, MediaProblem>) void) void
```

##### `Endpoint`

```foundation
fn Endpoint(self, key String, fallback String) String
```

##### `ReportProblem`

Tells the desktop that the account has to be signed in again.

```foundation
fn ReportProblem(self, capability sinty.AccountsCapability, $done fn() void) void
```

##### `SetEndpoint`

```foundation
fn SetEndpoint(&self, key String, value String) void
```

### `AccountNode`

The id of something inside an account, split in its parts.

```foundation
struct AccountNode
```

#### Fields

##### `LinkId`

```foundation
LinkId String
```

##### `Kind`

```foundation
Kind String
```

##### `Id`

```foundation
Id String
```

### `EmbedLoad`

```foundation
struct EmbedLoad
```

#### Fields

##### `Item`

```foundation
Item MediaItem
```

##### `StartMs`

```foundation
StartMs i64
```

### `EmbedState`

What an embedded player says of itself.

```foundation
struct EmbedState
```

#### Fields

##### `State`

```foundation
State PlaybackState
```

##### `PositionMs`

```foundation
PositionMs i64
```

##### `DurationMs`

```foundation
DurationMs i64
```

##### `Volume`

```foundation
Volume f64
```

### `EmbeddedPlayer`

A player of a service that shows its own surface inside the app.

```foundation
struct EmbeddedPlayer
```

Implements: `col.Cloner<EmbeddedPlayer>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) EmbeddedPlayer
```

##### `DisconnectEnded`

```foundation
fn DisconnectEnded(self, id i32) void
```

##### `DisconnectFailed`

```foundation
fn DisconnectFailed(self, id i32) void
```

##### `DisconnectStateChanged`

```foundation
fn DisconnectStateChanged(self, id i32) void
```

##### `Ended`

```foundation
fn Ended(self) void
```

##### `Failed`

```foundation
fn Failed(self, message String) void
```

##### `Load`

```foundation
fn Load(self, item MediaItem, startMs i64) void
```

##### `MinHeight`

```foundation
fn MinHeight(self) i32
```

##### `MinWidth`

```foundation
fn MinWidth(self) i32
```

##### `OnEnded`

```foundation
fn OnEnded(self, $handler fn() void) i32
```

##### `OnFailed`

```foundation
fn OnFailed(self, $handler fn(String) void) i32
```

##### `OnStateChanged`

```foundation
fn OnStateChanged(self, $handler fn() void) i32
```

##### `Perform`

```foundation
fn Perform(self, $command EmbedCommand) void
```

##### `Release`

Closes the player and forgets it; its widget goes with its parent.

```foundation
fn Release(self) void
```

##### `Same`

```foundation
fn Same(self, other EmbeddedPlayer) bool
```

##### `State`

```foundation
fn State(self) EmbedState
```

##### `StateChanged`

```foundation
fn StateChanged(self) void
```

##### `Widget`

```foundation
fn Widget(self) Option<sit.WidgetRef>
```

### `EnrichRequest`

Asks a provider for a better described item.

```foundation
struct EnrichRequest
```

#### Fields

##### `Item`

```foundation
Item MediaItem
```

##### `Stop`

```foundation
Stop concurrent.Cancellation
```

##### `Done`

```foundation
Done sinty.Callback<Result<Option<MediaItem>, MediaProblem>>
```

### `ListenRequest`

Tells a scrobbler what plays or what was heard.

```foundation
struct ListenRequest
```

#### Fields

##### `Item`

```foundation
Item MediaItem
```

##### `PlayedMs`

How long it was heard, in milliseconds, or -1 when it has just started.

```foundation
PlayedMs i64
```

##### `Started`

When it started, in seconds since 1970.

```foundation
Started i64
```

##### `Stop`

```foundation
Stop concurrent.Cancellation
```

##### `Done`

```foundation
Done sinty.Callback<Result<bool, MediaProblem>>
```

### `LocalReceiver`

A program that lets this computer play what a service sends.

```foundation
struct LocalReceiver
```

Implements: `col.Cloner<LocalReceiver>`.

#### Methods

##### `Changed`

```foundation
fn Changed(self) void
```

##### `Clone`

```foundation
fn Clone(self) LocalReceiver
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `OnSignInNeeded`

Calls a handler with the address where a person signs in.

```foundation
fn OnSignInNeeded(self, $handler fn(String) void) i32
```

##### `Same`

```foundation
fn Same(self, other LocalReceiver) bool
```

##### `SignInNeeded`

```foundation
fn SignInNeeded(self, url String) void
```

##### `Start`

```foundation
fn Start(self) void
```

##### `State`

```foundation
fn State(self) ReceiverState
```

##### `Stop`

```foundation
fn Stop(self) void
```

### `LyricLine`

A line of a song and when it is sung, or -1 without a time.

```foundation
struct LyricLine
```

Implements: `col.Cloner<LyricLine>`.

#### Fields

##### `TimeMs`

```foundation
TimeMs i64
```

##### `Text`

```foundation
Text String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) LyricLine
```

### `Lyrics`

The words of a song.

```foundation
struct Lyrics
```

Implements: `col.Cloner<Lyrics>`.

#### Fields

##### `Synced`

```foundation
Synced bool
```

##### `Instrumental`

```foundation
Instrumental bool
```

##### `Plain`

```foundation
Plain String
```

##### `Attribution`

```foundation
Attribution String
```

##### `Lines`

```foundation
Lines col.Vec<LyricLine>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Lyrics
```

##### `IndexAt`

Gives the line sung at a position, or -1.

```foundation
fn IndexAt(self, positionMs i64) i32
```

### `LyricsRequest`

Asks a provider for the words of a song.

```foundation
struct LyricsRequest
```

#### Fields

##### `Item`

```foundation
Item MediaItem
```

##### `Stop`

```foundation
Stop concurrent.Cancellation
```

##### `Done`

```foundation
Done sinty.Callback<Result<Option<Lyrics>, MediaProblem>>
```

### `MediaHost`

What an app gives to its media sources: settings, accounts, folders and messages.

```foundation
struct MediaHost
```

Implements: `col.Cloner<MediaHost>`.

#### Methods

##### `Accounts`

```foundation
fn Accounts(self, capability sinty.AccountsCapability) col.Vec<sinty.Account>
```

##### `AppId`

```foundation
fn AppId(self) String
```

##### `AttachWindow`

```foundation
fn AttachWindow(self, window sit.Window) void
```

##### `CacheFolder`

Gives the folder where a source keeps files that can be fetched again.

```foundation
fn CacheFolder(self, sourceId String) String
```

##### `Clone`

```foundation
fn Clone(self) MediaHost
```

##### `DisconnectAccountsChanged`

```foundation
fn DisconnectAccountsChanged(self, id i32) void
```

##### `DisconnectVisibilityChanged`

```foundation
fn DisconnectVisibilityChanged(self, id i32) void
```

##### `GetValue`

```foundation
fn GetValue(self, sourceId String, key String) Option<String>
```

##### `Kinds`

```foundation
fn Kinds(self) i32
```

##### `LoadAccounts`

Reads the accounts of the desktop.

```foundation
fn LoadAccounts(self) void
```

##### `NetworkAvailable`

```foundation
fn NetworkAvailable(self) bool
```

##### `OnAccountsChanged`

Calls a handler after the accounts or the network changed.

```foundation
fn OnAccountsChanged(self, $handler fn() void) i32
```

##### `OnMessage`

Calls a handler with the id of a source and what it has to say.

```foundation
fn OnMessage(self, $handler fn(String, String) void) void
```

##### `OnVisibilityChanged`

```foundation
fn OnVisibilityChanged(self, $handler fn() void) i32
```

##### `OpenExternal`

```foundation
fn OpenExternal(self, uri String) void
```

##### `SetValue`

Keeps a value of a source, or forgets it when there is none.

```foundation
fn SetValue(self, sourceId String, key String, value Option<String>) void
```

##### `ShowMessage`

```foundation
fn ShowMessage(self, sourceId String, message String) void
```

##### `UserAgent`

```foundation
fn UserAgent(self) String
```

##### `WindowVisible`

Tells whether the window of the app is on show.

```foundation
fn WindowVisible(self) bool
```

### `MediaItem`

Something a source offers: a song, a video, or a container of other items.

```foundation
struct MediaItem
```

Implements: `col.Cloner<MediaItem>`.

#### Fields

##### `Id`

```foundation
Id String
```

##### `SourceId`

```foundation
SourceId String
```

##### `Kind`

```foundation
Kind ItemKind
```

##### `Title`

```foundation
Title String
```

##### `Subtitle`

```foundation
Subtitle String
```

##### `Artist`

```foundation
Artist String
```

##### `Album`

```foundation
Album String
```

##### `TrackNumber`

```foundation
TrackNumber i32
```

##### `Year`

```foundation
Year i32
```

##### `DurationMs`

```foundation
DurationMs i64
```

##### `ImageUrl`

```foundation
ImageUrl String
```

##### `ExternalUrl`

```foundation
ExternalUrl String
```

##### `ExternalLabel`

```foundation
ExternalLabel String
```

##### `Attribution`

```foundation
Attribution String
```

##### `StreamUri`

```foundation
StreamUri String
```

##### `Playable`

```foundation
Playable bool
```

##### `Browsable`

```foundation
Browsable bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) MediaItem
```

##### `DisplayDuration`

Spells the length as 3:05 or 1:02:03, or nothing when it is not known.

```foundation
fn DisplayDuration(self) String
```

##### `Extra`

Reads an extra value, or an empty text when it is missing.

```foundation
fn Extra(self, name String) String
```

##### `GetExtra`

```foundation
fn GetExtra(self, name String) Option<String>
```

##### `GetExtraKeys`

```foundation
fn GetExtraKeys(self) texts.List
```

##### `Key`

```foundation
fn Key(self) String
```

##### `RemoveExtra`

```foundation
fn RemoveExtra(&self, name String) void
```

##### `SetExtra`

```foundation
fn SetExtra(&self, name String, value String) void
```

### `MediaPage`

A page of items a source answered with.

```foundation
struct MediaPage
```

Implements: `col.Cloner<MediaPage>`.

#### Fields

##### `Title`

```foundation
Title String
```

##### `NextToken`

Asks for the next page, empty when this is the last one.

```foundation
NextToken String
```

##### `Total`

How many items there are in all, or -1.

```foundation
Total i32
```

##### `Notice`

```foundation
Notice String
```

##### `ActionLabel`

```foundation
ActionLabel String
```

##### `ActionUri`

```foundation
ActionUri String
```

##### `Items`

```foundation
Items col.Vec<MediaItem>
```

#### Methods

##### `Add`

```foundation
fn Add(&self, $item MediaItem) void
```

##### `Clone`

```foundation
fn Clone(self) MediaPage
```

##### `HasMore`

```foundation
fn HasMore(self) bool
```

### `MediaProblem`

A failure of a source with its words.

```foundation
struct MediaProblem
```

Implements: `col.Cloner<MediaProblem>`.

#### Fields

##### `Kind`

```foundation
Kind MediaProblemKind
```

##### `Message`

```foundation
Message String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) MediaProblem
```

### `MediaSource`

A provider of music or videos.

```foundation
struct MediaSource
```

Implements: `col.Cloner<MediaSource>`.

#### Methods

##### `Browse`

Opens a container, or the root when node is empty.

```foundation
fn Browse(self, node String, token String, stop concurrent.Cancellation, $done fn(Result<MediaPage, MediaProblem>) void) void
```

##### `CanBrowse`

```foundation
fn CanBrowse(self) bool
```

##### `CanEnqueue`

```foundation
fn CanEnqueue(self) bool
```

##### `CanResolve`

```foundation
fn CanResolve(self) bool
```

##### `CanSearch`

```foundation
fn CanSearch(self) bool
```

##### `Changed`

Tells the hosts that the contents changed.

```foundation
fn Changed(self) void
```

##### `Clone`

```foundation
fn Clone(self) MediaSource
```

##### `DisconnectChanged`

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Enqueue`

Adds an item to the queue of the service.

```foundation
fn Enqueue(self, item MediaItem, $done fn(Result<Playback, MediaProblem>) void) void
```

##### `Enrich`

```foundation
fn Enrich(self, item MediaItem, stop concurrent.Cancellation, $done fn(Result<Option<MediaItem>, MediaProblem>) void) void
```

##### `Features`

```foundation
fn Features(self) i32
```

##### `FetchLyrics`

```foundation
fn FetchLyrics(self, item MediaItem, stop concurrent.Cancellation, $done fn(Result<Option<Lyrics>, MediaProblem>) void) void
```

##### `Has`

```foundation
fn Has(self, feature i32) bool
```

##### `IconName`

```foundation
fn IconName(self) String
```

##### `Id`

```foundation
fn Id(self) String
```

##### `Info`

```foundation
fn Info(self) SourceInfo
```

##### `IsAvailable`

```foundation
fn IsAvailable(self) bool
```

##### `IsMetadataProvider`

```foundation
fn IsMetadataProvider(self) bool
```

##### `IsScrobbler`

```foundation
fn IsScrobbler(self) bool
```

##### `Kinds`

```foundation
fn Kinds(self) i32
```

##### `Listened`

```foundation
fn Listened(self, item MediaItem, playedMs i64, started i64, stop concurrent.Cancellation, $done fn(Result<bool, MediaProblem>) void) void
```

##### `NowPlaying`

```foundation
fn NowPlaying(self, item MediaItem, stop concurrent.Cancellation, $done fn(Result<bool, MediaProblem>) void) void
```

##### `OnChanged`

Calls a handler each time the contents of the source change, and gives the id to disconnect it with.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Receiver`

```foundation
fn Receiver(self) Option<LocalReceiver>
```

##### `Remote`

```foundation
fn Remote(self) Option<RemotePlayer>
```

##### `Resolve`

Finds how an item plays.

```foundation
fn Resolve(self, item MediaItem, stop concurrent.Cancellation, $done fn(Result<Playback, MediaProblem>) void) void
```

##### `Same`

```foundation
fn Same(self, other MediaSource) bool
```

##### `ScrobblerEnabled`

Tells whether the scrobbler takes listens now.

```foundation
fn ScrobblerEnabled(self) bool
```

##### `Search`

```foundation
fn Search(self, query String, kinds i32, token String, stop concurrent.Cancellation, $done fn(Result<MediaPage, MediaProblem>) void) void
```

##### `SetAccountCapability`

Names the kind of account the source needs, when it depends on the app.

```foundation
fn SetAccountCapability(self, capability String) void
```

##### `SetBrowse`

```foundation
fn SetBrowse(self, $handler fn(PageRequest) void) void
```

##### `SetEnqueue`

Sets what adds an item to the queue of the service.

```foundation
fn SetEnqueue(self, $handler fn(PlayRequest) void) void
```

##### `SetMetadata`

Makes the source a provider of lyrics and details.

```foundation
fn SetMetadata(self, $lyrics fn(LyricsRequest) void, $enrich fn(EnrichRequest) void) void
```

##### `SetReceiver`

```foundation
fn SetReceiver(self, receiver LocalReceiver) void
```

##### `SetRemote`

```foundation
fn SetRemote(self, player RemotePlayer) void
```

##### `SetResolve`

```foundation
fn SetResolve(self, $handler fn(PlayRequest) void) void
```

##### `SetScrobbler`

Makes the source a scrobbler: enabled tells whether it takes listens now.

```foundation
fn SetScrobbler(self, $enabled fn() bool, $listen fn(ListenRequest) void) void
```

##### `SetSearch`

```foundation
fn SetSearch(self, $handler fn(PageRequest) void) void
```

##### `SetStart`

Sets what runs when an app starts to use the source.

```foundation
fn SetStart(self, $handler fn(MediaHost) void) void
```

##### `SetStop`

Sets what runs when an app stops using the source.

```foundation
fn SetStop(self, $handler fn() void) void
```

##### `SetTrouble`

Sets what tells why the source cannot be used now; an empty text means that it can.

```foundation
fn SetTrouble(self, $reason fn() String) void
```

##### `Start`

```foundation
fn Start(self, host MediaHost) void
```

##### `Stop`

```foundation
fn Stop(self) void
```

##### `Title`

```foundation
fn Title(self) String
```

##### `UnavailableReason`

Tells why the source cannot be used now, or gives an empty text.

```foundation
fn UnavailableReason(self) String
```

### `PageRequest`

Asks a source for a page of items and takes the answer.

```foundation
struct PageRequest
```

#### Fields

##### `Node`

The container to open, empty for the root.

```foundation
Node String
```

##### `Query`

The words to look for, empty when browsing.

```foundation
Query String
```

##### `Kinds`

The kinds wanted by a search.

```foundation
Kinds i32
```

##### `Token`

The page to go on with, empty for the first one.

```foundation
Token String
```

##### `Stop`

```foundation
Stop concurrent.Cancellation
```

##### `Done`

```foundation
Done sinty.Callback<Result<MediaPage, MediaProblem>>
```

### `PlayRequest`

Asks a source how an item plays.

```foundation
struct PlayRequest
```

#### Fields

##### `Item`

```foundation
Item MediaItem
```

##### `Stop`

```foundation
Stop concurrent.Cancellation
```

##### `Done`

```foundation
Done sinty.Callback<Result<Playback, MediaProblem>>
```

### `Playback`

The way to play an item that a source found.

```foundation
struct Playback
```

Implements: `col.Cloner<Playback>`.

#### Fields

##### `Kind`

```foundation
Kind PlaybackKind
```

##### `Uri`

```foundation
Uri String
```

##### `MimeType`

```foundation
MimeType String
```

##### `StartMs`

```foundation
StartMs i64
```

##### `EmbedPlayer`

```foundation
EmbedPlayer Option<EmbeddedPlayer>
```

##### `RemotePlayer`

```foundation
RemotePlayer Option<RemotePlayer>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Playback
```

##### `GetHeader`

```foundation
fn GetHeader(self, name String) Option<String>
```

##### `GetHeaderNames`

```foundation
fn GetHeaderNames(self) texts.List
```

##### `SetHeader`

```foundation
fn SetHeader(&self, name String, value String) void
```

### `ReceiverState`

What a receiver on this computer says of itself.

```foundation
struct ReceiverState
```

#### Fields

##### `Installed`

```foundation
Installed bool
```

##### `Running`

```foundation
Running bool
```

##### `SignedIn`

```foundation
SignedIn bool
```

##### `DeviceName`

```foundation
DeviceName String
```

##### `PcmPath`

```foundation
PcmPath String
```

##### `SampleRate`

```foundation
SampleRate i32
```

##### `Channels`

```foundation
Channels i32
```

##### `StatusText`

```foundation
StatusText String
```

### `RemoteDevice`

A speaker, phone or computer a service can play on.

```foundation
struct RemoteDevice
```

Implements: `col.Cloner<RemoteDevice>`.

#### Fields

##### `Id`

```foundation
Id String
```

##### `Name`

```foundation
Name String
```

##### `Kind`

```foundation
Kind String
```

##### `Active`

```foundation
Active bool
```

##### `Restricted`

```foundation
Restricted bool
```

##### `Volume`

The volume in percent, or -1.

```foundation
Volume i32
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) RemoteDevice
```

### `RemotePlay`

```foundation
struct RemotePlay
```

#### Fields

##### `Item`

```foundation
Item MediaItem
```

##### `Context`

```foundation
Context Option<MediaItem>
```

### `RemotePlayer`

A player of a service that runs on some device.

```foundation
struct RemotePlayer
```

Implements: `col.Cloner<RemotePlayer>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) RemotePlayer
```

##### `DisconnectStateChanged`

```foundation
fn DisconnectStateChanged(self, id i32) void
```

##### `OnStateChanged`

```foundation
fn OnStateChanged(self, $handler fn() void) i32
```

##### `Perform`

Sends a command; done takes the outcome.

```foundation
fn Perform(self, $command RemoteCommand, $done fn(Result<col.Vec<RemoteDevice>, MediaProblem>) void) void
```

##### `Same`

```foundation
fn Same(self, other RemotePlayer) bool
```

##### `SetActive`

Tells the player that its state is on show, so it keeps it fresh.

```foundation
fn SetActive(self, active bool) void
```

##### `State`

```foundation
fn State(self) RemoteState
```

##### `StateChanged`

Tells the listeners that the state changed.

```foundation
fn StateChanged(self) void
```

### `RemoteRequest`

A command for a remote player and who waits for it.

```foundation
struct RemoteRequest
```

#### Fields

##### `Command`

```foundation
Command RemoteCommand
```

##### `Done`

Takes the devices after Devices, and an empty list after the other commands.

```foundation
Done sinty.Callback<Result<col.Vec<RemoteDevice>, MediaProblem>>
```

### `RemoteState`

What a remote player says of itself.

```foundation
struct RemoteState
```

#### Fields

##### `State`

```foundation
State PlaybackState
```

##### `Current`

```foundation
Current Option<MediaItem>
```

##### `PositionMs`

```foundation
PositionMs i64
```

##### `DurationMs`

```foundation
DurationMs i64
```

##### `Volume`

```foundation
Volume f64
```

##### `Device`

```foundation
Device Option<RemoteDevice>
```

### `RemoteTransfer`

```foundation
struct RemoteTransfer
```

#### Fields

##### `DeviceId`

```foundation
DeviceId String
```

##### `Play`

```foundation
Play bool
```

### `SourceInfo`

What a source is, as it was when it was made.

```foundation
struct SourceInfo
```

Implements: `col.Cloner<SourceInfo>`.

#### Fields

##### `Id`

```foundation
Id String
```

##### `Title`

```foundation
Title String
```

##### `IconName`

```foundation
IconName String
```

##### `Kinds`

```foundation
Kinds i32
```

##### `Features`

```foundation
Features i32
```

##### `AccountCapability`

The account the source needs, empty for none.

```foundation
AccountCapability String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) SourceInfo
```

### `SourceRegistry`

The sources an app can use: its own ones and those of its plugins.

```foundation
struct SourceRegistry
```

Implements: `col.Cloner<SourceRegistry>`.

#### Methods

##### `AddBuiltin`

```foundation
fn AddBuiltin(self, source MediaSource) void
```

##### `Clone`

```foundation
fn Clone(self) SourceRegistry
```

##### `Find`

```foundation
fn Find(self, id String) Option<MediaSource>
```

##### `IsBuiltin`

```foundation
fn IsBuiltin(self, source MediaSource) bool
```

##### `MetadataProviders`

Lists the sources that know lyrics and details of songs.

```foundation
fn MetadataProviders(self) col.Vec<MediaSource>
```

##### `OnSourceAdded`

```foundation
fn OnSourceAdded(self, $handler fn(MediaSource) void) void
```

##### `OnSourceRemoved`

```foundation
fn OnSourceRemoved(self, $handler fn(MediaSource) void) void
```

##### `RemoveBuiltin`

```foundation
fn RemoveBuiltin(self, source MediaSource) void
```

##### `Scrobblers`

Lists the sources that keep a listening history.

```foundation
fn Scrobblers(self) col.Vec<MediaSource>
```

##### `Shutdown`

```foundation
fn Shutdown(self) void
```

##### `Sources`

```foundation
fn Sources(self) col.Vec<MediaSource>
```

### `WebCall`

A request to a web service.

```foundation
struct WebCall
```

Implements: `col.Cloner<WebCall>`.

#### Fields

##### `Method`

```foundation
Method String
```

##### `Url`

```foundation
Url String
```

##### `UserAgent`

```foundation
UserAgent String
```

##### `ContentType`

```foundation
ContentType String
```

##### `Body`

```foundation
Body String
```

##### `Headers`

```foundation
Headers col.Vec<sinty.HttpHeader>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) WebCall
```

##### `SetHeader`

```foundation
fn SetHeader(&self, name String, value String) void
```

### `WebReply`

The answer of a web service.

```foundation
struct WebReply
```

Implements: `col.Cloner<WebReply>`.

#### Fields

##### `Status`

```foundation
Status i32
```

##### `Body`

```foundation
Body String
```

##### `RetryAfter`

```foundation
RetryAfter i32
```

##### `Headers`

```foundation
Headers col.Vec<sinty.HttpHeader>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) WebReply
```

##### `Header`

Gives a header of the answer, or an empty text when it is missing.

```foundation
fn Header(self, name String) String
```

##### `Json`

```foundation
fn Json(self) Result<tree.Value, MediaProblem>
```

## Enums

### `EmbedCommand`

What an embedded player can be told.

```foundation
enum EmbedCommand
```

#### Variants

##### `Load`

```foundation
Load(EmbedLoad)
```

##### `Play`

```foundation
Play
```

##### `Pause`

```foundation
Pause
```

##### `Seek`

```foundation
Seek(i64)
```

##### `SetVolume`

```foundation
SetVolume(f64)
```

##### `Stop`

```foundation
Stop
```

##### `Close`

The player is not needed any more.

```foundation
Close
```

### `ItemKind`

What a media item is.

```foundation
enum ItemKind
```

#### Variants

##### `Track`

```foundation
Track
```

##### `Album`

```foundation
Album
```

##### `Artist`

```foundation
Artist
```

##### `Playlist`

```foundation
Playlist
```

##### `Video`

```foundation
Video
```

##### `Channel`

```foundation
Channel
```

##### `Episode`

```foundation
Episode
```

##### `Folder`

```foundation
Folder
```

##### `Genre`

```foundation
Genre
```

##### `Station`

```foundation
Station
```

### `MediaProblemKind`

Why a source could not answer.

```foundation
enum MediaProblemKind
```

#### Variants

##### `NotFound`

```foundation
NotFound
```

##### `NeedsAccount`

```foundation
NeedsAccount
```

##### `NotConfigured`

```foundation
NotConfigured
```

##### `AuthFailed`

```foundation
AuthFailed
```

##### `Network`

```foundation
Network
```

##### `RateLimited`

```foundation
RateLimited
```

##### `Unsupported`

```foundation
Unsupported
```

##### `Protocol`

```foundation
Protocol
```

##### `Cancelled`

The caller no longer wants the answer.

```foundation
Cancelled
```

##### `Other`

An error of another service, such as the one that keeps the accounts.

```foundation
Other
```

### `PlaybackKind`

How an item plays.

```foundation
enum PlaybackKind
```

#### Variants

##### `Stream`

```foundation
Stream
```

##### `Embed`

```foundation
Embed
```

##### `Remote`

```foundation
Remote
```

##### `External`

```foundation
External
```

### `PlaybackState`

What a player is doing.

```foundation
enum PlaybackState
```

#### Variants

##### `Stopped`

```foundation
Stopped
```

##### `Playing`

```foundation
Playing
```

##### `Paused`

```foundation
Paused
```

##### `Buffering`

```foundation
Buffering
```

### `RemoteCommand`

What a remote player can be told.

```foundation
enum RemoteCommand
```

#### Variants

##### `Devices`

Lists the devices.

```foundation
Devices
```

##### `Transfer`

```foundation
Transfer(RemoteTransfer)
```

##### `PlayItem`

```foundation
PlayItem(RemotePlay)
```

##### `Resume`

```foundation
Resume
```

##### `Pause`

```foundation
Pause
```

##### `Next`

```foundation
Next
```

##### `Previous`

```foundation
Previous
```

##### `Seek`

```foundation
Seek(i64)
```

##### `SetVolume`

```foundation
SetVolume(f64)
```

##### `SetActive`

```foundation
SetActive(bool)
```

## Functions

### `AllItemKinds`

Lists every kind, in the order of the enumeration.

```foundation
fn AllItemKinds() col.Vec<ItemKind>
```

### `ApiVersion`

```foundation
fn ApiVersion() i32
```

### `CheckReply`

Turns the status of an answer into a problem; what names the service.

```foundation
fn CheckReply(reply WebReply, what String) Result<bool, MediaProblem>
```

### `CountsAsListen`

Tells whether an item was heard for long enough to count: half of it or four minutes, and never under thirty seconds.

```foundation
fn CountsAsListen(durationMs i64, playedMs i64) bool
```

### `EmbeddedPlayback`

```foundation
fn EmbeddedPlayback(player EmbeddedPlayer) Playback
```

### `ExternalPlayback`

Opens an address in another app.

```foundation
fn ExternalPlayback(uri String) Playback
```

### `FeatureBrowse`

```foundation
fn FeatureBrowse() i32
```

### `FeatureEmbed`

```foundation
fn FeatureEmbed() i32
```

### `FeatureIsolated`

The source plays on its own surface and never mixes with other sources.

```foundation
fn FeatureIsolated() i32
```

### `FeatureLyrics`

```foundation
fn FeatureLyrics() i32
```

### `FeatureMetadata`

```foundation
fn FeatureMetadata() i32
```

### `FeaturePlay`

```foundation
fn FeaturePlay() i32
```

### `FeatureRemote`

```foundation
fn FeatureRemote() i32
```

### `FeatureScrobble`

```foundation
fn FeatureScrobble() i32
```

### `FeatureSearch`

```foundation
fn FeatureSearch() i32
```

### `FeatureUrls`

The source answers Browse("url:" + address) for the addresses it knows.

```foundation
fn FeatureUrls() i32
```

### `FetchJson`

Fetches JSON and waits for it: call it from a worker.

```foundation
fn FetchJson(call WebCall, what String, stop concurrent.Cancellation) Result<tree.Value, MediaProblem>
```

### `FindAccountLinks`

Lists the accounts of a provider that offer a capability.

```foundation
fn FindAccountLinks(host MediaHost, capability sinty.AccountsCapability, provider String) col.Vec<AccountLink>
```

### `IsContainer`

Tells whether an item of a kind holds other items.

```foundation
fn IsContainer(kind ItemKind) bool
```

### `ItemKindId`

```foundation
fn ItemKindId(kind ItemKind) String
```

### `KindAudio`

The bit of sources with sound.

```foundation
fn KindAudio() i32
```

### `KindVideo`

The bit of sources with pictures.

```foundation
fn KindVideo() i32
```

### `LinkFromAccount`

```foundation
fn LinkFromAccount(account sinty.Account) AccountLink
```

### `LyricsFromPlain`

Makes lyrics without times.

```foundation
fn LyricsFromPlain(value String) Lyrics
```

### `MembersOfValue`

```foundation
fn MembersOfValue($value tree.Value) json.Members
```

### `NewAccountLink`

Makes a link that signs with a password and belongs to no account of the desktop.

```foundation
fn NewAccountLink() AccountLink
```

### `NewAppMediaHost`

Makes the host of an app and reads what its sources kept.

```foundation
fn NewAppMediaHost(appId String, kinds i32, userAgent String) MediaHost
```

### `NewEmbeddedPlayer`

Makes an embedded player from its widget, its least size, what reads its state and what runs its commands.
The widget is made when it is first asked for and has to stay the same one.

```foundation
fn NewEmbeddedPlayer($widget fn() Option<sit.WidgetRef>, minWidth i32, minHeight i32, $read fn() EmbedState, $perform fn(EmbedCommand) void) EmbeddedPlayer
```

### `NewLocalReceiver`

Makes a receiver from what reads its state and what starts it with true or stops it with false.

```foundation
fn NewLocalReceiver($read fn() ReceiverState, $run fn(bool) void) LocalReceiver
```

### `NewLyrics`

```foundation
fn NewLyrics() Lyrics
```

### `NewMediaItem`

Makes an item that plays, or that opens when its kind is a container.

```foundation
fn NewMediaItem(sourceId String, id String, kind ItemKind, title String) MediaItem
```

### `NewMediaPage`

```foundation
fn NewMediaPage(title String) MediaPage
```

### `NewMediaSource`

Makes a source that can do nothing yet; the Set methods give it its abilities.

```foundation
fn NewMediaSource(info SourceInfo) MediaSource
```

### `NewPlayback`

```foundation
fn NewPlayback(kind PlaybackKind) Playback
```

### `NewProblem`

```foundation
fn NewProblem(kind MediaProblemKind, message String) MediaProblem
```

### `NewRemoteDevice`

```foundation
fn NewRemoteDevice(id String, name String) RemoteDevice
```

### `NewRemotePlayer`

Makes a remote player from what reads its state and what runs its commands.

```foundation
fn NewRemotePlayer($read fn() RemoteState, $perform fn(RemoteRequest) void) RemotePlayer
```

### `NewSourceRegistry`

Makes the registry of an app; the sources of its plugins come and go with them.

```foundation
fn NewSourceRegistry(host MediaHost, plugins Option<sinty.AppPluginHost>) SourceRegistry
```

### `NewWebCall`

```foundation
fn NewWebCall(method String, url String, userAgent String) WebCall
```

### `NextPageToken`

Makes the token of the page after this one, or an empty text at the end. A negative total is not known.

```foundation
fn NextPageToken(offset i32, count i32, total i32) String
```

### `NodeOf`

```foundation
fn NodeOf(linkId String, kind String, id String) String
```

### `ObjectsOf`

Gives the objects of a list.

```foundation
fn ObjectsOf($value tree.Value) col.Vec<json.Members>
```

### `OfferSource`

Gives a source of a plugin to its host; called by the entry of the plugin.

```foundation
fn OfferSource(source MediaSource) void
```

### `PageOffset`

Reads the offset a page token stands for.

```foundation
fn PageOffset(token String) i32
```

### `ParseItemKind`

```foundation
fn ParseItemKind(id String) Option<ItemKind>
```

### `ParseLrc`

Reads lyrics in the LRC format.

```foundation
fn ParseLrc(value String) Lyrics
```

### `ParseMediaKinds`

Reads the kinds named in a text separated by semicolons.

```foundation
fn ParseMediaKinds(value String) i32
```

### `ParseNode`

```foundation
fn ParseNode(node String) Option<AccountNode>
```

### `RemotePlayback`

```foundation
fn RemotePlayback(player RemotePlayer) Playback
```

### `RequestWeb`

Sends a request and calls done with the answer, on the thread that asked.

```foundation
fn RequestWeb(call WebCall, stop concurrent.Cancellation, $done fn(Result<WebReply, MediaProblem>) void) void
```

### `SamePlaybackState`

```foundation
fn SamePlaybackState(first PlaybackState, second PlaybackState) bool
```

### `SendWeb`

Sends a request and waits for the answer: call it from a worker.

```foundation
fn SendWeb(call WebCall, stop concurrent.Cancellation) Result<WebReply, MediaProblem>
```

### `StreamPlayback`

Plays an address.

```foundation
fn StreamPlayback(uri String) Playback
```

### `TrimSlash`

```foundation
fn TrimSlash(url String) String
```

### `WebFlag`

```foundation
fn WebFlag(&fields json.Members, key String, fallback bool) bool
```

### `WebNumber`

Takes a member as a whole number, also when it is written as text.

```foundation
fn WebNumber(&fields json.Members, key String, fallback i64) i64
```

### `WebObject`

Takes a member that is an object, or no members.

```foundation
fn WebObject(&fields json.Members, key String) json.Members
```

### `WebObjects`

Takes the objects of a member that is a list.

```foundation
fn WebObjects(&fields json.Members, key String) col.Vec<json.Members>
```

### `WebQuery`

Writes the parameters of an address, in the order of their names.

```foundation
fn WebQuery(parameters col.Map<String>) String
```

### `WebText`

Takes a member as text, also when it is a number or a flag.

```foundation
fn WebText(&fields json.Members, key String, fallback String) String
```
