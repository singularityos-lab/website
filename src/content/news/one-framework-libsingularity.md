---
title: One framework, many apps
date: 2026-06-03
description: libsingularity is the shared foundation under the shell and every first-party app.
tags: [developer]
---

Singularity apps look related because they are. The shell and all our apps are built on the same library, [libsingularity](/docs/libsingularity/). It sits on top of GTK4, the toolkit many Linux apps use, and holds the pieces of interface we share, the style that follows your accent colour, and the interfaces other programs can rely on.

The pieces are the ones you see everywhere: rows with a title and a subtitle, switches and sliders, grouped lists, tiles, status pages, and windows with the same [bubble navigation](/docs/bubbles/), the small floating buttons at the top. Because every app uses them, once you have learned where things are in one app you find them in the others. The reasons behind the layout are in [our notes on UX](/docs/ux-research/).

[The theme](/docs/theming/) lives there too. Apps do not contain colours of their own: they ask the library for them. When you change the accent or switch to dark mode, every app follows without a line of code.

The last part is what we call [contracts](/docs/contracts/): a handful of D-Bus interfaces and extension points that we keep stable. Plugins, widgets and other programs use them to talk to the desktop without touching its private code.

If you want to build an app for Singularity, start from this library. The documentation covers each piece and each contract.
