---
title: Foundations
description: The ground rules of a Sinty Desktop interface, layout, colour, typography, materials, motion, writing and accessibility, and the settings of the person your app must follow.
sidebar:
  order: 1
---

A Sinty app does not choose its own look. The person chooses it in
Settings, and libsinty applies it to every app at once. Apps are written in
Foundation against [libsinty](https://github.com/singularityos-lab/libsinty),
the application framework, with [SIT](https://github.com/singularityos-lab/sit)
as the toolkit underneath. Your job is to build with the primitives, leave the
styling to the system, and follow the person's settings.

Apps written in Vala with GTK 4 and libsingularity, the library that came before libsinty, belong to the previous
path, kept for migration. The guidance on this page describes the current
Foundation path with libsinty and SIT.

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/developer/demos.js" defer></script>
<script src="/developer/demos-more.js" defer></script>

## Layout

<div data-demo="view-edge"></div>

- The content is the window. Controls float as bubbles at its top edge instead
  of a title bar, unless the desktop asks for a classic title bar. See
  [Bubble navigation](/docs/bubbles/).
- Choose one posture per view: bubbles over full-bleed content such as photos
  and video, with a flat window (`SetFlat(true)`), or a reserved strip above
  dense content such as lists and code, with `ApplyViewEdge(widget)` keeping
  the content below the bubbles.
- Lay out for the window, not the screen. The same window can be narrow on a
  desktop, side by side on a tablet and full screen on a phone. The window
  reads the form factor of the output it is on with `FormFactor()`. See
  [Adaptive apps](/docs/adaptive-apps/).

## Colour

<div data-demo="accent"></div>

| Setting | Values |
| --- | --- |
| Style | `dual`, the default (a dark shell with light apps), `light`, or `dark` |
| Accent | blue, teal, green, yellow, orange, red, pink, purple, slate, or a custom colour |
| High contrast | on or off |

The accent is `blue` by default, `#3584e4`. Use the accent for the one main
action of a view and for selection, nothing else. Read colours from the theme
instead of writing them in your CSS, so the style, the accent and high
contrast all work. libsinty gives the resolved accent as `CurrentAccentHex()`
and the text colour that reads on it as `CurrentAccentForegroundHex()`;
`OnAccentChanged(widget, handler)` runs a handler whenever the accent changes.

## Typography

<div data-demo="text-size"></div>

The system sans-serif face is Inter. Use the type styles of the toolkit, such
as the `title-1` class, rather than sizes of your own, so **Large Text**, which
scales text to at least 1.4, reaches your app as it reaches the others.
Numbers that change in place, such as timers, read better with tabular figures.

## Materials

Drag the panel. Only what is behind it changes.

<div data-demo="material"></div>

Glass surfaces blur or bend what is behind them. The person sets how much
colour glass gains, how much it bends what is behind it and how bright its rim
highlight is, and picks the background effect: `disabled`, `glass`, `blur` or
`liquid`. Apps get glass through libsinty, with `Glass`, `LensGlass()` and
`FrostedGlass()`; `CurrentGlassTuning()` reads the person's tuning. See
[How sit works](/docs/sit/#glass) and the article
[How Liquid Glass works](/news/how-liquid-glass-works/). Keep text on solid surfaces when it must be
read at length.

## Motion

The same movement at the normal speed, at twice the duration, and with **Reduce
Motion**, where the panel is simply there.

<div data-demo="motion"></div>

- **Reduce Motion** turns movement off across the desktop and Sinty apps.
  Animations made with libsinty follow it; animations you write yourself must
  check `MotionReduced()` or `AnimationsEnabled()`, and `OnMotionChanged()`
  watches the setting.
- **Animated Icons** off stops icon motion.
- Every Sinty Desktop animation duration is multiplied by a scale the person can
  change, so do not hard-code timings that other code waits for.
  `MotionDurationScale()` reads the scale and `MotionScale(milliseconds)`
  applies it.

## Writing

- Title case for buttons, menu items and page titles: **Add Profile**, **Turn
  On Now**.
- Say what happens, in the person's words. "Memory Is Running Low" rather than
  an error code.
- Do not title a group with what the page already says. A page about a device
  does not need a group called "About This Device".
- Error messages say what went wrong and what to do next.

## Accessibility

- Every action is reachable by keyboard, and on a TV by the remote. Custom
  drawing areas need `SetCanFocus(true)` and key handling.
- Give icon-only buttons a tooltip with `SetTooltipText`.
- Do not convey state with colour alone.
- Test with high contrast, large text and reduce motion turned on.

## Where these settings live

The keys are in the `dev.sinty.desktop` GSettings schema: `theme-mode`,
`accent-color`, `custom-accent-color`, `high-contrast`, `large-text`,
`reduce-motion`, `animated-icons`, `motion-duration-scale`,
`background-effect`, `glass-vibrancy`, `liquid-refraction` and
`liquid-highlight`. High contrast is also read from
`org.gnome.desktop.a11y.interface`. See [Theming](/docs/theming/) and
[Contracts](/docs/contracts/#settings).
