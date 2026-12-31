---
title: Updates and versions
description: Version and sequence rules at each layer, scheduled updates, manual rollback, minimum system builds, and the collection-side rollout implemented by the developer service.
sidebar:
  order: 12
---

## Two numbers per build

| Field | Meaning | Implemented rule |
| --- | --- | --- |
| `version` | The release name shown to people | Nonempty UTF-8 text with NFC normalization, at most 128 bytes |
| `sequence` | The build number used for ordering | A nonzero unsigned 64-bit integer, with additional rules at each layer |

The system compares `sequence`, not `version`. The exact rule depends on where
the build is being considered.

| Layer | Sequence rule |
| --- | --- |
| `sxi index add` | The new release must be higher than every retained release of that app and architecture |
| Developer service upload | Higher than the latest stored build of the app, including Draft, Rejected and Withdrawn builds |
| Persistent trust history | A sequence below the highest accepted for that publisher and app is refused; this layer alone allows an equal sequence |
| Device install or automatic update | The candidate must be higher than the active release |
| Manual rollback | Switches to the previous image and is an explicit exception to update ordering |

A rejected or withdrawn service build still occupies its sequence. Upload the
replacement with a higher sequence rather than trying to reuse it.

## Publish an update to a collection

Pack the verified bundle, add the pack description to the index, and sign the
index with an `index` delegation.

```bash
sxi pack -roots roots -o notes-image.sxi notes.sxi > pack.json
sxi index add -index index.json -pack pack.json \
  -url https://example.org/notes-image.sxi -arch amd64 -name Notes
sxi index sign -index index.json -key index.key -certs index.certs -root root.pub
```

Every `add` and `remove` raises the index sequence. Index verification refuses
a sequence lower than the last one accepted from that source; an equal sequence
is allowed by that comparison.

`-keep` sets how many releases per architecture the index retains, two by
default. Adding a release can therefore remove older entries from the index
without removing them from devices.

Large images can be served in pieces. `-parts` lists URLs that follow `-url` in
order. The device concatenates all the pieces and checks the total size and
SHA-256 digest against the signed release.

## How updates reach devices

The daemon starts a refresh when it starts and then refreshes every six hours
by default. A failed refresh retries after 15 seconds, with exponential backoff
capped at the refresh interval. After a successful scheduled refresh, automatic
update is enabled by default.

For each installed app, the daemon selects the highest sequence that matches
the device architecture and minimum-system rule. It skips a candidate whose
sequence is not higher than the active release. It also skips an update that
would immediately undo a manual rollback when the rolled-back-from release is
still the previous image.

The D-Bus `Refresh` method refreshes collections but does not itself run that
automatic-update loop. Use `Install` to install or update on demand.

Installation checks the downloaded size and digest, rebuilds and checks the
verity tree, verifies the bundle in a read-only and noexec staging mount, and
matches the slot ID, app ID and sequence with the index. The manifest must have
a Linux entry for the device architecture. See
[App Review Guidelines](/developer/distribute/review-guidelines/) for the full
check list.

## Rollback and withdrawal

One previous image stays on disk. A person can go back to it from the Store or
with:

```bash
sxi rollback dev.example.notes
```

Rollback swaps the active and previous registry entries and mounts the existing
image. It does not download the image or run bundle verification again.
Automatic update does not immediately undo that choice, although a manual
install can select a newer release again.

Removing a release from an index does not uninstall it from devices. Withdrawing
a Released service build republishes the stable collections without that build,
but it does not recall the image or remove an installed copy. Ship a higher-sequence
fix for devices that need one.

## Minimum system build

A collection release can carry `min_os`. This is signed index metadata, not a
field in the app manifest. The developer service stores the value supplied at
submission and passes it to `sxi index add` when publishing.

The SXI index tool accepts exactly six characters: two digits, an uppercase
`A`, then three digits. Set `MIN_OS` to a build in that form before running the
command.

```bash
sxi index add -index index.json -pack pack.json \
  -url https://example.org/notes-image.sxi -arch amd64 -name Notes \
  -min-os "$MIN_OS"
```

The service submission route has a different, broader check: 4 to 12 bytes,
two digits, any uppercase ASCII letter, then one or more digits. Use the
stricter six-character SXI form. A value accepted at submission can otherwise
fail when the collection is published.

The device selects the highest compatible release. If the newest release needs
a newer system, an older compatible release can remain selected. Two limits are
present in the current code:

- the comparison is lexicographic after validating the build format;
- an absent or invalid device build identifier is treated as compatible rather
  than blocked.

Once a release has `-min-os`, sign the index into a directory:

```bash
sxi index sign -index index.json -key index.key -certs index.certs \
  -root root.pub -o public/
```

This writes `index2.json` with every release and `index.json` without releases
that name a minimum. Apps left without releases are omitted from the legacy
file. The current daemon tries `index2.json` first and falls back to
`index.json` when the first file is not found.

## Phased releases in the developer service

SXI itself has no phased release. Every client that refreshes the same collection
sees the same signed index.

The developer service adds collection-side rollout, but the account is **not
open**. Its implementation has ten stable collections, `stable/b0` through
`stable/b9`.

- An Approved build can be released with a share from 10 to 100 percent, in
  steps of ten.
- A build is included in bucket `bN` when its rollout percentage is greater
  than `N * 10`. For example, 10 percent includes `b0`, and 20 percent includes
  `b0` and `b1`.
- Changing rollout accepts the same range and can raise or lower the share.
- Collection refreshes use the default retention of two releases per
  architecture among the released builds selected for that bucket.
- Withdrawing a Released build republishes these collections without it.

The service signs the collections; it does not assign a device to a bucket in
this source. There is also no health-based pause, automatic recall or automatic
rollback. For testing before stable review, see
[Beta testing](/developer/distribute/beta/).
