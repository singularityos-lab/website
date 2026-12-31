---
title: System services
description: The services of Sinty OS an app can talk to, the standard interfaces they speak, and the dev.sinty interfaces that are Sinty Desktop's own.
sidebar:
  order: 30
---

Most apps never call a service directly. libsinty wraps what an app needs in
client packages, and each client speaks the standard interface where one
exists, so the same code works on Sinty OS and on other distributions alike.
Read the client source before depending on an interface yourself.

Printing has an article of its own:
[torchio: printing without CUPS](/news/torchio/).

## Through libsinty

| For | Interface the client speaks | Client in libsinty |
| --- | --- | --- |
| sessions and the screen saver | `org.freedesktop.login1`, `org.freedesktop.ScreenSaver` | `sinty.services`, [sessionmanager.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/sessionmanager.fn) |
| batteries and power | `org.freedesktop.UPower` | `sinty.services`, [upowerclient.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/upowerclient.fn), `powermanager.fn`, `batterymanager.fn` |
| networks | `org.freedesktop.NetworkManager` | `sinty.services` |
| mobile networks and calls | `org.freedesktop.ModemManager1` | `sinty.services`, [mobilenetwork.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/mobilenetwork.fn) |
| computer name | `org.freedesktop.hostname1` | `sinty.services`, [hostname.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/hostname.fn) |
| language and keyboard layout | `org.freedesktop.locale1` | `sinty.services`, [locale.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/locale.fn) |
| time and time zone | `org.freedesktop.timedate1` | `sinty.services`, [timedate.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/timedate.fn), `datetimemanager.fn` |
| disks, drives and mounting | `org.freedesktop.UDisks2` | `sinty.disks` and `sinty.services`, [udisks.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/udisks.fn) |
| Bluetooth | `org.bluez` | `sinty.services`, [bluetoothmanager.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/bluetoothmanager.fn) |
| colour profiles | `org.freedesktop.ColorManager` | `sinty.services`, [colorprofiles.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/colorprofiles.fn) |
| location | `org.freedesktop.GeoClue2` | `sinty.services`, `nightlightmanager.fn` |
| accounts | `org.freedesktop.Accounts` | `sinty.services`, [accounts.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/accounts.fn) |
| firewall | `org.fedoraproject.FirewallD1` | `sinty.services`, [firewall.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/firewall.fn) |
| system updates | `org.freedesktop.PackageKit` | `sinty.services`, [updatespackagekit.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/updatespackagekit.fn) |
| notifications | `org.freedesktop.Notifications` | the `sinty` package, [appnotification.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/appnotification.fn) |
| file choices and other desktop portal requests | the `org.freedesktop.portal` interfaces | the `sinty` package, [portal.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/portal.fn), and `sinty.appcore` |
| printing | IPP | `sinty.print` |
| secrets | the Secret Service | `sinty.keychain` |
| audio and video playback | GStreamer | `sinty.media` |

The `sinty.system` package covers system facts, configuration files, firewall,
updates and thumbnails, and reads the system journal. See the
[package list](https://github.com/singularityos-lab/libsinty) for every area.

## Sinty Desktop's own interfaces

Where no standard exists, a service has a `dev.sinty` name. These are the ones
an app is most likely to meet, each with its client in libsinty:

| Interface | What for | Client |
| --- | --- | --- |
| `dev.sinty.SXI1` | list, install, update, remove and roll back SXI apps | the `sxi` tool and `sxid`, see below |
| `dev.sinty.AppAgent1` | let Sinty AI read the app's context and run its intents | the `sinty` package, [agent.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/agent.fn) and [apphost.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/apphost.fn) |
| `dev.sinty.SearchProvider1` | results in the desktop search | the `sinty` package, [search.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/search.fn) |
| `dev.sinty.Power1` | what keeps the computer awake and power use | `sinty.services`, [power.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/power.fn) |
| `dev.sinty.Home1` | home devices | `sinty.services`, [homehub.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/homehub.fn) |
| `dev.sinty.Nearby1` | nearby devices and sharing | `sinty.services`, [nearby.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/nearby.fn) |
| `dev.sinty.Firewall1` | the firewall of the device | `sinty.services`, [firewall.fn](https://github.com/singularityos-lab/libsinty/blob/main/services/src/firewall.fn) |

Prefer the client package over calling an interface directly: the client
follows the interface as the system evolves.

## The SXI daemon

`sxid` serves `dev.sinty.SXI1` at `/dev/sinty/SXI1` on the system bus:

| Method | |
| --- | --- |
| `ListAvailable() -> s` | the applications of every collection, as JSON |
| `ListInstalled() -> s` | the installed applications, as JSON |
| `Refresh()` | fetch every collection again |
| `Install(s id)` | install or update; progress arrives as signals |
| `Remove(s id)` | remove an application and its images |
| `Rollback(s id)` | switch back to the previous release |

Signals: `Changed()`, `Progress(s id, s stage, x done, x total)` and
`Finished(s id, s error)`, where an empty error means success. Root and human
users (uid 1000 to 59999) may change applications. The `sxi` tool is the
client: `sxi list [-installed]`, `sxi refresh`, `sxi install ID`,
`sxi remove ID` and `sxi rollback ID`. See
[Developing in Sinty OS](/developer/develop/developing-in-sinty/) for trying it
without root.

## Bus access from Foundation

The `sinty` package opens the buses of the session and of the system with
`SessionBus()` and `SystemBus()` in
[bus.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/bus.fn),
each returning an `Option<Bus>`, with `SessionBusResult()` and
`SystemBusResult()` for the error directly. The bus code of libsinty itself
imports the `dbus` package of the Foundation registry, which a program that
does not use libsinty can depend on the same way.
