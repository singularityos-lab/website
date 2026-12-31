---
title: How sit works
description: sit, the toolkit under every Sinty app, from the tree of widgets to the pixels on the screen, with live drawings of layout, frames, redrawing and glass.
---

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/developer/demos.js" defer></script>
<script src="/developer/demos-more.js" defer></script>

sit is the toolkit of Sinty Desktop, the part every app uses to put something on the screen. It draws the windows and widgets, reads the pointer,
touch and the keyboard, and talks to the compositor. It started as a fork of
GTK 4, in C. Since version 1.0 it is written in [Foundation](https://lang.foundation), a compiled programming language, without GObject, and
draws with Vulkan on Wayland.

Most apps do not call it much: [libsinty](https://github.com/singularityos-lab/libsinty)
builds the [components](/developer/design/components/) on top of it. Use sit when
you make a widget of your own.

```text title="foundation.package"
dependency sit ^1.0.6 registry foundation
```

Two articles tell its beginnings:
[Why I forked GTK](/news/why-sit/) and
[sit, a month later](/news/sit-a-month-later/).

## A window is a tree

Everything on screen is a widget inside another one. The window holds a box, the
box holds a label and a button. Point at a name to see its part.

<div data-demo="sit-tree"></div>

```foundation
const row = sit.NewBox(.Horizontal, 8)
row.Append(sit.NewLabel("3 notes"))
row.Append(add)
window.SetChild(row)
```

The tree decides more than the look. Style, visibility and input go through it:
hide the box and its label and button go too.

## Layout asks, then decides

Each widget says the least it needs and what it would like. Its parent then
shares out the space there is. Nobody writes coordinates, so the same code fits a
watch and a television. Move the slider, and turn **Hexpand** on.

<div data-demo="sit-box"></div>

A widget with `SetHexpand(true)` takes the space that is left. `SetHalign` says
where a widget goes when it gets more than it asked for.

## From a change to the screen

You change a value. sit does the rest, once per frame:

<div data-demo="sit-frame"></div>

- Layout and snapshot run on the UI thread, where your code runs. The snapshot is
  a list of what to paint, not the pixels.
- Every window has a render thread of its own. It turns that list into Vulkan
  commands, so a slow frame in one window does not stop another.
- All windows of an app share one Vulkan device and its pipelines. A second
  window opens faster than the first.

Slow work on the UI thread still stops the window. Put it in a Foundation task
and bring back the result.

## Only what changed

A window where nothing moves draws nothing. That is why an idle app uses no
processor time.

<div data-demo="sit-dirty"></div>

`QueueDraw()` paints a widget again in the same place. `QueueResize()` says its
size may have changed, so the widget and what holds it are measured again. The
widgets of sit call them for you; a widget you draw yourself has to.

## Glass

<div data-demo="material"></div>

Glass is drawn every frame from what is really behind it. For the dock, the top
bar and menus the compositor does it. For switches and other controls inside a
window sit does it, while they move; at rest they go back to a solid color.

![Light passing through a glass pill, and how far each pixel is pulled](/blog/liquid-glass-lens.svg)

On a machine without a graphics card, glass becomes a translucent fill with the
same shape, so the layout stays the same. Text, lists and documents always stay
on solid backgrounds. The whole story is in
[How Liquid Glass works](/news/how-liquid-glass-works/).

## The C library

The earlier toolkit, `libsit-1`, is still in the
[same repository](https://github.com/singularityos-lab/sit) for apps written in C
or Vala. New apps use the Foundation packages. To move an app, follow the
[porting guide](/developer/develop/porting-guide/).

The full list of types and functions is in the
[sit reference](/developer/reference/sit/).
