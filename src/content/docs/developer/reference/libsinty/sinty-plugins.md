---
title: sinty.plugins
description: Public Foundation API of sinty.plugins, generated from the .fn sources.
sidebar:
  order: 37
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/plugins).

## Types

### `CardFactory`

Holds a resident card module's widget constructor.

```foundation
struct CardFactory
```

#### Methods

##### `Build`

Builds an owned card widget for an intent and its result.

SAFETY: Use a factory loaded from a resident card module. The
caller owns any non-null widget returned by the constructor.

```foundation
fn Build(self, intent String, args String, result String) *void
```

### `CatalogEntry`

One plugin offered by the signed app plugin catalog. Url and Sha256 name
the bundle for this computer and are empty when the plugin has none.

```foundation
struct CatalogEntry
```

Implements: `col.Cloner<CatalogEntry>`.

#### Fields

##### `Id`

The plugin identifier, also its install directory name.

```foundation
Id String
```

##### `Module`

The module name of the plugin, the identifier when the catalog has none.

```foundation
Module String
```

##### `Name`

The name shown to people.

```foundation
Name String
```

##### `Summary`

A short description, possibly empty.

```foundation
Summary String
```

##### `Author`

Who made the plugin, possibly empty.

```foundation
Author String
```

##### `App`

The application identifier of the app that loads the plugin.

```foundation
App String
```

##### `HostDirectory`

The directory, under the app plugin root, of the app that loads it.

```foundation
HostDirectory String
```

##### `Version`

The plugin version, possibly empty.

```foundation
Version String
```

##### `Icon`

The icon name, when the catalog gives one.

```foundation
Icon Option<String>
```

##### `Url`

Where the bundle for this computer is downloaded from.

```foundation
Url Option<String>
```

##### `Sha256`

The lowercase hexadecimal SHA-256 of that bundle.

```foundation
Sha256 Option<String>
```

#### Methods

##### `Clone`

Returns an independent copy of the entry.

```foundation
fn Clone(self) CatalogEntry
```

### `DockMenu`

Lets a provider add entries to the dock menu of an app.

```foundation
struct DockMenu
```

#### Methods

##### `AddItem`

Adds an entry with a label and an icon name; activated runs when it
is chosen, after the menu closes.

```foundation
fn AddItem(self, label String, icon String, $activated fn() void) void
```

##### `AddItemIcon`

Adds an entry with a label and a GIcon, which may be null.

```foundation
fn AddItemIcon(self, label String, icon *void, $activated fn() void) void
```

##### `AddSeparator`

Adds a separator.

```foundation
fn AddSeparator(self) void
```

### `DockMenuEntry`

Holds one entry a provider adds to a dock menu.

```foundation
struct DockMenuEntry
```

#### Fields

##### `Label`

Holds the label, or "" for a separator.

```foundation
Label String
```

##### `IconName`

Holds the icon name, or "".

```foundation
IconName String
```

##### `Icon`

Holds a GIcon borrowed from the item, or null.

```foundation
Icon *void
```

##### `Separator`

Tells whether the entry is a separator.

```foundation
Separator bool
```

##### `Item`

Holds the item to pass to ActivateDockMenuEntry, or null.

```foundation
Item *void
```

### `DockMenuRequest`

Describes the dock item a menu opens for.

```foundation
struct DockMenuRequest
```

#### Fields

##### `AppId`

Holds the desktop id of the app, such as "org.example.app".

```foundation
AppId String
```

##### `DisplayName`

Holds the name shown for the app, or "".

```foundation
DisplayName String
```

##### `IsRunning`

Tells whether the app has windows open.

```foundation
IsRunning bool
```

##### `IsPinned`

Tells whether the app is kept in the dock.

```foundation
IsPinned bool
```

##### `WindowCount`

Counts the open windows of the app.

```foundation
WindowCount i32
```

### `FilesPluginContext`

FilesPluginContext passed to SingularityFilesPlugin extensions.

```foundation
struct FilesPluginContext
```

#### Methods

##### `AddFileAction`

Registers a SingularityFileAction with Files.
SAFETY: fileAction must be a live SingularityFileAction pointer.

```foundation
fn AddFileAction(self, fileAction *void) void
```

##### `AddFileIconProvider`

Registers a SingularityFileIconProvider with Files.
SAFETY: provider must implement SingularityFileIconProvider.

```foundation
fn AddFileIconProvider(self, provider *void) void
```

##### `Pointer`

Returns the raw SingularityFilesPluginContext GObject pointer.
SAFETY: borrowed for the lifetime of this FilesPluginContext handle.

```foundation
fn Pointer(self) *void
```

##### `RemoveFileAction`

Removes a SingularityFileAction from Files.
SAFETY: fileAction must be a live SingularityFileAction pointer.

```foundation
fn RemoveFileAction(self, fileAction *void) void
```

##### `RemoveFileIconProvider`

Removes a SingularityFileIconProvider from Files.
SAFETY: provider must implement SingularityFileIconProvider.

```foundation
fn RemoveFileIconProvider(self, provider *void) void
```

### `OverviewWidgetRequest`

Holds what the overview asks a provider for: the widget instance, its
size in grid cells and its saved settings, a GVariant or null.

```foundation
struct OverviewWidgetRequest
```

#### Fields

##### `InstanceId`

Names the widget instance, stable across sessions.

```foundation
InstanceId String
```

##### `Size`

Gives the size in grid cells.

```foundation
Size WidgetSize
```

##### `Config`

Holds the saved settings, borrowed for the call, or null.

```foundation
Config *void
```

### `PluginContext`

Handle to a SingularityPluginContext GObject passed to shell plugins.

```foundation
struct PluginContext
```

#### Methods

##### `AddClockSuffixWidget`

Adds a widget next to the panel clock button.
SAFETY: widget must be a live GtkWidget pointer.

```foundation
fn AddClockSuffixWidget(self, widget *void) void
```

##### `AddDockContextMenuProvider`

Registers a dock context menu provider.
SAFETY: provider must implement SingularityDockContextMenuProvider.

```foundation
fn AddDockContextMenuProvider(self, provider *void) void
```

##### `AddDockItemExtension`

Registers a dock item extension.
SAFETY: extension must implement SingularityDockItemExtension.

```foundation
fn AddDockItemExtension(self, extension *void) void
```

##### `AddOverviewWidget`

Registers an overview widget provider.
SAFETY: provider must implement SingularityOverviewWidgetProvider.

```foundation
fn AddOverviewWidget(self, provider *void) void
```

##### `AddPanelWidget`

Adds a widget to the top panel with a GtkAlign integer value.
SAFETY: widget must be a live GtkWidget pointer.

```foundation
fn AddPanelWidget(self, widget *void, alignment i32) void
```

##### `AddQuickTile`

Registers a quick settings tile.
SAFETY: tile must be a live GtkWidget pointer.

```foundation
fn AddQuickTile(self, tile *void) void
```

##### `AddSearchProvider`

Registers a search provider.
SAFETY: provider must implement SingularitySearchProvider.

```foundation
fn AddSearchProvider(self, provider *void) void
```

##### `AddSettingsPageAction`

Registers a settings page action.
SAFETY: button must be a live GtkWidget pointer.

```foundation
fn AddSettingsPageAction(self, button *void) void
```

##### `AddShellSurfaceProvider`

Registers a shell surface provider.
SAFETY: provider must implement SingularityShellSurfaceProvider.

```foundation
fn AddShellSurfaceProvider(self, provider *void) void
```

##### `AddSidebarWidget`

Adds a widget to the sidebar.
SAFETY: widget must be a live GtkWidget pointer.

```foundation
fn AddSidebarWidget(self, widget *void) void
```

##### `AddVpnProvider`

Registers a VPN provider.
SAFETY: provider must implement SingularityVpnProvider.

```foundation
fn AddVpnProvider(self, provider *void) void
```

##### `AddWallpaperProvider`

Registers a wallpaper provider.
SAFETY: provider must implement SingularityWallpaperProvider.

```foundation
fn AddWallpaperProvider(self, provider *void) void
```

##### `ConnectNotificationDismissRequested`

Calls handler with the id of each notification a plugin asks the shell
to dismiss, and returns the handler id.

```foundation
fn ConnectNotificationDismissRequested(self, $handler fn(u32) void) u64
```

##### `DismissNotification`

Requests the shell to dismiss a notification by id.

```foundation
fn DismissNotification(self, id u32) void
```

##### `EmitNotification`

Broadcasts a received desktop notification to listening plugins.

```foundation
fn EmitNotification(self, id u32, appName String, summary String, body String, icon String) void
```

##### `EmitNotificationClosed`

Broadcasts that a notification was closed.

```foundation
fn EmitNotificationClosed(self, id u32, reason u32) void
```

##### `Notify`

Sends a desktop notification via the default GApplication, if present.

```foundation
fn Notify(self, summary String, body String) void
```

##### `NotifyWith`

Sends a desktop notification under an id, replacing an earlier one
with the same id, with a themed icon unless the icon name is empty.

```foundation
fn NotifyWith(self, id String, summary String, body String, icon String) void
```

##### `NotifyWorkspacesChanged`

Signals that the workspace list changed.

```foundation
fn NotifyWorkspacesChanged(self) void
```

##### `Pointer`

Returns the underlying GObject pointer.
SAFETY: borrowed for the lifetime of this PluginContext handle.

```foundation
fn Pointer(self) *void
```

##### `QuickTiles`

Returns the quick tiles registered and not yet unregistered, borrowed.

```foundation
fn QuickTiles(self) col.Vec<*void>
```

##### `RemoveClockSuffixWidget`

Removes a widget added next to the panel clock button.
SAFETY: widget must be a live GtkWidget pointer.

```foundation
fn RemoveClockSuffixWidget(self, widget *void) void
```

##### `RemoveDockContextMenuProvider`

Unregisters a dock context menu provider.
SAFETY: provider must implement SingularityDockContextMenuProvider.

```foundation
fn RemoveDockContextMenuProvider(self, provider *void) void
```

##### `RemoveDockItemExtension`

Unregisters a dock item extension.
SAFETY: extension must implement SingularityDockItemExtension.

```foundation
fn RemoveDockItemExtension(self, extension *void) void
```

##### `RemoveOverviewWidget`

Unregisters an overview widget provider.
SAFETY: provider must implement SingularityOverviewWidgetProvider.

```foundation
fn RemoveOverviewWidget(self, provider *void) void
```

##### `RemovePanelWidget`

Removes a widget from the top panel.
SAFETY: widget must be a live GtkWidget pointer.

```foundation
fn RemovePanelWidget(self, widget *void) void
```

##### `RemoveQuickTile`

Unregisters a quick settings tile.
SAFETY: tile must be a live GtkWidget pointer.

```foundation
fn RemoveQuickTile(self, tile *void) void
```

##### `RemoveSearchProvider`

Unregisters a search provider.
SAFETY: provider must implement SingularitySearchProvider.

```foundation
fn RemoveSearchProvider(self, provider *void) void
```

##### `RemoveSettingsPageAction`

Unregisters a settings page action.
SAFETY: button must be a live GtkWidget pointer.

```foundation
fn RemoveSettingsPageAction(self, button *void) void
```

##### `RemoveShellSurfaceProvider`

Unregisters a shell surface provider.
SAFETY: provider must implement SingularityShellSurfaceProvider.

```foundation
fn RemoveShellSurfaceProvider(self, provider *void) void
```

##### `RemoveSidebarWidget`

Removes a widget from the sidebar.
SAFETY: widget must be a live GtkWidget pointer.

```foundation
fn RemoveSidebarWidget(self, widget *void) void
```

##### `RemoveVpnProvider`

Unregisters a VPN provider.
SAFETY: provider must implement SingularityVpnProvider.

```foundation
fn RemoveVpnProvider(self, provider *void) void
```

##### `RemoveWallpaperProvider`

Unregisters a wallpaper provider.
SAFETY: provider must implement SingularityWallpaperProvider.

```foundation
fn RemoveWallpaperProvider(self, provider *void) void
```

##### `SidebarWidgets`

Returns the sidebar widgets added and not yet removed, borrowed.

```foundation
fn SidebarWidgets(self) col.Vec<*void>
```

##### `SwitchWorkspace`

Requests switching to the workspace at zero-based index.

```foundation
fn SwitchWorkspace(self, index i32) void
```

##### `UpdateWorkspaces`

Stores a fresh workspace snapshot on the context and notifies listeners.

```foundation
fn UpdateWorkspaces(self, list col.Vec<WorkspaceDescriptor>) void
```

##### `Workspaces`

Returns a copy of the current workspace snapshot stored on the context.

```foundation
fn Workspaces(self) col.Vec<WorkspaceDescriptor>
```

### `PluginHost`

Loads and drives SingularityPlugin extensions from a libpeas-2 engine.

```foundation
struct PluginHost
```

#### Methods

##### `Activate`

Creates and activates the SingularityPlugin extension of moduleName.
Returns an owned GObject wrapper on success.

```foundation
fn Activate(self, moduleName String) Option<gobject.Object>
```

##### `AddSearchPath`

Adds a plugin search directory to the underlying libpeas engine.

```foundation
fn AddSearchPath(self, moduleDir String, dataDir String) void
```

##### `ContextPointer`

Returns the underlying PluginContext passed to activated plugins.
SAFETY: borrowed for the lifetime of this PluginHost handle.

```foundation
fn ContextPointer(self) *void
```

##### `Load`

Loads a plugin module by name, returning false if missing or invalid.

```foundation
fn Load(self, moduleName String) bool
```

##### `Rescan`

Rescans every configured plugin directory.

```foundation
fn Rescan(self) void
```

##### `Unload`

Unloads a previously loaded plugin module.

```foundation
fn Unload(self, moduleName String) bool
```

### `SearchProvider`

A search provider registered by a desktop plugin.

```foundation
struct SearchProvider
```

#### Methods

##### `Id`

Returns the identifier used to route activations.

```foundation
fn Id(self) String
```

##### `Name`

Returns the display name for result groups.

```foundation
fn Name(self) String
```

##### `Search`

Runs one query and transfers the results into a typed GListStore.

```foundation
fn Search(self, query String, cancel gio.Cancellable, $done fn(gio.ListStore, String) void) void
```

### `SurfaceInfo`

Metadata supplied by a shell surface plugin.

```foundation
struct SurfaceInfo
```

#### Fields

##### `Role`

Surface role.

```foundation
Role i32
```

##### `Mode`

Injection or surface ownership.

```foundation
Mode i32
```

##### `Priority`

Selection order.

```foundation
Priority i32
```

##### `Anchor`

Preferred edge.

```foundation
Anchor i32
```

### `VpnConnection`

An installed VPN connection held alive by its settings row.

```foundation
struct VpnConnection
```

#### Methods

##### `Activate`

Brings the connection up.

```foundation
fn Activate(self, $done fn(bool, String) void) void
```

##### `CanRemove`

Reports whether this connection can be deleted.

```foundation
fn CanRemove(self) bool
```

##### `Clone`

Keeps a separate reference while the caller owns the connection.

```foundation
fn Clone(self) VpnConnection
```

##### `Deactivate`

Brings the connection down.

```foundation
fn Deactivate(self, $done fn(bool, String) void) void
```

##### `DisplayName`

Returns the connection name to show in settings.

```foundation
fn DisplayName(self) String
```

##### `IconName`

Returns the symbolic icon for this connection.

```foundation
fn IconName(self) String
```

##### `Id`

Returns the identifier assigned by the provider.

```foundation
fn Id(self) String
```

##### `Remove`

Removes a connection when the provider allows it.

```foundation
fn Remove(self, $done fn(bool, String) void) void
```

##### `State`

Returns the current link state.

```foundation
fn State(self) VpnState
```

### `WidgetSize`

Grid footprint of an overview widget, in app-icon cells.

```foundation
struct WidgetSize
```

#### Fields

##### `W`

Number of horizontal grid cells.

```foundation
W i32
```

##### `H`

Number of vertical grid cells.

```foundation
H i32
```

### `WorkspaceDescriptor`

Snapshot of one workspace exposed to plugins via PluginContext.

```foundation
struct WorkspaceDescriptor
```

Implements: `col.Cloner<WorkspaceDescriptor>`.

#### Fields

##### `Name`

The workspace display name.

```foundation
Name String
```

##### `Active`

Tells whether this workspace is currently active.

```foundation
Active bool
```

##### `Index`

Zero-based index of the workspace.

```foundation
Index i32
```

#### Methods

##### `Clone`

Returns a copy.

```foundation
fn Clone(self) WorkspaceDescriptor
```

## Enums

### `CatalogError`

Why a catalog could not be read.

```foundation
enum CatalogError
```

#### Variants

##### `BadSignature`

The signature does not match the catalog.

```foundation
BadSignature
```

##### `Malformed`

The catalog is not a JSON object with a plugins array.

```foundation
Malformed
```

### `SearchPreviewKind`

The content displayed next to a search result.

```foundation
enum SearchPreviewKind
```

#### Variants

##### `None`

No preview.

```foundation
None
```

##### `Color`

A swatch described by the color string.

```foundation
Color
```

##### `Image`

A paintable supplied by the provider.

```foundation
Image
```

##### `Icon`

A themed icon supplied as a GIcon.

```foundation
Icon
```

##### `Text`

A plain text preview.

```foundation
Text
```

### `VpnState`

Link state of a VPN connection exposed by a plugin.

```foundation
enum VpnState
```

#### Variants

##### `Disconnected`

The connection is down.

```foundation
Disconnected
```

##### `Connecting`

The connection is being established.

```foundation
Connecting
```

##### `Connected`

The connection is up.

```foundation
Connected
```

## Functions

### `ActivateDockMenuEntry`

Runs the action of an entry a provider added.
SAFETY: item must be the Item of a DockMenuEntry and still referenced.

```foundation
fn ActivateDockMenuEntry(item *void) void
```

### `AppPluginDirectory`

Returns the directory a catalog plugin is installed in.

```foundation
fn AppPluginDirectory(entry CatalogEntry) String
```

### `AppPluginInstalled`

Reports whether a catalog plugin is installed.

```foundation
fn AppPluginInstalled(entry CatalogEntry) bool
```

### `AppPluginRoot`

Returns the directory app plugins are installed in, one directory per
host app and plugin below it.

```foundation
fn AppPluginRoot() String
```

### `BindPluginTranslations`

Binds the gettext domain of a plugin so its strings translate in the host.

```foundation
fn BindPluginTranslations(info peas.PluginInfo) String
```

### `BundleMatches`

Reports whether bundle has the lowercase hexadecimal SHA-256 the catalog
lists for it.

```foundation
fn BundleMatches(bundle bytes.Bytes, sha256 String) bool
```

### `CatalogArchitecture`

Returns the bundle architecture this computer installs, aarch64 on 64-bit
ARM and x86_64 elsewhere.

```foundation
fn CatalogArchitecture() String
```

### `CatalogIndex`

Returns the address of the catalog, or the one SINGULARITY_PLUGIN_INDEX
names. Its signature is at the same address followed by .sig.

```foundation
fn CatalogIndex() String
```

### `CatalogPublicKey`

Returns the Ed25519 public key the catalog is signed with, in base64.

```foundation
fn CatalogPublicKey() String
```

### `ConfigureWidget`

Checks or opens configuration for the named widget.

SAFETY: Keep the provider alive through the capability check and
configuration call. Both hooks borrow the instance ID.

```foundation
fn ConfigureWidget(provider *void, id String, apply bool) bool
```

### `CreateWidget`

Creates an instance with the requested size and settings.

SAFETY: Keep the provider and any non-null GVariant config alive
through creation. The returned object adopts the widget reference.

```foundation
fn CreateWidget(provider *void, id String, width i32, height i32, config *void) Option<gobject.Object>
```

### `DockContextMenuPopulate`

Calls SingularityDockContextMenuProvider.populate_context_menu.

SAFETY: instance must implement SingularityDockContextMenuProvider.

```foundation
fn DockContextMenuPopulate(instance *void, menu *void, request *void) bool
```

### `DockContextMenuProviderType`

Returns the GType of SingularityDockContextMenuProvider.
Slot 0: populate_context_menu(self, menu, request).

```foundation
fn DockContextMenuProviderType() usize
```

### `DockItemEmitChanged`

Emits the changed(app_id) signal on a SingularityDockItemExtension.

SAFETY: instance must implement SingularityDockItemExtension.

```foundation
fn DockItemEmitChanged(instance *void, appId String) void
```

### `DockItemExtensionType`

Returns the GType of SingularityDockItemExtension.
Slots: 0 matches, 1 get_icon_override, 2 create_suffix_widget,
3 create_icon_overlay.

```foundation
fn DockItemExtensionType() usize
```

### `DockItemIconOverlay`

Calls SingularityDockItemExtension.create_icon_overlay.

SAFETY: instance must implement SingularityDockItemExtension.

```foundation
fn DockItemIconOverlay(instance *void, appId String) *void
```

### `DockItemIconOverride`

Calls SingularityDockItemExtension.get_icon_override.

SAFETY: instance must implement SingularityDockItemExtension.

```foundation
fn DockItemIconOverride(instance *void, appId String) *void
```

### `DockItemMatches`

Calls SingularityDockItemExtension.matches.

SAFETY: instance must implement SingularityDockItemExtension.

```foundation
fn DockItemMatches(instance *void, appId String) bool
```

### `DockItemSuffixWidget`

Calls SingularityDockItemExtension.create_suffix_widget.

SAFETY: instance must implement SingularityDockItemExtension.

```foundation
fn DockItemSuffixWidget(instance *void, appId String) *void
```

### `DockMenuProviderType`

Returns the GType of the dock menu provider driven by a closure.

```foundation
fn DockMenuProviderType() usize
```

### `DockMenuRequestFrom`

Reads a request made by NewDockMenuRequest.
SAFETY: request must come from NewDockMenuRequest.

```foundation
fn DockMenuRequestFrom(request *void) DockMenuRequest
```

### `DomainForApp`

Returns the gettext domain an app uses from its app ID and Exec program.

```foundation
fn DomainForApp(appId String, executable String) String
```

### `DupCText`

Allocates a GLib-owned NUL-terminated copy of value (freed with g_free).
SAFETY: caller owns the returned buffer and must release it with FreeMemory.

```foundation
fn DupCText(value String) *u8
```

### `EmitActionResult`

Emits a (bool, string) signal (such as VpnProvider.action-result).
SAFETY: instance must be null or a live GObject pointer.

```foundation
fn EmitActionResult(instance *void, success bool, message String) void
```

### `EmitSignal`

Emits a zero-argument signal (such as "changed") on a GObject instance.
SAFETY: instance must be null or a live GObject pointer.

```foundation
fn EmitSignal(instance *void, name String) void
```

### `EmitStringSignal`

Emits a single-string signal (such as DockItemExtension.changed(app_id)).
SAFETY: instance must be null or a live GObject pointer.

```foundation
fn EmitStringSignal(instance *void, name String, value String) void
```

### `FileIconProviderType`

Returns the GType of SingularityFileIconProvider (3 slots).

```foundation
fn FileIconProviderType() usize
```

### `FilesPluginActivate`

Calls SingularityFilesPlugin.activate on a live plugin instance.

SAFETY: instance must implement SingularityFilesPlugin and context must
be a live SingularityFilesPluginContext.

```foundation
fn FilesPluginActivate(instance *void, context *void) void
```

### `FilesPluginContextFrom`

Wraps an existing SingularityFilesPluginContext GObject pointer.

SAFETY: pointer must be a live SingularityFilesPluginContext instance.

```foundation
fn FilesPluginContextFrom(pointer *void, full bool) FilesPluginContext
```

### `FilesPluginContextType`

Returns the GType of SintyFilesPluginContext.

```foundation
fn FilesPluginContextType() usize
```

### `FilesPluginDeactivate`

Calls SingularityFilesPlugin.deactivate on a live plugin instance.

SAFETY: instance must implement SingularityFilesPlugin.

```foundation
fn FilesPluginDeactivate(instance *void) void
```

### `FilesPluginType`

Returns the GType of SingularityFilesPlugin.
Slots: 0 activate(self, context), 1 deactivate(self).

```foundation
fn FilesPluginType() usize
```

### `FindLocaleDir`

Returns the first directory holding a .mo catalog for domain and languages.

```foundation
fn FindLocaleDir(domain String, dirs texts.List, languages texts.List) String
```

### `FreeMemory`

Frees a GLib-allocated buffer (g_free).
SAFETY: memory must be null or allocated by GLib.

```foundation
fn FreeMemory(memory *void) void
```

### `GListAppend`

Appends item to a GLib GList and returns the new list head.
SAFETY: list must be null or a valid GList head pointer.

```foundation
fn GListAppend(list *void, item *void) *void
```

### `IsAppPlugin`

Tells whether info describes an app-hosted plugin rather than a shell one.

```foundation
fn IsAppPlugin(info peas.PluginInfo) bool
```

### `IsAppShipped`

Tells whether info was shipped by an app and is enabled by default.

```foundation
fn IsAppShipped(info peas.PluginInfo) bool
```

### `IsHostedBy`

Tells whether info targets appId as one of its hosts.

```foundation
fn IsHostedBy(info peas.PluginInfo, appId String) bool
```

### `IsLegacyLibrary`

Tells whether the shared library at file links libsingularity, whose plugin type names collide with this library.

```foundation
fn IsLegacyLibrary(file String) bool
```

### `IsLegacyModule`

Tells whether the module behind info links libsingularity, whose plugin type names collide with this library.

```foundation
fn IsLegacyModule(info peas.PluginInfo) bool
```

### `IsLegacyOwned`

Tells whether libsingularity registered a contract interface, which makes
Vala modules implementing it safe to load.

```foundation
fn IsLegacyOwned(kind usize) bool
```

### `IsPluginEnabled`

Tells whether a plugin should be loaded under settings.

```foundation
fn IsPluginEnabled(settings gio.Settings, info peas.PluginInfo) bool
```

### `IsQuickTile`

Returns whether item uses the Foundation quick tile contract.
SAFETY: item must be null or a live GObject.

```foundation
fn IsQuickTile(item *void) bool
```

### `IsSettingsPageAction`

Returns whether item uses the Foundation settings page action contract.
SAFETY: item must be null or a live GObject.

```foundation
fn IsSettingsPageAction(item *void) bool
```

### `LoadCardFactory`

Caches the entry point and keeps its module loaded for its widgets.

```foundation
fn LoadCardFactory(cache gobject.IsObject, file String, name String) Option<CardFactory>
```

### `LoadWidgetModule`

Loads the widget factory and retains its registered type code.

```foundation
fn LoadWidgetModule(path String, symbol String) Result<gobject.Object, String>
```

### `NewDockMenuProvider`

Creates a provider for PluginContext.AddDockContextMenuProvider.
Populate gets the menu and the dock item it is for, and tells whether
it added entries.
SAFETY: the caller owns the returned reference.

```foundation
fn NewDockMenuProvider($populate fn(DockMenu, DockMenuRequest) bool) *void
```

### `NewDockMenuRequest`

Creates the request a dock passes to menu providers.
SAFETY: the caller owns the returned reference.

```foundation
fn NewDockMenuRequest(request DockMenuRequest) *void
```

### `NewDockMenuSink`

Creates the menu a dock passes to providers. Add gets every entry in
the order providers add them.
SAFETY: the caller owns the returned reference.

```foundation
fn NewDockMenuSink($add fn(DockMenuEntry) void) *void
```

### `NewFilesPluginContext`

Creates a new SingularityFilesPluginContext GObject instance.

```foundation
fn NewFilesPluginContext() FilesPluginContext
```

### `NewInterfaceObject`

Creates a GObject implementing a single interface via a static GType.
SAFETY: ifaceInit must be a valid extern c interface_init function address.

```foundation
fn NewInterfaceObject(typeName String, ifaceType usize, ifaceInit usize) *void
```

### `NewObject`

Instantiates a GObject subtype with no construct properties.
SAFETY: kind must be a registered instantiable GObject GType.

```foundation
fn NewObject(kind usize) *void
```

### `NewOverviewWidgetProvider`

Creates a provider for PluginContext.AddOverviewWidget. Create gets each
request and returns an owned Sit.Widget reference, or null.
SAFETY: the caller owns the returned reference.

```foundation
fn NewOverviewWidgetProvider(id String, host String, name String, icon String, $create fn(OverviewWidgetRequest) *void) *void
```

### `NewPluginContext`

Allocates a fresh SingularityPluginContext GObject.

```foundation
fn NewPluginContext() PluginContext
```

### `NewPluginHost`

Creates a libpeas-2 plugin host with a fresh SingularityPluginContext.

```foundation
fn NewPluginHost() PluginHost
```

### `NewQuickTile`

Creates a toggleable tile for PluginContext.AddQuickTile.
SAFETY: the caller owns the returned reference.

```foundation
fn NewQuickTile(id String, title String, iconName String) *void
```

### `NewSearchAction`

Returns a new action. Connect to activated before adding it to a result.
SAFETY: the caller owns the returned reference.

```foundation
fn NewSearchAction(id String, label String, iconName String) *void
```

### `NewSearchCopyAction`

Returns an action that asks the launcher to copy text.
SAFETY: the caller owns the returned reference.

```foundation
fn NewSearchCopyAction(value String, label String) *void
```

### `NewSearchResult`

Allocates a SingularitySearchResult GObject with title, description,
icon name and score stored on the GObject instance.
SAFETY: caller owns the returned GObject reference.

```foundation
fn NewSearchResult(title String, description String, iconName String, scorePermille i32) *void
```

### `NewSettingsPageAction`

Creates an action for PluginContext.AddSettingsPageAction.
SAFETY: the caller owns the returned reference.

```foundation
fn NewSettingsPageAction(id String, page String, label String, iconName String) *void
```

### `ObjectType`

Returns the GType of GObject.

```foundation
fn ObjectType() usize
```

### `OnDockItemChanged`

Reports the app whose dock icon or badge needs refreshing.

SAFETY: A non-null extension must be a live GObject. The signal owns
the handler until disconnection or destruction of the extension.

```foundation
fn OnDockItemChanged(extension *void, $handler fn(String) void) u64
```

### `OnVpnActionResult`

Connects to the result of a VPN action on a registered provider.

SAFETY: Pass a live VPN provider with the action-result signal.
Its connection owns the handler until disconnection or finalization.

```foundation
fn OnVpnActionResult(provider *void, $handler fn(bool, String) void) u64
```

### `OverrideContractProperties`

Overrides on a class every property declared by the contract interfaces its
type implements and serves them from the interface slots. Call it from the
class_init of a type that implements a contract interface.

SAFETY: klass must be the GObjectClass being initialised.

```foundation
fn OverrideContractProperties(klass *void) void
```

### `OverviewProviderType`

Returns the GType of the overview widget provider driven by closures.

```foundation
fn OverviewProviderType() usize
```

### `OverviewWidgetProviderAddSize`

Adds a supported size, in grid cells, in the order the overview offers
them.
SAFETY: provider must come from NewOverviewWidgetProvider.

```foundation
fn OverviewWidgetProviderAddSize(provider *void, width i32, height i32) void
```

### `OverviewWidgetProviderType`

Returns the GType of SingularityOverviewWidgetProvider (8 slots).

```foundation
fn OverviewWidgetProviderType() usize
```

### `ParseCatalog`

Reads a verified catalog for this computer. Plugins whose identifier or
host directory could escape the app plugin root are left out.

```foundation
fn ParseCatalog(source String) Result<col.Vec<CatalogEntry>, CatalogError>
```

### `ParseCatalogFor`

Reads a verified catalog, taking the bundle of architecture.

```foundation
fn ParseCatalogFor(source String, architecture String) Result<col.Vec<CatalogEntry>, CatalogError>
```

### `PluginActivate`

Calls SingularityPlugin.activate on a live plugin instance.

SAFETY: instance must implement SingularityPlugin and context must be a
live SingularityPluginContext.

```foundation
fn PluginActivate(instance *void, context *void) void
```

### `PluginAppKey`

Key of a .plugin file naming the app that ships the plugin.

```foundation
fn PluginAppKey() String
```

### `PluginContextFrom`

Wraps an existing SingularityPluginContext GObject pointer.

SAFETY: pointer must be a live SingularityPluginContext instance.

```foundation
fn PluginContextFrom(pointer *void, full bool) PluginContext
```

### `PluginContextType`

Returns the GType of SintyPluginContext, registering it if needed.

```foundation
fn PluginContextType() usize
```

### `PluginDeactivate`

Calls SingularityPlugin.deactivate on a live plugin instance.

SAFETY: instance must implement SingularityPlugin.

```foundation
fn PluginDeactivate(instance *void) void
```

### `PluginGettextDomain`

Returns the gettext domain of a plugin, or empty when it declares none.

```foundation
fn PluginGettextDomain(info peas.PluginInfo) String
```

### `PluginGettextDomainKey`

Key of a .plugin file naming the gettext domain of its strings.

```foundation
fn PluginGettextDomainKey() String
```

### `PluginHostKey`

Key of a .plugin file listing app IDs that host the plugin.

```foundation
fn PluginHostKey() String
```

### `PluginHostsOf`

Returns the app host IDs declared in a .plugin file.

```foundation
fn PluginHostsOf(info peas.PluginInfo) texts.List
```

### `PluginSettingsWidget`

Calls SingularityPlugin.get_settings_widget on a live plugin instance.

SAFETY: instance must implement SingularityPlugin.

```foundation
fn PluginSettingsWidget(instance *void) *void
```

### `PluginType`

Returns the GType of SingularityPlugin, registering it if needed.
Slot 0: activate(self, context), 1: deactivate(self),
2: get_settings_widget(self).

```foundation
fn PluginType() usize
```

### `QuickTileActive`

Returns whether the tile is highlighted.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileActive(tile *void) bool
```

### `QuickTileClearDetailPage`

Removes the factory and releases its captures.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileClearDetailPage(tile *void) void
```

### `QuickTileClick`

Emits toggled before clicked for toggleable tiles.
SAFETY: tile must be a live Foundation or Vala quick tile.

```foundation
fn QuickTileClick(tile *void) void
```

### `QuickTileConnectClicked`

Calls handler each time the tile is clicked, and returns the handler id.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileConnectClicked(tile *void, $handler fn() void) u64
```

### `QuickTileConnectToggled`

Calls handler with the new state each time a toggleable tile is toggled,
and returns the handler id.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileConnectToggled(tile *void, $handler fn(bool) void) u64
```

### `QuickTileCreateDetailPage`

Builds a fresh page or returns null when none is available.
SAFETY: tile must be live. The caller owns the returned reference.

```foundation
fn QuickTileCreateDetailPage(tile *void) *void
```

### `QuickTileDetailTitle`

Returns the detail title, falling back to the tile title.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileDetailTitle(tile *void) String
```

### `QuickTileHasDetailPage`

Returns whether the tile has a detail page.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileHasDetailPage(tile *void) bool
```

### `QuickTileIconName`

Returns the symbolic icon name.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileIconName(tile *void) String
```

### `QuickTileId`

Returns the stable id used in the tile layout.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileId(tile *void) String
```

### `QuickTileOpenDetailPage`

Requests the detail page from the shell.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileOpenDetailPage(tile *void) void
```

### `QuickTileSetActive`

Updates the highlight without emitting toggled.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileSetActive(tile *void, active bool) void
```

### `QuickTileSetDetailPage`

Installs a factory called each time the detail page opens.
SAFETY: tile must be live. The factory returns an owned Sit.Widget
reference or null. It must remain callable until cleared or replaced.

```foundation
fn QuickTileSetDetailPage(tile *void, $factory fn() *void) void
```

### `QuickTileSetDetailTitle`

Overrides the title above the detail page.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileSetDetailTitle(tile *void, title String) void
```

### `QuickTileSetIconName`

Sets the symbolic icon name.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileSetIconName(tile *void, iconName String) void
```

### `QuickTileSetSubtitle`

Sets the secondary label, or hides it when empty.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileSetSubtitle(tile *void, subtitle String) void
```

### `QuickTileSetTitle`

Updates the primary label.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileSetTitle(tile *void, title String) void
```

### `QuickTileSetToggleable`

Disables automatic toggling for action tiles.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileSetToggleable(tile *void, toggleable bool) void
```

### `QuickTileSubtitle`

Returns the secondary label.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileSubtitle(tile *void) String
```

### `QuickTileTitle`

Returns the tile title.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileTitle(tile *void) String
```

### `QuickTileToggleable`

Returns whether clicking changes the highlight.
SAFETY: tile must be a live quick tile.

```foundation
fn QuickTileToggleable(tile *void) bool
```

### `QuickTileType`

Keeps the Vala class free to register its own properties and factory.

```foundation
fn QuickTileType() usize
```

### `RegisterDynamicType`

Registers a dynamic GObject subtype inside a GTypeModule.
SAFETY: module must be a live GTypeModule pointer.

```foundation
fn RegisterDynamicType(module *void, typeName String) usize
```

### `RegisterInterfaceExtension`

Registers a dynamic GObject implementing ifaceType on a PeasObjectModule.
SAFETY: module must be a live PeasObjectModule; ifaceInit a valid callback.

```foundation
fn RegisterInterfaceExtension(module *void, typeName String, ifaceType usize, ifaceInit usize) usize
```

### `RegisterPluginExtension`

Registers a dynamic SingularityPlugin extension on a PeasObjectModule.
SAFETY: module must be a live PeasObjectModule; ifaceInit a valid callback.

```foundation
fn RegisterPluginExtension(module *void, typeName String, ifaceInit usize) usize
```

### `RegisterPluginExtensionFull`

Registers a dynamic GObject plugin class inside a libpeas GTypeModule and
binds it to the SingularityPlugin extension interface.

SAFETY: module must be a live PeasObjectModule; classInit, instanceInit and
ifaceInit must be 0 or addresses of extern c functions valid while loaded.

```foundation
fn RegisterPluginExtensionFull(module *void, typeName String, extraInstanceBytes u16, classInit usize, instanceInit usize, ifaceInit usize) usize
```

### `RegisterStaticType`

Registers a static GObject subtype or returns an already-registered one.

```foundation
fn RegisterStaticType(typeName String) usize
```

### `RegisteredTileDetail`

Opens a detail page on either a Foundation tile or a registered legacy tile.

SAFETY: Keep the registered quick tile and its module alive for the
call. The caller owns any non-null detail widget returned.

```foundation
fn RegisteredTileDetail(item *void) *void
```

### `SearchActionActivate`

Emits activated on the action while the result owns it.
SAFETY: item must be a live GObject.

```foundation
fn SearchActionActivate(item *void) void
```

### `SearchActionCopyText`

Returns the text to put on the clipboard, if this is a copy action.
SAFETY: item must be a live GObject.

```foundation
fn SearchActionCopyText(item *void) Option<String>
```

### `SearchActionId`

Reads the stable id of a live action.
SAFETY: item must be a live GObject.

```foundation
fn SearchActionId(item *void) String
```

### `SearchActionLabel`

Reads the label of a live action.
SAFETY: item must be a live GObject.

```foundation
fn SearchActionLabel(item *void) String
```

### `SearchActionType`

Returns the type of the secondary actions attached to a search result.

```foundation
fn SearchActionType() usize
```

### `SearchProviderFrom`

Checks that the object implements the search provider interface.

```foundation
fn SearchProviderFrom(object gobject.IsObject) Option<SearchProvider>
```

### `SearchProviderType`

Returns the GType of SingularitySearchProvider (4 slots).

```foundation
fn SearchProviderType() usize
```

### `SearchResultActionAt`

Returns a borrowed action or null if index is outside the result.
SAFETY: result must outlive the returned pointer.

```foundation
fn SearchResultActionAt(result *void, index i32) *void
```

### `SearchResultActionCount`

Returns the number of secondary actions on a live result.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultActionCount(result *void) i32
```

### `SearchResultActionId`

Returns the identifier the result acts on, or an empty string.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultActionId(result *void) String
```

### `SearchResultActivate`

Emits the activated signal on a SingularitySearchResult.
SAFETY: instance must be null or a live SingularitySearchResult GObject.

```foundation
fn SearchResultActivate(instance *void) void
```

### `SearchResultAddAction`

Adds an action and retains it until the result is released.
SAFETY: result and item must be live objects.

```foundation
fn SearchResultAddAction(result *void, item *void) void
```

### `SearchResultDescription`

Reads the description of a SingularitySearchResult.
SAFETY: instance must be null or a live SingularitySearchResult GObject.

```foundation
fn SearchResultDescription(instance *void) String
```

### `SearchResultIcon`

Returns the borrowed GIcon of a live result, or null.
SAFETY: the result must keep the icon alive while in use.

```foundation
fn SearchResultIcon(result *void) *void
```

### `SearchResultIconName`

Returns the fallback icon name of a result or action.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultIconName(result *void) String
```

### `SearchResultKeepsOpen`

Returns whether the result or action leaves search open.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultKeepsOpen(result *void) bool
```

### `SearchResultMimeType`

Returns the content type of the file a result points at, or an empty string.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultMimeType(result *void) String
```

### `SearchResultPreviewKind`

Returns the preview type of a live search result.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultPreviewKind(result *void) SearchPreviewKind
```

### `SearchResultPreviewLarge`

Returns whether the launcher should use the larger preview size.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultPreviewLarge(result *void) bool
```

### `SearchResultPreviewObject`

Returns the borrowed preview object, or null.
SAFETY: the result must keep the preview alive while in use.

```foundation
fn SearchResultPreviewObject(result *void) *void
```

### `SearchResultPreviewValue`

Reads the text or color of the preview.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultPreviewValue(result *void) String
```

### `SearchResultProviderId`

Returns the identifier of the provider that produced a result.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultProviderId(result *void) String
```

### `SearchResultProviderName`

Returns the display name of the provider that produced a result.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultProviderName(result *void) String
```

### `SearchResultScore`

Returns the score of a result, falling back to its permille score.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultScore(result *void) f64
```

### `SearchResultScorePermille`

Reads the score (in thousandths, e.g. 700 = 0.7) of a SearchResult.
SAFETY: instance must be null or a live SingularitySearchResult GObject.

```foundation
fn SearchResultScorePermille(instance *void) i32
```

### `SearchResultSetActionId`

Sets the identifier the result acts on, such as a desktop id or a URI.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultSetActionId(result *void, id String) void
```

### `SearchResultSetIcon`

Retains the result's application icon.
SAFETY: icon must be a live GIcon or null to clear it.

```foundation
fn SearchResultSetIcon(result *void, icon *void) void
```

### `SearchResultSetKeepsOpen`

Sets whether launching the result or action should leave the search open.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultSetKeepsOpen(result *void, keep bool) void
```

### `SearchResultSetMimeType`

Sets the content type of the file a result points at.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultSetMimeType(result *void, mimeType String) void
```

### `SearchResultSetPreview`

Sets a preview on a live search result. None clears the current preview.
SAFETY: Image requires a live paintable, Icon a GIcon. Other kinds use text.

```foundation
fn SearchResultSetPreview(result *void, kind SearchPreviewKind, value String, object *void, large bool) void
```

### `SearchResultSetProvider`

Records which provider produced a result.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultSetProvider(result *void, id String, name String) void
```

### `SearchResultSetScore`

Sets the score of a result, in the units providers rank by.
SAFETY: result must be a live GObject.

```foundation
fn SearchResultSetScore(result *void, score f64) void
```

### `SearchResultTitle`

Reads the title of a SingularitySearchResult.
SAFETY: instance must be null or a live SingularitySearchResult GObject.

```foundation
fn SearchResultTitle(instance *void) String
```

### `SearchResultType`

Returns the GType of SintySearchResult.

```foundation
fn SearchResultType() usize
```

### `SetPluginEnabled`

Records whether a plugin is enabled under settings.

```foundation
fn SetPluginEnabled(settings gio.Settings, info peas.PluginInfo, enabled bool) void
```

### `SetSurfaceActive`

Activates or deactivates the provider on one monitor.

SAFETY: The provider and monitor must remain live throughout the
activation or deactivation callback. Neither reference is transferred.

```foundation
fn SetSurfaceActive(instance *void, monitor *void, enabled bool) void
```

### `SettingsPageActionActivate`

Emits activated, as a press of the button does.
SAFETY: item must be a live Foundation or Vala settings page action.

```foundation
fn SettingsPageActionActivate(item *void) void
```

### `SettingsPageActionActivateFor`

Emits activated-for with target, as a press on that item of the page does.
SAFETY: item must be a live Foundation or Vala settings page action.

```foundation
fn SettingsPageActionActivateFor(item *void, target String) void
```

### `SettingsPageActionConnectActivated`

Calls handler each time the button is pressed, and returns the handler id.
SAFETY: item must be a live settings page action.

```foundation
fn SettingsPageActionConnectActivated(item *void, $handler fn() void) u64
```

### `SettingsPageActionConnectActivatedFor`

Calls handler with the item name each time the item is picked on one
item of the page, and returns the handler id.
SAFETY: item must be a live settings page action.

```foundation
fn SettingsPageActionConnectActivatedFor(item *void, $handler fn(String) void) u64
```

### `SettingsPageActionConnectChanged`

Calls handler each time the label, the icon or the visibility changes, and
returns the handler id.
SAFETY: item must be a live Foundation or Vala settings page action.

```foundation
fn SettingsPageActionConnectChanged(item *void, $handler fn() void) u64
```

### `SettingsPageActionIconName`

Returns the symbolic icon name, or an empty text.
SAFETY: item must be a live Foundation or Vala settings page action.

```foundation
fn SettingsPageActionIconName(item *void) String
```

### `SettingsPageActionId`

Returns the stable identifier.
SAFETY: item must be a live Foundation or Vala settings page action.

```foundation
fn SettingsPageActionId(item *void) String
```

### `SettingsPageActionLabel`

Returns the button text.
SAFETY: item must be a live Foundation or Vala settings page action.

```foundation
fn SettingsPageActionLabel(item *void) String
```

### `SettingsPageActionPage`

Returns the page that shows the action.
SAFETY: item must be a live Foundation or Vala settings page action.

```foundation
fn SettingsPageActionPage(item *void) String
```

### `SettingsPageActionSetLabel`

Updates the button text.
SAFETY: item must be a live Foundation settings page action.

```foundation
fn SettingsPageActionSetLabel(item *void, label String) void
```

### `SettingsPageActionSetVisible`

Shows or hides the action.
SAFETY: item must be a live Foundation settings page action.

```foundation
fn SettingsPageActionSetVisible(item *void, visible bool) void
```

### `SettingsPageActionType`

Registers the Foundation settings page action type once.

```foundation
fn SettingsPageActionType() usize
```

### `SettingsPageActionVisible`

Returns whether the shell shows the action.
SAFETY: item must be a live Foundation or Vala settings page action.

```foundation
fn SettingsPageActionVisible(item *void) bool
```

### `SettingsPageWifi`

The Wi-Fi page, reached from the Wi-Fi tile and Settings, Network.

```foundation
fn SettingsPageWifi() String
```

### `SettingsPageWifiNetwork`

Every saved network of the Wi-Fi page; the action receives the network name.

```foundation
fn SettingsPageWifiNetwork() String
```

### `ShellSurfaceProviderType`

Returns the GType of SingularityShellSurfaceProvider (8 slots).

```foundation
fn ShellSurfaceProviderType() usize
```

### `SurfaceContent`

Creates the provider's content widget on the given monitor.

SAFETY: Keep the surface provider and monitor alive during creation.
The caller owns the returned widget reference, if any.

```foundation
fn SurfaceContent(instance *void, monitor *void) *void
```

### `SurfaceInfoOf`

Reads metadata only from a registered surface provider.

SAFETY: A non-null instance must be a live GObject. Keep it alive
through all four property reads. The result holds only copied values.

```foundation
fn SurfaceInfoOf(instance *void) Option<SurfaceInfo>
```

### `TaskCompleteBool`

Completes a GIO GAsyncReadyCallback immediately with a boolean result.
SAFETY: source, cancellable, callback and userData must follow GIO ABI.

```foundation
fn TaskCompleteBool(source *void, cancellable *void, callback *void, userData *void, result bool) void
```

### `TaskCompletePointer`

Completes a GIO GAsyncReadyCallback immediately with a pointer result.
SAFETY: source, cancellable, callback and userData must follow GIO ABI.

```foundation
fn TaskCompletePointer(source *void, cancellable *void, callback *void, userData *void, result *void) void
```

### `TaskPropagateBool`

Propagates a boolean result from a GTask in a *_finish method.
SAFETY: res must be a completed GTask; error may be null or a GError**.

```foundation
fn TaskPropagateBool(res *void, error **void) bool
```

### `TaskPropagatePointer`

Propagates a pointer result from a GTask in a *_finish method.
SAFETY: res must be a completed GTask; error may be null or a GError**.

```foundation
fn TaskPropagatePointer(res *void, error **void) *void
```

### `ToggleSurface`

Toggles the provider's owned surface.

SAFETY: Keep the surface provider alive until its toggle hook returns.

```foundation
fn ToggleSurface(instance *void) void
```

### `VerifyCatalog`

Reports whether signature, the base64 text of the .sig file, is a valid
signature of the catalog bytes under the catalog key.

```foundation
fn VerifyCatalog(index bytes.Bytes, signature String) bool
```

### `VerifyCatalogWith`

Reports whether signature, the base64 text of the .sig file, is a valid
signature of the catalog bytes under key, a base64 Ed25519 public key.

```foundation
fn VerifyCatalogWith(key String, index bytes.Bytes, signature String) bool
```

### `VisitVpnConnections`

Visits one provider's connection snapshot. Clone items retained by a row.

```foundation
fn VisitVpnConnections(provider gobject.Object, visit fn(VpnConnection) void) void
```

### `VisitWidgetSizes`

Visits each supported grid size in provider order.

SAFETY: Keep the provider and its size array alive throughout the
visit. The callback receives a copy and must not invalidate the array.

```foundation
fn VisitWidgetSizes(provider *void, visit fn(WidgetSize) void) void
```

### `VpnConnectionType`

Returns the GType of SingularityVpnConnection (11 slots).

```foundation
fn VpnConnectionType() usize
```

### `VpnProviderType`

Returns the GType of SingularityVpnProvider (3 slots).

```foundation
fn VpnProviderType() usize
```

### `WallpaperProviderType`

Returns the GType of SingularityWallpaperProvider (10 slots).

```foundation
fn WallpaperProviderType() usize
```

### `WidgetHost`

Returns the provider host.

SAFETY: Keep the widget provider alive while copying its owner ID.

```foundation
fn WidgetHost(provider *void) String
```

### `WidgetIcon`

Returns the icon name.

SAFETY: Keep the provider alive while copying its icon name.

```foundation
fn WidgetIcon(provider *void) String
```

### `WidgetId`

Returns the stable provider ID.

SAFETY: Keep the widget provider alive until its ID has been copied.

```foundation
fn WidgetId(provider *void) String
```

### `WidgetName`

Returns the display name.

SAFETY: Keep the provider alive while copying its display name.

```foundation
fn WidgetName(provider *void) String
```
