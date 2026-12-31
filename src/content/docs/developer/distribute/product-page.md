---
title: Product page
description: What the Store shows for an SXI app, where each field comes from in the collection index, and what a Flathub app shows instead.
sidebar:
  order: 2
---

## For an SXI app

The Store builds the page from the entry of your app in the collection index. A collection is a signed list of apps from one publisher, and its index is the file with their names, versions and descriptions.
You set the fields with `sxi index add`:

| On the page | Index field | `sxi index add` option |
| --- | --- | --- |
| Name | `name` | `-name` |
| One line summary | `summary` | `-summary` |
| Description | `description` | `-description` |
| Icon | `icon`, a URL | `-icon` |
| Version | `version` of the newest release | from the spec, through `sxi pack` |
| Developer | the name of the collection, or Singularity for the official one | set by the collection |
| Official badge | only for a collection whose source file is part of the system image | none |

The index also carries `categories`, `collections` (such as `essentials`),
`homepage` and `license`:

```bash
sxi index add -index index.json -pack pack.json \
  -url https://example.org/org.example.notes-4.sxi \
  -name Notes \
  -summary "Quick notes that follow you" \
  -description "Write, sort and find your notes." \
  -icon https://example.org/notes.svg \
  -categories Office \
  -homepage https://example.org/notes \
  -license GPL-3.0-or-later
```

### Current SXI limits

- **Screenshots.** The index has no field for them and the Store shows none for
  SXI apps.
- **Localisation.** Name, summary and description are one text each, in one
  language.
- **Per form factor content.** The page is the same on every device.

## For a Flathub app

The Store shows the icon, developer, summary, screenshots, description and the
permissions from Flathub's data, with ratings and reviews where Flathub has
them. Edit them in your app's AppStream metainfo, as Flathub documents in its
[MetaInfo guidelines](https://docs.flathub.org/docs/for-app-authors/metainfo-guidelines).
