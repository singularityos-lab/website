---
title: Sinty AI
description: How an app takes part in Sinty AI, the actions every app run by RunApp already offers, intents you add with their risk, and the context you give.
sidebar:
  order: 24
---

Sinty AI lets a model chosen by the person open apps, run what they offer, read
what they show and change settings. It is off until the person turns it on and
picks a model. See [Sinty AI](/docs/sinty-ai/) for the person's side: providers,
modes and the receipts.

The system side is [sinty-agent](https://github.com/singularityos-lab/sinty-agent).
The agent owns the bus name `dev.sinty.Agent`, and only its owner may call the
agent interface of an app.

## What your app offers without code

An application run by `RunApp` exports `dev.sinty.AppAgent1` at its object
path. Out of the box it offers:

| Intent | What it does |
| --- | --- |
| `app_actions` | lists the actions of the app and of its active window, with state, parameter type and keys |
| `app_action` | runs one of them, such as `win.bold` or `app.new-window`, as its menu or key would |
| `app_action_confirmed` | runs an action that cannot be undone, after the person confirms |

An action whose name contains words such as `send`, `delete`, `remove`,
`publish`, `share`, `install` or `reset` counts as one that cannot be undone,
and `app_action` refuses it. Name your actions for what they do, and the right
ones ask first.

The same object also offers `app_read`, `app_edit` and `app_batch` for the
document the app shows, and `app_commands`, `app_command` and
`app_command_confirmed` for its ribbon.

Only the owner of `dev.sinty.Agent` may call `dev.sinty.AppAgent1`; any other
caller is refused. Without the agent on the system, the object stays exported
and unused.

## Adding intents

An intent is a named operation with a JSON Schema for its arguments and a risk.
Add it on the `AppHost` of your app with `AddIntent (name, description,
schema, risk, handler)`. The handler receives the `AgentCall`, reads the
arguments with `AgentArguments`, `AgentText`, `AgentNumber` and `AgentBool`,
and answers with `ReplyIntent (call, result)`, a JSON result, or with
`FailIntent (call, failure, message)`. Every call reaches the application as a
message on its loop. For work that ends later, keep the call with
`KeepAgentCall` and answer it once. Declaring the same name again replaces the
intent.

| Risk | Meaning |
| --- | --- |
| `IntentRisk.Read` | only reads |
| `IntentRisk.Undoable` | changes something the person can undo |
| `IntentRisk.Irreversible` | changes something for good; the person confirms it first |

The failures an intent can answer with are `IntentFailure.Failed`,
`NotFound`, `InvalidArgument`, `PermissionDenied`, `Busy`, `NotSupported`,
`Exists`, `HostUnreachable` and `TimedOut`.

The API is in the `sinty` package of
[libsinty](https://github.com/singularityos-lab/libsinty/tree/main/sinty/src),
in the files `agent.fn` and `apphost.fn`.

## Context and events

`SetContextProvider (provider)` on the `AppHost` sets what the `Context` call
answers beside the active window, as JSON text: the selection, the open
document, the view. `EmitIntentEvent (name, data)` tells the agent that
something happened, an export ended or a message arrived; `data` is JSON, or
empty for null.

## What the person controls

The person decides what may run without asking. Declare the risk of each intent
for what it really does: an intent declared `Read` that changes something
misleads that choice.

## Sources

- [`libsinty/sinty/src/agent.fn`](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/agent.fn): the agent interface and the built-in intents
- [`libsinty/sinty/src/apphost.fn`](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/apphost.fn): `AppHost`, intents, context and events
- [sinty-agent](https://github.com/singularityos-lab/sinty-agent)
