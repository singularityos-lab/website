---
title: Porting guide
description: How to bring Sinty OS to a new phone, board or computer, the decisions to make, the files to add in sinty-devices and the os repository, and what to check on the device. Written to be followed step by step, by a person or a coding agent.
sidebar:
  order: 60
---

A port has one goal: the same system on a new device, with the signed read-only
root, updates with rollback, encrypted data and recovery. What changes from one
device to another is how the device boots, which kernel it needs and where its
firmware lives. This guide walks through those three questions in order.

Read [Supported devices](/docs/os/devices/) first: it explains the three
security levels a port can reach.

## 1. How does the device boot?

| The device | Install method | Level it can reach |
| --- | --- | --- |
| boots through UEFI, with a TPM 2.0 | `installer-stick`, the normal installer | 1 |
| boots through UEFI without a TPM, or gets UEFI from a firmware bundle | `installer-stick` | 2 |
| keeps the Android bootloader and boot partitions | `fastboot`, with [Sinty Flash](/docs/os/sinty-flash/) | 3 |

A board without UEFI firmware gets it from the **boards** download of each
build, as the Raspberry Pi and Rockchip boards do. See
[Sinty OS on ARM](/docs/os/arm/).

## 2. Which kernel?

The ARM image carries a signed mainline kernel and, for boards that need their
vendor kernel, a family kernel next to it; the loader picks one at boot. Prefer
mainline. Kernel options for ARM devices live in the
[os repository](https://github.com/singularityos-lab/os):

| File | What goes there |
| --- | --- |
| `buildroot-config/kernel-aarch64.fragment` | options for every ARM device |
| `board/linux/arm64-devices.fragment` | options for specific ARM devices: early display, USB gadget, GPU |
| `board/linux/patches-arm64/` | kernel patches for ARM |

The minimum a device needs to be useful while you port it: the framebuffer the
bootloader leaves running (`SIMPLEDRM`), and the USB gadget functions
(`USB_CONFIGFS_NCM`), so the debug bridge works over the cable.

## 3. Write the device profile

Every device that is not installed by the normal installer has a JSON profile
in [sinty-devices](https://github.com/singularityos-lab/sinty-devices),
`devices/<vendor>/<model>.json`:

```json
{
  "schema": 1,
  "id": "arduino/uno-q",
  "vendor": "Arduino",
  "model": "UNO Q",
  "arch": "aarch64",
  "min_flash_version": "0.1.0",
  "match": {
    "compatible": ["arduino,imola"],
    "usb": [{ "mode": "edl", "vid": "05c6", "pid": "9008" }]
  },
  "install": {
    "method": "installer-stick",
    "esp": "efi",
    "replace": ["rootfs", "userdata"]
  },
  "firmware": { "preserve": true, "restore": "https://..." }
}
```

- `match` identifies the device: the device tree `compatible` strings for the
  installer, the USB ids in each mode for Sinty Flash.
- `install.replace` (installer) or `install.partitions` (fastboot) lists the
  only partitions Sinty Desktop may write. Everything else stays as shipped.
- `boot` describes boot images for a bootloader that does not read the kernel
  from a filesystem; `android-v4` builds them with
  [sinty-bootimg](https://github.com/singularityos-lab/sinty-bootimg). See
  `devices/google/pixel-7-pro.json`.
- `firmware.extract` copies the firmware a phone already has, from its Android
  vendor partition, at first boot. Nothing is redistributed.
- `firmware.restore` links the vendor's way back to the original system.

The full format is `schema/profile.schema.json`, and the
[README](https://github.com/singularityos-lab/sinty-devices#profile) describes
every field.

```bash
go run ./cmd/validate -write
go test ./...
go run ./cmd/validate
```

## 4. Keep a way in

Never flash an image you cannot reach once it boots. Before the display or Wi-Fi
work, the debug bridge over USB is your console: with the bridge on,
`sinty-usb-link` gives the device `172.16.42.1` on the cable.

```bash
sdb pair 172.16.42.1
sdb logs
```

Keep the vendor's recovery path, the `firmware.restore` link, at hand.

## 5. Mark what is device specific

Code that exists only because of one device, architecture, firmware or
environment is marked on the line above it, in both repositories:

```
DEVICE-FIX(<scope>): <what breaks without this>
```

The scopes are listed in each repository's `CONTRIBUTING.md`; a new scope is
added in the pull request that first uses it. A change without the marker is
not merged.

## 6. What to check on the device

- The profile validates and the tests pass; CI runs the same checks.
- The device installs from scratch, boots, and the root is verified.
- An update applies and a rollback brings back the previous release.
- Encrypted data unlocks, with the TPM or with the passphrase.
- Recovery starts.
- What does not work yet is written in the pull request: display, touch, Wi-Fi,
  audio, modem, camera, sensors, suspend.

Then add the device to [Supported devices](/docs/os/devices/).

## For a coding agent

Give the agent this page, the sinty-devices README, the profile of the closest
existing device and the kernel log of the new one. Ask it to change only the
files named here, to mark every device-specific line with `DEVICE-FIX`, and to
list what it could not test on the hardware.
