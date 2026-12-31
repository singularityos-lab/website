---
title: sinty part 3 of 10
description: Public Foundation API of sinty, part 3 of 10, generated from the .fn sources.
sidebar:
  order: 1.2727272727272727
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sinty).

Part 3 of 10 of the sinty reference (119 declarations).

- [Package overview](/developer/reference/libsinty/sinty/)
- [Previous part](/developer/reference/libsinty/sinty-part-02/)
- [Next part](/developer/reference/libsinty/sinty-part-04/)

## Types

### `OsdOverlay`

Top-centre pill OSD overlay for transient system feedback: volume,
brightness, keyboard backlight and caps/num-lock. It anchors to the top of
the primary monitor through the layer shell and hides itself shortly after.

```foundation
struct OsdOverlay
```

#### Fields

##### `Window`

Holds the window.

```foundation
Window sit.Window
```

#### Methods

##### `ShowLevel`

Shows a named level, such as the volume, with its value and an
optional note.

```foundation
fn ShowLevel(self, iconName String, value f64, title String, note String, muted bool, max f64) void
```

##### `ShowMedia`

Shows the track that started playing, with its cover or app icon.

```foundation
fn ShowMedia(self, cover Option<sit.Paintable>, appId String, title String, artist String, playing bool) void
```

##### `ShowOsd`

Shows an icon with an optional progress value from 0 to 100, or a
negative value for the icon and label only, and hides after 1.5 s.

```foundation
fn ShowOsd(self, iconName String, value f64, message String) void
```

### `OverlaySearch`

Holds a floating search card with a list of matches under the field,
moved with the arrow keys and closed with Escape.

```foundation
struct OverlaySearch
```

#### Fields

##### `Root`

Holds the outer box.

```foundation
Root sit.Box
```

#### Methods

##### `AddItem`

Adds an item at the end.

```foundation
fn AddItem(self, item OverlaySearchItem) void
```

##### `ClearItems`

Removes every item.

```foundation
fn ClearItems(self) void
```

##### `ClearText`

Empties the field.

```foundation
fn ClearText(self) void
```

##### `Close`

Hides the card.

```foundation
fn Close(self) void
```

##### `EmptyText`

Returns the text shown when nothing matches.

```foundation
fn EmptyText(self) String
```

##### `InternalFilter`

Tells whether the card filters its own items by the text.

```foundation
fn InternalFilter(self) bool
```

##### `OnCloseRequested`

Calls a handler when Escape is pressed.

```foundation
fn OnCloseRequested(self, $handler fn() void) void
```

##### `OnEntryActivated`

Calls a handler with the text when Enter is pressed and no item is
listed.

```foundation
fn OnEntryActivated(self, $handler fn(String) void) void
```

##### `OnItemActivated`

Calls a handler with the identifier of a picked item.

```foundation
fn OnItemActivated(self, $handler fn(String) void) void
```

##### `OnQueryChanged`

Calls a handler with the text after every change.

```foundation
fn OnQueryChanged(self, $handler fn(String) void) void
```

##### `Open`

Shows the card, with an optional starting text, and focuses the
field with everything selected.

```foundation
fn Open(self, prefill String) void
```

##### `Placeholder`

Returns the text in the field's placeholder.

```foundation
fn Placeholder(self) String
```

##### `SetEmptyText`

Changes the text shown when nothing matches.

```foundation
fn SetEmptyText(self, value String) void
```

##### `SetInternalFilter`

Lets the card filter its own items, or leaves filtering to the
owner, who listens to OnQueryChanged and sets the items.

```foundation
fn SetInternalFilter(self, internal bool) void
```

##### `SetItems`

Replaces the items.

```foundation
fn SetItems(self, items [OverlaySearchItem]) void
```

##### `SetPlaceholder`

Changes the text shown while the field is empty.

```foundation
fn SetPlaceholder(self, placeholder String) void
```

##### `SetShowList`

Shows or hides the list of matches, for a search that only takes
text.

```foundation
fn SetShowList(self, shown bool) void
```

##### `SetTopOffset`

Changes the gap above the card.

```foundation
fn SetTopOffset(self, offset i32) void
```

##### `ShowList`

Tells whether the list of matches is shown.

```foundation
fn ShowList(self) bool
```

##### `Text`

Returns the text typed.

```foundation
fn Text(self) String
```

##### `TopOffset`

Returns the gap above the card.

```foundation
fn TopOffset(self) i32
```

### `OverlaySearchItem`

Holds one entry of an overlay search list.

```foundation
struct OverlaySearchItem
```

#### Fields

##### `Id`

Holds the identifier reported when the entry is picked.

```foundation
Id String
```

##### `IconName`

Holds the icon name.

```foundation
IconName String
```

##### `Title`

Holds the title.

```foundation
Title String
```

##### `Subtitle`

Holds an optional line under the title, empty for none.

```foundation
Subtitle String
```

##### `Hotkey`

Holds an optional shortcut label, empty for none.

```foundation
Hotkey String
```

##### `Category`

Holds an optional category, empty for none.

```foundation
Category String
```

### `OverviewInstanceConfigChange`

The instance_config_changed signal arguments.

```foundation
struct OverviewInstanceConfigChange
```

#### Fields

##### `InstanceId`

```foundation
InstanceId String
```

##### `Config`

```foundation
Config Option<Variant>
```

### `OverviewWidgetConfigStore`

OverviewWidgetConfigStore: load_config and save_config for overview widget instances.

```foundation
struct OverviewWidgetConfigStore
```

Implements: `col.Cloner<OverviewWidgetConfigStore>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) OverviewWidgetConfigStore
```

##### `LoadConfig`

OverviewWidgetConfigStore.load_config: the saved configuration, or None.

```foundation
fn LoadConfig(self, instanceId String) Option<Variant>
```

##### `SameAs`

Reference identity, as == between two store objects.

```foundation
fn SameAs(self, other OverviewWidgetConfigStore) bool
```

##### `SaveConfig`

OverviewWidgetConfigStore.save_config: saves the configuration; None clears it.

```foundation
fn SaveConfig(self, instanceId String, $config Option<Variant>) void
```

### `OverviewWidgetProvider`

OverviewWidgetProvider: a provider of an overview widget.

```foundation
struct OverviewWidgetProvider
```

Implements: `col.Cloner<OverviewWidgetProvider>`.

#### Methods

##### `CanConfigure`

OverviewWidgetProvider.can_configure.

```foundation
fn CanConfigure(self, instanceId String) bool
```

##### `Clone`

```foundation
fn Clone(self) OverviewWidgetProvider
```

##### `ConfigureInstance`

OverviewWidgetProvider.configure_instance.

```foundation
fn ConfigureInstance(self, instanceId String) void
```

##### `CreateInstance`

OverviewWidgetProvider.create_instance.

```foundation
fn CreateInstance(self, instanceId String, size WidgetSize, $config Option<Variant>) sit.WidgetRef
```

##### `DisplayName`

OverviewWidgetProvider.display_name.

```foundation
fn DisplayName(self) String
```

##### `IconName`

OverviewWidgetProvider.icon_name.

```foundation
fn IconName(self) String
```

##### `Id`

OverviewWidgetProvider.id.

```foundation
fn Id(self) String
```

##### `ProviderId`

OverviewWidgetProvider.provider_id.

```foundation
fn ProviderId(self) String
```

##### `SameAs`

Reference identity, as == between two provider objects.

```foundation
fn SameAs(self, other OverviewWidgetProvider) bool
```

##### `SupportedSizes`

OverviewWidgetProvider.supported_sizes.

```foundation
fn SupportedSizes(self) col.Vec<WidgetSize>
```

### `OverviewWidgetRegistry`

OverviewWidgetRegistry: global registry of overview widget providers.

```foundation
struct OverviewWidgetRegistry
```

#### Methods

##### `Add`

OverviewWidgetRegistry.add: a provider whose id is already present is ignored.

```foundation
fn Add(self, provider OverviewWidgetProvider) void
```

##### `CloseOverview`

OverviewWidgetRegistry.close_overview.

```foundation
fn CloseOverview(self) void
```

##### `ConfigStore`

OverviewWidgetRegistry.config_store getter.

```foundation
fn ConfigStore(self) Option<OverviewWidgetConfigStore>
```

##### `DisconnectChanged`

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `DisconnectCloseOverviewRequested`

```foundation
fn DisconnectCloseOverviewRequested(self, id i32) void
```

##### `DisconnectInstanceConfigChanged`

```foundation
fn DisconnectInstanceConfigChanged(self, id i32) void
```

##### `Find`

OverviewWidgetRegistry.find.

```foundation
fn Find(self, id String) Option<OverviewWidgetProvider>
```

##### `GetInstanceConfig`

OverviewWidgetRegistry.get_instance_config.

```foundation
fn GetInstanceConfig(self, instanceId String) Option<Variant>
```

##### `List`

OverviewWidgetRegistry.list.

```foundation
fn List(self) col.Vec<OverviewWidgetProvider>
```

##### `LoadManifests`

OverviewWidgetRegistry.load_manifests: idempotent.

```foundation
fn LoadManifests(self) void
```

##### `OnChanged`

OverviewWidgetRegistry.changed.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `OnCloseOverviewRequested`

OverviewWidgetRegistry.close_overview_requested.

```foundation
fn OnCloseOverviewRequested(self, $handler fn() void) i32
```

##### `OnInstanceConfigChanged`

OverviewWidgetRegistry.instance_config_changed.

```foundation
fn OnInstanceConfigChanged(self, $handler fn(String, $Option<Variant>) void) i32
```

##### `Remove`

OverviewWidgetRegistry.remove.

```foundation
fn Remove(self, provider OverviewWidgetProvider) void
```

##### `SaveInstanceConfig`

OverviewWidgetRegistry.save_instance_config: False when no host store is set.

```foundation
fn SaveInstanceConfig(self, instanceId String, config Option<Variant>) bool
```

##### `SetConfigStore`

OverviewWidgetRegistry.config_store setter.

```foundation
fn SetConfigStore(self, store Option<OverviewWidgetConfigStore>) void
```

### `PageCanvas`

Holds a page of a word processor: a ruler over a sheet of the page size
that holds the content.

```foundation
struct PageCanvas
```

#### Fields

##### `Box`

Holds the canvas.

```foundation
Box sit.Box
```

##### `Ruler`

Holds the ruler.

```foundation
Ruler RulerWidget
```

#### Methods

##### `LeftMarginMm`

Returns the left margin in millimetres.

```foundation
fn LeftMarginMm(self) f64
```

##### `OnMarginsChanged`

Calls a handler with both margins when the ruler handles move.

```foundation
fn OnMarginsChanged(self, $handler fn(f64, f64) void) void
```

##### `PageWidthMm`

Returns the page width in millimetres.

```foundation
fn PageWidthMm(self) f64
```

##### `RightMarginMm`

Returns the right margin in millimetres.

```foundation
fn RightMarginMm(self) f64
```

##### `SetContentWidget`

Puts a widget on the page in place of the current content.

```foundation
fn SetContentWidget(self, content sit.Widget) void
```

##### `SetLeftMarginMm`

Changes the left margin in millimetres.

```foundation
fn SetLeftMarginMm(self, value f64) void
```

##### `SetPageWidthMm`

Changes the page width in millimetres.

```foundation
fn SetPageWidthMm(self, value f64) void
```

##### `SetRightMarginMm`

Changes the right margin in millimetres.

```foundation
fn SetRightMarginMm(self, value f64) void
```

##### `ShowRuler`

Shows or hides the ruler.

```foundation
fn ShowRuler(self, show bool) void
```

### `PageHero`

Holds the large icon and title that head a page; it can also show the
state of one of the pages below it.

```foundation
struct PageHero
```

#### Fields

##### `Root`

Holds the hero, ready to be placed.

```foundation
Root sit.Box
```

#### Methods

##### `DropState`

```foundation
fn DropState(self, owner sit.Widget) void
```

##### `IconName`

Returns the name of the icon.

```foundation
fn IconName(self) String
```

##### `SetIconName`

Changes the icon, playing its motion when it is shown.

```foundation
fn SetIconName(self, iconName String) void
```

##### `SetTitle`

Changes the title.

```foundation
fn SetTitle(self, title String) void
```

##### `ShowState`

Shows the first state supplied by a widget below the hero.

```foundation
fn ShowState(self, owner sit.Widget, shown String) void
```

##### `Title`

Returns the title.

```foundation
fn Title(self) String
```

##### `Watch`

Makes the hero head a content box.

```foundation
fn Watch(self, content sit.Widget) void
```

### `PageTransition`

Holds the page motion of a stack.

```foundation
struct PageTransition
```

#### Fields

##### `Stack`

```foundation
Stack sit.Stack
```

#### Methods

##### `Back`

```foundation
fn Back(self) void
```

##### `Enabled`

```foundation
fn Enabled(self) bool
```

##### `Forward`

```foundation
fn Forward(self) void
```

##### `OnStarted`

```foundation
fn OnStarted(self, $handler fn(sit.WidgetRef, PageDirection) void) void
```

##### `SetEnabled`

```foundation
fn SetEnabled(self, enabled bool) void
```

### `ParsedOptions`

What a command line asked for.

```foundation
struct ParsedOptions
```

#### Fields

##### `Rest`

Holds the arguments that are not options.

```foundation
Rest texts.List
```

#### Methods

##### `Has`

Tells whether an option was given, by its long name.

```foundation
fn Has(self, name String) bool
```

##### `Value`

Returns the value of an option.

```foundation
fn Value(self, name String) Option<String>
```

### `PatternPad`

Lets the user draw an unlock pattern through a three by three grid of
dots; a line between two dots crosses the dot between them.

```foundation
struct PatternPad
```

#### Fields

##### `Widget`

Holds the pad.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `OnDrawn`

Runs a handler with the drawn sequence, digits 1 to 9.

```foundation
fn OnDrawn(self, $handler fn(String) void) void
```

##### `OnNodeAdded`

Runs a handler each time a dot joins the pattern.

```foundation
fn OnNodeAdded(self, $handler fn() void) void
```

##### `OnTooShort`

Runs a handler when a pattern is shorter than four dots.

```foundation
fn OnTooShort(self, $handler fn() void) void
```

##### `Reset`

Clears the pattern.

```foundation
fn Reset(self) void
```

##### `ShowError`

Shows the pattern as wrong.

```foundation
fn ShowError(self) void
```

### `PermissionSubscription`

Unregisters a desktop permission change handler.

```foundation
struct PermissionSubscription
```

#### Methods

##### `Cancel`

```foundation
fn Cancel(self) void
```

### `PluginWallpapers`

Owns the wallpaper entries registered by one loaded plugin.

```foundation
struct PluginWallpapers
```

#### Methods

##### `Register`

```foundation
fn Register(&self, provider WallpaperProvider) void
```

##### `Remove`

```foundation
fn Remove(&self, id String) void
```

### `PortalRequest`

A file chooser or colour picker request to the desktop portal.

```foundation
struct PortalRequest
```

#### Methods

##### `Close`

```foundation
fn Close(self) void
```

##### `OpenCamera`

Asks for the cameras; the handler gets a PipeWire descriptor, which it must close with ClosePortalDescriptor.

```foundation
fn OpenCamera(self, $done fn($Result<i32, PortalProblem>) void) void
```

##### `OpenFile`

Opens a file chooser. The callback receives a URI or an empty string.

```foundation
fn OpenFile(self, title String, filterName String, patterns texts.List, $done fn(String) void) void
```

##### `OpenScreen`

Lets the user choose a screen or a window to share and gives the stream that shows it.

```foundation
fn OpenScreen(self, options ScreenShareOptions, $done fn($Result<ScreenShare, PortalProblem>) void) void
```

##### `Pending`

```foundation
fn Pending(self) bool
```

##### `PickColor`

```foundation
fn PickColor(self, $done fn(Option<Color>) void) void
```

##### `PickColorOutcome`

```foundation
fn PickColorOutcome(self, $done fn(ColorPick) void) void
```

##### `Screenshot`

Lets the user take a screenshot; the handler gets its URI.

```foundation
fn Screenshot(self, parent String, $done fn($Result<String, PortalProblem>) void) void
```

### `PreferencesGroup`

Holds a group of rows with an optional title and description.

```foundation
struct PreferencesGroup
```

#### Fields

##### `Root`

Holds the group, ready to be placed in a page.

```foundation
Root sit.Box
```

#### Methods

##### `AddHeaderSuffix`

Adds a widget at the end of the header.

```foundation
fn AddHeaderSuffix(self, widget sit.Widget) void
```

##### `AddRow`

```foundation
fn AddRow(self, row sit.Widget) void
```

##### `AsWidget`

```foundation
fn AsWidget(self) sit.WidgetRef
```

##### `Clear`

```foundation
fn Clear(self) void
```

##### `Description`

```foundation
fn Description(self) String
```

##### `EndRows`

Removes every row for good: Clear leaves the rows alive for who puts them back, this ends them and their handlers.

```foundation
fn EndRows(self) void
```

##### `OnRowAdded`

```foundation
fn OnRowAdded(self, $handler fn(sit.WidgetRef) void) void
```

##### `OnRowSelected`

```foundation
fn OnRowSelected(self, $handler fn(Option<sit.ListBoxRow>) void) void
```

##### `RemoveRow`

```foundation
fn RemoveRow(self, row sit.Widget) void
```

##### `RowAt`

```foundation
fn RowAt(self, index i32) sit.WidgetRef
```

##### `RowCount`

```foundation
fn RowCount(self) i32
```

##### `Rows`

```foundation
fn Rows(self) col.Vec<sit.WidgetRef>
```

##### `SelectIndex`

```foundation
fn SelectIndex(self, index i32) void
```

##### `Selectable`

Tells whether one row can be picked and stays highlighted.

```foundation
fn Selectable(self) bool
```

##### `SetDescription`

```foundation
fn SetDescription(self, description String) void
```

##### `SetSelectable`

Lets the user pick one row, which stays highlighted.

```foundation
fn SetSelectable(self, selectable bool) void
```

##### `SetSensitive`

```foundation
fn SetSensitive(self, sensitive bool) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, title String) void
```

##### `Title`

```foundation
fn Title(self) String
```

### `PreferencesPage`

Holds a page of preference groups.

```foundation
struct PreferencesPage
```

#### Fields

##### `Box`

Holds the page.

```foundation
Box sit.Box
```

#### Methods

##### `AddGroup`

```foundation
fn AddGroup(self, group sit.Widget) void
```

##### `AddWidget`

```foundation
fn AddWidget(self, widget sit.Widget) void
```

##### `AppendGroup`

Adds a group at the end of the page.

```foundation
fn AppendGroup(self, group sit.Widget) void
```

##### `AsWidget`

```foundation
fn AsWidget(self) sit.WidgetRef
```

### `PreferencesRow`

Holds a row of a preferences group. Any list row made by this library
can ask for a confirmation in place: its content slides away for a
confirm and a cancel button.

```foundation
struct PreferencesRow
```

#### Fields

##### `Row`

Holds the list row.

```foundation
Row sit.ListBoxRow
```

#### Methods

##### `AddSwipeAction`

Adds an action shown when the row is swiped, and in its menu.

```foundation
fn AddSwipeAction(self, edge SwipeEdge, choice SwipeAction) void
```

##### `AppendSwipeActions`

Adds the swipe actions to a context menu.

```foundation
fn AppendSwipeActions(self, menu ContextMenu) void
```

##### `AsWidget`

Returns the underlying widget reference.

```foundation
fn AsWidget(self) sit.WidgetRef
```

##### `ClearSwipeActions`

Removes every swipe action.

```foundation
fn ClearSwipeActions(self) void
```

##### `CloseSwipe`

Slides the row back over its swipe actions.

```foundation
fn CloseSwipe(self) void
```

##### `ConfirmationBlocksActivation`

Tells whether activating the row should do nothing, because the
confirmation shows or is closing.

```foundation
fn ConfirmationBlocksActivation(self) bool
```

##### `ConfirmationVisible`

Tells whether the confirmation buttons are showing.

```foundation
fn ConfirmationVisible(self) bool
```

##### `OnConfirmationCancelled`

Runs a handler when the cancel button is pressed.

```foundation
fn OnConfirmationCancelled(self, $handler fn() void) void
```

##### `OnConfirmed`

Runs a handler when the confirm button is pressed.

```foundation
fn OnConfirmed(self, $handler fn() void) void
```

##### `RequestConfirmation`

Slides the row content away for a confirm and a cancel button.

```foundation
fn RequestConfirmation(self, confirmLabel String, cancelLabel String, suggested ConfirmationSuggestedAction) void
```

##### `SetSwipeMenu`

Lists the swipe actions in the context menu, or not.

```foundation
fn SetSwipeMenu(self, enabled bool) void
```

##### `SwipeMenu`

Tells whether the context menu lists the swipe actions.

```foundation
fn SwipeMenu(self) bool
```

### `Profile`

A set of settings applied together, with the rules that activate it.

```foundation
struct Profile
```

Implements: `col.Cloner<Profile>`.

#### Fields

##### `Id`

The stable id.

```foundation
Id String
```

##### `Name`

The name the user gave it.

```foundation
Name String
```

##### `IconName`

The icon name.

```foundation
IconName String
```

##### `Builtin`

Whether the system ships it.

```foundation
Builtin bool
```

##### `Shortcut`

The keyboard shortcut that activates it, or empty.

```foundation
Shortcut String
```

##### `Announce`

Whether activating it is announced.

```foundation
Announce bool
```

##### `Rules`

The rules that activate it.

```foundation
Rules col.Vec<ProfileRule>
```

##### `Values`

The settings it changes, sorted by area and key.

```foundation
Values col.Vec<ProfileValue>
```

#### Methods

##### `Areas`

Returns the areas the profile changes, sorted.

```foundation
fn Areas(self) texts.List
```

##### `BestSpecificity`

Returns the specificity of the most specific rule that holds, or 0.

```foundation
fn BestSpecificity(self, facts ProfileFacts) i32
```

##### `ClearArea`

Stops changing every setting of an area.

```foundation
fn ClearArea(&self, area String) void
```

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) Profile
```

##### `CountValues`

Returns how many settings the profile changes.

```foundation
fn CountValues(self) i32
```

##### `GetValue`

Returns the JSON text of one setting, or nothing when the profile
does not change it.

```foundation
fn GetValue(self, area String, key String) Option<String>
```

##### `MatchingRule`

Returns the position of the most specific rule that holds, or -1.

```foundation
fn MatchingRule(self, facts ProfileFacts) i32
```

##### `SetValue`

Sets one setting to a JSON value.

```foundation
fn SetValue(&self, area String, key String, json String) void
```

##### `ToData`

Writes the profile as compact JSON.

```foundation
fn ToData(self) String
```

##### `UnsetValue`

Stops changing one setting.

```foundation
fn UnsetValue(&self, area String, key String) void
```

##### `ValuesFor`

Returns the settings of one area, sorted by key.

```foundation
fn ValuesFor(self, area String) col.Vec<ProfileValue>
```

##### `WriteJson`

Writes the profile as a JSON object.

```foundation
fn WriteJson(self, &writer sjson.Writer) void
```

### `ProfileArea`

```foundation
struct ProfileArea
```

#### Methods

##### `Add`

Adds an option whose value the read and write handlers of Export
keep.

```foundation
fn Add(self, option ProfileOption) ProfileOption
```

##### `Apply`

Writes the values into the options that can be written.

```foundation
fn Apply(self, values col.Map<String>) void
```

##### `BindSetting`

Adds an option kept in a settings key, announced whenever it
changes.

```foundation
fn BindSetting(self, settings gio.Settings, settingsKey String, option ProfileOption) ProfileOption
```

##### `Clone`

Returns an independent handle to the same area.

```foundation
fn Clone(self) ProfileArea
```

##### `Export`

Exports the area on a bus. Options added with Add are read and
written through the handlers; bound options use their settings.
The area stays exported while the returned value is kept.

```foundation
fn Export(self, bus Bus, $read fn(String) Option<String>, $write fn(String, String) void) Option<own Export>
```

##### `ExportBound`

Exports an area whose options are all bound to settings.

```foundation
fn ExportBound(self, bus Bus) Option<own Export>
```

##### `Id`

Returns the area id.

```foundation
fn Id(self) String
```

##### `Info`

Returns what the area is called and which options it has.

```foundation
fn Info(self) ProfileAreaInfo
```

##### `NotifyChanged`

Announces that options changed, locally and once the area is exported.

```foundation
fn NotifyChanged(self, keys texts.List) void
```

##### `ObjectPath`

Returns the object path the area is exported at.

```foundation
fn ObjectPath(self) String
```

##### `OnChanged`

Calls a handler with the keys that changed on this local area.

```foundation
fn OnChanged(self, $handler fn(texts.List) void) void
```

##### `Replace`

Puts an option in place of the one with the same key, such as a
list of VPN connections that changed, and announces it; adds it when
the area has no option with that key.

```foundation
fn Replace(self, option ProfileOption) void
```

##### `SetInfo`

Replaces the area description, keeping its options in place.

```foundation
fn SetInfo(self, info ProfileAreaInfo) void
```

##### `Snapshot`

Returns the current values of the keys that are set, or of every option.

```foundation
fn Snapshot(self, keys texts.List) col.Map<String>
```

##### `Unexported`

Forgets the bus once the export is dropped.

```foundation
fn Unexported(self) void
```

### `ProfileAreaInfo`

What a settings area is called and which options it has.

```foundation
struct ProfileAreaInfo
```

Implements: `col.Cloner<ProfileAreaInfo>`.

#### Fields

##### `Id`

The area id, such as "appearance" or "app:dev.sinty.Write".

```foundation
Id String
```

##### `Label`

The label shown for it.

```foundation
Label String
```

##### `IconName`

The icon name.

```foundation
IconName String
```

##### `Options`

The options, in the order they are shown.

```foundation
Options col.Vec<ProfileOption>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) ProfileAreaInfo
```

##### `Find`

Returns the position of an option, or -1.

```foundation
fn Find(self, key String) i32
```

##### `ToData`

Writes the area as compact JSON.

```foundation
fn ToData(self) String
```

##### `WriteJson`

Writes the area as a JSON object.

```foundation
fn WriteJson(self, &writer sjson.Writer) void
```

### `ProfileChoice`

One value a choice option can take.

```foundation
struct ProfileChoice
```

Implements: `col.Cloner<ProfileChoice>`.

#### Fields

##### `Value`

The value, as stored.

```foundation
Value String
```

##### `Label`

The label shown for it.

```foundation
Label String
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) ProfileChoice
```

### `ProfileCondition`

One condition of a profile rule.

```foundation
struct ProfileCondition
```

Implements: `col.Cloner<ProfileCondition>`.

#### Fields

##### `Kind`

The kind, one of ProfileConditionKinds.

```foundation
Kind String
```

##### `Days`

The days a time condition holds, Monday as the lowest bit.

```foundation
Days i32
```

##### `StartMinute`

The minute of the day a time condition starts.

```foundation
StartMinute i32
```

##### `EndMinute`

The minute of the day a time condition ends.

```foundation
EndMinute i32
```

##### `Match`

The network, screen, device or key owner to match, or empty.

```foundation
Match String
```

##### `BelowPercent`

The battery level a battery condition holds below.

```foundation
BelowPercent i32
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) ProfileCondition
```

##### `Covers`

Tells whether a moment falls inside a time condition.

```foundation
fn Covers(self, time LocalTime) bool
```

##### `HasDay`

Tells whether the condition includes a day, 1 for Monday.

```foundation
fn HasDay(self, dayOfWeek i32) bool
```

##### `Holds`

Tells whether the condition holds for the facts.

```foundation
fn Holds(self, facts ProfileFacts) bool
```

##### `WriteJson`

Writes the condition as a JSON object.

```foundation
fn WriteJson(self, &writer sjson.Writer) void
```

### `ProfileFacts`

What is true now, for deciding which profile applies.

```foundation
struct ProfileFacts
```

#### Fields

##### `Now`

The local time.

```foundation
Now LocalTime
```

##### `WifiSsid`

The Wi-Fi network in use, or empty.

```foundation
WifiSsid String
```

##### `Screens`

The names of the connected screens.

```foundation
Screens texts.List
```

##### `Devices`

The names of the connected devices.

```foundation
Devices texts.List
```

##### `Fullscreen`

Whether an app is full screen.

```foundation
Fullscreen bool
```

##### `Game`

Whether a game runs.

```foundation
Game bool
```

##### `Presenting`

Whether the screen is presented or shared.

```foundation
Presenting bool
```

##### `KeyPresent`

Whether a Sinty Key is inserted.

```foundation
KeyPresent bool
```

##### `KeyOwner`

The owner of the inserted Sinty Key.

```foundation
KeyOwner String
```

##### `OnBattery`

Whether the device runs on battery.

```foundation
OnBattery bool
```

##### `BatteryPercent`

The battery charge in percent.

```foundation
BatteryPercent i32
```

### `ProfileOption`

One setting of an area that a profile can change.

```foundation
struct ProfileOption
```

Implements: `col.Cloner<ProfileOption>`.

#### Fields

##### `Key`

The key inside the area.

```foundation
Key String
```

##### `Label`

The label shown for it.

```foundation
Label String
```

##### `Subtitle`

The line shown under the label, or empty.

```foundation
Subtitle String
```

##### `Kind`

The kind: boolean, integer, number, text, choice or structured.

```foundation
Kind String
```

##### `Min`

The lowest value of a number.

```foundation
Min f64
```

##### `Max`

The highest value of a number.

```foundation
Max f64
```

##### `ReadOnly`

Whether profiles can only record it.

```foundation
ReadOnly bool
```

##### `Choices`

The values of a choice.

```foundation
Choices col.Vec<ProfileChoice>
```

#### Methods

##### `AddChoice`

Returns the option with one more choice.

```foundation
fn AddChoice(self, value String, label String) ProfileOption
```

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) ProfileOption
```

##### `LabelFor`

Returns the label of a choice value, or nothing for other kinds.

```foundation
fn LabelFor(self, json String) Option<String>
```

##### `WithRange`

Returns the option with a range.

```foundation
fn WithRange(self, low f64, high f64) ProfileOption
```

##### `WithSubtitle`

Returns the option with a subtitle.

```foundation
fn WithSubtitle(self, subtitle String) ProfileOption
```

##### `WriteJson`

Writes the option as a JSON object.

```foundation
fn WriteJson(self, &writer sjson.Writer) void
```

### `ProfileRule`

A rule that activates a profile when all its conditions hold.

```foundation
struct ProfileRule
```

Implements: `col.Cloner<ProfileRule>`.

#### Fields

##### `Conditions`

The conditions, all of which must hold.

```foundation
Conditions col.Vec<ProfileCondition>
```

##### `Enabled`

Whether the rule is in use.

```foundation
Enabled bool
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) ProfileRule
```

##### `Holds`

Tells whether the rule holds for the facts.

```foundation
fn Holds(self, facts ProfileFacts) bool
```

##### `Specificity`

Returns how specific the rule is: its number of conditions.

```foundation
fn Specificity(self) i32
```

##### `WriteJson`

Writes the rule as a JSON object.

```foundation
fn WriteJson(self, &writer sjson.Writer) void
```

### `ProfileSelection`

The profile chosen for the current facts.

```foundation
struct ProfileSelection
```

#### Fields

##### `Profile`

The position of the profile in the set, or -1 for none.

```foundation
Profile i32
```

##### `Rule`

The position of the rule that chose it, or -1.

```foundation
Rule i32
```

##### `Manual`

Whether the user chose it by hand.

```foundation
Manual bool
```

### `ProfileSet`

The profiles of the user.

```foundation
struct ProfileSet
```

Implements: `col.Cloner<ProfileSet>`.

#### Fields

##### `Profiles`

The profiles, in the order the user sees them.

```foundation
Profiles col.Vec<Profile>
```

#### Methods

##### `Choose`

Chooses the profile to apply: the manual one when it exists, else
the profile with the most specific rule that holds.

```foundation
fn Choose(self, manualId String, suppressedId String, facts ProfileFacts) ProfileSelection
```

##### `Clone`

```foundation
fn Clone(self) ProfileSet
```

##### `Find`

Returns the position of a profile, or -1.

```foundation
fn Find(self, id String) i32
```

##### `ToData`

Writes the set as the pretty JSON the profile file holds.

```foundation
fn ToData(self) String
```

##### `UniqueId`

Returns a new id derived from a name that no profile uses.

```foundation
fn UniqueId(self, name String) String
```

### `ProfileValue`

One setting a profile changes, as the JSON text of its value.

```foundation
struct ProfileValue
```

Implements: `col.Cloner<ProfileValue>`.

#### Fields

##### `Area`

The area the setting belongs to.

```foundation
Area String
```

##### `Key`

The key of the setting inside its area.

```foundation
Key String
```

##### `Json`

The value, as JSON text.

```foundation
Json String
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) ProfileValue
```

### `ProfilesClient`

Talks to the profiles service for the whole process: follows which
profile is active and why, and asks the service to load, save and
switch profiles.

```foundation
struct ProfilesClient
```

#### Methods

##### `Activate`

Activates a profile; a source names who asked, or is empty.

```foundation
fn Activate(self, id String, source String, $done fn(String) void) void
```

##### `ActiveProfile`

```foundation
fn ActiveProfile(self) String
```

##### `Areas`

Lists the settings areas profiles can change.

```foundation
fn Areas(self, $done fn(col.Vec<ProfileAreaInfo>, String) void) void
```

##### `Available`

```foundation
fn Available(self) bool
```

##### `Capture`

Captures the current settings into a profile with an id.

```foundation
fn Capture(self, id String, $done fn(Option<Profile>, String) void) void
```

##### `Deactivate`

Leaves the active profile.

```foundation
fn Deactivate(self, $done fn(String) void) void
```

##### `Detail`

```foundation
fn Detail(self) String
```

##### `DisconnectProfilesChanged`

```foundation
fn DisconnectProfilesChanged(self, id i32) void
```

##### `DisconnectStatusChanged`

```foundation
fn DisconnectStatusChanged(self, id i32) void
```

##### `Facts`

Reads the facts the service decides with, as a JSON object.

```foundation
fn Facts(self, $done fn(String, String) void) void
```

##### `Load`

Loads the saved profiles; the handler gets them, or nothing and
the error.

```foundation
fn Load(self, $done fn(Option<ProfileSet>, String) void) void
```

##### `OnProfilesChanged`

```foundation
fn OnProfilesChanged(self, $handler fn() void) i32
```

##### `OnStatusChanged`

```foundation
fn OnStatusChanged(self, $handler fn() void) i32
```

##### `Reason`

```foundation
fn Reason(self) String
```

##### `Remove`

Deletes a profile; the handler gets the error, or empty.

```foundation
fn Remove(self, id String, $done fn(String) void) void
```

##### `Save`

Saves a profile; the handler gets its id, or nothing and the error.

```foundation
fn Save(self, profile Profile, $done fn(Option<String>, String) void) void
```

### `QuickSettingTile`

Holds a quick setting tile: an icon, a title and an optional subtitle,
cycling through states when clicked.

```foundation
struct QuickSettingTile
```

#### Fields

##### `Button`

Holds the button.

```foundation
Button sit.Button
```

#### Methods

##### `Active`

Tells whether the tile is in its last state.

```foundation
fn Active(self) bool
```

##### `AutoToggle`

Tells whether a click moves to the next state.

```foundation
fn AutoToggle(self) bool
```

##### `IconName`

Returns the icon name.

```foundation
fn IconName(self) String
```

##### `OnActiveChanged`

Runs a handler when the state changes.

```foundation
fn OnActiveChanged(self, $handler fn() void) void
```

##### `SetActive`

Moves to the last state, or back to the first.

```foundation
fn SetActive(self, active bool) void
```

##### `SetAutoToggle`

Lets a click move to the next state, or leaves it to the caller.

```foundation
fn SetAutoToggle(self, auto bool) void
```

##### `SetCompact`

Shows only the icon, for a narrow grid.

```foundation
fn SetCompact(self, compact bool) void
```

##### `SetIconName`

Shows another icon.

```foundation
fn SetIconName(self, icon String) void
```

##### `SetState`

Sets the state, kept within the states.

```foundation
fn SetState(self, state i32) void
```

##### `SetStateCount`

Sets how many states the tile cycles through, two or more.

```foundation
fn SetStateCount(self, count i32) void
```

##### `SetSubtitle`

Shows a subtitle under the title, or none when empty.

```foundation
fn SetSubtitle(self, subtitle String) void
```

##### `SetTitle`

Shows another title.

```foundation
fn SetTitle(self, title String) void
```

##### `State`

Returns the state, from zero.

```foundation
fn State(self) i32
```

##### `StateCount`

Returns how many states the tile cycles through.

```foundation
fn StateCount(self) i32
```

##### `Subtitle`

Returns the subtitle.

```foundation
fn Subtitle(self) String
```

##### `Title`

Returns the title.

```foundation
fn Title(self) String
```

### `ReadAloudButton`

Reads text aloud through the desktop speech service and stops when
clicked again, reporting each word as it is spoken.

```foundation
struct ReadAloudButton
```

#### Fields

##### `Icon`

Holds the icon button.

```foundation
Icon IconButton
```

#### Methods

##### `OnDone`

Runs a handler when reading ends, telling whether it reached the
end.

```foundation
fn OnDone(self, $handler fn(bool) void) void
```

##### `OnWord`

Runs a handler with the offset and length of each word read.

```foundation
fn OnWord(self, $handler fn(i32, i32) void) void
```

##### `Reading`

Tells whether it is reading.

```foundation
fn Reading(self) bool
```

##### `SetText`

Sets the text to read.

```foundation
fn SetText(self, value String) void
```

##### `SetTextFunc`

Reads the text a function returns at the time of the click instead.

```foundation
fn SetTextFunc(self, $source fn() String) void
```

##### `Text`

Returns the text to read.

```foundation
fn Text(self) String
```

##### `Toggle`

Starts reading, or stops.

```foundation
fn Toggle(self) void
```

### `RecentColorsRow`

Shows the colours picked last with the desktop colour picker, as
swatches that report their colour when clicked. Hidden while empty.

```foundation
struct RecentColorsRow
```

#### Fields

##### `Root`

Holds the row.

```foundation
Root sit.Box
```

#### Methods

##### `OnPicked`

Runs a handler with the hex code of a picked swatch.

```foundation
fn OnPicked(self, $handler fn(String) void) void
```

### `RecentDocument`

A document the recent files list holds.

```foundation
struct RecentDocument
```

Implements: `col.Cloner<RecentDocument>`.

#### Fields

##### `Uri`

Holds the URI of the document.

```foundation
Uri String
```

##### `DisplayName`

Holds the name to show.

```foundation
DisplayName String
```

##### `Description`

Holds the description, or "".

```foundation
Description String
```

##### `MimeType`

Holds the MIME type, or "".

```foundation
MimeType String
```

##### `Modified`

Holds when it was last changed, in seconds since 1970.

```foundation
Modified i64
```

#### Methods

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) RecentDocument
```

### `RecurrenceRule`

Singularity.Calendar.RecurrenceRule: an RRULE with the expansion the calendar uses.

```foundation
struct RecurrenceRule
```

Implements: `col.Cloner<RecurrenceRule>`.

#### Fields

##### `Frequency`

```foundation
Frequency RecurrenceFrequency
```

##### `Interval`

```foundation
Interval i32
```

##### `Count`

```foundation
Count i32
```

##### `Until`

```foundation
Until Option<gio.DateTime>
```

##### `ByWeekday`

```foundation
ByWeekday col.Vec<RecurrenceWeekday>
```

##### `ByMonthDay`

```foundation
ByMonthDay col.Vec<i32>
```

##### `ByMonth`

```foundation
ByMonth col.Vec<i32>
```

##### `BySetPos`

```foundation
BySetPos col.Vec<i32>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) RecurrenceRule
```

##### `Describe`

RecurrenceRule.describe.

```foundation
fn Describe(self, start gio.DateTime) String
```

##### `Occurrences`

RecurrenceRule.occurrences.

```foundation
fn Occurrences(self, dtstart gio.DateTime, rangeStart gio.DateTime, rangeEnd gio.DateTime, exdates Option<texts.List>, duration i64, limit i32) col.Vec<gio.DateTime>
```

##### `ToRrule`

RecurrenceRule.to_rrule.

```foundation
fn ToRrule(self) String
```

### `RecurrenceWeekday`

Singularity.Calendar.RecurrenceWeekday: a weekday 1 (Monday) to 7, with an optional nth position.

```foundation
struct RecurrenceWeekday
```

#### Fields

##### `Position`

```foundation
Position i32
```

##### `Weekday`

```foundation
Weekday i32
```

### `RibbonButton`

Holds a ribbon button that runs an action or a handler.

```foundation
struct RibbonButton
```

#### Fields

##### `Item`

Holds the item.

```foundation
Item RibbonItem
```

#### Methods

##### `Button`

Returns the button.

```foundation
fn Button(self) sit.Button
```

### `RibbonContext`

Holds one context of a ribbon: a named strip of items, with its tab.

```foundation
struct RibbonContext
```

#### Fields

##### `Strip`

Holds the strip.

```foundation
Strip sit.WidgetRef
```

#### Methods

##### `Add`

Adds an item at the end.

```foundation
fn Add(self, item RibbonItem) RibbonItem
```

##### `AddButton`

Adds a button.

```foundation
fn AddButton(self, icon String, label String, tooltip String, command String, target Option<Variant>) RibbonButton
```

##### `AddMenu`

Adds a menu button.

```foundation
fn AddMenu(self, icon String, label String, tooltip String) RibbonMenu
```

##### `AddSelector`

Adds a selector.

```foundation
fn AddSelector(self, tooltip String, widthChars i32, icon String) RibbonSelector
```

##### `AddSeparator`

Adds a separator.

```foundation
fn AddSeparator(self) RibbonItem
```

##### `AddToggle`

Adds a toggle.

```foundation
fn AddToggle(self, icon String, label String, tooltip String, command String, target Option<Variant>) RibbonToggle
```

##### `AddWidget`

Adds any widget.

```foundation
fn AddWidget(self, widget sit.Widget, label String, icon String) RibbonItem
```

##### `IconName`

Returns the icon name.

```foundation
fn IconName(self) String
```

##### `Id`

Returns the id.

```foundation
fn Id(self) String
```

##### `ItemAt`

Returns the item at an index.

```foundation
fn ItemAt(self, index i32) RibbonItem
```

##### `ItemCount`

Returns the number of items.

```foundation
fn ItemCount(self) i32
```

##### `SetShown`

Shows or hides the tab, such as for a context that applies only to
a selection.

```foundation
fn SetShown(self, shown bool) void
```

##### `Shown`

Tells whether the tab shows.

```foundation
fn Shown(self) bool
```

##### `Title`

Returns the title shown on the tab.

```foundation
fn Title(self) String
```

### `RibbonItem`

Holds one item of a ribbon context: a button, toggle, selector, menu,
separator or any widget. Items that do not fit go to the More menu.

```foundation
struct RibbonItem
```

#### Fields

##### `Widget`

Holds the widget the strip shows.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `IconName`

Returns the icon name.

```foundation
fn IconName(self) String
```

##### `Id`

Returns the id of the item.

```foundation
fn Id(self) String
```

##### `Kind`

Returns the kind: button, toggle, selector, menu, separator or
widget.

```foundation
fn Kind(self) String
```

##### `Label`

Returns the label.

```foundation
fn Label(self) String
```

##### `OnActivated`

Runs a handler when the item is used.

```foundation
fn OnActivated(self, $handler fn() void) void
```

##### `SetIconName`

Shows another icon.

```foundation
fn SetIconName(self, icon String) void
```

##### `SetLabel`

Shows another label.

```foundation
fn SetLabel(self, label String) void
```

##### `SetLabelInCompact`

Shows the label next to the icon in the compact style too.

```foundation
fn SetLabelInCompact(self, shown bool) void
```

##### `SetShortcut`

Sets the shortcut shown in the tooltip, in place of the one of the
action.

```foundation
fn SetShortcut(self, shortcut String) void
```

##### `SetTooltip`

Sets the tooltip; the label is used when empty.

```foundation
fn SetTooltip(self, tooltip String) void
```

##### `Tooltip`

Returns the tooltip.

```foundation
fn Tooltip(self) String
```

### `RibbonMenu`

Holds a ribbon menu button: its menu comes from a builder run each time
it opens, or from a menu model.

```foundation
struct RibbonMenu
```

#### Fields

##### `Item`

Holds the item.

```foundation
Item RibbonItem
```

#### Methods

##### `Popup`

Opens the menu.

```foundation
fn Popup(self) void
```

##### `SetBuilder`

Builds the menu with a function each time it opens.

```foundation
fn SetBuilder(self, $build fn(ContextMenu) void) void
```

##### `SetFace`

Shows a widget, such as a colour swatch, in place of the icon.

```foundation
fn SetFace(self, face sit.Widget) void
```

##### `SetMenuModel`

Shows a menu model as the menu.

```foundation
fn SetMenuModel(self, model sit.IsMenuModel) void
```

### `RibbonSelector`

Holds a ribbon selector: the chosen option and a menu of options,
separators and extra rows.

```foundation
struct RibbonSelector
```

#### Fields

##### `Item`

Holds the item.

```foundation
Item RibbonItem
```

#### Methods

##### `AddExtra`

Adds rows built by a function each time the menu opens.

```foundation
fn AddExtra(self, $build fn(ContextMenu) void) void
```

##### `AddOption`

Adds an option.

```foundation
fn AddOption(self, id String, label String) void
```

##### `AddSeparator`

Adds a separator between options.

```foundation
fn AddSeparator(self) void
```

##### `Choose`

Chooses an option by id or label as if the user picked it; tells
whether one matched.

```foundation
fn Choose(self, option String) bool
```

##### `ClearOptions`

Removes every option.

```foundation
fn ClearOptions(self) void
```

##### `OnChanged`

Runs a handler with the id of each option the user chooses.

```foundation
fn OnChanged(self, $handler fn(String) void) void
```

##### `Selected`

Returns the id of the chosen option.

```foundation
fn Selected(self) String
```

##### `SetSelected`

Chooses an option by id and shows its label.

```foundation
fn SetSelected(self, id String) void
```

##### `SetText`

Shows a text, such as a value that is not among the options.

```foundation
fn SetText(self, value String) void
```

##### `Text`

Returns the text shown.

```foundation
fn Text(self) String
```

### `RibbonToggle`

Holds a ribbon toggle.

```foundation
struct RibbonToggle
```

#### Fields

##### `Item`

Holds the item.

```foundation
Item RibbonItem
```

#### Methods

##### `Active`

Tells whether it is on.

```foundation
fn Active(self) bool
```

##### `Button`

Returns the toggle button.

```foundation
fn Button(self) sit.ToggleButton
```

##### `OnToggled`

Runs a handler with the new state when it changes.

```foundation
fn OnToggled(self, $handler fn(bool) void) void
```

##### `SetActive`

Turns it on or off.

```foundation
fn SetActive(self, active bool) void
```

### `RowSwipe`

The swipe actions and gestures attached to a list row.

```foundation
struct RowSwipe
```

#### Methods

##### `Add`

Adds an action to one side.

```foundation
fn Add(self, edge SwipeEdge, choice SwipeAction) void
```

##### `AppendTo`

Adds every action to a context menu.

```foundation
fn AppendTo(self, menu ContextMenu) void
```

##### `Clear`

Removes every action.

```foundation
fn Clear(self) void
```

##### `Close`

Slides the row back over its actions.

```foundation
fn Close(self) void
```

##### `CloseNow`

Puts the row back over its actions at once.

```foundation
fn CloseNow(self) void
```

##### `IsOpen`

Tells whether the actions show.

```foundation
fn IsOpen(self) bool
```

##### `MenuEnabled`

Tells whether the context menu lists the swipe actions.

```foundation
fn MenuEnabled(self) bool
```

##### `SetMenuEnabled`

Lists the swipe actions in the context menu, or not.

```foundation
fn SetMenuEnabled(self, enabled bool) void
```

### `RulerWidget`

Holds a ruler over a page, in millimetres, whose margin handles drag.

```foundation
struct RulerWidget
```

#### Fields

##### `Area`

Holds the drawing area.

```foundation
Area sit.WidgetRef
```

#### Methods

##### `LeftMarginMm`

Returns the left margin in millimetres.

```foundation
fn LeftMarginMm(self) f64
```

##### `OnMarginsChanged`

Calls a handler with both margins each time a handle moves.

```foundation
fn OnMarginsChanged(self, $handler fn(f64, f64) void) void
```

##### `PageWidthMm`

Returns the page width in millimetres.

```foundation
fn PageWidthMm(self) f64
```

##### `RightMarginMm`

Returns the right margin in millimetres.

```foundation
fn RightMarginMm(self) f64
```

##### `SetLeftMarginMm`

Changes the left margin in millimetres.

```foundation
fn SetLeftMarginMm(self, value f64) void
```

##### `SetPageWidthMm`

Changes the page width in millimetres.

```foundation
fn SetPageWidthMm(self, value f64) void
```

##### `SetRightMarginMm`

Changes the right margin in millimetres.

```foundation
fn SetRightMarginMm(self, value f64) void
```

### `Runtime`

Owns the toolkit loop and the message queue of an application.

```foundation
struct Runtime
```

#### Methods

##### `Accent`

Returns the accent colour in use, as #rrggbb.

```foundation
fn Accent(self) String
```

##### `After`

Posts a message after a delay in milliseconds.

```foundation
fn After(self, milliseconds u32, code u64) u32
```

##### `AppDark`

Tells whether the application shows its dark look.

```foundation
fn AppDark(self) bool
```

##### `Emitter`

```foundation
fn Emitter(self) Emitter
```

##### `FollowScheme`

Lets the application follow the desktop light or dark look again.

```foundation
fn FollowScheme(self) void
```

##### `FollowShellTone`

Makes the look follow the shell tone, for the desktop shell.

```foundation
fn FollowShellTone(self) void
```

##### `ForceAccent`

Keeps one accent colour, as #rrggbb, whatever the desktop says.

```foundation
fn ForceAccent(self, hex String) void
```

##### `ForceScheme`

Keeps the application light or dark whatever the desktop says.

```foundation
fn ForceScheme(self, dark bool) void
```

##### `Next`

Waits for the next message and runs toolkit events while the queue is empty.

```foundation
fn Next(self) Option<Event>
```

##### `NotifyThemeChanges`

Posts code whenever the light or dark look or the accent changes;
zero stops it. The code must fit in 32 bits.

```foundation
fn NotifyThemeChanges(self, code u64) void
```

##### `Quit`

```foundation
fn Quit(self) void
```

### `SandboxApp`

An installed sandbox app and its desktop and portal identifiers.

```foundation
struct SandboxApp
```

Implements: `col.Cloner<SandboxApp>`.

#### Fields

##### `Backend`

Identifies the provider.

```foundation
Backend String
```

##### `Id`

Names the app in its provider.

```foundation
Id String
```

##### `Name`

Holds the name displayed to the user.

```foundation
Name String
```

##### `DesktopId`

Names the desktop entry.

```foundation
DesktopId String
```

##### `PortalId`

Identifies the app in portal grants.

```foundation
PortalId String
```

##### `IconName`

Holds the icon of the desktop entry.

```foundation
IconName String
```

##### `Version`

Holds the installed version.

```foundation
Version String
```

#### Methods

##### `BackendLabel`

Returns the provider name for badges.

```foundation
fn BackendLabel(self) String
```

##### `Clone`

Copies the app and its declared permissions.

```foundation
fn Clone(self) SandboxApp
```

##### `Matches`

Compares a desktop, package or portal identifier.

```foundation
fn Matches(self, id String) bool
```

### `SandboxPermission`

One sandbox permission and the defaults used to reset it.

```foundation
struct SandboxPermission
```

Implements: `col.Cloner<SandboxPermission>`.

#### Fields

##### `Group`

Section identifier.

```foundation
Group String
```

##### `Key`

Name within the section.

```foundation
Key String
```

##### `Kind`

Toggle, filesystem, bus policy or value.

```foundation
Kind String
```

##### `Label`

Short display label.

```foundation
Label String
```

##### `Detail`

Explanation of the permission.

```foundation
Detail String
```

##### `Enabled`

Whether the permission is currently allowed.

```foundation
Enabled bool
```

##### `DefaultEnabled`

Whether the application requested it.

```foundation
DefaultEnabled bool
```

##### `Value`

Effective access mode or value.

```foundation
Value String
```

##### `DefaultValue`

Original access mode or value.

```foundation
DefaultValue String
```

##### `Overridden`

Whether a user override is active.

```foundation
Overridden bool
```

##### `Editable`

Whether this row supports a switch.

```foundation
Editable bool
```

##### `Revocable`

Whether this is a file picker grant.

```foundation
Revocable bool
```

##### `NativeKey`

Provider-specific setting.

```foundation
NativeKey String
```

##### `Category`

Privacy category, if any.

```foundation
Category String
```

#### Methods

##### `Clone`

Returns a copy of the permission.

```foundation
fn Clone(self) SandboxPermission
```

### `ScaleBin`

Holds a bin that draws its child larger by a factor, as a TV window
and its dialogs do, while the child keeps laying out at its own size.

```foundation
struct ScaleBin
```

#### Fields

##### `Custom`

Holds the widget to place in a parent.

```foundation
Custom CustomWidget
```

#### Methods

##### `Factor`

Returns the scale factor, 1 when the child is drawn at its size.

```foundation
fn Factor(self) f64
```

##### `SetFactor`

Changes the scale factor and lays the child out again.

```foundation
fn SetFactor(self, factor f64) void
```

### `ScaledImage`

The pixels of a decoded and scaled image, straight red, green, blue and
alpha bytes in every row.

```foundation
struct ScaledImage
```

#### Fields

##### `Width`

Width of the image in pixels.

```foundation
Width i32
```

##### `Height`

Height of the image in pixels.

```foundation
Height i32
```

##### `HasAlpha`

Tells whether every pixel holds an alpha byte.

```foundation
HasAlpha bool
```

##### `Pixels`

Holds the rows of pixels.

```foundation
Pixels scaledPixels
```

#### Methods

##### `AddAlpha`

gdk_pixbuf_add_alpha without a substitute colour: every pixel opaque.

```foundation
fn AddAlpha(self) ScaledImage
```

##### `BoxBlur`

One separable box blur pass of the given radius, rows then columns.

```foundation
fn BoxBlur(self, radius i32) ScaledImage
```

##### `ByteAt`

gdk_pixbuf_get_byte: one byte of the rows, 0 past the end.

```foundation
fn ByteAt(self, index u64) u64
```

##### `Channels`

gdk_pixbuf_get_n_channels.

```foundation
fn Channels(self) i32
```

##### `Copy`

gdk_pixbuf_copy.

```foundation
fn Copy(self) ScaledImage
```

##### `Grayscale`

The image with every pixel replaced by its Rec. 709 luma.

```foundation
fn Grayscale(self) ScaledImage
```

##### `PixelBytes`

gdk_pixbuf_read_pixel_bytes.

```foundation
fn PixelBytes(self) own bytes.Bytes
```

##### `Rowstride`

gdk_pixbuf_get_rowstride.

```foundation
fn Rowstride(self) u64
```

##### `SubImage`

gdk_pixbuf_new_subpixbuf as a copy of the region; nothing when it leaves the image.

```foundation
fn SubImage(self, x i32, y i32, width i32, height i32) Option<ScaledImage>
```

##### `ToTexture`

Singularity.Imaging.texture_from_pixbuf.

```foundation
fn ToTexture(self) sit.Texture
```

### `ScreenFlash`

ScreenFlash: full-screen white-flash overlay shown after a screenshot.

```foundation
struct ScreenFlash
```

#### Fields

##### `Window`

```foundation
Window sit.Window
```

### `ScreenReaderConfig`

Holds how the system set up its screen reader, from singularity/screen-reader.conf.

```foundation
struct ScreenReaderConfig
```

#### Fields

##### `Backend`

```foundation
Backend String
```

##### `Profile`

```foundation
Profile String
```

##### `JsonPath`

```foundation
JsonPath String
```

##### `VoicesCommand`

Names the program that lists the voices and speaks a text.

```foundation
VoicesCommand String
```

##### `InstallHint`

```foundation
InstallHint String
```

##### `SourcePath`

Names the file read, empty when none was there.

```foundation
SourcePath String
```

### `ScreenShare`

A running screen share: the PipeWire remote and the stream to read. Close it with CloseScreenShare.

```foundation
struct ScreenShare
```

#### Fields

##### `Session`

```foundation
Session String
```

##### `Descriptor`

```foundation
Descriptor i32
```

##### `Node`

```foundation
Node u32
```

### `ScreenShareOptions`

What a screen share offers the user: PortalScreens and PortalWindows added up, and one of the cursor modes.

```foundation
struct ScreenShareOptions
```

#### Fields

##### `Kinds`

```foundation
Kinds u32
```

##### `Several`

```foundation
Several bool
```

##### `Cursor`

```foundation
Cursor u32
```

### `ScreenshotCarousel`

Holds screenshots with navigation and a full-screen viewer.

```foundation
struct ScreenshotCarousel
```

#### Fields

##### `Root`

```foundation
Root sit.Box
```

#### Methods

##### `Count`

```foundation
fn Count(self) i32
```

##### `OpenViewer`

```foundation
fn OpenViewer(self) void
```

##### `SetImage`

```foundation
fn SetImage(self, index i32, paintable sit.IsPaintable) void
```

### `ScrollFade`

Fades the edges of a scrolled window where more content is hidden.

```foundation
struct ScrollFade
```

#### Fields

##### `Widget`

Holds the bin.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `FadeSize`

Returns the height of each fade.

```foundation
fn FadeSize(self) i32
```

##### `SetFadeSize`

Sets the height of each fade.

```foundation
fn SetFadeSize(self, size i32) void
```

##### `SetTopOffset`

Sets the band at the top left unfaded, such as under a header.

```foundation
fn SetTopOffset(self, offset i32) void
```

##### `TopOffset`

Returns the band at the top left unfaded.

```foundation
fn TopOffset(self) i32
```

### `SearchAction`

SearchAction: a secondary button on a search result row.

```foundation
struct SearchAction
```

Implements: `col.Cloner<SearchAction>`.

#### Fields

##### `Id`

```foundation
Id String
```

##### `Label`

```foundation
Label String
```

##### `IconName`

```foundation
IconName Option<String>
```

##### `KeepsOpen`

```foundation
KeepsOpen bool
```

#### Methods

##### `Activate`

SearchAction.activate.

```foundation
fn Activate(self) void
```

##### `Clone`

```foundation
fn Clone(self) SearchAction
```

##### `OnActivated`

SearchAction.activated.

```foundation
fn OnActivated(self, $handler fn() void) i32
```

##### `SetActivateOverride`

The work an overriding activate runs after the activated signal.

```foundation
fn SetActivateOverride(self, $handler fn() void) void
```

### `SearchActions`

Collects the secondary buttons of one search result.

```foundation
struct SearchActions
```

#### Methods

##### `Add`

Adds a button. The label is the tooltip, or the button text when
there is no icon; the icon is a symbolic icon name or nothing.

```foundation
fn Add(&self, id String, label String, icon String) void
```

### `SearchBubble`

Holds a search field shaped as a bubble for the floating bar.

```foundation
struct SearchBubble
```

#### Fields

##### `Root`

Holds the bubble.

```foundation
Root sit.Box
```

#### Methods

##### `Clear`

Empties the field.

```foundation
fn Clear(self) void
```

##### `Entry`

Returns the toolkit search field.

```foundation
fn Entry(self) sit.SearchEntry
```

##### `GrabFocusEntry`

Moves keyboard focus into the field.

```foundation
fn GrabFocusEntry(self) void
```

##### `Large`

Tells whether the bubble is the large, row-filling kind.

```foundation
fn Large(self) bool
```

##### `OnSearchChanged`

Calls a handler with the text whenever the search changes.

```foundation
fn OnSearchChanged(self, $handler fn(String) void) sit.Subscription
```

##### `Placeholder`

Returns the placeholder shown while the field is empty.

```foundation
fn Placeholder(self) String
```

##### `SetExpanded`

Lets the bubble fill its row or keeps it at the end.

```foundation
fn SetExpanded(self, expanded bool) void
```

##### `SetLarge`

Makes the bubble large and filling its row, or small again.

```foundation
fn SetLarge(self, value bool) void
```

##### `SetPlaceholder`

Replaces the placeholder shown while the field is empty.

```foundation
fn SetPlaceholder(self, value String) void
```

##### `SetText`

Replaces the text of the field.

```foundation
fn SetText(self, value String) void
```

##### `Text`

Returns the text typed in the field.

```foundation
fn Text(self) String
```

### `SearchCall`

Holds one call from the desktop search, read with SearchCallOf.

```foundation
struct SearchCall
```

#### Fields

##### `Call`

Holds the call to answer.

```foundation
Call Call
```

##### `Method`

Names the method: GetInitialResultSet, GetSubsearchResultSet,
GetResultMetas, ActivateResult, ActivateAction or LaunchSearch.

```foundation
Method String
```

##### `Terms`

Holds the query split on whitespace.

```foundation
Terms texts.List
```

##### `Ids`

Holds the result ids asked for by GetResultMetas, or the earlier results of GetSubsearchResultSet.

```foundation
Ids texts.List
```

##### `Id`

Holds the result activated.

```foundation
Id String
```

##### `Action`

Holds the action activated by ActivateAction.

```foundation
Action String
```

### `SearchEntry`

Holds a search field.

```foundation
struct SearchEntry
```

#### Fields

##### `Root`

Holds the widget to place.

```foundation
Root sit.Box
```

##### `Entry`

Holds the search field.

```foundation
Entry sit.SearchEntry
```

#### Methods

##### `AsWidget`

```foundation
fn AsWidget(self) sit.WidgetRef
```

### `SearchMeta`

Describes one search result for the desktop search. Keep secrets out
of every field: the shell shows them in the launcher.

```foundation
struct SearchMeta
```

#### Fields

##### `Id`

Identifies the result when it is activated.

```foundation
Id String
```

##### `Name`

Holds the title of the row.

```foundation
Name String
```

##### `Description`

Holds the second line of the row, or nothing.

```foundation
Description String
```

##### `Icon`

Names a themed icon for the row, or nothing for the app icon.

```foundation
Icon String
```

##### `Score`

Ranks the result within the app; higher comes first.

```foundation
Score f64
```

### `SearchMetaDetails`

What a result shows beside its texts: a preview, a full icon, and whether the search stays open after activation.

```foundation
struct SearchMetaDetails
```

#### Fields

##### `Icon`

```foundation
Icon Option<gio.Icon>
```

##### `KeepsOpen`

```foundation
KeepsOpen bool
```

##### `PreviewColor`

```foundation
PreviewColor String
```

##### `PreviewIcon`

```foundation
PreviewIcon Option<gio.Icon>
```

##### `PreviewImage`

```foundation
PreviewImage String
```

##### `PreviewText`

```foundation
PreviewText String
```

##### `PreviewLarge`

```foundation
PreviewLarge bool
```

### `SearchMetas`

Collects the metas answering GetResultMetas.

```foundation
struct SearchMetas
```

#### Methods

##### `Add`

Adds one result.

```foundation
fn Add(&self, meta SearchMeta) void
```

##### `AddDetailed`

Adds one result with its preview details and secondary buttons.

```foundation
fn AddDetailed(&self, meta SearchMeta, $details SearchMetaDetails, &actions SearchActions) void
```

##### `AddWithActions`

Adds one result with secondary buttons; clicking one sends
ActivateAction with its id.

```foundation
fn AddWithActions(&self, meta SearchMeta, &actions SearchActions) void
```

### `SearchProvider`

SearchProvider: a source of results; search answers once per query through done.

```foundation
struct SearchProvider
```

Implements: `col.Cloner<SearchProvider>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) SearchProvider
```

##### `Id`

SearchProvider.id.

```foundation
fn Id(self) String
```

##### `Kind`

The concrete class of the provider, for the start delays of the search manager.

```foundation
fn Kind(self) SearchProviderKind
```

##### `Name`

SearchProvider.name.

```foundation
fn Name(self) String
```

##### `SameAs`

Reference identity, as == between two provider objects.

```foundation
fn SameAs(self, other SearchProvider) bool
```

##### `Search`

SearchProvider.search.

```foundation
fn Search(self, query String, $cancellation Option<concurrent.Cancellation>, $done fn($col.Vec<SearchResult>) void) void
```

### `SearchProviderRegistry`

SearchProviderRegistry: providers contributed by plugins; the search manager follows added and removed.

```foundation
struct SearchProviderRegistry
```

#### Methods

##### `Add`

SearchProviderRegistry.add: a provider whose id is already present is ignored.

```foundation
fn Add(self, provider SearchProvider) void
```

##### `List`

SearchProviderRegistry.list.

```foundation
fn List(self) col.Vec<SearchProvider>
```

##### `OnAdded`

SearchProviderRegistry.added.

```foundation
fn OnAdded(self, $handler fn(SearchProvider) void) i32
```

##### `OnRemoved`

SearchProviderRegistry.removed.

```foundation
fn OnRemoved(self, $handler fn(SearchProvider) void) i32
```

##### `Remove`

SearchProviderRegistry.remove.

```foundation
fn Remove(self, provider SearchProvider) void
```

### `SearchResult`

SearchResult: one entry a provider returns for a query.

```foundation
struct SearchResult
```

Implements: `col.Cloner<SearchResult>`.

#### Fields

##### `Title`

```foundation
Title String
```

##### `Description`

```foundation
Description Option<String>
```

##### `IconName`

```foundation
IconName Option<String>
```

##### `Gicon`

```foundation
Gicon Option<gio.Icon>
```

##### `ActionId`

```foundation
ActionId Option<String>
```

##### `Score`

```foundation
Score f64
```

##### `MimeType`

```foundation
MimeType Option<String>
```

##### `ProviderId`

```foundation
ProviderId String
```

##### `ProviderName`

```foundation
ProviderName String
```

##### `Preview`

```foundation
Preview Option<SearchResultPreview>
```

##### `KeepsOpen`

```foundation
KeepsOpen bool
```

#### Methods

##### `Activate`

SearchResult.activate.

```foundation
fn Activate(self) void
```

##### `AddAction`

SearchResult.add_action.

```foundation
fn AddAction(&self, entry SearchAction) void
```

##### `Clone`

```foundation
fn Clone(self) SearchResult
```

##### `GetActions`

SearchResult.get_actions.

```foundation
fn GetActions(self) col.Vec<SearchAction>
```

##### `Key`

The identity of the result: its copies share it, as the one GObject a Vala SearchResult reference names.

```foundation
fn Key(self) String
```

##### `OnActivated`

SearchResult.activated.

```foundation
fn OnActivated(self, $handler fn() void) i32
```

##### `SameAs`

Whether other is a copy of this result.

```foundation
fn SameAs(self, other SearchResult) bool
```

##### `SetActivateOverride`

The work an overriding activate runs after the activated signal.

```foundation
fn SetActivateOverride(self, $handler fn() void) void
```

### `SearchResultPreview`

SearchResultPreview: a colour swatch, picture, large icon or monospace text shown in a result row.

```foundation
struct SearchResultPreview
```

#### Fields

##### `Kind`

```foundation
Kind SearchResultPreviewKind
```

##### `Color`

```foundation
Color sit.Rgba
```

##### `Paintable`

```foundation
Paintable Option<sit.Paintable>
```

##### `Icon`

```foundation
Icon Option<gio.Icon>
```

##### `Text`

```foundation
Text Option<String>
```

##### `Large`

```foundation
Large bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) SearchResultPreview
```

### `SearchableExpanderRow`

Holds an expander row with a search field and a list of rows below it.

```foundation
struct SearchableExpanderRow
```

#### Fields

##### `Expander`

Holds the expander.

```foundation
Expander ExpanderRow
```

##### `Search`

Holds the search field.

```foundation
Search SearchEntry
```

##### `List`

Holds the list the rows go in.

```foundation
List sit.ListBox
```

#### Methods

##### `AsWidget`

```foundation
fn AsWidget(self) sit.WidgetRef
```

### `SectionedList`

Holds a searchable list of choices grouped under headers, with the
header of the section scrolled past kept pinned at the top.

```foundation
struct SectionedList
```

#### Fields

##### `Root`

Holds the outer box.

```foundation
Root sit.Box
```

#### Methods

##### `AddItem`

Adds a row to the last section, with an optional line under it.

```foundation
fn AddItem(self, id String, label String, subtitle String) void
```

##### `AddSection`

Starts a new section with a title; later rows go under it.

```foundation
fn AddSection(self, title String) void
```

##### `OnSelected`

Calls a handler with the identifier of each chosen row.

```foundation
fn OnSelected(self, $handler fn(String) void) void
```

##### `Select`

Chooses the row with an identifier and scrolls its section into
view.

```foundation
fn Select(self, id String) void
```

##### `SelectedId`

Returns the identifier of the chosen row, or an empty text.

```foundation
fn SelectedId(self) String
```

### `SelectionItem`

One choice of a selection row.

```foundation
struct SelectionItem
```

Implements: `col.Cloner<SelectionItem>`.

#### Fields

##### `Id`

The value reported when it is picked.

```foundation
Id String
```

##### `Label`

The text shown.

```foundation
Label String
```

##### `Subtitle`

The line under the text, or empty.

```foundation
Subtitle String
```

##### `Icon`

The icon shown before the text, or nothing.

```foundation
Icon Option<gio.Icon>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) SelectionItem
```

### `SelectionRow`

Holds an expander row that lets the user pick one value from a list;
the chosen value is shown dimmed in the header.

```foundation
struct SelectionRow
```

#### Fields

##### `Expander`

Holds the expander.

```foundation
Expander ExpanderRow
```

#### Methods

##### `AsWidget`

```foundation
fn AsWidget(self) sit.WidgetRef
```

##### `Choose`

Chooses the item at a position as the user would, telling the handlers.

```foundation
fn Choose(self, position i32) void
```

##### `CurrentLabel`

Returns the text of the chosen item, or its value when no item has it.

```foundation
fn CurrentLabel(self) String
```

##### `CurrentValue`

Returns the value of the chosen item.

```foundation
fn CurrentValue(self) String
```

##### `Labels`

Returns the texts of the items in their order.

```foundation
fn Labels(self) texts.List
```

##### `OnSelected`

Calls a handler with the value the user picks.

```foundation
fn OnSelected(self, $handler fn(String) void) void
```

##### `Row`

Returns the list row to add to a group.

```foundation
fn Row(self) sit.ListBoxRow
```

##### `SelectedIndex`

Returns the position of the chosen item, or -1.

```foundation
fn SelectedIndex(self) i32
```

##### `SetCurrentValue`

Chooses the item with a value, showing its text in the header.

```foundation
fn SetCurrentValue(self, chosen String) void
```

##### `SetDetailedItems`

Replaces the items with values, texts, subtitles and icons.

```foundation
fn SetDetailedItems(self, items col.Vec<SelectionItem>) void
```

##### `SetItems`

Replaces the items, each value being its text.

```foundation
fn SetItems(self, labels texts.List) void
```

##### `SetSelectedIndex`

Chooses the item at a position.

```foundation
fn SetSelectedIndex(self, position i32) void
```

##### `ShowValue`

Shows a value in the header without choosing it.

```foundation
fn ShowValue(self, shown String) void
```

### `ShadeBin`

Darkens a child by drawing black over it at a given strength.

```foundation
struct ShadeBin
```

#### Fields

##### `Widget`

Holds the bin.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `SetShade`

Sets the strength, from 0 to 1.

```foundation
fn SetShade(self, shade f64) void
```

##### `Shade`

Returns the strength, from 0 to 1.

```foundation
fn Shade(self) f64
```

### `ShareTargets`

ShareTargets.

```foundation
struct ShareTargets
```

#### Methods

##### `List`

Copies of the declared targets, in the order they were found.

```foundation
fn List(self) col.Vec<DeclarativeShareTarget>
```

##### `Lookup`

ShareTargets.lookup.

```foundation
fn Lookup(self, id String) Option<DeclarativeShareTarget>
```

##### `OnChanged`

ShareTargets.changed.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Register`

ShareTargets.register.

```foundation
fn Register(self, target DeclarativeShareTarget) void
```

##### `Unregister`

ShareTargets.unregister.

```foundation
fn Unregister(self, id String) void
```

### `SharedClock`

Ticks once at the start of each local minute.

```foundation
struct SharedClock
```

#### Methods

##### `ConnectMinuteChanged`

```foundation
fn ConnectMinuteChanged(self, $handler fn() void) i32
```

##### `Disconnect`

```foundation
fn Disconnect(self, id i32) void
```

### `SharedCounter`

A number several threads read and write without locks; every clone refers to the same value.

```foundation
struct SharedCounter
```

#### Methods

##### `Clone`

Another handle on the same value.

```foundation
fn Clone(self) SharedCounter
```

##### `Get`

The value last stored through any handle.

```foundation
fn Get(self) i32
```

##### `Set`

Stores value for every handle to see.

```foundation
fn Set(self, value i32) void
```

### `ShellConfirmDialog`

Holds a full-screen shell confirmation: an icon, a title, a description,
optional choices and Cancel, another action and the main action.

```foundation
struct ShellConfirmDialog
```

#### Fields

##### `Dialog`

Holds the dialog.

```foundation
Dialog ShellDialog
```

#### Methods

##### `ActivatePrimary`

Presses the main action when it can be pressed.

```foundation
fn ActivatePrimary(self) void
```

##### `AddOption`

Adds a choice above the buttons, with an optional line under it.

```foundation
fn AddOption(self, title String, subtitle String) sit.Button
```

##### `Body`

Returns the description.

```foundation
fn Body(self) String
```

##### `CancelButton`

Returns the Cancel button.

```foundation
fn CancelButton(self) sit.Button
```

##### `CloseDialog`

Answers Cancel unless already answered, then fades the dialog out.

```foundation
fn CloseDialog(self) void
```

##### `ClosesOnPrimary`

Tells whether the main action closes the dialog.

```foundation
fn ClosesOnPrimary(self) bool
```

##### `ClosesOnResponse`

Tells whether an answer closes the dialog.

```foundation
fn ClosesOnResponse(self) bool
```

##### `CustomArea`

Returns the area between the text and the buttons.

```foundation
fn CustomArea(self) sit.Box
```

##### `FadeOut`

Fades the dialog out and hides it.

```foundation
fn FadeOut(self) void
```

##### `FocusPrimary`

Moves the keyboard focus to the main action.

```foundation
fn FocusPrimary(self) void
```

##### `HasCancel`

Tells whether Cancel is shown.

```foundation
fn HasCancel(self) bool
```

##### `Heading`

Returns the title.

```foundation
fn Heading(self) String
```

##### `OnResponse`

Calls a handler with the answer.

```foundation
fn OnResponse(self, $handler fn(ConfirmResponse) void) void
```

##### `OpenDialog`

Fades the dialog in.

```foundation
fn OpenDialog(self) void
```

##### `Present`

Shows the dialog.

```foundation
fn Present(self) void
```

##### `PrimaryButton`

Returns the main action button.

```foundation
fn PrimaryButton(self) sit.Button
```

##### `PrimarySensitive`

Tells whether the main action can be pressed.

```foundation
fn PrimarySensitive(self) bool
```

##### `SetBody`

Changes the description, hidden when empty.

```foundation
fn SetBody(self, body String) void
```

##### `SetClosesOnPrimary`

Keeps the dialog open after the main action, for one that checks
what was typed first.

```foundation
fn SetClosesOnPrimary(self, closes bool) void
```

##### `SetClosesOnResponse`

Keeps the dialog open after any answer.

```foundation
fn SetClosesOnResponse(self, closes bool) void
```

##### `SetHasCancel`

Shows or hides Cancel.

```foundation
fn SetHasCancel(self, shown bool) void
```

##### `SetHeading`

Changes the title.

```foundation
fn SetHeading(self, heading String) void
```

##### `SetPrimarySensitive`

Lets the main action be pressed or not.

```foundation
fn SetPrimarySensitive(self, sensitive bool) void
```

##### `SetSecondary`

Shows the other action with a label and a style.

```foundation
fn SetSecondary(self, label String, style ConfirmActionStyle) void
```

### `ShellDialog`

Holds a layer-shell window used as a dialog in the shell: above the
normal windows, closed with Escape.

```foundation
struct ShellDialog
```

#### Fields

##### `Window`

Holds the window.

```foundation
Window sit.Window
```

#### Methods

##### `CloseDialog`

close_dialog: the override set with OverrideCloseDialog, otherwise CloseDialogBase.

```foundation
fn CloseDialog(self) void
```

##### `CloseDialogBase`

ShellDialog.close_dialog itself, the base an override chains to: hides the dialog; a confirmation answers Cancel first.

```foundation
fn CloseDialogBase(self) void
```

##### `ContentBox`

Returns the area to put the content in.

```foundation
fn ContentBox(self) sit.Box
```

##### `FadeIn`

Shows the dialog, fading it in.

```foundation
fn FadeIn(self) void
```

##### `FadeOut`

Fades the dialog out and hides it.

```foundation
fn FadeOut(self) void
```

##### `MarginBottom`

Returns the bottom-edge margin in pixels.

```foundation
fn MarginBottom(self) i32
```

##### `MarginLeft`

Returns the left-edge margin in pixels.

```foundation
fn MarginLeft(self) i32
```

##### `MarginRight`

Returns the right-edge margin in pixels.

```foundation
fn MarginRight(self) i32
```

##### `MarginTop`

Returns the top-edge margin in pixels.

```foundation
fn MarginTop(self) i32
```

##### `OpenDialog`

open_dialog: the override set with OverrideOpenDialog, otherwise OpenDialogBase.

```foundation
fn OpenDialog(self) void
```

##### `OpenDialogBase`

ShellDialog.open_dialog itself: shows the dialog; a confirmation fades in.

```foundation
fn OpenDialogBase(self) void
```

##### `OverrideCloseDialog`

Overrides close_dialog, as a subclass does; Escape and CloseDialog call the handler.

```foundation
fn OverrideCloseDialog(self, $handler fn() void) void
```

##### `OverrideOpenDialog`

Overrides open_dialog, as a subclass does.

```foundation
fn OverrideOpenDialog(self, $handler fn() void) void
```

##### `SetMargins`

Sets layer-shell edge margins in pixels.

```foundation
fn SetMargins(self, top i32, bottom i32, left i32, right i32) void
```

### `SidebarRow`

Holds a navigation row of an application sidebar: one icon and one
label on a flat button, with an optional detail line and badge.

```foundation
struct SidebarRow
```

#### Fields

##### `Button`

Holds the clickable row.

```foundation
Button sit.Button
```

#### Methods

##### `AddSuffix`

Adds a widget after the title, such as a count.

```foundation
fn AddSuffix(self, widget sit.Widget) void
```

##### `Badge`

```foundation
fn Badge(self) String
```

##### `Detail`

```foundation
fn Detail(self) String
```

##### `IconName`

Returns the icon name the row was made with.

```foundation
fn IconName(self) String
```

##### `SetActive`

Marks the row as the current destination.

```foundation
fn SetActive(self, active bool) void
```

##### `SetBadge`

```foundation
fn SetBadge(self, value String) void
```

##### `SetDetail`

```foundation
fn SetDetail(self, value String) void
```

##### `Text`

```foundation
fn Text(self) String
```

##### `UpdateIconName`

Swaps the icon of the row, such as an empty or a full trash.

```foundation
fn UpdateIconName(self, name String) void
```

### `SidebarTabs`

Switches the pages of a sidebar with evenly sized bubbles.

```foundation
struct SidebarTabs
```

#### Fields

##### `Switcher`

Holds the switcher.

```foundation
Switcher Switcher
```

#### Methods

##### `SetCompact`

Lays the tabs out at the start, each as wide as its label.

```foundation
fn SetCompact(self) void
```

##### `SetHomogeneous`

Gives every tab the same width, or each the width of its label.

```foundation
fn SetHomogeneous(self, homogeneous bool) void
```

##### `SetReserveBubbleBand`

Reserves the band under the window bubbles above the tabs.

```foundation
fn SetReserveBubbleBand(self, reserve bool) void
```

### `Signal`

Calls every connected handler, with the same rules as SignalOf.

```foundation
struct Signal
```

#### Methods

##### `Connect`

Connects a handler until the returned watch is dropped.

```foundation
fn Connect(&self, $handler fn() void) SignalWatch
```

##### `Connected`

Counts the handlers still connected.

```foundation
fn Connected(self) i32
```

##### `Emit`

Calls the handlers connected before this call, in connection order.

```foundation
fn Emit(&self) void
```

### `SignalOf`

Calls every connected handler with a value. Handlers connected while it
emits wait for the next emission; handlers disconnected while it emits
are not called again.

```foundation
struct SignalOf<T>
```

#### Methods

##### `Connect`

Connects a handler until the returned watch is dropped.

```foundation
fn Connect(&self, $handler fn(T) void) SignalWatch
```

##### `Connected`

Counts the handlers still connected.

```foundation
fn Connected(self) i32
```

##### `Emit`

Calls the handlers connected before this call, in connection order.

```foundation
fn Emit(&self, value T) void
```

### `SignalWatch`

Keeps a handler connected to a signal; dropping it disconnects the
handler, also while the signal is emitting.

```foundation
struct SignalWatch
```

### `Skeleton`

Holds a placeholder that marks content still loading, with a slow sheen
unless Reduced Motion is on.

```foundation
struct Skeleton
```

#### Fields

##### `Widget`

Holds the widget.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `Animating`

Tells whether the sheen is moving.

```foundation
fn Animating(self) bool
```

##### `Radius`

Returns the corner radius of a line or block.

```foundation
fn Radius(self) i32
```

##### `SetRadius`

Changes the corner radius of a line or block.

```foundation
fn SetRadius(self, radius i32) void
```

### `Snapshot`

```foundation
struct Snapshot
```

#### Fields

##### `Native`

```foundation
Native sit.Snapshot
```

#### Methods

##### `Child`

```foundation
fn Child(self, child sit.Widget) void
```

##### `Children`

```foundation
fn Children(self) void
```

##### `Fill`

```foundation
fn Fill(self, color Color, x f64, y f64, width f64, height f64) void
```

##### `FillRounded`

```foundation
fn FillRounded(self, color Color, x f64, y f64, width f64, height f64, radius f64) void
```

##### `InsetShadow`

```foundation
fn InsetShadow(self, color Color, x f64, y f64, width f64, height f64, radius f64, offset [2]f64, spread f64, blur f64) void
```

##### `Outline`

```foundation
fn Outline(self, color Color, x f64, y f64, width f64, height f64, radius f64, thickness f64) void
```

##### `Paintable`

```foundation
fn Paintable(self, paintable sit.IsPaintable, width f64, height f64) void
```

##### `Pop`

```foundation
fn Pop(self) void
```

##### `PushBlur`

```foundation
fn PushBlur(self, radius f64) void
```

##### `PushClip`

```foundation
fn PushClip(self, x f64, y f64, width f64, height f64) void
```

##### `PushOpacity`

```foundation
fn PushOpacity(self, opacity f64) void
```

##### `PushRoundedClip`

```foundation
fn PushRoundedClip(self, x f64, y f64, width f64, height f64, radius f64) void
```

##### `PushSaturation`

```foundation
fn PushSaturation(self, amount f64) void
```

##### `Restore`

```foundation
fn Restore(self) void
```

##### `Rotate`

```foundation
fn Rotate(self, degrees f64) void
```

##### `Save`

```foundation
fn Save(self) void
```

##### `Scale`

```foundation
fn Scale(self, x f64, y f64) void
```

##### `Translate`

```foundation
fn Translate(self, x f64, y f64) void
```

### `SoundPlayback`

A sound file that is being played.

```foundation
struct SoundPlayback
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) SoundPlayback
```

##### `Playing`

Tells whether the sound still plays.

```foundation
fn Playing(self) bool
```

##### `Stop`

```foundation
fn Stop(self) void
```

### `SourceCompletionRequest`

What a completion provider is asked: the typed word, where the cursor is, and whether the user asked for it.

```foundation
struct SourceCompletionRequest
```

#### Fields

##### `Buffer`

```foundation
Buffer sit.TextBuffer
```

##### `Word`

```foundation
Word String
```

##### `Offset`

```foundation
Offset i32
```

##### `Requested`

```foundation
Requested bool
```

### `SourceGutterColumn`

A column beside the text of a source view.

```foundation
struct SourceGutterColumn
```

#### Fields

##### `Area`

Holds the drawn widget.

```foundation
Area CustomWidget
```

#### Methods

##### `OnActivated`

Calls a handler with the line and the button of a click, on the lines a test accepts.

```foundation
fn OnActivated(self, $accepts fn(i32) bool, $activated fn(i32, u32) void) void
```

##### `Redraw`

Draws the column again.

```foundation
fn Redraw(self) void
```

##### `Remove`

Takes the column away.

```foundation
fn Remove(self) void
```

### `SourceLanguageCatalog`

The languages described by the definition files in the search folders,
in GtkSourceView's language-spec 2.0 format.

```foundation
struct SourceLanguageCatalog
```

#### Methods

##### `Find`

Returns the position of a language, or -1.

```foundation
fn Find(self, id String) i32
```

##### `Guess`

Picks the language for a file from its name and content type, the
way GtkSourceView does: a name match whose type also fits wins, then
the first name match, then the first type match. Returns "" when no
language fits.

```foundation
fn Guess(self, fileName String, contentType String) String
```

##### `IdAt`

Returns the id of a language, such as "c".

```foundation
fn IdAt(self, index i32) String
```

##### `IsHiddenAt`

Tells whether a language is only meant to be included by others.

```foundation
fn IsHiddenAt(self, index i32) bool
```

##### `Len`

Counts the languages.

```foundation
fn Len(self) i32
```

##### `NameAt`

Returns the name of a language for people.

```foundation
fn NameAt(self, index i32) String
```

##### `PathOf`

Returns the definition file of a language, or "".

```foundation
fn PathOf(self, id String) String
```

##### `SectionAt`

Returns the section of a language, such as "Source" or "Markup".

```foundation
fn SectionAt(self, index i32) String
```

### `SourceMap`

A small picture of the whole text beside a source view; its slider shows and moves the visible part.

```foundation
struct SourceMap
```

#### Fields

##### `Root`

Holds the widget to place beside the text.

```foundation
Root sit.Overlay
```

#### Methods

##### `Restyle`

Reads the colours of the slider again after a change of the style scheme.

```foundation
fn Restyle(self) void
```

### `SourceMatch`

A match in a source buffer, and whether the search went past an end of the text to find it.

```foundation
struct SourceMatch
```

#### Fields

##### `Start`

```foundation
Start sit.TextIter
```

##### `End`

```foundation
End sit.TextIter
```

##### `Wrapped`

```foundation
Wrapped bool
```

### `SourceProposal`

A text that completion offers.

```foundation
struct SourceProposal
```

#### Fields

##### `Label`

Holds the text shown and matched with what is typed.

```foundation
Label String
```

##### `Icon`

Names the icon before the text, or "".

```foundation
Icon String
```

##### `After`

Holds the dimmed text at the end of the row.

```foundation
After String
```

##### `Details`

Holds the longer explanation shown with Details.

```foundation
Details String
```

##### `Comment`

Holds the short comment below the list.

```foundation
Comment String
```

##### `Filter`

Holds the text compared with the typed word.

```foundation
Filter String
```

##### `AnyCase`

Ignores the case when comparing with the typed word.

```foundation
AnyCase bool
```

##### `Insert`

Holds the text put in place of the typed word.

```foundation
Insert String
```

##### `Snippet`

Treats the inserted text as a snippet with places to fill in.

```foundation
Snippet bool
```

### `SourceSearch`

Finds, counts, highlights and replaces a text in a source buffer.

```foundation
struct SourceSearch
```

#### Methods

##### `Backward`

Finds the last match that ends at a place or before it.

```foundation
fn Backward(self, from sit.TextIter) Option<SourceMatch>
```

##### `Close`

Ends the search and removes its highlight.

```foundation
fn Close(self) void
```

##### `Count`

Returns how many times the text occurs, or -1 while the text is still being searched.

```foundation
fn Count(self) i32
```

##### `Forward`

Finds the first match that starts at a place or after it.

```foundation
fn Forward(self, from sit.TextIter) Option<SourceMatch>
```

##### `Replace`

Replaces a match; a range that is not a match stays as it is.

```foundation
fn Replace(self, start sit.TextIter, end sit.TextIter, replacement String) Result<bool, gio.GioError>
```

##### `ReplaceAll`

Replaces every match in one undo step and returns how many there were.

```foundation
fn ReplaceAll(self, replacement String) Result<i32, gio.GioError>
```

##### `SetSettings`

Changes what the search looks for and highlights the new matches.

```foundation
fn SetSettings(self, settings SourceSearchSettings) void
```

##### `Settings`

Returns what the search looks for.

```foundation
fn Settings(self) SourceSearchSettings
```

### `SourceSearchSettings`

What a search in a source buffer looks for.

```foundation
struct SourceSearchSettings
```

#### Fields

##### `Text`

```foundation
Text String
```

##### `CaseSensitive`

```foundation
CaseSensitive bool
```

##### `WholeWords`

```foundation
WholeWords bool
```

##### `Regex`

```foundation
Regex bool
```

##### `Wrap`

```foundation
Wrap bool
```

### `SourceSnippet`

A template of text that completion can insert.

```foundation
struct SourceSnippet
```

#### Fields

##### `Group`

```foundation
Group String
```

##### `Name`

```foundation
Name String
```

##### `Trigger`

```foundation
Trigger String
```

##### `Description`

```foundation
Description String
```

##### `Languages`

```foundation
Languages String
```

##### `Text`

```foundation
Text String
```

### `SourceStyle`

The colours and the shape a style scheme gives to a style; an empty colour and false mean nothing is set.

```foundation
struct SourceStyle
```

#### Fields

##### `Foreground`

```foundation
Foreground String
```

##### `Background`

```foundation
Background String
```

##### `Bold`

```foundation
Bold bool
```

##### `Italic`

```foundation
Italic bool
```

### `SourceStyleScheme`

The styles of a GtkSourceView style scheme, with every colour resolved
and the parent scheme's styles merged under its own.

```foundation
struct SourceStyleScheme
```

#### Fields

##### `Id`

Identifies the scheme, such as "classic" or "sinty-nord".

```foundation
Id String
```

##### `Name`

Names the scheme for people.

```foundation
Name String
```

#### Methods

##### `BackgroundAt`

Returns the background colour of a style at a position, or "".

```foundation
fn BackgroundAt(self, index i32) String
```

##### `ForegroundAt`

Returns the text colour of a style at a position, or "".

```foundation
fn ForegroundAt(self, index i32) String
```

##### `Has`

Tells whether the scheme defines a style, such as "def:comment".

```foundation
fn Has(self, name String) bool
```

##### `IndexOf`

Returns the position of a style, or -1.

```foundation
fn IndexOf(self, name String) i32
```

### `SourceView`

A text view set up for editing code and other plain text: monospace,
automatic indentation, spaces for tabs, a smart backspace that removes
a whole indentation step, the Singularity context menu, and optional
line numbers and current line highlight.

```foundation
struct SourceView
```

#### Fields

##### `View`

Holds the text view, ready to be put in a scrolled window.

```foundation
View sit.TextView
```

#### Methods

##### `AutoIndent`

Tells whether a new line keeps the indentation of the one before.

```foundation
fn AutoIndent(self) bool
```

##### `Buffer`

Returns the buffer of the view.

```foundation
fn Buffer(self) sit.TextBuffer
```

##### `CompletionWords`

Tells whether typing proposes words already in the text.

```foundation
fn CompletionWords(self) bool
```

##### `HighlightCurrentLine`

Tells whether the line with the cursor is highlighted.

```foundation
fn HighlightCurrentLine(self) bool
```

##### `IndentWidth`

Returns how many columns one indentation step is; 0 or less means
the tab width.

```foundation
fn IndentWidth(self) i32
```

##### `InsertSpaces`

Tells whether Tab inserts spaces instead of a tab character.

```foundation
fn InsertSpaces(self) bool
```

##### `Language`

Returns the language id of the text, or "".

```foundation
fn Language(self) String
```

##### `SetAutoIndent`

Turns automatic indentation on or off.

```foundation
fn SetAutoIndent(self, value bool) void
```

##### `SetBuffer`

Replaces the buffer of the view.

```foundation
fn SetBuffer(self, buffer sit.TextBuffer) void
```

##### `SetCompletionWords`

Proposes words already in the text while typing, after three
characters, or stops.

```foundation
fn SetCompletionWords(self, value bool) void
```

##### `SetHighlightCurrentLine`

Highlights the line with the cursor, or stops.

```foundation
fn SetHighlightCurrentLine(self, value bool) void
```

##### `SetIndentWidth`

Sets how many columns one indentation step is.

```foundation
fn SetIndentWidth(self, value i32) void
```

##### `SetInsertSpaces`

Makes Tab insert spaces or a tab character.

```foundation
fn SetInsertSpaces(self, value bool) void
```

##### `SetLanguage`

Highlights the text with a language by id, such as "c" or "python";
"" stops highlighting.

```foundation
fn SetLanguage(self, id String) void
```

##### `SetLanguageForFile`

Highlights the text with the language that fits a file name, and
returns its id, or "" when none fits.

```foundation
fn SetLanguageForFile(self, fileName String) String
```

##### `SetShowLineNumbers`

Shows or hides the line numbers.

```foundation
fn SetShowLineNumbers(self, value bool) void
```

##### `SetSmartBackspace`

Turns the smart backspace on or off.

```foundation
fn SetSmartBackspace(self, value bool) void
```

##### `SetStyleScheme`

Colours the highlighted text with a style scheme by id.

```foundation
fn SetStyleScheme(self, id String) void
```

##### `SetTabWidth`

Sets how many spaces wide a tab is drawn.

```foundation
fn SetTabWidth(self, value i32) void
```

##### `SetToolbarTopPadding`

Sets the room above the first line.

```foundation
fn SetToolbarTopPadding(self, value i32) void
```

##### `SetUseContextMenu`

Turns the Singularity context menu on or off.

```foundation
fn SetUseContextMenu(self, value bool) void
```

##### `ShowLineNumbers`

Tells whether line numbers are shown.

```foundation
fn ShowLineNumbers(self) bool
```

##### `SmartBackspace`

Tells whether Backspace in the indentation removes a whole step.

```foundation
fn SmartBackspace(self) bool
```

##### `StyleScheme`

Returns the id of the style scheme, or "".

```foundation
fn StyleScheme(self) String
```

##### `TabWidth`

Returns how many spaces wide a tab is drawn.

```foundation
fn TabWidth(self) i32
```

##### `ToolbarTopPadding`

Returns the room above the first line, kept for a floating toolbar.

```foundation
fn ToolbarTopPadding(self) i32
```

##### `UseContextMenu`

Tells whether a right click opens the Singularity context menu.

```foundation
fn UseContextMenu(self) bool
```

### `SparkLine`

A compact line chart that plots a rolling history of normalised values.

```foundation
struct SparkLine
```

#### Fields

##### `Area`

Holds the drawing area.

```foundation
Area sit.WidgetRef
```

### `SparqlConnection`

TrackerSparqlConnection over D-Bus, as tracker_sparql_connection_bus_new.

```foundation
struct SparqlConnection
```

#### Methods

##### `Clone`

Sharing copy of the connection for callers outside this package.

```foundation
fn Clone(self) SparqlConnection
```

##### `QueryAsync`

tracker_sparql_connection_query_async: runs a SELECT and reads the rows the endpoint writes to a pipe.

```foundation
fn QueryAsync(self, sparql String, $cancellation Option<concurrent.Cancellation>, $done fn($Result<SparqlCursor, String>) void) void
```

### `SparqlCursor`

TrackerSparqlCursor of a bus connection: the rows an endpoint wrote for one query.

```foundation
struct SparqlCursor
```

#### Methods

##### `GetString`

tracker_sparql_cursor_get_string.

```foundation
fn GetString(self, column i32) String
```

##### `GetValueType`

tracker_sparql_cursor_get_value_type.

```foundation
fn GetValueType(self, column i32) SparqlValueType
```

##### `GetVariableName`

tracker_sparql_cursor_get_variable_name.

```foundation
fn GetVariableName(self, column i32) String
```

##### `NColumns`

tracker_sparql_cursor_get_n_columns.

```foundation
fn NColumns(self) i32
```

##### `Next`

tracker_sparql_cursor_next.

```foundation
fn Next(&self) bool
```

### `SpatialFocus`

Moves the keyboard focus of a surface to the nearest control in the
direction of an arrow key, as a remote control needs.

```foundation
struct SpatialFocus
```

#### Fields

##### `Root`

Holds the widget whose descendants take the focus.

```foundation
Root sit.WidgetRef
```

#### Methods

##### `Find`

Returns the control the focus would move to.

```foundation
fn Find(self, from sit.WidgetRef, direction sit.DirectionType) Option<sit.WidgetRef>
```

##### `Move`

Moves the focus one step; tells whether it moved.

```foundation
fn Move(self, direction sit.DirectionType) bool
```

### `Speech`

Talks to the desktop speech service and reports the progress of its jobs.

```foundation
struct Speech
```

#### Methods

##### `Announce`

Speaks a short announcement over what is being read.

```foundation
fn Announce(self, text String) void
```

##### `Disconnect`

Removes a handler added by one of the On functions.

```foundation
fn Disconnect(self, event String, id i32) void
```

##### `HasFinished`

Tells whether a job of this client already ended.

```foundation
fn HasFinished(self, job u32) bool
```

##### `OnFinished`

Runs a handler when a job of this client ends, telling whether it
was spoken to the end.

```foundation
fn OnFinished(self, $handler fn(u32, bool) void) i32
```

##### `OnSentence`

Runs a handler with the job, offset and length of each sentence.

```foundation
fn OnSentence(self, $handler fn(u32, i32, i32) void) i32
```

##### `OnStarted`

Runs a handler when a job of this client starts; returns an id for
Disconnect.

```foundation
fn OnStarted(self, $handler fn(u32) void) i32
```

##### `OnWord`

Runs a handler with the job, offset and length of each word spoken.

```foundation
fn OnWord(self, $handler fn(u32, i32, i32) void) i32
```

##### `Pause`

Pauses the current job.

```foundation
fn Pause(self) void
```

##### `Paused`

Tells whether the service holds a paused job.

```foundation
fn Paused(self) bool
```

##### `Preview`

Speaks a sample with a voice.

```foundation
fn Preview(self, voice String) void
```

##### `Resume`

Resumes a paused job.

```foundation
fn Resume(self) void
```

##### `Say`

Speaks text and runs the handler once it ends, telling whether it
was spoken to the end.

```foundation
fn Say(self, text String, voice String, rate f64, pitch f64, $done fn(bool) void) void
```

##### `Speak`

Speaks text with a voice, rate and pitch, empty and zero for the
defaults; the handler gets the job, or zero and the reason.

```foundation
fn Speak(self, text String, voice String, rate f64, pitch f64, $done fn(u32, String) void) void
```

##### `Speaking`

Tells whether the service is speaking.

```foundation
fn Speaking(self) bool
```

##### `Stop`

Stops speaking.

```foundation
fn Stop(self) void
```

##### `Voices`

Lists the voices; the handler gets them, or none and the reason.

```foundation
fn Voices(self, $done fn(col.Vec<SpeechVoiceInfo>, String) void) void
```

### `SpeechVoiceInfo`

Holds a voice the speech service offers.

```foundation
struct SpeechVoiceInfo
```

#### Fields

##### `Id`

Holds the id to pass to Speak.

```foundation
Id String
```

##### `Name`

Holds the name to show.

```foundation
Name String
```

##### `Language`

Holds the language tag.

```foundation
Language String
```

##### `Engine`

Holds the engine that speaks it.

```foundation
Engine String
```

### `SpellChecker`

Checks spelling using the configured Enchant dictionaries.

```foundation
struct SpellChecker
```

#### Methods

##### `AddToDictionary`

```foundation
fn AddToDictionary(self, word String) void
```

##### `Available`

```foundation
fn Available(self) bool
```

##### `Check`

```foundation
fn Check(self, word String) bool
```

##### `Disconnect`

```foundation
fn Disconnect(self, id i32) void
```

##### `Enabled`

```foundation
fn Enabled(self) bool
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Suggest`

```foundation
fn Suggest(self, word String, limit i32) texts.List
```

### `SpinRow`

Holds a row with a number field.

```foundation
struct SpinRow
```

#### Fields

##### `Row`

Holds the list row.

```foundation
Row sit.ListBoxRow
```

##### `Spin`

Holds the number field.

```foundation
Spin sit.SpinButton
```

##### `Action`

Holds the row with its title and its ends.

```foundation
Action ActionRow
```

#### Methods

##### `AsWidget`

Returns the underlying widget reference.

```foundation
fn AsWidget(self) sit.WidgetRef
```

### `SplitView`

Shows a list and a detail side by side, or one at a time when narrow.

```foundation
struct SplitView
```

#### Fields

##### `Widget`

Holds the view.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `AttachBackBubble`

Adds a back bubble to the window, shown when collapsed on the detail.

```foundation
fn AttachBackBubble(self, window AppWindow) void
```

##### `Collapsed`

Tells whether only one of list and detail fits.

```foundation
fn Collapsed(self) bool
```

##### `DetailMinWidth`

Returns the narrowest the detail may be before the view collapses.

```foundation
fn DetailMinWidth(self) i32
```

##### `GoBack`

Returns to the list when collapsed on the detail.

```foundation
fn GoBack(self) void
```

##### `ListFraction`

Returns the share of the width the list takes, or 0 for a fixed width.

```foundation
fn ListFraction(self) f64
```

##### `ListWidth`

Returns the width of the list beside the detail.

```foundation
fn ListWidth(self) i32
```

##### `OnBackRequested`

Runs a handler when the view returns to the list.

```foundation
fn OnBackRequested(self, $handler fn() void) void
```

##### `OnCollapsedChanged`

Runs a handler when the view collapses or expands.

```foundation
fn OnCollapsedChanged(self, $handler fn() void) void
```

##### `SetDetailMinWidth`

Sets the narrowest the detail may be before the view collapses.

```foundation
fn SetDetailMinWidth(self, width i32) void
```

##### `SetListFraction`

Sets the share of the width the list takes; 0 keeps the fixed width.

```foundation
fn SetListFraction(self, fraction f64) void
```

##### `SetListWidth`

Sets the width of the list beside the detail.

```foundation
fn SetListWidth(self, width i32) void
```

##### `SetShowDetail`

Shows the detail instead of the list when collapsed.

```foundation
fn SetShowDetail(self, show bool) void
```

##### `ShowDetail`

Tells whether the detail shows when collapsed.

```foundation
fn ShowDetail(self) bool
```

### `SpringState`

Holds the position and speed of a spring at one instant.

```foundation
struct SpringState
```

#### Fields

##### `Position`

Holds the displacement from the rest point.

```foundation
Position f64
```

##### `Speed`

Holds the speed in units per second.

```foundation
Speed f64
```

### `StartupBoot`

Runs the start-up plan of an application for every request it gets:
the first request builds and starts a plan, later ones wait until the
app is interactive and then reach the app. A request that comes while
a service start-up is still settling waits for it too.

```foundation
struct StartupBoot<A StartupBootable <A>>
```

#### Methods

##### `Cancel`

Cancels the running start-up, if any.

```foundation
fn Cancel(&self) void
```

##### `Handle`

Handles a message the boot owns. Returns false for other codes.

```foundation
fn Handle(&self, &state A, code u64) bool
```

##### `Owns`

Tells whether the boot owns a message code, so the loop hands it to
Handle.

```foundation
fn Owns(self, code u64) bool
```

##### `Report`

Returns the start-up report as JSON.

```foundation
fn Report(self) String
```

##### `Request`

Handles a request: an activation, files to open, or a service call.

```foundation
fn Request(&self, &state A, request StartupRequest) void
```

##### `WaitFor`

Posts code once a milestone is reached, or at once when the app has
already reached it, has settled or failed. An app that has not
started yet starts for a service request first.

```foundation
fn WaitFor(&self, &state A, milestone StartupMilestone, code u64) void
```

### `StartupContext`

Shared state for startup tasks and main-thread callbacks.

```foundation
struct StartupContext
```

#### Methods

##### `App`

```foundation
fn App(self) sit.Application
```

##### `Cancelled`

Tells whether start-up was cancelled.

```foundation
fn Cancelled(self) bool
```

##### `Disable`

Drops a feature: tasks that provide it are skipped.

```foundation
fn Disable(self, feature String) void
```

##### `Get`

```foundation
fn Get(self, key String) Option<Variant>
```

##### `Hold`

Keeps the running main task open after it returns, until every hold
is released or one fails. Only valid inside a main task.

```foundation
fn Hold(self) StartupHold
```

##### `Put`

```foundation
fn Put(self, key String, value Variant) void
```

##### `Request`

```foundation
fn Request(self) StartupRequest
```

##### `SetWindow`

```foundation
fn SetWindow(self, window Option<sit.Window>) void
```

##### `Window`

```foundation
fn Window(self) Option<sit.Window>
```

### `StartupError`

Carries why a task did not finish.

```foundation
struct StartupError
```

#### Fields

##### `Message`

Describes the problem.

```foundation
Message String
```

##### `Cancelled`

Tells whether start-up was cancelled rather than failed.

```foundation
Cancelled bool
```

### `StartupHold`

Keeps a main task open after it returns, until the work it started
calls Release or Fail.

```foundation
struct StartupHold
```

#### Methods

##### `Fail`

Ends the hold with an error; the task fails once every hold ended.

```foundation
fn Fail(self, error StartupError) void
```

##### `Release`

Ends the hold; the task finishes once every hold ended.

```foundation
fn Release(self) void
```

### `StartupMilestoneAt`

Holds a milestone and when it was reached.

```foundation
struct StartupMilestoneAt
```

#### Fields

##### `Milestone`

Names the milestone.

```foundation
Milestone StartupMilestone
```

##### `AtUs`

Holds when it was reached, from the start of the process.

```foundation
AtUs i64
```

### `StartupPlan`

Holds the start-up plan of an app: its tasks in declaration order.

```foundation
struct StartupPlan<A>
```

#### Fields

##### `Kind`

Says how the plan was made.

```foundation
Kind StartupPlanKind
```

##### `Version`

Changes when the plan changes, so recorded durations start over.

```foundation
Version String
```

#### Methods

##### `Add`

Adds a task.

```foundation
fn Add(&self, $step StartupStep<A>) void
```

##### `At`

Returns the task at a position in declaration order.

```foundation
fn At(self, index i32) StartupTask
```

##### `DependentsOf`

Returns the positions of the tasks that wait for a task.

```foundation
fn DependentsOf(self, index i32) vectors.Vec<i32>
```

##### `IndexOf`

Returns the position of the first task with an id, or -1.

```foundation
fn IndexOf(self, id String) i32
```

##### `Len`

Counts the tasks.

```foundation
fn Len(self) i32
```

##### `Task`

Returns the task with an id.

```foundation
fn Task(self, id String) Option<StartupTask>
```

##### `Validate`

Checks the plan: unique ids, known dependencies, no cycles, every
early milestone gated, and no early milestone waiting on deferred
work. Service requests do not require milestones.

```foundation
fn Validate(self, requireMilestones bool) Result<void, String>
```

### `StartupPolicy`

Says which start-up policies are on.

```foundation
struct StartupPolicy
```

#### Fields

##### `Compute`

Reuses results other apps computed through sinty-compute.

```foundation
Compute bool
```

##### `Scheduler`

Runs deferred work at background priority.

```foundation
Scheduler bool
```

##### `Memory`

Returns start-up memory to the system once start-up settles.

```foundation
Memory bool
```

### `StartupProfile`

Holds how long the tasks of an app took on earlier start-ups, per
request condition, so the runner can schedule the longest path first.
A profile resets when the plan or the app binary changes.

```foundation
struct StartupProfile
```

#### Methods

##### `Trusted`

Tells whether enough start-ups were recorded to trust the times.

```foundation
fn Trusted(self) bool
```

### `StartupRequest`

Holds one request to start or wake the app.

```foundation
struct StartupRequest
```

#### Fields

##### `Kind`

Says what started the app.

```foundation
Kind StartupRequestKind
```

##### `Hint`

Carries a hint from the caller, such as a page to show.

```foundation
Hint String
```

#### Methods

##### `Clone`

Returns a copy of the request.

```foundation
fn Clone(self) StartupRequest
```

##### `Files`

Returns the URIs of the files to open.

```foundation
fn Files(self) texts.List
```

### `StartupResult`

Holds what a worker task returned, which may be nothing, while the main
thread applies it.

```foundation
struct StartupResult
```

#### Methods

##### `Value`

```foundation
fn Value(self) Option<Variant>
```

### `StartupRunner`

Runs a start-up plan: main tasks on the main thread in order of the
milestones they gate and the longest path after them, worker tasks on
up to MaxWorkers threads. The application loop starts it with Start and
hands it every message whose code it owns through Handle.

```foundation
struct StartupRunner<A>
```

#### Fields

##### `Plan`

Holds the plan being run.

```foundation
Plan StartupPlan<A>
```

##### `Context`

Holds what the tasks share.

```foundation
Context StartupContext
```

##### `Running`

Tells whether tasks still run.

```foundation
Running bool
```

##### `Failed`

Tells whether an essential task failed.

```foundation
Failed bool
```

##### `MaxWorkers`

Holds how many worker tasks may run at once.

```foundation
MaxWorkers i32
```

##### `StartedUs`

Holds when the plan started, from the start of the process, or -1.

```foundation
StartedUs i64
```

##### `Policies`

Holds the start-up policies in force.

```foundation
Policies StartupPolicy
```

#### Methods

##### `Cancel`

Cancels start-up: tasks not started are cancelled, running workers
see their token cancelled.

```foundation
fn Cancel(&self) void
```

##### `Code`

```foundation
fn Code(self) u64
```

##### `DisabledFeatures`

Returns the features dropped so far.

```foundation
fn DisabledFeatures(self) texts.List
```

##### `Handle`

Handles a message the runner owns. Returns false for other codes.

```foundation
fn Handle(&self, &state A, code u64) bool
```

##### `HasReached`

Tells whether a milestone was reached.

```foundation
fn HasReached(self, milestone StartupMilestone) bool
```

##### `LongestSliceUs`

Returns the longest time a main slice took, in microseconds.

```foundation
fn LongestSliceUs(self) i64
```

##### `Owns`

Tells whether a message belongs to the runner.

```foundation
fn Owns(self, code u64) bool
```

##### `Predict`

Tells the runner how long a task took on earlier start-ups, so the
longest path is scheduled first.

```foundation
fn Predict(&self, id String, durationUs i64) void
```

##### `ReachedAt`

Returns when a milestone was reached, or -1.

```foundation
fn ReachedAt(self, milestone StartupMilestone) i64
```

##### `Start`

Checks the plan and starts it. Service requests do not need
milestones.

```foundation
fn Start(&self, &state A) Result<void, String>
```

##### `TakeEvents`

Takes the events since the last call.

```foundation
fn TakeEvents(&self) vectors.Vec<StartupEvent>
```

### `StartupStep`

Holds a task together with the work it does, ready for Plan.Add.

```foundation
struct StartupStep<A>
```

#### Methods

##### `Budget`

Sets how long a main slice may take, in milliseconds.

```foundation
fn Budget(&self, milliseconds u32) void
```

##### `Cache`

Sets the key a cached result is stored under.

```foundation
fn Cache(&self, key String) void
```

##### `DependsOn`

Makes the task wait for another one.

```foundation
fn DependsOn(&self, other String) void
```

##### `HeavyIo`

Marks the task as one that mostly waits on storage.

```foundation
fn HeavyIo(&self) void
```

##### `Memory`

Sets the memory the task expects to use, in bytes.

```foundation
fn Memory(&self, size u64) void
```

##### `Reaches`

Makes a milestone wait for the task.

```foundation
fn Reaches(&self, milestone StartupMilestone) void
```

##### `Recoverable`

Lets start-up go on without the task, dropping a feature when it
fails. An empty feature drops nothing.

```foundation
fn Recoverable(&self, feature String) void
```

##### `Uncancellable`

Keeps the task running when start-up is cancelled.

```foundation
fn Uncancellable(&self) void
```

