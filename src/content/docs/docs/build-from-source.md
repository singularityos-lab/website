---
title: Build from source
description: Build the full desktop, or a few components, with one command.
---

Building is for people who want to change Sinty Desktop. To use it, install the
[packages](/docs/install/).

:::danger[Pre-release: install at your own risk]
Sinty Desktop is in active development. Installing a build changes your system and
can leave it unable to start a session. Try it on a spare machine or a virtual
machine, and back up anything you care about first.
:::

## The full build

The build needs Git, Make and either podman or docker:

```sh
git clone https://github.com/singularityos-lab/singularity-desktop.git
cd singularity-desktop
make
sudo make install
```

`make` fetches the submodules, prepares a container with the
compiler of [Foundation](https://github.com/mirkobrombin/foundation-lang), the language Sinty Desktop is written in, and every
build dependency, and leaves the result in `build/root`. `make install` copies it
to the system; set `DESTDIR` to copy it elsewhere. Log out and choose Sinty Desktop
in the login screen.

`sudo make install-greeter` replaces the login screen with the one of Sinty Desktop,
which needs greetd.

## Build less

The full build compiles more than sixty programs and takes several hours. `APPS`
selects how many applications to build:

| Command | Builds |
| --- | --- |
| `make APPS=system` | The desktop without applications |
| `make APPS=essential` | Adds Files, Edit, Leafs, Store, System Monitor, Disks and Help |
| `make APPS=core` | Adds the standard applications, such as Calculator, Photos and Calendar |
| `make` | Everything |

`COMPONENTS` builds only the components it names, listed in
[components.json](https://github.com/singularityos-lab/packaging/blob/main/build/components.json):

```sh
make COMPONENTS="singularity-toolkit iride singularity-calculator"
```

Applications need `singularity-toolkit` and `iride` built once in the same `build`
directory.

## Build without a container

`make native` runs the same build with the tools of the system. It needs the
Foundation SDK 1.7 or later, clang, lld, Meson, Ninja, Zig 0.16 and the development
packages listed in the
[Containerfile](https://github.com/singularityos-lab/packaging/blob/main/build/Containerfile).

## Update an existing build

```sh
git pull
make
sudo make install
```

Log out and back in to use the new version.

## Runtime notes

:::note[Qt apps following dark/light and accent]
For Qt apps (Dolphin, Konsole, KWrite, and the like) to follow the Sinty Desktop
dark/light and accent settings, the Qt 6 `xdgdesktopportal` platform theme
plugin must be present at runtime. It ships with Qt 6 qtbase: Debian/Ubuntu
`qt6-base`, Arch `qt6-base`, Fedora `qt6-qtbase-gui`. The session exports
`QT_QPA_PLATFORMTHEME=xdgdesktopportal` so Qt reads the colour scheme and accent
from the Sinty Desktop settings portal.
:::

:::note[Global menu for third-party GTK apps]
The panel shows the focused window's menu bar. First-party Sinty apps
export it natively, but third-party GTK apps need the `appmenu-gtk-module` GTK
module present at runtime, otherwise they never publish a menu and the panel
falls back to a minimal entry. Package names: Debian/Ubuntu/Vanilla OS
`appmenu-gtk3-module` (add `appmenu-gtk2-module` for GTK 2 apps), Arch
`appmenu-gtk-module` (AUR). Fedora does not ship it in the official repositories;
it is available from COPR. Firefox is a special case: it exports its menu over
X11 only, so the global menu appears only when Firefox runs under XWayland
(`MOZ_ENABLE_WAYLAND=0`), not on native Wayland.
:::

See [Build an App](/docs/build-an-app/) for the app workflow, and
[Repositories](/docs/repositories/) for how the pieces fit together.
