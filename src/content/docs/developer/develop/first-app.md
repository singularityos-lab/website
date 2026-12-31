---
title: Build your first app
description: A complete start to finish tutorial, from an empty project to a window app in Foundation with sit, checked, built, run, packaged as a signed SXI bundle and installed locally.
sidebar:
  order: 2
---

This tutorial builds one small app end to end: a window written in Foundation
with [sit](https://github.com/singularityos-lab/sit), the Sinty Interface
Toolkit, then packaged as a signed SXI bundle with the
[sinty-sxi](https://github.com/singularityos-lab/sinty-sxi) tools. The flow was
checked with Foundation SDK 1.6.0 and the published sit packages.

## Before you start

1. Install the Foundation SDK and check that `foundationc version` runs. See
   [Set up](/developer/develop/set-up/) and
   [Foundation SDK](/developer/develop/foundation-sdk/).
2. Install the native libraries required by sit, Go 1.26 or newer, Python 3,
   and the erofs-utils programs `mkfs.erofs` and `fsck.erofs`.
3. Create a `dev` directory for the project. The app uses the published sit
   package from the Foundation catalog, so you do not need a sit checkout.
   You will clone only `sinty-sxi` when you reach the packaging step.

## 1. Create the project

From `dev`, create `first-app/src` and write `first-app/foundation.package`:

```text
format foundation.package/v1
name example.first-app
version 0.1.0
language 1
source src
dependency sit ^0.1.6 registry foundation
```

- `format foundation.package/v1` is the manifest format, `name` and `version`
  identify the package, and `language 1` selects the compatibility line of the
  language.
- `source src` tells the compiler where the sources live.
- `dependency sit ^0.1.6 registry foundation` selects a compatible published
  sit release. The lock file records the exact release and digest.

## 2. Write the window

Create `first-app/src/main.fn`:

```foundation
package main

import sit
import sit.glib

fn main() i32 {
    sit.Init()
    const window = sit.NewWindow()
    const box = sit.NewBox(.Vertical, 8)
    const greeting = sit.NewLabel("Hello, Sinty Desktop")
    const button = sit.NewButtonWithLabel("Click me")
    window.SetTitle("First App")
    window.SetDefaultSize(360, 240)
    box.Append(greeting)
    box.Append(button)
    window.SetChild(box)
    discard button.ConnectClicked($fn() void capture(greeting) {
        greeting.SetLabel("Clicked")
    })
    window.Present()
    while window.GetVisible() { discard glib.Iterate(true) }
    0
}
```

What each part does:

- `fn main() i32` is the entry point and returns the process status.
- `sit.Init()` starts the toolkit. `sit.NewWindow()` creates a window,
  `sit.NewBox(.Vertical, 8)` a vertical box with 8 pixels of spacing, and
  `sit.NewLabel` and `sit.NewButtonWithLabel` the two widgets inside it.
- `box.Append` adds each widget to the box and `window.SetChild(box)` makes the
  box the window's content.
- `button.ConnectClicked` registers a handler and returns its numeric handler
  ID. `discard` ignores that ID for this small app. The `$` before `fn`
  transfers the closure to the `$handler` parameter. The handler captures the
  label and calls `greeting.SetLabel`.
- `window.Present()` shows the window. `glib.Iterate(true)` runs one iteration
  of the default main context and waits for an event. The loop ends when the
  window is no longer visible, and the program returns status 0.

## 3. Resolve and check

From the `first-app` directory:

```sh
foundation package update .
foundation check .
```

The first command resolves the manifest, fetches the locked packages from the
Foundation catalog and writes `foundation.lock`. Keep the lock with the
manifest: a locked release is verified against its digest and never resolves
again. The second command type-checks the project without linking it.

## 4. Build and run

```sh
foundationc build . -o build/first-app
./build/first-app
```

`foundationc build <source-or-project> -o <executable>` builds the executable
with the LLVM backend and includes debug information. Linking needs the native
libraries declared by sit and its dependencies.

Run the executable on a Linux desktop. The window shows the greeting and the
button. Clicking the button changes the label to "Clicked", and closing the
window exits with status 0.

## 5. Package it as SXI

SXI is the application bundle of Sinty OS: one directory that carries a signed
manifest, the publisher's signing delegation and the application itself. The
system checks who published it before installation, mounts it read-only and
keeps the previous release for rollback.

### Build the tools

From the `dev` directory, next to `first-app`:

```sh
git clone https://github.com/singularityos-lab/sinty-sxi.git
cd sinty-sxi
CGO_ENABLED=0 make build
export PATH="$PWD:$PATH"
cd ../first-app
```

The tools need Go 1.26 or newer. This build does not use CGO, so this step does
not need a C toolchain. `make build` writes `./sxi` and `./sxid`, and the
`export` makes both commands available in the following steps.

### The payload

Build the executable into a payload directory. Use `arm64` instead of `amd64`
on an aarch64 machine; the entry architecture must match the executable.

```sh
mkdir -p payload/Images/amd64 payload/share/applications
foundationc build . -o payload/Images/amd64/main
```

Add the desktop entry at
`payload/share/applications/org.example.first-app.desktop`. Its file name is
the application id with `.desktop`:

```ini
[Desktop Entry]
Type=Application
Name=First App
Exec=first-app
Icon=org.example.first-app
```

When the app installs, `sxid` writes the entry image path and an
`X-SXI-Application` key with the id into the installed desktop entry. It also
sets `Icon` when the spec lists an icon.

### The spec

Write `app.json`. Application ids use lowercase letters, digits, `.` and `-`.
Each entry maps an architecture (`amd64` or `arm64`) and a personality (`linux`
or `bsd`) to the image path inside the payload.

```json
{
  "id": "org.example.first-app",
  "name": "First App",
  "version": "0.1.0",
  "sequence": 1,
  "entries": [
    { "arch": "amd64", "image": "Images/amd64/main", "personality": "linux" }
  ],
  "resources": [],
  "icons": [],
  "grants": [],
  "portals": []
}
```

Raise `sequence` with every release; the system refuses an older release of an
installed app. `resources` lists extra files such as GSettings schemas, and
`icons` lists icon files, an SVG of which is linked into the hicolor theme at
install.

### Keys, bundle and image

```sh
sxi keygen -o root
sxi keygen -o release
sxi delegate -root root.key -key release.pub -purpose release -o release.certs
sxi build -spec app.json -payload payload -root root.pub -key release.key -certs release.certs -o FirstApp.sxi
mkdir roots && cp root.pub roots/
sxi verify -roots roots FirstApp.sxi
sxi pack -roots roots -o first-app.sxi FirstApp.sxi > pack.json
```

- `sxi keygen` writes a raw Ed25519 key pair, 64 bytes private and 32 bytes
  public. The root key is the publisher identity; the release key signs
  releases.
- `sxi delegate` issues a signing delegation from the publisher root to the
  release key.
- `sxi build` turns the payload directory into the signed `FirstApp.sxi`
  directory: the manifest, its detached COSE signature and the publisher
  delegation.
- `sxi verify` checks the bundle against the trusted publisher roots in a
  directory of `*.pub` files.
- `sxi pack` writes the verified bundle as the reproducible `first-app.sxi`
  erofs image with its dm-verity hash tree. It prints the size, SHA-256 digest,
  verity root hash and slot ID as JSON, saved here to `pack.json`.

### A local collection

A collection is three files under one web address: `index.json`, its detached
signature `index.json.cose` and the delegation `index.certs`. This example uses
a loopback address so that the next step can install it without publishing
anything.

```sh
sxi keygen -o index
sxi delegate -root root.key -key index.pub -purpose index -o index.certs
sxi index init -root root.pub -name "First collection" -o index.json
sxi index add -index index.json -pack pack.json -url http://127.0.0.1:8000/first-app.sxi -name "First App"
sxi index sign -index index.json -key index.key -certs index.certs -root root.pub
```

Every `add` and `remove` raises the index sequence, and `sign` checks the
signed result against the root before it writes the signature and the
delegation. For a public collection, replace the loopback image URL with the
address where the image will be served.

## 6. Install it locally without root

Create a source that points to the local collection. The empty
`system-sources` directory keeps this example separate from the system
collection directory selected by `-system-sources`.

```sh
mkdir -p sources system-sources
cat > sources/first-app.json <<'EOF'
{"name":"first-app","url":"http://127.0.0.1:8000","official":false}
EOF
```

Use three terminals, all in the `first-app` directory.

Terminal 1 serves the collection and image on loopback:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Terminal 2 starts the development daemon on your session bus:

```sh
sxid -session -extract -refresh 0 -roots roots -state state -run run -sources sources -system-sources system-sources
```

The development service name is visible to other clients on that bus. Use a
disposable session bus if you need to isolate it from other session clients.

Terminal 3 refreshes the collection and installs the app:

```sh
SXI_BUS=session sxi refresh
SXI_BUS=session sxi list
SXI_BUS=session sxi install org.example.first-app
SXI_BUS=session sxi list -installed
```

The installed list contains `org.example.first-app`, version `0.1.0`, build 1.
The extracted app is under `run/apps/org.example.first-app`, and its desktop
entry is under `run/share/applications`.

`sxid -session -extract` serves `dev.sinty.SXI1` on the session bus and
extracts images into the chosen runtime directory instead of mounting them.
It checks the image size, digest and verity root hash in user space and needs
no root. It does not provide the read-only mount of a system installation.
Stop `sxid` and the HTTP server with Ctrl+C when you finish.

On the system, the daemon installs a release by checking its size and digest
against the signed index, rebuilding the verity tree, mounting the image
read-only at `/run/sxi/apps/ID` and linking its desktop entry, icon and `share`
directories into `/run/sxi/share`.

## Next

- [libsinty reference](/developer/reference/libsinty/) for the application and
  system framework.
- [Sample code](/developer/develop/sample-code/) for complete programs to read.
- [File formats](/developer/develop/file-formats/) for the files an app ships.
- [Developing in Sinty OS](/developer/develop/developing-in-sinty/) for the SXI
  workflow on the device.
