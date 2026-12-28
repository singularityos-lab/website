---
title: Troubleshooting
description: Common questions and how to get unstuck.
---

When something goes wrong, here are the first things to check.

## The session does not start

Make sure Sinty Desktop is installed where your display manager looks for
sessions, and that you picked the Sinty Desktop session in the
[greeter](/docs/first-boot/). The greeter only lists sessions it can find in the
standard system locations, so a session installed somewhere unusual will not
appear.

## The compositor exits with "unable to create backend"

The compositor fails this way when it cannot get a seat or open the graphics
card. Logging in through a login screen normally takes care of both. If you start
the session another way, from a TTY or over SSH, check that:

- a seat provider is running: systemd-logind, or elogind on a system without
  systemd such as Void;
- `polkit` is installed;
- your user can open the devices in `/dev/dri`. On a system without logind or
  elogind that means being in the `video`, `render` and `input` groups.

## Sinty Desktop is not listed on the login screen

Display managers (SDDM, GDM, and the rest) only show sessions whose `.desktop`
file sits in a `wayland-sessions` directory they scan, which in practice means
`/usr/share/wayland-sessions`. If you installed under a prefix like `/usr/local`
or `/opt/local`, the entry lands in that prefix's `share/wayland-sessions` and
the login screen does not list it.

The packages put the session there. If you built Sinty Desktop with another prefix,
copy the entry, leaving `Exec` pointing at the installed launcher:

```sh
sudo cp /opt/local/share/wayland-sessions/singularity.desktop \
  /usr/share/wayland-sessions/singularity.desktop
```

## The shell, dock, and panels open as separate windows

If the desktop components appear as ordinary floating windows instead of being
anchored to the screen edges, Sinty Desktop was started outside its compositor.
The shell, dock, and panels are Wayland layer-shell surfaces, placed by the
compositor; inside another one they can fall back to regular windows. Start the
desktop from the [login screen](/docs/first-boot/), or from a TTY run
`singularity-labwc-session`, which brings up the compositor and the shell
together.

## The desktop has no icons

The icons come from the Sinty Desktop icon theme, in the `singularity-themes`
package. Install it if it is missing, then log out and back in. If you chose
another icon theme, check it in [Appearance](/docs/appearance/).

## X11 apps (Discord, Steam, ...) do not launch

X11 applications run through Xwayland. If they fail with `Missing X server or
$DISPLAY`, install the Xwayland package of your distribution (`xwayland` on
Debian and Ubuntu, `xorg-xwayland` on Arch) and log in again. If you built the
compositor yourself, Xwayland has to be there during the build too: without it
wlroots leaves X11 support out.

## Screenshots do not work

The built-in tool talks to the compositor of Sinty Desktop, so it works only inside
the Sinty Desktop session. Other tools, such as Flameshot, go through
`xdg-desktop-portal`: check that it is running and that
`xdg-desktop-portal-singularity` is installed.

## The shell crashed or looks wrong

The session keeps the shell alive and restarts it if it stops, so a glitch
usually clears on its own. You can also restart the shell yourself from
[Spotlight](/docs/spotlight/): open it and run `r`.

## My accent color did not apply

The accent is applied across the desktop and the window borders together. If a
single app did not follow, it may not be reading the shared settings; the
first-party apps all do. Setting the accent again from
[Appearance](/docs/appearance/) reapplies it everywhere.

## A GTK app did not recolor when I changed the accent

First-party apps and the window decorations update instantly, and libadwaita
apps follow live through the portal. Plain GTK3 and GTK4 apps such as Firefox or
Brave only read their theme colors when they start, so a window that is already
open keeps the old accent until you close and reopen it. This is how GTK loads
its per-user style, not something specific to Sinty Desktop, so there is nothing
to fix beyond reopening the app. See
[Theming third-party apps](/docs/app-theming/) for how each toolkit is themed.

## The global menu is empty for Firefox and some other apps

Most apps publish their menu to the panel through the `appmenu-gtk-module`, so
install it if third-party GTK apps show no menu (Debian/Ubuntu
`appmenu-gtk3-module`, plus `appmenu-gtk2-module` for GTK 2; Arch
`appmenu-gtk-module` from the AUR; on Fedora it is only in COPR). First-party
Sinty apps never need it.

Firefox and a few other apps are a harder case: they do not expose their menu in
a way the panel can read. The only menu they publish is over X11, so it shows
only under XWayland (`MOZ_ENABLE_WAYLAND=0`), not on native Wayland. The fallback
that scrapes menus through the accessibility (AT-SPI) tree cannot help here
either, because those entries only exist once the menus are actually opened on
screen, which would mean popping every Firefox menu open just to mirror it.

When no real menu can be detected, Sinty Desktop falls back to a File menu built
from the actions the app declares in its desktop entry, shown alongside the
standard File and Window menus. It is the best that is possible until these apps
expose their menus to Wayland.

## A shortcut does not work

Some shortcuts are handled by the shell and some by the compositor. If a custom
shortcut does not fire, check it in the keyboard settings; custom shortcuts are
pushed to the compositor as well, and a conflicting binding can shadow them.

## Notifications are not showing

Check whether Do Not Disturb is on. It suppresses the popups while still keeping
everything in the [notification center](/docs/notifications/).

## The desktop starts, but everything feels slow

If the session stops within 30 seconds of starting, it starts again with software
rendering, so that you get a desktop you can use. If that fails too, it starts in
Safe Mode, with the optional parts turned off.

A session that crashed early on the graphics card therefore looks like a slow
desktop. Look for the retry in the log before concluding that your card is not
supported:

```sh
grep "retrying with software rendering" \
  "${XDG_STATE_HOME:-$HOME/.local/state}/singularity/labwc.log"
```

If the line is there, the real problem is recorded just above it.

## Report a bug

Bugs and requests are collected on GitHub, in two places:

- [Sinty OS](https://github.com/singularityos-lab/os/issues/new/choose),
  if you installed the complete system from its own image.
- [Sinty Desktop](https://github.com/singularityos-lab/singularity-desktop/issues/new/choose),
  if you added the desktop to another distribution, such as Arch or Ubuntu.

Each page asks for the version, the computer and the steps, because without them
a bug can rarely be found. For a question, ask on
[Discord](https://discord.gg/Bj638UXffN).
