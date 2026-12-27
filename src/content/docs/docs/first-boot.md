---
title: First boot
description: The greeter, logging in, and choosing your session.
---

You sign in to Sinty Desktop from a login screen: the one you already have, or the
one of Sinty Desktop.

## The greeter

The greeter lists the users on the system and lets you sign in. It is built on
the same toolkit as the rest of the desktop, so it already looks like Sinty Desktop
before you have logged in once.

Each user gets their own look on the login screen. The greeter reads your accent
color and your wallpaper from the system account service, so the background you
chose inside the desktop shows up, gently blurred, when you log in. Your avatar
appears too, taken from your account picture.

The accessibility menu is there too, with the screen reader, the on-screen
keyboard, larger text, high contrast and the rest, before you type a password.

## Which login screen you get

The package keeps the login screen of your system if there is one, such as GDM,
SDDM or LightDM. A system without one gets the greeter of Sinty Desktop, which runs
on [greetd](https://git.sr.ht/~kennylevinsen/greetd).

To switch to it later, on a system with systemd, turn off the current one and turn
on the greeter, then restart:

```sh
sudo systemctl disable gdm
sudo systemctl enable singularity-greeter
```

If you built Sinty Desktop from source, `sudo make install-greeter` installs it. It
needs greetd.

## Choosing a session

If more than one desktop session is installed, the greeter lets you choose which
one to start. It finds sessions the standard way, by scanning the usual system
locations for installed session files, so anything installed correctly shows up
in the list. Pick the Sinty Desktop session and sign in.

## After login

The session launcher starts the compositor, then the shell, and keeps the
desktop alive across restarts. The first thing you will see is the
[desktop](/docs/desktop-tour/): a panel at the top and a dock at the bottom.
