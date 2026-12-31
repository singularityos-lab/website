---
title: sinty.messaging
description: Public Foundation API of sinty.messaging, generated from the .fn sources.
sidebar:
  order: 29
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/messaging).

## Types

### `Attachment`

```foundation
struct Attachment
```

Implements: `cells.Handle<Attachment>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) Attachment
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsImage`

```foundation
fn IsImage(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Mime`

```foundation
fn Mime(self) String
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Path`

```foundation
fn Path(self) String
```

##### `Same`

```foundation
fn Same(self, other Attachment) bool
```

##### `SetMime`

```foundation
fn SetMime(self, value String) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetPath`

```foundation
fn SetPath(self, value String) void
```

##### `SetSize`

```foundation
fn SetSize(self, value i64) void
```

##### `SetUrl`

```foundation
fn SetUrl(self, value String) void
```

##### `Size`

```foundation
fn Size(self) i64
```

##### `ToJson`

```foundation
fn ToJson(self) jsondoc.Object
```

##### `Url`

```foundation
fn Url(self) String
```

### `ChannelActions`

What a service can do on its channel. The missing operations answer as a service without them.

```foundation
struct ChannelActions
```

#### Fields

##### `Conversations`

```foundation
Conversations fn(streams.Cancellable) Result<cells.List<Conversation>, values.Fault>
```

##### `Messages`

```foundation
Messages fn(String, Option<String>, i32, streams.Cancellable) Result<cells.List<Message>, values.Fault>
```

##### `Send`

```foundation
Send fn(String, String, Option<String>, streams.Cancellable) Result<Message, values.Fault>
```

##### `Upload`

```foundation
Upload Option<fn(String, platform.File, String, streams.Cancellable) Result<Message, values.Fault>>
```

##### `MarkRead`

```foundation
MarkRead Option<fn(String, String, streams.Cancellable) Result<bool, values.Fault>>
```

##### `Edit`

```foundation
Edit Option<fn(String, String, String, streams.Cancellable) Result<bool, values.Fault>>
```

##### `Remove`

```foundation
Remove Option<fn(String, String, streams.Cancellable) Result<bool, values.Fault>>
```

##### `React`

```foundation
React Option<fn(String, String, String, bool, streams.Cancellable) Result<bool, values.Fault>>
```

##### `Start`

```foundation
Start Option<fn(String, streams.Cancellable) Result<String, values.Fault>>
```

##### `Download`

```foundation
Download Option<fn(Attachment, streams.Cancellable) Result<values.Octets, values.Fault>>
```

##### `SearchPeople`

```foundation
SearchPeople Option<fn(String, streams.Cancellable) Result<cells.List<Peer>, values.Fault>>
```

##### `Wait`

```foundation
Wait Option<fn(String, String, streams.Cancellable) Result<bool, values.Fault>>
```

##### `Close`

```foundation
Close Option<fn() void>
```

### `ChatChannel`

```foundation
struct ChatChannel
```

Implements: `cells.Handle<ChatChannel>`.

#### Methods

##### `AccountId`

```foundation
fn AccountId(self) String
```

##### `Attention`

```foundation
fn Attention(self) String
```

##### `Clone`

```foundation
fn Clone(self) ChatChannel
```

##### `Close`

Ends what the channel keeps open.

```foundation
fn Close(self) void
```

##### `Conversations`

Lists the conversations of the channel.

```foundation
fn Conversations(self, cancel streams.Cancellable) Result<cells.List<Conversation>, values.Fault>
```

##### `DisconnectHandler`

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `Download`

Returns the content of an attachment; null when the service has none.

```foundation
fn Download(self, attachment Attachment, cancel streams.Cancellable) Result<values.Octets, values.Fault>
```

##### `Edit`

Changes the text of a sent message.

```foundation
fn Edit(self, conversation String, message String, text String, cancel streams.Cancellable) Result<bool, values.Fault>
```

##### `EmitConversationsChanged`

```foundation
fn EmitConversationsChanged(self) void
```

##### `EmitIncoming`

```foundation
fn EmitIncoming(self, conversation String, messages cells.List<Message>) void
```

##### `Features`

```foundation
fn Features(self) i32
```

##### `ForgetConversationsChanged`

```foundation
fn ForgetConversationsChanged(self, id u64) void
```

##### `ForgetIncoming`

```foundation
fn ForgetIncoming(self, id u64) void
```

##### `IconName`

```foundation
fn IconName(self) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IdValue`

```foundation
fn IdValue(self) String
```

##### `Implement`

Gives the channel the operations of its service.

```foundation
fn Implement(self, $actions ChannelActions) void
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `MarkRead`

Tells the service how far a conversation was read.

```foundation
fn MarkRead(self, conversation String, message String, cancel streams.Cancellable) Result<bool, values.Fault>
```

##### `Messages`

Lists the messages of a conversation after one of them, or the last ones.

```foundation
fn Messages(self, conversation String, after Option<String>, limit i32, cancel streams.Cancellable) Result<cells.List<Message>, values.Fault>
```

##### `OnConversationsChanged`

```foundation
fn OnConversationsChanged(self, $handler fn() void) u64
```

##### `OnIncoming`

```foundation
fn OnIncoming(self, $handler fn(String, cells.List<Message>) void) u64
```

##### `PollSeconds`

```foundation
fn PollSeconds(self) u32
```

##### `ProviderId`

```foundation
fn ProviderId(self) String
```

##### `React`

Adds or takes back a reaction.

```foundation
fn React(self, conversation String, message String, emoji String, add bool, cancel streams.Cancellable) Result<bool, values.Fault>
```

##### `Realtime`

```foundation
fn Realtime(self) Realtime
```

##### `Remove`

Deletes a sent message.

```foundation
fn Remove(self, conversation String, message String, cancel streams.Cancellable) Result<bool, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other ChatChannel) bool
```

##### `SearchPeople`

Finds people to write to.

```foundation
fn SearchPeople(self, query String, cancel streams.Cancellable) Result<cells.List<Peer>, values.Fault>
```

##### `SelfId`

```foundation
fn SelfId(self) String
```

##### `Send`

Sends a text and returns the message as the service keeps it.

```foundation
fn Send(self, conversation String, text String, replyTo Option<String>, cancel streams.Cancellable) Result<Message, values.Fault>
```

##### `SetAccountId`

```foundation
fn SetAccountId(self, value String) void
```

##### `SetAttention`

```foundation
fn SetAttention(self, value String) void
```

##### `SetFeatures`

```foundation
fn SetFeatures(self, value i32) void
```

##### `SetIconName`

```foundation
fn SetIconName(self, value String) void
```

##### `SetIdValue`

```foundation
fn SetIdValue(self, value String) void
```

##### `SetPollSeconds`

```foundation
fn SetPollSeconds(self, value u32) void
```

##### `SetProviderId`

```foundation
fn SetProviderId(self, value String) void
```

##### `SetRealtime`

```foundation
fn SetRealtime(self, value Realtime) void
```

##### `SetSelfId`

```foundation
fn SetSelfId(self, value String) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, value String) void
```

##### `Start`

Starts a conversation with somebody and returns its id.

```foundation
fn Start(self, peer String, cancel streams.Cancellable) Result<String, values.Fault>
```

##### `Supports`

```foundation
fn Supports(self, f i32) bool
```

##### `Title`

```foundation
fn Title(self) String
```

##### `Upload`

Sends a file with a caption.

```foundation
fn Upload(self, conversation String, file platform.File, caption String, cancel streams.Cancellable) Result<Message, values.Fault>
```

##### `Wait`

Waits for news after a message; tells whether there are any.

```foundation
fn Wait(self, conversation String, after String, cancel streams.Cancellable) Result<bool, values.Fault>
```

##### `Weak`

Returns a reference that does not keep the channel, for its own operations.

```foundation
fn Weak(self) WeakChannel
```

### `Conversation`

```foundation
struct Conversation
```

Implements: `cells.Handle<Conversation>`.

#### Methods

##### `Activity`

```foundation
fn Activity(self) i64
```

##### `AvatarUrl`

```foundation
fn AvatarUrl(self) String
```

##### `Clone`

```foundation
fn Clone(self) Conversation
```

##### `Counts`

```foundation
fn Counts(self) bool
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IdValue`

```foundation
fn IdValue(self) String
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Kind`

```foundation
fn Kind(self) ConversationKind
```

##### `LastAuthor`

```foundation
fn LastAuthor(self) String
```

##### `LastPreview`

```foundation
fn LastPreview(self) String
```

##### `Mentioned`

```foundation
fn Mentioned(self) bool
```

##### `MentionsOnly`

```foundation
fn MentionsOnly(self) bool
```

##### `Muted`

```foundation
fn Muted(self) bool
```

##### `Peer`

```foundation
fn Peer(self) String
```

##### `ReadOnly`

```foundation
fn ReadOnly(self) bool
```

##### `Same`

```foundation
fn Same(self, other Conversation) bool
```

##### `SetActivity`

```foundation
fn SetActivity(self, value i64) void
```

##### `SetAvatarUrl`

```foundation
fn SetAvatarUrl(self, value String) void
```

##### `SetIdValue`

```foundation
fn SetIdValue(self, value String) void
```

##### `SetKind`

```foundation
fn SetKind(self, value ConversationKind) void
```

##### `SetLastAuthor`

```foundation
fn SetLastAuthor(self, value String) void
```

##### `SetLastPreview`

```foundation
fn SetLastPreview(self, value String) void
```

##### `SetMentioned`

```foundation
fn SetMentioned(self, value bool) void
```

##### `SetMentionsOnly`

```foundation
fn SetMentionsOnly(self, value bool) void
```

##### `SetMuted`

```foundation
fn SetMuted(self, value bool) void
```

##### `SetPeer`

```foundation
fn SetPeer(self, value String) void
```

##### `SetReadOnly`

```foundation
fn SetReadOnly(self, value bool) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, value String) void
```

##### `SetUnread`

```foundation
fn SetUnread(self, value i32) void
```

##### `Title`

```foundation
fn Title(self) String
```

##### `ToJson`

```foundation
fn ToJson(self) jsondoc.Object
```

##### `Unread`

```foundation
fn Unread(self) i32
```

### `Message`

```foundation
struct Message
```

Implements: `cells.Handle<Message>`.

#### Methods

##### `Attachments`

```foundation
fn Attachments(self) cells.List<Attachment>
```

##### `AuthorId`

```foundation
fn AuthorId(self) String
```

##### `AuthorName`

```foundation
fn AuthorName(self) String
```

##### `Clone`

```foundation
fn Clone(self) Message
```

##### `Conversation`

```foundation
fn Conversation(self) String
```

##### `Deleted`

```foundation
fn Deleted(self) bool
```

##### `Edited`

```foundation
fn Edited(self) bool
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IdValue`

```foundation
fn IdValue(self) String
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Outgoing`

```foundation
fn Outgoing(self) bool
```

##### `OwnReactions`

```foundation
fn OwnReactions(self) cells.Set<String>
```

##### `Preview`

```foundation
fn Preview(self) String
```

##### `Reactions`

```foundation
fn Reactions(self) cells.Map<String, i32>
```

##### `ReplyPreview`

```foundation
fn ReplyPreview(self) String
```

##### `ReplyTo`

```foundation
fn ReplyTo(self) String
```

##### `Same`

```foundation
fn Same(self, other Message) bool
```

##### `SetAttachments`

```foundation
fn SetAttachments(self, value cells.List<Attachment>) void
```

##### `SetAuthorId`

```foundation
fn SetAuthorId(self, value String) void
```

##### `SetAuthorName`

```foundation
fn SetAuthorName(self, value String) void
```

##### `SetConversation`

```foundation
fn SetConversation(self, value String) void
```

##### `SetDeleted`

```foundation
fn SetDeleted(self, value bool) void
```

##### `SetEdited`

```foundation
fn SetEdited(self, value bool) void
```

##### `SetIdValue`

```foundation
fn SetIdValue(self, value String) void
```

##### `SetOutgoing`

```foundation
fn SetOutgoing(self, value bool) void
```

##### `SetOwnReactions`

```foundation
fn SetOwnReactions(self, value cells.Set<String>) void
```

##### `SetReactions`

```foundation
fn SetReactions(self, value cells.Map<String, i32>) void
```

##### `SetReplyPreview`

```foundation
fn SetReplyPreview(self, value String) void
```

##### `SetReplyTo`

```foundation
fn SetReplyTo(self, value String) void
```

##### `SetState`

```foundation
fn SetState(self, value MessageState) void
```

##### `SetSystem`

```foundation
fn SetSystem(self, value bool) void
```

##### `SetText`

```foundation
fn SetText(self, value String) void
```

##### `SetTime`

```foundation
fn SetTime(self, value i64) void
```

##### `State`

```foundation
fn State(self) MessageState
```

##### `System`

```foundation
fn System(self) bool
```

##### `Text`

```foundation
fn Text(self) String
```

##### `Time`

```foundation
fn Time(self) i64
```

##### `ToJson`

```foundation
fn ToJson(self) jsondoc.Object
```

### `Peer`

```foundation
struct Peer
```

Implements: `cells.Handle<Peer>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) Peer
```

##### `Detail`

```foundation
fn Detail(self) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IdValue`

```foundation
fn IdValue(self) String
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Same`

```foundation
fn Same(self, other Peer) bool
```

##### `SetDetail`

```foundation
fn SetDetail(self, value String) void
```

##### `SetIdValue`

```foundation
fn SetIdValue(self, value String) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

### `Provider`

Something that finds channels: an account, a phone, an integration.

```foundation
struct Provider
```

Implements: `cells.Handle<Provider>`.

#### Methods

##### `Clone`

Returns another owner of the same provider.

```foundation
fn Clone(self) Provider
```

##### `DisconnectHandler`

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `Discover`

Finds the channels there are now.

```foundation
fn Discover(self) Result<cells.List<ChatChannel>, values.Fault>
```

##### `EmitChannelsChanged`

```foundation
fn EmitChannelsChanged(self) void
```

##### `ForgetChannelsChanged`

```foundation
fn ForgetChannelsChanged(self, id u64) void
```

##### `IconName`

```foundation
fn IconName(self) String
```

##### `Id`

Returns a number of its own for every provider.

```foundation
fn Id(self) u64
```

##### `IdValue`

```foundation
fn IdValue(self) String
```

##### `Implement`

Gives the provider its name and its way of finding channels.

```foundation
fn Implement(self, id String, name String, iconName String, $discover fn() Result<cells.List<ChatChannel>, values.Fault>) void
```

##### `IsNull`

Tells whether there is no provider.

```foundation
fn IsNull(self) bool
```

##### `Name`

```foundation
fn Name(self) String
```

##### `OnChannelsChanged`

```foundation
fn OnChannelsChanged(self, $handler fn() void) u64
```

##### `Same`

Tells whether both are the same provider.

```foundation
fn Same(self, other Provider) bool
```

##### `Weak`

Returns a reference that does not keep the provider, for its own operations.

```foundation
fn Weak(self) WeakProvider
```

### `WeakChannel`

Reaches a channel without keeping it.

```foundation
struct WeakChannel
```

#### Methods

##### `Clone`

Returns another reference to the same channel.

```foundation
fn Clone(self) WeakChannel
```

##### `Get`

Returns the channel, or the null one when it is gone.

```foundation
fn Get(self) ChatChannel
```

### `WeakProvider`

Reaches a provider without keeping it.

```foundation
struct WeakProvider
```

#### Methods

##### `Clone`

Returns another reference to the same provider.

```foundation
fn Clone(self) WeakProvider
```

##### `Get`

Returns the provider, or the null one when it is gone.

```foundation
fn Get(self) Provider
```

## Enums

### `ConversationKind`

```foundation
enum ConversationKind
```

#### Methods

##### `ToId`

```foundation
fn ToId(self) String
```

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Direct`

```foundation
Direct
```

##### `Group`

```foundation
Group
```

##### `Channel`

```foundation
Channel
```

### `MessageState`

```foundation
enum MessageState
```

#### Methods

##### `ToId`

```foundation
fn ToId(self) String
```

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Sent`

```foundation
Sent
```

##### `Pending`

```foundation
Pending
```

##### `Failed`

```foundation
Failed
```

### `Realtime`

```foundation
enum Realtime
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Poll`

```foundation
Poll
```

##### `LongPoll`

```foundation
LongPoll
```

##### `Push`

```foundation
Push
```

## Functions

### `AttachmentFromJson`

```foundation
fn AttachmentFromJson(o jsondoc.Object) Attachment
```

### `ConversationFromJson`

```foundation
fn ConversationFromJson(o jsondoc.Object) Conversation
```

### `ConversationKindOf`

Returns the value with a number, or the first one.

```foundation
fn ConversationKindOf(value i32) ConversationKind
```

### `ConversationKindParse`

```foundation
fn ConversationKindParse(id String) ConversationKind
```

### `FeatureAttachments`

The feature of channels that take files.

```foundation
fn FeatureAttachments() i32
```

### `FeatureDelete`

The feature of channels that delete messages.

```foundation
fn FeatureDelete() i32
```

### `FeatureEdit`

The feature of channels that change sent messages.

```foundation
fn FeatureEdit() i32
```

### `FeatureNewConversation`

The feature of channels that start conversations.

```foundation
fn FeatureNewConversation() i32
```

### `FeatureReactions`

The feature of channels that take reactions.

```foundation
fn FeatureReactions() i32
```

### `FeatureReadMarkers`

The feature of channels that record what was read.

```foundation
fn FeatureReadMarkers() i32
```

### `FeatureReplies`

The feature of channels that quote the message they answer.

```foundation
fn FeatureReplies() i32
```

### `FreshChannel`

Returns a channel with the usual values; Implement gives it its operations.

```foundation
fn FreshChannel() ChatChannel
```

### `FreshProvider`

Returns a provider without a name; Implement gives it its operations.

```foundation
fn FreshProvider() Provider
```

### `MessageFromJson`

```foundation
fn MessageFromJson(o jsondoc.Object) Message
```

### `MessageStateOf`

Returns the value with a number, or the first one.

```foundation
fn MessageStateOf(value i32) MessageState
```

### `MessageStateParse`

```foundation
fn MessageStateParse(id String) MessageState
```

### `NewAttachment`

```foundation
fn NewAttachment() Attachment
```

### `NewChannelActions`

Returns the operations every service has; set the others on the result.

```foundation
fn NewChannelActions($conversations fn(streams.Cancellable) Result<cells.List<Conversation>, values.Fault>, $messages fn(String, Option<String>, i32, streams.Cancellable) Result<cells.List<Message>, values.Fault>, $send fn(String, String, Option<String>, streams.Cancellable) Result<Message, values.Fault>) ChannelActions
```

### `NewConversation`

```foundation
fn NewConversation() Conversation
```

### `NewMessage`

```foundation
fn NewMessage() Message
```

### `NewPeer`

```foundation
fn NewPeer(id String, name String, detail String) Peer
```

### `NoAttachment`

```foundation
fn NoAttachment() Attachment
```

### `NoChannel`

Returns the missing channel.

```foundation
fn NoChannel() ChatChannel
```

### `NoConversation`

```foundation
fn NoConversation() Conversation
```

### `NoMessage`

```foundation
fn NoMessage() Message
```

### `NoPeer`

```foundation
fn NoPeer() Peer
```

### `NoProvider`

Returns the missing provider.

```foundation
fn NoProvider() Provider
```

### `OfferProvider`

Offers a provider from the entry of a plugin; the application that loads the plugin takes it.

```foundation
fn OfferProvider(provider Provider) void
```

### `RealtimeOf`

Returns the value with a number, or the first one.

```foundation
fn RealtimeOf(value i32) Realtime
```

### `TakeOfferedProvider`

Takes the provider offered first, or a null one.

```foundation
fn TakeOfferedProvider() Provider
```
