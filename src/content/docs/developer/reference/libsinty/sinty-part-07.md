---
title: sinty part 7 of 10
description: Public Foundation API of sinty, part 7 of 10, generated from the .fn sources.
sidebar:
  order: 1.6363636363636362
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sinty).

Part 7 of 10 of the sinty reference (250 declarations).

- [Package overview](/developer/reference/libsinty/sinty/)
- [Previous part](/developer/reference/libsinty/sinty-part-06/)
- [Next part](/developer/reference/libsinty/sinty-part-08/)

## Functions

### `MigrationWindowsOf`

Returns the windows of an application, oldest first.

```foundation
fn MigrationWindowsOf(app sit.Application) vectors.Vec<windowAt>
```

### `MillimetrePixels`

Returns how many pixels a millimetre takes at 96 dots per inch.

```foundation
fn MillimetrePixels() f64
```

### `MiniBarFrom`

Wraps a bar made by NewMiniBar.

```foundation
fn MiniBarFrom(widget sit.Widget) MiniBar
```

### `MissingMigrationPicture`

Returns the picture of a window that could not be painted.

```foundation
fn MissingMigrationPicture() MigrationPicture
```

### `MixColor`

Mixes two colours, with progress 0 giving the first and 1 the second.

```foundation
fn MixColor(from Color, to Color, progress f64) Color
```

### `ModuleClose`

ModuleClose: dlclose the handle with a textual error.

```foundation
fn ModuleClose(module FnModule) Result<void, String>
```

### `ModuleHandle`

ModuleHandle: the handle a module factory without arguments returns; empty when it made nothing.

```foundation
fn ModuleHandle(entry usize) String
```

### `ModuleOpen`

ModuleOpen: dlopen path with a textual error.

```foundation
fn ModuleOpen(path String) Result<FnModule, String>
```

### `ModuleSymbol`

ModuleSymbol: dlsym address with a textual error.

```foundation
fn ModuleSymbol(module FnModule, name String) Result<usize, String>
```

### `Morph`

Morphs a motion bin from a rectangle into its place, or from its place
into the rectangle when towards is set; a spring drives the arrival.

```foundation
fn Morph(bin MotionBin, rect Bounds, relative sit.Widget, towards bool, spring bool) AnimationGroup
```

### `MorphBetween`

Returns the transform that draws a rectangle laid out at to where from
is.

```foundation
fn MorphBetween(from Bounds, to Bounds) MorphTransform
```

### `MorphFitFor`

Returns the shift and scale, from a top left origin, that put the part
content of a widget at bounds over target, or none for empty content.

```foundation
fn MorphFitFor(widget Bounds, content Bounds, target Bounds) Option<MorphFit>
```

### `MorphGrow`

Grows a widget out of a rectangle of relative, such as a thumbnail it
opens from, while it fades in.

```foundation
fn MorphGrow(widget sit.Widget, target Bounds, relative sit.Widget, content Option<Bounds>) AnimationGroup
```

### `MorphShrink`

Shrinks a widget back into a rectangle of relative while it fades out,
then puts it back as it was.

```foundation
fn MorphShrink(widget sit.Widget, target Bounds, relative sit.Widget, content Option<Bounds>) AnimationGroup
```

### `MotionBinFor`

```foundation
fn MotionBinFor(widget sit.Widget) Option<MotionBin>
```

### `MotionCss`

Returns the CSS variables of the motion tokens, honouring reduced
motion and the duration scale.

```foundation
fn MotionCss() String
```

### `MotionCssVariablesSupported`

Tells whether the toolkit understands CSS variables.

```foundation
fn MotionCssVariablesSupported() bool
```

### `MotionDebugPath`

Returns the object path the motion debug interface is exported at.

```foundation
fn MotionDebugPath() String
```

### `MotionDurationScale`

Returns the duration multiplier.

```foundation
fn MotionDurationScale() f64
```

### `MotionManualClock`

Tells whether animations follow the manual clock.

```foundation
fn MotionManualClock() bool
```

### `MotionManualTime`

Returns the manual clock time in microseconds.

```foundation
fn MotionManualTime() f64
```

### `MotionPaper`

Reports whether the paper look calls for zero-length transitions.

```foundation
fn MotionPaper() bool
```

### `MotionPaused`

Tells whether animations are paused on the manual clock.

```foundation
fn MotionPaused() bool
```

### `MotionReduced`

Tells whether motion should be reduced: the user asked for it, the
paper look is on or the toolkit runs no animations.

```foundation
fn MotionReduced() bool
```

### `MotionRunning`

```foundation
fn MotionRunning<T Animatable>(target T, property String) bool
```

### `MotionScale`

Scales a duration by the duration scale; the paper look gives zero.

```foundation
fn MotionScale(milliseconds u32) u32
```

### `MultiarchWidgetDirs`

The libdir/multiarch triplet/singularity/widgets directories that exist under libdirs.

```foundation
fn MultiarchWidgetDirs(libdirs texts.List) texts.List
```

### `NetworkAvailable`

Tells whether a default route exists, which is what GLib.NetworkMonitor calls an available network. Any thread may ask.

```foundation
fn NetworkAvailable() bool
```

### `NewAboutDialog`

Creates a dialog presenting an application: icon, name, version,
description and a Project group with the website, license and credits.

```foundation
fn NewAboutDialog(parent Option<sit.Window>, info AboutInfo) AppDialog
```

### `NewAboutInfo`

Returns an AboutInfo with every field empty.

```foundation
fn NewAboutInfo() AboutInfo
```

### `NewAccountClient`

Makes a client for a capability of an account.

```foundation
fn NewAccountClient(account Account, capability AccountsCapability) AccountClient
```

### `NewAction`

```foundation
fn NewAction($callback fn() void) Action
```

### `NewActionRow`

Creates a row with a title and a subtitle, which may be empty.

```foundation
fn NewActionRow(title String, subtitle String) ActionRow
```

### `NewActionToast`

Makes a toast with a button that posts code when pressed.

```foundation
fn NewActionToast(title String, label String, code u64) Toast
```

### `NewAdaptiveBin`

Creates a bin whose child comes from a builder, called again on change.

```foundation
fn NewAdaptiveBin($builder fn(FormFactorKind) sit.WidgetRef) AdaptiveBin
```

### `NewAnchoredShellDialog`

Creates a shell dialog anchored to some edges; all four cover the
screen and centre the content.

```foundation
fn NewAnchoredShellDialog(application Option<sit.Application>, top bool, bottom bool, left bool, right bool) ShellDialog
```

### `NewAnchoredShellDialogWithMargins`

Creates an anchored shell dialog with explicit top/bottom/left/right margins.

```foundation
fn NewAnchoredShellDialogWithMargins(application Option<sit.Application>, top bool, bottom bool, left bool, right bool, topMargin i32, bottomMargin i32, leftMargin i32, rightMargin i32) ShellDialog
```

### `NewAnimationGroup`

Creates an empty group.

```foundation
fn NewAnimationGroup(mode GroupMode) AnimationGroup
```

### `NewAppAgent`

Describes an application to the system agent, with the intents every
app has.

```foundation
fn NewAppAgent(application Application) AppAgent
```

### `NewAppDialog`

Creates a dialog for a parent window. Escape and the close button
destroy it.

```foundation
fn NewAppDialog(parent sit.IsWindow, title String, width i32, modal bool) AppDialog
```

### `NewAppNotification`

Creates a notification with the icon, body and actions still unset.

```foundation
fn NewAppNotification(title String) AppNotification
```

### `NewAppOptions`

Starts the option list of a program.

```foundation
fn NewAppOptions(program String) AppOptions
```

### `NewAppPluginHost`

Makes the plugin host of an app; name is its folder under app-plugins.

```foundation
fn NewAppPluginHost(appId String, name String, $settings Option<gio.Settings>) AppPluginHost
```

### `NewAppSettingItem`

Returns an item with no values set.

```foundation
fn NewAppSettingItem() AppSettingItem
```

### `NewAppSettingsListGroup`

Creates the list for one item in the settings descriptor.

```foundation
fn NewAppSettingsListGroup(item AppSettingItem) AppSettingsListGroup
```

### `NewAppSidebar`

Creates an application sidebar of a width in pixels.

```foundation
fn NewAppSidebar(width i32) AppSidebar
```

### `NewAppWindow`

Creates an application window.

Closing it, by the close bubble or by the system, posts closeCode; the
application destroys the window when it is ready.

```foundation
fn NewAppWindow(title String, width i32, height i32, emitter Emitter, closeCode u64) AppWindow
```

### `NewAppWindowFor`

Creates an application window that belongs to an application: it keeps
the application running while open and carries "win." actions. The
menu bar shows in the desktop top panel, in the app menu bubble, or in
the classic titlebar.

Closing it, by the close bubble or by the system, posts closeCode; the
application destroys the window when it is ready.

```foundation
fn NewAppWindowFor(application Application, title String, width i32, height i32, emitter Emitter, closeCode u64) AppWindow
```

### `NewApplication`

Creates the application. Activation and command lines forwarded by
other instances post activateCode and commandCode; the command line
comes as the event item, read with CommandLineArguments.

```foundation
fn NewApplication(identifier String, emitter Emitter, single bool, activateCode u64, commandCode u64) Application
```

### `NewApplicationConfirmDialog`

Creates a question of an application that may have no window yet.

```foundation
fn NewApplicationConfirmDialog(application sit.Application, title String, iconName String, description String, primaryLabel String, primaryStyle ConfirmActionStyle) ConfirmDialog
```

### `NewApplicationDialog`

Creates a dialog of an application, with no parent window.

```foundation
fn NewApplicationDialog(application Option<sit.Application>, title String, width i32, modal bool) AppDialog
```

### `NewAsset`

Makes an empty colour asset at version 1.

```foundation
fn NewAsset() Asset
```

### `NewAssetLibrary`

Opens an asset file and follows changes made by other applications.

```foundation
fn NewAssetLibrary(file String) AssetLibrary
```

### `NewAsync`

Creates the worker threads for an application loop. Finished work is
announced on the loop with code; see Async.Next.

```foundation
fn NewAsync<A>(emitter Emitter, code u64) Async<A>
```

### `NewAsyncWork`

Wraps a function as work for Dispatch or Run.

```foundation
fn NewAsyncWork<A>($run transferable fn(concurrent.Cancellation) Option<transferable fn(&A) void>) AsyncWork<A>
```

### `NewAvatar`

Creates a round avatar showing initials on a colour picked from seed.

Size is 36 or 112 pixels; other sizes use the 36 pixel lettering.

```foundation
fn NewAvatar(initials String, seed String, size i32) sit.Label
```

### `NewAvatarPicture`

new Singularity.Widgets.Avatar(size).

```foundation
fn NewAvatarPicture(size i32) AvatarPicture
```

### `NewBackgroundWork`

Makes work on the main thread that follows a progress bar; a worker
thread joins it with Share and Enter.

```foundation
fn NewBackgroundWork(bar sit.Widget) BackgroundWork
```

### `NewBanner`

Creates a banner with a message and a look.

```foundation
fn NewBanner(title String, style BannerStyle) Banner
```

### `NewBottomShellDialog`

Creates a shell dialog anchored to the bottom edge, a margin above it.

```foundation
fn NewBottomShellDialog(application Option<sit.Application>, margin i32) ShellDialog
```

### `NewBrowserPill`

Creates a pill showing New Tab.

```foundation
fn NewBrowserPill() BrowserPill
```

### `NewBubbleBox`

Creates an empty bubble row.

```foundation
fn NewBubbleBox() BubbleBox
```

### `NewBubbleButton`

Creates a bubble button showing a symbolic icon, sized and styled for
hover controls.

```foundation
fn NewBubbleButton(icon String, tooltip String) sit.Button
```

### `NewBubbleSwitcher`

Creates the pill row of options that switches pages.

```foundation
fn NewBubbleSwitcher() Switcher
```

### `NewBusProxyForBus`

g_dbus_proxy_new_for_bus: ready gets the proxy once its name owner is known and, unless
DO_NOT_LOAD_PROPERTIES, its properties are cached, or the error that stopped it.

```foundation
fn NewBusProxyForBus(system bool, flags u32, name String, path String, iface String, $ready fn(Result<BusProxy, String>) void) void
```

### `NewBusProxyForBusSync`

g_dbus_proxy_new_for_bus_sync.

```foundation
fn NewBusProxyForBusSync(system bool, flags u32, name String, path String, iface String) Result<BusProxy, String>
```

### `NewCalendarAgenda`

new CalendarAgenda().

```foundation
fn NewCalendarAgenda() CalendarAgenda
```

### `NewCalendarAttendee`

new CalendarAttendee(email, name, status).

```foundation
fn NewCalendarAttendee(email String, name String, status String) CalendarAttendee
```

### `NewCalendarDayView`

Singularity.Widgets.CalendarDayView.

```foundation
fn NewCalendarDayView(mgr CalendarManager) CalendarTimeGrid
```

### `NewCalendarEvent`

CalendarEvent() with every text empty, spanning start to end.

```foundation
fn NewCalendarEvent(start gio.DateTime, end gio.DateTime) CalendarEvent
```

### `NewCalendarEventChip`

new CalendarEventChip(evt, show_time).

```foundation
fn NewCalendarEventChip(evt CalendarEvent, showTime bool) CalendarEventChip
```

### `NewCalendarMonthView`

new CalendarMonthView(mgr).

```foundation
fn NewCalendarMonthView(mgr CalendarManager) CalendarMonthView
```

### `NewCalendarNavPicker`

Creates a picker showing the current month with today selected.

```foundation
fn NewCalendarNavPicker() CalendarNavPicker
```

### `NewCalendarProvider`

Creates the provider handle for a calendar source. The source keeps it and registers it with the manager.

```foundation
fn NewCalendarProvider(id String, name String, color String, visible bool, kind CalendarProviderKind, $ops CalendarProviderOps) CalendarProvider
```

### `NewCalendarTimeGrid`

new CalendarTimeGrid(mgr, days).

```foundation
fn NewCalendarTimeGrid(mgr CalendarManager, days i32) CalendarTimeGrid
```

### `NewCalendarWeekView`

Singularity.Widgets.CalendarWeekView.

```foundation
fn NewCalendarWeekView(mgr CalendarManager) CalendarTimeGrid
```

### `NewCallback`

```foundation
fn NewCallback<T>($callback fn(T) void) Callback<T>
```

### `NewCarousel`

Creates an empty carousel.

```foundation
fn NewCarousel() Carousel
```

### `NewChip`

Creates a chip that is not in a bar.

```foundation
fn NewChip(id String, label String) Chip
```

### `NewChipBar`

Creates an empty chip bar whose chips can be reordered by dragging.

```foundation
fn NewChipBar(emitter Emitter, activateCode u64, closeCode u64, reorderCode u64) ChipBar
```

### `NewChoiceButton`

Creates a choice button over a list, or empty.

```foundation
fn NewChoiceButton(model Option<sit.ListModel>) ChoiceButton
```

### `NewChoiceButtonFromStrings`

Creates a choice button over plain strings.

```foundation
fn NewChoiceButtonFromStrings(strings texts.List) ChoiceButton
```

### `NewCircularButton`

Creates the round icon button used for secondary actions.

```foundation
fn NewCircularButton(icon String, tooltip String, size i32) IconButton
```

### `NewCircularProgress`

Creates a ring of a diameter in pixels, at least 12.

```foundation
fn NewCircularProgress(diameter i32) CircularProgress
```

### `NewClamp`

Centres a child and caps its width, for reading-width columns. The child
shrinks below the maximum when the space is narrower.

```foundation
fn NewClamp(child sit.Widget, maximum i32) sit.WidgetRef
```

### `NewCloseButton`

Creates the button that closes a window or panel.

```foundation
fn NewCloseButton() IconButton
```

### `NewColorPickerButton`

Creates a colour picker button showing a colour.

```foundation
fn NewColorPickerButton(initial Color) ColorPickerButton
```

### `NewColorSchemePreview`

Creates a 140x80 colour-scheme preview swatch for theme.

```foundation
fn NewColorSchemePreview(theme TerminalTheme) ColorSchemePreview
```

### `NewColorSchemeRow`

Creates a PreferencesRow with a FlowBox of colour-scheme swatches.

```foundation
fn NewColorSchemeRow(title String, themes col.Vec<TerminalTheme>, current String) ColorSchemeRow
```

### `NewColorStop`

Returns a stop at a position with a colour.

```foundation
fn NewColorStop(offset f64, color Color) ColorStop
```

### `NewColorSwatch`

Creates a black swatch of a size, with corners of a radius.

```foundation
fn NewColorSwatch(width i32, height i32, radius f64) ColorSwatch
```

### `NewColumnBrowser`

Creates a browser without columns.

```foundation
fn NewColumnBrowser() ColumnBrowser
```

### `NewColumnBrowserPane`

Creates an empty column of the requested width.

```foundation
fn NewColumnBrowserPane(width i32) ColumnBrowserPane
```

### `NewCommandCapture`

```foundation
fn NewCommandCapture() CommandCapture
```

### `NewCommandPalette`

Creates a hidden command palette.

```foundation
fn NewCommandPalette() CommandPalette
```

### `NewConfirmDialog`

Creates a question for a parent window with a title, an optional icon
and description (empty for none) and the label and colour of the main
action.

```foundation
fn NewConfirmDialog(parent sit.IsWindow, title String, iconName String, description String, primaryLabel String, primaryStyle ConfirmActionStyle) ConfirmDialog
```

### `NewConfirmRow`

Creates a row that removes something after a confirmation; an empty
icon shows none.

```foundation
fn NewConfirmRow(title String, subtitle String, iconName String) ConfirmRow
```

### `NewContentBin`

```foundation
fn NewContentBin() ContentBin
```

### `NewContentWindow`

Creates an application window with no bubble row of its own. Closing
it by the system posts closeCode with the window as the event item;
the application destroys it when ready.

```foundation
fn NewContentWindow(application Application, title String, width i32, height i32, emitter Emitter, closeCode u64) ContentWindow
```

### `NewContextMenu`

Creates a context menu attached to a widget. Once closed, the menu
takes itself off the widget.

```foundation
fn NewContextMenu(parent sit.Widget) ContextMenu
```

### `NewContextRibbon`

Creates a ribbon for an application; an empty id uses the running
application, whose toolbar settings then choose the style.

```foundation
fn NewContextRibbon(appId String) ContextRibbon
```

### `NewControlStrip`

Creates a control strip with the given top and bottom margins.

```foundation
fn NewControlStrip(top i32, bottom i32) ControlStrip
```

### `NewCurveAnimation`

Creates a timed animation that follows one of the Motion curves.

```foundation
fn NewCurveAnimation(from f64, to f64, milliseconds u32, curve Curve) Animation
```

### `NewCustomAnimation`

Creates an animation whose frames come from a closure that gets the
elapsed milliseconds and returns whether to keep going.

```foundation
fn NewCustomAnimation($update fn(f64) bool) Animation
```

### `NewCustomWidget`

```foundation
fn NewCustomWidget(cssClass String) CustomWidget
```

### `NewDataGridView`

Creates an empty grid of two to eight columns.

```foundation
fn NewDataGridView() DataGridView
```

### `NewDataListView`

Creates an empty table with row separators.

```foundation
fn NewDataListView() DataListView
```

### `NewDbusmenuClient`

Dbusmenu.Client(bus_name, object_path).

```foundation
fn NewDbusmenuClient(busName String, objectPath String) DbusmenuClient
```

### `NewDescribedPreferencesGroup`

Creates a group of rows with a title and a line under it; either may be
empty.

```foundation
fn NewDescribedPreferencesGroup(title String, description String) PreferencesGroup
```

### `NewDesktopPermission`

Creates a permission for the calling process and begins watching authority changes.

```foundation
fn NewDesktopPermission(name String) Result<own DesktopPermission, String>
```

### `NewDetailPane`

Creates a detail pane around the main view.

```foundation
fn NewDetailPane(main sit.Widget) DetailPane
```

### `NewDetailedSelectionRow`

Creates a selection row whose choices carry values, subtitles and
icons.

```foundation
fn NewDetailedSelectionRow(title String, items col.Vec<SelectionItem>, current String) SelectionRow
```

### `NewDiffView`

Makes an empty diff view.

```foundation
fn NewDiffView() DiffView
```

### `NewDockMenu`

Creates an empty dock menu for an application id. Nothing shows until
Publish.

```foundation
fn NewDockMenu(bus Bus, identifier String, emitter Emitter, code u64) DockMenu
```

### `NewDrawingArea`

Creates a drawing area painted by draw with its current width and height.

```foundation
fn NewDrawingArea($draw fn(sit.Canvas, i32, i32) void) sit.DrawingArea
```

### `NewEdgeSheet`

Creates a sheet that slides over a host from the given edge.

```foundation
fn NewEdgeSheet(host sit.Widget, edge sit.PackType) EdgeSheet
```

### `NewEdgeSwipe`

Creates an edge swipe that tracks touches on a host widget.

```foundation
fn NewEdgeSwipe(host sit.Widget) EdgeSwipe
```

### `NewEmailRow`

Creates an EntryRow that validates input as an email address.

```foundation
fn NewEmailRow(title String) EmailRow
```

### `NewEmptyMotionBin`

```foundation
fn NewEmptyMotionBin() MotionBin
```

### `NewEntryRow`

Creates a row that edits text, showing the title as its placeholder.

```foundation
fn NewEntryRow(title String, value String) EntryRow
```

### `NewEventQueue`

Creates an empty queue for widget events.

```foundation
fn NewEventQueue() EventQueue
```

### `NewExpanderRow`

Creates a row that reveals rows added with AddRow; an icon name may be
empty.

```foundation
fn NewExpanderRow(title String, subtitle String, iconName String) ExpanderRow
```

### `NewFileFilters`

Starts an empty list of filters.

```foundation
fn NewFileFilters() FileFilters
```

### `NewFileIconProvider`

Creates a provider. load gives its icon to the callback it receives, once.

```foundation
fn NewFileIconProvider($matches fn(String, String) bool, $load fn(String, i32, Callback<Option<sit.Texture>>) void) FileIconProvider
```

### `NewFilesPlugin`

```foundation
fn NewFilesPlugin($activate fn(FilesPluginContext) void, $deactivate fn() void) FilesPlugin
```

### `NewFilesPluginContext`

```foundation
fn NewFilesPluginContext($providerAdded fn(FileIconProvider) void, $providerRemoved fn(FileIconProvider) void, $actionAdded fn(FileAction) void, $actionRemoved fn(FileAction) void) FilesPluginContext
```

### `NewFindReplaceBar`

Creates a find and replace bar, hidden until opened.

```foundation
fn NewFindReplaceBar() FindReplaceBar
```

### `NewFixedWidth`

Wraps a child in a fixed-width container.

```foundation
fn NewFixedWidth(child sit.Widget, width i32, name String) FixedWidth
```

### `NewFloatingFormatBar`

Creates the floating format bar.

```foundation
fn NewFloatingFormatBar() FloatingFormatBar
```

### `NewFloatingPanel`

Creates a floating panel for an overlay. The close button takes the
panel off and posts closeCode.

```foundation
fn NewFloatingPanel(overlay sit.Overlay, emitter Emitter, closeCode u64) FloatingPanel
```

### `NewFocusOrigin`

Remembers the focused widget and its position inside the root.

```foundation
fn NewFocusOrigin(target sit.Widget, root sit.Widget) FocusOrigin
```

### `NewFoldScreen`

Creates a screen description; the sides can be given in any order.

```foundation
fn NewFoldScreen(connector String, width i32, height i32) FoldScreen
```

### `NewGitRepo`

Opens a repository at the top folder of its working tree.

```foundation
fn NewGitRepo(root String) GitRepo
```

### `NewGlassBin`

Creates a glass bin around a child with a material.

```foundation
fn NewGlassBin(child Option<sit.WidgetRef>, material GlassMaterial) GlassBin
```

### `NewGlassIndicator`

Creates the indicator of a host widget whose draw handler calls Draw.

```foundation
fn NewGlassIndicator(host sit.Widget) GlassIndicator
```

### `NewGlobalMenuBar`

Creates an empty menu bar.

```foundation
fn NewGlobalMenuBar() GlobalMenuBar
```

### `NewGroupExpanderImage`

Returns the small hidden arrow a group header shows once it has rows.

```foundation
fn NewGroupExpanderImage() sit.Image
```

### `NewGroupedDataListView`

Creates an empty table whose rows can be grouped under expandable
headers.

```foundation
fn NewGroupedDataListView() DataListView
```

### `NewHandledChipBar`

Creates an empty chip bar that reports through its handlers alone.

```foundation
fn NewHandledChipBar() ChipBar
```

### `NewHandlers`

Creates an empty handler table.

```foundation
fn NewHandlers() Handlers
```

### `NewHandlersOf`

Creates an empty table of handlers that take a value.

```foundation
fn NewHandlersOf<T>() HandlersOf<T>
```

### `NewHingeSplit`

Creates an empty split.

```foundation
fn NewHingeSplit() HingeSplit
```

### `NewHostWindow`

Creates a window for an application that saves its state and closes by itself, without a message to the application.

```foundation
fn NewHostWindow(application Application, title String, width i32, height i32) AppWindow
```

### `NewHostedEmitter`

Creates an emitter that dispatches messages on the hosting application's sit loop.

```foundation
fn NewHostedEmitter($handler fn($Event) void) own HostedEmitter
```

### `NewHoverControls`

Creates an empty bubble row.

```foundation
fn NewHoverControls() HoverControls
```

### `NewHttpCall`

Makes a call with an empty body, a minute of patience and redirects followed.

```foundation
fn NewHttpCall(method String, url String) HttpCall
```

### `NewHttpRequest`

Builds a request that follows up to twenty redirects, gives up after timeoutSeconds and accepts
at most limit bytes of body.

```foundation
fn NewHttpRequest(method String, url String, $body own bytes.Bytes, timeoutSeconds u32, limit u64) Result<httpx.Request, String>
```

### `NewIconBubble`

Creates an icon bubble for the floating bar.

```foundation
fn NewIconBubble(icon String, tooltip String) sit.Button
```

### `NewIconButton`

Creates a frameless icon button; an empty tooltip sets none.

```foundation
fn NewIconButton(icon String, tooltip String, size i32) IconButton
```

### `NewIconHover`

Creates a hover that plays at most limitMs of motion.

```foundation
fn NewIconHover(limitMs u32) IconHover
```

### `NewIconMenuRow`

Creates a menu row showing an icon such as an application icon; without
one it shows a generic program icon.

```foundation
fn NewIconMenuRow(label String, $icon Option<gio.Icon>) sit.Button
```

### `NewImageViewer`

Creates a viewer over a parent window for count images, showing the one
at index; images arrive with SetImage.

```foundation
fn NewImageViewer(parent Option<sit.Window>, count i32, index i32) ImageViewer
```

### `NewInfoBar`

Creates an info bar with no message and no buttons.

```foundation
fn NewInfoBar() InfoBar
```

### `NewInspectorPanel`

Creates an inspector panel of a fixed width. With an inset header the
header clears the window bubbles, otherwise the whole body does.

```foundation
fn NewInspectorPanel(width i32, insetHeader bool) InspectorPanel
```

### `NewKeyframeAnimation`

Creates a keyframe animation that starts at a value; add frames with
AddFrame.

```foundation
fn NewKeyframeAnimation(milliseconds u32, start f64) Animation
```

### `NewLedMatrixView`

Creates a 13 by 8 grid of dark LEDs in orange.

```foundation
fn NewLedMatrixView() LedMatrixView
```

### `NewListAnimator`

Creates an animator for the rows of a container.

```foundation
fn NewListAnimator(container sit.Widget) ListAnimator
```

### `NewListPopover`

Creates a list popover pointing at anchor; its add button posts
addCode.

```foundation
fn NewListPopover(anchor sit.Widget, title String, addTooltip String, emitter Emitter, addCode u64) ListPopover
```

### `NewLiveToast`

Makes a toast that stays for five seconds.

```foundation
fn NewLiveToast(title String) LiveToast
```

### `NewLocalProvider`

new LocalProvider(name, id, filename, color).

```foundation
fn NewLocalProvider(name String, id String, filename String, color String) LocalProvider
```

### `NewMediaArt`

Creates artwork of a size showing an icon; round makes it a circle and
a positive height makes it taller or shorter than wide.

```foundation
fn NewMediaArt(size i32, iconName String, round bool, height i32) MediaArt
```

### `NewMediaArtwork`

Creates an artwork with a cover side and an app icon side.

```foundation
fn NewMediaArtwork(size i32, badgeSize i32) MediaArtwork
```

### `NewMediaHero`

Creates a hero with artwork of a size showing an icon.

```foundation
fn NewMediaHero(iconName String, artSize i32, artHeight i32) MediaHero
```

### `NewMediaPlayerCard`

Creates the card that shows the media player playing now over the
MPRIS bus: cover, title, artist, transport buttons, a seek bar, the
player's app with a dot per player when several run, and a mute button.
It hides itself while nothing plays.

```foundation
fn NewMediaPlayerCard() sit.WidgetRef
```

### `NewMediaShelf`

Creates a shelf with a title whose tiles are tileSize wide, round for
people and artists.

```foundation
fn NewMediaShelf(title String, tileSize i32, round bool) MediaShelf
```

### `NewMenu`

Creates a menu that opens below an anchor widget.

```foundation
fn NewMenu(anchor sit.Widget) Menu
```

### `NewMenuItem`

Creates a labelled entry with an optional detailed action.

```foundation
fn NewMenuItem(label String, detailedAction String) own MenuItem
```

### `NewMenuLine`

Makes a menu line from a label and a detailed action such as "win.open".

```foundation
fn NewMenuLine(label String, command String) MenuLine
```

### `NewMenuRow`

Creates a menu row; an empty icon shows none.

```foundation
fn NewMenuRow(label String, icon String) MenuRow
```

### `NewMessageDialog`

Creates a message with a single button, OK unless a label is given.

```foundation
fn NewMessageDialog(parent sit.IsWindow, title String, iconName String, description String, buttonLabel String) ConfirmDialog
```

### `NewMigrationPicture`

Returns a picture of the given pixels.

```foundation
fn NewMigrationPicture($pixels own bytes.Bytes) MigrationPicture
```

### `NewMigrationService`

Starts serving moves for an app. Calls reach the loop as code and the
waits of a move as code + 1.

```foundation
fn NewMigrationService<A Migratable<A>>(application Application, emitter Emitter, code u64) MigrationService<A>
```

### `NewMigrationWidgets`

Returns an empty widget state.

```foundation
fn NewMigrationWidgets() MigrationWidgets
```

### `NewMiniBar`

Creates an empty bar with an optional colour, empty for the accent.

```foundation
fn NewMiniBar(color String) MiniBar
```

### `NewMotionBin`

```foundation
fn NewMotionBin(child sit.Widget) MotionBin
```

### `NewNavigation`

Creates the box that holds the rows of an application sidebar.

```foundation
fn NewNavigation() sit.Box
```

### `NewNote`

Makes an empty note with an id.

```foundation
fn NewNote(id String) Note
```

### `NewNoteId`

Makes a version 4 UUID for a new note.

```foundation
fn NewNoteId() String
```

### `NewNoteStore`

Makes a note store and records the default paths for older notes.

```foundation
fn NewNoteStore(dir String) NoteStore
```

### `NewOptionsSelectionRow`

Creates a selection row from app setting options: values are option
ids, texts their labels.

```foundation
fn NewOptionsSelectionRow(title String, options col.Vec<AppSettingOption>, current String) SelectionRow
```

### `NewOverlaySearch`

Creates a hidden overlay search card.

```foundation
fn NewOverlaySearch() OverlaySearch
```

### `NewOverviewWidgetConfigStore`

NewOverviewWidgetConfigStore(load_config, save_config).

```foundation
fn NewOverviewWidgetConfigStore($load fn(String) Option<Variant>, $save fn(String, $Option<Variant>) void) OverviewWidgetConfigStore
```

### `NewOverviewWidgetProvider`

NewOverviewWidgetProvider(id, provider_id, display_name, icon_name, supported_sizes, create_instance, configure_instance, can_configure).

```foundation
fn NewOverviewWidgetProvider(id String, providerId String, displayName String, iconName String, supportedSizes col.Vec<WidgetSize>, $createInstance fn(String, WidgetSize, $Option<Variant>) sit.WidgetRef, $configureInstance fn(String) void, $canConfigure fn(String) bool) OverviewWidgetProvider
```

### `NewPageCanvas`

Creates an A4 page with its ruler.

```foundation
fn NewPageCanvas() PageCanvas
```

### `NewPageHero`

Creates a hero with a large icon and a title.

```foundation
fn NewPageHero(iconName String, title String) PageHero
```

### `NewPasswordRow`

Creates a row that edits a hidden password, with a button that shows
it.

```foundation
fn NewPasswordRow(title String, value String) EntryRow
```

### `NewPatternPad`

Creates an empty pattern pad.

```foundation
fn NewPatternPad() PatternPad
```

### `NewPluginWallpapers`

```foundation
fn NewPluginWallpapers(registry WallpaperProviderRegistry) PluginWallpapers
```

### `NewPortalRequest`

Creates a handle for a portal request.

```foundation
fn NewPortalRequest() PortalRequest
```

### `NewPreferencesGroup`

Creates a group of rows; an empty title or description is left out.

```foundation
fn NewPreferencesGroup(title String) PreferencesGroup
```

### `NewPreferencesPage`

Creates an empty preferences page with the standard margins.

```foundation
fn NewPreferencesPage() PreferencesPage
```

### `NewPreferencesRow`

Creates an empty preferences row; give it a child with SetChild.

```foundation
fn NewPreferencesRow() PreferencesRow
```

### `NewPreferencesWindow`

Creates a Preferences dialog that scrolls a page; it is meant for the
settings an app keeps outside the system Settings.

```foundation
fn NewPreferencesWindow(parent Option<sit.Window>, page sit.Widget, modal bool) AppDialog
```

### `NewProfile`

Returns a profile with no rules and no settings.

```foundation
fn NewProfile(id String, name String, iconName String, builtin bool) Profile
```

### `NewProfileArea`

Returns an area with no options, not yet exported.

```foundation
fn NewProfileArea(id String, label String, iconName String) ProfileArea
```

### `NewProfileAreaInfo`

Returns an area with no options.

```foundation
fn NewProfileAreaInfo(id String, label String, iconName String) ProfileAreaInfo
```

### `NewProfileCondition`

Returns a condition of a kind with its default values.

```foundation
fn NewProfileCondition(kind String) ProfileCondition
```

### `NewProfileFacts`

Returns the facts of a moment with nothing connected or running.

```foundation
fn NewProfileFacts() ProfileFacts
```

### `NewProfileOption`

Returns an option with the default range and no choices.

```foundation
fn NewProfileOption(key String, label String, kind String) ProfileOption
```

### `NewProfileRule`

Returns an enabled rule without conditions.

```foundation
fn NewProfileRule() ProfileRule
```

### `NewQuickSettingTile`

Creates a quick setting tile with a title and an icon.

```foundation
fn NewQuickSettingTile(title String, icon String, active bool) QuickSettingTile
```

### `NewReadAloudButton`

Creates a read aloud button.

```foundation
fn NewReadAloudButton() ReadAloudButton
```

### `NewRecentColorsRow`

Creates a row of up to max recent colours, filled once the colour
picker answers.

```foundation
fn NewRecentColorsRow(max i32) RecentColorsRow
```

### `NewRecurrenceRule`

new RecurrenceRule(frequency, interval).

```foundation
fn NewRecurrenceRule(frequency RecurrenceFrequency, interval i32) RecurrenceRule
```

### `NewRibbonButton`

Creates a ribbon button; an empty action leaves the click to
OnActivated.

```foundation
fn NewRibbonButton(id String, icon String, label String, tooltip String, command String, target Option<Variant>) RibbonButton
```

### `NewRibbonMenu`

Creates a ribbon menu button.

```foundation
fn NewRibbonMenu(id String, icon String, label String, tooltip String) RibbonMenu
```

### `NewRibbonSelector`

Creates a ribbon selector showing widthChars characters of the chosen
option.

```foundation
fn NewRibbonSelector(id String, tooltip String, widthChars i32, icon String) RibbonSelector
```

### `NewRibbonSeparator`

Creates a vertical separator between groups of items.

```foundation
fn NewRibbonSeparator(id String) RibbonItem
```

### `NewRibbonToggle`

Creates a ribbon toggle; an empty action leaves the state to
OnToggled.

```foundation
fn NewRibbonToggle(id String, icon String, label String, tooltip String, command String, target Option<Variant>) RibbonToggle
```

### `NewRibbonWidget`

Places any widget in a ribbon; with a label, a button child shows in
the More menu when it does not fit.

```foundation
fn NewRibbonWidget(id String, child sit.Widget, label String, icon String) RibbonItem
```

### `NewRulerWidget`

Creates a ruler for an A4 page with 25 mm margins.

```foundation
fn NewRulerWidget() RulerWidget
```

### `NewScaleBin`

Creates a bin around a child, at factor 1.

```foundation
fn NewScaleBin(child sit.Widget) ScaleBin
```

### `NewScreenFlash`

new ScreenFlash(app).

```foundation
fn NewScreenFlash(app sit.Application) ScreenFlash
```

### `NewScreenshotCarousel`

Creates a carousel for count screenshots; with none it stays hidden.

```foundation
fn NewScreenshotCarousel(count i32) ScreenshotCarousel
```

### `NewScrollFade`

Creates a fade around a scrolled window.

```foundation
fn NewScrollFade(scrolled sit.ScrolledWindow) ScrollFade
```

### `NewSearchAction`

new SearchAction(id, label, icon_name).

```foundation
fn NewSearchAction(id String, label String, iconName Option<String>) SearchAction
```

### `NewSearchActions`

Starts an empty set of secondary buttons.

```foundation
fn NewSearchActions() SearchActions
```

### `NewSearchBubble`

Creates a search bubble; an empty placeholder shows "Search…".

```foundation
fn NewSearchBubble(placeholder String) SearchBubble
```

### `NewSearchEntry`

Creates a search field that fills its row.

```foundation
fn NewSearchEntry(placeholder String) SearchEntry
```

### `NewSearchMetaDetails`

Details that change nothing until one is set.

```foundation
fn NewSearchMetaDetails() SearchMetaDetails
```

### `NewSearchMetas`

Starts an empty answer to GetResultMetas.

```foundation
fn NewSearchMetas() SearchMetas
```

### `NewSearchProvider`

A provider that answers through search.

```foundation
fn NewSearchProvider(id String, name String, kind SearchProviderKind, $search fn(String, $Option<concurrent.Cancellation>, $fn($col.Vec<SearchResult>) void) void) SearchProvider
```

### `NewSearchResult`

new SearchResult(provider, title, description, icon_name, gicon, action_id).

```foundation
fn NewSearchResult(provider SearchProvider, title String, description Option<String>, iconName Option<String>, gicon Option<gio.Icon>, actionId Option<String>) SearchResult
```

### `NewSearchResultFrom`

A result of the provider with the given id and name, for providers that build results inside their own search.

```foundation
fn NewSearchResultFrom(providerId String, providerName String, title String, description Option<String>, iconName Option<String>, gicon Option<gio.Icon>, actionId Option<String>) SearchResult
```

### `NewSearchableExpanderRow`

Creates an expander row with a search field above a scrolling list.

```foundation
fn NewSearchableExpanderRow(title String, subtitle String, iconName String) SearchableExpanderRow
```

### `NewSectionedList`

Creates an empty list with a search field.

```foundation
fn NewSectionedList() SectionedList
```

### `NewSegmentedControl`

Creates the segmented control: buttons in one track with a springing
accent pill under the current one.

```foundation
fn NewSegmentedControl() Switcher
```

### `NewSelectionItem`

Returns a choice whose value is its text.

```foundation
fn NewSelectionItem(label String) SelectionItem
```

### `NewSelectionRow`

Creates a selection row of plain choices, each value being its text.

```foundation
fn NewSelectionRow(title String, labels texts.List, current String) SelectionRow
```

### `NewShadeBin`

Creates a shade bin around a child.

```foundation
fn NewShadeBin(child sit.Widget) ShadeBin
```

### `NewSharedCounter`

A counter holding initial.

```foundation
fn NewSharedCounter(initial i32) SharedCounter
```

### `NewShellConfirmDialog`

Creates a full-screen confirmation, hidden; an empty icon or
description is left out.

```foundation
fn NewShellConfirmDialog(application Option<sit.Application>, title String, iconName String, description String, primaryLabel String, primaryStyle ConfirmActionStyle) ShellConfirmDialog
```

### `NewShellDialog`

Creates a shell dialog that draws its content on a card, with no
anchors.

```foundation
fn NewShellDialog(application Option<sit.Application>) ShellDialog
```

### `NewShortcutsDialog`

Creates a dialog listing the keyboard shortcuts of an application.
Every top-level menu of the menu bar becomes a group holding the items
that have an accelerator.

```foundation
fn NewShortcutsDialog(parent Option<sit.Window>, application sit.Application) AppDialog
```

### `NewSidebarRow`

Creates a sidebar navigation row with an icon and a title.

```foundation
fn NewSidebarRow(icon String, title String) SidebarRow
```

### `NewSidebarSectionLabel`

Creates an uppercase section heading for a sidebar.

```foundation
fn NewSidebarSectionLabel(title String) sit.Box
```

### `NewSidebarTabs`

Creates sidebar tabs, bound to a stack when one is given.

```foundation
fn NewSidebarTabs(stack Option<sit.Stack>) SidebarTabs
```

### `NewSignal`

Creates a signal without a value.

```foundation
fn NewSignal() Signal
```

### `NewSignalOf`

Creates a signal that carries a value.

```foundation
fn NewSignalOf<T>() SignalOf<T>
```

### `NewSkeleton`

Creates a placeholder of a shape and size; a negative width fills the
row.

```foundation
fn NewSkeleton(shape SkeletonShape, width i32, height i32) Skeleton
```

### `NewSkeletonGrid`

Creates a grid of placeholder tiles of a size, each with an optional
caption line.

```foundation
fn NewSkeletonGrid(count u32, tileWidth i32, tileHeight i32, caption bool) sit.FlowBox
```

### `NewSkeletonList`

Creates a list of placeholder rows, each with an optional avatar and two
lines of different lengths.

```foundation
fn NewSkeletonList(rows u32, avatar bool) sit.Box
```

### `NewSnapshotCover`

Paints a texture at its own size and lets events through.

```foundation
fn NewSnapshotCover(texture sit.Texture) CustomWidget
```

### `NewSourceMap`

Makes the small picture of the text of a source view.

```foundation
fn NewSourceMap(source SourceView) SourceMap
```

### `NewSourceSearch`

Starts a search in a buffer; its matches follow every change of the text.

```foundation
fn NewSourceSearch(buffer sit.TextBuffer, settings SourceSearchSettings) SourceSearch
```

### `NewSourceView`

Makes a source view with a new buffer.

```foundation
fn NewSourceView() SourceView
```

### `NewSourceViewWithBuffer`

Makes a source view showing a buffer.

```foundation
fn NewSourceViewWithBuffer(buffer sit.TextBuffer) SourceView
```

### `NewSparkLine`

Creates a sparkline holding size points; an empty colour follows the
system accent colour.

```foundation
fn NewSparkLine(size i32, color String) SparkLine
```

### `NewSpinRow`

Creates a row with a number field between min and max.

```foundation
fn NewSpinRow(title String, subtitle String, min f64, max f64, step f64, value f64) SpinRow
```

### `NewSplitView`

Creates a split view of a list and a detail.

```foundation
fn NewSplitView(list sit.Widget, detail sit.Widget) SplitView
```

