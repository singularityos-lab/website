---
title: What's new
description: Developer-facing changes in Sinty OS, SXI, the Store, SIT, libsinty and the Foundation SDK, newest first, each with the commit or release it comes from. Entries for libsingularity, the library that came before libsinty, are kept as history.
sidebar:
  order: 30
---

This page lists changes that affect what you can build, newest first. Each entry
links to the commit or release it comes from, so you can read the code. Changes
that only fix bugs are left out; read the history of each repository for those.

Apps build today with Foundation on [SIT](https://github.com/singularityos-lab/sit)
and [libsinty](https://github.com/singularityos-lab/libsinty). The entries
tagged **libsingularity** below describe the previous Vala stack and are kept
as history for migration, not as the current path.

Builds are published as
[OS releases and SDK sysroots](https://github.com/singularityos-lab/os/releases),
see [Release notes](/developer/support/release-notes/).

## December 2026

### sit 1.0 and libsinty 0.2, the toolkit in Foundation

- sit is now written in Foundation, without GObject, and draws with Vulkan.
  Every window has its own render thread. See [How sit works](/docs/sit/).
- libsinty is a set of Foundation packages in the public registry. The live
  widgets are in [Components](/developer/design/components/).
- The desktop and its apps can be installed on other Linux distributions from
  signed repositories. See [Get started](/get-started/).
- Overview widgets and desktop plugins are Foundation shared libraries. See
  [Widgets](/docs/widgets/) and [Plugins](/docs/plugins/).

### Foundation SDK 1.7.x, 24 to 28 December

- Version 1.7.0 adds Forge, a native backend written in Foundation.
  ([release notes](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.7.0))
- Version 1.7.1 gives programs that use shared package libraries a single
  runtime. ([release notes](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.7.1))
- Version 1.7.2 makes Forge builds faster and fixes small integers passed to C
  with LLVM. ([release notes](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.7.2))
- Version 1.7.3 builds libraries on Linux in a fraction of a second.
  ([release notes](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.7.3))
- Version 1.7.4 adds growable arrays, maps and fourteen more modules to the
  standard library. ([release notes](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.7.4))
- Version 1.7.5 makes programs faster, mostly with Forge, and fixes programs that
  could read freed memory. ([release notes](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.7.5))

### Foundation SDK 1.6.0, 20 December

Language 2 adds checked specifications with `requires`, `ensures`, `@proved`,
`@total`, loop invariants and termination measures. Existing Language 1 packages
need no changes. Verification reports list proved and open obligations, and
supported native backends can omit runtime checks that the compiler proves
unnecessary. See the
[release notes](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.6.0)
and the [verification guide](https://github.com/mirkobrombin/foundation-lang/blob/v1.6.0/docs/verification.md).

### Foundation SDK 1.5.x, 14 to 19 December

- Version 1.5.0 adds JavaScript modules, TypeScript declarations, source maps
  and the Vite plugin. ([release notes](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.5.0))
- Version 1.5.1 adds thread-local and task-local state, JavaScript text and
  browser bindings, and Foundation packages on npm.
  ([release notes](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.5.1))
- Version 1.5.3 adds shared Foundation package libraries, ThinLTO for
  incremental cross-target builds, and unlimited diagnostic reporting with
  `--max-errors 0`. ([release notes](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.5.3))

### Foundation SDK 1.3.0, 7 December

Cross builds for FreeBSD and for the SIX native ABI, `json.ParseDocument` for
reading JSON once in source order, and `cCallback<F>` to pass a Foundation
closure to C with user data. See the
[release notes](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.3.0).

### SXI and the Store

- A release can name the oldest system build that runs it with
  `sxi index add -min-os 26A040`. Older systems keep the release they can run
  and show the newer one as waiting for a system update.
  ([sinty-sxi 3ada413](https://github.com/singularityos-lab/sinty-sxi/commit/3ada413),
  [Store 40e8ff6](https://github.com/singularityos-lab/singularity-store/commit/40e8ff6))
- An SXI app can carry the description of a guest machine under
  `share/singularity/machines`, registered on install.
  ([10f04b1](https://github.com/singularityos-lab/sinty-sxi/commit/10f04b1))
- An image can be served in pieces with `-parts`, past the file size limit of
  a host. ([d1a8c83](https://github.com/singularityos-lab/sinty-sxi/commit/d1a8c83))

### libsingularity, previous stack

These entries are history: they describe the Vala framework apps moved away
from.

- Fold postures, hinge-aware layouts and a convertible tablet mode, and support
  for clamshell foldables. ([3852e06](https://github.com/singularityos-lab/libsingularity/commit/3852e06), [beb3259](https://github.com/singularityos-lab/libsingularity/commit/beb3259))
- Live sessions: invitation links, records made of several collaborative parts,
  sharing a file or a whole folder through a session, and media played together
  in sync. ([07bb03c](https://github.com/singularityos-lab/libsingularity/commit/07bb03c), [4a1c3ee](https://github.com/singularityos-lab/libsingularity/commit/4a1c3ee), [04fb210](https://github.com/singularityos-lab/libsingularity/commit/04fb210),
  [c46a886](https://github.com/singularityos-lab/libsingularity/commit/c46a886), [7b2a838](https://github.com/singularityos-lab/libsingularity/commit/7b2a838))
- Timed permission grants and a per-app audio policy.
  ([2d2d67e](https://github.com/singularityos-lab/libsingularity/commit/2d2d67e))
- The share sheet offers a visibility choice for Nearby and receivers for
  LocalSend and Quick Share. ([0b06748](https://github.com/singularityos-lab/libsingularity/commit/0b06748))
- Directional focus by position, used on the TV home.
  ([75f0864](https://github.com/singularityos-lab/libsingularity/commit/75f0864))
- Running apps can be sent to a nearby device from any menu.
  ([77a3097](https://github.com/singularityos-lab/libsingularity/commit/77a3097))
- Guest machines: an app can describe the machine it needs and have it started
  on demand, guest apps follow the system accent and scheme, and guest windows
  come from the guest's own buffers. ([9e1ccaa](https://github.com/singularityos-lab/libsingularity/commit/9e1ccaa), [9407b7b](https://github.com/singularityos-lab/libsingularity/commit/9407b7b),
  [1fe5820](https://github.com/singularityos-lab/libsingularity/commit/1fe5820))

## November 2026

### libsingularity, previous stack

These entries are history: they describe the Vala framework apps moved away
from.

- Car and smart display form factors. ([5ab7899](https://github.com/singularityos-lab/libsingularity/commit/5ab7899))
- Apps can ask for a stronger sign-in on an account.
  ([4ef35ba](https://github.com/singularityos-lab/libsingularity/commit/4ef35ba))
- The organisation policy of a managed device is readable from apps.
  ([cceab7a](https://github.com/singularityos-lab/libsingularity/commit/cceab7a))
- A standard start-up runtime with plans, milestones and an observation
  service. See [App start-up plans](/docs/app-startup/).
  ([b551575](https://github.com/singularityos-lab/libsingularity/commit/b551575))
- Design tokens exported as web CSS. ([6e79348](https://github.com/singularityos-lab/libsingularity/commit/6e79348))
- A durable file writer that keeps disk syncs off the caller's thread.
  ([13627ad](https://github.com/singularityos-lab/libsingularity/commit/13627ad))
- Moving apps to a nearby device reports how a dragged app can continue, and
  carries sidebar, chart and choice state.
  ([04cf31e](https://github.com/singularityos-lab/libsingularity/commit/04cf31e), [f19bb1c](https://github.com/singularityos-lab/libsingularity/commit/f19bb1c))
- `ScrollFade` dissolves scrolled content at its edges.
  ([7615acd](https://github.com/singularityos-lab/libsingularity/commit/7615acd))
- Icon motion stops when **Animated Icons** is off.
  ([b315e5f](https://github.com/singularityos-lab/libsingularity/commit/b315e5f))

### SIT

- Touch long press opens secondary-click menus, and sliding the finger picks an
  item. Iride icons load next to their SVG.
  ([83cc88a](https://github.com/singularityos-lab/sit/commit/83cc88a),
  [44d2e9a](https://github.com/singularityos-lab/sit/commit/44d2e9a),
  [69dff8a](https://github.com/singularityos-lab/sit/commit/69dff8a))
- The undo history of text widgets can be saved and restored.
  ([b221942](https://github.com/singularityos-lab/sit/commit/b221942))

### Foundation SDK

Releases 1.0.0 to 1.2.3 between 27 November and 6 December. See
[SDK releases](/developer/develop/sdk-releases/).
