---
title: Signing
description: Publisher roots, release and index delegations, the exact verification scope of sxi verify, revocation limits, and the developer service flow that is not open yet.
sidebar:
  order: 10
---

Every SXI app is signed, so a computer can check who published it before running it. The signatures are Ed25519, in the COSE Sign1 format. Three kinds of key have
different jobs.

| Key | Signs | Recommended custody |
| --- | --- | --- |
| **root** | Delegations and revocations | Offline, on a device you trust |
| **release** | The exact manifest bytes of each build | On the machine that builds releases |
| **index** | The exact bytes of a collection index | On the machine that publishes the collection |

A root delegates a leaf key for `release`, `index`, or both purposes. A
delegation records the leaf public key, its epoch, start and end times in Unix
seconds, and its sorted purposes. Verification requires the root signature, the
requested purpose, and a current time inside the validity interval. A delegated
key cannot delegate another key through this format.

Key files are raw Ed25519 keys: 64 bytes for a private key and 32 bytes for a
public key. `sxi keygen` creates the private file with mode `0600`.

## Make keys and sign a build

```bash
sxi keygen -o root
sxi keygen -o release
sxi delegate -root root.key -key release.pub -purpose release -days 365 -o release.certs
sxi build -spec app.json -payload payload \
  -root root.pub -key release.key -certs release.certs -o notes.sxi
sxi verify -roots roots notes.sxi
```

`sxi delegate` backdates the delegation start by one hour and counts `-days`
from that start.

The output of `sxi build` is a bundle directory. The payload must not already
contain the `SXI` control subtree. The builder records every payload object in
the inventory, normalizes directory and image modes to `0555` and data modes to
`0444`, signs the manifest with the release key, and verifies the result.

Use a lowercase app ID such as `dev.example.notes` in `app.json`. For Store
upload, also set `revocation_epoch` to at least the current value returned by
`GET /v1/trust`, and use a `sequence` higher than every earlier upload of that
app.

The signature protected header contains exactly the algorithm, content type and
key ID. The key ID is the SHA-256 digest of the DER SubjectPublicKeyInfo. The
manifest signature is detached; delegation and revocation payloads are
attached. Verification also checks the domain separation string and rejects
unexpected headers, incorrect payload placement and invalid signatures.

## What standalone verification does not prove

`sxi verify -roots DIR BUNDLE` opens the roots in `DIR` with an **empty trust
history**. It checks the bundle structure, inventory, manifest signature,
root delegation, purpose and delegation validity at the current time.

It does not load a device's previous delegation, revocation or release history.
It therefore does not prove that a device will accept the sequence or
revocation epoch. The developer service adds its own team-key, revocation and
sequence checks at upload. The device manager checks its persistent history
when installing.

## Revocation statements

```bash
sxi revoke -root root.key -epoch 1 -keys release.pub -o revocation-1.cose
sxi revoke -root root.key -epoch 2 -min-delegation 3 -o revocation-2.cose
```

A statement names a nonzero revocation epoch, an optional lowest delegation
epoch still accepted, and an optional sorted set of revoked key IDs. The command
does not know earlier statements, so the publisher must choose increasing
epochs. When replacing a key, issue its delegation with a higher epoch and use
`-min-delegation` to refuse older delegations.

The trust package refuses a lower revocation epoch. An equal nonzero epoch is
treated as already applied. A higher epoch can raise the minimum delegation
epoch and add revoked keys; those values never go down. Bundle verification
then refuses a revoked leaf key, a delegation below the highest accepted or
minimum epoch, and a manifest whose `revocation_epoch` is below the recorded
epoch.

A manifest does not carry a trusted signing time. Verification compares its
declared revocation epoch with the history; it does not independently establish
when the manifest was signed.

:::caution[Revocation delivery is not complete]
The reviewed `sxid` daemon does not download or apply a publisher's
`revocations.cose`, and it does not recheck revocation when an installed app
starts. The trust package has an apply operation, but this daemon has no call
path to it. Creating or publishing a revocation file is therefore not enough
to protect devices in the current source.
:::

## Trust roots

A device installs only from roots in its configured trust store. An
administrator can add another publisher's root and collection source to machines
they manage. Adding a source does not add its root, and adding a root does not
add its source.

The Store developer account is designed to delegate release keys from the Store
root instead of requiring every developer to operate a root. That account is
**not open**. Public enrolment, legal agreements and the publication date have
not been announced.

## Developer service key flow

The service source implements the following technical flow.

1. A team member with the `keys` permission asks for a challenge. Registration
   and revocation call the strong sign-in check. The default configuration uses
   level 3 and a maximum sign-in age of 15 minutes; both are configurable.
2. The member signs the challenge message with the new Ed25519 key. The
   challenge expires after five minutes. The service receives the raw 32-byte
   public key and the signature, not the private key.
3. The service asks `sxi delegate` to sign a `release` delegation with the Store
   root and returns that delegation and the Store root public key. The
   configured delegation period defaults to 365 days and is configurable. The
   one-hour backdating described above also applies.
4. The developer builds with the Store root public key, the release private key
   and the returned delegation. The upload route verifies the bundle, checks
   that the key belongs to the same team and is not revoked, and checks the
   sequence and current revocation epoch.
5. Revoking a key adds it to the service revocation list, increments the
   service revocation epoch, signs a new statement with the Store root, and
   publishes it as `revocations.cose`. `GET /v1/trust` returns the current
   epochs, root public key and revocation material.

The bundle key, sequence and epoch checks happen at **upload**. Submit,
approval, release, rollout and beta assignment do not repeat them. The daemon limitation above also
remains: publishing the service revocation file does not currently deliver it
to devices through `sxid`.

The service reads its current delegation epoch when issuing and revoking keys.
This source does not advance that epoch during key registration. Delegation
epoch rotation and revocation delivery must be resolved before the account is
presented as a complete revocation system.

See [App Review Guidelines](/developer/distribute/review-guidelines/) for all
upload and device checks, and
[How apps reach users](/developer/distribute/how-apps-reach-users/) for current
publication options.
