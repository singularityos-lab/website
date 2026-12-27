---
title: The compositor
description: How Sinty Desktop drives its Wayland compositor, and the protocols it speaks.
---

The compositor is the program that puts the windows on the screen. The one of Sinty Desktop is `sinty-compositor`, a fork of
**labwc**, a lightweight stacking compositor based on wlroots, to which we added what the desktop needs: blur and glass behind windows, animations, tiling and window previews. The
source lives in the `singularity` branch of the
[labwc fork](https://github.com/singularityos-lab/labwc).

The shell needs those additions, so it runs on this compositor and not on others.

## Configuration

The shell writes the compositor's configuration rather than asking you to edit it by
hand. The files keep the names and the place they have in labwc, `~/.config/labwc`:

- `rc.xml` holds keybindings, workspaces, and window rules. Keyboard shortcuts
  set in the desktop are translated into the compositor's key syntax and written here.
- `themerc` holds the window decoration colors. The shell tints these with your
  accent so the borders match the rest of the desktop.
- `environment.xml` holds the keyboard layout.

After writing a change, the shell tells the compositor to reload with a reconfigure, so
updates take effect without restarting your session.

## Talking to the compositor

The shell talks to the compositor over Wayland protocols: foreign-toplevel management for
the window list and activation, output management for displays, workspaces,
gamma control for night light, screencopy for screenshots, and session lock for
the lock screen.

A few protocols are specific to Sinty Desktop, carried by the branch patches:
previews for the app switcher, tiling hints, and the blur used for frosted
surfaces.

## Shortcuts across the boundary

Because some bindings are handled by the shell and some by the compositor, custom
[keyboard shortcuts](/docs/keyboard-shortcuts/) are pushed into `rc.xml` as well.
A binding you set behaves the same regardless of which side acts on it.
