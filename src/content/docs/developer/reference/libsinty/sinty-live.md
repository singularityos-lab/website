---
title: sinty.live
description: Public Foundation API of sinty.live, generated from the .fn sources.
sidebar:
  order: 24
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/live).

## Types

### `LivePeer`

```foundation
struct LivePeer
```

Implements: `cells.Handle<LivePeer>`.

#### Methods

##### `Agent`

```foundation
fn Agent(self) bool
```

##### `Clone`

```foundation
fn Clone(self) LivePeer
```

##### `Color`

```foundation
fn Color(self) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IdValue`

```foundation
fn IdValue(self) String
```

##### `Info`

```foundation
fn Info(self) jsondoc.Object
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Owner`

```foundation
fn Owner(self) String
```

##### `Same`

```foundation
fn Same(self, other LivePeer) bool
```

##### `Seen`

```foundation
fn Seen(self) i64
```

##### `SetAgent`

```foundation
fn SetAgent(self, value bool) void
```

##### `SetColor`

```foundation
fn SetColor(self, value String) void
```

##### `SetIdValue`

```foundation
fn SetIdValue(self, value String) void
```

##### `SetInfo`

```foundation
fn SetInfo(self, value jsondoc.Object) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetOwner`

```foundation
fn SetOwner(self, value String) void
```

##### `SetSeen`

```foundation
fn SetSeen(self, value i64) void
```

### `LiveSession`

```foundation
struct LiveSession
```

Implements: `cells.Handle<LiveSession>`.

#### Methods

##### `AgentArrived`

```foundation
fn AgentArrived(self) void
```

##### `AgentDeparted`

```foundation
fn AgentDeparted(self) void
```

##### `AgentId`

```foundation
fn AgentId(self) String
```

##### `AgentJoinedId`

```foundation
fn AgentJoinedId(self) i32
```

##### `AgentLeftId`

```foundation
fn AgentLeftId(self) i32
```

##### `AgentPresenceJson`

```foundation
fn AgentPresenceJson(self) jsondoc.Object
```

##### `Broadcast`

```foundation
fn Broadcast(self, o jsondoc.Object, except Option<String>) void
```

##### `Clone`

```foundation
fn Clone(self) LiveSession
```

##### `CollabEndedId`

```foundation
fn CollabEndedId(self) u64
```

##### `CollabHosting`

```foundation
fn CollabHosting(self) bool
```

##### `CollabJoinedId`

```foundation
fn CollabJoinedId(self) u64
```

##### `CollabLink`

```foundation
fn CollabLink(self, stateValue jsondoc.Object, kind String, title String) Result<String, values.Fault>
```

##### `CollabRawId`

```foundation
fn CollabRawId(self) u64
```

##### `CollabSent`

```foundation
fn CollabSent(self) i32
```

##### `CollabSession`

```foundation
fn CollabSession(self) String
```

##### `CollabUnwire`

```foundation
fn CollabUnwire(self) void
```

##### `CollabWire`

```foundation
fn CollabWire(self, session String) void
```

##### `Color`

```foundation
fn Color(self) String
```

##### `CurrentState`

```foundation
fn CurrentState(self) jsondoc.Object
```

##### `DisconnectHandler`

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `DropPeer`

```foundation
fn DropPeer(self, id String) void
```

##### `EmitEnded`

```foundation
fn EmitEnded(self, reason String) void
```

##### `EmitMessage`

```foundation
fn EmitMessage(self, o jsondoc.Object) void
```

##### `EmitPeerJoined`

```foundation
fn EmitPeerJoined(self, p LivePeer) void
```

##### `EmitPeerLeft`

```foundation
fn EmitPeerLeft(self, p LivePeer) void
```

##### `EmitPeersChanged`

```foundation
fn EmitPeersChanged(self) void
```

##### `EmitStateRequested`

```foundation
fn EmitStateRequested(self) void
```

##### `EmitWelcome`

```foundation
fn EmitWelcome(self, stateValue jsondoc.Object) void
```

##### `Fingerprint`

```foundation
fn Fingerprint(self) String
```

##### `Folder`

```foundation
fn Folder(self) String
```

##### `ForgetEnded`

```foundation
fn ForgetEnded(self, id u64) void
```

##### `ForgetMessage`

```foundation
fn ForgetMessage(self, id u64) void
```

##### `ForgetPeerJoined`

```foundation
fn ForgetPeerJoined(self, id u64) void
```

##### `ForgetPeerLeft`

```foundation
fn ForgetPeerLeft(self, id u64) void
```

##### `ForgetPeersChanged`

```foundation
fn ForgetPeersChanged(self, id u64) void
```

##### `ForgetStateRequested`

```foundation
fn ForgetStateRequested(self, id u64) void
```

##### `ForgetWelcome`

```foundation
fn ForgetWelcome(self, id u64) void
```

##### `Handle`

```foundation
fn Handle(self, o jsondoc.Object) void
```

##### `Host`

```foundation
fn Host(self, stateValue jsondoc.Object, port u32, address Option<String>) Result<bool, values.Fault>
```

##### `HostCollab`

```foundation
fn HostCollab(self, stateValue jsondoc.Object, person collab.Person, kind String, title String) Result<bool, values.Fault>
```

##### `HostSecure`

```foundation
fn HostSecure(self, stateValue jsondoc.Object, port u32, address Option<String>) Result<bool, values.Fault>
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Join`

```foundation
fn Join(self, link String) Result<bool, values.Fault>
```

##### `JoinCollab`

```foundation
fn JoinCollab(self, session String, snapshot String) void
```

##### `Leave`

```foundation
fn Leave(self) void
```

##### `Link`

```foundation
fn Link(self) String
```

##### `ListNames`

```foundation
fn ListNames(self) cells.List<String>
```

##### `Mode`

```foundation
fn Mode(self) LiveMode
```

##### `MyId`

```foundation
fn MyId(self) String
```

##### `MyPresence`

```foundation
fn MyPresence(self) jsondoc.Object
```

##### `Name`

```foundation
fn Name(self) String
```

##### `NextId`

```foundation
fn NextId(self) i32
```

##### `OnEnded`

```foundation
fn OnEnded(self, $handler fn(String) void) u64
```

##### `OnMessage`

```foundation
fn OnMessage(self, $handler fn(jsondoc.Object) void) u64
```

##### `OnPeerJoined`

```foundation
fn OnPeerJoined(self, $handler fn(LivePeer) void) u64
```

##### `OnPeerLeft`

```foundation
fn OnPeerLeft(self, $handler fn(LivePeer) void) u64
```

##### `OnPeersChanged`

```foundation
fn OnPeersChanged(self, $handler fn() void) u64
```

##### `OnSocket`

```foundation
fn OnSocket(self, conn websocket.Connection) void
```

##### `OnStateRequested`

```foundation
fn OnStateRequested(self, $handler fn() void) u64
```

##### `OnWelcome`

```foundation
fn OnWelcome(self, $handler fn(jsondoc.Object) void) u64
```

##### `Path`

```foundation
fn Path(self) String
```

##### `Peers`

```foundation
fn Peers(self) cells.Map<String, LivePeer>
```

##### `Poll`

```foundation
fn Poll(self) void
```

##### `PollId`

```foundation
fn PollId(self) u32
```

##### `Presence`

```foundation
fn Presence(self, info jsondoc.Object) void
```

##### `PresenceJson`

```foundation
fn PresenceJson(self, id String, nm String, colValue String, info jsondoc.Object) jsondoc.Object
```

##### `Processed`

```foundation
fn Processed(self) cells.Set<String>
```

##### `PublishState`

```foundation
fn PublishState(self, stateValue jsondoc.Object) void
```

##### `ReadFile`

```foundation
fn ReadFile(self, n String) jsondoc.Object
```

##### `ReadPresence`

```foundation
fn ReadPresence(self, o jsondoc.Object, ownValue bool) void
```

##### `Same`

```foundation
fn Same(self, other LiveSession) bool
```

##### `Scheme`

```foundation
fn Scheme(self) String
```

##### `Secure`

```foundation
fn Secure(self) bool
```

##### `Send`

```foundation
fn Send(self, o jsondoc.Object) void
```

##### `SendBye`

```foundation
fn SendBye(self, id String) void
```

##### `SendPresence`

```foundation
fn SendPresence(self, o jsondoc.Object, id String) void
```

##### `Seq`

```foundation
fn Seq(self) i32
```

##### `Server`

```foundation
fn Server(self) websocket.Server
```

##### `SetAgentJoinedId`

```foundation
fn SetAgentJoinedId(self, value i32) void
```

##### `SetAgentLeftId`

```foundation
fn SetAgentLeftId(self, value i32) void
```

##### `SetCollabEndedId`

```foundation
fn SetCollabEndedId(self, value u64) void
```

##### `SetCollabHosting`

```foundation
fn SetCollabHosting(self, value bool) void
```

##### `SetCollabJoinedId`

```foundation
fn SetCollabJoinedId(self, value u64) void
```

##### `SetCollabRawId`

```foundation
fn SetCollabRawId(self, value u64) void
```

##### `SetCollabSent`

```foundation
fn SetCollabSent(self, value i32) void
```

##### `SetCollabSession`

```foundation
fn SetCollabSession(self, value String) void
```

##### `SetColor`

```foundation
fn SetColor(self, value String) void
```

##### `SetCurrentState`

```foundation
fn SetCurrentState(self, value jsondoc.Object) void
```

##### `SetFingerprint`

```foundation
fn SetFingerprint(self, value String) void
```

##### `SetFolder`

```foundation
fn SetFolder(self, value String) void
```

##### `SetLink`

```foundation
fn SetLink(self, value String) void
```

##### `SetMode`

```foundation
fn SetMode(self, value LiveMode) void
```

##### `SetMyId`

```foundation
fn SetMyId(self, value String) void
```

##### `SetMyPresence`

```foundation
fn SetMyPresence(self, value jsondoc.Object) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetNextId`

```foundation
fn SetNextId(self, value i32) void
```

##### `SetPath`

```foundation
fn SetPath(self, value String) void
```

##### `SetPeers`

```foundation
fn SetPeers(self, value cells.Map<String, LivePeer>) void
```

##### `SetPollId`

```foundation
fn SetPollId(self, value u32) void
```

##### `SetProcessed`

```foundation
fn SetProcessed(self, value cells.Set<String>) void
```

##### `SetScheme`

```foundation
fn SetScheme(self, value String) void
```

##### `SetSecure`

```foundation
fn SetSecure(self, value bool) void
```

##### `SetSeq`

```foundation
fn SetSeq(self, value i32) void
```

##### `SetServer`

```foundation
fn SetServer(self, value websocket.Server) void
```

##### `SetSockets`

```foundation
fn SetSockets(self, value cells.Map<String, websocket.Connection>) void
```

##### `SetToken`

```foundation
fn SetToken(self, value String) void
```

##### `SetWs`

```foundation
fn SetWs(self, value websocket.Connection) void
```

##### `Sockets`

```foundation
fn Sockets(self) cells.Map<String, websocket.Connection>
```

##### `StartFolder`

```foundation
fn StartFolder(self, dir String, stateValue jsondoc.Object) Result<bool, values.Fault>
```

##### `Token`

```foundation
fn Token(self) String
```

##### `WriteFile`

```foundation
fn WriteFile(self, n String, o jsondoc.Object) void
```

##### `Ws`

```foundation
fn Ws(self) websocket.Connection
```

## Enums

### `LiveMode`

```foundation
enum LiveMode
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Host`

```foundation
Host
```

##### `Guest`

```foundation
Guest
```

##### `Folder`

```foundation
Folder
```

##### `Collab`

```foundation
Collab
```

## Functions

### `LiveModeOf`

Returns the value with a number, or the first one.

```foundation
fn LiveModeOf(value i32) LiveMode
```

### `LiveSessionCertificateFingerprint`

```foundation
fn LiveSessionCertificateFingerprint(cert streams.Certificate) String
```

### `LiveSessionDecode`

```foundation
fn LiveSessionDecode(data values.Octets) jsondoc.Object
```

### `LiveSessionDecodeText`

```foundation
fn LiveSessionDecodeText(text String) jsondoc.Object
```

### `LiveSessionEncode`

```foundation
fn LiveSessionEncode(o jsondoc.Object) String
```

### `LiveSessionLanAddress`

Returns the address this computer has on its network.

```foundation
fn LiveSessionLanAddress() String
```

### `LiveSessionLinkFingerprint`

```foundation
fn LiveSessionLinkFingerprint(link String) String
```

### `LiveSessionParseLink`

```foundation
fn LiveSessionParseLink(link String, scheme String, path String, &url String, &key String) bool
```

### `LiveSessionStamp`

```foundation
fn LiveSessionStamp() String
```

### `NewLivePeer`

```foundation
fn NewLivePeer() LivePeer
```

### `NewLiveSession`

```foundation
fn NewLiveSession(name String, scheme String, path String) LiveSession
```

### `NoLivePeer`

```foundation
fn NoLivePeer() LivePeer
```

### `NoLiveSession`

```foundation
fn NoLiveSession() LiveSession
```
