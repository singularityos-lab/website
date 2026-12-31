---
title: sit.peas
description: Public Foundation API of sit.peas, generated from the .fn sources.
sidebar:
  order: 5
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

The sit.peas package is a current Foundation binding of libpeas-2 for plugins and .plugin metadata. Vala and libsingularity belong to the previous stack; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/peas).

## Types

### `Engine`

Holds one reference to a native Engine.

```foundation
struct Engine
```

Implements: `IsEngine`.

#### Methods

##### `IsNull`

Tells that the wrapper holds no instance.

```foundation
fn IsNull(self) bool
```

##### `Pointer`

Returns the native instance.

SAFETY: the pointer is valid while this wrapper is alive.

```foundation
fn Pointer(self) *void
```

### `ExtensionBase`

Holds one reference to a native ExtensionBase.

```foundation
struct ExtensionBase
```

Implements: `IsExtensionBase`.

#### Methods

##### `IsNull`

Tells that the wrapper holds no instance.

```foundation
fn IsNull(self) bool
```

##### `Pointer`

Returns the native instance.

SAFETY: the pointer is valid while this wrapper is alive.

```foundation
fn Pointer(self) *void
```

### `ExtensionSet`

Holds one reference to a native ExtensionSet.

```foundation
struct ExtensionSet
```

Implements: `IsExtensionSet`.

#### Methods

##### `IsNull`

Tells that the wrapper holds no instance.

```foundation
fn IsNull(self) bool
```

##### `Pointer`

Returns the native instance.

SAFETY: the pointer is valid while this wrapper is alive.

```foundation
fn Pointer(self) *void
```

### `ObjectModule`

Holds one reference to a native ObjectModule.

```foundation
struct ObjectModule
```

Implements: `IsObjectModule`.

#### Methods

##### `IsNull`

Tells that the wrapper holds no instance.

```foundation
fn IsNull(self) bool
```

##### `Pointer`

Returns the native instance.

SAFETY: the pointer is valid while this wrapper is alive.

```foundation
fn Pointer(self) *void
```

### `PluginInfo`

Holds one reference to a native PluginInfo.

```foundation
struct PluginInfo
```

Implements: `IsPluginInfo`.

#### Methods

##### `IsNull`

Tells that the wrapper holds no instance.

```foundation
fn IsNull(self) bool
```

##### `Pointer`

Returns the native instance.

SAFETY: the pointer is valid while this wrapper is alive.

```foundation
fn Pointer(self) *void
```

## Contracts

### `IsEngine`

The #PeasEngine is the object which manages the plugins.

```foundation
contract IsEngine
```

Extends: `gobject.IsObject`, `gio.IsListModel`.

#### Methods

##### `AddSearchPath`

Appends a search path to the list of paths where to look for plugins.

```foundation
fn AddSearchPath(self, moduleDir String, dataDir String) void
```

##### `ConnectLoadPlugin`

The load-plugin signal is emitted when a plugin is being loaded.

```foundation
fn ConnectLoadPlugin(self, $handler fn(PluginInfo) void) u64
```

##### `ConnectUnloadPlugin`

The unload-plugin signal is emitted when a plugin is being unloaded.

```foundation
fn ConnectUnloadPlugin(self, $handler fn(PluginInfo) void) u64
```

##### `CreateExtensionWithProperties`

If the plugin identified by @info implements the @extension_type, then
this function will return a new instance of this implementation.

```foundation
fn CreateExtensionWithProperties(self, info IsPluginInfo, extensionType usize, propNames [String], propValues [gobject.Value]) gobject.Object
```

##### `DupLoadedPlugins`

Returns the list of the names of all the loaded plugins.

```foundation
fn DupLoadedPlugins(self) own collections.List<String>
```

##### `EnableLoader`

Enable a loader, enables a loader for plugins.

```foundation
fn EnableLoader(self, loaderName String) void
```

##### `GarbageCollect`

Triggers garbage collection on all the loaders currently owned by the
#PeasEngine.

```foundation
fn GarbageCollect(self) void
```

##### `GetPluginInfo`

Gets the [class@PluginInfo] corresponding with @plugin_name, or null if
@plugin_name was not found.

```foundation
fn GetPluginInfo(self, pluginName String) PluginInfo
```

##### `LoadPlugin`

Loads the plugin corresponding to @info if it's not currently loaded.

```foundation
fn LoadPlugin(self, info IsPluginInfo) bool
```

##### `ProvidesExtension`

Returns if @info provides an extension for @extension_type.

```foundation
fn ProvidesExtension(self, info IsPluginInfo, extensionType usize) bool
```

##### `RescanPlugins`

Rescan all the registered directories to find new or updated plugins.

```foundation
fn RescanPlugins(self) void
```

##### `SetLoadedPlugins`

Sets the list of loaded plugins for @engine.

```foundation
fn SetLoadedPlugins(self, pluginNames [String]) void
```

##### `UnloadPlugin`

Unloads the plugin corresponding to @info.

```foundation
fn UnloadPlugin(self, info IsPluginInfo) bool
```

### `IsExtensionBase`

Base class for C extensions.

```foundation
contract IsExtensionBase
```

Extends: `gobject.IsObject`.

#### Methods

##### `GetDataDir`

Get the path of the directory where the plugin should look for its data
files.

```foundation
fn GetDataDir(self) String
```

##### `GetPluginInfo`

Get information relative to @extbase.

```foundation
fn GetPluginInfo(self) PluginInfo
```

### `IsExtensionSet`

Proxy for a set of extensions of the same type.

```foundation
contract IsExtensionSet
```

Extends: `gobject.IsObject`, `gio.IsListModel`.

#### Methods

##### `ConnectExtensionAdded`

Emitted when a new extension has been added to the #PeasExtensionSet.

```foundation
fn ConnectExtensionAdded(self, $handler fn(PluginInfo, gobject.Object) void) u64
```

##### `ConnectExtensionRemoved`

Emitted when a new extension is about to be removed from the
#PeasExtensionSet.

```foundation
fn ConnectExtensionRemoved(self, $handler fn(PluginInfo, gobject.Object) void) u64
```

##### `Foreach`

Calls @func for each [class@GObject.Object].

```foundation
fn Foreach(self, $func fn(ExtensionSet, PluginInfo, gobject.Object) void) void
```

##### `GetExtension`

Returns the [class@GObject.Object] object corresponding to @info.

```foundation
fn GetExtension(self, info IsPluginInfo) Option<gobject.Object>
```

### `IsObjectModule`

Type module which allows extension registration.

```foundation
contract IsObjectModule
```

#### Methods

##### `Pointer`

Returns the native instance.

```foundation
fn Pointer(self) *void
```

##### `RegisterExtensionType`

Register @impl_type as an extension which implements @extension_type.

```foundation
fn RegisterExtensionType(self, extenType usize, implType usize) void
```

### `IsPluginInfo`

A #PeasPluginInfo contains all the information available about a plugin.

```foundation
contract IsPluginInfo
```

Extends: `gobject.IsObject`.

#### Methods

##### `GetAuthors`

Gets a null-terminated array of strings with the authors of the plugin.

```foundation
fn GetAuthors(self) own collections.List<String>
```

##### `GetCopyright`

Gets the copyright of the plugin.

```foundation
fn GetCopyright(self) String
```

##### `GetDataDir`

Gets the data dir of the plugin.

```foundation
fn GetDataDir(self) String
```

##### `GetDependencies`

Gets the dependencies of the plugin.

```foundation
fn GetDependencies(self) own collections.List<String>
```

##### `GetDescription`

Gets the description of the plugin.

```foundation
fn GetDescription(self) String
```

##### `GetExternalData`

Gets external data specified for the plugin.

```foundation
fn GetExternalData(self, key String) String
```

##### `GetHelpUri`

Gets the help URI of the plugin.

```foundation
fn GetHelpUri(self) String
```

##### `GetIconName`

Gets the icon name of the plugin.

```foundation
fn GetIconName(self) String
```

##### `GetModuleDir`

Gets the module directory.

```foundation
fn GetModuleDir(self) String
```

##### `GetModuleName`

Gets the module name.

```foundation
fn GetModuleName(self) String
```

##### `GetName`

Gets the name of the plugin.

```foundation
fn GetName(self) String
```

##### `GetSettings`

Creates a new [class@Gio.Settings] for the given @schema_id and if
gschemas.compiled is not in the module directory an attempt will be made
to create it.

```foundation
fn GetSettings(self, schemaId String) Option<gio.Settings>
```

##### `GetVersion`

Gets the version of the plugin.

```foundation
fn GetVersion(self) String
```

##### `GetWebsite`

Gets the website of the plugin.

```foundation
fn GetWebsite(self) String
```

##### `HasDependency`

Check if the plugin depends on another plugin.

```foundation
fn HasDependency(self, moduleName String) bool
```

##### `IsAvailable`

Check if the plugin is available.

```foundation
fn IsAvailable(self) Result<bool, glib.Error>
```

##### `IsBuiltin`

Check if the plugin is a builtin plugin.

```foundation
fn IsBuiltin(self) bool
```

##### `IsHidden`

Check if the plugin is a hidden plugin.

```foundation
fn IsHidden(self) bool
```

##### `IsLoaded`

Check if the plugin is loaded.

```foundation
fn IsLoaded(self) bool
```

##### `LoadResource`

Loads the resource using peas_plugin_info_get_resource() and registers
it.

```foundation
fn LoadResource(self, filename String) Result<void, glib.Error>
```

## Enums

### `PluginInfoError`

These identify the various errors that can occur while loading a plugin.

```foundation
enum PluginInfoError
```

#### Variants

##### `LoadingFailed`

The LoadingFailed value.

```foundation
LoadingFailed
```

##### `LoaderNotFound`

The LoaderNotFound value.

```foundation
LoaderNotFound
```

##### `DepNotFound`

The DepNotFound value.

```foundation
DepNotFound
```

##### `DepLoadingFailed`

The DepLoadingFailed value.

```foundation
DepLoadingFailed
```

## Functions

### `EngineFrom`

Wraps a native Engine, taking its reference when full.

SAFETY: the pointer must be a live Engine instance.

```foundation
fn EngineFrom(pointer *void, full bool) Engine
```

### `EngineFromNullable`

Wraps a borrowed native Engine that may be null.

A null pointer gives a wrapper whose IsNull answers true.

SAFETY: the pointer must be null or a live Engine.

```foundation
fn EngineFromNullable(pointer *void) Engine
```

### `EngineFromOptional`

Wraps a native Engine that may be null.

SAFETY: the pointer must be null or a live Engine.

```foundation
fn EngineFromOptional(pointer *void, full bool) Option<Engine>
```

### `EngineGetDefault`

Return the existing instance of #PeasEngine or a subclass of it.

```foundation
fn EngineGetDefault() Engine
```

### `EngineType`

Returns the registered type of Engine.

```foundation
fn EngineType() usize
```

### `ExtensionBaseFrom`

Wraps a native ExtensionBase, taking its reference when full.

SAFETY: the pointer must be a live ExtensionBase instance.

```foundation
fn ExtensionBaseFrom(pointer *void, full bool) ExtensionBase
```

### `ExtensionBaseFromNullable`

Wraps a borrowed native ExtensionBase that may be null.

A null pointer gives a wrapper whose IsNull answers true.

SAFETY: the pointer must be null or a live ExtensionBase.

```foundation
fn ExtensionBaseFromNullable(pointer *void) ExtensionBase
```

### `ExtensionBaseFromOptional`

Wraps a native ExtensionBase that may be null.

SAFETY: the pointer must be null or a live ExtensionBase.

```foundation
fn ExtensionBaseFromOptional(pointer *void, full bool) Option<ExtensionBase>
```

### `ExtensionBaseType`

Returns the registered type of ExtensionBase.

```foundation
fn ExtensionBaseType() usize
```

### `ExtensionSetFrom`

Wraps a native ExtensionSet, taking its reference when full.

SAFETY: the pointer must be a live ExtensionSet instance.

```foundation
fn ExtensionSetFrom(pointer *void, full bool) ExtensionSet
```

### `ExtensionSetFromNullable`

Wraps a borrowed native ExtensionSet that may be null.

A null pointer gives a wrapper whose IsNull answers true.

SAFETY: the pointer must be null or a live ExtensionSet.

```foundation
fn ExtensionSetFromNullable(pointer *void) ExtensionSet
```

### `ExtensionSetFromOptional`

Wraps a native ExtensionSet that may be null.

SAFETY: the pointer must be null or a live ExtensionSet.

```foundation
fn ExtensionSetFromOptional(pointer *void, full bool) Option<ExtensionSet>
```

### `ExtensionSetType`

Returns the registered type of ExtensionSet.

```foundation
fn ExtensionSetType() usize
```

### `NewEngine`

Return a new instance of #PeasEngine.

```foundation
fn NewEngine() Engine
```

### `NewEngineWithNonglobalLoaders`

Return a new instance of #PeasEngine which will use non-global plugin loaders
instead of the default global ones.

```foundation
fn NewEngineWithNonglobalLoaders() Engine
```

### `NewExtensionSetWithProperties`

Create a new #PeasExtensionSet for the @exten_type extension type.

```foundation
fn NewExtensionSetWithProperties(engine IsEngine, extenType usize, propNames [String], propValues [gobject.Value]) ExtensionSet
```

### `ObjectModuleFrom`

Wraps a native ObjectModule, taking its reference when full.

SAFETY: the pointer must be a live ObjectModule instance.

```foundation
fn ObjectModuleFrom(pointer *void, full bool) ObjectModule
```

### `ObjectModuleFromNullable`

Wraps a borrowed native ObjectModule that may be null.

A null pointer gives a wrapper whose IsNull answers true.

SAFETY: the pointer must be null or a live ObjectModule.

```foundation
fn ObjectModuleFromNullable(pointer *void) ObjectModule
```

### `ObjectModuleFromOptional`

Wraps a native ObjectModule that may be null.

SAFETY: the pointer must be null or a live ObjectModule.

```foundation
fn ObjectModuleFromOptional(pointer *void, full bool) Option<ObjectModule>
```

### `ObjectModuleType`

Returns the registered type of ObjectModule.

```foundation
fn ObjectModuleType() usize
```

### `PluginInfoErrorFrom`

Returns the PluginInfoError for a native value.

```foundation
fn PluginInfoErrorFrom(value i32) PluginInfoError
```

### `PluginInfoErrorValue`

Returns the native value of a PluginInfoError.

```foundation
fn PluginInfoErrorValue(value PluginInfoError) i32
```

### `PluginInfoFrom`

Wraps a native PluginInfo, taking its reference when full.

SAFETY: the pointer must be a live PluginInfo instance.

```foundation
fn PluginInfoFrom(pointer *void, full bool) PluginInfo
```

### `PluginInfoFromNullable`

Wraps a borrowed native PluginInfo that may be null.

A null pointer gives a wrapper whose IsNull answers true.

SAFETY: the pointer must be null or a live PluginInfo.

```foundation
fn PluginInfoFromNullable(pointer *void) PluginInfo
```

### `PluginInfoFromOptional`

Wraps a native PluginInfo that may be null.

SAFETY: the pointer must be null or a live PluginInfo.

```foundation
fn PluginInfoFromOptional(pointer *void, full bool) Option<PluginInfo>
```

### `PluginInfoType`

Returns the registered type of PluginInfo.

```foundation
fn PluginInfoType() usize
```
