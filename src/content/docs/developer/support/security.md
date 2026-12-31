---
title: Security reports
description: The private SIT security advisory channel, information to include in a report, and the undecided project-wide security contact.
sidebar:
  order: 31
---

Report a suspected vulnerability privately. Do not put exploit details in a
public issue, pull request or chat channel.

## SIT

SIT's contribution guide directs security reports to
[GitHub private security advisories](https://github.com/singularityos-lab/sit/security/advisories).
The advisory page is public; sign in to GitHub to create a private report.
Do not use the public SIT issue tracker for a security problem.

Include the SIT version, compositor, steps to reproduce, expected behavior and
actual behavior. A crash report needs a backtrace with debug symbols. A
rendering report needs a screenshot.

## Other components

:::caution[No general private channel stated here]
The README and contribution files of libsinty and sinty-sxi, and the developer
service README, do not specify a general private security contact or a common
coordinated-disclosure process. No project-wide channel, scope or response
policy is stated here. Those decisions still need to be published.
:::

Do not reinterpret an ordinary public bug tracker as a private reporting
channel. Until the responsible repository publishes a private route, no general
reporting address or response time is promised here.

## What to include

When a private channel is available, provide:

- the component and version, with the repository and commit or the operating
  system build identifier;
- the impact and the attacker's starting point, such as a local app, another
  user, the network or physical access;
- steps to reproduce or a proof of concept;
- for a crash, a backtrace with debug symbols, and for a rendering problem, a
  screenshot;
- whether anyone else knows about the problem and any planned publication date.

Sinty OS and Sinty Desktop use Foundation, SIT and libsinty for the
current application path. SXI bundles, COSE signatures, publisher delegations,
collection indexes, verity images and the update daemon are separate security
boundaries described in the
[sinty-sxi README](https://github.com/singularityos-lab/sinty-sxi#readme).
Include the component that actually failed rather than reporting only the app
that exposed it.
