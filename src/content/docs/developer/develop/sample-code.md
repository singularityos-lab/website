---
title: Sample code
description: Complete programs and packages whose source shows each Sinty Desktop technology in real use, with the files to read for each one.
sidebar:
  order: 51
---

The best sample code for Sinty OS is the platform's own source. The SDK ships
an `examples` directory, and every repository below is public. Each row points
to the files to read.

:::caution[Licences]
libsinty is under the LGPL 2.1 only, sit under the LGPL 2.1 or later, and
sinty-sxi under the BSD 2-Clause licence. Read them freely; code you copy into
your app brings its licence with it.
:::

## Start here

| Project | What it shows |
| --- | --- |
| [Build your first app](/developer/develop/first-app/) | the complete tutorial project: a window in Foundation with sit, checked, built, run and packaged as SXI |
| The `examples` directory of the Foundation SDK | small complete packages, from `hello` (`example.hello`), a first program, to `web-app` (`example.web`), `desktop-notes`, `language-tour`, `services` and `state-machine` |
| [sit-core](https://github.com/singularityos-lab/sit/tree/main/foundation/sit-core/src) | [main.fn](https://github.com/singularityos-lab/sit/blob/main/foundation/sit-core/src/main.fn) selects the probe programs: [window_default.fn](https://github.com/singularityos-lab/sit/blob/main/foundation/sit-core/src/window_default.fn) builds a window with a box, an entry and two buttons, [layer.fn](https://github.com/singularityos-lab/sit/blob/main/foundation/sit-core/src/layer.fn) a layer-shell surface |

## By technology

| Technology | Read |
| --- | --- |
| Windows, boxes, labels, buttons, grids and overlays in sit | [appprobe.fn](https://github.com/singularityos-lab/sit/blob/main/foundation/sit/src/appprobe.fn) and the other `appprobe` sources of the `sit` package |
| The Sinty Desktop application model | [apphost.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/apphost.fn) (`RunApp`, the `AppState` contract, `AppHost`), [application.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/application.fn), [window.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/window.fn), [runtime.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/runtime.fn) |
| Clients for system services | the [services](https://github.com/singularityos-lab/libsinty/tree/main/services/src) package of libsinty: power, audio, network, time, colour profiles |
| App settings over GSettings | [appsettings.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/appsettings.fn) |
| Share targets and file actions | [sharetarget.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/sharetarget.fn), [fileactions.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/fileactions.fn) |
| Plugins for an app and for the shell | the [plugins](https://github.com/singularityos-lab/libsinty/tree/main/plugins) package (the signed plugin catalog and per-app plugin folders) and [shellplugins](https://github.com/singularityos-lab/libsinty/tree/main/shellplugins) |
| Shared documents and live sessions | the [collab](https://github.com/singularityos-lab/libsinty/tree/main/collab) and [live](https://github.com/singularityos-lab/libsinty/tree/main/live) packages |
| Native C code next to Foundation | the [samples](https://github.com/singularityos-lab/libsinty/tree/main/samples) package (`sinty.samples`): `src/reals.fn` with `native/reals.c`, declared through `native_source`, `native_link` and `foreign c` in its manifest |
| SXI bundles, signatures and collections | the [sinty-sxi README](https://github.com/singularityos-lab/sinty-sxi#publishing) and [cmd/sxi](https://github.com/singularityos-lab/sinty-sxi/tree/main/cmd/sxi) |
| Tests that show real API use | the [tests](https://github.com/singularityos-lab/libsinty/tree/main/sinty/tests) of the `sinty` package |

## How to find more

The Foundation repositories follow a shared layout: a `foundation.workspace`
file lists the member packages, and each package directory holds a
`foundation.package` manifest and a `src` directory for the Foundation
sources, with a `tests` directory where the package has tests. Packages
resolve their siblings by path and further dependencies from the Foundation
registry. One repository below is the exception:
[sinty-sxi](https://github.com/singularityos-lab/sinty-sxi) is a Go 1.26
module, declared in the `go.mod` at its root, with the standard Go layout
(`cmd/sxi`, `cmd/sxid` and the library packages such as `bundle` and `index`);
its `Makefile` builds the tools with `go build` and tests with
`go test ./...`, not with the Foundation toolchain. Browse the
[singularityos-lab](https://github.com/singularityos-lab)
organisation on GitHub and read the manifest of a package to see what it uses.
