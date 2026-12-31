---
title: Release notes
description: Where the changes of each Sinty OS build, Foundation SDK release, Sinty Desktop SDK and Store project are recorded, and the current builds on each update channel.
sidebar:
  order: 20
---

## Sinty OS

Every signed OS build is published as a release of
[sinty-updates](https://github.com/singularityos-lab/sinty-updates/releases),
named after its build and its version number, such as **Sinty OS 27A240 (v408)**: the first is what About shows, the second is what the update server counts.
Each one names the commit of the [os repository](https://github.com/singularityos-lab/os)
it was built from. What changed, for the people who use it, is on
[OS builds](/builds/).

On 29 December 2026 the x86_64 manifests served:

| Channel | Build | Feed version |
| --- | --- | --- |
| Canary | 27A240 | v408 |
| Stable | 27A240 | v408 |

Canary receives every build as soon as it is signed; Stable receives the builds
promoted from it. See [Updates](/docs/os/updates/#update-channel).

The changelogs are JSON files, one per release, served at
`https://updates.sinty.dev/changelogs/v408.json`. Changes for developers are
collected in [What's new](/developer/discover/whats-new/).

## Sinty Desktop

The desktop and its apps have their own version, such as 2026.12.51: year,
month and a number that grows with every release. The changes of each one are
on [Desktop releases](/desktop/releases/), and as JSON in the `releases` folder
of [singularity-desktop](https://github.com/singularityos-lab/singularity-desktop/tree/master/releases).

Earlier milestones, with installer images:
[1.0 alpha-2](https://github.com/singularityos-lab/os/releases/tag/v1.0-alpha-2)
(30 June 2026) and
[1.0 alpha](https://github.com/singularityos-lab/os/releases/tag/v1.0-alpha)
(27 June 2026).

## Foundation SDK

Each release has written notes, from 1.0.0 to 1.7.5. See
[SDK releases](/developer/develop/sdk-releases/) and the
[releases page](https://github.com/mirkobrombin/foundation-lang/releases).

## Sinty Desktop SDK

The sysroots and toolchains of an OS build, published as `sdk-<build>` on the
[os releases](https://github.com/singularityos-lab/os/releases). See
[SDK releases](/developer/develop/sdk-releases/#sinty-desktop-sdk).

## Store and apps

Each project publishes changes through its own repository, releases and commit
log on [GitHub](https://github.com/singularityos-lab). Use the project links in
this portal to find the current source and issue tracker.
