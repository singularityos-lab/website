---
title: sinty.remote
description: Public Foundation API of sinty.remote, generated from the .fn sources.
sidebar:
  order: 43
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/remote).

## Types

### `GuestApp`

The fields shared by the install prompt and the list of guest apps.

```foundation
struct GuestApp
```

#### Fields

##### `Package`

The package used to start the app.

```foundation
Package String
```

##### `Label`

The app name, or its package when the name is blank.

```foundation
Label String
```

##### `Icon`

The raw icon, which may be empty.

```foundation
Icon own bytes.Bytes
```

### `GuestLink`

A guest connection shared by all of its heads.

```foundation
struct GuestLink
```

#### Methods

##### `AllowMicrophone`

Changes the microphone grant for an active recording.

```foundation
fn AllowMicrophone(self, allowed bool) void
```

##### `Install`

Passes an open APK to the guest. The caller retains its descriptor.

```foundation
fn Install(self, fd i32) Result<void, String>
```

##### `Launch`

Starts an app by package name.

```foundation
fn Launch(self, name String) void
```

##### `OnApps`

Receives a replacement launcher list.

```foundation
fn OnApps(self, $changed fn(&collections.Queue<own GuestApp>) void) void
```

##### `OnClosed`

Reports disconnection. An empty reason denotes an orderly stop.

```foundation
fn OnClosed(self, $closed fn(String) void) void
```

##### `OnHead`

Receives newly opened heads on the main context.

```foundation
fn OnHead(self, $opened fn(GuestSession) void) void
```

##### `OnInstalled`

Receives an installation result.

```foundation
fn OnInstalled(self, $done fn(bool, String) void) void
```

##### `OnMicrophone`

Reports whether the guest wants the microphone.

```foundation
fn OnMicrophone(self, $changed fn(bool) void) void
```

##### `OnReady`

Reports the first app list.

```foundation
fn OnReady(self, $ready fn() void) void
```

##### `Path`

Returns the local socket name.

```foundation
fn Path(self) String
```

##### `Pointer`

Returns the instance used to retain the connection.
SAFETY: the receiver keeps this borrowed object alive.

```foundation
fn Pointer(self) *void
```

##### `PowerOff`

Requests an orderly shutdown.

```foundation
fn PowerOff(self) void
```

##### `Ready`

Reports whether the guest has advertised its apps.

```foundation
fn Ready(self) bool
```

##### `Start`

Connects and receives guest messages until Stop or disconnection.

```foundation
fn Start(self) Result<void, String>
```

##### `Stop`

Ends sessions and closes all received descriptors.

```foundation
fn Stop(self) void
```

##### `Theme`

Sends the RGB accent and current appearance.

```foundation
fn Theme(self, rgb u32, dark bool) void
```

### `GuestMachine`

A running Android machine, including its private disk and serial log.

```foundation
struct GuestMachine
```

#### Methods

##### `OnStopped`

Receives the process exit code or a negative signal.

```foundation
fn OnStopped(self, $stopped fn(i32) void) void
```

##### `Pointer`

Returns a process reference for object storage.
SAFETY: the receiver keeps this borrowed object alive.

```foundation
fn Pointer(self) *void
```

##### `Running`

Returns whether the machine process is still alive.

```foundation
fn Running(self) bool
```

##### `ShutDown`

Asks Android to stop before terminating this same process.

```foundation
fn ShutDown(self, link GuestLink, grace u32) void
```

##### `Stop`

Stops the process immediately.

```foundation
fn Stop(self) void
```

##### `WaitForHeads`

Waits for the socket and reports an error if it never appears.

```foundation
fn WaitForHeads(self, $done fn(String) void) void
```

### `GuestSession`

A head stays alive for the lifetime of its guest window.

```foundation
struct GuestSession
```

#### Methods

##### `AppId`

Returns the desktop identity for the Wayland toplevel.

```foundation
fn AppId(self) String
```

##### `Height`

Returns the guest height in pixels.

```foundation
fn Height(self) i32
```

##### `OnClosed`

Receives the end of the session.

```foundation
fn OnClosed(self, $closed fn() void) void
```

##### `OnColor`

Receives the RGB colour of the top edge, or an empty string.

```foundation
fn OnColor(self, $changed fn(String) void) void
```

##### `OnTitle`

Receives changes to the title and desktop identity.

```foundation
fn OnTitle(self, $changed fn() void) void
```

##### `Pointer`

Returns the instance used by the display widget.
SAFETY: the receiver keeps this borrowed object alive.

```foundation
fn Pointer(self) *void
```

##### `RequestClose`

Requests closure, leaving the window open until the guest agrees.

```foundation
fn RequestClose(self) void
```

##### `RequestSize`

Changes the guest screen size in device pixels.

```foundation
fn RequestSize(self, width i32, height i32) void
```

##### `Retain`

Keeps a second reference for a window opened by the guest.

```foundation
fn Retain(self) GuestSession
```

##### `SendKey`

Sends a hardware key, or looks up its down code on release.

```foundation
fn SendKey(self, keyval u32, keycode u32, down bool) void
```

##### `Title`

Returns the title sent by the guest.

```foundation
fn Title(self) String
```

##### `Width`

Returns the guest width in pixels.

```foundation
fn Width(self) i32
```

### `PackageDetails`

What sinty-apk reports before installing an app.

```foundation
struct PackageDetails
```

#### Fields

##### `App`

Identifies the app and carries its icon.

```foundation
App own GuestApp
```

##### `Version`

The version name from the manifest.

```foundation
Version String
```

##### `Permissions`

The requested permissions in manifest order.

```foundation
Permissions texts.List
```

## Functions

### `AndroidArguments`

Resolves image paths relative to the description, even when it is a symlink.

```foundation
fn AndroidArguments(descriptionPath String) Result<texts.List, String>
```

### `AndroidMachine`

Looks for android.machine in user data before system locations.

```foundation
fn AndroidMachine() Option<String>
```

### `GuestApps`

Skips invalid guest apps and stops at the first truncated record.

```foundation
fn GuestApps(data bytes.Bytes, count u64) own collections.Queue<own GuestApp>
```

### `GuestLinkFrom`

Retains a guest connection previously obtained through Pointer.
SAFETY: owner must be a live GuestLink instance.

```foundation
fn GuestLinkFrom(owner *void) GuestLink
```

### `GuestMachineFrom`

Recovers a machine from a retained process reference.
SAFETY: pointer must be a retained machine process.

```foundation
fn GuestMachineFrom(pointer *void) GuestMachine
```

### `HeadsPath`

Returns the socket serving Android heads for the current user.

```foundation
fn HeadsPath() String
```

### `NewGuestLink`

Creates a connection without starting it.

```foundation
fn NewGuestLink(path String) GuestLink
```

### `NewRemoteDisplay`

Displays a guest head fitted to its window and forwards local input.

```foundation
fn NewRemoteDisplay(session GuestSession) sit.Widget
```

### `ParsePackage`

Reads four NUL-terminated fields and the icon from sinty-apk describe.

```foundation
fn ParsePackage(output bytes.Bytes) Result<own PackageDetails, String>
```

### `ReadPackage`

Reads an install prompt and icon from the APK description tool.

```foundation
fn ReadPackage(path String) Result<own PackageDetails, String>
```

### `StartAndroid`

Launches the machine and starts draining the combined serial output.

```foundation
fn StartAndroid(path String) Result<GuestMachine, String>
```

### `ValidPackage`

Checks a guest package before using it as a launcher name or argument.

```foundation
fn ValidPackage(name String) bool
```
