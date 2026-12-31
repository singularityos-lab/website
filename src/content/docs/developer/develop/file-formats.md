---
title: File formats
description: The files an app or an extension ships to plug into Sinty OS and Sinty Desktop, where each one goes and where its full description lives.
sidebar:
  order: 31
---

Most of what an app declares about itself uses the formats every Linux desktop
reads: a desktop entry, a GSettings schema, icons in the hicolor theme. Sinty Desktop
adds its own files for packaging, as SXI, and for plugging into the system.

## Formats you already know

| File | Used for |
| --- | --- |
| `<app-id>.desktop` | the app's name, icon and command. At install `sxid`, the service that installs SXI apps, rewrites `Exec` to the entry image inside the read-only mount, adds `X-SXI-Application` with the app id and sets `Icon` when the spec lists one. The `X-Sinty-FormFactors` key declares the form factors the app is made for |
| `<schema>.gschema.xml` | the app's settings, compiled at install into `/run/sxi/share/glib-2.0/schemas`. Each schema, enum and flags ID must be the app id or start with it, and each path must sit under the path made from the app id |
| hicolor icons | the app icon. An SVG listed in the spec is linked into the hicolor theme under `/run/sxi/share/icons` at install |

## Sinty Desktop and Sinty Desktop formats

| File | What it is | Where it goes | Described in |
| --- | --- | --- | --- |
| `Name.sxi/` | the SXI bundle: `SXI/Manifest.cbor`, `SXI/Signatures/Manifest.cose`, `SXI/Signatures/Publisher.certs`, the entry images such as `Images/amd64/main`, `Resources/`, `Icons/` | built by `sxi build` from a payload directory | [sinty-sxi](https://github.com/singularityos-lab/sinty-sxi) |
| spec, JSON | id, name, version, sequence, the entries per architecture and personality, resources, icons, grants, portals | the source tree, read by `sxi build -spec` | [cmd/sxi](https://github.com/singularityos-lab/sinty-sxi/tree/main/cmd/sxi) |
| `.sxi` | the signed bundle packed as a reproducible erofs image with its dm-verity hash tree | a collection, written by `sxi pack` | [sinty-sxi](https://github.com/singularityos-lab/sinty-sxi) |
| `index.json`, `index.json.cose`, `index.certs` | a signed collection of SXI apps | one web address | [sinty-sxi](https://github.com/singularityos-lab/sinty-sxi) |
| source, JSON | a collection the system installs from, with an `official` mark | `/usr/share/sinty/sxi/sources.d` and `/etc/sinty/sxi/sources.d` | [Developing in Sinty OS](/developer/develop/developing-in-sinty/) |
| `share/sxi/requires` | the frameworks an app loads, one identifier per line, at most eight | the payload | [sinty-sxi](https://github.com/singularityos-lab/sinty-sxi) |
| `<app-id>.json` | the app's settings panel, described below | `singularity/app-settings` in a data folder | [appsettings.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/appsettings.fn) |
| share target `.ini` | an entry in the share sheet | `singularity/share-targets` | [sharetarget.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/sharetarget.fn) |
| file action `.ini` | an action on files of a type | `singularity/files-actions` | [fileactions.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/fileactions.fn) |
| search provider | results in the desktop search | `singularity/search-providers` | [search.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/search.fn) |
| widget | a widget for the overview | `singularity/widgets` | [overviewwidgetregistry.fn](https://github.com/singularityos-lab/libsinty/blob/main/sinty/src/overviewwidgetregistry.fn) |
| app plugin | a plugin of one app, from the signed plugin catalog | `singularity/app-plugins` | the [plugins](https://github.com/singularityos-lab/libsinty/tree/main/plugins) package |
| shell plugin | an extension of the shell | the [shellplugins](https://github.com/singularityos-lab/libsinty/tree/main/shellplugins) package | the package sources |

The previous application stack authored interfaces in vetro, GTK Builder `.ui`
files and libpeas `.plugin` manifests. The current stack is Foundation with sit
and libsinty.

## Examples

A share target, in `singularity/share-targets/add-to-notes.ini`. The group is
`Share Target`; `Accepts` lists `files`, `uris` and `text`, and the target needs
`AppId` or `Exec`:

```ini
[Share Target]
Name=Add to Notes
Icon=org.example.notes
AppId=org.example.notes
Accepts=text;uris
TextAction=add-text
```

A file action, in `singularity/files-actions`. The group is `Files Action`,
`Name` is required, and the action needs `AppId` or `Exec`:

```ini
[Files Action]
Name=Open in Notes
Icon=org.example.notes
AppId=org.example.notes
MimeTypes=text/plain;text/markdown;
```

An app settings descriptor, in `singularity/app-settings/org.example.notes.json`.
The root object holds `schema-id` and a `settings` array; each item names its
`key`, `label` and `widget`, and can carry `options` with `id`, `label` and
`subtitle`:

```json
{
  "schema-id": "org.example.notes",
  "settings": [
    {
      "key": "toolbar-style",
      "label": "Toolbar Style",
      "type": "string",
      "widget": "combo",
      "options": [
        { "id": "compact", "label": "Compact" },
        { "id": "expanded", "label": "Expanded" }
      ]
    }
  ]
}
```

The SXI spec of [Build your first app](/developer/develop/first-app/):

```json
{
  "id": "org.example.first-app",
  "name": "First App",
  "version": "0.1.0",
  "sequence": 1,
  "entries": [
    { "arch": "amd64", "image": "Images/amd64/main", "personality": "linux" }
  ],
  "resources": [],
  "icons": [],
  "grants": [],
  "portals": []
}
```

## Packaging

An SXI app keeps these files in the `share` directory of its payload. When it
installs, the system links them into `/run/sxi/share`, after the system data
directories, so an app can never replace a system file. The linked directories
are `icons`, `singularity/search-providers`, `singularity/app-settings`,
`singularity/capabilities`, `singularity/share-targets`,
`singularity/files-actions`, `singularity/widgets`, `singularity/cards`,
`singularity/machines` and `singularity/help`, plus D-Bus services from
`share/dbus-1/services` when the name they activate belongs to the app. See
[Developing in Sinty OS](/developer/develop/developing-in-sinty/) and
[How apps reach users](/developer/distribute/how-apps-reach-users/).
