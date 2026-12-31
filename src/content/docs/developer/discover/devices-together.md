---
title: Devices together
description: What a Sinty app does to move to another Sinty device with its state, to be shared to a nearby device, and to be used on a paired screen.
sidebar:
  order: 20
---

Sinty devices next to each other share a pointer and a keyboard, hand apps to
each other and show one desktop on another screen. Most of this needs nothing
from your app. Moving an app with its state does. See
[Using your devices together](/docs/os/together/) for what the person sees.

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/news/sinty-os-27/sui/sintyui.js" defer></script>
<script src="/developer/scenes.js" defer></script>

<div data-scene="move"></div>

## Moving your app to another device

When the person drags a window to the edge where another Sinty device sits, the
system offers to move the app there. An app built on libsinty can continue on
the other device exactly as it was, and close here. An app that cannot move is
shown on the other device instead, while it keeps running here.

To move with its state, the state of the application implements the
`Migratable` contract of the `sinty` package. An application run by `RunApp`
implements it through its `AppState`, and the system serves the move on the bus
as `dev.sinty.Migration1` at the object path of the application:

| Member | What it does |
| --- | --- |
| `SaveModel ()` | the state shared by every window, as a `Variant` |
| `RestoreModel (model)` | rebuilds that state on the other device |
| `WindowKind (window)` and `SaveWindow (window)` | name and state of each window; an empty kind means the window stays |
| `RebuildWindow (kind, data)` | opens the same window on the other device |
| `MigrationFiles ()` | files the move must carry, as portable paths, optional |
| `PrepareMove ()` | answers a `MigrationError` when the app cannot move now, optional |

`RebuildFault` says why a window could not be rebuilt when that must stop the
move, `ReleaseWindow` and `MovedAway` let go of the windows left behind, and
`WaitForContent` and `WaitForWindow` post code once the content is shown.

Paths travel as portable paths: use `MigrationPortablePath (path)` before
saving and `MigrationLocalPath (portable)` when restoring. Inside the home
folder a portable path starts with `~`. A widget that keeps its own state
registers it with `SetMigrationStateful (widget, save, restore)`.

After a move the receiving device draws the app and compares its picture with
the original, blanking the widgets that change on their own and the overlay
scrollbars. The `Certify` call of `dev.sinty.Migration1` reports whether the
result was exact and lists the differences, as a `MigrationReport`. The API is
in the `sinty` package of
[libsinty](https://github.com/singularityos-lab/libsinty/tree/main/sinty/src),
in the files `migrationservice.fn`, `migration.fn` and `migrationwindows.fn`.

The app adapts to the shape of the device it arrives on, so a window moved from
a computer to a phone takes the phone layout. See [Adaptive apps](/docs/adaptive-apps/).

## Sending to a nearby device

The share sheet of libsinty lists the devices found by Nearby next to the other
targets. Open it from your app with the `sinty.services` package:
`ShareFiles (parent, files)` shares files given as paths or URIs,
`ShareText (parent, value, title)` a text and `ShareUris (parent, uris, title)`
links, and `Share (parent, content)` opens the sheet for a `ShareContent` of
your own. `AddShareAction (window, name, source)` adds a share action to a
window. See
[`services/src/sharesheet.fn`](https://github.com/singularityos-lab/libsinty/blob/main/services/src/sharesheet.fn).

To receive shared content, install a share target, an `.ini` file in
`singularity/share-targets` under a data directory:

```ini
[Share Target]
Name=Add to Notes
Icon=dev.sinty.notes
AppId=org.example.notes
Accepts=text;uris
TextAction=add-text
```

The keys are `Id`, `Name`, `Icon`, `Description`, `MimeTypes`, `Accepts`
(`files`, `uris`, `text`), `MultipleFiles`, `Priority`, and either `AppId`
with `FilesAction` or `TextAction`, or `Exec`. SXI apps get their share targets
registered on install. See
[`sinty/src/sharetarget.fn`](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/sharetarget.fn).

## Working together on one document

Two people can edit the same document live. See
[Collaboration](/developer/discover/collaboration/).

## Shown on a paired screen

<div data-scene="screens"></div>

A computer can show its desktop on a TV or a monitor paired as a Sinty Core
screen. Your app keeps running on the computer; the screen shows the desktop
and sends back keyboard and pointer input.
