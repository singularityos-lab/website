---
title: Playground
description: Building an app with a coding agent today, with the Foundation MCP server of the SDK, the agent guidelines and the packaging step, and what a dedicated playground would add.
sidebar:
  order: 13
---

:::note[Packaging is a separate step]
The templates of the SDK create an app or a library and check that it builds.
None of them turns the result into a package for the Store: you do that at the
end, as shown below.
:::

You can build an app with a coding agent, a program such as an AI assistant that
writes code and runs commands for you. It uses the same commands you would type,
so you can take over at any point.

## The Foundation MCP server

The SDK ships `foundation-mcp`, a local MCP server for coding agents. Run:

```sh
foundation-mcp config
```

and add the printed command to your client's local MCP server configuration,
under the name `foundation`. The server reads the reference of the installed
SDK, creates projects from templates and runs the compiler and the code
standard checks. Its tools:

| Tool | Arguments | Behavior |
| --- | --- | --- |
| `sdk_check_update` | none | check for a newer stable SDK and read its release notes |
| `reference_search` | `query` | search headings in this SDK's bundled reference |
| `reference_read` | `path`, optional `heading` | read a page from the reference index or one of its sections |
| `project_init` | `path`, `name`, `kind` | create an application or library in a new directory |
| `project_layout` | `path` | read the package source and test roots and active FCS profile |
| `project_verify` | `path` | run the compiler and FCS checks with this SDK |

On startup the server checks for a newer stable release, unless
`FOUNDATION_MCP_OFFLINE=1` is set. The installed SDK stays in use until you
choose to update. See [Docs for agents](/developer/support/docs-for-agents/).

## Create and verify a project

```sh
foundation-mcp init ./order example.order application
cd order
foundation-mcp verify .
foundationc test .
```

Use `library` as the last argument to create a library. Both templates declare
`language 1` and `fcs strict`, generate a lock for the current host, and include
`src/`, `tests/`, a short `AGENTS.md` and a GitHub Actions workflow that
installs the same SDK version and runs the same verification before the tests.

For a Sinty app, give the agent the
[Agent guidelines](/developer/support/agent-guidelines/), the instructions for
an agent that builds, tests and packages a Foundation app with sit and
libsinty, and have the sources checked out side by side as in
[Set up](/developer/develop/set-up/).

## From the project to SXI

Packaging stays a step you run: build the payload and call `sxi build`, as in
[Build your first app](/developer/develop/first-app/) and
[Developing in Sinty OS](/developer/develop/developing-in-sinty/). The Linux
SDK also includes `fnsh`, a shell that reads Foundation statements and scripts,
for trying an idea before it becomes a project.
