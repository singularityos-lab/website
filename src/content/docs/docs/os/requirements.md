---
title: Requirements
description: The hardware Sinty OS needs to run.
---

Sinty OS is built for modern PCs. Because it verifies and encrypts the system by
design, some of these requirements are not optional: the machine has to be able to
boot a signed image and to hold a key in hardware.

## Firmware and CPU

- **UEFI firmware** with **Secure Boot**. Sinty OS boots a signed image through a
  UEFI loader; legacy BIOS boot is not supported.
- **64-bit x86 (x86_64) CPU**, at least the **x86-64-v2** baseline. In practice
  that means roughly a 2009-or-newer processor (SSE4.2). Older CPUs are not
  supported and will refuse to run parts of the system.

32-bit x86 programs run too, through the kernel's compatibility layer. Wine,
Bottles and many older games need it.

Sinty OS is also built for 64-bit ARM boards and laptops. See
[Sinty OS on ARM](/docs/os/arm/) for the supported hardware.

## Security hardware (TPM)

- A **TPM 2.0** is recommended. This chip, found in most PCs made since 2016,
  holds the key to your data and releases it only on that computer, so a short PIN
  is enough to sign in.
- **Without a TPM** you can still install Sinty OS. The installer asks for a
  passphrase of at least 12 characters, and you type it to sign in.
- The best experience is a **firmware TPM built into the CPU** (AMD Pluton on
  Ryzen 6000 and newer, recent Intel, or Qualcomm), which resists physical
  bus-sniffing attacks. A **discrete TPM 2.0** chip also works.

:::note
How the two compare is explained in
[Hardware security and the TPM](/docs/os/hardware-security/).
:::

## Disk

- A disk Sinty OS can partition with a **GPT layout**: a small EFI System
  Partition, the signed system slots, and an encrypted data area.
- The installer writes the whole layout, so the target disk is erased. Back up
  anything you care about first.

## Storage and memory

Sinty OS is a lean system, but it runs a full Wayland desktop. A machine with a
few GB of RAM and a modern SSD is comfortable. Precise minimums will be published
with the first release.
