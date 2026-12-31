---
title: sinty.shellplugins
description: Public Foundation API of sinty.shellplugins, generated from the .fn sources.
sidebar:
  order: 50
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/shellplugins).

## Types

### `DockContextMenuProvider`

DockContextMenuProvider: adds rows to the app context menu.

```foundation
struct DockContextMenuProvider
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) DockContextMenuProvider
```

##### `Close`

Forgets the provider, once no dock uses it.

```foundation
fn Close(self) void
```

##### `PopulateContextMenu`

```foundation
fn PopulateContextMenu(self, menu sinty.ContextMenu, request DockContextMenuRequest) bool
```

### `DockContextMenuRequest`

DockContextMenuRequest: the app a dock context menu opens for.

```foundation
struct DockContextMenuRequest
```

#### Fields

##### `AppId`

```foundation
AppId String
```

##### `DisplayName`

```foundation
DisplayName String
```

##### `IsRunning`

```foundation
IsRunning bool
```

##### `IsPinnedApp`

```foundation
IsPinnedApp bool
```

##### `WinCount`

```foundation
WinCount i32
```

### `DockItemActions`

What a DockItemExtension answers for an app: whether it decorates the item, the picture
that replaces its icon, the widget beside it and the widget over its icon.

```foundation
struct DockItemActions
```

#### Fields

##### `Matches`

```foundation
Matches fn(String) bool
```

##### `IconOverride`

```foundation
IconOverride fn(String) Option<sit.Texture>
```

##### `SuffixWidget`

```foundation
SuffixWidget fn(String) Option<sit.WidgetRef>
```

##### `IconOverlay`

```foundation
IconOverlay fn(String) Option<sit.WidgetRef>
```

### `DockItemExtension`

DockItemExtension: an item decorator registered on the dock.

```foundation
struct DockItemExtension
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) DockItemExtension
```

##### `Close`

Forgets the extension, once no dock uses it.

```foundation
fn Close(self) void
```

##### `CreateIconOverlay`

```foundation
fn CreateIconOverlay(self, appId String) Option<sit.WidgetRef>
```

##### `CreateSuffixWidget`

```foundation
fn CreateSuffixWidget(self, appId String) Option<sit.WidgetRef>
```

##### `DisconnectChanged`

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `EmitChanged`

DockItemExtension.changed: tells the dock to ask again for an app, or for every app
when appId is empty.

```foundation
fn EmitChanged(self, appId String) void
```

##### `IconOverride`

```foundation
fn IconOverride(self, appId String) Option<sit.Texture>
```

##### `Matches`

```foundation
fn Matches(self, appId String) bool
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn(String) void) i32
```

### `NotificationClosure`

A notification that ended and why.

```foundation
struct NotificationClosure
```

#### Fields

##### `Id`

```foundation
Id u32
```

##### `Reason`

```foundation
Reason u32
```

### `PanelWidgetPlacement`

A widget a plugin adds to the top panel: Start is the left side, Center the middle and
End the right side.

```foundation
struct PanelWidgetPlacement
```

#### Fields

##### `Widget`

```foundation
Widget sit.WidgetRef
```

##### `Alignment`

```foundation
Alignment sit.Align
```

### `PluginContext`

PluginContext: what the shell offers its plugins. The panel, the dock, the sidebar, the
overview and the settings pages listen to it with OnEvent.

```foundation
struct PluginContext
```

#### Methods

##### `AddClockSuffixWidget`

Adds a widget to the right of the clock in the panel.

```foundation
fn AddClockSuffixWidget(self, widget sit.Widget) void
```

##### `AddDockContextMenuProvider`

```foundation
fn AddDockContextMenuProvider(self, provider DockContextMenuProvider) void
```

##### `AddDockItemExtension`

```foundation
fn AddDockItemExtension(self, entry DockItemExtension) void
```

##### `AddOverviewWidget`

```foundation
fn AddOverviewWidget(self, provider sinty.OverviewWidgetProvider) void
```

##### `AddPanelWidget`

```foundation
fn AddPanelWidget(self, widget sit.Widget, alignment sit.Align) void
```

##### `AddQuickTile`

Adds a tile to the quick settings grid. A tile the user has never seen is shown;
afterwards the choice made in the quick settings editor is kept.

```foundation
fn AddQuickTile(self, tile QuickTile) void
```

##### `AddSearchProvider`

```foundation
fn AddSearchProvider(self, provider sinty.SearchProvider) void
```

##### `AddSettingsPageAction`

Adds a button to a built-in settings page.

```foundation
fn AddSettingsPageAction(self, entry SettingsPageAction) void
```

##### `AddShellSurfaceProvider`

```foundation
fn AddShellSurfaceProvider(self, provider ShellSurfaceProvider) void
```

##### `AddSidebarWidget`

Adds a widget to the quick settings of the sidebar.

```foundation
fn AddSidebarWidget(self, widget sit.Widget) void
```

##### `AddVpnProvider`

```foundation
fn AddVpnProvider(self, provider sinty.VpnProvider) void
```

##### `AddWallpaperProvider`

```foundation
fn AddWallpaperProvider(self, provider sinty.WallpaperProvider) void
```

##### `Clone`

Another handle of the same context.

```foundation
fn Clone(self) PluginContext
```

##### `Disconnect`

```foundation
fn Disconnect(self, id i32) void
```

##### `DismissNotification`

Asks the shell to close a notification.

```foundation
fn DismissNotification(self, id u32) void
```

##### `EachDockContextMenuProvider`

Runs use on every menu provider plugins have added.

```foundation
fn EachDockContextMenuProvider(self, use fn(DockContextMenuProvider) void) void
```

##### `EachDockItemExtension`

Runs use on every item extension plugins have added.

```foundation
fn EachDockItemExtension(self, use fn(DockItemExtension) void) void
```

##### `EmitNotification`

Tells the plugins about a notification the shell received.

```foundation
fn EmitNotification(self, $notification PluginNotification) void
```

##### `EmitNotificationClosed`

```foundation
fn EmitNotificationClosed(self, id u32, reason u32) void
```

##### `Notify`

Sends a desktop notification in the name of the shell.

```foundation
fn Notify(self, summary String, body String) void
```

##### `NotifyWith`

Sends a desktop notification with a name of its own and an icon.

```foundation
fn NotifyWith(self, name String, summary String, body String, icon String) void
```

##### `OnEvent`

Connects handler to every PluginEvent and returns its id.

```foundation
fn OnEvent(self, $handler fn(PluginEvent) void) i32
```

##### `QuickTiles`

```foundation
fn QuickTiles(self) col.Vec<QuickTile>
```

##### `RemoveClockSuffixWidget`

```foundation
fn RemoveClockSuffixWidget(self, widget sit.Widget) void
```

##### `RemoveDockContextMenuProvider`

```foundation
fn RemoveDockContextMenuProvider(self, provider DockContextMenuProvider) void
```

##### `RemoveDockItemExtension`

```foundation
fn RemoveDockItemExtension(self, entry DockItemExtension) void
```

##### `RemoveOverviewWidget`

```foundation
fn RemoveOverviewWidget(self, provider sinty.OverviewWidgetProvider) void
```

##### `RemovePanelWidget`

```foundation
fn RemovePanelWidget(self, widget sit.Widget) void
```

##### `RemoveQuickTile`

```foundation
fn RemoveQuickTile(self, tile QuickTile) void
```

##### `RemoveSearchProvider`

```foundation
fn RemoveSearchProvider(self, provider sinty.SearchProvider) void
```

##### `RemoveSettingsPageAction`

```foundation
fn RemoveSettingsPageAction(self, entry SettingsPageAction) void
```

##### `RemoveShellSurfaceProvider`

```foundation
fn RemoveShellSurfaceProvider(self, provider ShellSurfaceProvider) void
```

##### `RemoveSidebarWidget`

```foundation
fn RemoveSidebarWidget(self, widget sit.Widget) void
```

##### `RemoveVpnProvider`

```foundation
fn RemoveVpnProvider(self, providerId String) void
```

##### `RemoveWallpaperProvider`

```foundation
fn RemoveWallpaperProvider(self, provider sinty.WallpaperProvider) void
```

##### `SettingsPageActions`

The actions plugins added to page.

```foundation
fn SettingsPageActions(self, page String) col.Vec<SettingsPageAction>
```

##### `SidebarWidgets`

```foundation
fn SidebarWidgets(self) col.Vec<sit.WidgetRef>
```

##### `SwitchWorkspace`

Asks the shell to switch to the workspace at a zero-based index.

```foundation
fn SwitchWorkspace(self, index i32) void
```

##### `UpdateWorkspaces`

Replaces the workspaces plugins see.

```foundation
fn UpdateWorkspaces(self, $list col.Vec<WorkspaceDescriptor>) void
```

##### `Workspaces`

```foundation
fn Workspaces(self) col.Vec<WorkspaceDescriptor>
```

### `PluginNotification`

A notification as plugins receive it.

```foundation
struct PluginNotification
```

#### Fields

##### `Id`

```foundation
Id u32
```

##### `AppName`

```foundation
AppName String
```

##### `Summary`

```foundation
Summary String
```

##### `Body`

```foundation
Body String
```

##### `Icon`

```foundation
Icon String
```

### `PluginRequest`

A notification a plugin asks the shell to show.

```foundation
struct PluginRequest
```

#### Fields

##### `Name`

```foundation
Name String
```

##### `Summary`

```foundation
Summary String
```

##### `Body`

```foundation
Body String
```

##### `Icon`

```foundation
Icon String
```

### `QuickTile`

QuickTile: a tile in the quick settings grid of the sidebar, registered with
PluginContext.AddQuickTile. The user can reorder it and hide it like any other tile.

```foundation
struct QuickTile
```

#### Methods

##### `Active`

```foundation
fn Active(self) bool
```

##### `Click`

Handles a click from the shell.

```foundation
fn Click(self) void
```

##### `Clone`

Another handle of the same tile.

```foundation
fn Clone(self) QuickTile
```

##### `CreateDetailPage`

Builds the detail page.

```foundation
fn CreateDetailPage(self) Option<sit.WidgetRef>
```

##### `DetailTitle`

Title of the detail page, the tile title unless set.

```foundation
fn DetailTitle(self) String
```

##### `Disconnect`

```foundation
fn Disconnect(self, id i32) void
```

##### `HasDetailPage`

```foundation
fn HasDetailPage(self) bool
```

##### `IconName`

```foundation
fn IconName(self) String
```

##### `Id`

Stable identifier, stored in the tile order and visibility settings.

```foundation
fn Id(self) String
```

##### `OnEvent`

Connects handler to what the tile reports.

```foundation
fn OnEvent(self, $handler fn(QuickTileEvent) void) i32
```

##### `OpenDetailPage`

Opens the detail page in the sidebar, as the chevron does.

```foundation
fn OpenDetailPage(self) void
```

##### `SetActive`

```foundation
fn SetActive(self, active bool) void
```

##### `SetDetailPage`

Sets the factory of the detail page. The shell calls it each time the user opens the page.

```foundation
fn SetDetailPage(self, $factory fn() sit.WidgetRef) void
```

##### `SetDetailTitle`

```foundation
fn SetDetailTitle(self, title String) void
```

##### `SetIconName`

```foundation
fn SetIconName(self, iconName String) void
```

##### `SetSubtitle`

```foundation
fn SetSubtitle(self, subtitle String) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, title String) void
```

##### `SetToggleable`

Lets a click flip the highlight, or leaves it to the owner of the tile.

```foundation
fn SetToggleable(self, toggleable bool) void
```

##### `Subtitle`

```foundation
fn Subtitle(self) String
```

##### `Title`

```foundation
fn Title(self) String
```

### `SettingsPageAction`

SettingsPageAction: a button a plugin adds to a built-in settings page with
PluginContext.AddSettingsPageAction.

```foundation
struct SettingsPageAction
```

#### Methods

##### `Activate`

```foundation
fn Activate(self) void
```

##### `ActivateFor`

```foundation
fn ActivateFor(self, target String) void
```

##### `Clone`

Another handle of the same action.

```foundation
fn Clone(self) SettingsPageAction
```

##### `Disconnect`

```foundation
fn Disconnect(self, id i32) void
```

##### `IconName`

```foundation
fn IconName(self) Option<String>
```

##### `Id`

```foundation
fn Id(self) String
```

##### `Label`

```foundation
fn Label(self) String
```

##### `OnEvent`

Connects handler to what the action reports.

```foundation
fn OnEvent(self, $handler fn(SettingsPageActionEvent) void) i32
```

##### `Page`

The page showing the button.

```foundation
fn Page(self) String
```

##### `SetLabel`

```foundation
fn SetLabel(self, label String) void
```

##### `SetVisible`

```foundation
fn SetVisible(self, visible bool) void
```

##### `Visible`

```foundation
fn Visible(self) bool
```

### `ShellPlugin`

A plugin of the shell, made by its module.

```foundation
struct ShellPlugin
```

#### Methods

##### `Activate`

Turns the plugin on, once.

```foundation
fn Activate(self, context PluginContext) void
```

##### `Clone`

```foundation
fn Clone(self) ShellPlugin
```

##### `Deactivate`

Turns the plugin off, so it takes back what it added.

```foundation
fn Deactivate(self, context PluginContext) void
```

##### `Handle`

The text a module returns from its entry.

```foundation
fn Handle(self) String
```

##### `IsActive`

```foundation
fn IsActive(self) bool
```

##### `SettingsWidget`

The widget the plugin shows in its settings page.

```foundation
fn SettingsWidget(self) Option<sit.WidgetRef>
```

### `ShellPluginActions`

What a plugin does when the shell turns it on and off, and the widget of its settings page.

```foundation
struct ShellPluginActions
```

#### Fields

##### `Activate`

```foundation
Activate fn(PluginContext) void
```

##### `Deactivate`

```foundation
Deactivate fn(PluginContext) void
```

##### `SettingsWidget`

```foundation
SettingsWidget fn() Option<sit.WidgetRef>
```

### `ShellSurfaceActions`

What a provider does for its role. Content answers ContentInjection, Activate and
Deactivate answer SurfaceOwnership, Toggle answers the overviews and the launcher.

```foundation
struct ShellSurfaceActions
```

#### Fields

##### `Content`

```foundation
Content fn(sit.Monitor) Option<sit.WidgetRef>
```

##### `Activate`

```foundation
Activate fn(sit.Monitor) void
```

##### `Deactivate`

```foundation
Deactivate fn(sit.Monitor) void
```

##### `Toggle`

```foundation
Toggle fn() void
```

### `ShellSurfaceProvider`

ShellSurfaceProvider: a replacement for one of the surfaces of the shell, registered with
PluginContext.AddShellSurfaceProvider. The highest priority wins a role.

```foundation
struct ShellSurfaceProvider
```

#### Fields

##### `Role`

```foundation
Role ShellRole
```

##### `Mode`

```foundation
Mode ShellSurfaceMode
```

##### `Priority`

```foundation
Priority i32
```

##### `Anchor`

```foundation
Anchor ShellSurfaceAnchor
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) ShellSurfaceProvider
```

##### `CreateContent`

```foundation
fn CreateContent(self, monitor sit.Monitor) Option<sit.WidgetRef>
```

##### `SurfaceActivate`

```foundation
fn SurfaceActivate(self, monitor sit.Monitor) void
```

##### `SurfaceDeactivate`

```foundation
fn SurfaceDeactivate(self, monitor sit.Monitor) void
```

##### `Toggle`

```foundation
fn Toggle(self) void
```

### `ShellSurfaceRegistry`

ShellSurfaceRegistry: the providers that claim a role of the shell.

```foundation
struct ShellSurfaceRegistry
```

#### Methods

##### `Add`

```foundation
fn Add(self, provider ShellSurfaceProvider) void
```

##### `Claimant`

The provider with the highest priority that claims role.

```foundation
fn Claimant(self, role ShellRole) Option<ShellSurfaceProvider>
```

##### `IsClaimed`

Tells whether a provider claims role, so the built-in surface stays away.

```foundation
fn IsClaimed(self, role ShellRole) bool
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Remove`

```foundation
fn Remove(self, provider ShellSurfaceProvider) void
```

### `WorkspaceDescriptor`

The name, state and zero-based position of a workspace.

```foundation
struct WorkspaceDescriptor
```

#### Fields

##### `Name`

```foundation
Name String
```

##### `Active`

```foundation
Active bool
```

##### `Index`

```foundation
Index i32
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) WorkspaceDescriptor
```

## Enums

### `PluginEvent`

What the plugins and the shell tell each other through the PluginContext.

```foundation
enum PluginEvent
```

#### Variants

##### `PanelWidgetAdded`

```foundation
PanelWidgetAdded(PanelWidgetPlacement)
```

##### `PanelWidgetRemoved`

```foundation
PanelWidgetRemoved(sit.WidgetRef)
```

##### `SidebarWidgetAdded`

```foundation
SidebarWidgetAdded(sit.WidgetRef)
```

##### `SidebarWidgetRemoved`

```foundation
SidebarWidgetRemoved(sit.WidgetRef)
```

##### `ClockSuffixWidgetAdded`

```foundation
ClockSuffixWidgetAdded(sit.WidgetRef)
```

##### `ClockSuffixWidgetRemoved`

```foundation
ClockSuffixWidgetRemoved(sit.WidgetRef)
```

##### `DockContextMenuProviderAdded`

```foundation
DockContextMenuProviderAdded(DockContextMenuProvider)
```

##### `DockContextMenuProviderRemoved`

```foundation
DockContextMenuProviderRemoved(DockContextMenuProvider)
```

##### `DockItemExtensionAdded`

```foundation
DockItemExtensionAdded(DockItemExtension)
```

##### `DockItemExtensionRemoved`

```foundation
DockItemExtensionRemoved(DockItemExtension)
```

##### `OverviewWidgetAdded`

```foundation
OverviewWidgetAdded(sinty.OverviewWidgetProvider)
```

##### `OverviewWidgetRemoved`

```foundation
OverviewWidgetRemoved(sinty.OverviewWidgetProvider)
```

##### `SearchProviderAdded`

```foundation
SearchProviderAdded(sinty.SearchProvider)
```

##### `SearchProviderRemoved`

```foundation
SearchProviderRemoved(sinty.SearchProvider)
```

##### `VpnProviderAdded`

```foundation
VpnProviderAdded(sinty.VpnProvider)
```

##### `VpnProviderRemoved`

```foundation
VpnProviderRemoved(String)
```

##### `WallpaperProviderAdded`

```foundation
WallpaperProviderAdded(sinty.WallpaperProvider)
```

##### `WallpaperProviderRemoved`

```foundation
WallpaperProviderRemoved(sinty.WallpaperProvider)
```

##### `QuickTileAdded`

```foundation
QuickTileAdded(QuickTile)
```

##### `QuickTileRemoved`

```foundation
QuickTileRemoved(QuickTile)
```

##### `SettingsPageActionAdded`

```foundation
SettingsPageActionAdded(SettingsPageAction)
```

##### `SettingsPageActionRemoved`

```foundation
SettingsPageActionRemoved(SettingsPageAction)
```

##### `ShellSurfaceProviderAdded`

```foundation
ShellSurfaceProviderAdded(ShellSurfaceProvider)
```

##### `ShellSurfaceProviderRemoved`

```foundation
ShellSurfaceProviderRemoved(ShellSurfaceProvider)
```

##### `NotificationReceived`

```foundation
NotificationReceived(PluginNotification)
```

##### `NotificationDismissRequested`

```foundation
NotificationDismissRequested(u32)
```

##### `NotificationClosed`

```foundation
NotificationClosed(NotificationClosure)
```

##### `NotificationRequested`

```foundation
NotificationRequested(PluginRequest)
```

##### `WorkspacesChanged`

```foundation
WorkspacesChanged
```

##### `WorkspaceSwitchRequested`

```foundation
WorkspaceSwitchRequested(i32)
```

### `QuickTileEvent`

What a QuickTile reports.

```foundation
enum QuickTileEvent
```

#### Variants

##### `Changed`

The title, subtitle, icon or highlight changed.

```foundation
Changed
```

##### `Toggled`

A click flipped the highlight of a toggleable tile.

```foundation
Toggled(bool)
```

##### `Clicked`

```foundation
Clicked
```

##### `DetailPageRequested`

```foundation
DetailPageRequested
```

### `SettingsPageActionEvent`

What a SettingsPageAction reports.

```foundation
enum SettingsPageActionEvent
```

#### Variants

##### `Changed`

The label, icon or visibility changed.

```foundation
Changed
```

##### `Activated`

```foundation
Activated
```

##### `ActivatedFor`

The action was picked on one item of the page, which the text names.

```foundation
ActivatedFor(String)
```

### `ShellRole`

The replaceable surfaces of the shell.

```foundation
enum ShellRole
```

#### Variants

##### `Dock`

```foundation
Dock
```

##### `Panel`

```foundation
Panel
```

##### `Overview`

```foundation
Overview
```

##### `Workspaces`

```foundation
Workspaces
```

##### `Launcher`

```foundation
Launcher
```

##### `Notifications`

```foundation
Notifications
```

### `ShellSurfaceAnchor`

Screen edge of the window the shell keeps for a ContentInjection provider.

```foundation
enum ShellSurfaceAnchor
```

#### Variants

##### `Top`

```foundation
Top
```

##### `Bottom`

```foundation
Bottom
```

##### `Left`

```foundation
Left
```

##### `Right`

```foundation
Right
```

##### `Fullscreen`

```foundation
Fullscreen
```

### `ShellSurfaceMode`

```foundation
enum ShellSurfaceMode
```

#### Variants

##### `ContentInjection`

The shell keeps the layer-shell window and embeds the content of the provider.

```foundation
ContentInjection
```

##### `SurfaceOwnership`

The provider owns its layer-shell surface; the shell tells it when to show and hide.

```foundation
SurfaceOwnership
```

## Functions

### `AddPluginStyle`

Adds the style a plugin brings with it, above the theme and below the user overrides.

```foundation
fn AddPluginStyle(css String) sit.CssProvider
```

### `AddWidgetTick`

Keeps the update of a widget until the widget goes away and returns its key.

```foundation
fn AddWidgetTick(widget sit.Widget, seconds u32, $update fn() void) String
```

### `IsSameWidget`

Tells whether two widgets are the same one.

```foundation
fn IsSameWidget(first sit.Widget, second sit.Widget) bool
```

### `LoadShellPlugin`

Opens the module of a plugin. Its entry returns the handle of a ShellPlugin; a module with only
an activate and a deactivate entry works too.

```foundation
fn LoadShellPlugin(path String, name String) Result<ShellPlugin, String>
```

### `NewDockContextMenuProvider`

```foundation
fn NewDockContextMenuProvider(key String, $populate fn(sinty.ContextMenu, DockContextMenuRequest) bool) DockContextMenuProvider
```

### `NewDockItemExtension`

Creates the extension with a key, replacing the actions of one that has it already.

```foundation
fn NewDockItemExtension(key String, $actions DockItemActions) DockItemExtension
```

### `NewQuickTile`

Creates a tile with a reverse-DNS identifier.

```foundation
fn NewQuickTile(tileId String, title String, iconName String) QuickTile
```

### `NewSettingsPageAction`

Creates an action with a reverse-DNS identifier for one of the pages above.

```foundation
fn NewSettingsPageAction(actionId String, page String, label String, $iconName Option<String>) SettingsPageAction
```

### `NewShellPlugin`

Creates the plugin of a module.

```foundation
fn NewShellPlugin($actions ShellPluginActions) ShellPlugin
```

### `NewShellSurfaceProvider`

```foundation
fn NewShellSurfaceProvider(role ShellRole, mode ShellSurfaceMode, priority i32, anchor ShellSurfaceAnchor, $actions ShellSurfaceActions) ShellSurfaceProvider
```

### `NoSettings`

Answers for a plugin that has no settings of its own.

```foundation
fn NoSettings() Option<sit.WidgetRef>
```

### `PlainOverviewWidget`

An overview widget whose instances have nothing to configure.

```foundation
fn PlainOverviewWidget(id String, owner String, name String, icon String, sizes col.Vec<sinty.WidgetSize>, $create fn(sinty.WidgetSize) sit.WidgetRef) sinty.OverviewWidgetProvider
```

### `PluginAppKey`

An app id as desktop files and windows spell it, in lower case and without the suffix.

```foundation
fn PluginAppKey(appId String) String
```

### `PluginContextDefault`

Gives the context shared by the shell and the plugins.

```foundation
fn PluginContextDefault() PluginContext
```

### `PluginIcon`

```foundation
fn PluginIcon(name String, pixels i32) sit.Image
```

### `PluginLabel`

A label with style classes.

```foundation
fn PluginLabel(value String, classes [String]) sit.Label
```

### `PluginNote`

A line of text with the margins of a plugin page.

```foundation
fn PluginNote(message String) sit.WidgetRef
```

### `PluginPage`

The box a settings page of a plugin starts from.

```foundation
fn PluginPage() sit.Box
```

### `PluginPanelButton`

A flat button for the top panel.

```foundation
fn PluginPanelButton(icon String, tooltip String) sit.Button
```

### `PluginSidebarHeader`

The icon and title line of a sidebar widget.

```foundation
fn PluginSidebarHeader(icon String, title String) sit.Box
```

### `PluginSymbol`

The name of an entry of the module with a plugin name, as "translate-tile" and "plugin".

```foundation
fn PluginSymbol(module String, entry String) String
```

### `PluralCount`

A count for a text with a plural form.

```foundation
fn PluralCount(count i32) u64
```

### `RemovePluginStyle`

```foundation
fn RemovePluginStyle(provider sit.CssProvider) void
```

### `RepeatForWidget`

Runs update now and every so many seconds until the widget goes away.

```foundation
fn RepeatForWidget(widget sit.Widget, seconds u32, $update fn() void) String
```

### `RunWidgetTick`

Runs the update of a widget now.

```foundation
fn RunWidgetTick(key String) void
```

### `SameExtension`

Another handle of an extension a plugin may hold.

```foundation
fn SameExtension(extension Option<DockItemExtension>) Option<DockItemExtension>
```

### `SetPluginMargins`

```foundation
fn SetPluginMargins(widget sit.Widget, horizontal i32, vertical i32) void
```

### `SettingsPageActionWifi`

The Wi-Fi page, reached from the Wi-Fi tile and Settings, Network.

```foundation
fn SettingsPageActionWifi() String
```

### `SettingsPageActionWifiNetwork`

Every saved network of the Wi-Fi page.

```foundation
fn SettingsPageActionWifiNetwork() String
```

### `ShellPluginOf`

The plugin with the handle a module returned.

```foundation
fn ShellPluginOf(handle String) Option<ShellPlugin>
```

### `ShellRoleFromKey`

```foundation
fn ShellRoleFromKey(key String) ShellRole
```

### `ShellRoleKey`

```foundation
fn ShellRoleKey(role ShellRole) String
```

### `ShellSurfaceRegistryDefault`

```foundation
fn ShellSurfaceRegistryDefault() ShellSurfaceRegistry
```

### `WidgetSizes`

A list of the sizes an overview widget comes in.

```foundation
fn WidgetSizes(sizes [sinty.WidgetSize]) col.Vec<sinty.WidgetSize>
```
