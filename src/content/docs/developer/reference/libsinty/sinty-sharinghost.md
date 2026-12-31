---
title: sinty.sharinghost
description: Public Foundation API of sinty.sharinghost, generated from the .fn sources.
sidebar:
  order: 49
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sharinghost).

## Types

### `Capture`

A running capture of a screen.

```foundation
struct Capture
```

#### Methods

##### `Close`

Ends the capture.

```foundation
fn Close(self) void
```

##### `MovePointer`

Moves the pointer to a place of the captured picture.

```foundation
fn MovePointer(self, x f64, y f64) void
```

### `Credentials`

The certificate and key a server shows to its clients.

```foundation
struct Credentials
```

#### Fields

##### `Fingerprint`

Holds the SHA-256 of the certificate, in pairs of digits split by colons.

```foundation
Fingerprint String
```

### `Display`

A connection to the compositor that captures screens, moves the pointer, types and shares the clipboard.

```foundation
struct Display
```

#### Methods

##### `CanCapture`

```foundation
fn CanCapture(self) bool
```

##### `CanClipboard`

```foundation
fn CanClipboard(self) bool
```

##### `CanInject`

```foundation
fn CanInject(self) bool
```

##### `CaptureScreen`

Captures one screen, or all of them for "all"; each frame lends its pixels and the changed rectangles.

```foundation
fn CaptureScreen(self, output String, paintCursor bool, $frame fn(Frame, col.Vec<i32>) void, $stopped fn() void) Option<Capture>
```

##### `Clone`

Returns another handle to the same display.

```foundation
fn Clone(self) Display
```

##### `Close`

Closes the connection.

```foundation
fn Close(self) void
```

##### `Keycode`

```foundation
fn Keycode(self, keycode u32, pressed bool) void
```

##### `KeymapLayouts`

Names the keyboard layouts in use, split by commas.

```foundation
fn KeymapLayouts(self) String
```

##### `Keysym`

Presses or releases the key that types a symbol; false when no key does.

```foundation
fn Keysym(self, keysym u32, pressed bool) bool
```

##### `MovePointer`

```foundation
fn MovePointer(self, dx f64, dy f64) void
```

##### `MovePointerOn`

Moves the pointer to a place of one screen.

```foundation
fn MovePointerOn(self, output String, x f64, y f64) void
```

##### `OfferClipboard`

Offers a clipboard whose contents a handler writes; the handler gets the type and a descriptor it has to close.

```foundation
fn OfferClipboard(self, types texts.List, $send fn(String, i32) void) void
```

##### `OnClipboard`

Runs a handler with the types of each new clipboard, and whether this program set it.

```foundation
fn OnClipboard(self, $changed fn(texts.List, bool) void) void
```

##### `OnOutputs`

Runs a handler whenever a screen comes, goes or changes.

```foundation
fn OnOutputs(self, $changed fn() void) void
```

##### `OutputInfo`

Describes one screen.

```foundation
fn OutputInfo(self, name String) Option<OutputInfo>
```

##### `Outputs`

Lists the names of the screens.

```foundation
fn Outputs(self) texts.List
```

##### `PointerAxis`

```foundation
fn PointerAxis(self, axis u32, value f64) void
```

##### `PointerAxisDiscrete`

```foundation
fn PointerAxisDiscrete(self, axis u32, steps i32) void
```

##### `PointerButton`

```foundation
fn PointerButton(self, button u32, pressed bool) void
```

##### `ReceiveClipboard`

Writes the clipboard to a descriptor, which is closed here in any case.

```foundation
fn ReceiveClipboard(self, mime String, fd i32) bool
```

##### `ReleaseAll`

Releases every key and button that is still held.

```foundation
fn ReleaseAll(self) void
```

##### `SetClipboardText`

```foundation
fn SetClipboardText(self, content String) void
```

##### `TextMimeType`

Returns the best text type the clipboard offers, or nothing.

```foundation
fn TextMimeType(self) String
```

### `Encoder`

Turns parts of a picture into framebuffer updates for one client.

```foundation
struct Encoder
```

#### Methods

##### `CopyCount`

```foundation
fn CopyCount(self) u32
```

##### `Encode`

Returns the update for the listed rectangles, or nothing when they did not change.

```foundation
fn Encode(self, frame Frame, rects col.Vec<i32>) Option<own bytes.Bytes>
```

##### `Invalidate`

Forgets what the client has, so the next update is whole.

```foundation
fn Invalidate(self) void
```

##### `SetEncodings`

```foundation
fn SetEncodings(self, preferred i32, copyRect bool) void
```

##### `SetFormat`

```foundation
fn SetFormat(self, format PixelFormat) void
```

### `Exchange`

One request and the answer to it.

```foundation
struct Exchange
```

#### Methods

##### `Body`

Returns the body that was gathered.

```foundation
fn Body(self) own bytes.Bytes
```

##### `Clone`

Returns another handle to the same exchange.

```foundation
fn Clone(self) Exchange
```

##### `Header`

Returns a header of the request, when it was sent.

```foundation
fn Header(self, name String) Option<String>
```

##### `Hold`

Keeps the answer back until Respond, for work that takes time.

```foundation
fn Hold(self) void
```

##### `Id`

Returns the number that tells this exchange from the others.

```foundation
fn Id(self) u64
```

##### `IsOpen`

Tells whether the client still waits for the answer.

```foundation
fn IsOpen(self) bool
```

##### `Method`

Returns the method, in capitals.

```foundation
fn Method(self) String
```

##### `OnChunk`

Takes the body in pieces as they arrive instead of gathering it; set it when the exchange starts.

```foundation
fn OnChunk(self, $chunk fn(bytes.Bytes) void) void
```

##### `Path`

Returns the path as it was sent, still escaped and without the query.

```foundation
fn Path(self) String
```

##### `Peer`

Returns the address the client connects from.

```foundation
fn Peer(self) String
```

##### `Query`

Returns the query as it was sent, without the question mark.

```foundation
fn Query(self) String
```

##### `Respond`

Sends the answer.

```foundation
fn Respond(self) void
```

##### `SetFile`

Answers with the contents of a file.

```foundation
fn SetFile(self, kind String, path String) void
```

##### `SetHeader`

Sets a header of the answer.

```foundation
fn SetHeader(self, name String, value String) void
```

##### `SetResponse`

Sets the body of the answer and its type.

```foundation
fn SetResponse(self, kind String, data bytes.Bytes) void
```

##### `SetStatus`

Sets the status of the answer; an empty reason takes the usual one.

```foundation
fn SetStatus(self, status i32, reason String) void
```

##### `Status`

Returns the status set so far.

```foundation
fn Status(self) i32
```

### `Frame`

Lends the pixels of a picture for the time of a call: blue, green, red and one spare byte each.

```foundation
struct Frame
```

#### Fields

##### `Pixels`

```foundation
Pixels *const u8
```

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

### `HttpServer`

A server for HTTP/1.1, with TLS when it is given a certificate.

```foundation
struct HttpServer
```

#### Methods

##### `Close`

Stops listening and closes every connection.

```foundation
fn Close(self) void
```

##### `Listen`

Listens on an address, or on every address when it is empty, and returns the port taken.

```foundation
fn Listen(self, address String, port u32) Result<u32, String>
```

##### `OnFinished`

Runs when an exchange is over, also when the client went away in the middle.

```foundation
fn OnFinished(self, $run fn(Exchange) void) void
```

##### `OnRequest`

Runs when a request is complete; the answer goes out when it returns, unless it is held.

```foundation
fn OnRequest(self, $run fn(Exchange) void) void
```

##### `OnStarted`

Runs when the headers of a request are in, before its body.

```foundation
fn OnStarted(self, $run fn(Exchange) void) void
```

##### `SetAuthorization`

Sets the check that lets a request in; the others are told to give a name and password for the realm.

```foundation
fn SetAuthorization(self, realm String, $allowed fn(Exchange) bool) void
```

### `Listener`

Listens for connections until it is closed.

```foundation
struct Listener
```

#### Fields

##### `Port`

Holds the port that was really taken.

```foundation
Port u32
```

#### Methods

##### `Close`

Stops listening.

```foundation
fn Close(self) void
```

### `MediaServer`

Shares folders with media players through a separate program.

```foundation
struct MediaServer
```

#### Fields

##### `Program`

Holds the path of the program; empty when there is none.

```foundation
Program String
```

##### `StateDir`

```foundation
StateDir String
```

#### Methods

##### `Active`

Tells whether media are shared now.

```foundation
fn Active(self) bool
```

##### `Available`

Tells whether there is a program to share media with.

```foundation
fn Available(self) bool
```

##### `Backend`

Names the program that shares media; empty when there is none.

```foundation
fn Backend(self) String
```

##### `Error`

Tells why media are not shared; empty when nothing went wrong.

```foundation
fn Error(self) String
```

##### `OnChanged`

Runs a handler whenever sharing starts, stops or fails.

```foundation
fn OnChanged(self, $changed fn() void) void
```

##### `Start`

Shares the folders, or the usual ones when the list is empty.

```foundation
fn Start(self, folders texts.List, name String) void
```

##### `Stop`

Stops sharing.

```foundation
fn Stop(self) void
```

### `OutputInfo`

Describes a screen of the session in the coordinates of the desktop.

```foundation
struct OutputInfo
```

#### Fields

##### `Name`

```foundation
Name String
```

##### `Description`

```foundation
Description String
```

##### `X`

```foundation
X i32
```

##### `Y`

```foundation
Y i32
```

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

##### `Scale`

```foundation
Scale f64
```

### `PixelFormat`

Describes how a client wants its pixels.

```foundation
struct PixelFormat
```

#### Fields

##### `BitsPerPixel`

```foundation
BitsPerPixel i32
```

##### `Depth`

```foundation
Depth i32
```

##### `BigEndian`

```foundation
BigEndian bool
```

##### `RedMax`

```foundation
RedMax u16
```

##### `GreenMax`

```foundation
GreenMax u16
```

##### `BlueMax`

```foundation
BlueMax u16
```

##### `RedShift`

```foundation
RedShift u8
```

##### `GreenShift`

```foundation
GreenShift u8
```

##### `BlueShift`

```foundation
BlueShift u8
```

### `Stream`

A connection that is read and written without waiting, plain at first and with TLS after StartTls.

```foundation
struct Stream
```

#### Methods

##### `Close`

Closes the connection now, without calling the closed handler.

```foundation
fn Close(self) void
```

##### `CloseAfterOutput`

Closes the connection once everything queued has been sent.

```foundation
fn CloseAfterOutput(self) void
```

##### `IsOpen`

Tells whether the connection is still open.

```foundation
fn IsOpen(self) bool
```

##### `OnData`

Sets what happens with the bytes that arrive, and when the other side goes away.

```foundation
fn OnData(self, $data fn(bytes.Bytes) void, $closed fn() void) void
```

##### `OnDrained`

Runs once everything queued has been sent.

```foundation
fn OnDrained(self, $done fn() void) void
```

##### `Pause`

Stops reading until Resume.

```foundation
fn Pause(self) void
```

##### `Queued`

Counts the bytes that still wait to be sent.

```foundation
fn Queued(self) u64
```

##### `Resume`

Reads again after Pause.

```foundation
fn Resume(self) void
```

##### `StartTls`

Starts the TLS handshake as the server; the answer tells whether it worked. Reading has to be paused before the client is told to start.

```foundation
fn StartTls(self, credentials Credentials, $done fn(bool) void) void
```

##### `Write`

Queues bytes for the other side.

```foundation
fn Write(self, data bytes.Bytes) void
```

## Functions

### `ConvertPixels`

Converts a part of a picture to the pixels a client wants, one row after the other.

```foundation
fn ConvertPixels(frame Frame, x i32, y i32, width i32, height i32, format PixelFormat) own bytes.Bytes
```

### `CredentialsFromPem`

Reads a certificate and its key from PEM texts.

```foundation
fn CredentialsFromPem(certificate String, key String) Result<own Credentials, String>
```

### `DefaultMediaFolders`

Lists the music, pictures and video folders that exist.

```foundation
fn DefaultMediaFolders() texts.List
```

### `EncodingCopyRect`

Returns the number of the encoding that copies a part of the screen.

```foundation
fn EncodingCopyRect() i32
```

### `EncodingRaw`

Returns the number of the raw encoding.

```foundation
fn EncodingRaw() i32
```

### `EncodingZrle`

Returns the number of the compressed encoding.

```foundation
fn EncodingZrle() i32
```

### `GenerateCertificate`

Writes a new certificate, signed by itself, and its key.

```foundation
fn GenerateCertificate(certificate String, key String, name String) Result<void, String>
```

### `IsStreamSocket`

Tells whether a descriptor is a connected stream socket.

```foundation
fn IsStreamSocket(fd i32) bool
```

### `KeymapTypeText`

Returns what a keymap types for a text, with a question mark for each character it lacks.

```foundation
fn KeymapTypeText(keymap String, content String) String
```

### `Listen`

Listens on an address, or on every address when it is empty; the handler gets each connection and where it comes from.

```foundation
fn Listen(address String, port u32, $incoming fn(Stream, String) void) Result<Listener, String>
```

### `LoadCredentials`

Reads a certificate and its key from PEM files.

```foundation
fn LoadCredentials(certificate String, key String) Result<own Credentials, String>
```

### `MediaServerConfig`

Writes the settings of the media server.

```foundation
fn MediaServerConfig(folders texts.List, name String) String
```

### `MediaServerPort`

Returns the port the media server listens on.

```foundation
fn MediaServerPort() u32
```

### `NewEncoder`

Creates an encoder for a new client.

```foundation
fn NewEncoder() Encoder
```

### `NewHttpServer`

Makes a server; with credentials its connections use TLS.

```foundation
fn NewHttpServer($credentials Option<own Credentials>) HttpServer
```

### `NewStream`

Takes over a connected socket.

```foundation
fn NewStream(fd i32) Stream
```

### `OpenDisplay`

Connects to the compositor of the session.

```foundation
fn OpenDisplay() Result<Display, String>
```

### `StatusReason`

Returns the usual words for a status.

```foundation
fn StatusReason(status i32) String
```

### `ZlibPack`

Packs bytes in the zlib format.

```foundation
fn ZlibPack(data bytes.Bytes) Result<own bytes.Bytes, String>
```

### `ZlibUnpack`

Unpacks bytes in the zlib format, at most limit of them.

```foundation
fn ZlibUnpack(data bytes.Bytes, limit u64) Result<own bytes.Bytes, String>
```
