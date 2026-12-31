---
title: Watch
description: The watch form factor for developers, a developer preview, its app grid and quick settings, the watch layout of libsinty and watch faces you can write.
sidebar:
  order: 5
---

:::caution[Developer preview]
The watch form factor is offered only with [Developer mode](/docs/developer-mode/)
on. Open it as a nested preview at 396 by 396 pixels from **Developer Options,
Form Factor**, or set a small screen to **Watch** in **Behaves As**.
:::

A screen smaller than 2.2 inches behaves as a watch. The shell shows a watch
face; a tap opens the apps, three to a row, and a pull down from the face opens
quick settings. See [Sinty Desktop on a watch](/docs/watch/).

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/news/sinty-os-27/sui/sintyui.js" defer></script>
<script src="/developer/scenes.js" defer></script>

<div data-scene="watch"></div>

## Apps on a watch

Apps open full screen and take the watch layout of libsinty. The window
carries the `ff-watch` style class, so the app's CSS can trim spacing and hide
what does not fit. Keep one task per screen, and put the main action where a
thumb reaches it.

To leave the watch out, declare the form factors you support without it:

```ini
X-Sinty-FormFactors=desktop;tablet;phone
```

## Writing a watch face

<div data-scene="faces"></div>

A watch face is described by a `WatchFaceProvider` of the `sinty` package: an
`Id`, a `Name` and its `Options`. Each `WatchFaceOption` has a `Key`, a `Label`,
a `Kind` of `choice`, `color` or `toggle`, a `DefaultValue` and, for a choice,
the `Values` and their `Labels`.

`RegisterWatchFace (face, refresh, draw)` registers the provider and its
rendering functions for the UI loop, and answers false when the id is taken.
`refresh` takes a `WatchFaceFrame` and returns a `WatchFaceRefresh`: `Minute`,
`Second` or `Continuous` for a face that animates. `draw` takes a `sit.Canvas`
and the frame, and paints the face.

| Part | What it gives |
| --- | --- |
| `WatchFaceFrame` | size, time, battery, charging, waiting notifications, the wallpaper and the option values through `Value`, `Flag` and `ColorValue` |
| `WatchFaceOption` | `choice`, `color` or `toggle` |
| `WatchFaceRefresh` | `Minute`, `Second` or `Continuous` |
| `NewWatchFaceView` | a drawing area that shows a face |

The built-in faces come from `WatchFaces ()`: Meridian, Portrait, Chronograph,
Event Horizon, Stack, Rings, Words, Aurora, Bauhaus and Pilot, with ids such as
`dev.sinty.watch.meridian`. The chosen face and its options are kept in
`singularity/watch-faces.ini` under the user config directory. The API is in
[`sinty/src/watchmodules.fn`](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/watchmodules.fn)
and
[`sinty/src/watchfaces.fn`](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/watchfaces.fn),
and the built-in faces are drawn in
[`sinty/src/watchpaint.fn`](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/watchpaint.fn).

Prefer `Minute` refresh: a face that redraws every second or continuously costs
battery on a device that has very little of it.
