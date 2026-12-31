---
title: Virtualization and Android apps
description: Sinty Desktop Virtualization, the microVM monitor of Sinty OS, and how Android apps run in it and show up as desktop windows. In development.
sidebar:
  order: 23
---

:::caution[In development]
Both parts on this page are in development, on x86_64 hosts. The OS build
includes them as the `sinty-virtualization` and `sinty-windows` packages. Their
interfaces can change.
:::

## Sinty Desktop Virtualization

[Sinty Desktop Virtualization](https://github.com/singularityos-lab/sinty-virtualization)
is the virtual machine monitor of Sinty OS. It runs a guest on KVM, on x86_64 and
arm64, with one small set of devices on both: a serial console, an NVMe
controller for disks, a framebuffer shown in a Wayland window, Sinty devices for
touch and keyboard input and for audio, and a virtio network card. It needs
`/dev/kvm`.

```sh
sinty-virtualization --kernel bzImage --initrd initrd.img \
    --append "console=ttyS0" --memory 2048
```

- `--disk FILE` is a read-only disk, `--data FILE` a writable one, created
  sparse; zeros written by the guest punch holes in the host file.
- `--control DIR` lets other programs drive the guest: screen dumps, pointer and
  key input, power off.
- `--heads SOCKET` hands each app of the guest to a program that opens a window
  for it, instead of one window for the whole screen.

It is written in Foundation. The `virtualization/` directory of the repository
is the monitor as a library: `Run` takes a `Config` with the kernel, the
initial ramdisk, memory, processors, screen, disks and devices, and runs the
machine until the guest powers off. That library is the only programming
interface today; there is no separate SDK.

## Android apps in windows

[Sinty Desktop Android](https://github.com/singularityos-lab/sinty-android) runs a
LineageOS guest in a microVM and turns every Android app into a window of its
own on the desktop.

- `sinty-windows` opens a Sinty Desktop window for each app, from the app's own
  buffers when the host has `/dev/udmabuf`, and sends back pointer, wheel and
  key input. Resizing the window resizes the app's display in the guest.
- Installed Android apps get a desktop entry and an icon, so they start from the
  launcher like any other app.
- An APK file opens with `sinty-windows --install`, which shows the package name
  and icon and asks the person to confirm.
- The guest hears the microphone only after the person allows it. The answer
  is kept in the permission store and shown on the Privacy page of Settings.
- Five minutes after the last Android window closes, the guest shuts down the
  way a phone does. Opening an app starts it again.

On the libsinty side, `GuestLink` in the `sinty.remote` package, in
[`remote/src/link.fn`](https://github.com/singularityos-lab/libsinty/blob/main/remote/src/link.fn),
reads the heads, the list of guest apps and the install results from the
monitor.

## Describing a machine

`sinty-windows` starts the machine described as `android`. A machine is
described by a `.machine` file under `share/singularity/machines/`. An SXI app
that carries such a file gets it registered on install, next to its other
desktop files, so a package can bring the guest it needs.

## Developing Android apps

To build Android apps on Sinty OS, the developer shell installs the Android SDK
tools and JDK 17 on demand:

```bash
pkg env add android
```

See [dsh, the developer profile](/docs/dsh/#development-environments).

## Other systems

To run a whole operating system in a window, with an installer and snapshots,
use the [Machines](/docs/apps/machines/) app.
