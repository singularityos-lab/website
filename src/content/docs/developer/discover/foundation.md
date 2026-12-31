---
title: Foundation
description: Foundation, the compiled language Sinty OS apps and services build on, its standard library, its application packages and the package registry.
sidebar:
  order: 10
---

Foundation is a compiled programming language. Services, routes, contracts and
workflows such as state machines are declarations in the source, checked by the
compiler, instead of metadata a framework reads at run time. It has no garbage
collector: ownership moves are visible at the call site and owned values are
destroyed at a known point.

Foundation has its own site, [lang.foundation](https://lang.foundation), and its
own repository, [mirkobrombin/foundation-lang](https://github.com/mirkobrombin/foundation-lang).
This page says where it fits in Sinty OS.

## Where Sinty OS uses it

- **Apps and the desktop framework.**
  [libsinty](https://github.com/singularityos-lab/libsinty) is the application
  and system framework for Foundation apps on the Sinty Desktop and Sinty
  OS, one library package per area: windows and widgets, collaboration,
  sharing, messaging and more. Apps build their interface with
  [SIT](https://github.com/singularityos-lab/sit), the Sinty Interface
  Toolkit, through its Foundation packages `sit`, `sit.display`, `sit.render`
  and `sit.gio`.
- **Services next to the OS.** Server-side services can use the application
  packages of the SDK: `foundation.web`, `auth`, `guard`, `validation`,
  `openapi` and the others listed in the
  [framework documentation](https://github.com/mirkobrombin/foundation-lang/tree/main/docs/framework).
- **Packages.** System interfaces have Foundation packages. The libsinty
  packages declare dependencies on `dbus`, `gvariant`, `keyfile` and others in
  their `foundation.package` manifests, resolved from the Foundation registry
  or by path from a sibling checkout, and sit publishes its own bindings the
  same way.

## Writing a Sinty app

A Sinty app uses libsinty for the application model and system services,
and SIT for its interface. The published libsinty package provides `Start` for
the runtime, `NewApplication` and `RunApplication` for the application lifecycle,
and `NewAppWindow` for the application window. For a complete window and SXI
package, start with [Build your first app](/developer/develop/first-app/).

The previous application stack was Vala with GTK 4 against libsingularity,
with vetro for interface files. Those technologies remain only for migrating
existing apps. New apps do not start there. The `.plugin` metadata format is
still used: `sit.peas` is a current Foundation binding of libpeas-2, and the
libsinty `sinty.plugins` package reads plugin metadata through it.

`foundation.ui` exists in the SDK, with an optional SDL3 provider, but it is
not the toolkit a Sinty app builds on: apps use SIT and libsinty.

## The language in one example

This is the services example of the SDK. Its `foundation.package` manifest is:

```text
format foundation.package/v1
name example.services
version 1.0.0
sdk ^0.1.0
source src
```

The complete `src/main.fn` program is:

```foundation
package example.services

import foundation.actions
import foundation.di

@di.Scope(.Singleton)
service Greeter {
    prefix String

    ctor New($prefix String) {
        Greeter { prefix = prefix }
    }

    @actions.Name("greet")
    @actions.Key("ctrl+g")
    @actions.Policy("greet")
    action Greet(self, name String) String {
        self.prefix + name
    }
}

fn main() i32 {
    const application = BuildFoundationApplication("Hello, ")
    print(application.Greet("Foundation"))
    0
}
```

From the project directory, `foundation check .` checks the manifest and the
complete program with the public SDK.

`@actions.Name` is a typed attribute declared by a package, checked where it is
used, not a string a generator reads later. The compiler derives the
application host, with `BuildFoundationApplication` and one typed method per
action, from the same declarations.

## Compatibility

`language 1` is the current language level and its compatibility line. A
project that declares `language 1` is not tied to one compiler release; SDK
releases carry their own version numbers. See the
[compatibility contract](https://github.com/mirkobrombin/foundation-lang/blob/main/docs/compatibility.md).

## The registry

Foundation packages are published through the
[Foundation Registry](https://github.com/mirkobrombin/foundation-registry). A
package declares its dependencies in its `foundation.package` manifest, and
the compiler resolves them from the registry or by path.

## Next

- [Foundation SDK](/developer/develop/foundation-sdk/): install the compiler,
  the language server and the MCP server.
- [Foundation reference](/developer/develop/foundation-reference/): the standard
  library and the application packages.
