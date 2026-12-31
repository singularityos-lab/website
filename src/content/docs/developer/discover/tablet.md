---
title: Tablet
description: How a Sinty app behaves on a tablet, full screen apps, side by side, touch targets and the screen keyboard.
sidebar:
  order: 2
---

A screen behaves as a tablet when it is not the built-in panel of a computer and
measures less than 13.5 inches, or when the person picks **Tablet** in
**Settings, Displays, Behaves As**. See [Screens and form factors](/docs/screens/).

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/news/sinty-os-27/sui/sintyui.js" defer></script>
<script src="/developer/scenes.js" defer></script>

<div data-scene="tablet"></div>

## What changes for your app

- Windows open full screen, and a divider puts two apps side by side.
- Menus and rows of an `AppWindow` get larger touch targets.
- `FormFactorKind.Tablet` answers true to `FormFactorKindIsTouchFirst`.
- The window carries the `ff-tablet` style class, so the app's CSS can adjust
  spacing without a separate style sheet.

When two apps share the screen, each window is narrower than the screen. Build
for the window width, not the screen width: `SplitView` and `AdaptiveBin` react
to the window. See [Adaptive apps](/docs/adaptive-apps/).

## Touch

<div data-scene="split"></div>

- Press and hold opens the context menu of the widget under the finger, in
  Sinty apps and in any SIT app. Keep the finger down and slide to an
  item to choose it.
- The screen keyboard opens when a text field takes focus, and can be split in
  two halves from a key on it. Do not build your own keyboard. See
  [Typing and input methods](/docs/typing/).

## Testing

```bash
SINTY_FORM_FACTOR=tablet ./build/src/my-app
```

or open a nested tablet preview from **Developer Options, Form Factor** with
[Developer mode](/docs/developer-mode/) on.
