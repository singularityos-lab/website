---
title: Phone
description: How a Sinty app runs on a phone, the same shell and the same app as on a PC, gestures, touch, calls and messages, and the rules for apps in the background.
sidebar:
  order: 3
---

There is no separate phone shell and no separate phone app. Sinty OS on a phone
is the same system as on a PC, and the desktop changes shape for the screen. A
screen below 7.5 inches behaves as a phone. Phone support is new and runs on one
model today, the [Pixel 7 Pro](/docs/os/devices/pixel-7-pro/). See
[Sinty OS on phones](/docs/os/mobile/).

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/news/sinty-os-27/sui/sintyui.js" defer></script>
<script src="/developer/scenes.js" defer></script>

<div data-scene="phone"></div>

## What changes for your app

- Apps open full screen. The window controls are replaced by the pill at the
  bottom of the screen: swipe up to go home, swipe up and hold for the open
  apps, swipe sideways along it to change app.
- `FormFactorKind.Phone` is touch first and handheld: `FormFactorKindIsTouchFirst`
  and `FormFactorKindIsHandheld` both answer true for it.
- The window carries the `ff-phone` style class.
- Narrow layouts collapse. A `SplitView` shows the list or the detail, with a
  back bubble, never both. See [Adaptive apps](/docs/adaptive-apps/#list-and-detail).
- When no scale is set, the compositor picks one from the panel density, one
  step per 160 dots per inch in quarters, up to 3.

## Touch and typing

- Press and hold opens the context menu of the widget under the finger, in
  every SIT app. Slide to an item and lift to choose it.
- The screen keyboard opens when a text field takes focus, in apps and in web
  pages. It follows the input methods of [sinty-input](https://github.com/singularityos-lab/sinty-input).
  See [Typing and input methods](/docs/typing/).

## Calls and messages

Calls are made in [Phone](/docs/apps/phone/) and texts in
[Messages](/docs/apps/messages/). The modem is driven by `sinty-modemd`, which
presents itself on the system bus as ModemManager, so tools written for
ModemManager keep working.

Another app can hand work to Messages through its contract,
`dev.sinty.Messages1`, with the helpers of the `sinty` package:
`MessagingInstalled ()` tells whether an installed app serves conversations,
`OpenConversation (channel, conversation)` opens a conversation,
`ComposeMessage (person, address, content)` starts writing to a person, and
`SendMessage (channel, conversation, content, done)` sends a text. These are
the calls offered today. See
[`sinty/src/messagingcontract.fn`](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/messagingcontract.fn)
and [Contracts](/docs/contracts/) for how apps offer and find services.

## Background and battery

A phone runs on battery, so the system takes back what apps do not use while
they are out of sight:

- **Lighter Background Apps**, when the person turns it on: a covered app stops
  drawing after a few seconds, gets a smaller share of processor and disk after
  ten seconds, and gives back part of its memory after a minute. Apps playing
  audio or video are left alone. See [Pausing apps](/docs/os/pausing-apps/#lighter-background-apps).
- **Pause**: a paused app stops running completely and keeps its state. Your app
  can react to it, or pause work of its own. See
  [App pause for developers](/docs/pause-api/).

Keep background work short, and save state when the app is covered, not when it
quits.

## Testing

Run the app with `SINTY_FORM_FACTOR=phone`, or open a nested phone preview
from **Developer Options, Form Factor**. On a real phone, the
[Sinty Debug Bridge](/docs/sdb/) gives you a shell, file transfer and logs over
Wi-Fi or over the USB cable.
