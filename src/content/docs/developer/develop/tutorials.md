---
title: Tutorials
description: Step by step paths through the documentation, from a first window to an app that adapts to every screen, extends the desktop, works across devices and reaches the Store.
sidebar:
  order: 50
---

Each path below is a sequence of pages to follow in order. For finished
programs to read, see [Sample code](/developer/develop/sample-code/).

## Your first app

1. [Set up](/developer/develop/set-up/) your machine: the Foundation SDK and
   the sit and libsinty sources side by side.
2. [Build your first app](/developer/develop/first-app/): a window in Foundation
   with sit, checked, built, run and packaged as a signed SXI bundle.
3. [File formats](/developer/develop/file-formats/): the files the app ships
   and where each one goes.
4. [Developing in Sinty OS](/developer/develop/developing-in-sinty/): the SXI
   workflow, from the payload to the installed app.

## One app on every screen

1. [Device images](/developer/develop/device-images/): force a form factor with
   `SINTY_FORM_FACTOR` and see each layout from your desktop.
2. [Platforms](/developer/design/platforms/): what changes on each screen.
3. In code, `Application.SetFormFactors` of the
   [sinty package](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/application.fn)
   declares the form factors an app is made for, as ids such as `desktop`,
   `tablet`, `phone` and `tv`. Undeclared, the `X-Sinty-FormFactors` key of the
   desktop entry is used.

## Extend the desktop

1. [File formats](/developer/develop/file-formats/): where search providers,
   share targets, file actions, widgets and shell plugins live in an SXI
   payload, and how the system links them into `/run/sxi/share`.
2. The libsinty packages that read them:
   [sharetarget.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/sharetarget.fn),
   [fileactions.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/fileactions.fn),
   [searchprovider.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/searchprovider.fn),
   the [shellplugins](https://github.com/singularityos-lab/libsinty/tree/main/shellplugins)
   package and the [plugins](https://github.com/singularityos-lab/libsinty/tree/main/plugins)
   package, the signed plugin catalog and per-app plugin folders.

## Work across devices and people

1. [Devices together](/developer/discover/devices-together/): move a window to
   another device with its state.
2. [Collaboration](/developer/discover/collaboration/): edit the same document
   with other people in real time, with the `sinty.collab` package of libsinty.
3. [Sinty AI](/developer/discover/sinty-ai/): the actions every app run by
   `RunApp` already offers, and the intents you add with their risk.

## Fast and frugal

1. Start-up plans in the
   [sinty package](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/startupboot.fn):
   describe how the app starts as a plan of tasks and milestones, and let the
   framework schedule and measure it.
2. [Logs and crashes](/developer/develop/logs-and-crashes/): write log entries,
   read them back and debug a crash.
3. [Foundation reference](/developer/develop/foundation-reference/): the
   standard library and the application packages for the work itself.

## A service in Foundation

1. [Foundation SDK](/developer/develop/foundation-sdk/): install it.
2. [Build your first app](/developer/develop/first-app/) for the project
   workflow, then replace the window with your service. The `examples`
   directory of the SDK includes `web-app` (`example.web`), a complete
   Foundation web application whose routes come from typed declarations, run
   with `foundationc run examples/web-app`; see
   [Sample code](/developer/develop/sample-code/).
3. [Foundation reference](/developer/develop/foundation-reference/): the
   standard library, the application packages and the registry.
