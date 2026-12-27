---
title: Under the Hood
description: The compositor, the shell, the toolkit and the language behind Sinty Desktop, for the curious.
---

## Foundation

The shell, the services, the toolkit and every application are written in
[Foundation](https://github.com/mirkobrombin/foundation-lang), a compiled language
where values have an owner and there is no garbage collector.

## Wayland and the compositor

Sinty Desktop is a Wayland desktop: a modern input and output stack, scaling for
each surface, smooth compositing, and a cleaner security model than X11. Its
[compositor](/docs/compositor/), `sinty-compositor`, is a fork of labwc, which is
based on wlroots.

## The shell

The shell is the part you see and touch: the panel, dock, overview, sidebar,
notifications, lock screen, and the global menu. It talks to the system over
D-Bus and to the compositor over Wayland protocols, and it keeps the desktop
alive across restarts.

## The toolkit

The shell and the apps draw with [sit](https://github.com/singularityos-lab/sit),
a widget toolkit that renders through Vulkan. On top of it
[libsinty](https://github.com/singularityos-lab/libsinty) adds the windows,
preferences, media, printing and collaboration that every app shares, and the
[contracts](/docs/contracts/) that plugins and widgets use.

## Sessions and login

`singularity-session` starts the compositor, then the shell, and starts again with
software rendering or in Safe Mode if something fails early. It works with systemd
or elogind. The greeter runs on greetd.

## Wayland protocols in use

Besides the standard
protocols, it implements a few of its own, whose XML files live in the
`protocols` directory of the labwc fork:

| Protocol | Used for |
|---|---|
| `wlr-foreign-toplevel-management`, `ext-foreign-toplevel-list` | the dock, the overview and the window switcher |
| `ext-workspace-v1` | workspaces in the panel and overview |
| `ext-image-copy-capture-v1`, `wlr-screencopy` | screenshots and screen sharing |
| `ext-session-lock-v1` | the lock screen |
| `ext-idle-notify-v1` | dimming and locking when idle |
| `wlr-output-management`, `wlr-output-power-management`, `wlr-gamma-control` | displays, display power and night light |
| `ext-data-control-v1` | clipboard history |
| `input-method-v2`, `virtual-keyboard-v1` | the on-screen keyboard and input methods |
| `ext-background-effect-v1`, `singularity-blur-v1` | blur and window materials behind surfaces |
| `singularity-preview-v1` | live window previews in the dock and overview |
| `singularity-tiling-v1`, `singularity-snap-v1` | tiling and the snap layout picker |
| `singularity-stage-v1` | window groups shown one at a time |
| `singularity-gesture-v1` | touchpad gesture progress for the shell |
| `singularity-motion-v1` | motion hints for window animations |
| `singularity-key-hold-v1` | a modifier key pressed and released alone |
| `singularity-process-v1` | the process that owns a window |

The `singularity-*` protocols are unstable and change with the desktop. Apps do
not need them: they are for the shell and system components.

## Want more?

The rest of the documentation covers [building an app](/docs/build-an-app/),
[plugins](/docs/plugins/), [widgets](/docs/widgets/), [theming](/docs/theming/),
and the [contracts](/docs/contracts/).

*Five pieces, so far. Some say there is a sixth.*
