---
title: Inputs
description: Pointer, touch, keyboard, remote and the screen keyboard in a Sinty app, what the system already handles and what your app has to do for each.
sidebar:
  order: 5
---

The same app is used with a mouse on a desktop, a finger on a phone and a remote
on a TV. Most of the difference is handled by the system, by
[SIT](https://github.com/singularityos-lab/sit) and by
[libsinty](https://github.com/singularityos-lab/libsinty). What is left for your
app is below.

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/developer/demos.js" defer></script>
<script src="/developer/demos-more.js" defer></script>

## Pointer and touchpad

<div data-demo="context-menu"></div>

- Right click opens the context menu of the item under the pointer. libsinty
  wires this for its own menus and for text fields.
- Only what can be clicked shows a hover state.

## Touch

<div data-demo="long-press"></div>

- Press and hold opens the context menu of an item that has one. SIT provides
  the long-press gesture, `NewGestureLongPress()`, and libsinty wires it to the
  menus of its own widgets, such as chips. You get this by using the menus the
  toolkit knows, such as `NewContextMenu` and popovers, not by handling long
  presses yourself.
- Touch-first form factors get larger menus from libsinty: a context menu takes
  the `touch` class on them. Check `FormFactorKindIsTouchFirst(kind)` before
  shrinking anything.
- For a panel of your own that follows a swipe, libsinty provides `EdgeSwipe`
  and `EdgeSheet`.

## Keyboard

<div data-demo="shortcut"></div>

- Every action has a keyboard path. Register actions on the application with
  `AddAction` and give them accelerators with `SetAccels`. The menu bar set
  with `SetMenubar` shows in the top panel or the App Menu, and `ShowShortcuts()`
  opens the shortcuts dialog built from the menu bar and the accelerators.
- See [Keyboard shortcuts](/docs/keyboard-shortcuts/) for the shortcuts of the
  desktop itself.
- Focus is visible on every control that can take it.

## Remote

Use the buttons, or click the shelf and press the arrow keys.

<div data-demo="focus-remote"></div>

On a TV the arrows move the focus, OK activates, holding OK opens the focused
item's `menu.popup` action or the app menu, and Back goes back. libsinty handles
this for standard widgets.

- A custom widget that should be reachable sets `SetCanFocus(true)` and handles
  the arrow keys and Enter.
- Back clicks the back button of your window, so keep one where the content
  has a way back.
- Text fields get a keyboard driven by the remote: `TvTextKeys` connects the
  remote to the screen keyboard for one window.

See [TV](/developer/discover/tv/).

## Game pads

SIT and libsinty do not map game pad buttons to focus or actions. A game reads
the pad itself. Do not rely on a pad to move around a non-game app.

## The screen keyboard

The same field with four purposes. The keyboard follows.

<div data-demo="input-purpose"></div>

Do not build an on-screen keyboard into your app. What your app sets is the
input purpose and the hints of a text field, such as digits, email or a
password, so the input method shows the right layout. SIT takes these on
its text widgets with `SetInputPurpose` and `SetInputHints` and passes
them to the input method. See
[Typing and input methods](/docs/typing/) for what the person sees.

## One-time codes

libsinty recognizes a one-time code in a message with
`FindOneTimeCode(title, body, sender)`, which answers a `OneTimeCode` with the
code, the service and the domain it is bound to. See
[Typing and input methods](/docs/typing/#one-time-codes) for what the person
sees.
