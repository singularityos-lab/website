---
title: Device images
description: How to see your app on every form factor from your desktop, with the SINTY_FORM_FACTOR variable, the form factor settings and the kinds libsinty defines.
sidebar:
  order: 14
---

You do not need a phone, a TV or a watch to see how your app looks on one: your desktop can pretend to be that device. System images for real devices are listed at the end. One app runs on every form factor, which is the kind of device it is shown on. libsinty reads the form factor of the screen
and the windows of the app change with it. The kinds are `desktop`, `tablet`,
`phone`, `tv`, `watch`, `car` and `home`, the `FormFactorKind` of
[formfactor.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/formfactor.fn).

## Force a form factor on your desktop

libsinty reads the environment variable `SINTY_FORM_FACTOR` first, and when it
names a kind that kind is forced and the system setting is ignored:

```bash
SINTY_FORM_FACTOR=phone ./build/first-app
```

The values are the kind ids: `desktop`, `tablet`, `phone`, `tv`, `watch`, `car`
and `home`. `SINTY_OUTPUT_FORM_FACTORS` forces the kind of each output instead,
as `connector=id` pairs separated by commas.

## The system setting

When the variable is absent, libsinty follows the desktop settings: the key
`form-factor` holds the chosen kind, `output-form-factors` the kind per output
and `shell-monitor` the monitor that holds the shell. The preference `auto`
picks the kind from the hardware: a foldable in its glance posture reads as a
`watch`, in its tablet posture as a `tablet`, and otherwise the kind is
classified from the connector and the screen size in millimetres: `watch`
under 2.2 inches, `phone` under 7.5, `desktop` on an internal connector such as
eDP, LVDS or DSI, `tablet` under 13.5, and `tv` at 32 inches and up on HDMI.

See [Platforms](/developer/design/platforms/) for what changes on each screen.

## Declare what your app supports

`Application.SetFormFactors` of the
[sinty package](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/application.fn)
declares the form factors the app is made for, as ids such as `desktop`,
`tablet`, `phone` and `tv`. On a TV an app without `tv` runs in compatibility
mode. Undeclared, the `X-Sinty-FormFactors` key of the desktop entry is used.

## Images and virtual machines

Downloadable images of each form factor and the microVM monitor of Sinty OS are
covered by [Virtualization](/developer/discover/virtualization/) and the OS
pages.
