---
title: Patterns
description: The recurring shapes of a Sinty app, bubble navigation, welcome pages, empty states, search, list and detail, settings, sharing and moving to another device, with the libsinty constructor that builds each.
sidebar:
  order: 3
---

Each pattern below names the libsinty constructor that builds it, in the
`sinty` package of [libsinty](https://github.com/singularityos-lab/libsinty).
Use the primitive rather than building the pattern again: it already adapts to
every form factor, follows the person's settings and moves with the app.

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/developer/demos.js" defer></script>
<script src="/developer/demos-more.js" defer></script>

## Bubble navigation

<div data-demo="app-window"></div>

The controls of a window are bubbles at its top edge, not a title bar and a
toolbar. Add them with `AddBubbleIcon`, `AddBubbleText`, `AddBubbleAction`,
`AddBubbleSuggested`, `AddBubbleMenu` and `AddBubbleSearch` on an `AppWindow`,
made with `NewAppWindow`.

- Bubbles over the content for photos and video, with `SetFlat(true)`; a
  reserved strip for lists, tables and code, with `ApplyViewEdge` on the
  content.
- Header actions must look like buttons. A bare label that acts on click is not
  a control anyone can find.

See [Bubble navigation](/docs/bubbles/).

## Welcome page

<div data-demo="welcome-page"></div>

The first start of an app, and a tool with nothing open yet, show a
`WelcomePage`, made with `NewWelcomePage(icon, title, subtitle)`: the colour
icon of the app, a title and a subtitle, and the first actions, added with
`AddAction(icon, title, description, handler)`. Use the colour hicolor icon,
never a symbolic one, and keep it to what the person can do next.

## Empty states

<div data-demo="status-page"></div>

A list with nothing in it shows a `StatusPage`, made with
`NewStatusPage(iconName, title, description)`, with an icon, a title and one
line that says how to fill it: "Apps that ask to use a camera appear here."
Do not leave a blank view.

## Search

<div data-demo="search-entry"></div>

- A search field in the bubble bar with `AddBubbleSearch` for searching what
  the window shows.
- `NewOverlaySearch()` for a search that floats over the content.
- `NewCommandPalette()` for finding commands by name.
- Expose your content to the desktop search with a search provider:
  `ExportSearchProvider(application, emitter, code)` serves the
  `dev.sinty.SearchProvider1` interface at the application's object path, and
  an SXI install links the provider into the system. See
  [Search providers](/docs/search-providers/).

## List and detail

<div data-demo="split-view"></div>

`NewSplitView(list, detail)` shows a list next to its detail when there is room
and one at a time when there is not; `AttachBackBubble(window)` adds the back
bubble shown when the view is collapsed on the detail. Keep the selection in
the model so the detail survives a change of form factor. See
[Adaptive apps](/docs/adaptive-apps/#list-and-detail).

## Settings

<div data-demo="preferences-group"></div>

Apps do not ship a preferences window. Describe the settings once, in a JSON
descriptor under `singularity/app-settings`, and they appear on the app's page
in system Settings, next to its permissions. See
[Exposing app settings](/docs/exposing-settings/).

Inside a settings page:

- Group related rows in a `PreferencesGroup`, made with
  `NewPreferencesGroup(title)`. Do not title a group with what the page already
  says.
- Use the row that matches the value: `NewSwitchRow`, `NewSpinRow`,
  `NewEntryRow`, `NewSelectionRow`, `NewExpanderRow`.
- Do not put a segmented control inside a row. `NewSegmentedControl()` makes a
  switcher for a header or a bubble; inside a row use a `SelectionRow`.

## Sharing

Accept shared content with a share target: a keyfile with a `Share Target`
group that names the app, its icon, the MIME types it takes and whether it
accepts files, uris and text. libsinty reads these with
`DeclarativeShareTargetFromFile`, and an SXI install links the target into the
system. See
[Devices together](/developer/discover/devices-together/).

## Moving to another device

Implement the `Migratable` contract of libsinty, with `SaveModel`,
`RestoreModel`, `WindowKind`, `SaveWindow` and `RebuildWindow`, and the app
moves with its windows and state when the person drags it to another Sinty
device. The move is served over D-Bus as `dev.sinty.Migration1`. See
[Devices together](/developer/discover/devices-together/#moving-your-app-to-another-device).
