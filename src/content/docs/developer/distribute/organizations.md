---
title: Accounts and organizations
description: Which account opens the developer portal, how a company gets accounts of its own, how to get back in after losing one, and how a team or an app moves to another organization.
sidebar:
  order: 2
---

You sign in to the developer portal with a Sinty account. Two kinds work:

- **a personal account**, for people who publish on their own;
- **an account of your organization**, on a server your company runs. The
  company decides who has one and we never see a password.

Your company does not need a server to publish. You can start with a personal
account and move the team to the company later, as described at the end of this
page.

The first sign-in also creates your developer account. The Sinty account says
who you are; the developer account holds your membership, teams and apps, and
you can open it with more than one Sinty account.

## Sign in with your organization

Enter the address of its account server, for example `id.example.com`. On a
Sinty computer it is in **Settings, Accounts**.

The first time somebody of an organization signs in, an administrator of that
organization has to allow the portal. The administrator signs in once, reads
what the portal will see (the user name and how the person signed in) and
allows it for everyone.

Reading and drafts work after a password and a code from an authenticator.
Uploading a build, changing keys and transfers ask you to confirm on your own
Sinty device: a number appears on the page, you type it on the device with your
PIN.

## Set up accounts for a company

The account server is [sinty-identity](https://github.com/singularityos-lab/sinty-identity),
a program that the company installs on a machine of its own. It keeps
everything in one file, and people reach it at a public address with HTTPS.

```sh
sinty-identity user add anna -admin -totp
sinty-identity recovery create > organization.recovery
sinty-identity serve -issuer https://id.example.com
```

The first command prints the authenticator seed of the first administrator.
The second writes the recovery file: **keep it offline**. If the server is lost
or its key is stolen, that file is what proves that a new server is still your
organization.

You can change the address, replace the key and rename people without losing
anything here. The portal follows the signed history the server publishes.

## Get back in

Prepare two things while you still have access, in
**[Account, Sign-ins](/developer/account/sign-ins/)**:

1. **Add a second account**, for example a personal one next to the company
   one. Either opens the same developer account.
2. **Make recovery codes** and keep them away from the computer.

If you lost every account that opens it, sign in with any other Sinty account
and enter a recovery code in **Sign-ins**. The owners of the account get a mail
and can refuse. After three days it opens.

If you have no codes, [write to support](/developer/support/contact/). If the
whole organization lost its server and its recovery file, only support can
connect the new server to the old developer accounts.

For a personal account whose password or authenticator is lost, use the link
on its sign-in page.

## Move a team or an app

You started alone and opened a company, you sold an app, or an app changes
team. An owner of the team starts it in
**[Account, Team](/developer/account/team/)**:

1. The owner chooses the whole team or one app, gives the address of the new
   organization and gets a code.
2. Somebody of that organization enters the code and, for a whole team, the
   publisher name to show in the Store.
3. We check the name. Every owner gets a mail.
4. The transfer happens after a delay, three days unless the page says another
   date. Until then any owner can cancel.

| What | After the transfer |
| --- | --- |
| App identifiers, installs, reviews, statistics | Stay as they are |
| Installed apps | Keep working and get the next updates |
| Signing keys of the old owner | Cannot upload any more. The new owner adds their own |
| Members | Stay as developers if the owner chose so, otherwise leave |
