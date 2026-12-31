---
title: SDK releases
description: Every release of the Foundation SDK and of the Sinty Desktop SDK sysroots, with dates and what each one changed, and how releases are versioned.
sidebar:
  order: 11
---

Two SDKs are published:

- the **Foundation SDK**, the compiler and tools of the Foundation language, for
  Linux, macOS and Windows on x86_64 and arm64;
- the **Sinty Desktop SDK**, the cross toolchains, sysroots and runtime ABI of an OS
  build, for x86_64 and aarch64, used to build binaries that link exactly what
  the OS ships.

There is no separate beta channel for either. A release is published when it is
ready; the latest one is the stable one.

## Foundation SDK

All releases are on
[github.com/mirkobrombin/foundation-lang/releases](https://github.com/mirkobrombin/foundation-lang/releases),
each archive with its SHA-256 file.

| Version | Date | Highlights |
| --- | --- | --- |
| [1.7.5](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.7.5) | 28 December 2026 | faster loops, arrays, maps and trees, mostly with Forge, and fixes for programs that could read freed memory |
| [1.7.4](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.7.4) | 28 December 2026 | growable arrays, maps and fourteen more modules in the standard library, faster Forge programs |
| [1.7.3](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.7.3) | 26 December 2026 | libraries on Linux build in a fraction of a second |
| [1.7.2](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.7.2) | 26 December 2026 | faster Forge builds in the downloaded SDK, small integers passed correctly to C with LLVM |
| [1.7.1](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.7.1) | 25 December 2026 | one runtime for shared package libraries, Forge no longer experimental on Linux x86-64 |
| [1.7.0](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.7.0) | 24 December 2026 | Forge, a native backend written in Foundation |
| [1.6.0](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.6.0) | 20 December 2026 | Language 2 checked specifications, verification reports and proved runtime-check elimination |
| [1.5.3](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.5.3) | 19 December 2026 | shared Foundation package libraries, ThinLTO for incremental cross-target builds, unlimited diagnostics |
| [1.5.2](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.5.2) | 17 December 2026 | fixes, see the changelog |
| [1.5.1](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.5.1) | 16 December 2026 | thread-local and task-local state, JavaScript text and browser bindings, Foundation packages on npm |
| [1.5.0](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.5.0) | 14 December 2026 | JavaScript modules, TypeScript declarations, source maps and the Vite plugin |
| [1.4.14](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.4.14) | 13 December 2026 | fixes, see the changelog |
| [1.4.11](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.4.11) | 13 December 2026 | fixes, see the changelog |
| [1.4.9](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.4.9) | 12 December 2026 | fixes, see the changelog |
| [1.4.8](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.4.8) | 11 December 2026 | fixes, see the changelog |
| [1.4.7](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.4.7) | 11 December 2026 | fixes, see the changelog |
| [1.4.6](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.4.6) | 10 December 2026 | fixes, see the changelog |
| [1.4.5](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.4.5) | 10 December 2026 | fixes, see the changelog |
| [1.4.4](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.4.4) | 9 December 2026 | fixes, see the changelog |
| [1.4.3](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.4.3) | 9 December 2026 | fixes, see the changelog |
| [1.4.2](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.4.2) | 9 December 2026 | fixes, see the changelog |
| [1.4.1](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.4.1) | 8 December 2026 | fixes, see the changelog |
| [1.4.0](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.4.0) | 8 December 2026 | fixes, see the changelog |
| [1.3.1](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.3.1) | 8 December 2026 | fixes, see the changelog |
| [1.3.0](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.3.0) | 7 December 2026 | cross builds for FreeBSD and the SIX native ABI, `json.ParseDocument`, `cCallback<F>` for passing closures to C |
| [1.2.3](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.2.3) | 6 December 2026 | fixes, see the changelog |
| [1.2.2](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.2.2) | 5 December 2026 | fixes, see the changelog |
| [1.2.1](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.2.1) | 5 December 2026 | `foundation-mcp` reports newer SDKs with `sdk_check_update` |
| [1.2.0](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.2.0) | 4 December 2026 | the compiler and language server written in Foundation; `foundation-mcp` for coding agents; LTO with a matching Clang and LLD; debug information |
| [1.1.0](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.1.0) | 3 December 2026 | C layout for structs, raw Linux system calls, variadic C imports, struct results by value |
| [1.0.2](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.0.2) | 2 December 2026 | checked arithmetic inline, faster shared libraries on Linux x86-64 |
| [1.0.1](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.0.1) | 30 November 2026 | fixes, OpenSSL provider sources in the SDK |
| [1.0.0](https://github.com/mirkobrombin/foundation-lang/releases/tag/v1.0.0) | 27 November 2026 | first stable release, Language 1 and ABI 1 |

### Versioning

`language 1` is the compatibility line of the language. A project that declares
it builds with any later 1.x SDK. Native libraries and plugins keep ABI 1 for the
same target across later toolchains. See the
[compatibility contract](https://github.com/mirkobrombin/foundation-lang/blob/main/docs/compatibility.md).

`foundation-mcp` checks for a newer stable SDK when it starts, unless
`FOUNDATION_MCP_OFFLINE=1` is set. Updating is always manual.

## Sinty Desktop SDK

Each OS build that publishes an SDK puts it on the
[os releases](https://github.com/singularityos-lab/os/releases) as
`sdk-<build>`, with `sdk-x86_64.tar.zst` and `sdk-aarch64.tar.zst` in parts,
`SHA256SUMS` for each architecture and the runtime ABI as `sdk-abi-<arch>.json`.

| Build | Date |
| --- | --- |
| [26A205](https://github.com/singularityos-lab/os/releases/tag/sdk-26A205) | 27 November 2026 |
| [26A186](https://github.com/singularityos-lab/os/releases/tag/sdk-26A186) | 24 November 2026 |
| [26A184](https://github.com/singularityos-lab/os/releases/tag/sdk-26A184) | 24 November 2026 |
| [26A174](https://github.com/singularityos-lab/os/releases/tag/sdk-26A174) | 22 November 2026 |

The SDK wraps the cross toolchain and the target sysroot of the build. Component
builds of the OS run inside it, so a release binary is built against the same
libraries the image contains. See the
[Dockerfile](https://github.com/singularityos-lab/os/blob/main/Dockerfile.sdk) of
the SDK image.
