---
title: App Review Guidelines
description: The technical checks implemented by sinty-sxi and the developer service, the review state machine, activation behavior, and rules that are not enforced or published.
sidebar:
  order: 3
---

:::note[External review is not open]
Outside developers cannot submit apps yet, and reviewer onboarding is not open.
This page documents checks present in the source, not a public offer or a
finished content policy. It does not publish legal agreements, brand rules or
an appeal process; those decisions remain open. Apps are free in the first
version. A team can save an optional donation address, but the Store does not
currently publish it.
:::

The checks have three separate layers. Upload acceptance creates a **Draft**.
Review changes the state of that build. Device installation verifies the image
and bundle again. A review decision does not replace any of these layers.

## 1. App and team prerequisites

Starting and finishing an upload require a valid session, current program and
distribution agreement acceptance, and the team `develop` permission. Owners,
admins and developers have that permission. Viewers do not. Individual parts
are restricted to the user who started the upload.

The Store app identifier is also the `id` in the SXI spec. The service requires:

- 3 to 128 bytes and at least three dot-separated segments;
- 1 to 63 bytes per segment;
- a lowercase ASCII letter at the start of every segment;
- only lowercase ASCII letters, digits and hyphens after that letter;
- no hyphen at the end of a segment.

Use an identifier such as `dev.example.notes`. The SXI wire format alone has
different, broader identifier rules, so the Store rule is the one to satisfy.

### Store metadata checks

These checks apply when the app record is created or updated. They are not
content review.

| Field | Implemented check |
| --- | --- |
| `name` | Required, at most 80 bytes |
| `summary` | Optional, at most 160 bytes |
| `description` | Optional, at most 4,000 bytes |
| `license` | Optional text, at most 64 bytes |
| `categories` | Optional text, at most 200 bytes |
| `homepage`, `icon` | Empty, or an HTTP or HTTPS address of at most 512 bytes |

The text checks reject bytes below 32, including newlines. Addresses cannot
contain spaces or double quotes. The service does not validate an SPDX
expression, a category allowlist, a licence file, or the content at an address.
It also does not compare the Store `name` with the manifest display name.

### Team records

Team creation validates its own fields, separately from the app metadata
above:

| Field | Implemented check |
| --- | --- |
| team `id` | Required, 2 to 40 bytes; a lowercase ASCII letter first, then lowercase letters, digits and hyphens |
| team `name` | Required, at most 80 bytes |
| team `donation_url` | Optional; empty, or an HTTP or HTTPS address of at most 512 bytes |

The donation address is checked when the team is created. The app metadata
checks above do not include it, so creating or updating an app record does not
revalidate it.

## 2. Upload acceptance before Draft

A successful upload creates a **Draft**. Every earlier failure refuses the
upload instead.

### Archive and transfer

- The tar archive is 1 byte to 64 MiB. Its announced SHA-256 is exactly 64
  lowercase hexadecimal digits.
- Parts are 524,288 bytes each, except the last. Every part must have the
  expected size and valid base64. Assembly checks the digest of the whole
  archive.
- The uploader and the team are bound to the upload. It expires after 24 hours.
- Archive names are normalized for leading `./` and trailing `/`. Absolute
  paths, `..`, repeated separators, backslashes, bytes below 32 and names over
  1,024 bytes are refused.
- Only regular files and directories are accepted, and the archive must contain
  at least one regular file.

### Bundle verification

The service runs `sxi verify` against the Store root, then inspects and packs
the bundle. Verification covers:

- exactly the five control objects `SXI`, `SXI/Manifest.cbor`,
  `SXI/Signatures`, `SXI/Signatures/Manifest.cose` and
  `SXI/Signatures/Publisher.certs`;
- deterministic SXI v1 CBOR, valid UTF-8 with NFC text, known fields, canonical
  ordering, and no trailing data;
- the detached COSE Sign1 manifest signature with Ed25519, the expected content
  type and key ID, and a delegation signed by the trusted root for the `release`
  purpose and valid at verification time;
- every payload object against the signed inventory, including path, kind,
  mode, size and SHA-256 digest;
- regular files with one link only, and no symbolic links, special files,
  extended attributes, mount crossings or changes while the tree is read.

Directories have mode `0555`, data files `0444`, and executable images `0555`.
A directory has size zero and the empty SHA-256 digest. Payload paths are at
most 1,024 bytes, with components of at most 255 bytes. A path cannot start or
end with `/`, and its components use only ASCII letters, digits, `.`, `_`, `+`
and `-`. They cannot contain `.` or `..` components, reserved `.six-`
components, case-only collisions, or missing parent directories. The payload
cannot occupy the `SXI` control subtree.

Resources and icons must name inventory objects. Every entry point and every
enabled health image must name an executable image in that inventory. Grant and
portal names are 1 to 128 bytes, start with a lowercase ASCII letter and
continue with lowercase letters, digits, `.` or `-`. Resources, icons, grants
and portals are stored in increasing lexicographic byte order with no
duplicates, and inventory paths follow the same ordering rule.

### Wire limits

| Item | Limit |
| --- | --- |
| Manifest | 262,144 bytes |
| Signature or delegation control file | 65,536 bytes each |
| Application ID in the wire format | 1 to 255 bytes; the Store rule above is stricter |
| Payload inventory | 1 to 4,096 objects |
| Whole scanned tree | 4,101 objects, including the five control objects |
| Entry points | 1 to 16, sorted with no repeated architecture |
| Resources | 256 |
| Icons | 64 |
| Requested grants | 128 |
| Requested portals | 64 |
| Extensions | 32, with at most 4,096 bytes of value each |
| Display name | 1 to 255 bytes |
| Release version | 1 to 128 bytes |
| Release sequence | A nonzero unsigned 64-bit integer |
| Combined decoded byte and text strings | 1,048,576 bytes |
| CBOR nesting depth | 8 |

Architectures are `amd64` and `arm64`. The wire format can represent native,
BSD and Linux personalities. A native entry requires an ABI record with a
nonzero 32-bit epoch, a 64-bit feature set and a 64-bit minimum kernel build
ID. Other personalities require an empty ABI record. Extension IDs are nonzero
unsigned 32-bit integers. For a device installation, the app also needs a
**Linux** entry for the device architecture, as explained below.

State policy must satisfy `minimum <= current <= maximum`. All three values
are required and each is an unsigned 32-bit integer, at most 4,294,967,295. A
disabled health policy has no image or timeout. An enabled one names an image
and has a timeout from 1 to 300,000 milliseconds. Critical extensions are
refused. Non-critical extensions are retained but have no effect.

### Store-specific acceptance

After `sxi verify`, the service additionally requires:

- the manifest ID to equal the Store app ID;
- at least one entry with a recognized architecture;
- the signing key to be registered to the same team and not revoked;
- `sequence` to be higher than the latest stored build of that app, including
  drafts, rejected builds and withdrawn builds;
- the manifest `revocation_epoch` to be at least the current Store epoch from
  `GET /v1/trust`.

The service then runs `sxi pack` and stores the resulting image, size, digest,
verity root hash and slot ID. Upload acceptance does **not** require a Linux
entry. A bundle can therefore pass upload and still be uninstallable on a
device.

The standalone `sxi verify` command opens an empty trust history. The service's
separate key, sequence and epoch checks above are part of upload acceptance;
they are not all performed by that command. See [Signing](/developer/distribute/signing/).

## 3. Device install and update verification

A device verifies the signed collection and the downloaded image independently
of the service review state.

### Collection

- The index is at most 4 MiB, uses schema 1, and is signed by a key delegated
  for the `index` purpose by a root in the device trust store. Its header
  carries a 32-byte root digest as hexadecimal, a nonzero sequence and a
  nonempty collection name; all three are required.
- During a refresh its sequence cannot be lower than the last sequence seen
  from that source. Equal sequences are not rejected by this check. The cached
  index read from disk is verified with a minimum sequence of 0, so this check
  protects refreshes and not the cached copy.
- Every app has a name and at least one release, and an app ID listed twice is
  refused. Every release has a nonzero sequence, a positive size, a URL, 32-byte
  hexadecimal SHA-256, verity and slot digests, and architecture `amd64` or
  `arm64`. A release with an empty part URL is refused.
- Unknown JSON fields and invalid minimum-system values are refused.

### Image and bundle

1. The daemon downloads `-url` followed by every `-parts` URL in order. The
   concatenation must have exactly the signed size and SHA-256 digest.
2. It rebuilds the dm-verity tree and compares its root hash with the signed
   value.
3. It mounts the staging image read-only, with `nodev`, `nosuid` and `noexec`,
   then runs bundle verification inside that mount.
4. The computed slot ID, manifest app ID and manifest sequence must match the
   index entry.
5. The manifest must contain a Linux entry for the device architecture.
6. Framework requirements that are not already installed must resolve from the
   same source before activation.

The final mount is read-only with `nodev` and `nosuid`. Execution is enabled
only after these checks. The previous verified image is retained for manual
rollback.

The persistent trust history refuses a delegation below the highest accepted
or minimum epoch, a revoked key when revocation history has been applied, a
manifest revocation epoch below the recorded epoch, and a release sequence
below the highest accepted for that publisher and app. The device manager also
refuses a candidate whose sequence is not higher than the active release.
Manual rollback is a separate exception described in
[Updates and versions](/developer/distribute/updates-and-versions/).

The `sxid` D-Bus service checks the caller's Unix UID on Refresh, Follow,
Install, Remove and Rollback: root (UID 0) or a UID from 1000 to 59999 is
accepted, and other UIDs are denied. ListAvailable and ListInstalled do not
use this UID check.

## 4. Activation checks and skipped integration files

Not every integration problem refuses the bundle. These checks happen while
the installed app is exported to the desktop.

- A desktop entry is rewritten to execute the verified entry image. When no
  usable desktop source is found, missing or empty content and content over 64
  KiB produce a minimal generated entry. A listed desktop resource that cannot
  be read can still fail export. The first manifest icon is linked only when
  its name ends in `.svg`.
- A D-Bus activation file is linked only when its `Name` equals the app ID or
  starts with the app ID followed by a dot. Other service files are skipped.
- Autostart files must have an owned filename, be nonempty and be at most 64
  KiB. Others are skipped.
- Existing destinations are not overwritten when share links are created.
  Exported share areas are limited to icons, search providers, app settings,
  capabilities, share targets, file actions, widgets, cards, machines, help,
  D-Bus services, widget and card modules, and shell plugin directories. File
  names in the `shareDirs` locations and plugin directory names must pass the
  export name filter: not empty, not starting with `.`, and using only
  letters, digits, `.`, `-`, `_`, `+` and `@`. D-Bus service
  files and widget or card modules are linked without that name filter. Files under `singularity/machines` are
  exported only from that directory's own root and only when the name ends in
  `.machine`.
- Schema candidates over 1 MiB, unreadable files, XML parse errors and schemas
  outside the app are skipped rather than refused at bundle verification.
  Schema, enum and flags IDs must equal the app ID or start with it followed by
  a dot. Paths must be under the path derived from that ID, and `extends` and
  `list-of` references must also be owned. Accepted files are compiled together,
  and a compiler failure is reported.
- `share/sxi/requires` is read as at most 4,096 bytes and accepts up to eight
  distinct framework IDs. Blank and repeated lines are ignored. An invalid name
  or a ninth distinct ID fails installation. A requirement that is not already
  installed must be offered as category `Framework` by the same source. A
  framework already installed is accepted when the registry marks it as a
  framework, without rechecking its source or category. A framework cannot
  require another framework.

## 5. Service review states

These are the only implemented transitions.

| From | Event | To | Authority and checks |
| --- | --- | --- | --- |
| Draft | Submit | Submitted | Enrolled publisher with `publish` permission and a strong sign-in |
| Submitted | Claim | InReview | Configured reviewer who has no role in the app's team |
| InReview | Approve | Approved | Configured reviewer who has no role in the app's team |
| Submitted or InReview | Reject | Rejected | Same reviewer rule, plus a required reason of at most 4,000 bytes |
| Approved | Release | Released | Enrolled publisher with `publish` permission, a strong sign-in and a valid rollout |
| Draft, Submitted, InReview, Approved or Released | Withdraw | Withdrawn | Enrolled publisher with `publish` permission |

Submission stores reviewer notes of at most 4,000 bytes and an optional minimum
system build. The submission check for that build accepts 4 to 12 bytes: two
digits, one uppercase ASCII letter, then one or more digits. The collection
index is stricter, at exactly six characters: two digits, `A`, then three
digits, so a value accepted at submission can fail when the collection is
published. See
[Updates and versions](/developer/distribute/updates-and-versions/).

Claiming records the reviewer and rejecting records the reason. Both are
second, best-effort writes whose error is discarded; the state transition
itself is already stored. The queue contains Submitted and InReview builds.
Rejected and Withdrawn are final; a replacement needs a new, higher sequence.

The routes do not restrict approval or rejection to the reviewer who claimed
the build. State changes and collection publication are separate writes, not
one atomic transaction. Publication updates the ten stable bucket collections
`stable/b0` to `stable/b9` one after another, after the build state is saved,
and reading the stored image at publication is limited to 268,435,456 bytes
(256 MiB). After an error, inspect the stored build state and every stable
bucket before retrying.

Release accepts 10 to 100 percent in steps of ten and publishes the stable
bucket collections. Changing the rollout of a build requires an enrolled
publisher with `publish` permission, a strong sign-in and a build in the
Released state. Assigning a build to a beta group requires an enrolled
publisher with `publish` permission, an existing group and a build whose state
is not Rejected or Withdrawn. See
[Updates and versions](/developer/distribute/updates-and-versions/)
for the bucket rule and its limits.

## 6. Store policy for the first version

Apps are free. A team can store an HTTP or HTTPS donation address in the
developer account. The current Store publication path does not include that
address, so the Store does not show it on the app. Publishers can link to their
donation page from the app and its homepage. The developer service does not
process payments. See [Pricing and payments](/developer/distribute/pricing/).

## 7. Rules not enforced or not published

The current source does not implement the following checks. They must not be
presented as review guarantees.

- **No app execution or content scan.** Upload, review and packing do not run
  the app. There is no malware scan, privacy review, spam or copy detection,
  copyright check, functionality test, accessibility test or licence scan.
- **No metadata re-review.** Updating Store metadata does not create a review
  or immediately republish stable collections. A later publishing action uses
  the then-current metadata.
- **No donation link publication.** The service stores the team address but the
  current collection publication path does not pass it to the Store.
- **No revocation recheck at later service transitions.** The service checks
  the key and revocation epoch at upload, not again at submit, approve, release,
  rollout or beta assignment.
- **No complete device revocation delivery in this daemon.** The trust package
  can apply signed revocation statements, but this `sxid` source does not fetch
  or apply the Store's `revocations.cose`. It also does not recheck revocation
  at app launch. A manifest has an epoch, not a trusted signing time, so the
  verifier does not independently compare signing time with revocation time.
- **No launch confinement.** Requested `grants`, `portals` and state
  capabilities are validated as declarations but not enforced. The app runs
  with the rights of the user who starts it.
- **No health or state migration.** Health checks, state snapshots, schema
  migration and automatic rollback after a bad update are not implemented.
  Registered extensions have no effect.
- **No automatic rollout policy.** Rollout can be raised or lowered. There is
  no health-based pause or automatic recall, and the service does not assign a
  device to a bucket.
- **No beta recall on a state change.** Assigning a beta build does not repeat
  upload verification. Rejecting or withdrawing that build does not rebuild an
  existing beta collection.
- **No published policy decisions.** Content and privacy rules, brand
  permission, legal texts, account opening and appeals are not established by
  these state transitions.

Reviewers work in the [review queue](/developer/account/review/) when reviewer
access is opened. Until the missing policies are published, an approval means
only that the implemented state transition occurred.
