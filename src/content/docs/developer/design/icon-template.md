---
title: Icon template
description: The files of a Sinty app icon and where each one goes, the colour SVG in the hicolor theme, the Iride sibling for motion, the symbolic suffix and the per-accent variants.
sidebar:
  order: 11
---

There is no separate template download in the
[libsinty](https://github.com/singularityos-lab/libsinty) or
[SIT](https://github.com/singularityos-lab/sit) repositories. An app icon is a
small set of files, and this layout gives you a working one.

The format and its motion are shown, with real icons, in the
[Iride article](/news/iride/).

## The files

```text
share/icons/hicolor/scalable/apps/org.example.notes.svg
share/icons/hicolor/scalable/apps/org.example.notes.iride
share/icons/hicolor/scalable/actions/notes-add-symbolic.svg
```

- The colour icon is an SVG named after the app ID, installed in the hicolor
  theme, the fallback theme SIT searches whatever the current theme is. That is
  enough for the icon to be found by name everywhere.
- The `.iride` file is optional and carries the motion of the colour icon. It
  sits next to the SVG of the same name, and the toolkit looks for it there
  when an image shows the icon. Symbolic icons never carry one. See
  [App icons](/developer/design/app-icons/) for how motion plays.
- A symbolic icon carries the `-symbolic` suffix and goes under
  `scalable/actions/` or in the app's resources, which SIT counts as part of
  the hicolor theme.

An SXI app ships these files in its bundle; the install links the SVG icon into
the hicolor theme under `/run/sxi/share/icons`. See
[SXI apps](/docs/os/sxi-apps/#building-an-app-for-sxi).

## Per-accent variants

The system icon theme is named `Singularity`. When a variant named
`Singularity-<accent>` is installed, with its own `index.theme`, libsinty
resolves the theme to that variant for the person's accent. Apps do nothing for
this.

## The source of the Iride file

```text
data/icons/org.example.notes/iride.json
data/icons/org.example.notes/layers/case.svg
data/icons/org.example.notes/layers/hammer.svg
```

`iride.json` lists the layers from back to front, with their shadows, rims and
motion. `iride build` turns the folder into one `.iride` file. The compiler and a
source icon to try it on are in
[singularityos-lab/iride](https://github.com/singularityos-lab/iride), and
[App icons](/developer/design/app-icons/#take-one-apart) takes real ones apart.
