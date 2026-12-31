---
title: sinty.collab
description: Public Foundation API of sinty.collab, generated from the .fn sources.
sidebar:
  order: 9
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/collab).

## Types

### `Client`

Reaches the people around.

```foundation
struct Client
```

Implements: `cells.Handle<Client>`.

#### Methods

##### `Accept`

Accepts an offer.

```foundation
fn Accept(self, offer String) Result<bool, values.Fault>
```

##### `Available`

Tells whether people can be reached.

```foundation
fn Available(self) bool
```

##### `Clone`

Returns the same object.

```foundation
fn Clone(self) Client
```

##### `CreateLink`

Makes an invitation link for a session.

```foundation
fn CreateLink(self, session String) Result<String, values.Fault>
```

##### `Decline`

Refuses an offer.

```foundation
fn Decline(self, offer String) Result<bool, values.Fault>
```

##### `DisconnectHandler`

Removes a handler.

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `ForgetEnded`

Removes a handler.

```foundation
fn ForgetEnded(self, id u64) void
```

##### `ForgetJoined`

Removes a handler.

```foundation
fn ForgetJoined(self, id u64) void
```

##### `ForgetLeft`

Removes a handler.

```foundation
fn ForgetLeft(self, id u64) void
```

##### `ForgetLinksChanged`

Removes a handler.

```foundation
fn ForgetLinksChanged(self, id u64) void
```

##### `ForgetOfferClosed`

Removes a handler.

```foundation
fn ForgetOfferClosed(self, id u64) void
```

##### `ForgetOffered`

Removes a handler.

```foundation
fn ForgetOffered(self, id u64) void
```

##### `ForgetPeopleChanged`

Removes a handler.

```foundation
fn ForgetPeopleChanged(self, id u64) void
```

##### `ForgetRaw`

Removes a handler.

```foundation
fn ForgetRaw(self, id u64) void
```

##### `ForgetSessionsChanged`

Removes a handler.

```foundation
fn ForgetSessionsChanged(self, id u64) void
```

##### `GetEnabled`

Tells whether working together is on.

```foundation
fn GetEnabled(self) bool
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `Invite`

Invites a person to a session.

```foundation
fn Invite(self, session String, person String) Result<bool, values.Fault>
```

##### `IsNull`

Tells whether there is no object.

```foundation
fn IsNull(self) bool
```

##### `JoinLink`

Joins the session of a link.

```foundation
fn JoinLink(self, link String) Result<bool, values.Fault>
```

##### `Leave`

Leaves a session.

```foundation
fn Leave(self, session String) Result<bool, values.Fault>
```

##### `OnEnded`

Adds a handler for a session that ended.

```foundation
fn OnEnded(self, $handler fn(String) void) u64
```

##### `OnJoined`

Adds a handler for a person who joined.

```foundation
fn OnJoined(self, $handler fn(String, String) void) u64
```

##### `OnLeft`

Adds a handler for a person who left.

```foundation
fn OnLeft(self, $handler fn(String, String) void) u64
```

##### `OnLinksChanged`

Adds a handler for the links.

```foundation
fn OnLinksChanged(self, $handler fn() void) u64
```

##### `OnOfferClosed`

Adds a handler for an offer that is gone.

```foundation
fn OnOfferClosed(self, $handler fn(String) void) u64
```

##### `OnOffered`

Adds a handler for an offer.

```foundation
fn OnOffered(self, $handler fn(String, String, String, String, bool) void) u64
```

##### `OnPeopleChanged`

Adds a handler for the people around.

```foundation
fn OnPeopleChanged(self, $handler fn() void) u64
```

##### `OnRaw`

Adds a handler for a message of a session.

```foundation
fn OnRaw(self, $handler fn(String, String, String) void) u64
```

##### `OnSessionsChanged`

Adds a handler for the sessions.

```foundation
fn OnSessionsChanged(self, $handler fn() void) u64
```

##### `People`

Lists the people around.

```foundation
fn People(self) cells.List<Person>
```

##### `RefreshPeople`

Looks for the people around.

```foundation
fn RefreshPeople(self) void
```

##### `Relay`

Returns the relay the person chose, and the usual one.

```foundation
fn Relay(self, &defaultRelay String) String
```

##### `RemoveLink`

Removes a link.

```foundation
fn RemoveLink(self, id String) Result<bool, values.Fault>
```

##### `RemovePerson`

Takes a person out of a session.

```foundation
fn RemovePerson(self, session String, person String) Result<bool, values.Fault>
```

##### `Replay`

Returns the changes of a session since its snapshot, or the missing list.

```foundation
fn Replay(self, session String, &snapshot String) cells.List<String>
```

##### `Same`

Tells whether both are the same object: there is only one.

```foundation
fn Same(self, other Client) bool
```

##### `Send`

Sends something to a person.

```foundation
fn Send(self, person String, kind String, title String, payload String, body String) Result<bool, values.Fault>
```

##### `SendRaw`

Sends a change to a session.

```foundation
fn SendRaw(self, session String, data String) void
```

##### `Sessions`

Lists the sessions this person is in.

```foundation
fn Sessions(self) cells.List<SessionInfo>
```

##### `SetEnabled`

Turns working together on or off.

```foundation
fn SetEnabled(self, on bool) void
```

##### `SetRelay`

Sets the relay.

```foundation
fn SetRelay(self, value String) Result<bool, values.Fault>
```

##### `Share`

Starts a session with a person and returns its number.

```foundation
fn Share(self, person String, kind String, title String, snapshot String, readOnly bool) Result<String, values.Fault>
```

##### `UpdateSnapshot`

Keeps a newer state of a session for whoever joins.

```foundation
fn UpdateSnapshot(self, session String, snapshot String) void
```

##### `Whisper`

Sends something to a session that nobody keeps.

```foundation
fn Whisper(self, session String, data String) void
```

### `Document`

Values under keys that several people change.

```foundation
struct Document
```

Implements: `cells.Handle<Document>`.

#### Methods

##### `Adopt`

Keeps a value that everybody has already.

```foundation
fn Adopt(self, key String, value Option<String>) void
```

##### `Attach`

```foundation
fn Attach(self, sessionId String) void
```

##### `Attached`

```foundation
fn Attached(self) bool
```

##### `Base`

Returns what every shared state can do.

```foundation
fn Base(self) Shared
```

##### `Clone`

Returns another owner of the same object.

```foundation
fn Clone(self) Document
```

##### `Detach`

```foundation
fn Detach(self) void
```

##### `DisconnectHandler`

Removes a handler.

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `Flush`

```foundation
fn Flush(self) void
```

##### `ForgetChanged`

Removes a handler.

```foundation
fn ForgetChanged(self, id u64) void
```

##### `Get`

Returns a value, or nothing.

```foundation
fn Get(self, key String) Option<String>
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no object.

```foundation
fn IsNull(self) bool
```

##### `Keys`

Lists the keys that have a value, sorted.

```foundation
fn Keys(self) cells.List<String>
```

##### `Load`

```foundation
fn Load(self, snapshot String) void
```

##### `LoadValues`

Starts from these values.

```foundation
fn LoadValues(self, given cells.Map<String, String>) void
```

##### `Merge`

```foundation
fn Merge(self, author String, data String) void
```

##### `OnAfterRemote`

```foundation
fn OnAfterRemote(self, $handler fn() void) u64
```

##### `OnBeforeRemote`

```foundation
fn OnBeforeRemote(self, $handler fn() void) u64
```

##### `OnChanged`

Adds a handler for a value another person set or removed.

```foundation
fn OnChanged(self, $handler fn(String, Option<String>, String) void) u64
```

##### `OnEnded`

```foundation
fn OnEnded(self, $handler fn() void) u64
```

##### `OnPresence`

```foundation
fn OnPresence(self, $handler fn(String, jsondoc.Object) void) u64
```

##### `Remove`

Removes a value for everybody.

```foundation
fn Remove(self, key String) void
```

##### `Same`

Tells whether both are the same object.

```foundation
fn Same(self, other Document) bool
```

##### `Session`

```foundation
fn Session(self) String
```

##### `Set`

Sets a value for everybody; nothing removes it.

```foundation
fn Set(self, key String, value Option<String>) void
```

##### `SetPresence`

```foundation
fn SetPresence(self, state jsondoc.Object) void
```

##### `Site`

```foundation
fn Site(self) String
```

##### `Snapshot`

```foundation
fn Snapshot(self) String
```

##### `TakeOutgoing`

```foundation
fn TakeOutgoing(self) Option<String>
```

##### `Update`

Makes the values these ones and counts the changes.

```foundation
fn Update(self, current cells.Map<String, String>) i32
```

##### `Values`

Returns every value under its key.

```foundation
fn Values(self) cells.Map<String, String>
```

### `FileShare`

Files that go between the people of a session.

```foundation
struct FileShare
```

Implements: `cells.Handle<FileShare>`.

#### Methods

##### `Clone`

Returns another owner of the same object.

```foundation
fn Clone(self) FileShare
```

##### `DisconnectHandler`

Removes a handler.

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `Fetch`

Brings a file of the others here.

```foundation
fn Fetch(self, path String, destination platform.File, cancellable streams.Cancellable) Result<bool, values.Fault>
```

##### `ForgetProgress`

Removes a handler.

```foundation
fn ForgetProgress(self, id u64) void
```

##### `ForgetUploaded`

Removes a handler.

```foundation
fn ForgetUploaded(self, id u64) void
```

##### `Handle`

Reads a message about files.

```foundation
fn Handle(self, author String, data String) void
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no object.

```foundation
fn IsNull(self) bool
```

##### `OnProgress`

Adds a handler for how far a file is.

```foundation
fn OnProgress(self, $handler fn(String, i64, i64) void) u64
```

##### `OnUploaded`

Adds a handler for a file that arrived.

```foundation
fn OnUploaded(self, $handler fn(String, String) void) u64
```

##### `Resolve`

Returns the shared file at a path, or the missing one.

```foundation
fn Resolve(self, path String) platform.File
```

##### `Root`

Returns the shared folder, or the missing file.

```foundation
fn Root(self) platform.File
```

##### `Same`

Tells whether both are the same object.

```foundation
fn Same(self, other FileShare) bool
```

##### `Serve`

Shares a folder.

```foundation
fn Serve(self, folder platform.File) void
```

##### `ServeFile`

Shares one file under a name.

```foundation
fn ServeFile(self, file platform.File, name String) void
```

##### `SetAcceptUploads`

Lets the others send files here.

```foundation
fn SetAcceptUploads(self, accept bool) void
```

##### `Upload`

Sends a file to the others.

```foundation
fn Upload(self, source platform.File, path String, replaceExisting bool, cancellable streams.Cancellable) Result<bool, values.Fault>
```

### `LinkWanted`

Told that a link is wanted.

```foundation
struct LinkWanted
```

Implements: `cells.Handle<LinkWanted>`.

#### Methods

##### `Call`

Calls the function.

```foundation
fn Call(self) void
```

##### `Clone`

Returns another owner of the same function.

```foundation
fn Clone(self) LinkWanted
```

##### `Id`

Returns a number of its own for every function.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no function.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both are the same function.

```foundation
fn Same(self, other LinkWanted) bool
```

### `Person`

A person who can be invited.

```foundation
struct Person
```

Implements: `cells.Handle<Person>`.

#### Methods

##### `CanJoin`

```foundation
fn CanJoin(self) bool
```

##### `Clone`

Returns another owner of the same object.

```foundation
fn Clone(self) Person
```

##### `IconName`

```foundation
fn IconName(self) String
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IdValue`

```foundation
fn IdValue(self) String
```

##### `IsNull`

Tells whether there is no object.

```foundation
fn IsNull(self) bool
```

##### `Name`

```foundation
fn Name(self) String
```

##### `ProviderName`

```foundation
fn ProviderName(self) String
```

##### `Same`

Tells whether both are the same object.

```foundation
fn Same(self, other Person) bool
```

### `PersonPicked`

Told which person was picked.

```foundation
struct PersonPicked
```

Implements: `cells.Handle<PersonPicked>`.

#### Methods

##### `Call`

Calls the function.

```foundation
fn Call(self, first Person) void
```

##### `Clone`

Returns another owner of the same function.

```foundation
fn Clone(self) PersonPicked
```

##### `Id`

Returns a number of its own for every function.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no function.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both are the same function.

```foundation
fn Same(self, other PersonPicked) bool
```

### `PlayTogether`

People who watch or listen to the same thing.

```foundation
struct PlayTogether
```

Implements: `cells.Handle<PlayTogether>`.

#### Methods

##### `ApplyMedia`

Chooses what plays for everybody.

```foundation
fn ApplyMedia(self, uri String, title String) Result<bool, values.Fault>
```

##### `Clone`

Returns another owner of the same object.

```foundation
fn Clone(self) PlayTogether
```

##### `Current`

Returns how it should play now.

```foundation
fn Current(self, &playing bool, &positionMs i64, &rate f64) bool
```

##### `FetchMedia`

Returns the address to play, after the file is here.

```foundation
fn FetchMedia(self, cancellable streams.Cancellable) Result<String, values.Fault>
```

##### `HasMedia`

Tells whether something was chosen.

```foundation
fn HasMedia(self) bool
```

##### `Hosting`

Tells whether this person started it.

```foundation
fn Hosting(self) bool
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no object.

```foundation
fn IsNull(self) bool
```

##### `Join`

Joins the session of another person.

```foundation
fn Join(self, sessionId String, snapshot String, role String, from String) void
```

##### `MediaTitle`

Returns the title of what plays.

```foundation
fn MediaTitle(self) String
```

##### `OnEnded`

Adds a handler for the end.

```foundation
fn OnEnded(self, $handler fn() void) u64
```

##### `OnMediaChanged`

Adds a handler for another thing to play.

```foundation
fn OnMediaChanged(self, $handler fn() void) u64
```

##### `OnRemoteState`

Adds a handler for how the others play.

```foundation
fn OnRemoteState(self, $handler fn(bool, i64, f64, String) void) u64
```

##### `ReadOnly`

Tells whether this person only watches.

```foundation
fn ReadOnly(self) bool
```

##### `Report`

Tells the others how this person plays.

```foundation
fn Report(self, playing bool, positionMs i64, rate f64) void
```

##### `Same`

Tells whether both are the same object.

```foundation
fn Same(self, other PlayTogether) bool
```

##### `Session`

Returns the session.

```foundation
fn Session(self) Session
```

##### `Stop`

Ends or leaves the session.

```foundation
fn Stop(self) void
```

### `Record`

Shared states joined under names.

```foundation
struct Record
```

Implements: `cells.Handle<Record>`.

#### Methods

##### `Add`

Adds a part under a name not taken yet.

```foundation
fn Add(self, name String, part Shared) void
```

##### `Attach`

```foundation
fn Attach(self, sessionId String) void
```

##### `Attached`

```foundation
fn Attached(self) bool
```

##### `Base`

Returns what every shared state can do.

```foundation
fn Base(self) Shared
```

##### `Clone`

Returns another owner of the same object.

```foundation
fn Clone(self) Record
```

##### `Detach`

```foundation
fn Detach(self) void
```

##### `DisconnectHandler`

Removes a handler.

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `Document`

Returns a part that is a document, or the missing one.

```foundation
fn Document(self, name String) Document
```

##### `Flush`

```foundation
fn Flush(self) void
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no object.

```foundation
fn IsNull(self) bool
```

##### `Load`

```foundation
fn Load(self, snapshot String) void
```

##### `Merge`

```foundation
fn Merge(self, author String, data String) void
```

##### `Names`

Lists the names of the parts in the order they were added.

```foundation
fn Names(self) cells.List<String>
```

##### `OnAfterRemote`

```foundation
fn OnAfterRemote(self, $handler fn() void) u64
```

##### `OnBeforeRemote`

```foundation
fn OnBeforeRemote(self, $handler fn() void) u64
```

##### `OnEnded`

```foundation
fn OnEnded(self, $handler fn() void) u64
```

##### `OnPresence`

```foundation
fn OnPresence(self, $handler fn(String, jsondoc.Object) void) u64
```

##### `Part`

Returns a part, or the missing one.

```foundation
fn Part(self, name String) Shared
```

##### `Same`

Tells whether both are the same object.

```foundation
fn Same(self, other Record) bool
```

##### `Session`

```foundation
fn Session(self) String
```

##### `SetPresence`

```foundation
fn SetPresence(self, state jsondoc.Object) void
```

##### `Site`

```foundation
fn Site(self) String
```

##### `Snapshot`

```foundation
fn Snapshot(self) String
```

##### `TakeOutgoing`

```foundation
fn TakeOutgoing(self) Option<String>
```

##### `Text`

Returns a part that is a text, or the missing one.

```foundation
fn Text(self, name String) Text
```

### `Sent`

Told who got the thing that was sent.

```foundation
struct Sent
```

Implements: `cells.Handle<Sent>`.

#### Methods

##### `Call`

Calls the function.

```foundation
fn Call(self, first Person) void
```

##### `Clone`

Returns another owner of the same function.

```foundation
fn Clone(self) Sent
```

##### `Id`

Returns a number of its own for every function.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no function.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both are the same function.

```foundation
fn Same(self, other Sent) bool
```

### `Session`

People who work on the same thing.

```foundation
struct Session
```

Implements: `cells.Handle<Session>`.

#### Methods

##### `Active`

Tells whether the session goes on.

```foundation
fn Active(self) bool
```

##### `Clone`

Returns another owner of the same object.

```foundation
fn Clone(self) Session
```

##### `CreateLink`

Makes an invitation link.

```foundation
fn CreateLink(self, readOnly bool) Result<String, values.Fault>
```

##### `DisconnectHandler`

Removes a handler.

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `ForgetClosed`

Removes a handler.

```foundation
fn ForgetClosed(self, id u64) void
```

##### `ForgetPersonJoined`

Removes a handler.

```foundation
fn ForgetPersonJoined(self, id u64) void
```

##### `ForgetPersonLeft`

Removes a handler.

```foundation
fn ForgetPersonLeft(self, id u64) void
```

##### `Hosting`

Tells whether this person started it.

```foundation
fn Hosting(self) bool
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IdValue`

Returns the number of the session, or an empty text.

```foundation
fn IdValue(self) String
```

##### `IsNull`

Tells whether there is no object.

```foundation
fn IsNull(self) bool
```

##### `Join`

Joins the session of another person.

```foundation
fn Join(self, sessionId String, hostName String) void
```

##### `Kind`

Returns the kind of the session.

```foundation
fn Kind(self) String
```

##### `Model`

Returns the state that is shared.

```foundation
fn Model(self) Shared
```

##### `OnClosed`

Adds a handler for the end of the session.

```foundation
fn OnClosed(self, $handler fn() void) u64
```

##### `OnPersonJoined`

Adds a handler for a person who joined.

```foundation
fn OnPersonJoined(self, $handler fn(String) void) u64
```

##### `OnPersonLeft`

Adds a handler for a person who left.

```foundation
fn OnPersonLeft(self, $handler fn(String) void) u64
```

##### `People`

Lists the names of the others.

```foundation
fn People(self) cells.List<String>
```

##### `PickAndShare`

Asks for a person and shares with them.

```foundation
fn PickAndShare(self, anchor sit.WidgetRef, shared PersonPicked) void
```

##### `RefreshSnapshot`

Keeps the state of now for whoever joins.

```foundation
fn RefreshSnapshot(self) void
```

##### `Resume`

Takes a session up again and tells whether it was still there.

```foundation
fn Resume(self, sessionId String, asHost bool, hostName String) bool
```

##### `Same`

Tells whether both are the same object.

```foundation
fn Same(self, other Session) bool
```

##### `SetTitle`

Sets the title.

```foundation
fn SetTitle(self, value String) void
```

##### `ShareLink`

Makes an invitation link and shows it.

```foundation
fn ShareLink(self, anchor sit.WidgetRef, readOnly bool) void
```

##### `ShareWith`

Shares with a person.

```foundation
fn ShareWith(self, person Person, readOnly bool) Result<bool, values.Fault>
```

##### `Stop`

Ends or leaves the session.

```foundation
fn Stop(self) void
```

##### `Title`

Returns the title.

```foundation
fn Title(self) String
```

### `SessionInfo`

A session this person is in.

```foundation
struct SessionInfo
```

Implements: `cells.Handle<SessionInfo>`.

#### Methods

##### `Clone`

Returns another owner of the same object.

```foundation
fn Clone(self) SessionInfo
```

##### `HostName`

```foundation
fn HostName(self) String
```

##### `Hosting`

```foundation
fn Hosting(self) bool
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IdValue`

```foundation
fn IdValue(self) String
```

##### `IsNull`

Tells whether there is no object.

```foundation
fn IsNull(self) bool
```

##### `Kind`

```foundation
fn Kind(self) String
```

##### `People`

```foundation
fn People(self) cells.List<String>
```

##### `PeopleIds`

```foundation
fn PeopleIds(self) cells.List<String>
```

##### `Same`

Tells whether both are the same object.

```foundation
fn Same(self, other SessionInfo) bool
```

##### `Title`

```foundation
fn Title(self) String
```

### `Shared`

What several people change at the same time.

```foundation
struct Shared
```

Implements: `cells.Handle<Shared>`.

#### Methods

##### `AsDocument`

Returns the state as a document, or the missing one.

```foundation
fn AsDocument(self) Document
```

##### `AsRecord`

Returns the state as a record, or the missing one.

```foundation
fn AsRecord(self) Record
```

##### `AsText`

Returns the state as a text, or the missing one.

```foundation
fn AsText(self) Text
```

##### `Attach`

Starts to send and receive the changes of a session.

```foundation
fn Attach(self, sessionId String) void
```

##### `Attached`

Tells whether the state is shared now.

```foundation
fn Attached(self) bool
```

##### `Base`

Returns itself, so that every kind of state is passed alike.

```foundation
fn Base(self) Shared
```

##### `Clone`

Returns another owner of the same object.

```foundation
fn Clone(self) Shared
```

##### `Detach`

Stops to share.

```foundation
fn Detach(self) void
```

##### `DisconnectHandler`

Removes a handler.

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `Flush`

Sends the changes that wait.

```foundation
fn Flush(self) void
```

##### `ForgetAfterRemote`

Removes a handler.

```foundation
fn ForgetAfterRemote(self, id u64) void
```

##### `ForgetBeforeRemote`

Removes a handler.

```foundation
fn ForgetBeforeRemote(self, id u64) void
```

##### `ForgetEnded`

Removes a handler.

```foundation
fn ForgetEnded(self, id u64) void
```

##### `ForgetPresence`

Removes a handler.

```foundation
fn ForgetPresence(self, id u64) void
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IsDocument`

Tells whether the state is a document.

```foundation
fn IsDocument(self) bool
```

##### `IsNull`

Tells whether there is no object.

```foundation
fn IsNull(self) bool
```

##### `IsRecord`

Tells whether the state is a record.

```foundation
fn IsRecord(self) bool
```

##### `IsText`

Tells whether the state is a text.

```foundation
fn IsText(self) bool
```

##### `Load`

Replaces the state with one written by Snapshot.

```foundation
fn Load(self, snapshot String) void
```

##### `Merge`

Applies a message of another person.

```foundation
fn Merge(self, author String, data String) void
```

##### `OnAfterRemote`

Adds a handler that runs after a change of the others.

```foundation
fn OnAfterRemote(self, $handler fn() void) u64
```

##### `OnBeforeRemote`

Adds a handler that runs before a change of the others.

```foundation
fn OnBeforeRemote(self, $handler fn() void) u64
```

##### `OnEnded`

Adds a handler for the end of the session.

```foundation
fn OnEnded(self, $handler fn() void) u64
```

##### `OnPresence`

Adds a handler for where the others are.

```foundation
fn OnPresence(self, $handler fn(String, jsondoc.Object) void) u64
```

##### `Same`

Tells whether both are the same object.

```foundation
fn Same(self, other Shared) bool
```

##### `Session`

Returns the session the state is shared in, or an empty text.

```foundation
fn Session(self) String
```

##### `SetPresence`

Tells the others where this person is.

```foundation
fn SetPresence(self, state jsondoc.Object) void
```

##### `Site`

Returns the short name of this side.

```foundation
fn Site(self) String
```

##### `Snapshot`

Returns the whole state as a text.

```foundation
fn Snapshot(self) String
```

##### `TakeOutgoing`

Takes the changes that wait as one message.

```foundation
fn TakeOutgoing(self) Option<String>
```

### `Text`

A text that several people write.

```foundation
struct Text
```

Implements: `cells.Handle<Text>`.

#### Methods

##### `Attach`

```foundation
fn Attach(self, sessionId String) void
```

##### `Attached`

```foundation
fn Attached(self) bool
```

##### `Base`

Returns what every shared state can do.

```foundation
fn Base(self) Shared
```

##### `Clone`

Returns another owner of the same object.

```foundation
fn Clone(self) Text
```

##### `Delete`

Removes characters for everybody.

```foundation
fn Delete(self, offset i32, length i32) void
```

##### `Detach`

```foundation
fn Detach(self) void
```

##### `DisconnectHandler`

Removes a handler.

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `Flush`

```foundation
fn Flush(self) void
```

##### `ForgetInserted`

Removes a handler.

```foundation
fn ForgetInserted(self, id u64) void
```

##### `ForgetRemoved`

Removes a handler.

```foundation
fn ForgetRemoved(self, id u64) void
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `Insert`

Inserts a text for everybody.

```foundation
fn Insert(self, offset i32, value String) void
```

##### `IsNull`

Tells whether there is no object.

```foundation
fn IsNull(self) bool
```

##### `Length`

Counts the characters.

```foundation
fn Length(self) i32
```

##### `Load`

```foundation
fn Load(self, snapshot String) void
```

##### `Merge`

```foundation
fn Merge(self, author String, data String) void
```

##### `OnAfterRemote`

```foundation
fn OnAfterRemote(self, $handler fn() void) u64
```

##### `OnBeforeRemote`

```foundation
fn OnBeforeRemote(self, $handler fn() void) u64
```

##### `OnEnded`

```foundation
fn OnEnded(self, $handler fn() void) u64
```

##### `OnInserted`

Adds a handler for a text another person inserted.

```foundation
fn OnInserted(self, $handler fn(i32, String, String) void) u64
```

##### `OnPresence`

```foundation
fn OnPresence(self, $handler fn(String, jsondoc.Object) void) u64
```

##### `OnRemoved`

Adds a handler for characters another person removed.

```foundation
fn OnRemoved(self, $handler fn(i32, i32, String) void) u64
```

##### `Same`

Tells whether both are the same object.

```foundation
fn Same(self, other Text) bool
```

##### `Session`

```foundation
fn Session(self) String
```

##### `SetPresence`

```foundation
fn SetPresence(self, state jsondoc.Object) void
```

##### `Site`

```foundation
fn Site(self) String
```

##### `Snapshot`

```foundation
fn Snapshot(self) String
```

##### `TakeOutgoing`

```foundation
fn TakeOutgoing(self) Option<String>
```

##### `ToString`

Returns the whole text.

```foundation
fn ToString(self) String
```

### `TextBinding`

Keeps the text of a document and a shared text alike.

```foundation
struct TextBinding
```

Implements: `cells.Handle<TextBinding>`.

#### Methods

##### `Clone`

Returns another owner of the same object.

```foundation
fn Clone(self) TextBinding
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no object.

```foundation
fn IsNull(self) bool
```

##### `LocalChanged`

Tells that this person changed the text.

```foundation
fn LocalChanged(self) void
```

##### `Same`

Tells whether both are the same object.

```foundation
fn Same(self, other TextBinding) bool
```

##### `Text`

Returns the shared text.

```foundation
fn Text(self) Text
```

### `TextGetter`

Reads the text of a document.

```foundation
struct TextGetter
```

Implements: `cells.Handle<TextGetter>`.

#### Methods

##### `Call`

Calls the function.

```foundation
fn Call(self) String
```

##### `Clone`

Returns another owner of the same function.

```foundation
fn Clone(self) TextGetter
```

##### `Id`

Returns a number of its own for every function.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no function.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both are the same function.

```foundation
fn Same(self, other TextGetter) bool
```

### `TextSetter`

Writes the text another person changed.

```foundation
struct TextSetter
```

Implements: `cells.Handle<TextSetter>`.

#### Methods

##### `Call`

Calls the function.

```foundation
fn Call(self, first String, second String) void
```

##### `Clone`

Returns another owner of the same function.

```foundation
fn Clone(self) TextSetter
```

##### `Id`

Returns a number of its own for every function.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no function.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both are the same function.

```foundation
fn Same(self, other TextSetter) bool
```

### `UnitsBinding`

Keeps the values of a document and a shared document alike.

```foundation
struct UnitsBinding
```

Implements: `cells.Handle<UnitsBinding>`.

#### Methods

##### `AdoptLocal`

Takes the values of the document as they are, without telling the others.

```foundation
fn AdoptLocal(self, keys cells.List<String>) void
```

##### `Clone`

Returns another owner of the same object.

```foundation
fn Clone(self) UnitsBinding
```

##### `Document`

Returns the shared document.

```foundation
fn Document(self) Document
```

##### `Id`

Returns a number of its own for every object.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no object.

```foundation
fn IsNull(self) bool
```

##### `LocalChanged`

Tells that this person changed the values.

```foundation
fn LocalChanged(self) void
```

##### `Same`

Tells whether both are the same object.

```foundation
fn Same(self, other UnitsBinding) bool
```

### `UnitsGetter`

Reads the values of a document.

```foundation
struct UnitsGetter
```

Implements: `cells.Handle<UnitsGetter>`.

#### Methods

##### `Call`

Calls the function.

```foundation
fn Call(self) cells.Map<String, String>
```

##### `Clone`

Returns another owner of the same function.

```foundation
fn Clone(self) UnitsGetter
```

##### `Id`

Returns a number of its own for every function.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no function.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both are the same function.

```foundation
fn Same(self, other UnitsGetter) bool
```

### `UnitsSetter`

Writes the values another person changed.

```foundation
struct UnitsSetter
```

Implements: `cells.Handle<UnitsSetter>`.

#### Methods

##### `Call`

Calls the function.

```foundation
fn Call(self, first cells.Map<String, Option<String>>, second String) void
```

##### `Clone`

Returns another owner of the same function.

```foundation
fn Clone(self) UnitsSetter
```

##### `Id`

Returns a number of its own for every function.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no function.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both are the same function.

```foundation
fn Same(self, other UnitsSetter) bool
```

### `Whisper`

Sends a message about files.

```foundation
struct Whisper
```

Implements: `cells.Handle<Whisper>`.

#### Methods

##### `Call`

Calls the function.

```foundation
fn Call(self, first String) void
```

##### `Clone`

Returns another owner of the same function.

```foundation
fn Clone(self) Whisper
```

##### `Id`

Returns a number of its own for every function.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no function.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both are the same function.

```foundation
fn Same(self, other Whisper) bool
```

## Functions

### `ClientBusName`

Returns the bus name of the service.

```foundation
fn ClientBusName() String
```

### `ClientGetDefault`

Returns the one client.

```foundation
fn ClientGetDefault() Client
```

### `ClientInstalled`

Tells whether working together is installed.

```foundation
fn ClientInstalled() bool
```

### `ClientInterface`

Returns the interface of the service.

```foundation
fn ClientInterface() String
```

### `ClientKindLabel`

Returns the name of a kind of session for people.

```foundation
fn ClientKindLabel(kind String) String
```

### `ClientLooksLikeLink`

Tells whether a text is an invitation link.

```foundation
fn ClientLooksLikeLink(value String) bool
```

### `ClientObjectPath`

Returns the object path of the service.

```foundation
fn ClientObjectPath() String
```

### `ClientPick`

Asks for a person.

```foundation
fn ClientPick(anchor sit.WidgetRef, sessionsOnly bool, picked PersonPicked, link LinkWanted) void
```

### `ClientRelayOff`

Returns the relay setting that turns the relay off.

```foundation
fn ClientRelayOff() String
```

### `ClientShowLink`

Shows an invitation link to copy.

```foundation
fn ClientShowLink(anchor sit.WidgetRef, link String) void
```

### `FileShareChunk`

Returns how many bytes of a file travel in one message.

```foundation
fn FileShareChunk() i32
```

### `FileShareMaxSize`

Returns the largest size of a file.

```foundation
fn FileShareMaxSize() i64
```

### `FileShareValidPath`

Tells whether a path stays inside the shared folder.

```foundation
fn FileShareValidPath(path String) bool
```

### `NewDocument`

Makes an empty document.

```foundation
fn NewDocument() Document
```

### `NewFileShare`

Shares files with messages sent by a function.

```foundation
fn NewFileShare(whisper Whisper) FileShare
```

### `NewLinkWanted`

Keeps a function.

```foundation
fn NewLinkWanted($run fn() void) LinkWanted
```

### `NewPerson`

Makes a person.

```foundation
fn NewPerson(id String, name String, iconName String, providerName String, canJoin bool) Person
```

### `NewPersonPicked`

Keeps a function.

```foundation
fn NewPersonPicked($run fn(Person) void) PersonPicked
```

### `NewPlayTogether`

Starts something to play together.

```foundation
fn NewPlayTogether(kind String, title String, hosting bool) PlayTogether
```

### `NewRecord`

Makes an empty record.

```foundation
fn NewRecord() Record
```

### `NewSent`

Keeps a function.

```foundation
fn NewSent($run fn(Person) void) Sent
```

### `NewSession`

Makes a session for a shared state; it starts when it is shared or joined.

```foundation
fn NewSession(kind String, title String, model Shared) Session
```

### `NewText`

Makes a shared text.

```foundation
fn NewText(initial String) Text
```

### `NewTextBinding`

Joins a shared text with a document.

```foundation
fn NewTextBinding(model Text, getter TextGetter, setter TextSetter) TextBinding
```

### `NewTextGetter`

Keeps a function.

```foundation
fn NewTextGetter($run fn() String) TextGetter
```

### `NewTextSetter`

Keeps a function.

```foundation
fn NewTextSetter($run fn(String, String) void) TextSetter
```

### `NewUnitsBinding`

Joins a shared document with the values of a document.

```foundation
fn NewUnitsBinding(model Document, getter UnitsGetter, setter UnitsSetter) UnitsBinding
```

### `NewUnitsGetter`

Keeps a function.

```foundation
fn NewUnitsGetter($run fn() cells.Map<String, String>) UnitsGetter
```

### `NewUnitsSetter`

Keeps a function.

```foundation
fn NewUnitsSetter($run fn(cells.Map<String, Option<String>>, String) void) UnitsSetter
```

### `NewWhisper`

Keeps a function.

```foundation
fn NewWhisper($run fn(String) void) Whisper
```

### `NoDocument`

Returns the missing object.

```foundation
fn NoDocument() Document
```

### `NoFileShare`

Returns the missing object.

```foundation
fn NoFileShare() FileShare
```

### `NoLinkWanted`

Returns the missing function.

```foundation
fn NoLinkWanted() LinkWanted
```

### `NoPerson`

Returns the missing object.

```foundation
fn NoPerson() Person
```

### `NoPersonPicked`

Returns the missing function.

```foundation
fn NoPersonPicked() PersonPicked
```

### `NoPlayTogether`

Returns the missing object.

```foundation
fn NoPlayTogether() PlayTogether
```

### `NoRecord`

Returns the missing object.

```foundation
fn NoRecord() Record
```

### `NoSent`

Returns the missing function.

```foundation
fn NoSent() Sent
```

### `NoSession`

Returns the missing object.

```foundation
fn NoSession() Session
```

### `NoSessionInfo`

Returns the missing object.

```foundation
fn NoSessionInfo() SessionInfo
```

### `NoShared`

Returns the missing object.

```foundation
fn NoShared() Shared
```

### `NoText`

Returns the missing object.

```foundation
fn NoText() Text
```

### `NoTextBinding`

Returns the missing object.

```foundation
fn NoTextBinding() TextBinding
```

### `NoTextGetter`

Returns the missing function.

```foundation
fn NoTextGetter() TextGetter
```

### `NoTextSetter`

Returns the missing function.

```foundation
fn NoTextSetter() TextSetter
```

### `NoUnitsBinding`

Returns the missing object.

```foundation
fn NoUnitsBinding() UnitsBinding
```

### `NoUnitsGetter`

Returns the missing function.

```foundation
fn NoUnitsGetter() UnitsGetter
```

### `NoUnitsSetter`

Returns the missing function.

```foundation
fn NoUnitsSetter() UnitsSetter
```

### `NoWhisper`

Returns the missing function.

```foundation
fn NoWhisper() Whisper
```

### `PlayTogetherDriftMs`

Returns how far players may be from each other, in milliseconds.

```foundation
fn PlayTogetherDriftMs() i64
```

### `PlayTogetherIsRemoteUri`

Tells whether an address is on the network.

```foundation
fn PlayTogetherIsRemoteUri(uri String) bool
```

### `PlayTogetherNeedsSeek`

Tells whether a player is too far from the others.

```foundation
fn PlayTogetherNeedsSeek(localMs i64, sharedMs i64) bool
```

### `SendTo`

Asks for a person and sends them something.

```foundation
fn SendTo(anchor sit.WidgetRef, kind String, title String, payload String, body String, sent Sent) void
```

### `SharedDecode`

Reads an object, or returns the missing one.

```foundation
fn SharedDecode(source String) jsondoc.Object
```

### `SharedEncode`

Writes an object as a text.

```foundation
fn SharedEncode(value jsondoc.Object) String
```

### `TextBindingDiff`

Finds what changed between two texts, in characters.

```foundation
fn TextBindingDiff(before String, after String, &start i32, &removed i32, &inserted String) void
```
