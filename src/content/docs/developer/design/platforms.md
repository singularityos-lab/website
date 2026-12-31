---
title: Platforms
description: What changes for a Sinty app on each form factor, desktop, tablet, phone, TV and watch, and the car and home hub kinds libsinty also defines, in one table.
sidebar:
  order: 6
---

One app runs on every form factor. The window reads the form factor of the
screen it is on and changes with it. This page is the summary; each form factor
has its own page under [Discover](/developer/discover/).

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/developer/demos.js" defer></script>
<script src="/developer/demos-more.js" defer></script>

## At a glance

One app, one set of widgets. Choose a screen.

<div data-demo="form-factor"></div>

| Form factor | ID | Touch first | Handheld | Full screen | What changes |
| --- | --- | --- | --- | --- | --- |
| [Desktop](/developer/discover/desktop/) | `desktop` | no | no | no | windows, the global menu, scrolling tiling |
| [Tablet](/developer/discover/tablet/) | `tablet` | yes | no | yes | larger touch targets, two apps side by side |
| [Phone](/developer/discover/phone/) | `phone` | yes | yes | yes | narrow layouts collapse, a small bar at the bottom of the screen, the pill, replaces the window controls |
| [TV](/developer/discover/tv/) | `tv` | no | no | yes | dark theme, focus with a remote, sections as tabs |
| [Watch](/developer/discover/watch/) | `watch` | yes | yes | yes | developer preview; watch layout, faces |

The three middle columns are what `FormFactorKindIsTouchFirst(kind)`,
`FormFactorKindIsHandheld(kind)` and `FormFactorKindIsFullScreen(kind)` answer
in the `sinty` package of
[libsinty](https://github.com/singularityos-lab/libsinty).

## The car and home hub kinds

libsinty also defines `car`, a car dashboard, and `home`, a home hub. Both are
touch first and full screen. Neither is classified from hardware: a screen
becomes one only by an explicit choice, in the `form-factor` setting, in the
`SINTY_FORM_FACTOR` environment variable or in the description of a projected
output. This page gives no design guidance for them.

## Declaring and detecting

```ini
X-Sinty-FormFactors=desktop;tablet;phone;tv
```

- Declare nothing and the app is treated as ready for every form factor.
- Declare a list without `tv` and the app runs on a TV in compatibility mode,
  with a pointer.
- The same declaration in code is `SetFormFactors(ids)` on the application.
- Read `FormFactor()` on the window, not a global setting, and listen with
  `OnFormFactorChanged`.

Each window carries a style class, `ff-` plus the kind id: `ff-desktop`,
`ff-tablet`, `ff-phone`, `ff-tv`, `ff-watch`, and the same for `car` and
`home`, and `ff-compat` in compatibility mode.

## Design rules that hold everywhere

- Build for the window, not the screen.
- Keep state in the model, not in the widgets, so a change of form factor or a
  move to another device loses nothing.
- Use the same primitives on every form factor. They change size and behaviour
  for you; a per-form-factor fork of a primitive will drift from the others.

See [Adaptive apps](/docs/adaptive-apps/) for the code.
