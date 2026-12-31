---
title: Sinty Desktop on a watch
description: The watch face, its ten built-in designs and their options, the apps grid and the quick settings shade, and how to write a watch face of your own.
---

:::caution[Developer preview]
The watch form factor is offered only with Developer mode on. Open it from
**Developer Options, Form Factor**, as a nested preview at 396 by 396 pixels, or
choose **Watch** in **Behaves As** for a small screen. See
[Screens and form factors](/docs/screens/).
:::

A screen smaller than 2.2 inches behaves as a watch. The shell then shows a watch
face instead of a desktop or a home screen.

## Using it

| Gesture | Action |
|---|---|
| Tap the face | open the apps, three to a row |
| Touch and hold the face, or right click | choose a watch face |
| Pull down from the face | open the quick settings shade |
| Escape | go back one step, to the face |

Apps open full screen and take the watch layout of libsinty, the library they are built with.

## Watch faces

Ten watch faces come with Sinty Desktop: **Meridian**, the default, **Portrait**,
**Chronograph**, **Event Horizon**, **Stack**, **Rings**, **Words**, **Aurora**,
**Bauhaus** and **Pilot**.

Touch and hold the face, pick one, then choose **Customize** to change its
options, such as the colour of the dial, the seconds hand, the date, or the photo
behind **Portrait**, which comes from your wallpaper. **Done** keeps the choice.
Faces can show the battery, charging and how many notifications are waiting.

Your choices are kept in `~/.config/singularity/watch-faces.ini`.

## Writing a watch face

A watch face is a `WatchFaceProvider`, which names the face and lists its options,
with two functions: one says how often to draw it, the other draws it on a sit
`Canvas`.

```foundation
var options = col.NewVec<sinty.WatchFaceOption>()
options.Push(sinty.WatchFaceOption {
    Key = "seconds" Label = "Seconds" Kind = "toggle" DefaultValue = "true"
    Values = texts.NewList() Labels = texts.NewList()
})
const face = sinty.WatchFaceProvider {
    Id = "org.example.watch.orbit" Name = "Orbit" Options = $options External = true
}
discard sinty.RegisterWatchFace($face, fn(frame sinty.WatchFaceFrame) sinty.WatchFaceRefresh {
    if frame.Flag("seconds", true) return .Second
    .Minute
}, drawOrbit)
```

The frame gives the size, the time, the battery level and charging state, the
number of waiting notifications, the wallpaper, and the values of the options.
Options are a **choice** among labelled values, a set of **colors**, or a
**toggle**. Refresh is per `Minute`, per `Second`, or `Continuous` for faces
that animate.

Put that code in a [shared module](/docs/plugins/#build-it), in a function that takes
and returns nothing:

```foundation
extern c fn ModuleAbi() u32 as sinty_module_abi { 1 }

extern c fn Register() void as orbit_face_register { registerOrbit() }
```

Install the module with a `.watchface` manifest in
`~/.local/share/singularity/watchfaces/` or `/usr/share/singularity/watchfaces/`:

```ini
[Watch Face]
Module=liborbit-face.so
ModuleSymbol=orbit_face_register
```

`Module` is looked up next to the manifest, then in
`/usr/lib/singularity/watchfaces/`.
