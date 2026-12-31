---
title: Install
description: The ways to run Sinty Desktop today.
---

To put Sinty Desktop on the Linux you already use, install its package. To see every
way to run it side by side, open [Get started](/get-started).

:::danger[Release candidate: install at your own risk]
Sinty Desktop has had little testing outside Sinty OS. It can be slower than it should, and
some parts of your system may not work with it yet. Expect regressions, use a spare machine or a virtual machine for the first test,
and back up anything you care about before adding a login session.
:::

## Install the package

```sh
curl -fsSL https://singularityos-lab.github.io/packaging/install.sh | sudo sh
```

The script says that this is a release candidate and asks before it changes
anything. Then it adds the repository for your distribution and installs the `singularity-desktop` package (Singularity is the old name of Sinty Desktop, and the packages still use it): the shell, the session and every application. Log
out, or restart, and pick Sinty Desktop in the login screen. A system without a
login screen gets the one of Sinty Desktop. New versions arrive with the updates of
the system.

| Distribution | Tested on a clean system |
| --- | --- |
| Arch Linux | yes |
| Fedora 45 | yes |
| Ubuntu 26.10 | yes |
| openSUSE Tumbleweed | yes |
| Solus 4.9 | yes |
| Nobara 44 | yes |
| Void Linux (glibc) | yes |
| Vanilla OS 3 | yes, as an [image](#vanilla-os) |
| Debian 13, Ubuntu 25.10 and 26.04 | not yet |

The packages are for x86-64. `singularity-core` installs the desktop without
applications, and every application has a package of its own, such as
`singularity-write`.

The recipes live in the
[packaging](https://github.com/singularityos-lab/packaging) repository.

### Vanilla OS

On Vanilla OS the system is an image, so the desktop comes as one:

```sh
pkexec abroot rebase ghcr.io/singularityos-lab/vanilla-singularity:main
```

On a new computer, choose **Install Custom Image** in the installer of Vanilla OS and
type `ghcr.io/singularityos-lab/vanilla-singularity:main`.

### NixOS

The community maintains a flake with a NixOS module. See
[Install on NixOS](/docs/install-nixos/).

## Install with cpak

[cpak](https://cpak.it) brings the whole desktop as one package that stays apart
from the system, on any distribution. It is the way to go when there is no package
for yours, or when you do not want to touch the system:

```sh
cpak install github.com/singularityos-lab/singularity-desktop
cpak system setup
cpak session enable github.com/singularityos-lab/singularity-desktop dev.sinty.singularity
```

[Install with cpak](/docs/install-cpak/) covers the host check, updates and
removal.

## Sinty OS

[Sinty OS](/docs/os/about/) is the whole system, with Sinty Desktop inside.
Check the [requirements](/docs/os/requirements/), then follow
[Install Sinty OS](/docs/os/install/).

[Try Sinty OS](/docs/getting-started/#try-sinty-os) opens the same system in a
window and erases it when you close it.

## Build from source

The build runs in a container, so the system needs only Git, Make and either
podman or docker:

```sh
git clone https://github.com/singularityos-lab/singularity-desktop.git
cd singularity-desktop
make
sudo make install
```

Log out and choose Sinty Desktop in the login screen. The full build compiles more
than sixty programs and takes several hours; `make APPS=system` builds the desktop
without applications. See [Build from source](/docs/build-from-source/).
