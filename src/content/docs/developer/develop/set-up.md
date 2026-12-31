---
title: Set up your Mac, PC or Sinty device
description: What to install to build Foundation apps for Sinty Desktop and Sinty OS, with the sit and libsinty sources checked out side by side.
sidebar:
  order: 1
---

What you need depends on what you build:

| You build | You need |
| --- | --- |
| A Sinty app with a window | the Foundation SDK on Linux, with the sit and libsinty sources checked out side by side |
| A service, a tool or a library in Foundation | the Foundation SDK, on Linux, macOS or Windows |
| An app package for the Store | the `sxi` tool, built from the [sinty-sxi](https://github.com/singularityos-lab/sinty-sxi) repository |

Apps with a window target Linux. The `sinty` package of libsinty declares
`target linux` in its manifest, and sit links the platform libraries of a Linux
desktop on that target: Vulkan, the Wayland client, xkbcommon, HarfBuzz,
FreeType, fontconfig and the image codecs.

## Install the Foundation SDK

The Foundation SDK is one archive per system and processor and carries the
compiler `foundationc`, the build tool `foundation`, the language server
`foundation-ls`, the MCP server `foundation-mcp` for coding agents, and the
`fnsh` shell on Linux. Building an executable also needs a C toolchain on the
host. See [Foundation SDK](/developer/develop/foundation-sdk/) for the
download, the daily commands and the editor setup.

```sh
foundationc version
```

## Check out sit and libsinty side by side

[libsinty](https://github.com/singularityos-lab/libsinty) is the application and
system framework for Foundation apps on Sinty Desktop and Sinty OS.
One workspace holds one library package per area, and packages resolve their
siblings by path. Check out `sit` and `libsinty` next to each other and put
your project next to them:

```plain
libsinty/
sit/
your-app/
```

- [sit](https://github.com/singularityos-lab/sit) is the Sinty Interface
  Toolkit, the UI toolkit of Sinty Desktop and of Sinty Desktop and its
  applications. Its Foundation packages live in `foundation/` and are published
  in the Foundation registry.
- libsinty's `sinty` package reaches sit by path, as
  `dependency sit 1.0.0 path ../../sit/foundation/sit`, so `sit` must sit next
  to `libsinty`.
- The `sinty.style` package and the other registry dependencies resolve from
  the Foundation registry. A new app does not need the previous application
  stack.

Your own app declares the packages it uses the same way, by path or from the
registry. [Build your first app](/developer/develop/first-app/) walks through a
complete project.

## Build libsinty from source

From the root of the libsinty checkout:

```bash
foundation check .
foundation test sinty
```

## On a Sinty device

Sinty OS ships a small base system, and everything else is installed later from
the Store as an SXI package, either from a curated collection or from other
sources the user adds. Apps made for the system use the platform libraries the
base system already provides. See
[How apps reach users](/developer/distribute/how-apps-reach-users/).

To build on the device itself, install the Foundation SDK for Linux and check
out sit and libsinty side by side, exactly as on another Linux machine. The
shell and toolchain tooling of the device is covered by its own pages.

## On another Linux distribution

Install the Foundation SDK for Linux, check out sit and libsinty side by side,
and make sure the platform libraries sit links are present: Vulkan, the Wayland
client, xkbcommon, HarfBuzz, FreeType, fontconfig and the image codecs listed
in the [sit package manifest](https://github.com/singularityos-lab/sit/blob/main/foundation/sit/foundation.package).
`foundation check .` type-checks a project without linking; `foundationc build`
links the native libraries.

## On a Mac or on Windows

The Foundation SDK targets macOS and Windows as well as Linux, so services,
tools and libraries in Foundation build natively there. The `sinty` package of
libsinty declares `target linux` and sit links its platform libraries on that
target, so an app with a Sinty Desktop window builds for Linux.

## Cross building

The compiler accepts target options on `build`, `build-library`, `run`, `test`
and `emit-llvm`:

```text
--target <platform> --triple <llvm-triple> --cpu <name> --features <list>
--sysroot <directory> --cc <clang>
```

The platforms are `linux`, `macos`, `windows`, `freebsd`, `freestanding` and
`hosted`. Without these options every command uses the host triple, the host
CPU and the configured C compiler. A triple other than the host triple is a
cross build. `run`, and `test` without `--no-run`, report `FDN8011` for a
cross build because the host cannot execute the result, so a cross-target
`run` and `test` do not execute what they build. `test --no-run -o <directory>`
builds one executable per test as `<directory>/test-<index>`, prints
`built <name> <path>` for each, and ends with `<count> built`. When you
publish an SXI release, `sxi index add -min-os <build>` names the oldest
system build that can run it, such as `26A040`; older systems keep the release
they can run.

## Next

[Build your first app](/developer/develop/first-app/), then
[package it as SXI](/developer/develop/developing-in-sinty/).
