---
title: Fonts and symbols
description: The system typeface and how apps use it, and the symbolic icon set, the -symbolic suffix, how SIT recolours symbols and how an icon is found by name.
sidebar:
  order: 12
---

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/developer/demos.js" defer></script>
<script src="/developer/demos-more.js" defer></script>

## Typefaces

The system sans-serif face is Inter, and the toolkit styles text with it. Ask
for the generic families, `sans-serif` or `monospace`, rather than a named
font, so your app also looks right on systems that run the desktop with
different fonts.

## Symbolic icons

<div data-demo="symbolic"></div>

Symbolic icons are the one-colour glyphs on buttons, rows and menus. SIT
recolours them to follow the text colour and the dark style, so draw them in
one colour with no shading. The
[symbolic icon format](https://github.com/singularityos-lab/sit/blob/main/docs/symbolic-icons.md)
is a small subset of SVG: the fill comes from the class of each element, not
from the drawing.

The system icon theme is named `Singularity`. Use the names the system itself
uses, such as `edit-copy-symbolic`, `window-close-symbolic` or
`go-previous-symbolic`, whenever one fits; your app then follows the theme the
person picks.

Icon names resolve through the SIT icon theme of the display. The fallback
theme is hicolor, so an icon installed there is found whatever the current
theme is.

To add a symbol of your own, name it with the `-symbolic` suffix and install it
under `share/icons/hicolor/scalable/actions/` or in your app's resources.

## Per-accent variants

When a variant of the theme named `Singularity-<accent>` is installed, with its
own `index.theme`, libsinty resolves the theme to that variant for the person's
accent. Apps do nothing for this.
