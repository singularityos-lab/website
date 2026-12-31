---
title: sinty.appcore
description: Public Foundation API of sinty.appcore, generated from the .fn sources.
sidebar:
  order: 3
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/appcore).

## Types

### `BusLink`

A connection to a message bus that may be missing, for calls that pause the running work.

```foundation
struct BusLink
```

Implements: `cells.Handle<BusLink>`.

#### Methods

##### `Bus`

Returns the connection itself.

```foundation
fn Bus(self) sinty.Bus
```

##### `Call`

Calls a method and pauses until the answer; a reply type other than the expected one is a fault.

```foundation
fn Call(self, name String, path String, iface String, method String, args Variant, replyType String, milliseconds i32) Result<Variant, values.Fault>
```

##### `CallRunning`

Calls a method of a service that already runs; the call does not start it.

```foundation
fn CallRunning(self, name String, path String, iface String, method String, args Variant, replyType String, milliseconds i32) Result<Variant, values.Fault>
```

##### `Clone`

Returns another owner of the same connection.

```foundation
fn Clone(self) BusLink
```

##### `Emit`

Sends a signal.

```foundation
fn Emit(self, path String, iface String, member String, args Variant) void
```

##### `Id`

Returns a number of its own for every connection.

```foundation
fn Id(self) u64
```

##### `IsNull`

Tells whether there is no connection.

```foundation
fn IsNull(self) bool
```

##### `Same`

Tells whether both are the same connection.

```foundation
fn Same(self, other BusLink) bool
```

##### `Subscribe`

Follows a signal; the handler gets the path, the interface, the member and the values. Empty filters match everything.

```foundation
fn Subscribe(self, sender String, iface String, member String, path String, $handler fn(String, String, String, Variant) void) u32
```

##### `Unsubscribe`

Stops following a signal.

```foundation
fn Unsubscribe(self, id u32) void
```

### `HttpMessage`

A request and, once it was sent, what the server answered beside the body. Clones are the same one.

```foundation
struct HttpMessage
```

Implements: `cells.Handle<HttpMessage>`.

#### Methods

##### `Address`

Returns the address, which after an answer is the one that gave it.

```foundation
fn Address(self) String
```

##### `Clone`

```foundation
fn Clone(self) HttpMessage
```

##### `FollowsRedirects`

Tells whether a redirect is followed.

```foundation
fn FollowsRedirects(self) bool
```

##### `GetMethod`

```foundation
fn GetMethod(self) String
```

##### `GetRequestHeaders`

```foundation
fn GetRequestHeaders(self) MessageHeaders
```

##### `GetResponseHeaders`

```foundation
fn GetResponseHeaders(self) MessageHeaders
```

##### `GetUri`

```foundation
fn GetUri(self) Uri
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `ReasonPhrase`

```foundation
fn ReasonPhrase(self) String
```

##### `Same`

```foundation
fn Same(self, other HttpMessage) bool
```

##### `SetFollowsRedirects`

```foundation
fn SetFollowsRedirects(self, value bool) void
```

##### `SetMethod`

```foundation
fn SetMethod(self, value String) void
```

##### `SetNtlmLogin`

Answers an NTLM server with this name and secret; the name may carry the domain before a backslash.

```foundation
fn SetNtlmLogin(self, user String, secret String) void
```

##### `SetRequestBodyFromBytes`

Sends these bytes with the request; an empty kind leaves the content type alone.

```foundation
fn SetRequestBodyFromBytes(self, kind String, body values.Octets) void
```

##### `SetTrustsAny`

```foundation
fn SetTrustsAny(self, value bool) void
```

##### `StatusCode`

Returns the status of the answer, or 0 before there is one.

```foundation
fn StatusCode(self) u32
```

##### `TrustsAny`

Tells whether any certificate of the server is accepted.

```foundation
fn TrustsAny(self) bool
```

### `HttpServer`

A small HTTP server on this computer. Clones are the same server.

```foundation
struct HttpServer
```

Implements: `cells.Handle<HttpServer>`.

#### Methods

##### `AddHandler`

Answers the requests under a path, or every request when the path is empty; the longest path wins.
The function receives the decoded path and the fields of the query, null when there is none.

```foundation
fn AddHandler(self, path String, $answer fn(ServerMessage, String, cells.Map<String, String>) void) void
```

##### `Clone`

```foundation
fn Clone(self) HttpServer
```

##### `Disconnect`

Stops listening and drops every connection.

```foundation
fn Disconnect(self) void
```

##### `GetUris`

Returns the addresses it answers at.

```foundation
fn GetUris(self) cells.List<Uri>
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `ListenAll`

Listens on a port of every address of this computer; port 0 takes a free one.

```foundation
fn ListenAll(self, port u16, ipv6 bool) Result<bool, values.Fault>
```

##### `ListenLocal`

Listens on a port of this computer only; port 0 takes a free one.

```foundation
fn ListenLocal(self, port u16, ipv6 bool) Result<bool, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other HttpServer) bool
```

### `HttpSession`

Sends requests for work that can pause, with a name, a patience and a number of connections to each server.

```foundation
struct HttpSession
```

Implements: `cells.Handle<HttpSession>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) HttpSession
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `ReadBody`

Sends a message and returns its body, or a fault when the server sends more than a number of bytes.

```foundation
fn ReadBody(self, message HttpMessage, limit i64, cancel streams.Cancellable) Result<values.Octets, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other HttpSession) bool
```

##### `Send`

Sends a request and returns the stream of the body once the status and headers are in the message.

```foundation
fn Send(self, message HttpMessage, cancel streams.Cancellable) Result<streams.InputStream, values.Fault>
```

##### `SendAndRead`

Sends a request and returns the whole body; the status and headers are in the message.

```foundation
fn SendAndRead(self, message HttpMessage, cancel streams.Cancellable) Result<values.Octets, values.Fault>
```

##### `SendLimited`

Does what SendAndRead does, and stops reading once the body is larger than a number of bytes.

```foundation
fn SendLimited(self, message HttpMessage, limit i32, cancel streams.Cancellable) Result<values.Octets, values.Fault>
```

##### `SetMaxConnsPerHost`

```foundation
fn SetMaxConnsPerHost(self, value i32) void
```

##### `SetTimeout`

Sets the seconds without an answer after which a request fails; 0 waits an hour.

```foundation
fn SetTimeout(self, seconds u32) void
```

##### `SetUserAgent`

```foundation
fn SetUserAgent(self, value String) void
```

##### `Timeout`

```foundation
fn Timeout(self) u32
```

##### `UserAgent`

```foundation
fn UserAgent(self) String
```

### `MailServer`

A server that takes the mail of a domain; the lowest preference comes first.

```foundation
struct MailServer
```

#### Fields

##### `Preference`

```foundation
Preference u16
```

##### `Host`

```foundation
Host String
```

### `MessageHeaders`

The header lines of a request or of its answer, for several owners; names match whatever their case.

```foundation
struct MessageHeaders
```

Implements: `cells.Handle<MessageHeaders>`.

#### Methods

##### `Append`

Adds a line, also when the name is there already.

```foundation
fn Append(self, name String, value String) void
```

##### `Clear`

```foundation
fn Clear(self) void
```

##### `Clone`

```foundation
fn Clone(self) MessageHeaders
```

##### `Foreach`

Visits every line in order.

```foundation
fn Foreach(self, visit fn(String, String) void) void
```

##### `GetContentLength`

Returns the length the headers give, or 0.

```foundation
fn GetContentLength(self) i64
```

##### `GetContentParameter`

Returns one parameter of the content type, such as charset.

```foundation
fn GetContentParameter(self, name String) Option<String>
```

##### `GetContentType`

Returns the kind of the content without its parameters.

```foundation
fn GetContentType(self) Option<String>
```

##### `GetList`

Returns every value with this name, joined with commas.

```foundation
fn GetList(self, name String) Option<String>
```

##### `GetOne`

Returns the last value with this name.

```foundation
fn GetOne(self, name String) Option<String>
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Remove`

```foundation
fn Remove(self, name String) void
```

##### `Replace`

Sets the only line with this name.

```foundation
fn Replace(self, name String, value String) void
```

##### `Same`

```foundation
fn Same(self, other MessageHeaders) bool
```

##### `SetContentType`

```foundation
fn SetContentType(self, kind String) void
```

### `ServerMessage`

A request that a server received, with the answer being made for it. Clones are the same request.

```foundation
struct ServerMessage
```

Implements: `cells.Handle<ServerMessage>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) ServerMessage
```

##### `GetMethod`

```foundation
fn GetMethod(self) String
```

##### `GetRemoteHost`

```foundation
fn GetRemoteHost(self) String
```

##### `GetRequestBody`

```foundation
fn GetRequestBody(self) values.Octets
```

##### `GetRequestHeaders`

```foundation
fn GetRequestHeaders(self) MessageHeaders
```

##### `GetResponseHeaders`

```foundation
fn GetResponseHeaders(self) MessageHeaders
```

##### `GetStatus`

```foundation
fn GetStatus(self) u32
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Pause`

Holds the answer back until Unpause.

```foundation
fn Pause(self) void
```

##### `Same`

```foundation
fn Same(self, other ServerMessage) bool
```

##### `SetResponse`

Answers with these bytes; an empty kind leaves the content type alone.

```foundation
fn SetResponse(self, kind String, body values.Octets) void
```

##### `SetStatus`

```foundation
fn SetStatus(self, status u32) void
```

##### `Target`

The path and query the client asked for, as it wrote them.

```foundation
fn Target(self) String
```

##### `Unpause`

```foundation
fn Unpause(self) void
```

### `Settings`

The settings of a schema, for several owners.

```foundation
struct Settings
```

#### Methods

##### `Apply`

```foundation
fn Apply(self) void
```

##### `Clone`

```foundation
fn Clone(self) Settings
```

##### `Delay`

```foundation
fn Delay(self) void
```

##### `Disconnect`

```foundation
fn Disconnect(self, id u64) void
```

##### `GetBoolean`

```foundation
fn GetBoolean(self, key String) bool
```

##### `GetDouble`

```foundation
fn GetDouble(self, key String) f64
```

##### `GetEnum`

```foundation
fn GetEnum(self, key String) i32
```

##### `GetInt`

```foundation
fn GetInt(self, key String) i32
```

##### `GetInt64`

```foundation
fn GetInt64(self, key String) i64
```

##### `GetString`

```foundation
fn GetString(self, key String) String
```

##### `GetStrv`

```foundation
fn GetStrv(self, key String) cells.List<String>
```

##### `GetUint`

```foundation
fn GetUint(self, key String) u32
```

##### `GetUserValue`

```foundation
fn GetUserValue(self, key String) Variant
```

##### `GetValue`

```foundation
fn GetValue(self, key String) Variant
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `IsWritable`

```foundation
fn IsWritable(self, key String) bool
```

##### `OnChanged`

Runs the handler when a key changes, any key with an empty detail.

```foundation
fn OnChanged(self, detail String, $handler fn(String) void) u64
```

##### `Reset`

```foundation
fn Reset(self, key String) void
```

##### `Revert`

```foundation
fn Revert(self) void
```

##### `Same`

```foundation
fn Same(self, other Settings) bool
```

##### `SetBoolean`

```foundation
fn SetBoolean(self, key String, value bool) bool
```

##### `SetDouble`

```foundation
fn SetDouble(self, key String, value f64) bool
```

##### `SetEnum`

```foundation
fn SetEnum(self, key String, value i32) bool
```

##### `SetInt`

```foundation
fn SetInt(self, key String, value i32) bool
```

##### `SetInt64`

```foundation
fn SetInt64(self, key String, value i64) bool
```

##### `SetString`

```foundation
fn SetString(self, key String, value String) bool
```

##### `SetStrv`

```foundation
fn SetStrv(self, key String, values cells.List<String>) bool
```

##### `SetUint`

```foundation
fn SetUint(self, key String, value u32) bool
```

##### `SetValue`

```foundation
fn SetValue(self, key String, value Variant) bool
```

##### `Store`

Returns the plain settings.

```foundation
fn Store(self) gio.Settings
```

### `Uri`

The parts of an absolute address, decoded.

```foundation
struct Uri
```

Implements: `cells.Handle<Uri>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) Uri
```

##### `GetFragment`

```foundation
fn GetFragment(self) Option<String>
```

##### `GetHost`

```foundation
fn GetHost(self) Option<String>
```

##### `GetPath`

```foundation
fn GetPath(self) String
```

##### `GetPort`

```foundation
fn GetPort(self) i32
```

##### `GetQuery`

```foundation
fn GetQuery(self) Option<String>
```

##### `GetScheme`

```foundation
fn GetScheme(self) String
```

##### `GetUserinfo`

```foundation
fn GetUserinfo(self) Option<String>
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other Uri) bool
```

##### `ToString`

Writes the address, escaping what each part does not allow.

```foundation
fn ToString(self) String
```

### `Variant`

A value of D-Bus, of settings or of an action, for several owners.

```foundation
struct Variant
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Variant
```

##### `Equal`

```foundation
fn Equal(self, other Variant) bool
```

##### `GetBoolean`

```foundation
fn GetBoolean(self) bool
```

##### `GetChildValue`

```foundation
fn GetChildValue(self, index i32) Variant
```

##### `GetDataAsBytes`

Returns the serialized bytes of the value, for a byte array the bytes in it.

```foundation
fn GetDataAsBytes(self) values.Octets
```

##### `GetDouble`

```foundation
fn GetDouble(self) f64
```

##### `GetInt32`

```foundation
fn GetInt32(self) i32
```

##### `GetInt64`

```foundation
fn GetInt64(self) i64
```

##### `GetString`

```foundation
fn GetString(self) String
```

##### `GetStrv`

```foundation
fn GetStrv(self) cells.List<String>
```

##### `GetTypeString`

```foundation
fn GetTypeString(self) String
```

##### `GetUint32`

```foundation
fn GetUint32(self) u32
```

##### `GetUint64`

```foundation
fn GetUint64(self) u64
```

##### `GetVariant`

Returns what a boxed value holds.

```foundation
fn GetVariant(self) Variant
```

##### `IsNormalForm`

Tells whether the serialized bytes are the only correct ones for the value, so that nothing in them is broken or hidden.

```foundation
fn IsNormalForm(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `IsOfType`

```foundation
fn IsOfType(self, kind String) bool
```

##### `LookupValue`

Returns the value of a key of a dictionary, nil when it is missing or has another type.

```foundation
fn LookupValue(self, key String, kind String) Variant
```

##### `NChildren`

Counts the members of a container.

```foundation
fn NChildren(self) i32
```

##### `Print`

```foundation
fn Print(self, annotate bool) String
```

##### `Same`

```foundation
fn Same(self, other Variant) bool
```

##### `Value`

Returns the plain value.

```foundation
fn Value(self) gvariant.Variant
```

### `VariantBuilder`

Collects the members of an array, a dictionary or a tuple.

```foundation
struct VariantBuilder
```

#### Methods

##### `AddEntry`

Adds a key with its value, boxed when the dictionary holds boxed values.

```foundation
fn AddEntry(self, key Variant, value Variant) void
```

##### `AddValue`

```foundation
fn AddValue(self, value Variant) void
```

##### `Clone`

```foundation
fn Clone(self) VariantBuilder
```

##### `End`

```foundation
fn End(self) Variant
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other VariantBuilder) bool
```

### `VariantDict`

A dictionary of texts and values that can change.

```foundation
struct VariantDict
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) VariantDict
```

##### `Contains`

```foundation
fn Contains(self, key String) bool
```

##### `End`

Returns the dictionary as a value of type a{sv}.

```foundation
fn End(self) Variant
```

##### `InsertValue`

```foundation
fn InsertValue(self, key String, value Variant) void
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `LookupValue`

Returns the value of a key, nil when it is missing or has another type.

```foundation
fn LookupValue(self, key String, kind String) Variant
```

##### `Remove`

```foundation
fn Remove(self, key String) bool
```

##### `Same`

```foundation
fn Same(self, other VariantDict) bool
```

### `VariantIter`

Walks the members of a value.

```foundation
struct VariantIter
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) VariantIter
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `NChildren`

```foundation
fn NChildren(self) i32
```

##### `NextValue`

Returns the next member, nil after the last one.

```foundation
fn NextValue(self) Variant
```

##### `Same`

```foundation
fn Same(self, other VariantIter) bool
```

## Functions

### `AddAsyncIntent`

Adds an intent whose answer can pause: it runs as work of its own and the caller waits for it.

```foundation
fn AddAsyncIntent(host sinty.AppHost, name String, description String, schema String, risk sinty.IntentRisk, $answer fn(jsondoc.Object) Result<jsondoc.Node, values.Fault>) void
```

### `AddIntent`

Adds an intent answered by a function that takes the arguments as a tree and returns one or a fault.

```foundation
fn AddIntent(host sinty.AppHost, name String, description String, schema String, risk sinty.IntentRisk, $answer fn(jsondoc.Object) Result<jsondoc.Node, values.Fault>) void
```

### `BuildUri`

```foundation
fn BuildUri(scheme String, userinfo Option<String>, host Option<String>, port i32, path String, query Option<String>, fragment Option<String>) Uri
```

### `BusFailureName`

The D-Bus error name GDBus sends for a fault that an exported method raises.

```foundation
fn BusFailureName(fault values.Fault) String
```

### `BusLinkOf`

Shares a connection.

```foundation
fn BusLinkOf(bus sinty.Bus) BusLink
```

### `CallCapability`

Calls a method of the app that answers an interface, started first when it does not run; the running work pauses until the reply is there.

```foundation
fn CallCapability(named String, method String, args Variant) Result<Variant, values.Fault>
```

### `CheckUri`

```foundation
fn CheckUri(source String) Result<bool, values.Fault>
```

### `ChooseColor`

Shows a color dialog and pauses the running work until the answer. A dismissed dialog gives the fault
Sit.DialogError.DISMISSED.

```foundation
fn ChooseColor(parent Option<sit.Window>, dialog sit.ColorDialog, initial Option<sit.Rgba>) Result<sit.Rgba, values.Fault>
```

### `ChooseFolder`

Shows a folder dialog and pauses the running work until the answer.

```foundation
fn ChooseFolder(parent Option<sit.Window>, dialog sit.FileDialog) Result<platform.File, values.Fault>
```

### `ChooseOpen`

Shows an open dialog and pauses the running work until the answer. A dismissed dialog gives the fault
Sit.DialogError.DISMISSED.

```foundation
fn ChooseOpen(parent Option<sit.Window>, dialog sit.FileDialog) Result<platform.File, values.Fault>
```

### `ChooseSave`

Shows a save dialog and pauses the running work until the answer.

```foundation
fn ChooseSave(parent Option<sit.Window>, dialog sit.FileDialog) Result<platform.File, values.Fault>
```

### `ChooseSeveral`

Shows an open dialog for several files and pauses the running work until the answer.

```foundation
fn ChooseSeveral(parent Option<sit.Window>, dialog sit.FileDialog) Result<cells.List<platform.File>, values.Fault>
```

### `ClipboardBytes`

The content of a clipboard in one mime type; the running work pauses until it is there.

```foundation
fn ClipboardBytes(clipboard sit.Clipboard, mime String) Result<values.Octets, values.Fault>
```

### `ClipboardFiles`

Returns the files on a clipboard, none when it holds no file list; the running work pauses until they are read.

```foundation
fn ClipboardFiles(clipboard sit.Clipboard) cells.List<platform.File>
```

### `ClipboardText`

The text on a clipboard; the running work pauses until it is there.

```foundation
fn ClipboardText(clipboard sit.Clipboard) Result<String, values.Fault>
```

### `ClipboardTexture`

The picture on a clipboard; the running work pauses until it is there.

```foundation
fn ClipboardTexture(clipboard sit.Clipboard) Result<sit.Texture, values.Fault>
```

### `ContainRect`

Returns where content of a size sits when it is fitted and centred in an area.

```foundation
fn ContainRect(width f64, height f64, contentWidth f64, contentHeight f64) sit.WidgetBounds
```

### `ContentUnion`

One provider that offers the parts of several, in their order; a list without items offers nothing.

```foundation
fn ContentUnion(providers cells.List<sit.ContentProvider>) sit.ContentProvider
```

### `FailIntentWithFault`

Answers an intent with a problem, as the system agent gets it from GDBus.

```foundation
fn FailIntentWithFault(call sinty.AgentCall, fault values.Fault) void
```

### `FilesOf`

Returns the files of a dropped or pasted value.

```foundation
fn FilesOf(value sit.ContentValue) cells.List<platform.File>
```

### `IntentFailureName`

The D-Bus error name of a problem an intent ends with: GIO's own errors keep their number, a standard D-Bus error keeps its name, and any other is a plain failure.

```foundation
fn IntentFailureName(fault values.Fault) String
```

### `LaunchUri`

Opens a URI with its default app.

```foundation
fn LaunchUri(uri String) Result<bool, values.Fault>
```

### `LoadContentsAsync`

Reads a whole file on another thread while the running work pauses.

```foundation
fn LoadContentsAsync(file platform.File) Result<values.Octets, values.Fault>
```

### `LookupMailServers`

Asks the name servers which servers take the mail of a domain. Pauses the running work.

```foundation
fn LookupMailServers(domain String) Result<cells.List<MailServer>, values.Fault>
```

### `NewHttpMessage`

Makes a request, or the missing one when the address is not valid.

```foundation
fn NewHttpMessage(method String, address String) HttpMessage
```

### `NewHttpMessageFromUri`

```foundation
fn NewHttpMessageFromUri(method String, address Uri) HttpMessage
```

### `NewHttpServer`

Creates a server that names itself in its answers when a name is given.

```foundation
fn NewHttpServer(name String) HttpServer
```

### `NewHttpSession`

Makes a session with a minute of patience and two connections to each server.

```foundation
fn NewHttpSession() HttpSession
```

### `NewMessageHeaders`

```foundation
fn NewMessageHeaders() MessageHeaders
```

### `NewSettings`

```foundation
fn NewSettings(schema String) Settings
```

### `NewVariantBuilder`

```foundation
fn NewVariantBuilder(kind String) VariantBuilder
```

### `NewVariantDict`

Makes a dictionary with the members of a value, empty from a nil one.

```foundation
fn NewVariantDict(from Variant) VariantDict
```

### `NewVariantIter`

```foundation
fn NewVariantIter(from Variant) VariantIter
```

### `NewVariants`

Makes an empty list of values.

```foundation
fn NewVariants() cells.List<Variant>
```

### `NoBusLink`

Returns the missing connection.

```foundation
fn NoBusLink() BusLink
```

### `NoHttpMessage`

```foundation
fn NoHttpMessage() HttpMessage
```

### `NoHttpServer`

```foundation
fn NoHttpServer() HttpServer
```

### `NoHttpSession`

```foundation
fn NoHttpSession() HttpSession
```

### `NoMessageHeaders`

```foundation
fn NoMessageHeaders() MessageHeaders
```

### `NoServerMessage`

```foundation
fn NoServerMessage() ServerMessage
```

### `NoSettings`

```foundation
fn NoSettings() Settings
```

### `NoUri`

```foundation
fn NoUri() Uri
```

### `NoVariant`

```foundation
fn NoVariant() Variant
```

### `NoVariantBuilder`

```foundation
fn NoVariantBuilder() VariantBuilder
```

### `NoVariantDict`

```foundation
fn NoVariantDict() VariantDict
```

### `NoVariantIter`

```foundation
fn NoVariantIter() VariantIter
```

### `OpenFile`

Opens a file with the application for its type and pauses the running work until that is done.

```foundation
fn OpenFile(file platform.File, parent Option<sit.Window>) Result<bool, values.Fault>
```

### `OpenUri`

Opens a URI with the application for its scheme and pauses the running work until that is done.

```foundation
fn OpenUri(uri String, parent Option<sit.Window>) Result<bool, values.Fault>
```

### `ParseFormParams`

Splits the fields a web form sent, where a plus sign is a space.

```foundation
fn ParseFormParams(form String) Result<cells.Map<String, String>, values.Fault>
```

### `ParseUri`

Reads an absolute address.

```foundation
fn ParseUri(source String) Result<Uri, values.Fault>
```

### `ParseUriParams`

Splits the query of an address into its names and values; a part without a value is refused.

```foundation
fn ParseUriParams(query String) Result<cells.Map<String, String>, values.Fault>
```

### `PathsOf`

Returns the paths of files.

```foundation
fn PathsOf(files cells.List<platform.File>) texts.List
```

### `PlainVariant`

Returns the plain value of a handle that may be nil.

```foundation
fn PlainVariant(value Variant) Option<gvariant.Variant>
```

### `ReadBody`

Sends a message with a session and returns its body, or a fault when it is larger than a number of bytes.

```foundation
fn ReadBody(session HttpSession, message HttpMessage, limit i64) Result<values.Octets, values.Fault>
```

### `ReadTexture`

Reads an image file as a texture.

```foundation
fn ReadTexture(path String) Result<sit.Texture, values.Fault>
```

### `ResolveUri`

Resolves an address against another one, or checks it when there is none.

```foundation
fn ResolveUri(base Option<String>, reference String) Result<String, values.Fault>
```

### `SessionLink`

Connects to the bus of the session.

```foundation
fn SessionLink() Result<BusLink, values.Fault>
```

### `SettingsOf`

Wraps plain settings.

```foundation
fn SettingsOf($store gio.Settings) Settings
```

### `SintyVariant`

Returns a value as the application framework takes it; a nil one becomes an empty dictionary.

```foundation
fn SintyVariant(value Variant) sinty.Variant
```

### `StatusPhrase`

Returns the usual words for a status.

```foundation
fn StatusPhrase(status u32) String
```

### `SystemLink`

Connects to the bus of the system.

```foundation
fn SystemLink() Result<BusLink, values.Fault>
```

### `TileTreeFromNode`

Reads a layout written before; none unless it holds exactly the expected tiles.

```foundation
fn TileTreeFromNode(node jsondoc.Node, expected cells.List<String>) Option<sinty.TileTree>
```

### `TileTreeNode`

Writes a layout of tiles as JSON; an empty layout is null.

```foundation
fn TileTreeNode(tree sinty.TileTree) jsondoc.Node
```

### `VariantBoolean`

```foundation
fn VariantBoolean(value bool) Variant
```

### `VariantDouble`

```foundation
fn VariantDouble(value f64) Variant
```

### `VariantFrom`

Wraps a value that may be missing.

```foundation
fn VariantFrom($value Option<gvariant.Variant>) Variant
```

### `VariantFromBytes`

Makes a value of a type from its serialized bytes, a byte array for "ay"; broken bytes give no value.

```foundation
fn VariantFromBytes(kind String, data values.Octets) Variant
```

### `VariantFromSinty`

Wraps a value of the application framework, such as the data of a moved window.

```foundation
fn VariantFromSinty(value sinty.Variant) Variant
```

### `VariantInt32`

```foundation
fn VariantInt32(value i32) Variant
```

### `VariantInt64`

```foundation
fn VariantInt64(value i64) Variant
```

### `VariantOf`

Wraps a plain value.

```foundation
fn VariantOf($value gvariant.Variant) Variant
```

### `VariantParse`

Reads the printed form of a value.

```foundation
fn VariantParse(kind String, source String) Variant
```

### `VariantSeen`

Copies the value a callback lends, or returns no value.

```foundation
fn VariantSeen(value Option<gvariant.Variant>) Variant
```

### `VariantString`

```foundation
fn VariantString(value String) Variant
```

### `VariantStrv`

```foundation
fn VariantStrv(values cells.List<String>) Variant
```

### `VariantTuple`

Puts values in a tuple.

```foundation
fn VariantTuple(values cells.List<Variant>) Variant
```

### `VariantUint32`

```foundation
fn VariantUint32(value u32) Variant
```

### `VariantUint64`

```foundation
fn VariantUint64(value u64) Variant
```

### `VariantVariant`

```foundation
fn VariantVariant(value Variant) Variant
```

### `VariantsOf`

Makes a list of values from an array.

```foundation
fn VariantsOf(values [Variant]) cells.List<Variant>
```
