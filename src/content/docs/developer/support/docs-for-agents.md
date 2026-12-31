---
title: Docs for agents
description: How a coding agent reads this site, llms.txt, llms-full.txt and every page as Markdown, plus the Foundation MCP server and the tools Edit gives the agents it runs.
sidebar:
  order: 40
---

Every documentation and developer page is also published in a form an agent
can read without a browser.

## llms.txt

| Address | What it is |
| --- | --- |
| [`/llms.txt`](/llms.txt) | the index of the site in the [llms.txt](https://llmstxt.org/) format: every documentation and developer page with its title, its description and the address of its Markdown |
| [`/llms-full.txt`](/llms-full.txt) | the text of every documentation and developer page except the generated API reference, in one file |

## Every documentation and developer page as Markdown

Add `.md` to the address of any documentation or developer page, without the
trailing slash:

```text
/developer/develop/foundation-sdk/
/developer/develop/foundation-sdk.md
```

The Markdown is the source of the page with its title and description on top.

## Foundation MCP server

The Foundation SDK ships `foundation-mcp`, a local MCP server over stdio:

```bash
foundation-mcp config
```

prints the command to add to an MCP client. It gives the agent:

| Tool | What it does |
| --- | --- |
| `reference_search`, `reference_read` | search and read the language and standard library reference of the installed SDK |
| `project_init`, `project_layout` | create a project from a template, describe the expected layout |
| `project_verify` | run the compiler and the Foundation Code Standard checks |
| `sdk_check_update` | report a newer stable SDK and its release notes |

See [Foundation SDK](/developer/develop/foundation-sdk/#coding-agents) and
[Use Foundation with a coding agent](https://lang.foundation/coding-agents.html).

## Agents inside Edit

[Edit](/docs/apps/edit/) runs coding agents over ACP and gives them four tools
of its own: the open documents, the diagnostics of the language servers, the
current selection, and opening a file for you to see. See
[Playground](/developer/develop/playground/).

## How an agent should work

[Agent guidelines](/developer/support/agent-guidelines/) is written for the
agent itself: hand it to your assistant before it builds a Sinty app.
