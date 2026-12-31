---
title: Desktop and laptop
description: What a Sinty app gets on a desktop or a laptop, windows, the global menu, scrolling tiling and several screens, and what it has to provide.
sidebar:
  order: 1
---

The desktop is the form factor every Sinty app starts from. A screen
behaves as a desktop when it is the built-in panel of a laptop or a computer, or
any screen that is not small enough for a phone or a tablet and not a large HDMI
screen. See [Screens and form factors](/docs/screens/) for the full rule.

How the windows came to follow your fingers is told in
[The tiling finally moves with you](/news/the-tiling-finally-moves-with-you/).

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/news/sinty-os-27/sui/sintyui.js" defer></script>
<script src="/developer/scenes.js" defer></script>

<div data-scene="desktop"></div>

## What the system gives your app

- **Windows you move and resize.** An `AppWindow` of the `sinty` package brings
  the toolbar, the sidebar, the [bubble bar](/docs/bubbles/), the row of floating buttons at the top, and window-state
  persistence. See
  [`sinty/src/window.fn`](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/window.fn).
- **The global menu.** The shell shows the menu of the focused app in the
  centre of the panel. An app that sets its menubar with `SetMenubar` and
  registers its `app.` and `win.` actions gets it with no other code. See
  [How the global menu works](/docs/global-menu-internals/).
- **Decorations.** The compositor can draw the title bar for apps that ask for
  server-side decorations. See [Server-side decorations](/docs/server-side-decorations/).
- **Scrolling tiling.** Windows can sit on a strip that scrolls. Your app does
  not need code for it, but it must lay out correctly at narrow widths. See
  [Scrolling tiling](/docs/scrolling-tiling/).
- **Several screens.** Each screen has its own form factor. A window moved from
  a monitor to a TV changes form factor on its own, so read `FormFactor ()` on
  the `AppWindow` and listen with `OnFormFactorChanged` instead of reading a
  global setting. See [Adaptive apps](/docs/adaptive-apps/#know-the-current-form-factor).

## What your app should provide

- A menubar and actions, so the global menu and keyboard shortcuts work.
- Actions in the desktop entry for apps that cannot export a menu: the panel
  falls back to them. See [How the global menu works](/docs/global-menu-internals/).
- Settings exposed to system Settings instead of a preferences window. See
  [Exposing app settings](/docs/exposing-settings/).
- A layout that still works when the window is narrow. `SplitView` collapses a
  list and its detail to one pane. See [Adaptive apps](/docs/adaptive-apps/#list-and-detail).

## Declaring the form factor

An app that declares nothing is treated as ready for every form factor. To say
where it belongs, add to its desktop entry:

```ini
X-Sinty-FormFactors=desktop;tablet;phone
```

## Trying it

<div data-scene="preview"></div>

Run the app on your desktop session, or force another form factor with
`SINTY_FORM_FACTOR`. With [Developer mode](/docs/developer-mode/) on,
**Developer Options, Form Factor** opens a nested preview of any form factor at
its real size.
