---
title: Plugins
description: Extend Sinty Desktop with plugins.
---

Plugins extend the desktop at runtime. They are loaded from a
`.plugin` manifest and can add panel widgets, dock items, overview widgets, search
results, and more.

## Anatomy of a plugin

A plugin is a shared library and a `.plugin` manifest in the same directory:

```ini
[Plugin]
Module=hello
Name=Hello
Description=A minimal plugin to copy from.
Authors=Your Name
Website=https://sinty.dev
Builtin=false
```

`Module=hello` opens `libhello.so` and calls `singularity_hello_plugin`. Dashes in
the module name become underscores in the function name.

## Hello, plugin

The entry returns a `ShellPlugin` made of an `Activate` and a `Deactivate`
function. Both receive the `PluginContext`, which is how a plugin reaches the
shell. This one adds a button to the panel.

`foundation.package`:

```txt
format foundation.package/v1
name hello
version 0.1.0
language 1
native_library c
native_name hello
target linux
source src
dependency sit ^1.0.0 registry foundation
dependency sinty.shellplugins ^0.1.1 registry foundation
```

`src/plugin.fn`:

```rust
package hello

import sinty.shellplugins as shellplugins
import sit

@threadlocal
var button Option<sit.Button> = .None

extern c fn ModuleAbi() u32 as sinty_module_abi { 1 }

extern c fn PluginEntry() String as singularity_hello_plugin {
    shellplugins.NewShellPlugin(shellplugins.ShellPluginActions {
        Activate = show
        Deactivate = hide
        SettingsWidget = shellplugins.NoSettings
    }).Handle()
}

fn show(context shellplugins.PluginContext) void {
    const made = sit.NewButtonFromIconName("face-smile-symbolic")
    made.SetTooltipText("Hello")
    context.AddPanelWidget(made, .End)
    button.Edit(fn(&kept Option<sit.Button>) void capture($made) { kept = .Some($made) })
}

fn hide(context shellplugins.PluginContext) void {
    button.Edit(fn(&kept Option<sit.Button>) void capture(context) {
        match kept {
            Some(made): { context.RemovePanelWidget(made) }
            None: {}
        }
        kept = .None
    })
}
```

## Build it

Plugins are written in [Foundation](https://lang.foundation), a compiled programming language. You need its SDK 1.7.1 or later, `clang`, and the desktop installed, because the
module links the same toolkit the desktop uses. Its libraries are in
`/usr/lib/singularity/lib`.

Get the sources of the toolkit and point your project at them, once:

```sh
git clone https://github.com/singularityos-lab/sit toolkit/sit
git -C toolkit/sit checkout bb0cd95
git clone https://github.com/singularityos-lab/libsinty toolkit/libsinty
git -C toolkit/libsinty checkout 601addc
python3 toolkit/libsinty/scripts/link-toolkit.py toolkit toolkit
python3 toolkit/libsinty/scripts/link-toolkit.py toolkit hello
```

The two commits must be the ones your desktop was built from. They are listed as
`toolkit` in
[`components.json`](https://github.com/singularityos-lab/packaging/blob/main/build/components.json).

Then build:

```sh
cd hello
foundation package update . --compiler "$(command -v foundationc)"
export LIBRARY_PATH=/usr/lib/singularity/lib
foundationc build-library . -o build --kind shared --abi fn \
    --library-path /usr/lib/singularity/lib
```

`build/lib` now holds `libhello.so` and `libfoundation-runtime.so.` followed by a
long number. Copy both, next to the `.plugin` manifest.

## What a plugin can do: the contracts

`PluginContext` and a set of extension points are the
[contracts](/docs/contracts/): the stable, public surface a plugin builds against,
so it never has to reach into the shell's private internals. Beyond adding panel
widgets, a plugin can implement:

- `DockItemExtension` to enrich a dock item, the way the bundled media, messaging,
  and download plugins do. See [the dock](/docs/dock/).
- `DockContextMenuProvider` to add entries to a dock item's menu.
- `OverviewWidgetProvider` to provide [widgets](/docs/widgets/).
- A search provider to add results to the overview search. See
  [Search providers](/docs/search-providers/).
- `ShellSurfaceProvider` to replace a whole shell surface, such as the dock.

## Where plugins live

The shell scans, in order, the system prefix (`share/singularity/plugins`) and the
per-user directory (`~/.local/share/singularity/plugins`), so user-installed
plugins sit alongside the built-in ones.

## Enabling a plugin

The easy way is graphical: the settings have a Plugins page where you turn plugins
on and off with a switch. That is the `dev.sinty.desktop`
`enabled-plugins` key, so you can script it too. Several dock plugins ship enabled
by default.

## Start from an example

The plugins repository is full of working plugins to copy, from the simple
`example-dock` to the media, messaging, and download dock items.
