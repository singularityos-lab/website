---
title: Design kit
description: What exists today to design a Sinty Desktop screen before writing it, the widget demos of SIT, the design tokens as CSS from libsinty, and what is not published.
sidebar:
  order: 10
---

Neither the [libsinty](https://github.com/singularityos-lab/libsinty) nor the
[SIT](https://github.com/singularityos-lab/sit) repository publishes a design
kit in vector form: no file of components and screens to open in a drawing app.
Until there is one, design with the real thing. Two resources are published and
follow the toolkit exactly, because they are built from it.

## The widget demos

The `demos` directory of SIT holds `sit-demo`, a running application that puts
the toolkit widgets on screen, and `widget-factory`, a collection of widgets
for easy theme testing. Run them, switch between light and dark and between
accents in Settings, change the form factor with the `SINTY_FORM_FACTOR`
environment variable, and take screenshots of the states you need.

## Design tokens as CSS

libsinty generates the design tokens as CSS custom properties, from the same
theme definitions, accents and motion values the toolkit uses. `WebTokensCss()`
in the `sinty` package answers the whole sheet:

- colours are `--sinty-<name>`, from the toolkit colour names with `_` written
  as `-`, such as `--sinty-accent-color`;
- the scheme follows `prefers-color-scheme` unless the root element sets
  `data-sinty-theme` to `light` or `dark`;
- the accent is chosen with `data-sinty-accent`, blue when it is absent;
- a reduced-motion variant applies under `prefers-reduced-motion`;
- the font family is Inter.

The generator is `WebTokensCss()` and `WebTokenProperty(name)` in
[`sinty/src/webtokens.fn`](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/webtokens.fn).
The `sinty.style` package supplies the style sheets through the Foundation
registry.

## Icons

See [App icons](/developer/design/app-icons/) and
[Icon template](/developer/design/icon-template/).
