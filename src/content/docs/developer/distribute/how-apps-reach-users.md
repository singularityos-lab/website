---
title: How apps reach users
description: The two ways an app reaches people on Sinty OS, signed SXI collections and Flathub, how the system installs and updates them, and what a developer outside the project can publish today.
sidebar:
  order: 1
---

On Sinty OS the Store shows two catalogs side by side:

| Catalog | Format | Who publishes | How it is installed |
| --- | --- | --- | --- |
| **SXI collections** | SXI, signed and read-only | a publisher whose root key the system trusts | `sxid`, the system service for SXI apps (`dev.sinty.SXI1` on D-Bus) |
| **Flathub** | Flatpak | anyone, through Flathub | [cpak](https://cpak.it), which keeps each app in its own package |

Outside Sinty OS the Store shows Flathub only, through Flatpak.

## What you can publish today

:::caution[SXI is open to the project's own apps only, for now]
A system installs SXI apps only from publishers whose root key is part of its
trust store, and the only root shipped in the system image today is the
project's. The developer account implementation can countersign publisher keys,
but public enrolment and the publication date are not open yet. See
[Signing](/developer/distribute/signing/).
:::

Today you can:

- **publish on Flathub.** Your app appears in the Store on Sinty OS and on every
  other distribution. Follow
  [Flathub's submission guide](https://docs.flathub.org/docs/for-app-authors/submission).
- **run your own SXI collection.** Build, sign and host it as described in
  [SXI apps](/docs/os/sxi-apps/#publishing-a-collection). It installs on
  machines whose administrator added your source and your root key, such as
  your own devices or an organisation's.

## How the system installs and updates SXI

- The system refreshes every collection every six hours and when the network
  comes up after boot, then installs any newer build of the apps already
  installed. People do not have to update by hand.
- Each install checks the collection's signature, the publisher's delegation
  and the app's manifest before anything runs. The image is mounted read-only
  and verified as it is read.
- The previous build stays on disk. `sxi rollback` and the Store bring it back.
- The system remembers the highest build it has accepted of each app and
  refuses anything older, so an old, vulnerable build cannot be pushed back.
- A release can require a minimum system build. A system that is too old keeps
  the build it has; the app list from `dev.sinty.SXI1` carries `needs_os` with
  the build required, and installing it fails with an error saying a newer
  system is needed. See
  [Updates and versions](/developer/distribute/updates-and-versions/).

## What the Store shows

For an SXI app the Store shows its name, summary, description, icon and version
from the collection index, and the collection it comes from. See
[Product page](/developer/distribute/product-page/).

## Organisations

An organisation can run its own collection for its devices: its administrator
adds the source and the organisation's root key on each machine, as for any
private collection.
