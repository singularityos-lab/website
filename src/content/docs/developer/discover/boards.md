---
title: Boards
description: Sinty OS on Raspberry Pi, Arduino UNO Q and Jetson boards, what an app can rely on there, and how to run one app full screen.
sidebar:
  order: 6
---

Sinty OS runs on 64-bit ARM boards from one shared image that boots through
UEFI, and on the Arduino UNO Q through its own installer. Every board gets the
same system as a PC: the verified read-only root, signed updates with rollback,
encrypted data and recovery. Most boards have no TPM, so they run at security
level 2, with a passphrase instead of a hardware seal. See
[Supported devices](/docs/os/devices/).

## Which boards

| Family | Boards | Graphics |
| --- | --- | --- |
| Raspberry Pi | Pi 4, Pi 5 | Mesa with the V3D driver |
| NVIDIA Jetson | Nano, TX1, TX2 | Mesa with the Nouveau driver |
| NVIDIA Jetson Orin | Orin Nano, Orin NX, AGX Orin | the NVIDIA r36 graphics stack |
| Rockchip RK3588 | Radxa Rock 5B, Rock 5B+ | see [Sinty OS on ARM](/docs/os/arm/) |
| Arduino UNO Q | UNO Q | see [Arduino UNO Q](/docs/os/devices/arduino-uno-q/) |

Each model is described by a JSON profile in
[sinty-devices](https://github.com/singularityos-lab/sinty-devices). To add a
board, see the [Porting guide](/developer/develop/porting-guide/).

## Building for ARM

Build your app for `arm64` as well as `amd64`. An SXI spec lists one
executable per architecture:

```json
"entries": [
  { "arch": "amd64", "image": "bin/my-app", "personality": "linux" },
  { "arch": "arm64", "image": "bin/my-app", "personality": "linux" }
]
```

The toolchains and sysroots of each OS build are published as
[Sinty Desktop SDK releases](https://github.com/singularityos-lab/os/releases) for
x86_64 and aarch64. See [Package as SXI](/docs/os/sxi-apps/).

## One app, full screen

An organisation can turn a device into a kiosk. When its policy names an app
under `kiosk.app`, the shell starts only that app instead of the desktop. If
the app is not installed, the desktop starts as usual. Policies come from
device management, see [Work and school devices](/docs/os/organization/).

## Without a screen

A board can run without a screen as a Sinty Core, showing its desktop on a
paired screen, see [Using your devices together](/docs/os/together/#showing-the-desktop-on-a-paired-screen).
For services with no interface at all, write an [atom unit](/docs/atom-init/units/)
and reach the board with the [Sinty Debug Bridge](/docs/sdb/).

## Hardware access

libsinty has no API for GPIO, I2C or SPI. Use the kernel interfaces of
the board, such as `/dev/gpiochip*`, from your own code. SXI apps run with the
rights of the person who starts them, because per-application grants are not
enforced yet, see [sinty-sxi](https://github.com/singularityos-lab/sinty-sxi#not-yet-implemented).
