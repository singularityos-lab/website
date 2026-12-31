---
title: Foundation SDK
description: The Foundation SDK, its compiler, language server and MCP server, how to install it on Linux, macOS and Windows, and the commands you use every day.
sidebar:
  order: 10
---

The Foundation SDK is one archive per system and processor. It carries:

| Program | What it is |
| --- | --- |
| `foundationc` | the compiler, self-hosted: build, run, test, check, format, lint, packages, OpenAPI and documentation output |
| `foundation` | Foundation Build: prepares dependencies and calls the SDK compiler |
| `foundation-ls` | the language server, for any editor that speaks LSP |
| `foundation-mcp` | a local MCP server for coding agents: reference search, project templates, verification |
| `fnsh` | the Foundation shell, on Linux |

and the standard library, the application packages, the runtime and the
documentation of the release.

## Install

Download the archive for your system from the
[releases](https://github.com/mirkobrombin/foundation-lang/releases/latest),
check it against its SHA-256 digest, extract it and add its `bin` directory to
your `PATH`.

| System | Archive |
| --- | --- |
| Linux | `foundation-<version>-linux-x86_64.tar.gz`, `foundation-<version>-linux-aarch64.tar.gz` |
| macOS | `foundation-<version>-macos-x86_64.tar.gz`, `foundation-<version>-macos-aarch64.tar.gz` |
| Windows | `foundation-<version>-windows-x86_64.zip`, `foundation-<version>-windows-aarch64.zip` |

Building an executable also needs a C toolchain on the host: the compiler
builds the runtime and links the program with the host C compiler, and uses
Clang and `lld` from the same LLVM major version for link-time optimization
when available.

```sh
foundationc version
```

The `examples` directory of the SDK includes `web-app` (`example.web`), a
complete Foundation web application whose routes come from typed declarations.
Run it with `foundationc run examples/web-app`.

## Everyday commands

```sh
foundationc run greeting.fn          # build and run a file or a project
foundationc check .                  # type-check without building
foundationc build . -o build/app     # build an executable
foundationc test .                   # run the tests of a project
foundationc format --write .         # format the sources
foundationc lint .                   # Foundation Code Standard checks
foundationc package resolve .        # resolve the dependencies and write the lock
```

`build`, `run` and `test` use the LLVM backend; `--backend c` selects the
portable C11 backend. The LLVM backend emits debug information, DWARF 5 on Linux
and macOS and CodeView on Windows, so a debugger shows Foundation names, types
and lines.

## Projects and packages

A project is a directory with a `foundation.package` manifest and a
`foundation.lock`. A repository with several packages is a workspace, with a
`foundation.workspace` file and one directory per member. Packages come from the
Foundation registry, whose [package catalog](https://lang.foundation/packages.html)
`foundation registry search` reads; locked releases are verified against their
digest and never resolve again, so a newer release cannot change a build that
already has a lock.

## Editors

- [Edit](/docs/apps/edit/) on Sinty OS.
- Any editor with LSP support, with `foundation-ls`.
- On GitHub, the [Foundation syntax extension](https://github.com/mirkobrombin/foundation-syntax-github-ext)
  highlights `.fn` files in Chrome.

## Coding agents

```sh
foundation-mcp config
```

prints the command to add to an MCP client. The server reads the reference of
the installed SDK, creates projects from templates and runs the compiler and
the code standard checks. See [Docs for agents](/developer/support/docs-for-agents/).

## Continuous integration

The project templates of `foundation-mcp init` include a GitHub Actions workflow
that installs the same SDK version and runs the same verification before the
tests.

## Versions

`language 1` is the compatibility line of the language; SDK releases have their
own numbers. See [SDK releases](/developer/develop/sdk-releases/).
