---
title: sinty part 4 of 10
description: Public Foundation API of sinty, part 4 of 10, generated from the .fn sources.
sidebar:
  order: 1.3636363636363638
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sinty).

Part 4 of 10 of the sinty reference (250 declarations).

- [Package overview](/developer/reference/libsinty/sinty/)
- [Previous part](/developer/reference/libsinty/sinty-part-03/)
- [Next part](/developer/reference/libsinty/sinty-part-05/)

## Types

### `StartupTask`

Describes one start-up task: what it waits for, which milestones it
gates, and how it may fail. Build it with MainTask, StepsTask,
WorkerTask or CachedTask and add it to a plan.

```foundation
struct StartupTask
```

Implements: `vectors.Cloner<StartupTask>`.

#### Fields

##### `Id`

Names the task inside its plan.

```foundation
Id String
```

##### `Category`

Says what part of start-up the task belongs to.

```foundation
Category StartupCategory
```

##### `Placement`

Says where the task runs.

```foundation
Placement StartupPlacement
```

##### `Failure`

Says what a failure does to start-up.

```foundation
Failure StartupFailure
```

##### `Cancellable`

Tells whether cancelling start-up cancels the task.

```foundation
Cancellable bool
```

##### `BudgetMs`

Holds the time a main slice may take, in milliseconds; 0 is none.

```foundation
BudgetMs u32
```

##### `CacheKey`

Holds the key a cached task stores its result under.

```foundation
CacheKey String
```

##### `IoHeavy`

Tells whether the task mostly waits on storage.

```foundation
IoHeavy bool
```

##### `MemoryHint`

Holds the memory the task expects to use, in bytes.

```foundation
MemoryHint u64
```

##### `Feature`

Names the feature that goes away when the task fails or is skipped.

```foundation
Feature String
```

##### `State`

Says where the task stands.

```foundation
State StartupTaskState
```

##### `StartedUs`

Holds when the task started, from the start of the process, or -1.

```foundation
StartedUs i64
```

##### `FinishedUs`

Holds when the task finished, from the start of the process, or -1.

```foundation
FinishedUs i64
```

##### `OverrunUs`

Holds how far the task went past its budget.

```foundation
OverrunUs i64
```

##### `Error`

Holds the message of the error the task failed with.

```foundation
Error String
```

##### `HasError`

Tells whether the task failed.

```foundation
HasError bool
```

##### `Cached`

Tells whether a cached task reused a result another app computed.

```foundation
Cached bool
```

##### `Lingering`

Tells whether the task kept running after start-up was cancelled.

```foundation
Lingering bool
```

#### Methods

##### `Clone`

Returns a copy of the task.

```foundation
fn Clone(self) StartupTask
```

##### `Dependencies`

Returns the ids of the tasks this one waits for.

```foundation
fn Dependencies(self) texts.List
```

##### `DurationUs`

Returns how long the task ran, in microseconds.

```foundation
fn DurationUs(self) i64
```

##### `Finished`

Tells whether the task will not run any more.

```foundation
fn Finished(self) bool
```

##### `HasMilestones`

Tells whether the task gates any milestone.

```foundation
fn HasMilestones(self) bool
```

##### `ReachesMilestone`

Tells whether the task gates a milestone.

```foundation
fn ReachesMilestone(self, milestone StartupMilestone) bool
```

### `StatusPage`

Holds a status page: an icon, a title, a description and a child area.

```foundation
struct StatusPage
```

#### Fields

##### `Root`

Holds the page.

```foundation
Root sit.Box
```

#### Methods

##### `Add`

Adds a widget below the description.

```foundation
fn Add(self, widget sit.Widget) void
```

##### `Compact`

Returns whether the page uses the compact variant.

```foundation
fn Compact(self) bool
```

##### `Description`

Returns the description.

```foundation
fn Description(self) String
```

##### `SetChild`

Places the widget shown below the description, replacing any other.

```foundation
fn SetChild(self, child Option<sit.WidgetRef>) void
```

##### `SetCompact`

Makes the page fit a small panel: a smaller icon, a heading-sized
title and tighter spacing.

```foundation
fn SetCompact(self, compact bool) void
```

##### `SetDescription`

Sets the description; an empty description hides it.

```foundation
fn SetDescription(self, description String) void
```

##### `SetIconName`

Shows an icon at the top, in its full-color version when the theme
has one; an empty name hides it.

```foundation
fn SetIconName(self, iconName String) void
```

##### `SetTitle`

Sets the title; an empty title hides it.

```foundation
fn SetTitle(self, title String) void
```

##### `Title`

Returns the title.

```foundation
fn Title(self) String
```

### `StepIsland`

Holds the floating bar of a multi-step flow: Back, a row of step dots
with the current step's title, and Next.

```foundation
struct StepIsland
```

#### Fields

##### `Root`

Holds the bar.

```foundation
Root sit.Box
```

#### Methods

##### `BackVisible`

Tells whether Back is shown.

```foundation
fn BackVisible(self) bool
```

##### `NextEnabled`

Tells whether Next can be pressed.

```foundation
fn NextEnabled(self) bool
```

##### `NextLabel`

Returns the label of Next.

```foundation
fn NextLabel(self) String
```

##### `OnBackClicked`

Calls a handler when Back is pressed.

```foundation
fn OnBackClicked(self, $handler fn() void) void
```

##### `OnNextClicked`

Calls a handler when Next is pressed.

```foundation
fn OnNextClicked(self, $handler fn() void) void
```

##### `SetBackVisible`

Shows or hides Back.

```foundation
fn SetBackVisible(self, shown bool) void
```

##### `SetNextEnabled`

Enables or disables Next.

```foundation
fn SetNextEnabled(self, enabled bool) void
```

##### `SetNextLabel`

Changes the label of Next, such as Finish on the last step.

```foundation
fn SetNextLabel(self, label String) void
```

##### `SetStep`

Moves to a step, sliding the dots and changing the title.

```foundation
fn SetStep(self, step i32) void
```

##### `Step`

Returns the current step.

```foundation
fn Step(self) i32
```

### `StyleChooser`

Holds a menu button that picks a paragraph style.

```foundation
struct StyleChooser
```

#### Fields

##### `Box`

Holds the chooser.

```foundation
Box sit.Box
```

#### Methods

##### `OnStyleSelected`

Calls a handler with the identifier and name of a style picked.

```foundation
fn OnStyleSelected(self, $handler fn(String, String) void) void
```

##### `SetCurrentStyle`

Shows the name of the style with an identifier.

```foundation
fn SetCurrentStyle(self, id String) void
```

### `SwipeAction`

An action shown by a swipeable row and its context menu.

```foundation
struct SwipeAction
```

#### Methods

##### `Activate`

```foundation
fn Activate(self) void
```

##### `IconName`

```foundation
fn IconName(self) String
```

##### `Label`

```foundation
fn Label(self) String
```

##### `OnActivated`

```foundation
fn OnActivated(self, $handler fn() void) void
```

##### `Style`

```foundation
fn Style(self) SwipeStyle
```

### `SwipeNavigation`

Wraps content so a two finger horizontal swipe goes back or forward,
with an arrow that grows from the edge as the swipe goes on.

```foundation
struct SwipeNavigation
```

#### Fields

##### `Root`

Holds the wrapper.

```foundation
Root sit.Box
```

#### Methods

##### `OnBack`

Runs a handler when a swipe goes back.

```foundation
fn OnBack(self, $handler fn() void) void
```

##### `OnForward`

Runs a handler when a swipe goes forward.

```foundation
fn OnForward(self, $handler fn() void) void
```

##### `SetCanGoBack`

Lets the swipe go back.

```foundation
fn SetCanGoBack(self, can bool) void
```

##### `SetCanGoForward`

Lets the swipe go forward.

```foundation
fn SetCanGoForward(self, can bool) void
```

### `SwitchMotion`

```foundation
struct SwitchMotion
```

#### Fields

##### `Target`

Holds the switch.

```foundation
Target sit.Switch
```

#### Methods

##### `Lens`

Returns how much the lens is shown, from 0 to 1.

```foundation
fn Lens(self) f64
```

##### `Position`

Returns where the knob is, 0 off and 1 on.

```foundation
fn Position(self) f64
```

##### `Press`

Swells or settles the knob as a press starts or ends.

```foundation
fn Press(self, pressed bool) void
```

### `SwitchRow`

Holds a row with a switch; clicking anywhere on the row toggles it.

```foundation
struct SwitchRow
```

#### Fields

##### `Action`

Holds the row.

```foundation
Action ActionRow
```

##### `Switch`

Holds the switch, for binding it to a setting.

```foundation
Switch sit.Switch
```

#### Methods

##### `Active`

Tells whether the switch is on.

```foundation
fn Active(self) bool
```

##### `AsWidget`

```foundation
fn AsWidget(self) sit.WidgetRef
```

##### `GetActive`

```foundation
fn GetActive(self) bool
```

##### `OnActiveChanged`

```foundation
fn OnActiveChanged(self, $handler fn() void) void
```

##### `SetActive`

Turns the switch on or off.

```foundation
fn SetActive(self, active bool) void
```

### `Switcher`

Holds a row of options with a springing pill under the current one;
it can follow the pages of a stack.

```foundation
struct Switcher
```

#### Fields

##### `Root`

Holds the widget to place.

```foundation
Root sit.WidgetRef
```

#### Methods

##### `Active`

Returns the current option, or an empty text.

```foundation
fn Active(self) String
```

##### `AddOption`

Adds an option.

```foundation
fn AddOption(self, name String, label String) void
```

##### `Clone`

Another handle on the same switcher.

```foundation
fn Clone(self) Switcher
```

##### `IsOptionVisible`

Tells whether an option exists and shows.

```foundation
fn IsOptionVisible(self, name String) bool
```

##### `OnSelected`

Runs a handler with the name of an option the user picks when no
stack drives the switcher.

```foundation
fn OnSelected(self, $handler fn(String) void) void
```

##### `RemoveOption`

Removes an option.

```foundation
fn RemoveOption(self, name String) void
```

##### `SetActive`

Makes an option current.

```foundation
fn SetActive(self, name String) void
```

##### `SetOptionLabel`

Changes the label of an option.

```foundation
fn SetOptionLabel(self, name String, label String) void
```

##### `SetOptionVisible`

Shows or hides an option; hiding the current one moves to the
next visible option.

```foundation
fn SetOptionVisible(self, name String, visible bool) void
```

##### `SetStack`

Follows the pages of a stack: one option per page, named and
titled after it.

```foundation
fn SetStack(self, stack sit.Stack) void
```

### `TabBar`

Holds a row of tabs that mirrors the pages of a notebook.

```foundation
struct TabBar
```

#### Fields

##### `Box`

Holds the bar.

```foundation
Box sit.Box
```

### `TabButton`

Holds a tab inside a tab bar: an ellipsized label and a close button.

```foundation
struct TabButton
```

#### Fields

##### `Box`

Holds the tab.

```foundation
Box sit.Box
```

#### Methods

##### `OnClicked`

Runs a handler when the tab is picked.

```foundation
fn OnClicked(self, $handler fn() void) void
```

##### `OnCloseClicked`

Runs a handler when the close button is pressed.

```foundation
fn OnCloseClicked(self, $handler fn() void) void
```

##### `Page`

Returns the page the tab stands for.

```foundation
fn Page(self) sit.WidgetRef
```

##### `SetActive`

Marks the tab as the active one.

```foundation
fn SetActive(self, active bool) void
```

##### `SetLabel`

Changes the label.

```foundation
fn SetLabel(self, text String) void
```

##### `SetSingleMode`

Hides the close button and drops the active look for a lone tab.

```foundation
fn SetSingleMode(self, single bool) void
```

### `TabContainer`

Holds pages under a tab bar that appears once two or more pages exist.

```foundation
struct TabContainer
```

#### Fields

##### `Box`

Holds the container.

```foundation
Box sit.Box
```

##### `TabScroll`

Holds the scroller around the tab bar.

```foundation
TabScroll sit.ScrolledWindow
```

##### `TabBar`

Holds the tab bar.

```foundation
TabBar TabBar
```

##### `Notebook`

Holds the notebook with its own tabs hidden.

```foundation
Notebook sit.Notebook
```

#### Methods

##### `AddTab`

Adds a page with a title.

```foundation
fn AddTab(self, content sit.Widget, title String) void
```

##### `CurrentPage`

Returns the page shown.

```foundation
fn CurrentPage(self) Option<sit.WidgetRef>
```

##### `OnPageAdded`

Runs a handler when a page is added.

```foundation
fn OnPageAdded(self, $handler fn(sit.WidgetRef, u32) void) void
```

##### `OnPageRemoved`

Runs a handler when a page is removed.

```foundation
fn OnPageRemoved(self, $handler fn(sit.WidgetRef, u32) void) void
```

##### `OnSwitchPage`

Runs a handler after the shown page changes.

```foundation
fn OnSwitchPage(self, $handler fn(sit.WidgetRef, u32) void) void
```

##### `PageCount`

Returns the number of pages.

```foundation
fn PageCount(self) i32
```

##### `RemoveTab`

Removes the page holding a widget.

```foundation
fn RemoveTab(self, content sit.Widget) void
```

##### `SetTabTitle`

Changes the title of the page holding a widget.

```foundation
fn SetTabTitle(self, content sit.Widget, title String) void
```

### `TerminalTheme`

Describes the colours of a terminal: background, text and the sixteen
palette entries, each as a #rrggbb string.

```foundation
struct TerminalTheme
```

#### Fields

##### `Id`

Identifies the theme in settings, such as "nord".

```foundation
Id String
```

##### `Name`

Names the theme for people.

```foundation
Name String
```

##### `Background`

Holds the background colour.

```foundation
Background String
```

##### `Foreground`

Holds the text colour.

```foundation
Foreground String
```

##### `Palette`

Holds the sixteen palette colours in order.

```foundation
Palette texts.List
```

#### Methods

##### `PaletteValue`

Returns a palette entry as a 0xRRGGBB number.

```foundation
fn PaletteValue(self, index i32) u32
```

### `TextSelected`

The selection of a text: its two ends in order and whether anything is selected.

```foundation
struct TextSelected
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

##### `Any`

```foundation
Any bool
```

### `ThemeModeWatch`

Disconnects its handler when dropped.

```foundation
struct ThemeModeWatch
```

### `ThemePreview`

Holds a small drawing of the desktop in a light or dark shell with a
light or dark app window, tinted with an accent colour.

```foundation
struct ThemePreview
```

#### Fields

##### `Widget`

Holds the drawing area.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `AppDark`

Tells whether the app window is drawn dark.

```foundation
fn AppDark(self) bool
```

##### `SetAccentHex`

Changes the accent colour, such as "#3584e4"; an invalid colour is
ignored.

```foundation
fn SetAccentHex(self, hex String) void
```

##### `SetAppDark`

Draws the app window dark or light.

```foundation
fn SetAppDark(self, dark bool) void
```

##### `SetShellDark`

Draws the shell dark or light.

```foundation
fn SetShellDark(self, dark bool) void
```

##### `ShellDark`

Tells whether the shell is drawn dark.

```foundation
fn ShellDark(self) bool
```

### `ThemeWatch`

Watches the display theme and posts application messages when the look changes.

```foundation
struct ThemeWatch
```

#### Methods

##### `Accent`

```foundation
fn Accent(self) String
```

##### `AppDark`

```foundation
fn AppDark(self) bool
```

##### `FollowScheme`

```foundation
fn FollowScheme(self) void
```

##### `FollowShellTone`

```foundation
fn FollowShellTone(self) void
```

##### `ForceAccent`

```foundation
fn ForceAccent(self, hex String) void
```

##### `ForceScheme`

```foundation
fn ForceScheme(self, dark bool) void
```

##### `NotifyChanges`

```foundation
fn NotifyChanges(self, code u64) void
```

### `TileCache`

```foundation
struct TileCache
```

#### Methods

##### `Invalidate`

```foundation
fn Invalidate(self) void
```

##### `InvalidateArea`

```foundation
fn InvalidateArea(self, x f64, y f64, width f64, height f64) void
```

##### `MaxTiles`

```foundation
fn MaxTiles(self) i32
```

##### `RenderedLastFrame`

```foundation
fn RenderedLastFrame(self) i32
```

##### `ReusedLastFrame`

```foundation
fn ReusedLastFrame(self) i32
```

##### `SetMaxTiles`

```foundation
fn SetMaxTiles(self, count i32) void
```

##### `Snapshot`

Draws the visible rectangle, rendering a tile only when it is missing.

```foundation
fn Snapshot(self, snapshot Snapshot, widget sit.Widget, viewport Bounds, contentX f64, contentY f64, draw fn(sit.Canvas, f64, f64, f64, f64) void) void
```

##### `TileSize`

```foundation
fn TileSize(self) i32
```

### `TileRect`

The area of a tile as fractions of the whole layout.

```foundation
struct TileRect
```

#### Fields

##### `X`

```foundation
X f64
```

##### `Y`

```foundation
Y f64
```

##### `Width`

```foundation
Width f64
```

##### `Height`

```foundation
Height f64
```

### `TileTree`

Splits an area among tiles, as a binary tree of side by side and
stacked splits. A tree is a value: changing it returns nothing and
edits it in place.

```foundation
struct TileTree
```

#### Methods

##### `Add`

Adds a tile after the last one, alternating side by side and
stacked splits.

```foundation
fn Add(&self, id String) void
```

##### `Clone`

The same tree, to change it apart.

```foundation
fn Clone(self) TileTree
```

##### `Contains`

Tells whether a tile is in the tree.

```foundation
fn Contains(self, id String) bool
```

##### `Count`

Counts the tiles of the subtree that starts at a node.

```foundation
fn Count(self, node i32) i32
```

##### `Find`

Finds the node of a tile, or -1.

```foundation
fn Find(self, id String) i32
```

##### `First`

Returns the first child of a split node.

```foundation
fn First(self, node i32) i32
```

##### `Geometry`

The area of a tile, none when it is not in the tree.

```foundation
fn Geometry(self, id String) Option<TileRect>
```

##### `Horizontal`

Tells whether a split node is side by side.

```foundation
fn Horizontal(self, node i32) bool
```

##### `IsEmpty`

Tells whether the tree has no tile.

```foundation
fn IsEmpty(self) bool
```

##### `IsTile`

Tells whether a node is a tile.

```foundation
fn IsTile(self, node i32) bool
```

##### `Len`

Counts the tiles.

```foundation
fn Len(self) i32
```

##### `Move`

Moves a tile beside another one.

```foundation
fn Move(&self, id String, target String, zone TileZone) bool
```

##### `Neighbor`

The nearest tile in a direction, or an empty text.

```foundation
fn Neighbor(self, id String, direction TileDirection) String
```

##### `Nodes`

Returns the node list, for saving the tree.

```foundation
fn Nodes(self) texts.List
```

##### `Ratio`

Returns the share of the first child of a split node.

```foundation
fn Ratio(self, node i32) f64
```

##### `Remove`

Takes a tile out; its sibling takes the place of their split.

```foundation
fn Remove(&self, id String) bool
```

##### `Second`

Returns the second child of a split node.

```foundation
fn Second(self, node i32) i32
```

##### `SetRatio`

Changes the share of the first child of a split node.

```foundation
fn SetRatio(&self, node i32, ratio f64) void
```

##### `Span`

Counts the nodes of the subtree that starts at a node.

```foundation
fn Span(self, node i32) i32
```

##### `Split`

Puts a tile beside another one; without that one, the whole tree
is split. Returns false for the centre or a tile already present.

```foundation
fn Split(&self, target String, id String, zone TileZone) bool
```

##### `Swap`

Swaps the places of two tiles.

```foundation
fn Swap(&self, first String, second String) bool
```

##### `Tile`

Returns the id of a tile node.

```foundation
fn Tile(self, node i32) String
```

##### `Tiles`

Lists the tile ids in order.

```foundation
fn Tiles(self) texts.List
```

### `TimePicker`

A compact HH:MM time picker: two zero-padded fields with stacked
steppers, separated by a colon. Hours wrap 0-23 and minutes 0-59.

```foundation
struct TimePicker
```

#### Fields

##### `Root`

Holds the picker.

```foundation
Root sit.Box
```

#### Methods

##### `AsWidget`

Returns the underlying widget reference.

```foundation
fn AsWidget(self) sit.WidgetRef
```

##### `Hour`

Returns the hour.

```foundation
fn Hour(self) i32
```

##### `Minute`

Returns the minute.

```foundation
fn Minute(self) i32
```

##### `OnChanged`

Adds a handler run when the user changes the hour or minute.

```foundation
fn OnChanged(self, $handler fn() void) void
```

##### `SetHour`

Sets the hour.

```foundation
fn SetHour(self, hour i32) void
```

##### `SetMinute`

Sets the minute.

```foundation
fn SetMinute(self, minute i32) void
```

##### `SetTime`

Sets the time from "HH:MM"; other text is ignored.

```foundation
fn SetTime(self, value String) void
```

##### `Time`

Returns the time as a zero-padded "HH:MM".

```foundation
fn Time(self) String
```

### `Toast`

Says one thing that just happened, with an optional action.

```foundation
struct Toast
```

Implements: `col.Cloner<Toast>`.

#### Fields

##### `Title`

The message.

```foundation
Title String
```

##### `Action`

The label of the action button, or empty for none.

```foundation
Action String
```

##### `ActionCode`

The code posted when the action is pressed.

```foundation
ActionCode u64
```

##### `Seconds`

How many seconds the toast stays up.

```foundation
Seconds u32
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) Toast
```

### `ToastBar`

Shows toasts one at a time at the bottom of a window.

Put Root over the content with an overlay. The application passes the
bar every message whose code is between the base code and the base code
plus ToastCodeCount.

```foundation
struct ToastBar
```

#### Fields

##### `Root`

The bar to place over the content.

```foundation
Root sit.Box
```

#### Methods

##### `Dismiss`

Hides the toast on screen and shows the next one.

```foundation
fn Dismiss(&self) void
```

##### `Handle`

Handles a message for the bar; reports whether it belonged here.

```foundation
fn Handle(&self, code u64) bool
```

##### `Show`

Shows a toast, after the ones already waiting.

```foundation
fn Show(&self, $toast Toast) void
```

### `ToastHost`

Shows toasts over a widget, one at a time, with a fade and slide.
Toasts added while one shows wait in a queue. Screen readers announce
each toast when it appears.

```foundation
struct ToastHost
```

#### Fields

##### `Slot`

Holds the slot to lay over the content, such as in an overlay.

```foundation
Slot sit.WidgetRef
```

#### Methods

##### `Add`

Shows a toast, or queues it while another one shows.

```foundation
fn Add(self, toast Toast) void
```

##### `Dismiss`

Removes the toast on screen and shows the next one.

```foundation
fn Dismiss(self) void
```

### `ToastOverlay`

Holds a widget with a toast host over it, for toasts over one area
such as a pane of a split view.

```foundation
struct ToastOverlay
```

#### Fields

##### `Root`

Holds the overlay.

```foundation
Root sit.Overlay
```

#### Methods

##### `AddToast`

Shows a toast, or queues it while another one shows.

```foundation
fn AddToast(self, toast Toast) void
```

##### `DismissToast`

Removes the toast on screen and shows the next one.

```foundation
fn DismissToast(self) void
```

##### `SetChild`

Places the widget the toasts show over.

```foundation
fn SetChild(self, child Option<sit.WidgetRef>) void
```

### `ToggleAction`

Holds an action with an on or off state, such as fullscreen.

```foundation
struct ToggleAction
```

#### Fields

##### `Native`

```foundation
Native sit.SimpleAction
```

#### Methods

##### `SetState`

```foundation
fn SetState(self, active bool) void
```

### `ToolBar`

Holds the toolbar of a window: a leading area, a centred title and a
trailing area with the window controls.

```foundation
struct ToolBar
```

#### Fields

##### `Box`

Holds the bar.

```foundation
Box sit.Box
```

##### `TitleLabel`

Holds the title.

```foundation
TitleLabel sit.Label
```

##### `StartBox`

Holds the leading area.

```foundation
StartBox sit.Box
```

##### `EndBox`

Holds the trailing area.

```foundation
EndBox sit.Box
```

##### `MinimizeButton`

Holds the minimize button, hidden by default.

```foundation
MinimizeButton sit.Button
```

##### `MaximizeButton`

Holds the maximize button, hidden by default.

```foundation
MaximizeButton sit.Button
```

##### `CloseButton`

Holds the close button.

```foundation
CloseButton sit.Button
```

#### Methods

##### `EnableWindowControls`

Shows the minimize and maximize controls that the button layout
preference asks for, and follows its changes.

```foundation
fn EnableWindowControls(self) void
```

##### `Height`

Returns the height of the bar.

```foundation
fn Height(self) i32
```

##### `IsStatic`

Tells whether the bar sits in the layout or floats over content.

```foundation
fn IsStatic(self) bool
```

##### `OnIsStaticChanged`

Runs a handler when the bar moves in or out of the layout.

```foundation
fn OnIsStaticChanged(self, $handler fn() void) void
```

##### `PackEnd`

Adds a widget to the trailing area, before the window controls.

```foundation
fn PackEnd(self, widget sit.Widget) void
```

##### `PackStart`

Adds a widget to the leading area.

```foundation
fn PackStart(self, widget sit.Widget) void
```

##### `SetIsStatic`

Puts the bar in the layout, or floats it over the content.

```foundation
fn SetIsStatic(self, value bool) void
```

##### `SetSsdMode`

Turns the bar into the strip under server-side decorations.

```foundation
fn SetSsdMode(self, enabled bool) void
```

##### `SetTitle`

Shows a title in the centre.

```foundation
fn SetTitle(self, title String) void
```

##### `SetTitleWidget`

Puts a widget in place of the title, or the title back when none.

```foundation
fn SetTitleWidget(self, widget Option<sit.WidgetRef>) void
```

### `ToolPalette`

Holds a floating palette of tools in a grid of one or more columns,
with an optional footer under a separator.

```foundation
struct ToolPalette
```

#### Fields

##### `Box`

Holds the palette.

```foundation
Box sit.Box
```

#### Methods

##### `AddSeparator`

Adds a line between groups of tools.

```foundation
fn AddSeparator(self) void
```

##### `AddTool`

Adds a tool button the caller manages.

```foundation
fn AddTool(self, iconName String, tooltip String) sit.ToggleButton
```

##### `AddToolId`

Adds a tool that stays selected until another one is picked.

```foundation
fn AddToolId(self, id String, iconName String, label String) sit.ToggleButton
```

##### `AppendFooter`

Adds a widget under the tools.

```foundation
fn AppendFooter(self, widget sit.Widget) void
```

##### `Inset`

Keeps the palette clear of an edge of the given size.

```foundation
fn Inset(self, edge i32) void
```

##### `OnToolSelected`

Runs a handler when a tool added by id is picked.

```foundation
fn OnToolSelected(self, $handler fn(String) void) void
```

##### `RowsFor`

Returns how many rows the tools need in a number of columns.

```foundation
fn RowsFor(self, columns i32) i32
```

##### `SetActive`

Selects a tool without telling the handlers.

```foundation
fn SetActive(self, id String) void
```

##### `SetColumns`

Lays the tools out in a number of columns.

```foundation
fn SetColumns(self, columns i32) void
```

##### `SetTooltip`

Changes the tooltip and the spoken label of a tool.

```foundation
fn SetTooltip(self, id String, tooltip String, label String) void
```

### `TvTextKeys`

Connects the remote control to the screen keyboard for one window.

```foundation
struct TvTextKeys
```

#### Methods

##### `Dispose`

```foundation
fn Dispose(self) void
```

##### `Key`

```foundation
fn Key(self, window sit.Window, keyval u32) bool
```

##### `Release`

```foundation
fn Release(self) void
```

### `Variant`

A serialized D-Bus or settings value.

```foundation
struct Variant
```

#### Methods

##### `At`

```foundation
fn At(self, index i32) Variant
```

##### `Bool`

```foundation
fn Bool(self) bool
```

##### `Byte`

```foundation
fn Byte(self) u8
```

##### `ByteText`

```foundation
fn ByteText(self) String
```

##### `Copy`

```foundation
fn Copy(self) Variant
```

##### `DataAsBytes`

g_variant_get_data_as_bytes: the serialized form, the raw elements of an array of fixed-size items.

```foundation
fn DataAsBytes(self) own bytes.Bytes
```

##### `Double`

```foundation
fn Double(self) f64
```

##### `Equal`

```foundation
fn Equal(self, other Variant) bool
```

##### `Handle`

```foundation
fn Handle(self) i32
```

##### `Int16`

```foundation
fn Int16(self) i16
```

##### `Int32`

```foundation
fn Int32(self) i32
```

##### `Int64`

```foundation
fn Int64(self) i64
```

##### `Is`

```foundation
fn Is(self, kind String) bool
```

##### `Len`

```foundation
fn Len(self) i32
```

##### `Lookup`

Looks up an entry of an "a{sv}" dictionary and unboxes it.

```foundation
fn Lookup(self, key String) Option<Variant>
```

##### `LookupBool`

Returns the boolean of a dictionary entry, or a fallback.

```foundation
fn LookupBool(self, key String, fallback bool) bool
```

##### `LookupText`

Returns the text of a dictionary entry, or a fallback.

```foundation
fn LookupText(self, key String, fallback String) String
```

##### `Print`

```foundation
fn Print(self) String
```

##### `PrintPlain`

```foundation
fn PrintPlain(self) String
```

##### `Strings`

Returns the strings of an "as" value.

```foundation
fn Strings(self) texts.List
```

##### `Text`

```foundation
fn Text(self) String
```

##### `TypeString`

```foundation
fn TypeString(self) String
```

##### `Uint16`

```foundation
fn Uint16(self) u16
```

##### `Uint32`

```foundation
fn Uint32(self) u32
```

##### `Uint64`

```foundation
fn Uint64(self) u64
```

##### `Unboxed`

```foundation
fn Unboxed(self) Variant
```

### `VariantBuilder`

```foundation
struct VariantBuilder
```

#### Methods

##### `Add`

```foundation
fn Add(&self, value Variant) void
```

##### `AddEntry`

```foundation
fn AddEntry(&self, key String, value Variant) void
```

##### `AddPlainEntry`

Adds an entry whose value is not boxed, for dictionaries of one value type.

```foundation
fn AddPlainEntry(&self, key String, value Variant) void
```

##### `End`

```foundation
fn End(&self) Variant
```

### `VelocityTracker`

Estimates a velocity from recent samples of a value, such as a finger
position, with a least-squares fit over the last 100 ms.

```foundation
struct VelocityTracker
```

#### Methods

##### `Add`

Adds a sample taken at a time in microseconds.

```foundation
fn Add(&self, time i64, value f64) void
```

##### `Reset`

Forgets every sample.

```foundation
fn Reset(&self) void
```

##### `Velocity`

Returns the estimated velocity in units per second.

```foundation
fn Velocity(self) f64
```

### `VpnConnection`

A single VPN connection exposed by a VpnProvider.

```foundation
struct VpnConnection
```

#### Fields

##### `IdValue`

```foundation
IdValue String
```

##### `DisplayNameValue`

```foundation
DisplayNameValue String
```

##### `StateValue`

```foundation
StateValue VpnState
```

##### `IconNameValue`

```foundation
IconNameValue String
```

##### `CanRemoveValue`

```foundation
CanRemoveValue bool
```

##### `OnActivate`

```foundation
OnActivate fn($fn(bool, String) void) void
```

##### `OnDeactivate`

```foundation
OnDeactivate fn($fn(bool, String) void) void
```

##### `OnRemove`

```foundation
OnRemove fn($fn(bool, String) void) void
```

#### Methods

##### `Activate`

```foundation
fn Activate(self, $done fn(bool, String) void) void
```

##### `CanRemove`

```foundation
fn CanRemove(self) bool
```

##### `Deactivate`

```foundation
fn Deactivate(self, $done fn(bool, String) void) void
```

##### `DisplayName`

```foundation
fn DisplayName(self) String
```

##### `IconName`

```foundation
fn IconName(self) String
```

##### `Id`

```foundation
fn Id(self) String
```

##### `Remove`

```foundation
fn Remove(self, $done fn(bool, String) void) void
```

##### `State`

```foundation
fn State(self) VpnState
```

### `VpnProvider`

A source of VPN connections shown in the Network settings page.

```foundation
struct VpnProvider
```

#### Fields

##### `IdValue`

```foundation
IdValue String
```

##### `DisplayNameValue`

```foundation
DisplayNameValue String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) VpnProvider
```

##### `Connections`

```foundation
fn Connections(self) col.Vec<VpnConnection>
```

##### `DisconnectActionResult`

```foundation
fn DisconnectActionResult(self, handlerId i32) void
```

##### `DisconnectChanged`

```foundation
fn DisconnectChanged(self, handlerId i32) void
```

##### `DisplayName`

```foundation
fn DisplayName(self) String
```

##### `EmitActionResult`

Reports how a connection action ended.

```foundation
fn EmitActionResult(self, success bool, message String) void
```

##### `EmitChanged`

Tells the settings that the connections or their state changed.

```foundation
fn EmitChanged(self) void
```

##### `Id`

```foundation
fn Id(self) String
```

##### `OnActionResult`

```foundation
fn OnActionResult(self, $handler fn(bool, String) void) i32
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn() void) i32
```

### `VpnProviderRegistry`

Global registry of VPN providers.

```foundation
struct VpnProviderRegistry
```

#### Methods

##### `Add`

VpnProviderRegistry.add.

```foundation
fn Add(self, provider VpnProvider) void
```

##### `List`

VpnProviderRegistry.list.

```foundation
fn List(self) col.Vec<VpnProvider>
```

##### `OnAdded`

VpnProviderRegistry.added.

```foundation
fn OnAdded(self, $handler fn(String) void) i32
```

##### `OnRemoved`

VpnProviderRegistry.removed.

```foundation
fn OnRemoved(self, $handler fn(String) void) i32
```

##### `Remove`

VpnProviderRegistry.remove.

```foundation
fn Remove(self, providerId String) void
```

### `Wake`

A signal that ends the waits of a worker from another thread; every clone is the same signal.

```foundation
struct Wake
```

#### Methods

##### `Clone`

Another handle on the same signal.

```foundation
fn Clone(self) Wake
```

##### `Raise`

Ends the running wait and every later one.

```foundation
fn Raise(self) void
```

##### `Raised`

Tells whether Raise was called.

```foundation
fn Raised(self) bool
```

### `WallpaperBrowseReply`

```foundation
struct WallpaperBrowseReply
```

#### Methods

##### `Reject`

```foundation
fn Reject(self, message String) void
```

##### `Resolve`

```foundation
fn Resolve(self, $result WallpaperProviderResult) void
```

##### `Share`

Another handle to the same reply, for the code that answers later.

```foundation
fn Share(self) WallpaperBrowseReply
```

### `WallpaperChoicesReply`

```foundation
struct WallpaperChoicesReply
```

#### Methods

##### `Reject`

```foundation
fn Reject(self, message String) void
```

##### `Resolve`

```foundation
fn Resolve(self, $choices col.Vec<WallpaperProviderChoice>) void
```

##### `SetDisplayName`

```foundation
fn SetDisplayName(self, name String) void
```

##### `Share`

Another handle to the same reply, for the code that answers later.

```foundation
fn Share(self) WallpaperChoicesReply
```

### `WallpaperHelperProvider`

```foundation
struct WallpaperHelperProvider
```

#### Fields

##### `Helper`

```foundation
Helper String
```

#### Methods

##### `Command`

```foundation
fn Command(self, argv texts.List, cancel Option<concurrent.Cancellation>, limitSeconds u32, forceRefresh bool, input Option<String>, $done fn(Result<String, String>) void) void
```

### `WallpaperImportReply`

```foundation
struct WallpaperImportReply
```

#### Methods

##### `Reject`

```foundation
fn Reject(self, message String) void
```

##### `Resolve`

```foundation
fn Resolve(self, imported String) void
```

##### `Share`

Another handle to the same reply, for the code that answers later.

```foundation
fn Share(self) WallpaperImportReply
```

### `WallpaperItem`

A single wallpaper offered by a WallpaperProvider, ready to display or
import.

```foundation
struct WallpaperItem
```

Implements: `col.Cloner<WallpaperItem>`.

#### Fields

##### `OwnerId`

Provider that owns the item.

```foundation
OwnerId String
```

##### `ProviderId`

Network or source provider identifier.

```foundation
ProviderId String
```

##### `Id`

Provider-scoped item identifier.

```foundation
Id String
```

##### `Name`

Display title of the wallpaper.

```foundation
Name String
```

##### `Author`

Author or copyright credit.

```foundation
Author String
```

##### `License`

License name or summary.

```foundation
License String
```

##### `Preview`

Remote preview URL, when served over the network.

```foundation
Preview String
```

##### `FullResUrl`

Full-resolution download URL, when available.

```foundation
FullResUrl String
```

##### `Attribution`

Pre-formatted attribution text.

```foundation
Attribution String
```

##### `PageUrl`

Detail page URL.

```foundation
PageUrl String
```

##### `CreatorUrl`

Creator profile URL.

```foundation
CreatorUrl String
```

##### `LicenseUrl`

License text URL.

```foundation
LicenseUrl String
```

##### `Width`

Pixel width, or zero when unknown.

```foundation
Width i32
```

##### `Height`

Pixel height, or zero when unknown.

```foundation
Height i32
```

##### `Tags`

Normalized tags associated with the item.

```foundation
Tags texts.List
```

##### `ThumbnailPath`

Local filesystem thumbnail path for local/Bing providers.

```foundation
ThumbnailPath String
```

##### `LocalPath`

Local image path applied directly with LocalWallpaperApply.

```foundation
LocalPath String
```

##### `Pinned`

Whether the item is pinned in the provider archive.

```foundation
Pinned bool
```

##### `Market`

Regional market code for Bing items.

```foundation
Market String
```

##### `ArchiveDate`

Archive date string for Bing items.

```foundation
ArchiveDate String
```

##### `BingImageId`

Bing image identifier when present.

```foundation
BingImageId String
```

#### Methods

##### `Clone`

Returns a copy of this wallpaper item.

```foundation
fn Clone(self) WallpaperItem
```

##### `Key`

Canonical identity key: "<provider_id>:<id>".

```foundation
fn Key(self) String
```

### `WallpaperOcsError`

Error returned when parsing untrusted wallpaper provider payloads.

```foundation
struct WallpaperOcsError
```

#### Fields

##### `Message`

Human-readable description of the parse or validation error.

```foundation
Message String
```

### `WallpaperProvider`

```foundation
struct WallpaperProvider
```

Implements: `col.Cloner<WallpaperProvider>`.

#### Methods

##### `Browse`

```foundation
fn Browse(self, choiceId String, query String, page i32, forceRefresh bool, cancel Option<concurrent.Cancellation>, $done fn(Result<WallpaperProviderResult, String>) void) void
```

##### `Choices`

```foundation
fn Choices(self, categoryIndex String, cancel Option<concurrent.Cancellation>, $done fn(Result<col.Vec<WallpaperProviderChoice>, String>) void) void
```

##### `Clone`

```foundation
fn Clone(self) WallpaperProvider
```

##### `DisplayName`

```foundation
fn DisplayName(self) String
```

##### `Id`

```foundation
fn Id(self) String
```

##### `ImportItem`

```foundation
fn ImportItem(self, item WallpaperItem, cancel Option<concurrent.Cancellation>, $done fn(Result<String, String>) void) void
```

##### `RequiresCredentials`

```foundation
fn RequiresCredentials(self) bool
```

##### `SameAs`

```foundation
fn SameAs(self, other WallpaperProvider) bool
```

##### `SupportsSearch`

```foundation
fn SupportsSearch(self) bool
```

### `WallpaperProviderChoice`

A single browsable category, market, or collection offered by a provider.

```foundation
struct WallpaperProviderChoice
```

Implements: `col.Cloner<WallpaperProviderChoice>`.

#### Fields

##### `Id`

Stable identifier for the choice.

```foundation
Id String
```

##### `Name`

Human-readable name shown in the UI.

```foundation
Name String
```

#### Methods

##### `Clone`

Returns a copy of this choice.

```foundation
fn Clone(self) WallpaperProviderChoice
```

### `WallpaperProviderRegistry`

```foundation
struct WallpaperProviderRegistry
```

#### Methods

##### `Add`

```foundation
fn Add(self, provider WallpaperProvider) void
```

##### `ConnectChanged`

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `Count`

```foundation
fn Count(self) i32
```

##### `DisconnectChanged`

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `List`

```foundation
fn List(self) col.Vec<WallpaperProvider>
```

##### `Lookup`

```foundation
fn Lookup(self, id String) Option<WallpaperProvider>
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn() void) void
```

##### `Remove`

```foundation
fn Remove(self, provider WallpaperProvider) void
```

### `WallpaperProviderResult`

Result of one WallpaperProvider.Browse call.

```foundation
struct WallpaperProviderResult
```

#### Fields

##### `Items`

Wallpapers returned for the requested page.

```foundation
Items col.Vec<WallpaperItem>
```

##### `PageCount`

Total number of pages available.

```foundation
PageCount i32
```

##### `Stale`

True when served from stale cached data.

```foundation
Stale bool
```

##### `Warning`

Optional non-fatal warning message.

```foundation
Warning String
```

### `WatchFaceFrame`

The local time, geometry and current inputs for a Foundation watch face.

```foundation
struct WatchFaceFrame
```

#### Fields

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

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

##### `Seconds`

```foundation
Seconds f64
```

##### `UnixTime`

```foundation
UnixTime i64
```

##### `Elapsed`

```foundation
Elapsed f64
```

##### `Battery`

```foundation
Battery f64
```

##### `Charging`

```foundation
Charging bool
```

##### `Notifications`

```foundation
Notifications u32
```

##### `Wallpaper`

```foundation
Wallpaper Option<sit.Texture>
```

#### Methods

##### `ColorValue`

```foundation
fn ColorValue(self, key String, fallback Color) Color
```

##### `Flag`

```foundation
fn Flag(self, key String, fallback bool) bool
```

##### `Value`

```foundation
fn Value(self, key String, fallback String) String
```

### `WatchFaceOption`

A setting offered by one watch face.

```foundation
struct WatchFaceOption
```

Implements: `col.Cloner<WatchFaceOption>`.

#### Fields

##### `Key`

Persistent key.

```foundation
Key String
```

##### `Label`

Translated title.

```foundation
Label String
```

##### `Kind`

Either choice, color or toggle.

```foundation
Kind String
```

##### `DefaultValue`

Default stored value.

```foundation
DefaultValue String
```

##### `Values`

Stored values in presentation order.

```foundation
Values texts.List
```

##### `Labels`

Display labels in the same order.

```foundation
Labels texts.List
```

#### Methods

##### `Clone`

Copies the option and its choices.

```foundation
fn Clone(self) WatchFaceOption
```

### `WatchFaceProvider`

One registered watch face.

```foundation
struct WatchFaceProvider
```

Implements: `col.Cloner<WatchFaceProvider>`.

#### Fields

##### `Id`

Stable watch face id.

```foundation
Id String
```

##### `Name`

Localized display name.

```foundation
Name String
```

##### `Options`

User-configurable settings.

```foundation
Options col.Vec<WatchFaceOption>
```

##### `External`

True when the provider came from a watch face manifest.

```foundation
External bool
```

#### Methods

##### `Clone`

Copies the face description.

```foundation
fn Clone(self) WatchFaceProvider
```

### `WebCalendarProvider`

Singularity.Calendar.WebCalendarProvider.

```foundation
struct WebCalendarProvider
```

#### Methods

##### `Color`

```foundation
fn Color(self) String
```

##### `Id`

```foundation
fn Id(self) String
```

##### `LastError`

WebCalendarProvider.last_error.

```foundation
fn LastError(self) String
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Provider`

```foundation
fn Provider(self) CalendarProvider
```

##### `Refresh`

WebCalendarProvider.refresh.

```foundation
fn Refresh(self) void
```

##### `RefreshThen`

Refresh that calls done once the download ended, at once when one is already running.

```foundation
fn RefreshThen(self, $done fn() void) void
```

##### `RememberVisibility`

WebCalendarProvider.remember_visibility.

```foundation
fn RememberVisibility(self) void
```

##### `SetColor`

WebCalendarProvider.set_color.

```foundation
fn SetColor(self, value String) void
```

##### `SetName`

WebCalendarProvider.set_name.

```foundation
fn SetName(self, value String) void
```

##### `Share`

```foundation
fn Share(self) WebCalendarProvider
```

##### `Unsubscribe`

WebCalendarProvider.unsubscribe.

```foundation
fn Unsubscribe(self, manager CalendarManager) void
```

##### `Url`

WebCalendarProvider.url.

```foundation
fn Url(self) String
```

### `WebSocket`

The client side of a WebSocket.

```foundation
struct WebSocket
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) WebSocket
```

##### `Close`

Closes the connection; its events are not told any more.

```foundation
fn Close(self) void
```

### `WebSocketEvents`

What happens on a WebSocket, told on the interface thread.

```foundation
struct WebSocketEvents
```

#### Fields

##### `Opened`

Tells whether the server accepted the connection.

```foundation
Opened fn(bool) void
```

##### `Received`

Gives each text message.

```foundation
Received fn(String) void
```

##### `Lost`

The connection ended without a call to Close.

```foundation
Lost fn() void
```

### `WelcomePage`

Holds a welcome page: the app icon, a title and a list of actions.

```foundation
struct WelcomePage
```

#### Fields

##### `Root`

Holds the page.

```foundation
Root sit.Box
```

#### Methods

##### `ActionCount`

Returns how many actions the page holds.

```foundation
fn ActionCount(self) i32
```

##### `ActionDescription`

Returns the description of the action at a position.

```foundation
fn ActionDescription(self, index i32) String
```

##### `ActionIconName`

Returns the icon name of the action at a position.

```foundation
fn ActionIconName(self, index i32) String
```

##### `ActionLabel`

Returns the title of the action at a position.

```foundation
fn ActionLabel(self, index i32) String
```

##### `ActionWidget`

Returns the row of the action at a position, or nothing.

```foundation
fn ActionWidget(self, index i32) Option<sit.WidgetRef>
```

##### `AddAction`

Adds an action with an icon, a title and a short description.

```foundation
fn AddAction(self, icon String, title String, description String, $handler fn() void) void
```

##### `AddActionWithCaption`

Adds an action with a caption dimmed at the right of its row, such as its keyboard shortcut.

```foundation
fn AddActionWithCaption(self, icon String, title String, description String, caption String, $handler fn() void) void
```

##### `ClearExtraWidget`

Takes the extra widget away.

```foundation
fn ClearExtraWidget(self) void
```

##### `IsSection`

Tells whether the page starts a section.

```foundation
fn IsSection(self) bool
```

##### `IsState`

Tells whether the page reports a state.

```foundation
fn IsState(self) bool
```

##### `OnCloseRequested`

Calls a handler when the Close button above the page is pressed.

```foundation
fn OnCloseRequested(self, $handler fn() void) void
```

##### `SetActionDescription`

Changes the description of the action at a position.

```foundation
fn SetActionDescription(self, index i32, description String) void
```

##### `SetCompact`

Lays the page out for a narrow column, such as the shell sidebar.

```foundation
fn SetCompact(self, compact bool) void
```

##### `SetEmbedded`

Lays the page out inside another scrolling view, such as a settings
page: it stops scrolling and reports the full height of its content.

```foundation
fn SetEmbedded(self, embedded bool) void
```

##### `SetExtraWidget`

Shows a widget beside the actions, or below them on a narrow page, in place of the one before.

```foundation
fn SetExtraWidget(self, widget sit.Widget) void
```

##### `SetIconName`

Shows an icon above the title.

```foundation
fn SetIconName(self, iconName String) void
```

##### `SetSection`

Marks the page as the start of a section inside the app rather than
the app's start screen.

```foundation
fn SetSection(self, section bool) void
```

##### `SetState`

Marks a section page as reporting a state, such as an empty list.

```foundation
fn SetState(self, state bool) void
```

##### `SetSubtitle`

Changes the line under the title; an empty text hides it.

```foundation
fn SetSubtitle(self, subtitle String) void
```

##### `SetTitle`

Changes the title.

```foundation
fn SetTitle(self, title String) void
```

##### `Title`

Returns the title of the page.

```foundation
fn Title(self) String
```

##### `TriggerAction`

Runs the action at a position, as if its row had been clicked.

```foundation
fn TriggerAction(self, index i32) void
```

### `WidgetNumbers`

```foundation
struct WidgetNumbers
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

### `WidgetSize`

Grid footprint of an OverviewWidget instance, measured in overview grid cells.

```foundation
struct WidgetSize
```

#### Fields

##### `W`

```foundation
W i32
```

##### `H`

```foundation
H i32
```

### `WindowForm`

```foundation
struct WindowForm
```

#### Methods

##### `Compat`

Tells whether the window is on a TV and its application is not
made for TV.

```foundation
fn Compat(self) bool
```

##### `HoldsFullscreen`

Tells whether the TV mode keeps the window fullscreen.

```foundation
fn HoldsFullscreen(self) bool
```

##### `Kind`

Returns the form factor of the output the window is on.

```foundation
fn Kind(self) FormFactorKind
```

##### `OnChanged`

Runs a handler with the previous form factor when it changes.

```foundation
fn OnChanged(self, $handler fn(FormFactorKind) void) void
```

##### `Release`

Stops following the form factor.

```foundation
fn Release(self) void
```

##### `Retarget`

Points the last remembered focus at a focus key, for pages that
rebuild their widgets.

```foundation
fn Retarget(self, key String) void
```

### `WorkerAnswer`

Carries the answer to a question a worker waits on.

```foundation
struct WorkerAnswer<T>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) WorkerAnswer<T>
```

##### `Give`

Lets the worker go on with value; only the first answer counts.

```foundation
fn Give(self, $value T) void
```

### `WorkerProgress`

Shows the progress of a worker on the thread of the interface, at most ten times a second.

```foundation
struct WorkerProgress
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) WorkerProgress
```

##### `Close`

Forgets the function that shows the progress; call it on the thread of the interface.

```foundation
fn Close(self) void
```

##### `Report`

Tells how far the work is; call it from the worker as often as needed.

```foundation
fn Report(self, done i64, total i64) void
```

### `WritableCalendarProvider`

Singularity.Calendar.WritableCalendarProvider.

```foundation
struct WritableCalendarProvider
```

#### Methods

##### `AddEvent`

```foundation
fn AddEvent(self, evt CalendarEvent) void
```

##### `DeleteEvent`

```foundation
fn DeleteEvent(self, id String) void
```

##### `ExportFile`

```foundation
fn ExportFile(self, path String, $done fn($Result<void, String>) void) void
```

##### `FindEvent`

```foundation
fn FindEvent(self, id String) Option<CalendarEvent>
```

##### `Provider`

```foundation
fn Provider(self) CalendarProvider
```

##### `UpdateEvent`

```foundation
fn UpdateEvent(self, evt CalendarEvent) void
```

## Contracts

### `Animatable`

Reads and writes numbers driven by an animation.

```foundation
contract Animatable
```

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

### `AppState`

The state of an application run by RunApp: how it starts, moves to another device, and answers the desktop.

```foundation
contract AppState<A>
```

Extends: `StartupBootable<A>`, `Migratable<A>`.

#### Methods

##### `CommandLine`

Turns a command line into a start-up request, or nothing when the arguments were dealt with here.

```foundation
fn CommandLine(&self, arguments texts.List, directory String) Option<StartupRequest>
```

##### `HasMigration`

Tells whether the application can move to another device.

```foundation
fn HasMigration(self) bool
```

##### `HasSearch`

Tells whether the application offers results to the desktop search.

```foundation
fn HasSearch(self) bool
```

##### `Message`

Handles a message posted with the emitter of the host.

```foundation
fn Message(&self, code u64, $item Option<EventItem>) void
```

##### `Search`

Answers one call of the desktop search.

```foundation
fn Search(&self, call SearchCall) void
```

##### `Shutdown`

Runs once when the application ends.

```foundation
fn Shutdown(&self) void
```

##### `Startup`

Adds the style, actions, menus, shortcuts and intents; runs once, before the first request.

```foundation
fn Startup(&self, host AppHost) void
```

### `Migratable`

Is implemented by the state of an app whose windows can move to
another device. WindowKind names what each window is, or returns ""
for a window that stays behind; RebuildWindow builds a window of a
kind from what SaveWindow kept, without presenting it.

```foundation
contract Migratable<A>
```

#### Methods

##### `MigrationFiles`

Lists the files the app has open, as portable paths.

```foundation
fn MigrationFiles(&self) texts.List
```

##### `MovedAway`

Runs once the app moved to another device and let go of its
windows; an app with nothing left to show ends here.

```foundation
fn MovedAway(&self) void
```

##### `PrepareMove`

Gets ready to move, or says why the app cannot move now.

```foundation
fn PrepareMove(&self) Result<void, MigrationError>
```

##### `RebuildFault`

Says why the window asked for last could not be built, when that
must stop the move; without a reason the other windows go on.

```foundation
fn RebuildFault(&self) Option<MigrationError>
```

##### `RebuildWindow`

Builds a window of a kind from saved data, or nothing.

```foundation
fn RebuildWindow(&self, kind String, data Variant) Option<sit.Window>
```

##### `ReleaseWindow`

Lets go of a window that is about to be destroyed.

```foundation
fn ReleaseWindow(&self, window sit.Window) void
```

##### `RestoreModel`

Puts back the data of the app before its windows are rebuilt.

```foundation
fn RestoreModel(&self, model Variant) Result<void, MigrationError>
```

##### `SaveModel`

Returns the data of the app that lives outside its windows.

```foundation
fn SaveModel(&self) Variant
```

##### `SaveWindow`

Returns what a window needs to be rebuilt on another device.

```foundation
fn SaveWindow(&self, window sit.Window) Variant
```

##### `WaitForContent`

Posts code once the app shows its content and returns true, or
returns false when it already does.

```foundation
fn WaitForContent(&self, code u64) bool
```

##### `WaitForWindow`

Posts code once a rebuilt window shows its content and returns
true, or returns false when it already does.

```foundation
fn WaitForWindow(&self, window sit.Window, code u64) bool
```

##### `WindowKind`

Names the kind of a window, or returns "" for one that stays.

```foundation
fn WindowKind(&self, window sit.Window) String
```

### `StartupBootable`

Is implemented by the state of an application that starts from a
plan. BuildPlan makes the plan for the first request, HandleRequest
receives every later request once the app is interactive, and
ShowStartupError shows an essential failure, usually by calling
ShowStartupErrorDialog.

```foundation
contract StartupBootable<A>
```

#### Methods

##### `BuildPlan`

Builds the start-up plan for the first request.

```foundation
fn BuildPlan(&self, $request StartupRequest) StartupPlan<A>
```

##### `HandleRequest`

Handles a request that comes once the app is interactive.

```foundation
fn HandleRequest(&self, $request StartupRequest) void
```

##### `ShowStartupError`

Shows that a task the app needs failed.

```foundation
fn ShowStartupError(&self, $window Option<sit.Window>, $entry StartupTask, $error StartupError) void
```

### `StartupBytesWork`

Makes the bytes of a cached task on a worker thread. A copy may run
more than once when a stored result cannot be used.

```foundation
contract StartupBytesWork<W>
```

#### Methods

##### `Clone`

Returns a separate copy of the work.

```foundation
fn Clone(self) W
```

##### `Produce`

Makes the bytes, stopping early once the token is cancelled.

```foundation
fn Produce(self, token concurrent.Cancellation) Result<own bytes.Bytes, StartupError>
```

## Enums

### `AccountProblemKind`

Why an account request did not get an answer.

```foundation
enum AccountProblemKind
```

#### Variants

##### `NeedsReauth`

The saved credentials were rejected.

```foundation
NeedsReauth
```

##### `Network`

The server could not be reached.

```foundation
Network
```

##### `Invalid`

The address is not valid.

```foundation
Invalid
```

##### `Protocol`

The server broke the protocol.

```foundation
Protocol
```

##### `Service`

The accounts service answered with an error.

```foundation
Service
```

### `AccountsCapability`

Singularity.Accounts.Capability.

```foundation
enum AccountsCapability
```

#### Variants

##### `Mail`

```foundation
Mail
```

##### `Calendar`

```foundation
Calendar
```

##### `Contacts`

```foundation
Contacts
```

##### `Tasks`

```foundation
Tasks
```

##### `Files`

```foundation
Files
```

##### `Notes`

```foundation
Notes
```

##### `Photos`

```foundation
Photos
```

##### `Music`

```foundation
Music
```

##### `Videos`

```foundation
Videos
```

##### `Chat`

```foundation
Chat
```

##### `Devices`

```foundation
Devices
```

### `AnimationState`

Tells where an animation is in its life.

```foundation
enum AnimationState
```

#### Variants

##### `Idle`

Has not started yet.

```foundation
Idle
```

##### `Paused`

Is suspended; Play resumes it.

```foundation
Paused
```

##### `Playing`

Is running.

```foundation
Playing
```

##### `Finished`

Has reached its final value.

```foundation
Finished
```

### `BackgroundEffectMode`

Picks what the compositor draws behind translucent surfaces.

```foundation
enum BackgroundEffectMode
```

#### Variants

##### `Disabled`

Draws nothing behind the surface.

```foundation
Disabled
```

##### `Glass`

Draws frosted glass.

```foundation
Glass
```

##### `Blur`

Draws a plain blur.

```foundation
Blur
```

##### `Liquid`

Draws refracting glass.

```foundation
Liquid
```

### `BannerStyle`

Says how a banner looks.

```foundation
enum BannerStyle
```

#### Variants

##### `Info`

Neutral information, such as working offline.

```foundation
Info
```

##### `Warning`

Something needs attention but the content still works.

```foundation
Warning
```

##### `Error`

Something failed, such as a server refusing a password.

```foundation
Error
```

### `BubbleKind`

Says what a bubble is, which decides how it gives way when the row is
too narrow.

```foundation
enum BubbleKind
```

#### Variants

##### `Button`

A button or menu button; moves into the more bubble.

```foundation
Button
```

##### `Search`

A search bubble; collapses to an icon.

```foundation
Search
```

##### `Switcher`

A view switcher; collapses to a bubble showing the current option.

```foundation
Switcher
```

##### `Label`

A status label; moves into the more bubble as a caption.

```foundation
Label
```

##### `Separator`

A separator between groups.

```foundation
Separator
```

##### `Other`

Any other widget; stays and gives up width.

```foundation
Other
```

### `CalendarProviderKind`

Which implementation stands behind a CalendarProvider.

```foundation
enum CalendarProviderKind
```

#### Variants

##### `Local`

```foundation
Local
```

##### `Web`

```foundation
Web
```

##### `Account`

```foundation
Account
```

##### `Other`

```foundation
Other
```

### `ChipBarStyle`

The looks of a ChipBar: a tinted bottom bar for tabs, or a bare compact row for filters.

```foundation
enum ChipBarStyle
```

#### Variants

##### `Bar`

```foundation
Bar
```

##### `Filter`

```foundation
Filter
```

### `ColorFormat`

Names a notation for writing a colour as text.

```foundation
enum ColorFormat
```

#### Variants

##### `Hex`

Writes #rrggbb, with alpha when the colour is translucent.

```foundation
Hex
```

##### `Rgb`

Writes rgb() or rgba() with bytes.

```foundation
Rgb
```

##### `Hsl`

Writes hsl() with degrees and percentages.

```foundation
Hsl
```

##### `Hsv`

Writes hsv() with degrees and percentages.

```foundation
Hsv
```

##### `Cmyk`

Writes cmyk() with percentages.

```foundation
Cmyk
```

##### `Lab`

Writes CIELAB lab().

```foundation
Lab
```

##### `Lch`

Writes CIE LCh lch().

```foundation
Lch
```

##### `Oklch`

Writes OKLCH oklch().

```foundation
Oklch
```

### `ColorMode`

Names how the desktop picks light and dark.

```foundation
enum ColorMode
```

#### Variants

##### `Dual`

Light apps on a dark shell.

```foundation
Dual
```

##### `Light`

Light everywhere.

```foundation
Light
```

##### `Dark`

Dark everywhere.

```foundation
Dark
```

### `ColorPickOutcome`

Tells how a colour pick through the desktop portal ended.

```foundation
enum ColorPickOutcome
```

#### Variants

##### `Picked`

A colour was picked.

```foundation
Picked
```

##### `Cancelled`

The user cancelled.

```foundation
Cancelled
```

##### `Unsupported`

The desktop portal is missing or cannot pick colours.

```foundation
Unsupported
```

##### `Refused`

The portal answered that the pick failed.

```foundation
Refused
```

##### `Missing`

The portal answered without a colour.

```foundation
Missing
```

##### `Invalid`

The portal answered with a colour that is not a number.

```foundation
Invalid
```

##### `Failed`

The call to the portal failed; the detail tells why.

```foundation
Failed
```

### `CommandStreams`

```foundation
enum CommandStreams
```

#### Variants

##### `Inherit`

```foundation
Inherit
```

##### `Quiet`

```foundation
Quiet
```

##### `QuietOutput`

```foundation
QuietOutput
```

##### `Capture`

```foundation
Capture
```

##### `Control`

```foundation
Control
```

##### `Pipe`

```foundation
Pipe
```

### `ConfirmActionStyle`

Colours the action button of a confirmation.

```foundation
enum ConfirmActionStyle
```

#### Variants

##### `Default`

A plain button.

```foundation
Default
```

##### `Suggested`

The action the user most likely wants.

```foundation
Suggested
```

##### `Destructive`

An action that loses data.

```foundation
Destructive
```

### `ConfirmResponse`

Tells which button closed a confirmation.

```foundation
enum ConfirmResponse
```

#### Variants

##### `Primary`

The main action.

```foundation
Primary
```

##### `Secondary`

The other action.

```foundation
Secondary
```

##### `Cancel`

Cancel, Escape or closing the window.

```foundation
Cancel
```

### `ConfirmationSuggestedAction`

Which button of a row confirmation is the suggested one.

```foundation
enum ConfirmationSuggestedAction
```

#### Variants

##### `Confirm`

The confirm button.

```foundation
Confirm
```

##### `Cancel`

The cancel button.

```foundation
Cancel
```

### `Curve`

Names the shared easing curves.

```foundation
enum Curve
```

#### Variants

##### `Linear`

Moves at a constant speed.

```foundation
Linear
```

##### `Standard`

Eases out, the default for most changes.

```foundation
Standard
```

##### `Enter`

Decelerates, for things that arrive.

```foundation
Enter
```

##### `Exit`

Accelerates, for things that leave.

```foundation
Exit
```

##### `Emphasized`

Overshoots softly, for emphasis.

```foundation
Emphasized
```

### `DriveCondition`

How a drive is doing, as the disk health service reports it.

```foundation
enum DriveCondition
```

#### Variants

##### `Unknown`

Holds no verdict yet.

```foundation
Unknown
```

##### `Good`

Holds a healthy drive.

```foundation
Good
```

##### `Watch`

Holds a drive with a few errors.

```foundation
Watch
```

##### `Worn`

Holds a worn drive.

```foundation
Worn
```

##### `Failing`

Holds a failing drive.

```foundation
Failing
```

### `Duration`

Names the shared motion durations.

```foundation
enum Duration
```

#### Variants

##### `Instant`

Takes no time.

```foundation
Instant
```

##### `Micro`

Takes 90 ms, for presses and toggles.

```foundation
Micro
```

##### `Small`

Takes 140 ms, for small state changes.

```foundation
Small
```

##### `Medium`

Takes 220 ms, the default.

```foundation
Medium
```

##### `Large`

Takes 320 ms, for larger surfaces.

```foundation
Large
```

##### `Page`

Takes 380 ms, for page changes.

```foundation
Page
```

##### `Scene`

Takes 600 ms, for whole-scene changes.

```foundation
Scene
```

### `Easing`

Names the easing of a timed animation.

```foundation
enum Easing
```

#### Variants

##### `Linear`

Moves at a constant speed.

```foundation
Linear
```

##### `EaseInQuad`

Starts slowly, quadratic.

```foundation
EaseInQuad
```

##### `EaseOutQuad`

Ends slowly, quadratic.

```foundation
EaseOutQuad
```

##### `EaseInOutQuad`

Starts and ends slowly, quadratic.

```foundation
EaseInOutQuad
```

##### `EaseInCubic`

Starts slowly, cubic.

```foundation
EaseInCubic
```

##### `EaseOutCubic`

Ends slowly, cubic.

```foundation
EaseOutCubic
```

##### `EaseInOutCubic`

Starts and ends slowly, cubic.

```foundation
EaseInOutCubic
```

##### `CubicBezier`

Follows the bezier set with SetBezier.

```foundation
CubicBezier
```

### `EventItem`

```foundation
enum EventItem
```

#### Variants

##### `Text`

```foundation
Text(String)
```

##### `Widget`

```foundation
Widget(widgetItem)
```

##### `File`

```foundation
File(String)
```

##### `CommandLine`

```foundation
CommandLine(commandLineItem)
```

##### `Request`

```foundation
Request(Call)
```

##### `Texture`

```foundation
Texture(sit.Texture)
```

### `FileEvent`

Tells what happened to a watched file.

```foundation
enum FileEvent
```

#### Variants

##### `Changed`

The contents changed.

```foundation
Changed
```

##### `ChangesDone`

A series of changes is done.

```foundation
ChangesDone
```

##### `Deleted`

The file was deleted.

```foundation
Deleted
```

##### `Created`

The file was created.

```foundation
Created
```

##### `AttributeChanged`

An attribute changed.

```foundation
AttributeChanged
```

##### `PreUnmount`

The file will be unmounted.

```foundation
PreUnmount
```

##### `Unmounted`

The file was unmounted.

```foundation
Unmounted
```

##### `Moved`

The file was moved; the other name is the destination.

```foundation
Moved
```

##### `Renamed`

The file was renamed inside the folder.

```foundation
Renamed
```

##### `MovedIn`

A file was moved into the folder.

```foundation
MovedIn
```

##### `MovedOut`

A file was moved out of the folder.

```foundation
MovedOut
```

### `FoldPosture`

Names how a foldable or convertible device is held.

```foundation
enum FoldPosture
```

#### Variants

##### `Unfoldable`

The device does not fold.

```foundation
Unfoldable
```

##### `Closed`

The device is shut.

```foundation
Closed
```

##### `HalfOpen`

The device is partly open, like a book being read.

```foundation
HalfOpen
```

##### `Flat`

The device is open flat.

```foundation
Flat
```

##### `Tent`

The device stands on its two halves.

```foundation
Tent
```

##### `FoldedBack`

The device is folded back on itself.

```foundation
FoldedBack
```

### `FormFactorKind`

Names the kind of device a screen belongs to.

```foundation
enum FormFactorKind
```

#### Variants

##### `Desktop`

A desktop or laptop screen.

```foundation
Desktop
```

##### `Tablet`

A tablet.

```foundation
Tablet
```

##### `Phone`

A phone.

```foundation
Phone
```

##### `Tv`

A television.

```foundation
Tv
```

##### `Watch`

A watch.

```foundation
Watch
```

##### `Car`

A car dashboard.

```foundation
Car
```

##### `Home`

A home hub.

```foundation
Home
```

### `GitFileState`

Tells what happened to a file in a repository.

```foundation
enum GitFileState
```

#### Methods

##### `Code`

Returns the number that saved windows carry for the state.

```foundation
fn Code(self) i32
```

#### Variants

##### `Untracked`

```foundation
Untracked
```

##### `Modified`

```foundation
Modified
```

##### `Added`

```foundation
Added
```

##### `Deleted`

```foundation
Deleted
```

##### `Renamed`

```foundation
Renamed
```

##### `Conflicted`

```foundation
Conflicted
```

##### `TypeChange`

```foundation
TypeChange
```

### `GlassMaterial`

Names how a glass surface looks.

```foundation
enum GlassMaterial
```

#### Variants

##### `Lens`

Bends what is behind it without blur, for small moving parts.

```foundation
Lens
```

##### `Frosted`

Blurs what is behind it, for panels.

```foundation
Frosted
```

### `GroupMode`

Tells how a group plays its children.

```foundation
enum GroupMode
```

#### Variants

##### `Parallel`

Plays every child at once and finishes with the last one.

```foundation
Parallel
```

##### `Sequence`

Plays the children one after the other.

```foundation
Sequence
```

### `InfoBarKind`

The kind of message of an info bar, which picks its style.

```foundation
enum InfoBarKind
```

#### Variants

##### `Info`

```foundation
Info
```

##### `Warning`

```foundation
Warning
```

##### `Question`

```foundation
Question
```

##### `Error`

```foundation
Error
```

##### `Other`

```foundation
Other
```

### `IntentFailure`

Says why an intent failed; the system agent reads the kind.

```foundation
enum IntentFailure
```

#### Variants

##### `Failed`

Something went wrong.

```foundation
Failed
```

##### `NotFound`

The thing asked for does not exist.

```foundation
NotFound
```

##### `InvalidArgument`

An argument is missing or wrong.

```foundation
InvalidArgument
```

##### `PermissionDenied`

The intent needs the confirmed variant.

```foundation
PermissionDenied
```

##### `Busy`

The thing is busy right now.

```foundation
Busy
```

##### `NotSupported`

The thing cannot do what was asked.

```foundation
NotSupported
```

##### `Exists`

The thing is there already.

```foundation
Exists
```

##### `HostUnreachable`

The other device cannot be reached now.

```foundation
HostUnreachable
```

##### `TimedOut`

It took too long.

```foundation
TimedOut
```

### `IntentRisk`

Says how much an intent can change.

```foundation
enum IntentRisk
```

#### Variants

##### `Read`

Only reads.

```foundation
Read
```

##### `Undoable`

Changes something the person can undo.

```foundation
Undoable
```

##### `Irreversible`

Changes something for good; the person confirms it first.

```foundation
Irreversible
```

### `LineChangeKind`

Tells how a run of lines changed.

```foundation
enum LineChangeKind
```

#### Variants

##### `Added`

```foundation
Added
```

##### `Modified`

```foundation
Modified
```

##### `Deleted`

```foundation
Deleted
```

### `MigrationFailure`

Says why an app state could not move.

```foundation
enum MigrationFailure
```

#### Variants

##### `Unsupported`

The app cannot move or receive state.

```foundation
Unsupported
```

##### `Invalid`

The state is not one this app can read.

```foundation
Invalid
```

##### `Failed`

Moving failed.

```foundation
Failed
```

### `NotificationPriority`

Says how urgent a notification of an application is.

```foundation
enum NotificationPriority
```

#### Variants

##### `Low`

```foundation
Low
```

##### `Normal`

```foundation
Normal
```

##### `High`

```foundation
High
```

##### `Urgent`

```foundation
Urgent
```

### `PageDirection`

Holds the way a page change moves.

```foundation
enum PageDirection
```

#### Variants

##### `Auto`

Follows the order of the pages.

```foundation
Auto
```

##### `Forward`

Moves on to a later page.

```foundation
Forward
```

##### `Back`

Moves back to an earlier page.

```foundation
Back
```

### `PortalProblem`

Why the desktop portal gave no screenshot and no camera.

```foundation
enum PortalProblem
```

#### Variants

##### `Unsupported`

The portal is missing, or does not offer the feature.

```foundation
Unsupported
```

##### `Cancelled`

The user closed the request.

```foundation
Cancelled
```

##### `Denied`

The system refused the call.

```foundation
Denied
```

##### `Refused`

The portal ended the request without a result.

```foundation
Refused
```

##### `Missing`

The portal answered without the file or the descriptor.

```foundation
Missing
```

##### `Failed`

The call failed with this message.

```foundation
Failed(String)
```

### `Preset`

Names the entrance and exit presets of Reveal and Conceal.

```foundation
enum Preset
```

#### Variants

##### `Fade`

Fades only.

```foundation
Fade
```

##### `FadeSlide`

Fades and slides up.

```foundation
FadeSlide
```

##### `ScaleFade`

Fades and grows.

```foundation
ScaleFade
```

### `Qos`

Says how urgent background work is. Interactive and user work always
start before utility work, and background work runs at idle CPU and
I/O priority.

```foundation
enum Qos
```

#### Variants

##### `Interactive`

Work the person is waiting on right now, such as a first frame.

```foundation
Interactive
```

##### `User`

Work that follows from something the person did.

```foundation
User
```

##### `Utility`

Work that may take a while, such as indexing.

```foundation
Utility
```

##### `Background`

Work nobody waits on, such as cache cleanup.

```foundation
Background
```

### `RecurrenceFrequency`

Singularity.Calendar.RecurrenceFrequency.

```foundation
enum RecurrenceFrequency
```

#### Variants

##### `None`

```foundation
None
```

##### `Daily`

```foundation
Daily
```

##### `Weekly`

```foundation
Weekly
```

##### `Monthly`

```foundation
Monthly
```

##### `Yearly`

```foundation
Yearly
```

### `ReducedMode`

Tells how an animation behaves while Reduced Motion is on.

```foundation
enum ReducedMode
```

#### Variants

##### `Jump`

Skips straight to the final value.

```foundation
Jump
```

##### `Shorten`

Plays a short linear change instead.

```foundation
Shorten
```

##### `Full`

Ignores Reduced Motion; only for motion the user drives directly.

```foundation
Full
```

### `SearchProviderKind`

SearchProviderKind: where a provider comes from, for the start delays of the search manager.

```foundation
enum SearchProviderKind
```

#### Variants

##### `Builtin`

```foundation
Builtin
```

##### `Remote`

```foundation
Remote
```

##### `Script`

```foundation
Script
```

##### `Plugin`

```foundation
Plugin
```

### `SearchResultPreviewKind`

SearchResultPreviewKind.

```foundation
enum SearchResultPreviewKind
```

#### Variants

##### `Color`

```foundation
Color
```

##### `Image`

```foundation
Image
```

##### `Icon`

```foundation
Icon
```

##### `Text`

```foundation
Text
```

### `SkeletonShape`

Names the outline of a loading placeholder.

```foundation
enum SkeletonShape
```

#### Variants

##### `Line`

A line of text.

```foundation
Line
```

##### `Block`

A rectangle with rounded corners.

```foundation
Block
```

##### `Circle`

A circle, such as an avatar.

```foundation
Circle
```

### `SparqlValueType`

TrackerSparqlValueType.

```foundation
enum SparqlValueType
```

#### Variants

##### `Unbound`

```foundation
Unbound
```

##### `Uri`

```foundation
Uri
```

##### `String`

```foundation
String
```

##### `Integer`

```foundation
Integer
```

##### `Double`

```foundation
Double
```

##### `Datetime`

```foundation
Datetime
```

##### `BlankNode`

```foundation
BlankNode
```

##### `Boolean`

```foundation
Boolean
```

### `Spring`

Names the shared springs.

```foundation
enum Spring
```

#### Variants

##### `Gentle`

Settles slowly without bouncing.

```foundation
Gentle
```

##### `Snappy`

Settles quickly, the default.

```foundation
Snappy
```

##### `Bouncy`

Bounces before settling.

```foundation
Bouncy
```

### `StartupCategory`

Says what part of start-up a task belongs to.

```foundation
enum StartupCategory
```

#### Methods

##### `Id`

Returns the name used in reports.

```foundation
fn Id(self) String
```

#### Variants

##### `Prepare`

Work that must finish before anything shows.

```foundation
Prepare
```

##### `Shell`

Work that builds the window shell.

```foundation
Shell
```

##### `Content`

Work that fills the window with content.

```foundation
Content
```

##### `Deferred`

Work that can wait until the window is in use.

```foundation
Deferred
```

### `StartupEvent`

Says what happened while start-up ran, in the order it happened.

```foundation
enum StartupEvent
```

#### Variants

##### `MilestoneReached`

A milestone was reached, at a time from the start of the process.

```foundation
MilestoneReached(StartupMilestoneAt)
```

##### `TaskFinished`

The task at a position finished, failed or was skipped.

```foundation
TaskFinished(i32)
```

##### `EssentialFailure`

The essential task at a position failed.

```foundation
EssentialFailure(i32)
```

##### `Settled`

Every task finished.

```foundation
Settled
```

### `StartupFailure`

Says what a failed task does to start-up.

```foundation
enum StartupFailure
```

#### Variants

##### `Essential`

Start-up fails and the app shows the error.

```foundation
Essential
```

##### `Recoverable`

Start-up goes on without the feature of the task.

```foundation
Recoverable
```

### `StartupMilestone`

Names a point of start-up that tasks reach together.

```foundation
enum StartupMilestone
```

#### Methods

##### `Id`

Returns the name used in reports.

```foundation
fn Id(self) String
```

##### `Rank`

Returns the order of the milestone, from 0 for ShellReady.

```foundation
fn Rank(self) i32
```

#### Variants

##### `ShellReady`

The window shell shows.

```foundation
ShellReady
```

##### `ContentReady`

The window shows its content.

```foundation
ContentReady
```

##### `Interactive`

The window answers input.

```foundation
Interactive
```

##### `Settled`

Every task finished.

```foundation
Settled
```

### `StartupPlacement`

Says where a task runs.

```foundation
enum StartupPlacement
```

#### Variants

##### `Main`

On the main thread, where it may touch widgets.

```foundation
Main
```

##### `Worker`

On a worker thread, returning what the main thread applies.

```foundation
Worker
```

### `StartupPlanKind`

Says how a plan was made.

```foundation
enum StartupPlanKind
```

#### Methods

##### `Id`

Returns the name used in reports.

```foundation
fn Id(self) String
```

#### Variants

##### `Structured`

The app declares its start-up as tasks.

```foundation
Structured
```

##### `LegacyWrapped`

The app activates in one step, wrapped as a single task.

```foundation
LegacyWrapped
```

### `StartupRequestKind`

Says what started the app.

```foundation
enum StartupRequestKind
```

#### Methods

##### `Id`

Returns the name used in reports.

```foundation
fn Id(self) String
```

#### Variants

##### `Activate`

The app was launched without files.

```foundation
Activate
```

##### `Open`

The app was asked to open files.

```foundation
Open
```

##### `Service`

Another program woke the app for a service, without a window.

```foundation
Service
```

### `StartupTaskState`

Says where a task stands.

```foundation
enum StartupTaskState
```

#### Methods

##### `Id`

Returns the name used in reports.

```foundation
fn Id(self) String
```

#### Variants

##### `Waiting`

The task waits for its dependencies.

```foundation
Waiting
```

##### `Running`

The task runs.

```foundation
Running
```

##### `Done`

The task finished.

```foundation
Done
```

##### `Failed`

The task failed.

```foundation
Failed
```

##### `Skipped`

The task did not run because a dependency or its feature is gone.

```foundation
Skipped
```

##### `Cancelled`

Start-up was cancelled before the task finished.

```foundation
Cancelled
```

### `StreamWait`

How a wait on a stream ended.

```foundation
enum StreamWait
```

#### Variants

##### `Ready`

```foundation
Ready
```

##### `TimedOut`

```foundation
TimedOut
```

##### `Woken`

```foundation
Woken
```

##### `Failed`

```foundation
Failed
```

### `SwipeEdge`

Names the side a swipe action shows on.

```foundation
enum SwipeEdge
```

#### Variants

##### `Leading`

The start of the row, revealed by swiping towards the end.

```foundation
Leading
```

##### `Trailing`

The end of the row, revealed by swiping towards the start.

```foundation
Trailing
```

### `SwipeStyle`

Names how a swipe action looks.

```foundation
enum SwipeStyle
```

#### Variants

##### `Neutral`

Plain.

```foundation
Neutral
```

##### `Accent`

In the accent color.

```foundation
Accent
```

##### `Warning`

As a warning.

```foundation
Warning
```

##### `Destructive`

As a destructive action.

```foundation
Destructive
```

### `TileDirection`

A direction to move between tiles.

```foundation
enum TileDirection
```

#### Variants

##### `Left`

```foundation
Left
```

##### `Right`

```foundation
Right
```

##### `Up`

```foundation
Up
```

##### `Down`

```foundation
Down
```

### `TileSnap`

Names the place a tiled window takes on its output.

```foundation
enum TileSnap
```

#### Variants

##### `None`

Leaves the window where it is.

```foundation
None
```

##### `Left`

Takes the left half.

```foundation
Left
```

##### `Right`

Takes the right half.

```foundation
Right
```

##### `Top`

Takes the top half.

```foundation
Top
```

##### `Bottom`

Takes the bottom half.

```foundation
Bottom
```

##### `TopLeft`

Takes the top left quarter.

```foundation
TopLeft
```

##### `TopRight`

Takes the top right quarter.

```foundation
TopRight
```

##### `BottomLeft`

Takes the bottom left quarter.

```foundation
BottomLeft
```

##### `BottomRight`

Takes the bottom right quarter.

```foundation
BottomRight
```

##### `Maximize`

Fills the output.

```foundation
Maximize
```

### `TileZone`

Names where a tile goes relative to another one.

```foundation
enum TileZone
```

#### Variants

##### `Left`

Places the tile on the left.

```foundation
Left
```

##### `Right`

Places the tile on the right.

```foundation
Right
```

##### `Top`

Places the tile above.

```foundation
Top
```

##### `Bottom`

Places the tile below.

```foundation
Bottom
```

##### `Center`

Stacks the tile on the other one.

```foundation
Center
```

### `ToolbarStyle`

Chooses how ribbon items show: icons, icons with labels, or labels.

```foundation
enum ToolbarStyle
```

#### Variants

##### `Compact`

```foundation
Compact
```

##### `Expanded`

```foundation
Expanded
```

##### `TextOnly`

```foundation
TextOnly
```

### `VpnState`

Link state of a VPN entry, normalized across providers.

```foundation
enum VpnState
```

#### Variants

##### `Disconnected`

```foundation
Disconnected
```

##### `Connecting`

```foundation
Connecting
```

##### `Connected`

```foundation
Connected
```

### `WatchFaceRefresh`

Determines which clock changes cause a custom face to redraw.

```foundation
enum WatchFaceRefresh
```

#### Variants

##### `Minute`

```foundation
Minute
```

##### `Second`

```foundation
Second
```

##### `Continuous`

```foundation
Continuous
```

## Functions

### `AcceleratorLabel`

Turns an accelerator such as "<Control>q" into a label such as "Ctrl+Q".

```foundation
fn AcceleratorLabel(accel String) String
```

### `AccentDarkForeground`

Returns the text colour that reads on a dark accent.

```foundation
fn AccentDarkForeground() String
```

### `AccentHexFor`

Maps a palette name or a #rrggbb value to the accent colour as #rrggbb.

```foundation
fn AccentHexFor(value String) String
```

### `AccessibilityBus`

Connects to the accessibility bus that the session bus announces. Blocks
for up to a second when nobody answers.

```foundation
fn AccessibilityBus() Result<Bus, String>
```

### `AccessibilityBusProblem`

Tells why the accessibility bus cannot be reached, or an empty text when
it can. Blocks for up to a second.

```foundation
fn AccessibilityBusProblem() String
```

### `AccountCryptSha512`

Computes a SHA-512 crypt(3) hash ($6$) for a setting such as "$6$salt$".

```foundation
fn AccountCryptSha512(password String, setting String) Option<String>
```

### `AccountPassword`

Prepares an AccountsService password with the platform crypt provider.

SAFETY: provider must implement crypt(3) and run on the calling thread.

```foundation
fn AccountPassword(password String, provider extern c fn(*const u8, *const u8) *const u8) Option<String>
```

### `AccountsCapabilityAll`

Capability.all.

```foundation
fn AccountsCapabilityAll() col.Vec<AccountsCapability>
```

### `AccountsCapabilityIconName`

Capability.icon_name.

```foundation
fn AccountsCapabilityIconName(cap AccountsCapability) String
```

### `AccountsCapabilityId`

Capability.to_id.

```foundation
fn AccountsCapabilityId(cap AccountsCapability) String
```

### `AccountsCapabilityLabel`

Capability.label.

```foundation
fn AccountsCapabilityLabel(cap AccountsCapability) String
```

### `AccountsCapabilityTryParse`

Capability.try_parse.

```foundation
fn AccountsCapabilityTryParse(id String) Option<AccountsCapability>
```

### `AccountsErrorNeedsReauth`

Singularity.Accounts.AccountsError.NEEDS_REAUTH from a D-Bus failure message.

```foundation
fn AccountsErrorNeedsReauth(problem String) bool
```

### `AccountsManagerBusName`

Singularity.Accounts.Manager.BUS_NAME.

```foundation
fn AccountsManagerBusName() String
```

### `AccountsManagerDefault`

Singularity.Accounts.Manager.get_default.

```foundation
fn AccountsManagerDefault() AccountsManager
```

### `AccountsManagerObjectPath`

Singularity.Accounts.Manager.OBJECT_PATH.

```foundation
fn AccountsManagerObjectPath() String
```

### `AccountsServiceInterface`

```foundation
fn AccountsServiceInterface() String
```

### `ActionEnabled`

Tells whether an action can be activated now.

```foundation
fn ActionEnabled(command sit.SimpleAction) bool
```

### `ActionGroupHas`

```foundation
fn ActionGroupHas(group sit.IsActionGroup, name String) bool
```

### `ActionGroupList`

```foundation
fn ActionGroupList(group sit.IsActionGroup) own collections.List<String>
```

### `ActionRowOf`

```foundation
fn ActionRowOf(widget sit.Widget) Option<ActionRow>
```

### `ActivateAppAction`

Activates an exported action, launching its application first when requested.

```foundation
fn ActivateAppAction(appId String, actionName String, parameter Option<Variant>, start bool) void
```

### `ActivateRemoteAction`

Activates an action an application exports on the session bus through
org.gtk.Actions, with an optional parameter; done gets whether the call
went through. The application starts through D-Bus activation when it
is not running.

```foundation
fn ActivateRemoteAction(name String, path String, actionName String, parameter Option<Variant>, limit i32, $done fn(bool) void) void
```

### `ActiveAnimationCount`

Returns how many animations are running.

```foundation
fn ActiveAnimationCount() u32
```

### `AddAppCss`

Adds a style sheet of the application, above the themes; none is returned without a display.

```foundation
fn AddAppCss(css String) Option<sit.CssProvider>
```

### `AddChoiceAction`

Posts the choice target as a text event when activated.

```foundation
fn AddChoiceAction(map sit.IsActionGroup, name String, choice String, emitter Emitter, code u64) ChoiceAction
```

### `AddFileToNote`

Attaches a file to a note and appends Markdown linking it. A {link} in
the Markdown is replaced by the link; without one the link goes on its
own line at the end.

```foundation
fn AddFileToNote(noteId String, newTitle String, path String, name String, markdown String, $done fn(Option<NoteRef>, String) void) void
```

### `AddIconSearchPath`

Adds an icon theme search path.

```foundation
fn AddIconSearchPath(path String) void
```

### `AddSourceColumn`

Adds a column beside the text; the drawing gets the line, its top, its height and the width of the column.

```foundation
fn AddSourceColumn(source SourceView, position i32, width i32, $draw fn(Snapshot, i32, i32, i32, i32) void) SourceGutterColumn
```

### `AddSourceCompletion`

Adds a source of proposals; the higher priority comes first. The answer may come later.

```foundation
fn AddSourceCompletion(source SourceView, id String, priority i32, $trigger fn(u32) bool, $populate fn(SourceCompletionRequest, $fn(col.Vec<SourceProposal>) void) void) void
```

### `AddSourceHover`

Adds a source of what is shown when the pointer rests on the text. It gets the place, the box to fill and a callback
to call, now or later, with whether it added anything.

```foundation
fn AddSourceHover(source SourceView, id String, $populate fn(sit.TextIter, sit.Box, $fn(bool) void) void) void
```

### `AddSourceMark`

Puts a mark of a category at a place of a buffer; it follows the text.

```foundation
fn AddSourceMark(buffer sit.TextBuffer, category String, at sit.TextIter) void
```

### `AddSourceSnippetCompletion`

Offers the snippets of the language of the text while typing.

```foundation
fn AddSourceSnippetCompletion(source SourceView) void
```

### `AddSourceWords`

Offers the words of some buffers while typing, once the typed word has the given number of characters.

```foundation
fn AddSourceWords(source SourceView, title String, minimum i32, buffers [sit.TextBuffer]) void
```

### `AddToNote`

Appends Markdown to a note, or to a new note with a title when the id is
empty. The handler gets the note, or nothing and the reason.

```foundation
fn AddToNote(noteId String, newTitle String, markdown String, $done fn(Option<NoteRef>, String) void) void
```

### `AddToggleAction`

Adds an action with an on or off state. Activating it posts a message.

```foundation
fn AddToggleAction(map sit.IsActionGroup, name String, active bool, emitter Emitter, code u64) ToggleAction
```

### `AddWindowAction`

Adds a command that posts a message when activated.

```foundation
fn AddWindowAction(map sit.IsActionGroup, name String, emitter Emitter, code u64) sit.SimpleAction
```

### `AddWindowBubbleIcon`

Adds an icon bubble to the window bubbles, running an action on click.

```foundation
fn AddWindowBubbleIcon(window AppWindow, iconName String, tooltip String, $handler fn() void) sit.Button
```

### `AddWindowControls`

Installs win.close and win.fullscreen and keeps the fullscreen action state in sync.

```foundation
fn AddWindowControls(window sit.ApplicationWindow) void
```

### `AdoptCommandStreams`

Treats connected descriptors as the output and input of a command that has no process here; they are closed with it.

```foundation
fn AdoptCommandStreams(output i32, input i32) CommandProcess
```

### `AdvanceDispatch`

Applies a completed job on the main thread.

```foundation
fn AdvanceDispatch(&queue Async<u8>) void
```

### `AdvanceMotion`

Moves the manual clock forward, in frames at hz or in one step when hz
is zero.

```foundation
fn AdvanceMotion(milliseconds u32, hz u32) void
```

### `AgentArguments`

Parses the arguments of an intent; anything but an object is empty.

```foundation
fn AgentArguments(call AgentCall) own json.Object
```

### `AgentBool`

Takes a true or false argument.

```foundation
fn AgentBool(&arguments json.Object, key String) bool
```

### `AgentCallOf`

Reads a call from the system agent that came with a message.

```foundation
fn AgentCallOf($item EventItem) AgentCall
```

### `AgentCardHandle`

The text a card module returns for the widget it made.

```foundation
fn AgentCardHandle(card Option<sit.WidgetRef>) String
```

### `AgentNumber`

Takes a whole number argument clamped between low and high.

```foundation
fn AgentNumber(&arguments json.Object, key String, fallback i64, low i64, high i64) i64
```

### `AgentPresenceColor`

The color that marks what Sinty AI does.

```foundation
fn AgentPresenceColor() String
```

### `AgentPresenceDefault`

Returns the presence of Sinty AI in this application.

```foundation
fn AgentPresenceDefault() AgentPresence
```

### `AgentPresenceId`

The id Sinty AI has in a live session.

```foundation
fn AgentPresenceId() String
```

### `AgentRaw`

Takes an argument as JSON text, or empty when it is missing.

```foundation
fn AgentRaw(&arguments json.Object, key String) String
```

### `AgentText`

Takes a text argument, or empty.

```foundation
fn AgentText(&arguments json.Object, key String) String
```

### `AllocateChild`

```foundation
fn AllocateChild(child sit.Widget, x i32, y i32, width i32, height i32) void
```

### `AllocateChildScaled`

```foundation
fn AllocateChildScaled(child sit.Widget, width i32, height i32, centerX f64, centerY f64, scale f64) void
```

### `AllocateChildShifted`

```foundation
fn AllocateChildShifted(child sit.Widget, x f64, y f64, width i32, height i32, baseline i32) void
```

### `Angle`

Returns the angle of a point from the x axis, in radians.

```foundation
fn Angle(y f64, x f64) f64
```

### `AnimationsEnabled`

Tells whether the toolkit runs animations at all.

```foundation
fn AnimationsEnabled() bool
```

### `AnswerConfirmDialog`

Answers the question a window asks, as if its button was pressed; does nothing for a window that asks none.

```foundation
fn AnswerConfirmDialog(window sit.Window, response ConfirmResponse) void
```

### `AppById`

Returns the installed application with a desktop id such as
dev.sinty.store.desktop, hidden ones included.

```foundation
fn AppById(id String) Option<gio.AppInfo>
```

### `AppDescription`

Returns the application description, or its name if no description is available.

```foundation
fn AppDescription(info gio.AppInfo) String
```

### `AppInstalled`

Tells whether an application with this id is installed.

```foundation
fn AppInstalled(appId String) bool
```

### `AppLookupFind`

Finds an installed application by its application id.

```foundation
fn AppLookupFind(appId String) Option<gio.AppInfo>
```

### `AppMenuDefault`

Returns the shared application menu state.

```foundation
fn AppMenuDefault() AppMenu
```

### `AppPluginBaseFolders`

The folders that hold the plugins of every app.

```foundation
fn AppPluginBaseFolders() texts.List
```

### `AppPluginCatalog`

Lists the plugins of every app.

```foundation
fn AppPluginCatalog() col.Vec<AppPlugin>
```

### `AppPluginEnabled`

Tells whether settings turn a plugin on; without settings only those shipped by apps are on.

```foundation
fn AppPluginEnabled(settings Option<gio.Settings>, plugin AppPlugin) bool
```

### `AppPluginFolders`

The folders searched for the plugins of one app.

```foundation
fn AppPluginFolders(name String) texts.List
```

### `AppPluginVariable`

The variable that adds plugin folders for an app, such as SINGULARITY_MUSIC_PLUGIN_PATH.

```foundation
fn AppPluginVariable(name String) String
```

### `AppSettingItemFromJson`

Reads one item of a settings descriptor.

```foundation
fn AppSettingItemFromJson(&object tree.Object) AppSettingItem
```

### `AppSettings`

Opens the settings of an application. When the schema is not
installed, a data/gschemas.compiled beside the executable is used, as
in a development build.

```foundation
fn AppSettings(schema String) Option<gio.Settings>
```

### `AppSettingsFor`

Returns the settings an item is stored in: its own schema at its path,
or the schema of the descriptor. Nothing when the schema is not
installed or lacks the key.

```foundation
fn AppSettingsFor(descriptor AppSettingsDescriptor, item AppSettingItem) Option<gio.Settings>
```

### `AppSettingsFromData`

Reads a settings descriptor from JSON text, or nothing when it is not
a JSON object.

```foundation
fn AppSettingsFromData(data String) Option<AppSettingsDescriptor>
```

### `AppSidebarOf`

Returns the application sidebar a widget represents.

```foundation
fn AppSidebarOf(widget sit.Widget) Option<AppSidebar>
```

### `AppWindowOf`

Returns the libsinty window associated with a native window.

```foundation
fn AppWindowOf(window sit.IsWindow) Option<AppWindow>
```

### `ApplicationAboutIcon`

Returns the icon name declared by an application for its About dialog.

```foundation
fn ApplicationAboutIcon(application Option<sit.Application>) String
```

### `ApplicationFormFactors`

Returns the form factors from the application's declaration or desktop entry.

```foundation
fn ApplicationFormFactors(application Option<sit.Application>) Option<texts.List>
```

### `ApplicationHandle`

Returns another handle on an application.

```foundation
fn ApplicationHandle(application Application) Application
```

### `ApplicationWindows`

Returns the windows of an application, the most recently focused first.

```foundation
fn ApplicationWindows(application sit.Application) col.Vec<sit.Window>
```

### `ApplyBackgroundEffect`

Sets the background effect of the surface of a widget over an area of
it, or over the whole surface when the area is empty.

```foundation
fn ApplyBackgroundEffect(widget sit.Widget, mode BackgroundEffectMode, x i32, y i32, width i32, height i32) void
```

### `ApplyBackgroundShapes`

Sets the background effect of a window behind the border boxes of some
of its widgets, with their CSS corners. Falls back to the whole surface
when the toolkit cannot shape the effect.

```foundation
fn ApplyBackgroundShapes(window sit.Widget, &shapes col.Vec<sit.WidgetRef>, mode BackgroundEffectMode) void
```

### `ApplyBubbleInset`

Keeps the top margin of a widget clear of the window bubbles.

```foundation
fn ApplyBubbleInset(widget sit.Widget, floating i32, classic i32) void
```

### `ApplyDefaultBubbleInset`

Keeps a widget clear of the window bubbles with the standard bands.

```foundation
fn ApplyDefaultBubbleInset(widget sit.Widget) void
```

### `ApplyImageEffect`

Caches grayscale or three box blur passes by pixel content.

```foundation
fn ApplyImageEffect($image ScaledImage, effect String, blurRadius i32) Option<ScaledImage>
```

### `ApplyStartupProfile`

Hands the recorded times of a profile to a runner once they can be
trusted.

```foundation
fn ApplyStartupProfile<A>(profile StartupProfile, &runner StartupRunner<A>) void
```

### `ApplyTitlebarInset`

Keeps the top margin of a full-height content surface clear of the
bubble strip of its window, following the window state.

```foundation
fn ApplyTitlebarInset(widget sit.Widget) void
```

### `ApplyViewEdge`

Marks a content surface that sits right under the bubble bar: it gets
the view edge class and, with floating bubbles, a top margin so its
content starts below them.

```foundation
fn ApplyViewEdge(widget sit.Widget) void
```

### `AppsForType`

Lists recommended applications, with all associated applications as fallback.

```foundation
fn AppsForType(mime String) col.Vec<DesktopApp>
```

### `AskAuthorization`

Asks PolicyKit whether this process may do an action, with one detail for the message, and lets the person confirm.

```foundation
fn AskAuthorization(actionName String, detail String, value String, $done fn(bool, String) void) void
```

### `AskFromWorker`

Asks a question on the UI loop from a worker thread and waits for the answer; none when the question was dropped.

```foundation
fn AskFromWorker<T transferable>(dispatcher sit.UiDispatcher, $ask transferable fn(WorkerAnswer<T>) void) Option<T>
```

### `AssetDragText`

Returns the text an asset is dragged as between apps.

```foundation
fn AssetDragText(asset Asset) String
```

### `AssetFromJson`

Reads an asset from a JSON object; nothing when the value is not an
object. A missing id gets a new one.

```foundation
fn AssetFromJson(json String) Option<Asset>
```

### `AttachAnchoredDrag`

Starts measuring surface travel for an attached gesture.

```foundation
fn AttachAnchoredDrag(gesture sit.GestureDrag) AnchoredDrag
```

### `AttachChipDrop`

Accepts chips dragged from any bar and hands over the id of the chip.

```foundation
fn AttachChipDrop(widget sit.Widget, $moved fn(f64, f64) void, $left fn() void, $dropped fn(String, f64, f64) bool) sit.DropTarget
```

### `AttachDragLift`

Returns the lift of a drag source, attaching it on first use; item is
the widget that dims, the source widget when none.

```foundation
fn AttachDragLift(source sit.DragSource, item Option<sit.WidgetRef>) DragLift
```

### `AttachDragSource`

Attaches a drag source carrying an application-local payload of the given kind.

```foundation
fn AttachDragSource(widget sit.Widget, kind String, id String, dragClass String) sit.DragSource
```

### `AttachDragSourceWhen`

Attaches a moving drag that starts only when allowed.

```foundation
fn AttachDragSourceWhen(widget sit.Widget, kind String, id String, dragClass String, $allowed fn() bool) sit.DragSource
```

### `AttachDropTarget`

Accepts local drags carrying the given kind of payload.

```foundation
fn AttachDropTarget(widget sit.Widget, kind String, $moved fn(f64, f64) void, $left fn() void, $dropped fn(String, f64, f64) bool) sit.DropTarget
```

### `AttachEditableMenu`

Gives a text widget the usual right-click menu: cut, copy, paste and
select all, with undo and redo first when asked.

```foundation
fn AttachEditableMenu(host sit.Widget, withUndo bool) void
```

### `AttachFileDropTarget`

Accepts file URIs and nonempty lists of dropped text lines.

```foundation
fn AttachFileDropTarget(widget sit.Widget, $dropped fn(texts.List, f64, f64) bool) sit.DropTarget
```

### `AttachFileOrTextDropTarget`

Accepts file URIs or text and indicates which kind was dropped.

```foundation
fn AttachFileOrTextDropTarget(widget sit.Widget, $dropped fn(texts.List, bool, f64, f64) bool) sit.DropTarget
```

### `AttachIconHover`

Plays the motion of an image when the pointer rests on a widget.

```foundation
fn AttachIconHover(target sit.Widget, image sit.Image) void
```

### `AttachIconPress`

Squashes the motion bin of a pressed widget and springs it back on
release, unless its icon is already moving. bin finds the bin and icon
the image at the moment of the press.

```foundation
fn AttachIconPress(target sit.Widget, $bin fn() Option<MotionBin>, $icon fn() Option<sit.Image>) void
```

### `AttachPageTransition`

Returns the page motion of a stack, attaching it on first use.

```foundation
fn AttachPageTransition(stack sit.Stack) PageTransition
```

### `AttachPictureDragSource`

Attaches a moving drag whose icon comes from the picture.

```foundation
fn AttachPictureDragSource(widget sit.Widget, kind String, id String, picture sit.Picture, maxSide f64) sit.DragSource
```

### `AttachSnapLayouts`

Opens the compositor snap layout picker when the pointer rests over the button.

```foundation
fn AttachSnapLayouts(button sit.Widget) void
```

### `AttachSpatialFocus`

Lets the arrow keys move the focus among the descendants of a widget.

```foundation
fn AttachSpatialFocus(root sit.Widget) SpatialFocus
```

### `AttachSpelling`

Spell checks a widget now if it is a text field that wants it.

```foundation
fn AttachSpelling(widget sit.Widget) void
```

### `AttachSwitchMotion`

Returns the motion of a switch, attaching it on first use.

```foundation
fn AttachSwitchMotion(target sit.Switch) SwitchMotion
```

### `AttachTextDragSource`

Attaches a text drag. An empty string declines the drag.

```foundation
fn AttachTextDragSource(widget sit.Widget, $read fn() String) sit.DragSource
```

### `AttachTextDrop`

Accepts text dropped with copy or move.

```foundation
fn AttachTextDrop(widget sit.Widget, $dropped fn(String, f64, f64) bool) sit.DropTarget
```

### `AttachTextDropTarget`

Accepts moving text at positions accepted by the supplied handlers.

```foundation
fn AttachTextDropTarget(widget sit.Widget, $entered fn(f64, f64) bool, $moved fn(f64, f64) bool, $left fn() void, $dropped fn(String, f64, f64) bool) sit.DropTarget
```

### `AttachTextMoveSource`

Attaches a moving text drag that can decline to provide a payload.

```foundation
fn AttachTextMoveSource(widget sit.Widget, $payload fn() Option<String>) sit.DragSource
```

### `AttachWindowDrag`

Lets the pointer move the window by dragging a widget.

```foundation
fn AttachWindowDrag(widget sit.Widget) void
```

### `AutoTerminalTheme`

Builds the "auto" theme from a #rrggbb accent colour, light or dark.

```foundation
fn AutoTerminalTheme(accent String, dark bool) TerminalTheme
```

### `BackgroundEffect`

Names the background effect of the desktop: "disabled", "glass",
"blur" or "liquid".

```foundation
fn BackgroundEffect() String
```

### `BackgroundEffectModeFromToken`

Reads a background effect from its settings token, Disabled when the
token is unknown.

```foundation
fn BackgroundEffectModeFromToken(token String) BackgroundEffectMode
```

### `BackgroundEffectToken`

Returns the settings token of a background effect.

```foundation
fn BackgroundEffectToken(mode BackgroundEffectMode) String
```

### `BackgroundWorkForProcess`

Lowers a whole process with its threads and children.

```foundation
fn BackgroundWorkForProcess(pid i32) BackgroundWork
```

### `BalancedTileTree`

Lays tiles out evenly, alternating side by side and stacked splits.

```foundation
fn BalancedTileTree(ids texts.List, horizontal bool) TileTree
```

### `BannerFrom`

Reopens a banner through its typed root.

```foundation
fn BannerFrom(widget sit.Widget) Option<Banner>
```

### `Base64Decode`

Decodes Base64 into a text, leaving invalid UTF-8 empty.

```foundation
fn Base64Decode(value String) String
```

### `Base64DecodeBytes`

Decodes Base64 into bytes, skipping characters outside the alphabet as g_base64_decode does.

```foundation
fn Base64DecodeBytes(value String) own bytes.Bytes
```

### `Base64Encode`

Encodes the bytes of a text as Base64.

```foundation
fn Base64Encode(value String) String
```

### `Base64EncodeBytes`

Encodes bytes as Base64.

```foundation
fn Base64EncodeBytes(data bytes.Bytes) String
```

### `BeginPresenting`

Tells the shell that the application presents or shares the screen; done gets a cookie, 0 without an answer.

```foundation
fn BeginPresenting(reason String, $done fn(u32) void) void
```

### `BezierDerivative`

Returns the slope of a cubic bezier easing at time t.

```foundation
fn BezierDerivative(x1 f64, y1 f64, x2 f64, y2 f64, t f64) f64
```

