---
title: Developing in Sinty OS
description: How to work on a Sinty OS device, with SXI for apps made for the system, the Foundation SDK for toolchains, and the device tooling for shells and other devices.
sidebar:
  order: 3
---

Sinty OS ships a small base system as a verified image. Everything else is
installed later from the Store, either from a curated collection or from other
sources the user adds. Apps made for the system use the platform libraries the
base system already provides, so packaging them with their own runtime would
duplicate what is already there.

| Where | What goes there |
| --- | --- |
| **SXI** | apps made for Sinty OS: signed, immutable, using the platform libraries of the system |
| **Foundation SDK** | your compiler and toolchains, on Linux, macOS and Windows |
| **Device tooling** | the developer profile, the application runtime and the debug bridge, each with its own page below |

## SXI first

Ship an app made for Sinty OS as SXI. The system checks who published it
before a single byte runs, mounts it read-only at `/run/sxi/apps/ID` and keeps
the previous release for rollback. See
[How apps reach users](/developer/distribute/how-apps-reach-users/) and
[Signing](/developer/distribute/signing/).

While you develop, run the app from your build directory, as
[Build your first app](/developer/develop/first-app/) does. Build the payload
and call `sxi build` only when you package it.

When an app installs, `sxid`, the system service that installs SXI apps, links parts of its `share` directory into
`/run/sxi/share`, which comes after the system data directories, so an app can
never replace a system file. The linked directories are `icons`,
`singularity/search-providers`, `singularity/app-settings`,
`singularity/capabilities`, `singularity/share-targets`,
`singularity/files-actions`, `singularity/widgets`, `singularity/cards`,
`singularity/machines` and `singularity/help`, plus D-Bus services from
`share/dbus-1/services`, linked only when the name they activate belongs to the
app. Its desktop entry goes to `/run/sxi/share/applications` and an SVG icon is
linked into the hicolor theme under `/run/sxi/share/icons`.

GSettings schemas listed as resources, and any
`share/glib-2.0/schemas/*.gschema.xml` in the payload, are compiled into
`/run/sxi/share/glib-2.0/schemas`. Each schema, enum and flags ID must be the
application ID or start with it, and each path must sit under the path made
from the application ID, so an app can never redefine the settings of the
system or of another app.

Apps built with the prefix `/run/sxi/apps/ID` keep the usual `bin`, `lib` and
`share` layout, so their compiled-in paths, translations and data point into
their own mount.

### Frameworks

Applications can share libraries the base system does not provide. A framework
is a bundle whose index entry has the category `Framework`. An application
names the frameworks it loads in `share/sxi/requires`, one identifier per line,
at most eight. Installing an app installs the frameworks it lacks from the same
source, and a framework is removed when no installed release requires it.

### Try the Store side without root

```bash
sxid -session -extract -roots roots -state state -run run -sources sources
SXI_BUS=session sxi list
```

`sxid -session -extract` serves `dev.sinty.SXI1` on the session bus and
extracts images into the runtime directory instead of mounting them, after
checking their verity root hash in user space. It needs no root and is meant
for working on clients. `SXI_BUS=session sxi list` talks to it. See
[System services](/developer/develop/system-services/) for the interface.

### Sources and publisher roots

Sources are JSON files in `/usr/share/sinty/sxi/sources.d` and
`/etc/sinty/sxi/sources.d`:

```json
{"name": "collection", "url": "https://example.org/collection", "official": true}
```

`official` marks the collection the system itself vouches for. It only counts
in `/usr/share/sinty/sxi/sources.d`, which is part of the verified system
image; a source added under `/etc` is never official. Publisher roots are
`*.pub` files in `/usr/share/sinty/sxi/roots`, and state lives in
`/var/lib/sinty/sxi`.

### What is not enforced yet

Launch confinement is not implemented yet: an app runs with the rights of the
user who starts it, and the per-application grants, portals and state
capabilities of the SXI contract are not enforced. Health checks, state
snapshots and schema migration on update are not implemented either, revocation
is not re-checked for already installed releases at launch, and registered
extensions are rejected when critical and kept without effect otherwise. See
the [sinty-sxi README](https://github.com/singularityos-lab/sinty-sxi) for the
current list.

## Toolchains

Build with the Foundation SDK, on the device or on another machine. The SDK
carries the compiler `foundationc`, the build tool `foundation`, the language
server `foundation-ls` and the MCP server `foundation-mcp`. See
[Set up](/developer/develop/set-up/) and
[Foundation SDK](/developer/develop/foundation-sdk/). libsinty itself builds
with two commands, `foundation check .` and `foundation test sinty`, from the
root of its checkout.

## Device tooling

- [dsh](/docs/dsh/), the developer profile of ush, for developer tooling and
  nested containers.
- [ush](/docs/ush/), the application runtime, for running Linux applications
  locked down.
- [sdb](/docs/sdb/), the Sinty Debug Bridge, to connect a development host to
  a device over the network.
- [Developer mode](/docs/developer-mode/), the developer page and preview
  features.

## Next

[File formats](/developer/develop/file-formats/) lists every file an app
ships, and [Build your first app](/developer/develop/first-app/) packages one
end to end.
