---
title: Notifications and permissions
description: How the shell handles your app's notifications, which hints it reads, how Focus profiles let them through, and how apps ask for the camera, the microphone, the location and other access.
sidebar:
  order: 22
---

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/developer/demos.js" defer></script>
<script src="/developer/demos-more.js" defer></script>

## Sending notifications

Sinty Desktop implements the freedesktop notification interface,
`org.freedesktop.Notifications`, so any tool that speaks it works unchanged.
The shell announces the capabilities
`body`, `actions`, `icon-static`, `persistence`, `inline-reply`, `sound` and
`x-kde-reply-placeholder-text`.

<div data-demo="notification"></div>

Set the `desktop-entry` hint to your app ID. The shell files your notifications
under it, applies the person's settings for your app and shows your icon and
name.

| Hint | Effect |
| --- | --- |
| `desktop-entry` | the app the notification belongs to |
| `urgency` 2 (critical) | always shown as a banner and comes through Focus; counts as time-sensitive |
| `category` `call`, `call.*` or `*.call` | a second call from the same sender within three minutes comes through Focus when **Repeated Calls** is on |
| `image-path` or `image-data` | shown instead of the app icon, for an avatar or album art |
| `suppress-sound` | no sound for this notification |
| `transient` | not kept in the notification centre, unless Focus silenced it |
| `x-kde-reply-placeholder-text`, `x-kde-reply-submit-button-text` | a reply field inside the notification |
| `x-sinty-thread` | the conversation the notification belongs to, so the person can mute that thread alone; without it the summary is the thread |

Sending a notification again with the same ID updates it in place.

## What the person decides

For every app, **Settings, Notifications** decides whether notifications are
allowed, shown as banners, played with a sound, grouped, and how much shows on
the lock screen. The person can also hold an app's notifications for a summary,
alert only on chosen words, or mute single threads. An app can be set to
**Time-Sensitive** there; the app cannot mark itself.

Critical notifications skip the summary, the word rules and muted threads.

A Focus profile with **Silence Notifications** keeps notifications quiet in the
centre. They come through when they are critical, from an allowed app, naming
an allowed person, a repeated call, or from an app set to time-sensitive while
the profile allows it. See [Profiles and focus](/docs/profiles/#who-can-disturb).

Use critical urgency only for what cannot wait, such as an incoming call or an
alarm. It overrides the person's Focus.

## One-time codes

A code in a notification can be offered in the next code field the person
fills in. Codes from Messages, Mail and the phone are read when the person
allows those sources. For any other app, declare it in the desktop entry:

```ini
X-Sinty-One-Time-Codes=true
```

and the person can allow it under **Other Apps** in **Settings, Privacy,
One-Time Codes**. A notification with the hint `x-sinty-spam` set is never read
for codes. See [Typing and input methods](/docs/typing/#one-time-codes).

## Asking for access

<div data-demo="permission"></div>

Apps ask for access through the XDG desktop portals. **Settings, Privacy**
lists what each app was granted, when it last used it, and lets the person turn
it off:

| Category | Portal |
| --- | --- |
| Camera | Camera |
| Microphone | Device |
| Location | Location |
| Screenshots | Screenshot |
| Screen sharing | ScreenCast |
| Background activity | Background |
| Autostart | Background |
| Global shortcuts | GlobalShortcuts |
| Notifications | Notification |

**Settings, Privacy, Access Log** records when apps used the camera, the
microphone or the location, kept for 30 days on the device only, and can take
those permissions back from apps not used for 30 days. A privacy indicator in
the panel shows when they are in use.

Flatpak apps also have static permissions, network, folders, devices and
sockets, which the person changes on the app's page in **Settings, Apps**. See
[App settings and permissions](/docs/app-settings/).

## Apps run from ush

Command line apps run from [ush](/docs/ush/) go through its permission broker
instead, which asks the person and keeps an audit log. An app can ask ahead of
time with a reason:

```bash
perm network example.com "sync my notes"
```

## SXI apps

An SXI app runs with the rights of the person who starts it. The grants and
portals it declares in its spec are carried in the signed manifest, but they are
not enforced yet. See [SXI apps](/docs/os/sxi-apps/).
