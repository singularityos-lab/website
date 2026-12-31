---
title: sinty.remotedesktop
description: Public Foundation API of sinty.remotedesktop, generated from the .fn sources.
sidebar:
  order: 44
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/remotedesktop).

## Types

### `CredentialsRequest`

Asks for a password, and for a user name when WantUsername is set.

```foundation
struct CredentialsRequest
```

#### Fields

##### `WantUsername`

```foundation
WantUsername bool
```

##### `Reason`

```foundation
Reason String
```

### `Des`

The DES cipher VNC answers a password challenge with.

```foundation
struct Des
```

#### Methods

##### `EncryptBlock`

Encrypts eight bytes.

```foundation
fn EncryptBlock(self, block values.Octets) values.Octets
```

### `Framebuffer`

The picture of a remote screen, four bytes for each pixel: blue, green, red and one more.

```foundation
struct Framebuffer
```

Implements: `cells.Handle<Framebuffer>`.

#### Methods

##### `AddDamage`

Marks a part of the screen as changed.

```foundation
fn AddDamage(self, _x i32, _y i32, width i32, height i32) void
```

##### `Clone`

```foundation
fn Clone(self) Framebuffer
```

##### `Commit`

Returns the screen as a new texture, or none when nothing changed. The texture before the last one is given
back, so a caller that keeps a picture saves it.

```foundation
fn Commit(self) Option<sit.Texture>
```

##### `CopyRect`

```foundation
fn CopyRect(self, fromX i32, fromY i32, toX i32, toY i32, width i32, height i32) void
```

##### `Current`

```foundation
fn Current(self) Option<sit.Texture>
```

##### `Data`

```foundation
fn Data(self) values.Octets
```

##### `Fill`

```foundation
fn Fill(self, x i32, y i32, width i32, height i32, blue u8, green u8, red u8) void
```

##### `Fits`

Tells whether a rectangle lies inside the screen.

```foundation
fn Fits(self, x i32, y i32, width i32, height i32) bool
```

##### `Height`

```foundation
fn Height(self) i32
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `PixelAt`

Returns the byte where a pixel starts.

```foundation
fn PixelAt(self, x i32, y i32) i32
```

##### `Resize`

Gives the screen a size, at most FramebufferMaxSide on each side, and clears it.

```foundation
fn Resize(self, width i32, height i32) void
```

##### `Same`

```foundation
fn Same(self, other Framebuffer) bool
```

##### `Stride`

```foundation
fn Stride(self) i32
```

##### `Width`

```foundation
fn Width(self) i32
```

### `RemoteDisplay`

Shows the screen of a remote session and gives it the pointer and the keyboard. Clones are the same widget.

```foundation
struct RemoteDisplay
```

Implements: `sit.Widget`, `cells.Handle<RemoteDisplay>`.

#### Fields

##### `Native`

```foundation
Native sit.CustomWidget
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) RemoteDisplay
```

##### `Fit`

```foundation
fn Fit(self) bool
```

##### `Id`

```foundation
fn Id(self) sit.WidgetId
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `ReleaseAll`

Lets every key and button go on the remote computer.

```foundation
fn ReleaseAll(self) void
```

##### `ResizeRemote`

```foundation
fn ResizeRemote(self) bool
```

##### `Same`

```foundation
fn Same(self, other RemoteDisplay) bool
```

##### `Session`

```foundation
fn Session(self) RemoteSession
```

##### `SetFit`

Chooses between the whole screen inside the widget and its own size.

```foundation
fn SetFit(self, value bool) void
```

##### `SetResizeRemote`

Chooses whether the remote screen takes the size of the widget.

```foundation
fn SetResizeRemote(self, value bool) void
```

##### `SetSession`

Shows a session, or nothing with the null session.

```foundation
fn SetSession(self, value RemoteSession) void
```

### `RemoteSession`

A connection to the screen of another computer, whatever its protocol. Clones are the same session.

```foundation
struct RemoteSession
```

Implements: `cells.Handle<RemoteSession>`.

#### Methods

##### `Active`

```foundation
fn Active(self) bool
```

##### `CanResize`

```foundation
fn CanResize(self) bool
```

##### `Clone`

```foundation
fn Clone(self) RemoteSession
```

##### `DesktopName`

```foundation
fn DesktopName(self) String
```

##### `Domain`

```foundation
fn Domain(self) String
```

##### `EmitBell`

```foundation
fn EmitBell(self) void
```

##### `EmitClosed`

```foundation
fn EmitClosed(self, fault values.Fault) void
```

##### `EmitCredentialsNeeded`

```foundation
fn EmitCredentialsNeeded(self, wantUsername bool, reason String) void
```

##### `EmitCursorChanged`

```foundation
fn EmitCursorChanged(self, cursor Option<sit.Cursor>) void
```

##### `EmitFrame`

```foundation
fn EmitFrame(self) void
```

##### `EmitReady`

```foundation
fn EmitReady(self) void
```

##### `EmitRemoteClipboard`

```foundation
fn EmitRemoteClipboard(self, value String) void
```

##### `ForgetCursorChanged`

```foundation
fn ForgetCursorChanged(self, id u64) void
```

##### `ForgetFrame`

```foundation
fn ForgetFrame(self, id u64) void
```

##### `Height`

```foundation
fn Height(self) i32
```

##### `Host`

```foundation
fn Host(self) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `OnBell`

```foundation
fn OnBell(self, $handler fn() void) u64
```

##### `OnClosed`

Calls a handler when the session ends, with a null fault when nothing went wrong.

```foundation
fn OnClosed(self, $handler fn(values.Fault) void) u64
```

##### `OnCredentialsNeeded`

Calls a handler when the remote computer wants a password. ProvideCredentials answers.

```foundation
fn OnCredentialsNeeded(self, $handler fn(CredentialsRequest) void) u64
```

##### `OnCursorChanged`

```foundation
fn OnCursorChanged(self, $handler fn(Option<sit.Cursor>) void) u64
```

##### `OnFrame`

```foundation
fn OnFrame(self, $handler fn() void) u64
```

##### `OnReady`

```foundation
fn OnReady(self, $handler fn() void) u64
```

##### `OnRemoteClipboard`

```foundation
fn OnRemoteClipboard(self, $handler fn(String) void) u64
```

##### `Paintable`

Returns what draws the remote screen when it is not a texture.

```foundation
fn Paintable(self) Option<sit.Paintable>
```

##### `Password`

```foundation
fn Password(self) String
```

##### `PendingFingerprint`

Returns the fingerprint of a certificate that was refused because the user did not accept it yet.

```foundation
fn PendingFingerprint(self) String
```

##### `Port`

```foundation
fn Port(self) i32
```

##### `ProvideCredentials`

```foundation
fn ProvideCredentials(self, username String, password String, domain String) void
```

##### `RequestSize`

Asks the remote computer for a screen of another size.

```foundation
fn RequestSize(self, width i32, height i32) void
```

##### `Same`

```foundation
fn Same(self, other RemoteSession) bool
```

##### `SendClipboard`

```foundation
fn SendClipboard(self, value String) void
```

##### `SendCombo`

Presses the keys one after the other and lets them go in the opposite order.

```foundation
fn SendCombo(self, keyvals [u32]) void
```

##### `SendKey`

```foundation
fn SendKey(self, keyval u32, keycode u32, pressed bool) void
```

##### `SendPointer`

Moves the remote pointer, with a bit for each button that is down.

```foundation
fn SendPointer(self, x i32, y i32, buttons u32) void
```

##### `SendScroll`

```foundation
fn SendScroll(self, x i32, y i32, dx f64, dy f64) void
```

##### `SetActive`

```foundation
fn SetActive(self, value bool) void
```

##### `SetCanResize`

```foundation
fn SetCanResize(self, value bool) void
```

##### `SetDesktopName`

```foundation
fn SetDesktopName(self, value String) void
```

##### `SetDomain`

```foundation
fn SetDomain(self, value String) void
```

##### `SetMethods`

Says what this session does. A protocol calls it once, right after making the session.

```foundation
fn SetMethods(self, $given SessionMethods) void
```

##### `SetPaintable`

```foundation
fn SetPaintable(self, value Option<sit.Paintable>) void
```

##### `SetPassword`

```foundation
fn SetPassword(self, value String) void
```

##### `SetPendingFingerprint`

```foundation
fn SetPendingFingerprint(self, value String) void
```

##### `SetSize`

```foundation
fn SetSize(self, width i32, height i32) void
```

##### `SetTexture`

```foundation
fn SetTexture(self, value Option<sit.Texture>) void
```

##### `SetTrustedFingerprint`

```foundation
fn SetTrustedFingerprint(self, value String) void
```

##### `SetUsername`

```foundation
fn SetUsername(self, value String) void
```

##### `SetViewOnly`

```foundation
fn SetViewOnly(self, value bool) void
```

##### `Start`

```foundation
fn Start(self) void
```

##### `Stop`

```foundation
fn Stop(self) void
```

##### `Texture`

Returns the last picture of the remote screen. It stays valid until the picture after the next one.

```foundation
fn Texture(self) Option<sit.Texture>
```

##### `TrustedFingerprint`

Returns the fingerprint of the certificate the user already accepted.

```foundation
fn TrustedFingerprint(self) String
```

##### `Username`

```foundation
fn Username(self) String
```

##### `ViewOnly`

```foundation
fn ViewOnly(self) bool
```

##### `Weak`

```foundation
fn Weak(self) WeakRemoteSession
```

##### `Width`

```foundation
fn Width(self) i32
```

### `SessionMethods`

What a kind of session does when its user asks.

```foundation
struct SessionMethods
```

#### Fields

##### `Start`

```foundation
Start fn() void
```

##### `Stop`

```foundation
Stop fn() void
```

##### `ProvideCredentials`

```foundation
ProvideCredentials fn(String, String, String) void
```

##### `SendPointer`

```foundation
SendPointer fn(i32, i32, u32) void
```

##### `SendScroll`

```foundation
SendScroll fn(i32, i32, f64, f64) void
```

##### `SendKey`

```foundation
SendKey fn(u32, u32, bool) void
```

##### `SendClipboard`

```foundation
SendClipboard fn(String) void
```

##### `RequestSize`

```foundation
RequestSize fn(i32, i32) void
```

### `VncSession`

A session with a VNC server. Clones are the same session.

```foundation
struct VncSession
```

Implements: `cells.Handle<VncSession>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) VncSession
```

##### `ExtendedClipboard`

Tells whether the server takes part in the clipboard with text of every language.

```foundation
fn ExtendedClipboard(self) bool
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other VncSession) bool
```

##### `Session`

Returns the part every kind of session has: the properties, the signals and what can be asked.

```foundation
fn Session(self) RemoteSession
```

### `WeakRemoteSession`

Reaches a session without keeping it.

```foundation
struct WeakRemoteSession
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) WeakRemoteSession
```

##### `Get`

```foundation
fn Get(self) RemoteSession
```

## Functions

### `FingerprintOf`

Returns the SHA-256 digest of a certificate as pairs of digits with colons between them.

```foundation
fn FingerprintOf(certificate values.Octets) String
```

### `FramebufferMaxSide`

The longest side of a remote screen.

```foundation
fn FramebufferMaxSide() i32
```

### `NeedsShift`

Tells whether a key only comes out with Shift on a common keyboard.

```foundation
fn NeedsShift(keyval u32) bool
```

### `NewDes`

```foundation
fn NewDes(key values.Octets) Des
```

### `NewFramebuffer`

```foundation
fn NewFramebuffer() Framebuffer
```

### `NewRemoteDisplay`

```foundation
fn NewRemoteDisplay() RemoteDisplay
```

### `NewRemoteSession`

Makes a session for a protocol, which then says with SetMethods what it does.

```foundation
fn NewRemoteSession(host String, port i32) RemoteSession
```

### `NewVncSession`

Makes a session with the VNC server at a host and port.

```foundation
fn NewVncSession(host String, port i32) VncSession
```

### `NewVncSessionAt`

Makes a session with the VNC server at an address, such as the path of a socket, shown under a label.

```foundation
fn NewVncSessionAt(address streams.Address, label String) VncSession
```

### `NoRemoteSession`

Returns the absence of a session.

```foundation
fn NoRemoteSession() RemoteSession
```

### `NoVncSession`

Returns the absence of a session.

```foundation
fn NoVncSession() VncSession
```

### `PackClipboardText`

Packs text the way the extended clipboard of VNC sends it.

```foundation
fn PackClipboardText(value String) Result<values.Octets, values.Fault>
```

### `SessionAuthFailed`

The code of a refused user name or password.

```foundation
fn SessionAuthFailed() String
```

### `SessionFailed`

The code of a session that failed.

```foundation
fn SessionFailed() String
```

### `SessionUnsupported`

The code of something this side or the other does not support.

```foundation
fn SessionUnsupported() String
```

### `SessionUntrusted`

The code of a remote computer whose identity is not trusted.

```foundation
fn SessionUntrusted() String
```

### `UnpackClipboardText`

Returns the text in a message of the extended clipboard, or none when its length does not fit.

```foundation
fn UnpackClipboardText(packed values.Octets) Result<Option<String>, values.Fault>
```

### `VncResponse`

Returns the answer to a VNC challenge of sixteen bytes. Only the first eight bytes of the password count.

```foundation
fn VncResponse(password String, challenge values.Octets) values.Octets
```
