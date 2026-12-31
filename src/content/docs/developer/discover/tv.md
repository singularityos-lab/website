---
title: TV
description: The ten-foot layout of a Sinty app on a TV, focus with a remote, the TV home and what an app must do to be made for the TV.
sidebar:
  order: 4
---

An HDMI screen of 32 inches or more behaves as a TV, and so does any screen the
person sets to **TV**. The shell then shows the TV home and apps go full screen.
See [Sinty Desktop on a TV](/docs/tv/) for what the person sees.

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/news/sinty-os-27/sui/sintyui.js" defer></script>
<script src="/developer/scenes.js" defer></script>

<div data-scene="tv"></div>

## Made for the TV, or not

Declare the TV among your form factors to get the TV layout:

```ini
X-Sinty-FormFactors=desktop;tablet;phone;tv
```

| What the app declares | On a TV |
| --- | --- |
| A list that includes `tv` | TV layout: full screen, dark theme, focus moved by the remote, the sidebar sections as tabs in a TV header |
| A list without `tv` | Compatibility mode: the normal layout, and the remote moves a pointer |
| Nothing | Treated as ready for every form factor |

The **Apps** row of the TV home shows the apps that declare `tv`. For apps that
declare nothing it goes by the desktop entry categories: players, music, video,
games, photos, news, weather and maps are shown, editors are not. Every app is
always in **All Apps**.

## Focus

<div data-scene="remote"></div>

- Every action must be reachable by focus. Buttons, rows and grid children are;
  a custom drawing area needs `SetCanFocus(true)` and its own key handling.
- Holding OK opens the `menu.popup` action of the focused item, the same as a
  right click.
- Back follows the back button of your toolbar even when the TV header hides
  it.
- Focus returns to the item the person left when they come back.
- Text fields get a keyboard driven by the remote. Do not build your own.

A player or any view that fills the screen can hide the TV header with
`SetTvHeadHidden (true)` on the `AppWindow`.

See [Adaptive apps](/docs/adaptive-apps/#on-a-tv) for the full list.

## Styling

The window carries `ff-tv`, and `ff-compat` in compatibility mode:

```css
window.ff-tv .poster { min-width: 220px; }
```

When one form factor needs a different widget tree, use `AdaptiveBin`: it builds
the tree again when the form factor changes.

## The TV home

- **Featured** lists films and series from a streaming catalog, with the apps
  that offer each title.
- **Continue watching** lists titles opened from the TV home itself.
- **Widgets** shows [widgets](/docs/widgets/) on the TV home.

## Power

A TV is treated as a power saving device: the TV home draws at 30 frames per
second while no app is on screen, and idle background apps are frozen as they
are on battery. Do not rely on background timers while your app is hidden.

## Testing

```bash
SINTY_FORM_FACTOR=tv ./build/src/my-app
```

or open a nested TV preview from **Developer Options, Form Factor**. A phone can
act as the remote, see [A phone next to a bigger screen](/docs/screens/#a-phone-next-to-a-bigger-screen).
