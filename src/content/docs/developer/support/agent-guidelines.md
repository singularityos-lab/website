---
title: Agent guidelines
description: Instructions for a coding agent that builds, tests and packages a new Foundation app with SIT and libsinty for Sinty OS and Sinty Desktop.
sidebar:
  order: 41
---

This page is written for a coding agent. A person can read it too. It is the
short version of the platform and packaging references.

## Read first

- [Foundation SDK](/developer/develop/foundation-sdk/) for the compiler,
  package manifests, locks, tests and the local MCP server.
- [Foundation reference](/developer/develop/foundation-reference/) for standard
  library and application package signatures. Do not guess an API.
- The [libsinty README](https://github.com/singularityos-lab/libsinty#readme)
  for the package map, and the package source for exact exported signatures.
- The [SIT README](https://github.com/singularityos-lab/sit#readme) for the
  toolkit and its Foundation packages.
- The [sinty-sxi README](https://github.com/singularityos-lab/sinty-sxi#readme)
  for the bundle, signing, collection and install formats.

Run `foundation-mcp config` and connect the printed command to the agent's MCP
client. Use its reference search and project verification tools with the SDK
installed on the machine.

## Build on the current platform

- Write new application code in Foundation. Declare the package in
  `foundation.package`, put production sources in the declared source root and
  tests in the declared test root, and commit the dependency lock.
- Depend only on the packages the app uses. Use SIT for windows, widgets,
  graphics and input, and libsinty for Singularity application behavior,
  settings, desktop integration and system services.
- The libsinty `sinty` package provides `NewApplication`, `NewAppWindowFor`,
  `NewHostWindow`, `RunApplication` and `ServeApplication`. The
  `sinty.appcore` package provides application-oriented settings, addresses,
  HTTP sessions, local servers, bus calls, clipboard and file choices. Inspect
  the source before calling them.
- Reuse exported SIT and libsinty widgets and helpers instead of recreating
  rows, groups, menus, search, bubbles, cards and window behavior. Add a custom
  widget only when the required behavior does not exist.
- Read settings defensively. `SafeSettings` returns no value when a schema is
  absent, `AppSettings` also supports a development data directory, and
  `PathSettings` opens a relocatable schema at a path. Check optional values
  and key existence before using them.
- An app's schema, enum and flags IDs must equal its app ID or start with that
  ID followed by a dot. Schema paths must sit under the path derived from the
  app ID. Use a lowercase app ID such as `dev.example.notes`.
- Declare supported form factors with `Application.SetFormFactors` or the
  `X-Sinty-FormFactors` desktop key. Use `AppWindow.FormFactor` and
  `OnFormFactorChanged` for window-specific behavior rather than assuming one
  global layout.
- Inspect `sinty.services` and `sinty.system` before calling a system service
  directly. Reuse their clients for power, audio, network, time, colour
  profiles, configuration and system facts where they fit.

## Build and test

```bash
foundation-mcp verify .
foundationc test .
mkdir -p build
foundationc build . -o build/notes
foundationc run .
```

- Declare tests with Foundation `test` blocks in the test root. For a
  multi-package repository, run project verification in each package directory.
- Run the app and inspect the result. Test every declared form factor, including
  narrow layouts, touch input, keyboard focus and TV behavior where supported.
- Force a form factor for a local run with one of these commands:

  ```bash
  SINTY_FORM_FACTOR=phone foundationc run .
  SINTY_FORM_FACTOR=tablet foundationc run .
  SINTY_FORM_FACTOR=tv foundationc run .
  ```
- Record compiler diagnostics, test failures and any form factor or device that
  could not be tested. Do not claim a check passed when it did not run.

## Package as SXI

:::note[The Store developer account is not open]
Use these SXI steps for your own collection now. Store-specific upload steps
describe the service implementation and are not publicly available yet.
:::

Stage a payload with the usual `bin`, `lib` and `share` layout and the compiled
prefix `/run/sxi/apps/dev.example.notes`. Put the executable, desktop entry,
icons, translations, settings schemas and other runtime resources in that
payload before building the bundle. A Foundation executable build does not
replace this staging step.

```bash
sxi build -spec app.json -payload payload \
  -root root.pub -key release.key -certs release.certs -o notes.sxi
sxi verify -roots roots notes.sxi
sxi pack -roots roots -o notes-image.sxi notes.sxi > pack.json
```

- Use a lowercase app ID in both the spec and the Store record. Give the app a
  Linux entry point for every architecture the release advertises.
- For Store upload, raise `sequence` above every earlier upload of the app,
  including rejected and withdrawn builds, and set `revocation_epoch` from the
  current `GET /v1/trust` response.
- Do not bundle SIT or libsinty. Use the platform packages supplied by the
  system. An additional shared framework must be offered as category
  `Framework` by the same source and named in `share/sxi/requires`, with at most
  eight distinct requirements.
- Standalone `sxi verify` uses an empty trust history. It is a format and
  signature check, not proof that a device accepts the sequence or revocation
  epoch. Read [Signing](/developer/distribute/signing/) before relying on it.
- Never put a private key in the payload, command output or a handoff. Do not
  read, copy or print `root.key`. Ask the person to perform root delegations
  and revocations locally.

See [SXI apps](/docs/os/sxi-apps/) for the bundle layout and
[App Review Guidelines](/developer/distribute/review-guidelines/) for the
service and device checks.

## Migrating an earlier app

Vala, GTK, libsingularity and vetro belong to the previous application stack.
Use them only when maintaining an explicit migration from that stack. Do not
mix their APIs into new Foundation code or assume that their build and
interface files describe the current SIT and libsinty path. The `.plugin`
metadata format is not legacy by itself: current libsinty code reads it through
libpeas-2, using the current `sit.peas` Foundation package. New Foundation code
should use that path rather than the Vala and libsingularity plugin APIs.

## Hand off

Tell the person what changed, which verification, test, build and packaging
commands ran, and their results. List anything not tested, including form
factors, architectures, devices, signing and installation. Include the exact
remaining decision when a policy or API is not documented.
