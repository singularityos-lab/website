---
title: Collaboration
description: Real-time co-editing in Sinty apps with the sinty.collab package of libsinty and the system Nearby service, on the local network and over the internet.
sidebar:
  order: 21
---

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/developer/demos.js" defer></script>
<script src="/developer/demos-more.js" defer></script>

Two or more people can edit the same document at once. The work is split in
two: the `sinty.collab` package of libsinty keeps the shared document
consistent, and the system Nearby service carries the changes between devices,
on the local network or through a relay on the internet.

<div data-demo="collab"></div>

## The pieces

| Type | What it is |
| --- | --- |
| `Text` | a text that several people write; every insert and delete reaches the others with the name of the author |
| `Document` | values under keys that several people change |
| `Record` | shared states joined under names, each a `Text` or a `Document`, shared as one |
| `Session` | people who work on the same thing: its kind, its title, its model and the people in it |
| `Client` | the connection to the Nearby service, `dev.sinty.Collab1` at `dev.sinty.Nearby`, object path `/dev/sinty/Nearby/Collab` |

Make the shared state with `NewText (initial)`, `NewDocument ()` and
`NewRecord ()`, and add the parts of a record with `Add (name, part)`. The one
client comes from `ClientGetDefault ()`.

Bind a model to your own widgets with `NewTextBinding` for a `Text` and
`NewUnitsBinding` for a `Document`: each takes a getter and a setter, turns
local edits into changes and applies the remote ones, with the name of the
author. `LocalChanged` tells the binding that this person changed the model.

## Sharing a document

Create the shared state, make a session with
`NewSession (kind, title, model)`, and share it: `PickAndShare (anchor,
picked)` opens the picker of people, and `ShareWith (person, read_only)`
shares with a known person directly. The picker lists the people Nearby can
reach and offers an invitation link for anyone else, made with
`CreateLink (read_only)` and shown with `ShareLink (anchor, read_only)`.

The person who joins receives the snapshot and the session id, loads the model
with `Load (snapshot)` and calls `Join (session_id, host_name)`.

`OnPersonJoined`, `OnPersonLeft` and `OnClosed` report the people in the
session. `Stop ()` ends it.

## Kinds

The `kind` names what is shared, so the person invited sees what it is. The
labels the system knows are `Note`, `Task`, `TaskList`, `Event`, `Color`,
`Sheet`, `Document`, `Presentation`, `Drawing`, `Database`, `Formula`,
`Publication`, `Message`, `Code` and `Mail`, among others;
`ClientKindLabel (kind)` returns the label of a kind. See `CollabKindLabel` in
[`services/src/collab.fn`](https://github.com/singularityos-lab/libsinty/blob/main/services/src/collab.fn).

## Over the internet

People outside the local network can connect through a relay. `Relay` returns
the relay the person chose and the usual one, `SetRelay` changes the choice,
and `ClientRelayOff ()` is the setting that turns the relay off. See
[nearby-daemon](https://github.com/singularityos-lab/singularity-nearby).

## Without Nearby

`ClientInstalled ()` says whether the service is there. Outside Sinty OS, on a
desktop without the Nearby service, hide the share action instead of showing
one that fails.

## Sources

- [`libsinty/collab/src`](https://github.com/singularityos-lab/libsinty/tree/main/collab/src): the shared state, the session and the client
- [`libsinty/services/src/collab.fn`](https://github.com/singularityos-lab/libsinty/blob/main/services/src/collab.fn): the Nearby service calls
