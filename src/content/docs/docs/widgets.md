---
title: Widgets
description: Build a widget for the Sinty Desktop overview.
---

Widgets are surfaces shown in the overview, sized to a grid. They come from two
places: a small set ships built in, in the `singularity-widgets` repository, and
apps or plugins can provide their own.

## What a widget is

A widget is a provider and the instances it builds. The provider has an id, a
name, an icon and the grid sizes it supports. For each placement it creates a
[sit](/docs/sit/) widget. The module that holds it is a shared library written in [Foundation](https://lang.foundation), a compiled programming language.

## Hello, widget

`foundation.package`:

```txt
format foundation.package/v1
name hellowidget
version 0.1.0
language 1
native_library c
native_name hello_widget
target linux
source src
dependency sit ^1.0.0 registry foundation
dependency sinty ^0.2.6 registry foundation
dependency sinty.collections ^0.1.2 registry foundation
```

`src/widget.fn`:

```rust
package hellowidget

import sinty
import sinty.collections as col
import sit

@threadlocal
var kept Option<sinty.OverviewWidgetProvider> = .None

extern c fn ModuleAbi() u32 as sinty_module_abi { 1 }

extern c fn WidgetEntry() String as hello_widget_new {
    var sizes = col.NewVec<sinty.WidgetSize>()
    sizes.Push(sinty.NewWidgetSize(1, 1))
    sizes.Push(sinty.NewWidgetSize(2, 1))
    const provider = sinty.NewOverviewWidgetProvider("hello", "dev.example.hello", "Hello", "face-smile-symbolic", sizes, create, forget, configure)
    kept.Edit(fn(&held Option<sinty.OverviewWidgetProvider>) void capture(provider) { held = .Some(provider.Clone()) })
    sinty.OverviewWidgetProviderHandle(provider)
}

fn create(_instance String, _size sinty.WidgetSize, $_config Option<sinty.Variant>) sit.WidgetRef {
    const card = sit.NewBox(.Vertical, 8)
    card.AddCssClass("overview-widget-card")
    card.Append(sit.NewLabel("Hello, Sinty Desktop"))
    card.AsWidget()
}

fn forget(_instance String) void {}

fn configure(_instance String) bool { false }
```

`sinty_module_abi` returns the version of the module interface, which is 1. The
desktop checks it before it calls anything else, and refuses a module built for a
different version of the toolkit.

## Shipping it

You need the Foundation SDK 1.7.1 or later, `clang`, and the desktop installed, because the
module links the same toolkit the desktop uses. Its libraries are in
`/usr/lib/singularity/lib`.

Get the sources of the toolkit and point your project at them, once:

```sh
git clone https://github.com/singularityos-lab/sit toolkit/sit
git -C toolkit/sit checkout bb0cd95
git clone https://github.com/singularityos-lab/libsinty toolkit/libsinty
git -C toolkit/libsinty checkout 601addc
python3 toolkit/libsinty/scripts/link-toolkit.py toolkit toolkit
python3 toolkit/libsinty/scripts/link-toolkit.py toolkit hellowidget
```

The two commits must be the ones your desktop was built from. They are listed as
`toolkit` in
[`components.json`](https://github.com/singularityos-lab/packaging/blob/main/build/components.json).

Then build:

```sh
cd hellowidget
foundation package update . --compiler "$(command -v foundationc)"
export LIBRARY_PATH=/usr/lib/singularity/lib
foundationc build-library . -o build --kind shared --abi fn \
    --library-path /usr/lib/singularity/lib
```

`build/lib` now holds `libhellowidget.so` and `libfoundation-runtime.so.` followed by a
long number. Copy both, next to the `.widget` file.

A `.widget` file next to it tells the desktop what to open:

```ini
[Widget]
Id=hello
ProviderId=dev.example.hello
Name=Hello
IconName=face-smile-symbolic
Sizes=1x1;2x1
Module=libhellowidget.so
ModuleSymbol=hello_widget_new
```

`ModuleSymbol` is the function that returns the provider.

## From an app

An app can ship its widget, so installing the app brings the widget too. Tasks,
Calculator, Clock and System Monitor do this from a `widget` directory in their
repository.
