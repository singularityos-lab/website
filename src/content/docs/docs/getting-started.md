---
title: Getting Started
description: The ways to run Sinty Desktop, from a whole computer to a single window.
---

Sinty Desktop is a desktop for Linux: a panel, a dock, settings and its own apps, in place of GNOME or KDE. You can run it on its own computer, next to the desktop you use now, or in a window to have a look. The
[Get started](/get-started) page shows every way to run it, with the commands
ready to copy.

## Choose how to run it

| | What you get | What you need |
| --- | --- | --- |
| [Sinty OS](/docs/os/install/) | The whole system: signed, encrypted, with Sinty Desktop inside | A computer that meets the [requirements](/docs/os/requirements/) and a disk to erase |
| [Try Sinty OS](#try-sinty-os) | The same system in a window, erased when you close it | Linux on x86-64, with virtualization |
| [Sinty Desktop](/docs/install/) | The desktop and its apps next to what you already use | Arch, Fedora, NixOS, Nobara, openSUSE Tumbleweed, Solus, Ubuntu, Vanilla OS or Void |
| [Sinty Desktop with cpak](/docs/install-cpak/) | The same desktop in a package apart from the system | Any distribution where cpak runs |
| [From source](/docs/build-from-source/) | The desktop built by you, all of it or a few components | Git, Make and podman or docker |

## Sinty OS

[Download the image](/download/),
then follow [Install Sinty OS](/docs/os/install/) to write it to a USB stick and
start from it. [First boot](/docs/os/first-boot/) covers the PIN and the recovery
code.

## Try Sinty OS

Download the file from its
[releases](https://github.com/singularityos-lab/try-sinty-os/releases/latest),
make it executable and run it:

```sh
chmod +x try-sinty-os
./try-sinty-os
```

It downloads the system, checks its signature and starts it in a window. It needs
a Wayland session, virtualization turned on in the firmware, 4 GB of memory and
2 GB of free space.

## Sinty Desktop

On Arch, Fedora, Nobara, openSUSE, Solus, Ubuntu and Void:

```sh
curl -fsSL https://singularityos-lab.github.io/packaging/install.sh | sudo sh
```

Void has no `curl` at first: install it with `sudo xbps-install -Sy curl`. On
Vanilla OS the desktop arrives as a system image:

```sh
pkexec abroot rebase ghcr.io/singularityos-lab/vanilla-singularity:main
```

On NixOS, use the flake the community maintains: see
[Install on NixOS](/docs/install-nixos/).

Restart and choose Sinty Desktop in the login screen. [Install](/docs/install/) has
the repositories to add by hand and the smaller packages.

## Sinty Desktop with cpak

[cpak](https://cpak.it) keeps the desktop in a package of its own, on any
distribution:

```sh
cpak install github.com/singularityos-lab/singularity-desktop
cpak system setup
cpak session enable github.com/singularityos-lab/singularity-desktop dev.sinty.singularity
```

Log out and choose Sinty Desktop. [Install with cpak](/docs/install-cpak/) has the
details.

## From source

```sh
git clone https://github.com/singularityos-lab/singularity-desktop.git
cd singularity-desktop
make
sudo make install
```

[Build from source](/docs/build-from-source/) explains how to build only a part.

## After the first login

- [First boot](/docs/first-boot/) walks through the login screen and your first
  session.
- [Desktop tour](/docs/desktop-tour/) introduces the panel, the dock and the
  overview.
- [Keyboard shortcuts](/docs/keyboard-shortcuts/) lists what the keyboard can do.
- [Troubleshooting](/docs/troubleshooting/) helps when something goes wrong.

## Make something for it

- [Under the Hood](/docs/under-the-hood/) explains how the pieces fit together.
- [Build an App](/docs/build-an-app/) starts a new application.
- [Contributing](/docs/contributing/) is how to help.
