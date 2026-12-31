---
title: sinty part 2 of 10
description: Public Foundation API of sinty, part 2 of 10, generated from the .fn sources.
sidebar:
  order: 1.1818181818181819
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sinty).

Part 2 of 10 of the sinty reference (134 declarations).

- [Package overview](/developer/reference/libsinty/sinty/)
- [Previous part](/developer/reference/libsinty/sinty-part-01/)
- [Next part](/developer/reference/libsinty/sinty-part-03/)

## Types

### `ConfirmDialog`

Holds an app dialog that asks one question: an optional icon and text,
a custom area, then Cancel, another action and the main action.

```foundation
struct ConfirmDialog
```

#### Fields

##### `Dialog`

Holds the dialog.

```foundation
Dialog AppDialog
```

#### Methods

##### `Answer`

Answers as if the person had picked a button.

```foundation
fn Answer(self, response ConfirmResponse) void
```

##### `CancelLabel`

Returns the label of Cancel.

```foundation
fn CancelLabel(self) String
```

##### `CloseDialog`

Closes the dialog without an answer of its own.

```foundation
fn CloseDialog(self) void
```

##### `ClosesOnPrimary`

Tells whether the main action closes the dialog.

```foundation
fn ClosesOnPrimary(self) bool
```

##### `CustomArea`

Returns the box between the text and the buttons, for extra
controls.

```foundation
fn CustomArea(self) sit.Box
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

##### `OnResponse`

Calls a handler with the answer.

```foundation
fn OnResponse(self, $handler fn(ConfirmResponse) void) void
```

##### `Present`

Shows the dialog.

```foundation
fn Present(self) void
```

##### `PrimaryLabel`

Returns the label of the main action.

```foundation
fn PrimaryLabel(self) String
```

##### `PrimarySensitive`

Tells whether the main action can be pressed.

```foundation
fn PrimarySensitive(self) bool
```

##### `SetCancelLabel`

Changes the label of Cancel.

```foundation
fn SetCancelLabel(self, label String) void
```

##### `SetClosesOnPrimary`

Keeps the dialog open after the main action, for one that checks
what was typed first.

```foundation
fn SetClosesOnPrimary(self, closes bool) void
```

##### `SetHasCancel`

Shows or hides Cancel; without it Escape answers with the main
action.

```foundation
fn SetHasCancel(self, shown bool) void
```

##### `SetPrimaryLabel`

Changes the label of the main action.

```foundation
fn SetPrimaryLabel(self, label String) void
```

##### `SetPrimarySensitive`

Enables or disables the main action.

```foundation
fn SetPrimarySensitive(self, sensitive bool) void
```

##### `SetSecondary`

Shows the other action with a label and a colour.

```foundation
fn SetSecondary(self, label String, style ConfirmActionStyle) void
```

### `ConfirmRow`

Holds an action row with a delete button that asks for confirmation
in place, both from the button and from activating the row.

```foundation
struct ConfirmRow
```

#### Fields

##### `Action`

Holds the action row.

```foundation
Action ActionRow
```

#### Methods

##### `OnConfirmed`

Runs a handler once the removal is confirmed.

```foundation
fn OnConfirmed(self, $handler fn() void) void
```

##### `SetCancelLabel`

Changes the label of the cancel button.

```foundation
fn SetCancelLabel(self, label String) void
```

##### `SetConfirmLabel`

Changes the label of the confirm button.

```foundation
fn SetConfirmLabel(self, label String) void
```

##### `SetSuggestConfirm`

Makes the confirm button the suggested one instead of cancel.

```foundation
fn SetSuggestConfirm(self, confirm bool) void
```

### `ContentBin`

Holds one child and lets the window shrink below the child's minimum
width: the child keeps its minimum and is clipped.

```foundation
struct ContentBin
```

#### Fields

##### `Widget`

```foundation
Widget sit.CustomWidget
```

#### Methods

##### `Child`

```foundation
fn Child(self) Option<sit.WidgetRef>
```

##### `ChildMinimumWidth`

```foundation
fn ChildMinimumWidth(self) i32
```

##### `SetChild`

```foundation
fn SetChild(self, child Option<sit.WidgetRef>) void
```

### `ContentWindow`

Holds an application window whose content brings its own window
controls, as hover bubbles over each pane.

```foundation
struct ContentWindow
```

#### Fields

##### `Window`

Holds the window.

```foundation
Window sit.ApplicationWindow
```

##### `Content`

Holds the content area.

```foundation
Content sit.Box
```

### `ContextMenu`

Holds a context menu: a popover of rows with icons, opened at a point.

```foundation
struct ContextMenu
```

#### Fields

##### `Popover`

Holds the popover.

```foundation
Popover sit.Popover
```

#### Methods

##### `AddCheckItem`

Adds a row with a check mark shown while active.

```foundation
fn AddCheckItem(self, label String, active bool, $handler fn() void) void
```

##### `AddIconItem`

Adds a row with an icon such as an application icon; without one it
shows a generic program icon.

```foundation
fn AddIconItem(self, label String, $icon Option<gio.Icon>, $handler fn() void) void
```

##### `AddItem`

Adds a row; choosing it closes the menu and runs the handler. An
empty icon shows none.

```foundation
fn AddItem(self, label String, icon String, $handler fn() void) void
```

##### `AddSeparator`

Adds a line between groups of rows.

```foundation
fn AddSeparator(self) void
```

##### `AddStyledItem`

Adds a row with a style class, such as "destructive".

```foundation
fn AddStyledItem(self, label String, icon String, cssClass String, $handler fn() void) void
```

##### `AddSubmenu`

Adds a row that opens a submenu at the same spot, and returns the
submenu to fill.

```foundation
fn AddSubmenu(self, label String, icon String) ContextMenu
```

##### `AddWidget`

Adds any widget to the menu.

```foundation
fn AddWidget(self, widget sit.Widget) void
```

##### `EntryCount`

Returns how many items and submenus the menu holds.

```foundation
fn EntryCount(self) i32
```

##### `EntryLabel`

Returns the label of an item.

```foundation
fn EntryLabel(self, index i32) String
```

##### `EntryRow`

Returns the row of an item.

```foundation
fn EntryRow(self, index i32) sit.WidgetRef
```

##### `EntrySubmenu`

Returns the submenu an item opens, if it opens one.

```foundation
fn EntrySubmenu(self, index i32) Option<ContextMenu>
```

##### `PointAt`

Points the menu at a spot of its parent.

```foundation
fn PointAt(self, x i32, y i32) void
```

##### `Popup`

Opens the menu.

```foundation
fn Popup(self) void
```

##### `RemoveTrailingSeparator`

Drops a separator left at the end of the menu.

```foundation
fn RemoveTrailingSeparator(self) void
```

### `ContextRibbon`

Holds a contextual ribbon: tabs that switch between strips of tools,
with the toolbar style chosen in Settings for the application.

```foundation
struct ContextRibbon
```

#### Fields

##### `Root`

Holds the ribbon.

```foundation
Root sit.Box
```

#### Methods

##### `ActiveContext`

Returns the id of the context shown.

```foundation
fn ActiveContext(self) String
```

##### `AddContext`

Adds a context with its tab.

```foundation
fn AddContext(self, id String, title String, icon String) RibbonContext
```

##### `AppId`

Returns the application id the style is kept for.

```foundation
fn AppId(self) String
```

##### `Attach`

Puts the tabs among the bubbles of a window.

```foundation
fn Attach(self, window AppWindow) void
```

##### `Context`

Returns the context with an id.

```foundation
fn Context(self, id String) Option<RibbonContext>
```

##### `ContextAt`

Returns the context at an index.

```foundation
fn ContextAt(self, index i32) RibbonContext
```

##### `ContextCount`

Returns the number of contexts.

```foundation
fn ContextCount(self) i32
```

##### `OnContextChanged`

Runs a handler with the id of each context shown.

```foundation
fn OnContextChanged(self, $handler fn(String) void) void
```

##### `SetActiveContext`

Shows a context by id.

```foundation
fn SetActiveContext(self, id String) void
```

##### `SetTabsInRibbon`

Moves the tabs into a row inside the ribbon, or back where they
were, such as the window bubbles.

```foundation
fn SetTabsInRibbon(self, inside bool) void
```

##### `SetToolbarStyle`

Sets the toolbar style of every item.

```foundation
fn SetToolbarStyle(self, style ToolbarStyle) void
```

##### `Stack`

Returns the stack of strips.

```foundation
fn Stack(self) sit.Stack
```

##### `Tabs`

Returns the tabs, a bubble switcher.

```foundation
fn Tabs(self) Switcher
```

##### `TabsInRibbon`

Tells whether the tabs show in a row inside the ribbon.

```foundation
fn TabsInRibbon(self) bool
```

##### `ToolbarStyle`

Returns the toolbar style.

```foundation
fn ToolbarStyle(self) ToolbarStyle
```

### `ContractProvider`

Describes the installed app that answers an interface.

```foundation
struct ContractProvider
```

#### Fields

##### `Interface`

The D-Bus interface the app answers.

```foundation
Interface String
```

##### `BusName`

The well-known bus name the app owns.

```foundation
BusName String
```

##### `ObjectPath`

The object that answers the interface.

```foundation
ObjectPath String
```

##### `AppId`

The app id, the name of its desktop file without .desktop.

```foundation
AppId String
```

#### Methods

##### `Copy`

Another handle to the same description.

```foundation
fn Copy(self) ContractProvider
```

### `ControlLayout`

Says which window controls a layout shows and on which side.

```foundation
struct ControlLayout
```

#### Fields

##### `OnStart`

Tells whether the controls sit at the start.

```foundation
OnStart bool
```

##### `Close`

Shows the close button.

```foundation
Close bool
```

##### `Minimize`

Shows the minimize button.

```foundation
Minimize bool
```

##### `Maximize`

Shows the maximize button.

```foundation
Maximize bool
```

### `ControlStrip`

Holds a strip of small controls along the top or bottom of a view.

```foundation
struct ControlStrip
```

#### Fields

##### `Box`

Holds the strip.

```foundation
Box sit.Box
```

#### Methods

##### `AddGroup`

Adds a linked group to put related buttons in.

```foundation
fn AddGroup(self) sit.Box
```

##### `AddIconButton`

Adds a flat icon button.

```foundation
fn AddIconButton(self, iconName String, tooltip String, into Option<sit.Box>) sit.Button
```

##### `AddIconMenu`

Adds an icon button that opens a menu.

```foundation
fn AddIconMenu(self, iconName String, tooltip String, menu sit.IsMenuModel, into Option<sit.Box>) sit.MenuButton
```

##### `AddIconToggle`

Adds a flat icon toggle.

```foundation
fn AddIconToggle(self, iconName String, tooltip String, into Option<sit.Box>) sit.ToggleButton
```

##### `AddNumericLabel`

Adds a label with tabular figures, for counts and positions.

```foundation
fn AddNumericLabel(self) sit.Label
```

##### `AddSeparator`

Adds a thin vertical separator.

```foundation
fn AddSeparator(self) void
```

##### `AddSpacer`

Adds space that pushes what follows to the far end.

```foundation
fn AddSpacer(self) void
```

##### `AddTextButton`

Adds a flat text button.

```foundation
fn AddTextButton(self, label String, tooltip String) sit.Button
```

##### `AddTextToggle`

Adds a flat text toggle.

```foundation
fn AddTextToggle(self, label String, tooltip String) sit.ToggleButton
```

### `CurveControl`

Holds the control points of a cubic bezier.

```foundation
struct CurveControl
```

#### Fields

##### `X1`

Holds the first control x.

```foundation
X1 f64
```

##### `Y1`

Holds the first control y.

```foundation
Y1 f64
```

##### `X2`

Holds the second control x.

```foundation
X2 f64
```

##### `Y2`

Holds the second control y.

```foundation
Y2 f64
```

### `CustomWidget`

```foundation
struct CustomWidget
```

#### Fields

##### `Widget`

```foundation
Widget sit.CustomWidget
```

#### Methods

##### `Adopt`

```foundation
fn Adopt(self, child sit.Widget) void
```

##### `AdoptBefore`

```foundation
fn AdoptBefore(self, child sit.Widget, next sit.Widget) void
```

##### `AskHeightForWidth`

```foundation
fn AskHeightForWidth(self) void
```

##### `FollowChildRequestMode`

```foundation
fn FollowChildRequestMode(self) void
```

##### `OnAllocate`

```foundation
fn OnAllocate(self, $place fn(i32, i32, i32) void) void
```

##### `OnContains`

```foundation
fn OnContains(self, $contains fn(f64, f64) bool) void
```

##### `OnDraw`

```foundation
fn OnDraw(self, $draw fn(Snapshot, i32, i32) void) void
```

##### `OnMeasure`

```foundation
fn OnMeasure(self, $measure fn(i32, i32) Measure) void
```

##### `Redraw`

```foundation
fn Redraw(self) void
```

##### `Relayout`

```foundation
fn Relayout(self) void
```

##### `Release`

```foundation
fn Release(self, child sit.Widget) void
```

### `DBusActionGroup`

GDBusActionGroup: a remote org.gtk.Actions group followed over the session bus.

```foundation
struct DBusActionGroup
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) DBusActionGroup
```

##### `Equal`

Reference identity, as GDBusActionGroup compares two proxies of the same group.

```foundation
fn Equal(self, other DBusActionGroup) bool
```

##### `Group`

The underlying action group, for menus that register it.

```foundation
fn Group(self) sit.ActionGroup
```

##### `ListActions`

GActionGroup::list_actions.

```foundation
fn ListActions(self) own collections.List<String>
```

##### `OnActionStateChanged`

GActionGroup::action-state-changed.

```foundation
fn OnActionStateChanged(self, $handler fn(String, gvariant.Variant) void) sit.Subscription
```

### `DaemonOptions`

How a program without windows presents itself on the session bus.

```foundation
struct DaemonOptions
```

#### Fields

##### `Identifier`

Holds the bus name, which gives the object path too.

```foundation
Identifier String
```

##### `IdleMs`

Holds how long the program stays with nothing held, in milliseconds.

```foundation
IdleMs u32
```

##### `Replaceable`

Lets another copy started with --gapplication-replace take the name over.

```foundation
Replaceable bool
```

### `DataGridView`

Holds a scrolling grid of items from a list model.

```foundation
struct DataGridView
```

#### Fields

##### `Root`

Holds the outer box.

```foundation
Root sit.Box
```

#### Methods

##### `Grid`

```foundation
fn Grid(self) sit.GridView
```

##### `MaxColumns`

Returns the most columns.

```foundation
fn MaxColumns(self) u32
```

##### `MinColumns`

Returns the fewest columns.

```foundation
fn MinColumns(self) u32
```

##### `OnBackgroundRightClicked`

Calls a handler with the point of a secondary click on the
background.

```foundation
fn OnBackgroundRightClicked(self, $handler fn(f64, f64) void) void
```

##### `OnItemActivated`

Calls a handler with the position of an activated item.

```foundation
fn OnItemActivated(self, $handler fn(u32) void) void
```

##### `Scroll`

```foundation
fn Scroll(self) sit.ScrolledWindow
```

##### `SetFactory`

Builds the item widgets with a factory.

```foundation
fn SetFactory(self, factory sit.IsListItemFactory) void
```

##### `SetMaxColumns`

Changes the most columns.

```foundation
fn SetMaxColumns(self, columns u32) void
```

##### `SetMinColumns`

Changes the fewest columns.

```foundation
fn SetMinColumns(self, columns u32) void
```

##### `SetSelectionModel`

Shows the items of a selection model.

```foundation
fn SetSelectionModel(self, model sit.IsSelectionModel) void
```

### `DataListView`

Holds a scrolling table of rows from a list model, one column per
field.

```foundation
struct DataListView
```

#### Fields

##### `Root`

Holds the outer box.

```foundation
Root sit.Box
```

#### Methods

##### `AddColumn`

Adds a column with a title whose cells come from a factory.

```foundation
fn AddColumn(self, title String, factory sit.IsListItemFactory) sit.ColumnViewColumn
```

##### `Columns`

```foundation
fn Columns(self) sit.ColumnView
```

##### `EmitGroupToggle`

Requests that the owner toggle the group identified by its model key.

```foundation
fn EmitGroupToggle(self, group u64) void
```

##### `OnBackgroundRightClicked`

Calls a handler with the point of a secondary click on the
background.

```foundation
fn OnBackgroundRightClicked(self, $handler fn(f64, f64) void) void
```

##### `OnGroupToggleRequested`

```foundation
fn OnGroupToggleRequested(self, $handler fn(u64) void) void
```

##### `OnRowActivated`

Calls a handler with the position of an activated row.

```foundation
fn OnRowActivated(self, $handler fn(u32) void) void
```

##### `Scroll`

```foundation
fn Scroll(self) sit.ScrolledWindow
```

##### `SetSelectionModel`

Shows the rows of a selection model.

```foundation
fn SetSelectionModel(self, model sit.IsSelectionModel) void
```

### `DbusmenuClient`

Dbusmenu.Client: follows the com.canonical.dbusmenu menu exported by one application.

```foundation
struct DbusmenuClient
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) DbusmenuClient
```

##### `GetRoot`

Dbusmenu.Client.get_root: the root menu item of the last layout Load brought.

```foundation
fn GetRoot(self) Option<DbusmenuMenuitem>
```

##### `Load`

Fetches the whole layout, then tells done whether the application answered.

```foundation
fn Load(self, $done fn(bool) void) void
```

##### `OnChanged`

Dbusmenu.Client::layout-updated and the property changes of its items, until the subscriptions are released.

```foundation
fn OnChanged(self, $handler fn() void) [2]u32
```

### `DbusmenuMenuitem`

Dbusmenu.Menuitem: one entry of the remote menu tree.

```foundation
struct DbusmenuMenuitem
```

#### Methods

##### `ChildDisplay`

Dbusmenu.Menuitem.property_get(child-display).

```foundation
fn ChildDisplay(self) String
```

##### `Clone`

```foundation
fn Clone(self) DbusmenuMenuitem
```

##### `Enabled`

Dbusmenu.Menuitem.property_get_bool(enabled).

```foundation
fn Enabled(self) bool
```

##### `GetId`

Dbusmenu.Menuitem.get_id.

```foundation
fn GetId(self) i32
```

##### `HandleEvent`

Dbusmenu.Menuitem.handle_event: sends the Event method for this item.

```foundation
fn HandleEvent(self, event String, value Variant, timestamp u32) void
```

##### `Label`

Dbusmenu.Menuitem.property_get(label).

```foundation
fn Label(self) String
```

##### `SendAboutToShow`

Dbusmenu.Menuitem.send_about_to_show.

```foundation
fn SendAboutToShow(self) void
```

##### `Shortcut`

Dbusmenu.Menuitem.property_get_variant(shortcut).

```foundation
fn Shortcut(self) Option<Variant>
```

##### `Visible`

Dbusmenu.Menuitem.property_get_bool(visible).

```foundation
fn Visible(self) bool
```

### `DeclarativeShareTarget`

```foundation
struct DeclarativeShareTarget
```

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
IconName String
```

##### `Description`

```foundation
Description Option<String>
```

##### `Priority`

```foundation
Priority i32
```

##### `MimeTypes`

```foundation
MimeTypes texts.List
```

##### `Files`

```foundation
Files bool
```

##### `Uris`

```foundation
Uris bool
```

##### `Text`

```foundation
Text bool
```

##### `Multiple`

```foundation
Multiple bool
```

##### `AppId`

```foundation
AppId Option<String>
```

##### `FilesAction`

```foundation
FilesAction Option<String>
```

##### `TextAction`

```foundation
TextAction Option<String>
```

##### `CommandLine`

```foundation
CommandLine Option<String>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) DeclarativeShareTarget
```

##### `Installed`

```foundation
fn Installed(self) bool
```

### `DesktopApp`

An installed application: its desktop id, name, description and icon.

```foundation
struct DesktopApp
```

Implements: `col.Cloner<DesktopApp>`.

#### Fields

##### `Id`

The desktop id, such as org.example.app.desktop.

```foundation
Id String
```

##### `Name`

The name of the application.

```foundation
Name String
```

##### `Description`

The description, or empty.

```foundation
Description String
```

##### `Icon`

The icon, or nothing.

```foundation
Icon Option<gio.Icon>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) DesktopApp
```

### `DesktopPermission`

Holds a PolicyKit permission for the calling desktop process.

```foundation
struct DesktopPermission
```

#### Methods

##### `Allowed`

```foundation
fn Allowed(self) bool
```

##### `Clone`

```foundation
fn Clone(self) DesktopPermission
```

##### `OnAllowedChanged`

```foundation
fn OnAllowedChanged(self, $handler fn() void) PermissionSubscription
```

##### `Request`

```foundation
fn Request(self, acquire bool, $done fn(bool, String) void) void
```

### `DetailPane`

Shows a side panel beside the content or over it in a narrow view.

```foundation
struct DetailPane
```

#### Fields

##### `Widget`

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `AttachBackBubble`

```foundation
fn AttachBackBubble(self, window AppWindow) void
```

##### `MainMinWidth`

```foundation
fn MainMinWidth(self) i32
```

##### `OnOverlayModeChanged`

```foundation
fn OnOverlayModeChanged(self, $handler fn() void) void
```

##### `OnPanelClosed`

```foundation
fn OnPanelClosed(self, $handler fn() void) void
```

##### `OnPanelRevealedChanged`

```foundation
fn OnPanelRevealedChanged(self, $handler fn() void) void
```

##### `OverlayMode`

```foundation
fn OverlayMode(self) bool
```

##### `PanelRevealed`

```foundation
fn PanelRevealed(self) bool
```

##### `PanelWidth`

```foundation
fn PanelWidth(self) i32
```

##### `RevealPanel`

```foundation
fn RevealPanel(self) bool
```

##### `SetMainMinWidth`

```foundation
fn SetMainMinWidth(self, width i32) void
```

##### `SetPanel`

```foundation
fn SetPanel(self, panel Option<sit.WidgetRef>) void
```

##### `SetPanelWidth`

```foundation
fn SetPanelWidth(self, width i32) void
```

##### `SetRevealPanel`

```foundation
fn SetRevealPanel(self, reveal bool) void
```

### `DeviceUseWatch`

Watches the use of device files whose names start with a prefix.

```foundation
struct DeviceUseWatch
```

#### Methods

##### `Complete`

```foundation
fn Complete(self) bool
```

##### `Stop`

```foundation
fn Stop(self) void
```

### `DiffView`

Shows a unified diff read-only: added lines on green, removed lines on
red, hunk headers in blue and file headers dimmed.

```foundation
struct DiffView
```

#### Fields

##### `Root`

Holds the view with its scrolled window, ready to place.

```foundation
Root sit.Box
```

##### `Source`

Holds the source view showing the diff.

```foundation
Source SourceView
```

#### Methods

##### `Clear`

Empties the view.

```foundation
fn Clear(self) void
```

##### `ShowDiff`

Shows a diff and colours its lines.

```foundation
fn ShowDiff(self, diff String) void
```

##### `ShowMessage`

Shows a message instead of a diff.

```foundation
fn ShowMessage(self, message String) void
```

### `DockMenu`

Publishes a menu of entries the dock shows for the application.

Choosing an entry posts code with a text item holding the entry id;
read it with ItemText.

```foundation
struct DockMenu
```

#### Methods

##### `AddItem`

Adds an entry; an empty icon shows none.

```foundation
fn AddItem(&self, id String, label String, icon String) void
```

##### `AddReplyItem`

Adds an entry whose pick is answered by the function given to ServeDockReplies, so its text can be a secret.

```foundation
fn AddReplyItem(&self, id String, label String, icon String) void
```

##### `AddSeparator`

Adds a line between entries.

```foundation
fn AddSeparator(&self) void
```

##### `Clear`

Forgets every entry; Publish sends the new ones.

```foundation
fn Clear(&self) void
```

##### `Publish`

Sends the entries to the dock, now and whenever it starts again.

```foundation
fn Publish(self) void
```

##### `Unpublish`

Takes the menu away from the dock.

```foundation
fn Unpublish(self) void
```

### `DockPick`

A pick of a dock menu entry that waits for its answer.

```foundation
struct DockPick
```

#### Fields

##### `Id`

```foundation
Id String
```

#### Methods

##### `Clone`

Returns another handle that answers the same pick.

```foundation
fn Clone(self) DockPick
```

##### `Copy`

Has the shell copy a text, tagged as sensitive or cleared after some seconds when asked.

```foundation
fn Copy(self, copied String, sensitive bool, clearAfter u32) void
```

##### `Done`

Ends the pick without asking anything of the shell.

```foundation
fn Done(self) void
```

### `DragLift`

Dims the source item and animates its drag card.

```foundation
struct DragLift
```

#### Fields

##### `Source`

```foundation
Source sit.DragSource
```

#### Methods

##### `OnLifted`

```foundation
fn OnLifted(self, $handler fn(MotionBin) void) void
```

##### `SetUseIcon`

```foundation
fn SetUseIcon(self, enabled bool) void
```

##### `UseIcon`

```foundation
fn UseIcon(self) bool
```

### `DrawnNumbers`

```foundation
struct DrawnNumbers
```

Implements: `Animatable`.

#### Methods

##### `ClockWidget`

```foundation
fn ClockWidget(self) Option<sit.WidgetRef>
```

##### `MotionKey`

```foundation
fn MotionKey(self) String
```

##### `ReadNumber`

```foundation
fn ReadNumber(self, property String) f64
```

##### `WriteNumber`

```foundation
fn WriteNumber(self, property String, value f64) void
```

### `DriveHealth`

The health record of one drive.

```foundation
struct DriveHealth
```

Implements: `col.Cloner<DriveHealth>`.

#### Fields

##### `Key`

Holds the stable key of the drive.

```foundation
Key String
```

##### `Device`

Holds the device node when connected, or empty.

```foundation
Device String
```

##### `Name`

Holds the model name.

```foundation
Name String
```

##### `Serial`

Holds the serial number.

```foundation
Serial String
```

##### `Size`

Holds the size in bytes.

```foundation
Size u64
```

##### `Condition`

Holds how the drive is doing.

```foundation
Condition DriveCondition
```

##### `Reasons`

Holds the reasons behind the condition.

```foundation
Reasons texts.List
```

##### `LastSeen`

Holds when the drive was last seen, in Unix seconds.

```foundation
LastSeen i64
```

##### `RealSize`

Holds the real capacity when it is smaller than the reported one.

```foundation
RealSize u64
```

#### Methods

##### `Clone`

Copies the health value into an independent value.

```foundation
fn Clone(self) DriveHealth
```

### `DriveHealthMonitor`

Follows the health service and reports every change.

```foundation
struct DriveHealthMonitor
```

#### Fields

##### `Subscription`

Holds the subscription on the system bus.

```foundation
Subscription u32
```

### `EdgeSheet`

Holds a panel that slides in from an edge of a host over a dimming
scrim, following an edge swipe. Its state lives on its widget.

```foundation
struct EdgeSheet
```

#### Fields

##### `Widget`

Holds the sheet widget, laid over the host.

```foundation
Widget sit.WidgetRef
```

##### `Swipe`

Holds the swipe that moves the sheet.

```foundation
Swipe EdgeSwipe
```

#### Methods

##### `CanOpen`

Tells whether a swipe may open the closed sheet.

```foundation
fn CanOpen(self) bool
```

##### `Child`

Returns the content of the sheet, if any.

```foundation
fn Child(self) Option<sit.WidgetRef>
```

##### `Edge`

Returns the edge the sheet slides from.

```foundation
fn Edge(self) sit.PackType
```

##### `EdgeZone`

Returns the width in pixels of the edge strip where a swipe starts.

```foundation
fn EdgeZone(self) i32
```

##### `FromStart`

Tells whether the sheet slides from the start edge.

```foundation
fn FromStart(self) bool
```

##### `Gap`

Returns the space in pixels the open sheet leaves uncovered.

```foundation
fn Gap(self) i32
```

##### `Revealed`

Tells whether the sheet is open or opening.

```foundation
fn Revealed(self) bool
```

##### `SetCanOpen`

Allows or refuses opening the closed sheet with a swipe.

```foundation
fn SetCanOpen(self, canOpen bool) void
```

##### `SetChild`

Replaces the content of the sheet.

```foundation
fn SetChild(self, child Option<sit.WidgetRef>) void
```

##### `SetEdgeZone`

Sets the width in pixels of the edge strip where a swipe starts.

```foundation
fn SetEdgeZone(self, zone i32) void
```

##### `SetGap`

Sets the space in pixels the open sheet leaves uncovered.

```foundation
fn SetGap(self, gap i32) void
```

##### `SetRevealed`

Opens or closes the sheet with a spring.

```foundation
fn SetRevealed(self, revealed bool) void
```

### `EdgeSwipe`

```foundation
struct EdgeSwipe
```

#### Methods

##### `Detach`

```foundation
fn Detach(self) void
```

##### `Direction`

```foundation
fn Direction(self) i32
```

##### `Distance`

```foundation
fn Distance(self) i32
```

##### `Enabled`

```foundation
fn Enabled(self) bool
```

##### `IsOpen`

```foundation
fn IsOpen(self) bool
```

##### `OnBeginTrack`

```foundation
fn OnBeginTrack(self, $handler fn() void) void
```

##### `OnProgress`

```foundation
fn OnProgress(self, $handler fn() void) void
```

##### `OnSettled`

```foundation
fn OnSettled(self, $handler fn(bool) void) void
```

##### `Progress`

```foundation
fn Progress(self) f64
```

##### `SetAccept`

```foundation
fn SetAccept(self, $accept fn(f64, f64) bool) void
```

##### `SetDirection`

```foundation
fn SetDirection(self, direction i32) void
```

##### `SetDistance`

```foundation
fn SetDistance(self, distance i32) void
```

##### `SetEnabled`

```foundation
fn SetEnabled(self, enabled bool) void
```

##### `SetOpen`

```foundation
fn SetOpen(self, value bool, animate bool) void
```

##### `Settling`

```foundation
fn Settling(self) bool
```

##### `Target`

```foundation
fn Target(self) f64
```

##### `Tracking`

```foundation
fn Tracking(self) bool
```

### `EmailRow`

Holds an EntryRow that validates its input as an email address.

```foundation
struct EmailRow
```

#### Fields

##### `Row`

Holds the underlying EntryRow.

```foundation
Row EntryRow
```

#### Methods

##### `SetText`

Sets the email text and updates validation state.

```foundation
fn SetText(self, value String) void
```

##### `Text`

Returns the current email text.

```foundation
fn Text(self) String
```

##### `Valid`

Returns whether the current text is a valid email address.

```foundation
fn Valid(self) bool
```

### `Emitter`

Posts application messages from widget callbacks.

```foundation
struct Emitter
```

#### Methods

##### `Emit`

```foundation
fn Emit(self, code u64) void
```

##### `EmitWidget`

```foundation
fn EmitWidget(self, code u64, widget sit.Widget) void
```

##### `EmitWith`

```foundation
fn EmitWith(self, code u64, $item EventItem) void
```

##### `Handler`

```foundation
fn Handler(self, code u64) fn() void
```

### `EntryRow`

Holds a row that edits one line of text: an action row whose title
sits above the field. Clicking the row focuses the field.

```foundation
struct EntryRow
```

#### Fields

##### `Row`

Holds the list row.

```foundation
Row sit.ListBoxRow
```

##### `Entry`

Holds the text field.

```foundation
Entry sit.Entry
```

#### Methods

##### `Action`

Returns the row as an action row, to set its icon or subtitle.

```foundation
fn Action(self) ActionRow
```

##### `AddSuffix`

Adds a widget at the end of the row.

```foundation
fn AddSuffix(self, widget sit.Widget) void
```

##### `AsWidget`

```foundation
fn AsWidget(self) sit.WidgetRef
```

##### `GrabFocus`

Moves the keyboard focus into the field.

```foundation
fn GrabFocus(self) bool
```

##### `OnChanged`

Calls a handler whenever the text changes.

```foundation
fn OnChanged(self, $handler fn() void) void
```

##### `OnEntryActivated`

Calls a handler when Enter is pressed in the field.

```foundation
fn OnEntryActivated(self, $handler fn() void) void
```

##### `SetIconName`

Shows an icon before the title.

```foundation
fn SetIconName(self, iconName String) void
```

##### `SetStatusIcon`

Shows a small status icon at the end of the row, or hides it when
the name is empty.

```foundation
fn SetStatusIcon(self, iconName String) void
```

##### `SetText`

Replaces the text in the field.

```foundation
fn SetText(self, value String) void
```

##### `Text`

Returns the text in the field.

```foundation
fn Text(self) String
```

### `Event`

Carries an application message and its optional payload.

```foundation
struct Event
```

#### Fields

##### `Code`

```foundation
Code u64
```

##### `Item`

```foundation
Item Option<EventItem>
```

#### Methods

##### `FilePath`

```foundation
fn FilePath(self) Option<String>
```

##### `HasItem`

```foundation
fn HasItem(self) bool
```

##### `Texture`

```foundation
fn Texture(self) Option<sit.Texture>
```

##### `Widget`

```foundation
fn Widget(self) Option<sit.WidgetRef>
```

### `EventQueue`

Holds widget events for a controller with its own dispatch loop.

```foundation
struct EventQueue
```

#### Methods

##### `Emitter`

```foundation
fn Emitter(self) Emitter
```

##### `Next`

```foundation
fn Next(self) Option<Event>
```

##### `Stopped`

```foundation
fn Stopped(self) bool
```

### `ExpanderRow`

Holds a row that reveals more rows below it when clicked.

```foundation
struct ExpanderRow
```

#### Fields

##### `Action`

Holds the header row.

```foundation
Action ActionRow
```

#### Methods

##### `AddRow`

Adds a row inside.

```foundation
fn AddRow(self, row sit.Widget) void
```

##### `AsWidget`

```foundation
fn AsWidget(self) sit.WidgetRef
```

##### `ClearRows`

Removes every row inside.

```foundation
fn ClearRows(self) void
```

##### `Expanded`

Tells whether the inner rows are shown.

```foundation
fn Expanded(self) bool
```

##### `OnExpandedChanged`

Calls a handler whenever the row opens or closes.

```foundation
fn OnExpandedChanged(self, $handler fn() void) void
```

##### `Row`

Returns the list row to add to a group.

```foundation
fn Row(self) sit.ListBoxRow
```

##### `SetExpanded`

Shows or hides the inner rows.

```foundation
fn SetExpanded(self, expanded bool) void
```

### `Export`

Keeps a D-Bus object exported until dropped.

```foundation
struct Export
```

### `FileAction`

An entry of the context menu of files, shown for files of the given MIME types.

```foundation
struct FileAction
```

Implements: `col.Cloner<FileAction>`.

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
IconName String
```

##### `MimeTypes`

```foundation
MimeTypes texts.List
```

##### `Multiple`

```foundation
Multiple bool
```

##### `AppId`

```foundation
AppId String
```

##### `AppAction`

```foundation
AppAction String
```

##### `CommandLine`

```foundation
CommandLine String
```

#### Methods

##### `Activate`

Runs the entry on files given by address: a command line, an action of an application, or the application itself.

```foundation
fn Activate(self, uris texts.List) void
```

##### `Clone`

```foundation
fn Clone(self) FileAction
```

##### `Matches`

Tells whether the entry applies to one file; an unknown content type is "".

```foundation
fn Matches(self, contentType String) bool
```

##### `MatchesAll`

Tells whether the entry applies to a whole selection, given the content type of each file.

```foundation
fn MatchesAll(self, contentTypes texts.List) bool
```

### `FileFilters`

The filters a file dialog offers, collected one by one. Copies reach the same list.

```foundation
struct FileFilters
```

#### Methods

##### `Add`

Adds a filter after the others.

```foundation
fn Add(self, filter sit.FileFilter) void
```

##### `Apply`

Makes a dialog offer these filters in place of the ones it had.

```foundation
fn Apply(self, dialog sit.FileDialog) void
```

##### `Clone`

```foundation
fn Clone(self) FileFilters
```

##### `Len`

Returns how many filters there are.

```foundation
fn Len(self) i32
```

### `FileIconProvider`

Makes the icons of some files from their content.

```foundation
struct FileIconProvider
```

#### Fields

##### `Id`

```foundation
Id u64
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) FileIconProvider
```

##### `LoadIcon`

Makes the icon of a file and gives it to done, or .None when it has none.

```foundation
fn LoadIcon(self, path String, size i32, $done fn(Option<sit.Texture>) void) void
```

##### `Matches`

Tells whether this provider makes the icon of a file; path is "" for a file that is not on this computer.

```foundation
fn Matches(self, path String, contentType String) bool
```

### `FileStamp`

```foundation
struct FileStamp
```

#### Fields

##### `Size`

```foundation
Size i64
```

##### `Seconds`

```foundation
Seconds i64
```

##### `Micros`

```foundation
Micros i32
```

### `FileWatch`

A running watch on a folder or file; it stops when Stop is called.

```foundation
struct FileWatch
```

#### Methods

##### `Stop`

Stops reporting events.

```foundation
fn Stop(self) void
```

### `FilesPlugin`

A plugin of Files, made by its module.

```foundation
struct FilesPlugin
```

#### Methods

##### `Activate`

```foundation
fn Activate(self, context FilesPluginContext) void
```

##### `Clone`

```foundation
fn Clone(self) FilesPlugin
```

##### `Deactivate`

```foundation
fn Deactivate(self) void
```

### `FilesPluginContext`

What Files does when a plugin adds or takes back something.

```foundation
struct FilesPluginContext
```

#### Methods

##### `AddFileAction`

Adds an entry to the context menu of Files.

```foundation
fn AddFileAction(self, entry FileAction) void
```

##### `AddFileIconProvider`

```foundation
fn AddFileIconProvider(self, provider FileIconProvider) void
```

##### `Clone`

```foundation
fn Clone(self) FilesPluginContext
```

##### `RemoveFileAction`

Removes an entry added with AddFileAction.

```foundation
fn RemoveFileAction(self, entry FileAction) void
```

##### `RemoveFileIconProvider`

```foundation
fn RemoveFileIconProvider(self, provider FileIconProvider) void
```

### `FindReplaceBar`

Holds a find bar that slides down over a document, with an optional
replace row.

```foundation
struct FindReplaceBar
```

#### Fields

##### `Box`

Holds the bar.

```foundation
Box sit.Box
```

#### Methods

##### `FindText`

Returns the text searched for.

```foundation
fn FindText(self) String
```

##### `OnClosed`

Calls a handler when the bar closes.

```foundation
fn OnClosed(self, $handler fn() void) void
```

##### `OnFindNext`

Calls a handler with the query to find the next match.

```foundation
fn OnFindNext(self, $handler fn(String) void) void
```

##### `OnFindPrevious`

Calls a handler with the query to find the previous match.

```foundation
fn OnFindPrevious(self, $handler fn(String) void) void
```

##### `OnReplaceAll`

Calls a handler with the query and replacement for every match.

```foundation
fn OnReplaceAll(self, $handler fn(String, String) void) void
```

##### `OnReplaceOne`

Calls a handler with the query and replacement for one match.

```foundation
fn OnReplaceOne(self, $handler fn(String, String) void) void
```

##### `OpenFind`

Opens the bar on the find field.

```foundation
fn OpenFind(self) void
```

##### `OpenReplace`

Opens the bar with the replace row, on the replace field.

```foundation
fn OpenReplace(self) void
```

##### `ReplaceText`

Returns the replacement text.

```foundation
fn ReplaceText(self) String
```

##### `RevealChild`

Tells whether the bar is shown.

```foundation
fn RevealChild(self) bool
```

##### `SetFindText`

Replaces the text searched for.

```foundation
fn SetFindText(self, value String) void
```

##### `SetMatchInfo`

Shows which match is current out of how many, or that none matched.

```foundation
fn SetMatchInfo(self, current i32, total i32) void
```

##### `SetRevealChild`

Shows or hides the bar.

```foundation
fn SetRevealChild(self, reveal bool) void
```

### `FixedWidth`

A fixed-width container that clips its child and measures its full height.

```foundation
struct FixedWidth
```

#### Fields

##### `Root`

```foundation
Root sit.CustomWidget
```

#### Methods

##### `SetWidth`

```foundation
fn SetWidth(self, width i32) void
```

##### `Width`

```foundation
fn Width(self) i32
```

### `FloatingFormatBar`

Holds a bar of text formats that floats over a selection without taking
the focus from the text.

```foundation
struct FloatingFormatBar
```

#### Fields

##### `Popover`

Holds the popover.

```foundation
Popover sit.Popover
```

##### `TextColor`

Holds the text colour picker.

```foundation
TextColor ColorPickerButton
```

##### `Highlight`

Holds the highlight colour picker.

```foundation
Highlight ColorPickerButton
```

#### Methods

##### `OnAlignmentChanged`

Calls a handler with the alignment picked.

```foundation
fn OnAlignmentChanged(self, $handler fn(sit.Justification) void) void
```

##### `OnColorChanged`

Calls a handler with text or highlight and the colour chosen.

```foundation
fn OnColorChanged(self, $handler fn(String, Color) void) void
```

##### `OnFormatToggled`

Calls a handler with a format name (bold, italic, underline or
strikethrough) and whether it is on, each time one is toggled.

```foundation
fn OnFormatToggled(self, $handler fn(String, bool) void) void
```

##### `OnLinkRequested`

Calls a handler when a link is asked for.

```foundation
fn OnLinkRequested(self, $handler fn() void) void
```

##### `SetAlignment`

Shows one alignment as picked.

```foundation
fn SetAlignment(self, justification sit.Justification) void
```

##### `SetFormatState`

Shows a format as on or off without reporting it.

```foundation
fn SetFormatState(self, format String, active bool) void
```

##### `ShowAtRect`

Shows the bar above a rectangle of its parent unless it is open.

```foundation
fn ShowAtRect(self, rect sit.Rectangle) void
```

### `FloatingPanel`

Holds a panel floating over an overlay, moved by its top strip and
resized by its corner grip.

```foundation
struct FloatingPanel
```

#### Fields

##### `Root`

Holds the panel.

```foundation
Root sit.Box
```

#### Methods

##### `Dismiss`

Takes the panel off the overlay.

```foundation
fn Dismiss(self) void
```

##### `IsShown`

Tells whether the panel is shown.

```foundation
fn IsShown(self) bool
```

##### `Place`

Shows the panel at a spot of the overlay and focuses its content.

```foundation
fn Place(self, x i32, y i32) void
```

##### `SetContent`

Sets the content of the panel.

```foundation
fn SetContent(self, widget sit.Widget) void
```

##### `SetSize`

Sets the size of the panel.

```foundation
fn SetSize(self, width i32, height i32) void
```

##### `SetTitle`

Sets the title shown at the top left; empty hides it.

```foundation
fn SetTitle(self, value String) void
```

### `FnModule`

FnModule: an open native module handle.

```foundation
struct FnModule
```

#### Fields

##### `Handle`

```foundation
Handle u64
```

### `FocusOrigin`

Remembers where focus was inside a window: the widget, its focus key
and its child index path from the window root.

```foundation
struct FocusOrigin
```

#### Fields

##### `Key`

Holds the focus key of the widget, if it has one.

```foundation
Key Option<String>
```

##### `Path`

Holds the child index of each step from the root to the widget.

```foundation
Path vectors.Vec<i32>
```

#### Methods

##### `BestKeyed`

Finds the widget under root with the same focus key whose path
shares the most steps; sibling tells whether it sits beside the
remembered widget or replaces it.

```foundation
fn BestKeyed(self, root sit.Widget, &sibling bool) Option<sit.WidgetRef>
```

##### `Clone`

```foundation
fn Clone(self) FocusOrigin
```

##### `Follow`

Walks the remembered path from root and returns the deepest widget
still there, or nothing when even the first step is gone.

```foundation
fn Follow(self, root sit.Widget) Option<sit.WidgetRef>
```

##### `SharedDepth`

Returns how many leading steps a candidate's path shares with this one.

```foundation
fn SharedDepth(self, candidate sit.Widget, root sit.Widget) i32
```

##### `Widget`

Returns the widget while it is alive.

```foundation
fn Widget(self) Option<sit.WidgetRef>
```

### `FocusRing`

Draws a ring around the focused widget of a window while focus is
shown, gliding from one widget to the next.

```foundation
struct FocusRing
```

#### Fields

##### `Widget`

Holds the ring layer, laid over the window content.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `Refresh`

Follows the focus of the window again.

```foundation
fn Refresh(self) void
```

##### `Shown`

Tells whether the ring shows.

```foundation
fn Shown(self) bool
```

##### `Target`

Returns the widget the ring is around, if any.

```foundation
fn Target(self) Option<sit.WidgetRef>
```

### `FocusStatus`

The Focus state of the desktop; nothing blocks, and until the shell answers no mode is active.

```foundation
struct FocusStatus
```

#### Methods

##### `Active`

Tells whether a Focus mode is on.

```foundation
fn Active(self) bool
```

##### `Available`

Tells whether the shell exports the state.

```foundation
fn Available(self) bool
```

##### `DisconnectChanged`

Removes a handler added with OnChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `IconName`

Returns the symbolic icon of the active mode.

```foundation
fn IconName(self) String
```

##### `ModeId`

Returns the id of the active mode, such as do-not-disturb, work, sleep or personal.

```foundation
fn ModeId(self) String
```

##### `ModeName`

Returns the translated name of the active mode.

```foundation
fn ModeName(self) String
```

##### `OnChanged`

Runs a handler after any property changed.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Reason`

Tells why the mode is on: manual, schedule, presenting, fullscreen, or empty.

```foundation
fn Reason(self) String
```

##### `Until`

Returns the Unix time a manually started mode ends, 0 without an end.

```foundation
fn Until(self) i64
```

### `Fold`

Tracks the hinge, lid and tablet switch of the current device.

```foundation
struct Fold
```

#### Methods

##### `Clamshell`

```foundation
fn Clamshell(self) bool
```

##### `Convertible`

```foundation
fn Convertible(self) bool
```

##### `Description`

```foundation
fn Description(self) Option<FoldDescription>
```

##### `DisconnectChanged`

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Foldable`

```foundation
fn Foldable(self) bool
```

##### `HingeAngle`

```foundation
fn HingeAngle(self) f64
```

##### `HingeCrosses`

Tells whether the hinge crosses a monitor while half open.

```foundation
fn HingeCrosses(self, monitor Option<sit.Monitor>) bool
```

##### `HingeCrossesOutput`

Tells whether the hinge crosses an output while half open.

```foundation
fn HingeCrossesOutput(self, connector String, width i32, height i32) bool
```

##### `HingeIsVertical`

Tells whether the hinge runs vertically across a monitor.

```foundation
fn HingeIsVertical(self, monitor sit.Monitor) bool
```

##### `HingeIsVerticalFor`

Tells whether the hinge is vertical on a screen of this size.

```foundation
fn HingeIsVerticalFor(self, width i32, height i32) bool
```

##### `HingeOffset`

Finds where a vertical hinge crosses a widget of a maximized or
fullscreen window, as an x offset inside the widget.

```foundation
fn HingeOffset(self, widget sit.Widget, &offset i32) bool
```

##### `IsCover`

Tells whether a monitor is the cover screen.

```foundation
fn IsCover(self, monitor Option<sit.Monitor>) bool
```

##### `IsCoverOutput`

Tells whether an output is the cover screen.

```foundation
fn IsCoverOutput(self, connector String, width i32, height i32) bool
```

##### `IsInner`

Tells whether a monitor is the inner screen.

```foundation
fn IsInner(self, monitor Option<sit.Monitor>) bool
```

##### `IsInnerOutput`

Tells whether an output is the inner screen.

```foundation
fn IsInnerOutput(self, connector String, width i32, height i32) bool
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn(FoldPosture) void) i32
```

##### `Posture`

```foundation
fn Posture(self) FoldPosture
```

##### `Tabletop`

Finds where a horizontal hinge crosses a widget of a maximized or
fullscreen window, as a y offset inside the widget.

```foundation
fn Tabletop(self, widget sit.Widget, &offset i32) bool
```

##### `Update`

Updates the device posture and emits its previous value when it changes.

```foundation
fn Update(self, lidClosed bool, hingeAngle f64, tabletMode bool) void
```

##### `WantsGlance`

Tells whether a monitor should show the glance face of a flip phone.

```foundation
fn WantsGlance(self, monitor Option<sit.Monitor>) bool
```

##### `WantsGlanceOutput`

Tells whether an output should show the glance face of a flip phone.

```foundation
fn WantsGlanceOutput(self, connector String, width i32, height i32) bool
```

##### `WantsTablet`

Tells whether a monitor should be laid out as a tablet.

```foundation
fn WantsTablet(self, monitor Option<sit.Monitor>) bool
```

##### `WantsTabletOutput`

Tells whether an output should be laid out as a tablet.

```foundation
fn WantsTabletOutput(self, connector String, width i32, height i32) bool
```

### `FoldDescription`

Describes a foldable, convertible or clamshell device.

```foundation
struct FoldDescription
```

#### Fields

##### `Id`

Holds the catalog id.

```foundation
Id String
```

##### `Inner`

Holds the main screen, shown when open.

```foundation
Inner FoldScreen
```

##### `HasCover`

Tells whether the device has an outer screen.

```foundation
HasCover bool
```

##### `Cover`

Holds the outer screen when HasCover is set.

```foundation
Cover FoldScreen
```

##### `HingeSplitsLongSide`

Tells whether the hinge runs across the long side of the inner screen.

```foundation
HingeSplitsLongSide bool
```

##### `Convertible`

Tells whether the device is a laptop that turns into a tablet.

```foundation
Convertible bool
```

##### `Clamshell`

Tells whether the device is a flip phone.

```foundation
Clamshell bool
```

#### Methods

##### `HingeIsVertical`

Tells whether the hinge is vertical for a screen of this size.

```foundation
fn HingeIsVertical(self, width i32, height i32) bool
```

##### `IsCover`

Tells whether an output is the cover screen.

```foundation
fn IsCover(self, connector String, width i32, height i32) bool
```

##### `IsInner`

Tells whether an output is the inner screen.

```foundation
fn IsInner(self, connector String, width i32, height i32) bool
```

### `FoldScreen`

Describes one screen of a foldable device, by connector or by size.

```foundation
struct FoldScreen
```

#### Fields

##### `Connector`

Holds the connector, empty to match by size only.

```foundation
Connector String
```

##### `LongSide`

Holds the longer side in pixels.

```foundation
LongSide i32
```

##### `ShortSide`

Holds the shorter side in pixels.

```foundation
ShortSide i32
```

#### Methods

##### `Matches`

Tells whether an output with this connector and size is this screen.

```foundation
fn Matches(self, name String, width i32, height i32) bool
```

### `FormFactor`

Tracks device and output form factors.

```foundation
struct FormFactor
```

#### Methods

##### `Choose`

```foundation
fn Choose(self, id String) bool
```

##### `ChooseForOutput`

```foundation
fn ChooseForOutput(self, connector String, id String) bool
```

##### `Configurable`

```foundation
fn Configurable(self) bool
```

##### `DisconnectChanged`

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `DisconnectOutputsChanged`

```foundation
fn DisconnectOutputsChanged(self, id i32) void
```

##### `ForMonitor`

```foundation
fn ForMonitor(self, monitor Option<sit.Monitor>) FormFactorKind
```

##### `Forced`

```foundation
fn Forced(self) bool
```

##### `Kind`

```foundation
fn Kind(self) FormFactorKind
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn(FormFactorKind) void) i32
```

##### `OnOutputsChanged`

```foundation
fn OnOutputsChanged(self, $handler fn() void) i32
```

##### `OutputPreference`

```foundation
fn OutputPreference(self, connector String) String
```

##### `OutputsConfigurable`

```foundation
fn OutputsConfigurable(self) bool
```

##### `Preference`

```foundation
fn Preference(self) String
```

### `GitFileChange`

Holds one changed file.

```foundation
struct GitFileChange
```

Implements: `col.Cloner<GitFileChange>`.

#### Fields

##### `Path`

```foundation
Path String
```

##### `OrigPath`

Holds the path before a rename, or nothing.

```foundation
OrigPath String
```

##### `State`

```foundation
State GitFileState
```

##### `Staged`

```foundation
Staged bool
```

##### `Conflicted`

```foundation
Conflicted bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) GitFileChange
```

### `GitRepo`

Runs git on one working tree. Every operation answers on the calling UI
loop; copies of the handle share their Changed handlers.

```foundation
struct GitRepo
```

Implements: `col.Cloner<GitRepo>`.

#### Fields

##### `Path`

```foundation
Path String
```

##### `DisplayName`

```foundation
DisplayName String
```

#### Methods

##### `Branches`

Lists the local and remote branches.

```foundation
fn Branches(self, $done fn(col.Vec<BranchInfo>) void) void
```

##### `Checkout`

```foundation
fn Checkout(self, branch String, $done fn(GitResult) void) void
```

##### `Clone`

```foundation
fn Clone(self) GitRepo
```

##### `Commit`

```foundation
fn Commit(self, message String, $done fn(GitResult) void) void
```

##### `CommitAll`

Stages every change and commits it.

```foundation
fn CommitAll(self, message String, $done fn(GitResult) void) void
```

##### `CommitFiles`

Lists the files a commit changed.

```foundation
fn CommitFiles(self, hash String, $done fn(texts.List) void) void
```

##### `CreateBranch`

```foundation
fn CreateBranch(self, name String, checkout bool, $done fn(GitResult) void) void
```

##### `CurrentBranch`

```foundation
fn CurrentBranch(self, $done fn(String) void) void
```

##### `DiffCommit`

Reads what a commit changed, in one file when a path is given.

```foundation
fn DiffCommit(self, hash String, file String, $done fn(String) void) void
```

##### `DiffUntracked`

Shows a file git does not track yet as added lines.

```foundation
fn DiffUntracked(self, file String, $done fn(String) void) void
```

##### `DiffWorking`

Reads the diff of a file in the working tree, or of what is staged.

```foundation
fn DiffWorking(self, file String, staged bool, $done fn(String) void) void
```

##### `Discard`

Throws away the unstaged changes of a file.

```foundation
fn Discard(self, file String, $done fn(GitResult) void) void
```

##### `EmitChanged`

Calls the Changed handlers.

```foundation
fn EmitChanged(self) void
```

##### `Fetch`

```foundation
fn Fetch(self, $done fn(GitResult) void) void
```

##### `ForgetChanged`

Removes a handler added with OnChanged.

```foundation
fn ForgetChanged(self, id i32) void
```

##### `HeadText`

Reads a file as the last commit has it.

```foundation
fn HeadText(self, relative String, $done fn(Option<String>) void) void
```

##### `IsTracked`

```foundation
fn IsTracked(self, relative String, $done fn(bool) void) void
```

##### `Log`

Lists the latest commits of every branch, or of one revision.

```foundation
fn Log(self, max i32, revision String, $done fn(col.Vec<CommitInfo>) void) void
```

##### `OnChanged`

Calls a handler after every operation that changes the repository.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Pull`

```foundation
fn Pull(self, $done fn(GitResult) void) void
```

##### `Push`

```foundation
fn Push(self, $done fn(GitResult) void) void
```

##### `Relative`

Returns a path relative to the working tree, or the path itself for a
file outside it.

```foundation
fn Relative(self, file String) String
```

##### `Run`

Runs git with the given arguments in the working tree.

```foundation
fn Run(self, argv [String], $done fn(GitResult) void) void
```

##### `Same`

Tells whether two handles are the same repository object.

```foundation
fn Same(self, other GitRepo) bool
```

##### `Stage`

```foundation
fn Stage(self, file String, $done fn(GitResult) void) void
```

##### `StageAll`

```foundation
fn StageAll(self, $done fn(GitResult) void) void
```

##### `StageConflictResolved`

Stages a file whose conflicts were resolved.

```foundation
fn StageConflictResolved(self, file String, $done fn(GitResult) void) void
```

##### `Status`

Reads the branch and the changed files.

```foundation
fn Status(self, $done fn(GitStatusReport) void) void
```

##### `Unstage`

```foundation
fn Unstage(self, file String, $done fn(GitResult) void) void
```

### `GitResult`

Holds what a run of git printed and how it ended.

```foundation
struct GitResult
```

#### Fields

##### `Ok`

```foundation
Ok bool
```

##### `StdoutText`

```foundation
StdoutText String
```

##### `StderrText`

```foundation
StderrText String
```

##### `ExitCode`

```foundation
ExitCode i32
```

### `GitStatusReport`

Holds the branch and the changed files of a working tree.

```foundation
struct GitStatusReport
```

#### Fields

##### `Staged`

```foundation
Staged col.Vec<GitFileChange>
```

##### `Unstaged`

```foundation
Unstaged col.Vec<GitFileChange>
```

##### `Untracked`

```foundation
Untracked col.Vec<GitFileChange>
```

##### `Conflicts`

```foundation
Conflicts col.Vec<GitFileChange>
```

##### `Branch`

```foundation
Branch String
```

##### `Ahead`

```foundation
Ahead i32
```

##### `Behind`

```foundation
Behind i32
```

#### Methods

##### `HasConflicts`

```foundation
fn HasConflicts(self) bool
```

##### `Total`

Counts the changed files of every kind.

```foundation
fn Total(self) i32
```

### `Glass`

Holds the parameters of native glass.

```foundation
struct Glass
```

#### Fields

##### `Blur`

Holds the blur radius.

```foundation
Blur f64
```

##### `Refraction`

Holds how far the rim bends what is behind it.

```foundation
Refraction f64
```

##### `Bezel`

Holds the width of the bending rim.

```foundation
Bezel f64
```

##### `Zoom`

Holds the magnification.

```foundation
Zoom f64
```

##### `Saturation`

Holds the colour saturation.

```foundation
Saturation f64
```

##### `Opacity`

Holds the opacity.

```foundation
Opacity f64
```

#### Methods

##### `Append`

```foundation
fn Append(self, snapshot Snapshot, x f64, y f64, width f64, height f64, radius f64) bool
```

##### `Apply`

Puts this glass behind a widget and tells whether native glass is
available; zero opacity removes it.

```foundation
fn Apply(self, widget sit.Widget) bool
```

##### `WithOpacity`

Returns the same glass with another opacity.

```foundation
fn WithOpacity(self, opacity f64) Glass
```

### `GlassBin`

Holds a widget drawn over native glass; without native glass it keeps
the plain style of its CSS.

```foundation
struct GlassBin
```

#### Fields

##### `Widget`

Holds the widget.

```foundation
Widget sit.CustomWidget
```

#### Methods

##### `ClearChild`

Removes the child.

```foundation
fn ClearChild(self) void
```

##### `Material`

Returns the material.

```foundation
fn Material(self) GlassMaterial
```

##### `SetChild`

Replaces the child.

```foundation
fn SetChild(self, child sit.Widget) void
```

##### `SetMaterial`

Changes the material.

```foundation
fn SetMaterial(self, material GlassMaterial) void
```

### `GlassIndicator`

Draws the pill that springs between the options of a switcher; it
lifts while it moves and stretches with its speed.

```foundation
struct GlassIndicator
```

#### Methods

##### `Draw`

Draws the pill; the host calls it from its draw handler.

```foundation
fn Draw(self, snapshot Snapshot) void
```

##### `MoveTo`

Moves the pill to an option of the host, springing when the host
shows and motion is allowed.

```foundation
fn MoveTo(self, option Option<sit.WidgetRef>) void
```

##### `SetTint`

Sets the colour of the pill.

```foundation
fn SetTint(self, color Color) void
```

##### `Tint`

Returns the colour of the pill.

```foundation
fn Tint(self) Color
```

### `GlassTuning`

Holds the glass tuning the user picks in Settings, each from 0 to 1.

```foundation
struct GlassTuning
```

#### Fields

##### `Vibrancy`

Holds how much colour glass gains.

```foundation
Vibrancy f64
```

##### `Refraction`

Holds how much glass bends what is behind it.

```foundation
Refraction f64
```

##### `Highlight`

Holds how bright the rim highlight is.

```foundation
Highlight f64
```

##### `Mode`

Holds the background effect: "disabled", "glass", "blur" or
"liquid".

```foundation
Mode String
```

### `GlassTuningWatch`

```foundation
struct GlassTuningWatch
```

### `GlobalMenu`

Follows whether the desktop shows application menus in its top panel:
the shell runs and its global menu is on. An application then offers
no menu button of its own.

```foundation
struct GlobalMenu
```

#### Methods

##### `InUse`

Tells whether the top panel shows the menus.

```foundation
fn InUse(self) bool
```

##### `Refresh`

Reads again whether the shell runs, after a change was posted.

```foundation
fn Refresh(&self) void
```

### `GlobalMenuBar`

Shows a row of top-level menu entries with hover switching between open menus.

```foundation
struct GlobalMenuBar
```

#### Fields

##### `Box`

```foundation
Box sit.Box
```

#### Methods

##### `RegisterActionGroup`

```foundation
fn RegisterActionGroup(self, prefix String, group sit.IsActionGroup) void
```

##### `RemoveActionGroup`

```foundation
fn RemoveActionGroup(self, prefix String) void
```

##### `UpdateModel`

Rebuilds the row from a menu model.

```foundation
fn UpdateModel(self, model Option<sit.MenuModel>) void
```

### `GridCell`

Holds a grid cell position.

```foundation
struct GridCell
```

#### Fields

##### `X`

Holds the horizontal position.

```foundation
X i32
```

##### `Y`

Holds the vertical position.

```foundation
Y i32
```

### `HandlerBatch`

The handlers a Handlers table held when it was taken for a call.

```foundation
struct HandlerBatch
```

#### Methods

##### `Call`

Calls every handler, in connection order.

```foundation
fn Call(self) void
```

### `HandlerBatchOf`

The handlers a HandlersOf table held when it was taken for a call.

```foundation
struct HandlerBatchOf<T>
```

#### Methods

##### `Call`

Calls every handler with a value, in connection order.

```foundation
fn Call(self, value T) void
```

### `Handlers`

Handlers without a value, with the rules of HandlersOf.

```foundation
struct Handlers
```

#### Methods

##### `Add`

Connects a handler and returns its id.

```foundation
fn Add(&self, $handler fn() void) i32
```

##### `Connected`

Counts the connected handlers.

```foundation
fn Connected(self) i32
```

##### `Remove`

Disconnects the handler with an id Add returned.

```foundation
fn Remove(&self, id i32) void
```

##### `Restore`

Releases the handlers Take returned.

```foundation
fn Restore(&self, $batch HandlerBatch) void
```

##### `Take`

Takes the handlers to run for one call; Restore releases them.

```foundation
fn Take(&self) HandlerBatch
```

### `HandlersOf`

Handlers that take a value, connected by id as ConnectX and DisconnectX
pairs return and take them. A call runs on the handlers taken for it, so
they may connect, disconnect, read the same state and emit again while
they run.

```foundation
struct HandlersOf<T>
```

#### Methods

##### `Add`

Connects a handler and returns its id.

```foundation
fn Add(&self, $handler fn(T) void) i32
```

##### `Connected`

Counts the connected handlers.

```foundation
fn Connected(self) i32
```

##### `Remove`

Disconnects the handler with an id Add returned.

```foundation
fn Remove(&self, id i32) void
```

##### `Restore`

Releases the handlers Take returned.

```foundation
fn Restore(&self, $batch HandlerBatchOf<T>) void
```

##### `Take`

Takes the handlers to run for one call; Restore releases them.

```foundation
fn Take(&self) HandlerBatchOf<T>
```

### `HingeParts`

Splits a height between a top child and a bottom one sized to its
natural height; on a half-open foldable the split follows the hinge.

```foundation
struct HingeParts
```

#### Fields

##### `TopHeight`

Holds the height of the top child.

```foundation
TopHeight i32
```

##### `BottomY`

Holds where the bottom child starts.

```foundation
BottomY i32
```

##### `BottomHeight`

Holds the height of the bottom child.

```foundation
BottomHeight i32
```

### `HingeSplit`

Holds a widget with a top and a bottom child that splits on the hinge
of a foldable standing half open, and stacks them otherwise.

```foundation
struct HingeSplit
```

#### Fields

##### `Widget`

Holds the widget.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `Bottom`

Returns the bottom child.

```foundation
fn Bottom(self) Option<sit.WidgetRef>
```

##### `OnTabletopChanged`

Calls a handler whenever Tabletop changes.

```foundation
fn OnTabletopChanged(self, $handler fn(bool) void) void
```

##### `OverlayBottom`

Tells whether the bottom child floats over the top one instead of
taking space from it.

```foundation
fn OverlayBottom(self) bool
```

##### `SetBottom`

Changes the bottom child.

```foundation
fn SetBottom(self, child Option<sit.WidgetRef>) void
```

##### `SetOverlayBottom`

Lets the bottom child float over the top one, or not.

```foundation
fn SetOverlayBottom(self, overlay bool) void
```

##### `SetTop`

Changes the top child.

```foundation
fn SetTop(self, child Option<sit.WidgetRef>) void
```

##### `Tabletop`

Tells whether the split currently follows the hinge.

```foundation
fn Tabletop(self) bool
```

##### `Top`

Returns the top child.

```foundation
fn Top(self) Option<sit.WidgetRef>
```

### `HostedEmitter`

Delivers queued widget events on the sit loop run by the hosting application.

```foundation
struct HostedEmitter
```

#### Methods

##### `Emitter`

```foundation
fn Emitter(self) Emitter
```

### `HotCornerHit`

Holds what a pointer position means for the hot corners.

```foundation
struct HotCornerHit
```

#### Fields

##### `Corner`

Holds the corner the pointer hints at, or -1.

```foundation
Corner i32
```

##### `Arm`

Tells whether the action of that corner should arm.

```foundation
Arm bool
```

### `HoverControls`

Lays a row of bubbles over a content widget: window controls placed
after the button layout preference, and the app bubbles. Under
server-side decorations or the classic titlebar the app bubbles go to
the tool row of the window instead.

```foundation
struct HoverControls
```

#### Fields

##### `Root`

Holds the widget to place.

```foundation
Root sit.Box
```

#### Methods

##### `Add`

Adds a bubble at the end of the row.

```foundation
fn Add(self, widget sit.Widget) void
```

##### `AddCloseMenuItem`

Adds an item to the menu the close bubble opens. With no items the
close bubble closes the window directly.

```foundation
fn AddCloseMenuItem(self, label String, icon String, $handler fn() void) void
```

##### `AddCloseMenuSeparator`

Adds a separator to the menu the close bubble opens.

```foundation
fn AddCloseMenuSeparator(self) void
```

##### `AddSeparator`

Adds a separator between groups of bubbles.

```foundation
fn AddSeparator(self) void
```

##### `AddSuggestedButton`

Adds the accent bubble of the main action.

```foundation
fn AddSuggestedButton(self, label String, $handler fn() void) sit.Button
```

##### `AddTextButton`

Adds a plain text bubble.

```foundation
fn AddTextButton(self, label String, $handler fn() void) sit.Button
```

##### `CollapseSearch`

Closes the expanded search and clears its text.

```foundation
fn CollapseSearch(self) void
```

##### `HasOwnSidebarToggle`

Tells whether the app added its own sidebar toggle.

```foundation
fn HasOwnSidebarToggle(self) bool
```

##### `IsSsdBypass`

```foundation
fn IsSsdBypass(self) bool
```

##### `MarkAppMenu`

Marks the bubble of the app menu, kept on welcome pages.

```foundation
fn MarkAppMenu(self, bubble sit.Widget) void
```

##### `MarkTrailing`

Places a bubble at the far end of the row.

```foundation
fn MarkTrailing(self, bubble sit.Widget) void
```

##### `SearchExpanded`

Tells whether a collapsed search is expanded across the row.

```foundation
fn SearchExpanded(self) bool
```

##### `SetBubblePriority`

Sets how long a bubble stays in a narrow row; lower moves first.

```foundation
fn SetBubblePriority(self, bubble sit.Widget, priority i32) void
```

##### `SetCompactControls`

Keeps only the close and maximize bubbles, for phone widths.

```foundation
fn SetCompactControls(self, compact bool) void
```

##### `SetContent`

Sets the content under the bubble row.

```foundation
fn SetContent(self, widget sit.Widget) void
```

##### `SetRowHidden`

Fades the whole row out, or back in.

```foundation
fn SetRowHidden(self, hidden bool) void
```

##### `SetSidebarToggle`

Places the sidebar toggle at the start of the row.

```foundation
fn SetSidebarToggle(self, toggle sit.Button) void
```

##### `SetTv`

Drops the window controls on a TV, where the remote closes apps.

```foundation
fn SetTv(self, tv bool) void
```

##### `SetWelcome`

Hides every bubble but the app menu while a welcome page shows.

```foundation
fn SetWelcome(self, welcome bool) void
```

### `Hsv`

Holds a colour as hue in degrees from 0 to 360, saturation and value
from 0 to 1.

```foundation
struct Hsv
```

#### Fields

##### `Hue`

Holds the hue in degrees.

```foundation
Hue f64
```

##### `Saturation`

Holds the saturation.

```foundation
Saturation f64
```

##### `Value`

Holds the value.

```foundation
Value f64
```

### `HttpAnswer`

The answer to an HttpCall, whatever its status.

```foundation
struct HttpAnswer
```

Implements: `col.Cloner<HttpAnswer>`.

#### Fields

##### `Status`

```foundation
Status i32
```

##### `Headers`

```foundation
Headers col.Vec<HttpHeader>
```

##### `Data`

```foundation
Data own bytes.Bytes
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) HttpAnswer
```

##### `Header`

Returns the first header with a name, whatever its case.

```foundation
fn Header(self, name String) Option<String>
```

##### `Ok`

Tells whether the status is 2xx.

```foundation
fn Ok(self) bool
```

##### `Text`

Returns the body as text, or an empty text when it is not UTF-8.

```foundation
fn Text(self) String
```

### `HttpCall`

A request sent from the interface thread with SendHttp.

```foundation
struct HttpCall
```

#### Fields

##### `Method`

```foundation
Method String
```

##### `Url`

```foundation
Url String
```

##### `Headers`

```foundation
Headers col.Vec<HttpHeader>
```

##### `Body`

```foundation
Body String
```

##### `TimeoutSeconds`

```foundation
TimeoutSeconds u32
```

##### `Limit`

Largest accepted answer in bytes.

```foundation
Limit u64
```

##### `FollowRedirects`

```foundation
FollowRedirects bool
```

##### `TrustAny`

Accepts any certificate of the server.

```foundation
TrustAny bool
```

##### `NtlmUser`

User of an NTLM server, empty without NTLM.

```foundation
NtlmUser String
```

##### `NtlmSecret`

```foundation
NtlmSecret String
```

#### Methods

##### `SetHeader`

Adds a header, replacing one with the same name.

```foundation
fn SetHeader(&self, name String, value String) void
```

### `HttpConnection`

An HTTP/1.1 connection that stays open across requests to one server, as connection-based
authentication such as NTLM needs. Every call blocks, so use it from a worker.

```foundation
struct HttpConnection
```

#### Methods

##### `Exchange`

Sends request on this connection and reads the whole answer, without following redirects.

```foundation
fn Exchange(&self, &request httpx.Request) Result<httpx.Response, String>
```

##### `ExchangeFile`

Sends request with a body read a piece at a time from an open file, and reads the whole answer.
sent hears the bytes that went out and may stop the transfer.

```foundation
fn ExchangeFile(&self, &request httpx.Request, descriptor i32, offset u64, length u64, sent fn(u64) Result<void, String>) Result<httpx.Response, String>
```

##### `ExchangeStreaming`

Sends request on this connection and hands the answer's body to sink a piece at a time once
accept, told the status line and headers, lets it through.

```foundation
fn ExchangeStreaming(&self, &request httpx.Request, accept fn(HttpHead) Result<bool, String>, sink fn(bytes.Bytes, HttpProgress) Result<void, String>) Result<HttpHead, String>
```

##### `Open`

Tells whether the server kept the connection open for another request.

```foundation
fn Open(self) bool
```

### `HttpHead`

The status line and headers of an answer.

```foundation
struct HttpHead
```

#### Fields

##### `Status`

The status code.

```foundation
Status i32
```

##### `Headers`

The headers in the order they came.

```foundation
Headers col.Vec<httpx.Header>
```

##### `Length`

The length of the body when the server gave it.

```foundation
Length Option<u64>
```

#### Methods

##### `Header`

The first header with name, any case.

```foundation
fn Header(self, name String) Option<String>
```

##### `HeaderList`

```foundation
fn HeaderList(self) own collections.List<httpx.Header>
```

### `HttpHeader`

A header of an HttpCall or of its answer.

```foundation
struct HttpHeader
```

Implements: `col.Cloner<HttpHeader>`.

#### Fields

##### `Name`

```foundation
Name String
```

##### `Value`

```foundation
Value String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) HttpHeader
```

### `HttpProgress`

How much of a body has arrived.

```foundation
struct HttpProgress
```

#### Fields

##### `Received`

The bytes received so far, this piece included.

```foundation
Received u64
```

##### `Length`

The length of the whole body when the server gave it.

```foundation
Length Option<u64>
```

### `HubCardActions`

Routes card actions to their item provider.

```foundation
struct HubCardActions
```

#### Methods

##### `Invoke`

```foundation
fn Invoke(self, id String) void
```

### `IconButton`

Holds a frameless button showing one icon.

```foundation
struct IconButton
```

#### Fields

##### `Button`

Holds the button.

```foundation
Button sit.Button
```

#### Methods

##### `Icon`

Returns the icon name.

```foundation
fn Icon(self) String
```

##### `OnClicked`

Runs a handler when the button is clicked.

```foundation
fn OnClicked(self, $handler fn() void) void
```

##### `SetIcon`

Changes the icon.

```foundation
fn SetIcon(self, icon String) void
```

##### `SetIconSize`

Changes the icon size in pixels.

```foundation
fn SetIconSize(self, size i32) void
```

### `IconHover`

Plays icon motion once per hover.

```foundation
struct IconHover
```

#### Methods

##### `Activated`

```foundation
fn Activated(self, image Option<sit.Image>) void
```

##### `Clone`

Sharing copy of the hover, for callbacks that outlive the current frame.

```foundation
fn Clone(self) IconHover
```

##### `Entered`

```foundation
fn Entered(self, image Option<sit.Image>, detail f64) void
```

##### `Left`

```foundation
fn Left(self) void
```

### `IcsDocument`

Singularity.Calendar.IcsDocument.

```foundation
struct IcsDocument
```

#### Fields

##### `Method`

```foundation
Method String
```

##### `Events`

```foundation
Events col.Vec<CalendarEvent>
```

### `ImageLoadError`

```foundation
struct ImageLoadError
```

#### Fields

##### `Message`

```foundation
Message String
```

### `ImageViewer`

Holds a full-screen viewer for images that may still be loading.

```foundation
struct ImageViewer
```

#### Fields

##### `Window`

```foundation
Window sit.Window
```

#### Methods

##### `SetImage`

```foundation
fn SetImage(self, index i32, paintable sit.IsPaintable) void
```

### `InfoBar`

A bar across the top of a view that shows a message with buttons to answer it.

```foundation
struct InfoBar
```

#### Fields

##### `Root`

```foundation
Root sit.WidgetRef
```

#### Methods

##### `AddButton`

Adds a button that answers with a response.

```foundation
fn AddButton(self, label String, response i32) sit.Button
```

##### `AddChild`

Adds a widget to the message.

```foundation
fn AddChild(self, child sit.Widget) void
```

##### `OnResponse`

Calls a handler with the response chosen.

```foundation
fn OnResponse(self, $handler fn(i32) void) void
```

##### `SetKind`

Sets the kind of message.

```foundation
fn SetKind(self, kind InfoBarKind) void
```

##### `SetRevealed`

Shows or hides the bar with its animation.

```foundation
fn SetRevealed(self, revealed bool) void
```

##### `SetShowCloseButton`

Tells whether the bar shows a close button.

```foundation
fn SetShowCloseButton(self, shown bool) void
```

### `InspectorPanel`

Holds a side panel of tabbed pages: primary pages get a tab, secondary
ones open from a menu and show a back button in the header.

```foundation
struct InspectorPanel
```

#### Fields

##### `Widget`

Holds the panel.

```foundation
Widget sit.WidgetRef
```

##### `Stack`

Holds the pages.

```foundation
Stack sit.Stack
```

##### `Switcher`

Holds the tabs of the primary pages.

```foundation
Switcher SidebarTabs
```

##### `Top`

Holds a slot under the header for controls shared by every page.

```foundation
Top sit.Box
```

#### Methods

##### `AddPage`

Adds a page; a primary page gets a tab, a secondary one a menu item.

```foundation
fn AddPage(self, name String, title String, icon String, content sit.Widget, primary bool) void
```

##### `CompactTabs`

Tells whether tabs take their own width instead of equal shares.

```foundation
fn CompactTabs(self) bool
```

##### `OnPageChosen`

Runs a handler when someone picks a page from a tab, the menu or
the back button. The handler decides whether to show it.

```foundation
fn OnPageChosen(self, $handler fn(String) void) void
```

##### `Page`

Returns the name of the page shown.

```foundation
fn Page(self) String
```

##### `RemovePage`

Removes a page and its tab or menu item.

```foundation
fn RemovePage(self, name String) void
```

##### `ScrollPages`

Tells whether each page scrolls on its own.

```foundation
fn ScrollPages(self) bool
```

##### `SetCompactTabs`

Lets tabs take their own width instead of equal shares.

```foundation
fn SetCompactTabs(self, compact bool) void
```

##### `SetPage`

Shows a page; a secondary page shows its title and a back button.

```foundation
fn SetPage(self, name String) void
```

##### `SetScrollPages`

Makes each page added afterwards scroll on its own.

```foundation
fn SetScrollPages(self, scroll bool) void
```

### `Invocation`

A D-Bus call that can receive one reply.

```foundation
struct Invocation
```

#### Fields

##### `Sender`

```foundation
Sender String
```

##### `Path`

```foundation
Path String
```

##### `Interface`

```foundation
Interface String
```

##### `Method`

```foundation
Method String
```

#### Methods

##### `DeferFailure`

```foundation
fn DeferFailure(self) fn(String, String) void
```

##### `DeferReply`

```foundation
fn DeferReply(self) fn(Result<Variant, String>) void
```

##### `Fail`

```foundation
fn Fail(self, name String, message String) void
```

##### `FailNoSuchProperty`

The reply GDBus sends to Get or Set of a property the exported interface does not declare.

```foundation
fn FailNoSuchProperty(self, name String) void
```

##### `FailPropertyNotWritable`

The reply GDBus sends to Set of a property declared read-only.

```foundation
fn FailPropertyNotWritable(self, name String) void
```

##### `FailUnknownMethod`

The reply GDBus sends for a method the exported interface does not declare.

```foundation
fn FailUnknownMethod(self) void
```

##### `Return`

```foundation
fn Return(self, results Variant) void
```

##### `ReturnEmpty`

```foundation
fn ReturnEmpty(self) void
```

##### `ReturnPassingDescriptor`

Replies with a descriptor as handle 0; the message carries its own duplicate, so the caller still closes it.

```foundation
fn ReturnPassingDescriptor(self, results Variant, descriptor i32) void
```

##### `ReturnPropertiesAll`

Answers org.freedesktop.DBus.Properties.GetAll with the given a{sv}.

```foundation
fn ReturnPropertiesAll(self, properties Variant) void
```

##### `Share`

Returns the same call, for a reply given later.

```foundation
fn Share(self) Invocation
```

### `KeywordAt`

A byte position where a keyword starts or ends.

```foundation
struct KeywordAt
```

Implements: `col.Cloner<KeywordAt>`.

#### Fields

##### `At`

The byte offset.

```foundation
At u64
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) KeywordAt
```

### `LedMatrixView`

Holds a grid of round LEDs at seven brightness levels, which a user
can paint when editable.

```foundation
struct LedMatrixView
```

#### Fields

##### `Widget`

Holds the widget.

```foundation
Widget CustomWidget
```

#### Methods

##### `CellSize`

Returns the fixed cell size, or 0 to fit the space.

```foundation
fn CellSize(self) i32
```

##### `Color`

Returns the colour of a lit LED.

```foundation
fn Color(self) Color
```

##### `Columns`

Returns the number of columns.

```foundation
fn Columns(self) i32
```

##### `Editable`

Tells whether a user can paint the grid.

```foundation
fn Editable(self) bool
```

##### `OnPaint`

Calls a handler with a cell a stroke reaches, whether it erases and
whether it starts the stroke.

```foundation
fn OnPaint(self, $handler fn(i32, i32, bool, bool) void) void
```

##### `OnStrokeFinished`

Calls a handler when a stroke ends.

```foundation
fn OnStrokeFinished(self, $handler fn() void) void
```

##### `Padding`

Returns the room around the grid.

```foundation
fn Padding(self) i32
```

##### `Rows`

Returns the number of rows.

```foundation
fn Rows(self) i32
```

##### `SetCellSize`

Fixes the cell size, or fits the space for 0.

```foundation
fn SetCellSize(self, size i32) void
```

##### `SetColor`

Changes the colour of a lit LED.

```foundation
fn SetColor(self, color Color) void
```

##### `SetEditable`

Lets a user paint the grid or not.

```foundation
fn SetEditable(self, editable bool) void
```

##### `SetPadding`

Changes the room around the grid.

```foundation
fn SetPadding(self, padding i32) void
```

##### `SetPixels`

Shows one brightness from 0 to 7 per LED, row by row; data of the
wrong length is ignored.

```foundation
fn SetPixels(self, data String) void
```

##### `SetShowGrid`

Shows or hides lines between the cells.

```foundation
fn SetShowGrid(self, show bool) void
```

##### `SetSize`

Changes the grid size, which turns every LED off.

```foundation
fn SetSize(self, columns i32, rows i32) void
```

##### `ShowGrid`

Tells whether faint lines separate the cells.

```foundation
fn ShowGrid(self) bool
```

### `LineChange`

Holds one run of changed lines between two texts.

```foundation
struct LineChange
```

Implements: `col.Cloner<LineChange>`.

#### Fields

##### `Kind`

```foundation
Kind LineChangeKind
```

##### `Start`

Holds the first changed line of the new text.

```foundation
Start i32
```

##### `Count`

Counts the changed lines of the new text.

```foundation
Count i32
```

##### `OldStart`

Holds the first replaced line of the old text.

```foundation
OldStart i32
```

##### `OldLines`

Holds the replaced lines of the old text.

```foundation
OldLines texts.List
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) LineChange
```

### `ListAnimator`

Animates the rows of a container around a change: rows that move slide
from where they were, new rows grow in and removed rows fade out.

```foundation
struct ListAnimator
```

#### Fields

##### `Container`

Holds the container.

```foundation
Container sit.WidgetRef
```

#### Methods

##### `Insert`

Runs a change that adds a row, then grows the row in and slides the
rows it pushed.

```foundation
fn Insert(self, row sit.Widget, $change fn() void) void
```

##### `MaxNewRows`

Returns how many new rows a rebuild animates in; more appear at once.

```foundation
fn MaxNewRows(self) u32
```

##### `Move`

Runs a change that reorders rows, then slides each to its place.

```foundation
fn Move(self, $change fn() void) void
```

##### `Rebuild`

Runs a change that rebuilds rows tagged with SetListKey, then slides
kept rows from where they were and grows a few new ones in.

```foundation
fn Rebuild(self, $change fn() void) void
```

##### `Remove`

Fades a row out, then runs the change that removes it and slides
the rows that close the gap.

```foundation
fn Remove(self, row sit.Widget, $change fn() void) void
```

##### `SetMaxNewRows`

Changes how many new rows a rebuild animates in.

```foundation
fn SetMaxNewRows(self, count u32) void
```

### `ListPopover`

Holds a popover with a title, an add button and a list of entries.

```foundation
struct ListPopover
```

#### Fields

##### `Popover`

Holds the popover.

```foundation
Popover sit.Popover
```

#### Methods

##### `AddRow`

Adds an entry named id. Clicking it posts activateCode, its edit
button editCode and its delete button deleteCode; each message
carries a widget named id, read with WidgetName.

```foundation
fn AddRow(&self, id String, icon String, title String, subtitle String, editIcon String, codes ListPopoverCodes) void
```

##### `Show`

Shows the empty text when no entry was added, then the popover.

```foundation
fn Show(self, emptyText String) void
```

### `ListPopoverCodes`

Holds the messages the entries of a ListPopover post.

```foundation
struct ListPopoverCodes
```

#### Fields

##### `Activate`

Posted when an entry is clicked.

```foundation
Activate u64
```

##### `Edit`

Posted by the editor button.

```foundation
Edit u64
```

##### `Delete`

Posted by the delete button.

```foundation
Delete u64
```

### `LiveToast`

A toast that can change and go away while it shows. Copies name the same toast.

```foundation
struct LiveToast
```

#### Fields

##### `Code`

Holds the code of the toast, zero for none.

```foundation
Code u64
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) LiveToast
```

##### `Dismiss`

Takes the toast away, whether it shows or waits.

```foundation
fn Dismiss(self) void
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `OnButtonClicked`

Runs the handler when the button is pressed.

```foundation
fn OnButtonClicked(self, $handler fn() void) void
```

##### `Same`

```foundation
fn Same(self, other LiveToast) bool
```

##### `SetButtonLabel`

Gives the toast a button.

```foundation
fn SetButtonLabel(self, label String) void
```

##### `SetTimeout`

Sets how long the toast stays; zero keeps it until it is dismissed.

```foundation
fn SetTimeout(self, seconds u32) void
```

##### `SetTitle`

Changes the message, also while the toast shows or waits.

```foundation
fn SetTitle(self, title String) void
```

##### `Title`

```foundation
fn Title(self) String
```

### `LocalProvider`

Singularity.Calendar.LocalProvider.

```foundation
struct LocalProvider
```

#### Methods

##### `AddEvent`

LocalProvider.add_event.

```foundation
fn AddEvent(self, evt CalendarEvent) void
```

##### `Color`

```foundation
fn Color(self) String
```

##### `Delete`

LocalProvider.delete.

```foundation
fn Delete(self) void
```

##### `DeleteEvent`

LocalProvider.delete_event.

```foundation
fn DeleteEvent(self, eventId String) void
```

##### `Filename`

```foundation
fn Filename(self) String
```

##### `FindEvent`

LocalProvider.find_event.

```foundation
fn FindEvent(self, eventId String) Option<CalendarEvent>
```

##### `Id`

```foundation
fn Id(self) String
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Provider`

```foundation
fn Provider(self) CalendarProvider
```

##### `RememberVisibility`

LocalProvider.remember_visibility.

```foundation
fn RememberVisibility(self) void
```

##### `SetColor`

LocalProvider.set_color.

```foundation
fn SetColor(self, value String) void
```

##### `SetName`

LocalProvider.set_name.

```foundation
fn SetName(self, value String) void
```

##### `Share`

```foundation
fn Share(self) LocalProvider
```

##### `UpdateEvent`

LocalProvider.update_event.

```foundation
fn UpdateEvent(self, evt CalendarEvent) void
```

### `LocalTime`

A calendar time in the local time zone.

```foundation
struct LocalTime
```

#### Fields

##### `Year`

```foundation
Year i32
```

##### `Month`

```foundation
Month i32
```

##### `Day`

```foundation
Day i32
```

##### `Hour`

```foundation
Hour i32
```

##### `Minute`

```foundation
Minute i32
```

##### `Second`

```foundation
Second i32
```

##### `DayOfWeek`

```foundation
DayOfWeek i32
```

##### `UnixSeconds`

```foundation
UnixSeconds i64
```

### `Measure`

```foundation
struct Measure
```

#### Fields

##### `Minimum`

```foundation
Minimum i32
```

##### `Natural`

```foundation
Natural i32
```

### `MediaArt`

Holds the artwork of a media item: an icon until a picture is set, with
an optional progress bar along the bottom.

```foundation
struct MediaArt
```

#### Fields

##### `Box`

Holds the frame.

```foundation
Box sit.Box
```

##### `Icon`

Holds the icon shown without a picture.

```foundation
Icon sit.Image
```

#### Methods

##### `Paintable`

Returns the picture, or none while the icon shows.

```foundation
fn Paintable(self) Option<sit.Paintable>
```

##### `Progress`

Returns the progress shown, or -1 when there is none.

```foundation
fn Progress(self) f64
```

##### `SetBare`

Grows the icon to fill most of the tile, without a frame.

```foundation
fn SetBare(self, bare bool) void
```

##### `SetPaintable`

Shows a picture, or the icon again for none.

```foundation
fn SetPaintable(self, paintable Option<sit.Paintable>) void
```

##### `SetProgress`

Shows progress or hides the bar when the value is negative.

```foundation
fn SetProgress(self, value f64) void
```

### `MediaArtwork`

Holds the cover art of what is playing, with the icon of the app that
plays it in a corner.

```foundation
struct MediaArtwork
```

#### Fields

##### `Widget`

Holds the widget.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `BadgeSize`

Returns the side of the app icon.

```foundation
fn BadgeSize(self) i32
```

##### `SetApp`

Shows the icon of an app by its identifier, with or without
.desktop; an unknown app shows none.

```foundation
fn SetApp(self, appId String) void
```

##### `SetAppIcon`

Shows an app icon in the corner, or none.

```foundation
fn SetAppIcon(self, $icon Option<gio.Icon>) void
```

##### `SetBadgeSize`

Changes the side of the app icon.

```foundation
fn SetBadgeSize(self, size i32) void
```

##### `SetCover`

Shows a cover, or a placeholder note when there is none.

```foundation
fn SetCover(self, cover Option<sit.Paintable>) void
```

##### `SetSize`

Changes the side of the cover.

```foundation
fn SetSize(self, size i32) void
```

##### `Size`

Returns the side of the cover.

```foundation
fn Size(self) i32
```

### `MediaHero`

Holds the lead item of a media page: large artwork beside a title, a
subtitle and up to two actions.

```foundation
struct MediaHero
```

#### Fields

##### `Box`

Holds the hero.

```foundation
Box sit.Box
```

##### `Art`

Holds the artwork.

```foundation
Art MediaArt
```

#### Methods

##### `Eyebrow`

Returns the small line above the title.

```foundation
fn Eyebrow(self) String
```

##### `FocusPrimary`

Moves the focus to the main action.

```foundation
fn FocusPrimary(self) void
```

##### `OnPrimaryClicked`

Calls a handler when the main action is clicked.

```foundation
fn OnPrimaryClicked(self, $handler fn() void) void
```

##### `OnSecondaryClicked`

Calls a handler when the second action is clicked.

```foundation
fn OnSecondaryClicked(self, $handler fn() void) void
```

##### `PrimaryLabel`

Returns the label of the main action.

```foundation
fn PrimaryLabel(self) String
```

##### `SecondaryLabel`

Returns the label of the second action.

```foundation
fn SecondaryLabel(self) String
```

##### `SetEyebrow`

Changes the small line above the title, hidden when empty.

```foundation
fn SetEyebrow(self, value String) void
```

##### `SetPrimaryLabel`

Changes the label of the main action.

```foundation
fn SetPrimaryLabel(self, value String) void
```

##### `SetSecondaryLabel`

Changes the label of the second action, hidden when empty.

```foundation
fn SetSecondaryLabel(self, value String) void
```

##### `SetSubtitle`

Changes the subtitle, hidden when empty.

```foundation
fn SetSubtitle(self, value String) void
```

##### `SetTitle`

Changes the title.

```foundation
fn SetTitle(self, value String) void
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

### `MediaShelf`

Holds a titled row of media tiles that scrolls sideways.

```foundation
struct MediaShelf
```

#### Fields

##### `Box`

Holds the shelf.

```foundation
Box sit.Box
```

#### Methods

##### `AppendTile`

Adds a tile with a name, an optional subtitle and an optional focus
key, and returns its artwork for a picture or progress.

```foundation
fn AppendTile(self, iconName String, title String, subtitle String, key Option<String>) MediaArt
```

##### `Bare`

Tells whether new tiles show bare icons.

```foundation
fn Bare(self) bool
```

##### `Clear`

Removes every tile and scrolls back to the start.

```foundation
fn Clear(self) void
```

##### `Count`

Returns how many tiles the shelf holds.

```foundation
fn Count(self) u32
```

##### `OnItemActivated`

Calls a handler with the index of a tile clicked.

```foundation
fn OnItemActivated(self, $handler fn(u32) void) void
```

##### `SetBare`

Makes new tiles show bare icons, centred under their names.

```foundation
fn SetBare(self, bare bool) void
```

##### `SetTileHeight`

Changes the art height of new tiles.

```foundation
fn SetTileHeight(self, height i32) void
```

##### `SetTitle`

Changes the title.

```foundation
fn SetTitle(self, value String) void
```

##### `TileHeight`

Returns the art height of new tiles, or -1 for square art.

```foundation
fn TileHeight(self) i32
```

##### `Title`

Returns the title.

```foundation
fn Title(self) String
```

### `MediaStreams`

The audio streams a media stream control found for a player.

```foundation
struct MediaStreams
```

#### Fields

##### `Found`

Tells whether any stream belongs to the player.

```foundation
Found bool
```

##### `Muted`

Tells whether those streams are muted.

```foundation
Muted bool
```

### `Menu`

Holds a popover menu of labelled items.

```foundation
struct Menu
```

#### Fields

##### `Popover`

Holds the popover.

```foundation
Popover sit.Popover
```

#### Methods

##### `AddItem`

Adds an item; choosing it closes the menu and runs the handler.

```foundation
fn AddItem(self, icon String, label String, $handler fn() void) void
```

##### `AddSeparator`

Adds a separator between groups of items.

```foundation
fn AddSeparator(self) void
```

##### `Popup`

Opens the menu.

```foundation
fn Popup(self) void
```

### `MenuItem`

A menu entry with an action, submenu, or section.

```foundation
struct MenuItem
```

#### Methods

##### `AppendTo`

```foundation
fn AppendTo(self, menu sit.Menu) void
```

##### `SetActionAndTarget`

```foundation
fn SetActionAndTarget(self, command String, target Variant) void
```

##### `SetAttribute`

```foundation
fn SetAttribute(self, key String, value Variant) void
```

##### `SetSection`

```foundation
fn SetSection(self, section sit.MenuModel) void
```

##### `SetSubmenu`

```foundation
fn SetSubmenu(self, submenu sit.MenuModel) void
```

### `MenuLine`

One line of a menu: a label and the action it runs.

```foundation
struct MenuLine
```

#### Fields

##### `Label`

```foundation
Label String
```

##### `Action`

```foundation
Action String
```

### `MenuRow`

Holds a menu entry with an optional icon, subtitle, check mark and
submenu arrow.

```foundation
struct MenuRow
```

#### Fields

##### `Button`

Holds the button.

```foundation
Button sit.Button
```

#### Methods

##### `Checked`

Tells whether the check mark shows.

```foundation
fn Checked(self) bool
```

##### `Label`

Returns the label.

```foundation
fn Label(self) String
```

##### `OnClicked`

Runs a handler when the row is clicked.

```foundation
fn OnClicked(self, $handler fn() void) void
```

##### `SetChecked`

Shows or hides the check mark.

```foundation
fn SetChecked(self, checked bool) void
```

##### `SetHasSubmenu`

Shows or hides the submenu arrow.

```foundation
fn SetHasSubmenu(self, submenu bool) void
```

##### `SetIcon`

Changes the icon; empty hides it.

```foundation
fn SetIcon(self, icon String) void
```

##### `SetLabel`

Changes the label.

```foundation
fn SetLabel(self, label String) void
```

##### `SetSubtitle`

Changes the subtitle; empty hides it.

```foundation
fn SetSubtitle(self, subtitle String) void
```

### `MigrationError`

Holds why an app state could not move.

```foundation
struct MigrationError
```

#### Fields

##### `Failure`

Says what kind of failure it was.

```foundation
Failure MigrationFailure
```

##### `Message`

Describes the failure.

```foundation
Message String
```

### `MigrationExport`

Keeps an app reachable for moves: the object at its path and, for an
app that is not unique, the bus name MigrationAddressOf gives.

```foundation
struct MigrationExport
```

### `MigrationPicture`

Holds the RGBA pixels of a window, or nothing when it could not be
painted.

```foundation
struct MigrationPicture
```

#### Fields

##### `Painted`

Tells whether the window was painted.

```foundation
Painted bool
```

##### `Pixels`

Holds the pixels, four bytes each, row after row.

```foundation
Pixels own bytes.Bytes
```

### `MigrationPreview`

Singularity.Migration.Preview: one picture an application offers of its state for a move to another device.

```foundation
struct MigrationPreview
```

#### Fields

##### `Kind`

```foundation
Kind String
```

##### `Texture`

```foundation
Texture sit.Texture
```

### `MigrationReport`

Holds what a restore or a certification found.

```foundation
struct MigrationReport
```

#### Fields

##### `Exact`

Tells whether the app came back exactly as it was.

```foundation
Exact bool
```

##### `Differences`

Lists every difference found.

```foundation
Differences texts.List
```

### `MigrationService`

Answers dev.sinty.Migration1 for an app, one move at a time. Calls
arrive as code from ExportMigration; the waits of a move arrive as
code + 1. Hand every message Owns accepts to Handle.

```foundation
struct MigrationService<A Migratable <A>>
```

#### Methods

##### `Handle`

Handles a message the service owns. Returns false for other codes.

```foundation
fn Handle(&self, &state A, code u64, $item Option<EventItem>) bool
```

##### `Owns`

Tells whether a message belongs to the service.

```foundation
fn Owns(self, code u64) bool
```

### `MigrationWidgets`

Captures and restores the state a person sees inside the windows of
an app: text and its undo history, selections, scroll positions,
toggles, pages, and the focus. Widgets are found again by path.

```foundation
struct MigrationWidgets
```

#### Methods

##### `Adapted`

Lists the saved widgets the last Apply left out because the
device has another form factor.

```foundation
fn Adapted(self) texts.List
```

##### `Apply`

Puts saved widget state back into a window, path by path, and
records what it could not find. Scroll positions, open popovers
and the focus that need the window laid out first wait for Settle.

```foundation
fn Apply(&self, window sit.Window, state Variant) void
```

##### `Capture`

Saves every widget of a window that has state, by path.

```foundation
fn Capture(&self, window sit.Window) Variant
```

##### `Missing`

Lists the saved widgets the last Apply did not find.

```foundation
fn Missing(self) texts.List
```

##### `Settle`

Moves pending scroll positions closer and opens pending popovers
and focus once every scroll is in place. Returns true when nothing
is left to do.

```foundation
fn Settle(&self) bool
```

##### `Unsupported`

Lists the widgets whose undo history Capture could not save.

```foundation
fn Unsupported(self) texts.List
```

### `MiniBar`

Holds a thin vertical bar filled from the bottom to a fraction, in the
accent colour unless a colour is set.

```foundation
struct MiniBar
```

#### Fields

##### `Widget`

Holds the drawing area.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `SetColor`

Changes the fill colour, such as "#e01b24"; an empty colour follows
the accent.

```foundation
fn SetColor(self, hex String) void
```

##### `SetValue`

Fills the bar to a fraction from 0 to 1.

```foundation
fn SetValue(self, value f64) void
```

##### `Value`

Returns the filled fraction.

```foundation
fn Value(self) f64
```

### `MorphFit`

Holds the shift and scale that put a widget's content over a target.

```foundation
struct MorphFit
```

#### Fields

##### `TranslateX`

Holds the horizontal shift.

```foundation
TranslateX f64
```

##### `TranslateY`

Holds the vertical shift.

```foundation
TranslateY f64
```

##### `Scale`

Holds the uniform scale.

```foundation
Scale f64
```

### `MorphTransform`

Holds the move and scale that turn one rectangle into another.

```foundation
struct MorphTransform
```

#### Fields

##### `TranslateX`

Holds the horizontal move.

```foundation
TranslateX f64
```

##### `TranslateY`

Holds the vertical move.

```foundation
TranslateY f64
```

##### `ScaleX`

Holds the horizontal scale.

```foundation
ScaleX f64
```

##### `ScaleY`

Holds the vertical scale.

```foundation
ScaleY f64
```

### `MotionBin`

Holds a widget that moves, scales and squashes its child while it
draws, without changing its layout; animations drive it through the
Animatable properties translate-x, translate-y, scale, scale-x,
scale-y, squash, origin-x, origin-y and opacity.

```foundation
struct MotionBin
```

Implements: `Animatable`.

#### Fields

##### `Widget`

Holds the widget.

```foundation
Widget sit.CustomWidget
```

#### Methods

##### `Child`

```foundation
fn Child(self) Option<sit.WidgetRef>
```

##### `ClearChild`

```foundation
fn ClearChild(self) void
```

##### `ClockWidget`

```foundation
fn ClockWidget(self) Option<sit.WidgetRef>
```

##### `IsIdentity`

Tells whether the child is drawn where it is laid out.

```foundation
fn IsIdentity(self) bool
```

##### `MotionKey`

Returns the object the animation of a property is remembered on.

SAFETY: the pointer is valid while the bin is alive.

```foundation
fn MotionKey(self) String
```

##### `OnScaleChanged`

Calls handler each time the scale of the bin changes.

```foundation
fn OnScaleChanged(self, $handler fn() void) void
```

##### `OnTranslateXChanged`

Calls handler each time the horizontal move of the bin changes.

```foundation
fn OnTranslateXChanged(self, $handler fn() void) void
```

##### `OnTranslateYChanged`

Calls handler each time the vertical move of the bin changes.

```foundation
fn OnTranslateYChanged(self, $handler fn() void) void
```

##### `OriginX`

Returns the horizontal origin of the scale.

```foundation
fn OriginX(self) f64
```

##### `OriginY`

Returns the vertical origin of the scale.

```foundation
fn OriginY(self) f64
```

##### `ReadNumber`

```foundation
fn ReadNumber(self, property String) f64
```

##### `ResetTransform`

Puts the child back where it is laid out.

```foundation
fn ResetTransform(self) void
```

##### `ScaleX`

Returns the horizontal scale.

```foundation
fn ScaleX(self) f64
```

##### `ScaleY`

Returns the vertical scale.

```foundation
fn ScaleY(self) f64
```

##### `SetChild`

Replaces the child.

```foundation
fn SetChild(self, child sit.Widget) void
```

##### `SetOriginX`

Sets the horizontal origin of the scale, from 0 to 1.

```foundation
fn SetOriginX(self, value f64) void
```

##### `SetOriginY`

Sets the vertical origin of the scale, from 0 to 1.

```foundation
fn SetOriginY(self, value f64) void
```

##### `SetScale`

Scales the child in both directions.

```foundation
fn SetScale(self, value f64) void
```

##### `SetScaleX`

Scales the child horizontally.

```foundation
fn SetScaleX(self, value f64) void
```

##### `SetScaleY`

Scales the child vertically.

```foundation
fn SetScaleY(self, value f64) void
```

##### `SetSquash`

Squashes the child: positive widens and flattens it.

```foundation
fn SetSquash(self, value f64) void
```

##### `SetTransformInput`

Moves the child for input too, by allocating it with the transform
instead of only drawing it there.

```foundation
fn SetTransformInput(self, enabled bool) void
```

##### `SetTranslateX`

Moves the child horizontally, in pixels.

```foundation
fn SetTranslateX(self, value f64) void
```

##### `SetTranslateY`

Moves the child vertically, in pixels.

```foundation
fn SetTranslateY(self, value f64) void
```

##### `SetVisualClip`

Clips the drawing of the child to a rounded rectangle, and tells
whether the toolkit can.

```foundation
fn SetVisualClip(self, x f64, y f64, width f64, height f64, radius f64) bool
```

##### `Squash`

Returns the squash.

```foundation
fn Squash(self) f64
```

##### `TransformInput`

Tells whether the transform applies to input too.

```foundation
fn TransformInput(self) bool
```

##### `TranslateX`

Returns the horizontal move.

```foundation
fn TranslateX(self) f64
```

##### `TranslateY`

Returns the vertical move.

```foundation
fn TranslateY(self) f64
```

##### `UsesNativeTransform`

Tells whether the toolkit moves the child itself, without a
transform node in the snapshot.

```foundation
fn UsesNativeTransform(self) bool
```

##### `WriteNumber`

Writes a transform property, or the opacity.

```foundation
fn WriteNumber(self, property String, value f64) void
```

### `MotionOrigin`

Holds the point a popover grows from, from 0 to 1 on each axis.

```foundation
struct MotionOrigin
```

#### Fields

##### `X`

Holds the horizontal origin.

```foundation
X f64
```

##### `Y`

Holds the vertical origin.

```foundation
Y f64
```

### `MotionWatch`

Disconnects its Motion settings callback on drop.

```foundation
struct MotionWatch
```

### `NativeText`

```foundation
struct NativeText
```

#### Methods

##### `Pointer`

```foundation
fn Pointer(self) *const u8
```

### `NetStream`

A connected TCP stream, over TLS when asked; closed when dropped. Every call blocks, so use it
from a worker.

```foundation
struct NetStream
```

#### Methods

##### `Read`

Reads what has arrived, at most capacity bytes; empty once the peer closed the stream.

```foundation
fn Read(&self, capacity u64) Result<own bytes.Bytes, String>
```

##### `ReadToEnd`

Reads until the peer closes the stream, failing past limit bytes.

```foundation
fn ReadToEnd(&self, limit u64) Result<own bytes.Bytes, String>
```

##### `Wait`

Waits for something to read, at most milliseconds, or until wake is raised.

```foundation
fn Wait(&self, wake Wake, milliseconds i32) StreamWait
```

##### `Write`

Sends every byte of data.

```foundation
fn Write(&self, data bytes.Bytes) Result<void, String>
```

### `Note`

```foundation
struct Note
```

Implements: `col.Cloner<Note>`.

#### Methods

##### `Body`

```foundation
fn Body(self) String
```

##### `Clone`

```foundation
fn Clone(self) Note
```

##### `Copy`

Returns a separate note with the same id and contents.

```foundation
fn Copy(self) Note
```

##### `Created`

```foundation
fn Created(self) i64
```

##### `Folder`

```foundation
fn Folder(self) String
```

##### `Id`

```foundation
fn Id(self) String
```

##### `Matches`

Tells whether every word of a query is in the text or the folder,
ignoring case.

```foundation
fn Matches(self, query String) bool
```

##### `Modified`

```foundation
fn Modified(self) i64
```

##### `Pinned`

```foundation
fn Pinned(self) bool
```

##### `SameVersion`

Tells whether two notes were read from or written as the same file
contents.

```foundation
fn SameVersion(self, other Note) bool
```

##### `Serialize`

Returns the file contents: a front matter block with the folder, pin
and times, then the markdown text.

```foundation
fn Serialize(self) String
```

##### `SetBody`

```foundation
fn SetBody(self, value String) void
```

##### `SetCreated`

```foundation
fn SetCreated(self, value i64) void
```

##### `SetFolder`

```foundation
fn SetFolder(self, value String) void
```

##### `SetModified`

```foundation
fn SetModified(self, value i64) void
```

##### `SetPinned`

```foundation
fn SetPinned(self, value bool) void
```

##### `Snippet`

Returns the text after the title, without markdown, about 160 bytes.

```foundation
fn Snippet(self) String
```

##### `Title`

Returns the first line with text, without markdown.

```foundation
fn Title(self) String
```

### `NoteRef`

Describes a note that text was added to.

```foundation
struct NoteRef
```

#### Fields

##### `Id`

The note id.

```foundation
Id String
```

##### `Title`

The note title.

```foundation
Title String
```

##### `Created`

Tells whether the note was made for this text.

```foundation
Created bool
```

### `NoteStore`

The folder of markdown notes shared by Notes, the quick notes widget and
every app that adds to a note. Saving merges edits made meanwhile by
another process, line by line, and keeps a conflicted copy when they
overlap.

```foundation
struct NoteStore
```

Implements: `col.Cloner<NoteStore>`.

#### Methods

##### `AddFolder`

Adds an empty folder; tells whether it was added.

```foundation
fn AddFolder(self, name String) bool
```

##### `All`

Returns every note, pinned first, then the most recently changed.

```foundation
fn All(self) col.Vec<Note>
```

##### `AttachmentsDir`

Returns the folder of the files attached to a note.

```foundation
fn AttachmentsDir(self, id String) String
```

##### `Clone`

Another owner of the same store.

```foundation
fn Clone(self) NoteStore
```

##### `ConnectChanged`

Runs a handler each time the notes or folders change.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `Create`

Makes and saves a new note; nothing when it cannot be written.

```foundation
fn Create(self, body String, folder String) Option<Note>
```

##### `Dir`

Returns the folder of the note files.

```foundation
fn Dir(self) String
```

##### `DisconnectChanged`

Removes a handler added with ConnectChanged.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Ensure`

Returns the note with an id, or a new unsaved one when there is none.

```foundation
fn Ensure(self, id String, pinned bool) Note
```

##### `EnsureDir`

Makes the notes folder, readable only by its owner.

```foundation
fn EnsureDir(self) void
```

##### `ExtraFolders`

Returns the folders made with AddFolder, in the order they were made.

```foundation
fn ExtraFolders(self) texts.List
```

##### `Folders`

Returns the folders of the notes and the empty folders made with
AddFolder, once each ignoring case, sorted ignoring case.

```foundation
fn Folders(self) texts.List
```

##### `ImportLegacy`

Moves quick-notes.txt and the desktop widget notes of older versions
into the folder, once each; returns how many were moved.

```foundation
fn ImportLegacy(self) i32
```

##### `LegacyDataDir`

Returns the folder that held quick-notes.txt before notes were files.

```foundation
fn LegacyDataDir(self) String
```

##### `LegacyDocumentsDir`

Returns the folder that held the desktop widget notes.

```foundation
fn LegacyDocumentsDir(self) String
```

##### `Load`

Reads every note file again, forgetting the notes kept before.

```foundation
fn Load(self) void
```

##### `Lookup`

Returns the note with an id, if it is in the store.

```foundation
fn Lookup(self, id String) Option<Note>
```

##### `PathFor`

Returns the file of a note.

```foundation
fn PathFor(self, id String) String
```

##### `ReloadExternal`

Reads the files changed by other processes and forgets the deleted
ones; tells whether anything changed.

```foundation
fn ReloadExternal(self) bool
```

##### `Remove`

Deletes a note and its file; tells whether the file is gone.

```foundation
fn Remove(self, id String) bool
```

##### `RemoveFolder`

Removes a folder; its notes move to no folder. Tells whether every
change was written.

```foundation
fn RemoveFolder(self, name String) bool
```

##### `RemoveUnchanged`

Deletes a note only when its file still holds what was read; when
another process changed it, the store keeps the new contents
instead. Tells whether the note was deleted.

```foundation
fn RemoveUnchanged(self, note Note) bool
```

##### `Save`

Writes a note, first merging what another process saved since it
was read, and stamps the change time when touch is set. Tells whether
it was written.

```foundation
fn Save(self, note Note, touch bool) bool
```

##### `Search`

Returns the notes that match a query, in the order of All.

```foundation
fn Search(self, query String) col.Vec<Note>
```

##### `SearchFolder`

Returns the notes in a folder or below it that match a query.

```foundation
fn SearchFolder(self, query String, folder String) col.Vec<Note>
```

##### `SetLegacyDataDir`

Sets the folder that held quick-notes.txt.

```foundation
fn SetLegacyDataDir(self, value String) void
```

##### `SetLegacyDocumentsDir`

Sets the folder that held the desktop widget notes.

```foundation
fn SetLegacyDocumentsDir(self, value String) void
```

##### `Watch`

Follows changes made by other processes, coalescing changes over 250 ms.

```foundation
fn Watch(self) void
```

### `ObjectProperties`

```foundation
struct ObjectProperties
```

Implements: `Animatable`.

#### Methods

##### `ClockWidget`

```foundation
fn ClockWidget(self) Option<sit.WidgetRef>
```

##### `MotionKey`

```foundation
fn MotionKey(self) String
```

##### `ReadNumber`

```foundation
fn ReadNumber(self, property String) f64
```

##### `WriteNumber`

```foundation
fn WriteNumber(self, property String, value f64) void
```

### `OneTimeCode`

A one-time code found in a message.

```foundation
struct OneTimeCode
```

#### Fields

##### `Code`

The code to type, without separators or a letter prefix.

```foundation
Code String
```

##### `Service`

The service the code is for, or empty when unknown.

```foundation
Service String
```

##### `Domain`

The web domain the code is bound to, or empty.

```foundation
Domain String
```

##### `Token`

The code exactly as the message wrote it.

```foundation
Token String
```

#### Methods

##### `Mask`

Hides the code in a text, both as written and as typed.

```foundation
fn Mask(self, value String) String
```

### `OrganizationDevice`

Describes the current organization enrollment.

```foundation
struct OrganizationDevice
```

#### Fields

##### `Available`

The device agent is installed.

```foundation
Available bool
```

##### `Enrolled`

This device has an active enrollment.

```foundation
Enrolled bool
```

##### `Server`

Address reported by the agent.

```foundation
Server String
```

##### `Device`

Device identifier assigned by the organization.

```foundation
Device String
```

##### `Group`

Group assigned by the organization.

```foundation
Group String
```

#### Methods

##### `ServerHost`

Returns the server name without protocol or path.

```foundation
fn ServerHost(self) String
```

