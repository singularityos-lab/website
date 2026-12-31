---
title: sinty part 5 of 10
description: Public Foundation API of sinty, part 5 of 10, generated from the .fn sources.
sidebar:
  order: 1.4545454545454546
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sinty).

Part 5 of 10 of the sinty reference (250 declarations).

- [Package overview](/developer/reference/libsinty/sinty/)
- [Previous part](/developer/reference/libsinty/sinty-part-04/)
- [Next part](/developer/reference/libsinty/sinty-part-06/)

## Functions

### `BezierParameter`

Solves the curve parameter whose x coordinate is x, for a cubic bezier
running from (0, 0) to (1, 1) with control points x1 and x2.

```foundation
fn BezierParameter(x1 f64, x2 f64, x f64) f64
```

### `BezierSolve`

Returns the eased progress of a CSS-style cubic bezier at time t.

```foundation
fn BezierSolve(x1 f64, y1 f64, x2 f64, y2 f64, t f64) f64
```

### `BindPluginTranslations`

Points the translations of a plugin at the folder that holds them and gives their domain.

```foundation
fn BindPluginTranslations(plugin AppPlugin) String
```

### `BubbleBandHeight`

Height of the band floating window bubbles cover at the top of a page.

```foundation
fn BubbleBandHeight() i32
```

### `BubblePrepare`

Styles a widget for a floating bubble bar.

```foundation
fn BubblePrepare(widget sit.Widget) void
```

### `BubblePriorityPinned`

Priority that keeps a bubble in the row whatever the width.

```foundation
fn BubblePriorityPinned() i32
```

### `BuildDragLiftIcon`

Builds the card of an item a drag carries: a picture of it with room
for a shadow, in a motion bin.

```foundation
fn BuildDragLiftIcon(item sit.Widget) MotionBin
```

### `BuildHubCard`

Builds a card for the Hub item dictionary or falls back to a text card.

```foundation
fn BuildHubCard(item Variant, $activate fn(String) void) sit.WidgetRef
```

### `BusAt`

Opens a connection of its own to the bus at an address, as g_dbus_connection_new_for_address_sync.

```foundation
fn BusAt(address String) Result<Bus, String>
```

### `BusCallNoAutoStart`

Returns the call flag that keeps the bus from starting a missing service.

```foundation
fn BusCallNoAutoStart() u32
```

### `BusErrorAccessDenied`

Makes the error reply name for a refused call.

```foundation
fn BusErrorAccessDenied() String
```

### `BusErrorFailed`

```foundation
fn BusErrorFailed() String
```

### `BusErrorUnknownMethod`

Makes the error reply name for an unknown method.

```foundation
fn BusErrorUnknownMethod() String
```

### `BusForAddress`

Connects to a bus address of its own, as g_dbus_connection_new_for_address_sync does for a message bus.

```foundation
fn BusForAddress(address String) Result<Bus, String>
```

### `BusMatchArgumentNamespace`

Returns the signal flag that matches the first argument as a bus name
namespace instead of a whole name.

```foundation
fn BusMatchArgumentNamespace() u32
```

### `BusProbeAddress`

Connects to a bus address as an authenticated message bus client and closes the connection again, as
g_dbus_connection_new_for_address_sync followed by g_dbus_connection_close_sync; the error tells why it failed.

```foundation
fn BusProbeAddress(address String) Result<void, String>
```

### `BusProxyFlagsDoNotAutoStart`

G_DBUS_PROXY_FLAGS_DO_NOT_AUTO_START.

```foundation
fn BusProxyFlagsDoNotAutoStart() u32
```

### `BusProxyFlagsDoNotAutoStartAtConstruction`

G_DBUS_PROXY_FLAGS_DO_NOT_AUTO_START_AT_CONSTRUCTION.

```foundation
fn BusProxyFlagsDoNotAutoStartAtConstruction() u32
```

### `BusProxyFlagsDoNotConnectSignals`

G_DBUS_PROXY_FLAGS_DO_NOT_CONNECT_SIGNALS.

```foundation
fn BusProxyFlagsDoNotConnectSignals() u32
```

### `BusProxyFlagsDoNotLoadProperties`

G_DBUS_PROXY_FLAGS_DO_NOT_LOAD_PROPERTIES.

```foundation
fn BusProxyFlagsDoNotLoadProperties() u32
```

### `BusProxyFlagsGetInvalidatedProperties`

G_DBUS_PROXY_FLAGS_GET_INVALIDATED_PROPERTIES.

```foundation
fn BusProxyFlagsGetInvalidatedProperties() u32
```

### `BusProxyFlagsNone`

G_DBUS_PROXY_FLAGS_NONE.

```foundation
fn BusProxyFlagsNone() u32
```

### `CachedTask`

Declares a worker task whose bytes another app may already have
computed: with sinty-compute, the bytes stored under the id and key are
reused, otherwise work makes them. The main thread then applies them.

```foundation
fn CachedTask<A, W transferable StartupBytesWork<W>>(id String, category StartupCategory, key String, $work W, $apply fn(&A, StartupContext, bytes.Bytes) Result<void, StartupError>) StartupStep<A>
```

### `CalendarAgendaDayHeader`

CalendarAgenda.day_header.

```foundation
fn CalendarAgendaDayHeader(day gio.DateTime, compact bool) sit.Label
```

### `CalendarAgendaEventRow`

CalendarAgenda.event_row.

```foundation
fn CalendarAgendaEventRow(evt CalendarEvent) sit.Button
```

### `CalendarCopyEvents`

Copies a list of events.

```foundation
fn CalendarCopyEvents(values col.Vec<CalendarEvent>) col.Vec<CalendarEvent>
```

### `CalendarCopyTexts`

Copies a text list.

```foundation
fn CalendarCopyTexts(values texts.List) texts.List
```

### `CalendarCoversDay`

CalendarLayout.covers_day.

```foundation
fn CalendarCoversDay(evt CalendarEvent, day gio.DateTime) bool
```

### `CalendarDayStart`

CalendarLayout.day_start.

```foundation
fn CalendarDayStart(date gio.DateTime) Option<gio.DateTime>
```

### `CalendarDaysInMonth`

Returns how many days a month has.

```foundation
fn CalendarDaysInMonth(year i32, month i32) i32
```

### `CalendarDir`

LocalProvider.calendar_dir.

```foundation
fn CalendarDir() String
```

### `CalendarExpand`

LocalProvider.expand.

```foundation
fn CalendarExpand(source col.Vec<CalendarEvent>, start gio.DateTime, end gio.DateTime, calendarId String, fallbackColor String) col.Vec<CalendarEvent>
```

### `CalendarFirstWeekday`

Returns the first day of the week for the time locale: 1 for Monday,
7 for Sunday.

```foundation
fn CalendarFirstWeekday() i32
```

### `CalendarGenerateColor`

CalendarManager.generate_color.

```foundation
fn CalendarGenerateColor(seed String) String
```

### `CalendarHourHeight`

CalendarTimeGrid.HOUR_H.

```foundation
fn CalendarHourHeight() i32
```

### `CalendarManagerDefault`

CalendarManager.get_default.

```foundation
fn CalendarManagerDefault() CalendarManager
```

### `CalendarNavPickerFrom`

Reopens a calendar picker through its typed root.

```foundation
fn CalendarNavPickerFrom(widget sit.Widget) Option<CalendarNavPicker>
```

### `CalendarSameDay`

CalendarLayout.same_day.

```foundation
fn CalendarSameDay(a gio.DateTime, b gio.DateTime) bool
```

### `CalendarSpansDays`

CalendarLayout.spans_days.

```foundation
fn CalendarSpansDays(evt CalendarEvent) bool
```

### `CalendarTimeLabel`

CalendarLayout.time_label.

```foundation
fn CalendarTimeLabel(time gio.DateTime) String
```

### `CalendarTimeRange`

CalendarLayout.time_range.

```foundation
fn CalendarTimeRange(evt CalendarEvent) String
```

### `CalendarTint`

CalendarLayout.tint.

```foundation
fn CalendarTint(widget sit.Widget, color String) void
```

### `CalendarWeekStart`

CalendarLayout.week_start.

```foundation
fn CalendarWeekStart(date gio.DateTime) Option<gio.DateTime>
```

### `CalendarWeekdayLabel`

Returns the name of the weekday shown in a column of a month grid.

```foundation
fn CalendarWeekdayLabel(column i32, abbreviated bool) String
```

### `CalendarWeekdayName`

Returns the name of a weekday, 1 for Monday to 7 for Sunday.

```foundation
fn CalendarWeekdayName(weekday i32, abbreviated bool) String
```

### `CallCancellable`

Calls a bus method and allows the caller to cancel it before the timeout.

```foundation
fn CallCancellable(bus Bus, name String, path String, iface String, method String, parameters Variant, flags u32, limit i32, cancel concurrent.Cancellation, $done fn(Option<Variant>, String) void) void
```

### `CallCapability`

Calls a method of the app that answers an interface, starting the app
first when it is not running. The handler gets the reply, or nothing and
the reason.

```foundation
fn CallCapability(named String, method String, parameters Variant, $done fn(Option<Variant>, String) void) void
```

### `CallCapabilityAndForget`

Calls a method of the app that answers an interface and reports only
failures, as warnings.

```foundation
fn CallCapabilityAndForget(named String, method String, parameters Variant) void
```

### `CallCapabilitySync`

Calls a method of the app that answers an interface and waits for the
reply, starting the app first when it is not running.

```foundation
fn CallCapabilitySync(named String, method String, parameters Variant) Result<Variant, String>
```

### `CallOf`

Reads the call sent by ExportCalls.

```foundation
fn CallOf($item EventItem) Call
```

### `CancelCapturedCommand`

Cancels the current command and suppresses its completion.

```foundation
fn CancelCapturedCommand(&owner CommandCapture) void
```

### `CancelMotion`

```foundation
fn CancelMotion<T Animatable>(target T, property String) void
```

### `CapabilityAvailable`

Tells whether an installed app answers an interface.

```foundation
fn CapabilityAvailable(named String) bool
```

### `CapabilityProvider`

Finds the installed app that answers an interface. The user's
capability files come first, then the system's in their order.

```foundation
fn CapabilityProvider(named String) Option<ContractProvider>
```

### `CaptureWidget`

Renders a mapped widget into a PNG file and tells whether it worked.

```foundation
fn CaptureWidget(widget sit.Widget, path String) bool
```

### `CaptureWidgetTexture`

Renders a mapped widget as it shows now, at its own size, or none when
it has no size, no renderer or is not mapped.

```foundation
fn CaptureWidgetTexture(widget sit.Widget) Option<sit.Texture>
```

### `CarouselFrom`

Reopens a carousel through its typed root.

```foundation
fn CarouselFrom(widget sit.Widget) Option<Carousel>
```

### `Cascade`

Reveals widgets one after the other with a stagger.

```foundation
fn Cascade(widgets col.Vec<sit.WidgetRef>, preset Preset, step u32, cap u32) AnimationGroup
```

### `CastI32`

The low 32 bits of a 64-bit number read as signed, what the C cast (int) int64 gives.

```foundation
fn CastI32(value i64) i32
```

### `CastU64`

A 64-bit number read as unsigned, what the C cast (uint64) int64 gives.

```foundation
fn CastU64(value i64) u64
```

### `CastU8`

The low 8 bits of a number, what the C cast (char) or (guchar) keeps.

```foundation
fn CastU8(value i64) u8
```

### `CeilToInt`

Rounds a number up to the next integer, clamped to the i32 range.

```foundation
fn CeilToInt(value f64) i32
```

### `ChangeOrganization`

Enrolls with a server, code and device name or leaves the organization.

```foundation
fn ChangeOrganization(bus Bus, enroll bool, server String, code String, name String, $done fn(bool, String) void) void
```

### `CheckModuleAbi`

CheckModuleAbi: refuses a module built for another ABI.

```foundation
fn CheckModuleAbi(module FnModule) Result<void, String>
```

### `ChildTransformOf`

Returns the transform of a child, creating it on first use.

```foundation
fn ChildTransformOf(child sit.Widget) ChildTransform
```

### `ChipId`

Returns the id of the chip that came with an event.

```foundation
fn ChipId(item sit.Widget) String
```

### `ChipOf`

Finds the chip a widget is the root of.

```foundation
fn ChipOf(widget sit.Widget) Option<Chip>
```

### `ChoiceButtonFrom`

Reopens a choice control through its typed button.

```foundation
fn ChoiceButtonFrom(widget sit.Widget) Option<ChoiceButton>
```

### `ChooseOpenFile`

Asks for a file to open and posts the chosen path.

```foundation
fn ChooseOpenFile(window sit.IsWindow, title String, filterName String, suffix String, emitter Emitter, code u64) void
```

### `ChooseSaveFile`

Asks where to save a file and posts the chosen path.

```foundation
fn ChooseSaveFile(window sit.IsWindow, title String, initialName String, emitter Emitter, code u64) void
```

### `ChooseWatchFace`

Makes a watch face current.

```foundation
fn ChooseWatchFace(face WatchFaceProvider) void
```

### `CircularProgressFrom`

Wraps a ring made by NewCircularProgress.

```foundation
fn CircularProgressFrom(widget sit.Widget) CircularProgress
```

### `ClaimWindowStartEdge`

Counts a view claiming the start edge of its window, so the window
stops opening its sidebar drawer from that edge while the claim holds.

```foundation
fn ClaimWindowStartEdge(widget sit.Widget, claim bool) bool
```

### `ClampMaximum`

Returns the widest a clamp lets its child grow.

```foundation
fn ClampMaximum(clamp sit.Widget) i32
```

### `ClearBox`

Removes every child of a box.

```foundation
fn ClearBox(box sit.Box) void
```

### `ClearThemeOverride`

Drops the forced colour mode.

```foundation
fn ClearThemeOverride() void
```

### `ClipboardHasOnlyImage`

Reports whether clipboard data offers an image and no text.

```foundation
fn ClipboardHasOnlyImage(widget sit.Widget) bool
```

### `CloneOption`

Returns another owner of what an option holds.

```foundation
fn CloneOption<T>(value Option<T>, clone fn(T) T) Option<T>
```

### `CloseCommandInput`

```foundation
fn CloseCommandInput(process CommandProcess) void
```

### `CloseDialogOf`

Closes the dialog a window belongs to, as its CloseDialog does. False when the window is not a dialog.

```foundation
fn CloseDialogOf(window sit.Window) bool
```

### `ClosePortalDescriptor`

Closes a descriptor that OpenCamera gave.

```foundation
fn ClosePortalDescriptor(descriptor i32) void
```

### `CloseScreenShare`

Ends a screen share for everyone who sees it, waiting at most two seconds.

```foundation
fn CloseScreenShare(session String) void
```

### `ColorCss`

Formats a colour for CSS as rgba(r, g, b, a).

```foundation
fn ColorCss(color Color) String
```

### `ColorFormatFromId`

Returns the format with an identifier, or Hex when none matches.

```foundation
fn ColorFormatFromId(id String) ColorFormat
```

### `ColorFormatId`

Returns the stable identifier of a format, as stored in settings.

```foundation
fn ColorFormatId(notation ColorFormat) String
```

### `ColorFormatLabel`

Returns the name of a format as shown to people.

```foundation
fn ColorFormatLabel(notation ColorFormat) String
```

### `ColorFromHex`

Parses #rgb, #rgba, #rrggbb or #rrggbbaa, with or without the #.

```foundation
fn ColorFromHex(source String) Option<Color>
```

### `ColorHex`

Formats a colour as #rrggbb, ignoring alpha.

```foundation
fn ColorHex(color Color) String
```

### `ColorHexWith`

Formats a colour as #rrggbb, adding the alpha byte when the colour is
translucent or when alpha is asked for.

```foundation
fn ColorHexWith(color Color, alpha bool, upper bool) String
```

### `ColorSchemePreviewFrom`

Reconstructs a ColorSchemePreview handle from its widget pointer.

SAFETY: pointer must be a widget created by NewColorSchemePreview.

```foundation
fn ColorSchemePreviewFrom(widget sit.Widget) ColorSchemePreview
```

### `ColorSchemeRowFrom`

Reconstructs a ColorSchemeRow handle from its list row pointer.

SAFETY: pointer must be a list row created by NewColorSchemeRow.

```foundation
fn ColorSchemeRowFrom(widget sit.Widget) ColorSchemeRow
```

### `ColorSwatchFrom`

Wraps a swatch made by NewColorSwatch.

```foundation
fn ColorSwatchFrom(widget sit.Widget) ColorSwatch
```

### `ColorValue`

Converts a #rrggbb colour to a 0xRRGGBB number.

```foundation
fn ColorValue(hex String) u32
```

### `CommandFlagsCapture`

Captures the standard output and error of the program.

```foundation
fn CommandFlagsCapture() u32
```

### `CommandFlagsQuiet`

Hides the output of the program.

```foundation
fn CommandFlagsQuiet() u32
```

### `CommandLineArguments`

Reads the arguments of a command line forwarded by another instance.

```foundation
fn CommandLineArguments(item EventItem) texts.List
```

### `CommandLineDirectory`

Reads the working directory of a forwarded command line.

```foundation
fn CommandLineDirectory(item EventItem) String
```

### `CommandLineRequest`

Reads the files among command line arguments as an open request, or an activation when there are none.

```foundation
fn CommandLineRequest(arguments texts.List, directory String) Option<StartupRequest>
```

### `CommandList`

Copies a text list into the form LaunchCommand takes for its words.

```foundation
fn CommandList(values texts.List) own collections.List<String>
```

### `CommandPaletteFrom`

Wraps a palette made by NewCommandPalette.

```foundation
fn CommandPaletteFrom(pointer sit.Widget) CommandPalette
```

### `CommandVector`

Copies a text list into the form LaunchSubprocess takes for its arguments and its environment.

```foundation
fn CommandVector(values texts.List) col.Vec<String>
```

### `CompareFilenames`

Compares file names the way people read them: numbers by their value, a dot before anything else.

```foundation
fn CompareFilenames(left String, right String) i32
```

### `CompareLines`

Lists the runs of lines that differ between two texts.

```foundation
fn CompareLines(oldText String, newText String) col.Vec<LineChange>
```

### `ComposeMessage`

Starts writing to a person in the messaging app.

```foundation
fn ComposeMessage(person String, address String, content String) void
```

### `ComputeAvailable`

Tells whether sinty-compute is installed.

```foundation
fn ComputeAvailable() bool
```

### `ComputeKey`

Derives a cache key from a kind and the bytes that identify the input.

```foundation
fn ComputeKey(kind String, data bytes.Bytes) own bytes.Bytes
```

### `ComputePrimaryColor`

Finds the most vibrant pixel of an image and returns it as a CSS hex
string, "#555555" when every pixel is muted and "#3584e4" when the image
cannot be loaded.

```foundation
fn ComputePrimaryColor(path String) String
```

### `Conceal`

Fades a widget out; a motion bin around it also slides or shrinks it
with the preset.

```foundation
fn Conceal(widget sit.Widget, preset Preset, delay u32) AnimationGroup
```

### `ConfigureWatchFace`

Updates a native view after a setting changes.

```foundation
fn ConfigureWatchFace(widget sit.Widget, face WatchFaceProvider) void
```

### `ConflictedCopyBody`

Returns the body of a copy kept when two edits of a note cannot be
merged: the first line is marked as a conflicted copy.

```foundation
fn ConflictedCopyBody(content String) String
```

### `ConicGradient`

Paints a gradient around a centre, rotated by an angle in degrees.

```foundation
fn ConicGradient(snapshot Snapshot, x f64, y f64, radius f64, angle f64, stops col.Vec<ColorStop>) void
```

### `ConnectActionStateChanged`

```foundation
fn ConnectActionStateChanged(group sit.IsActionGroup, $handler fn(String, Variant) void) sit.Subscription
```

### `ConnectMenuChanged`

```foundation
fn ConnectMenuChanged(model sit.MenuModel, $changed fn(sit.MenuModel) void) sit.Subscription
```

### `ConnectThemeModeChanged`

```foundation
fn ConnectThemeModeChanged($handler fn() void) i32
```

### `ContainBounds`

Returns the largest rectangle of a content aspect that fits a size,
centred in it.

```foundation
fn ContainBounds(width f64, height f64, contentWidth f64, contentHeight f64) Bounds
```

### `ContentBinFloor`

Floor under which a content bin clips its child instead of forcing the
window wider.

```foundation
fn ContentBinFloor() i32
```

### `ContentTypeIcon`

Returns the themed icon of a content type, or the generic text icon when
the type is unknown.

```foundation
fn ContentTypeIcon(kind String) gio.Icon
```

### `ContextMenuFrom`

```foundation
fn ContextMenuFrom(widget sit.Widget) ContextMenu
```

### `ContextRibbonOf`

Returns the ribbon a widget is, if it was made by NewContextRibbon.

```foundation
fn ContextRibbonOf(widget sit.Widget) Option<ContextRibbon>
```

### `ContractCalendar`

The interface of apps that keep a calendar.

```foundation
fn ContractCalendar() String
```

### `ContractCollab`

The interface of apps that share documents for editing together.

```foundation
fn ContractCollab() String
```

### `ContractColors`

The interface of apps that pick colours.

```foundation
fn ContractColors() String
```

### `ContractMail`

The interface of apps that send mail.

```foundation
fn ContractMail() String
```

### `ContractMaps`

The interface of apps that show places on a map.

```foundation
fn ContractMaps() String
```

### `ContractMessages`

The interface of apps that send messages.

```foundation
fn ContractMessages() String
```

### `ContractNotes`

The interface of apps that keep notes.

```foundation
fn ContractNotes() String
```

### `ContractProviderFromFile`

Reads a provider from a capability file; files that do not name a
valid interface, bus name and object path give nothing.

```foundation
fn ContractProviderFromFile(path String) Option<ContractProvider>
```

### `ContractSpreadsheet`

The interface of apps that edit spreadsheets.

```foundation
fn ContractSpreadsheet() String
```

### `ContractTasks`

The interface of apps that keep tasks.

```foundation
fn ContractTasks() String
```

### `ContractTranslate`

The interface of apps that translate text for people.

```foundation
fn ContractTranslate() String
```

### `ContractTranslation`

The interface of services that translate text for other apps.

```foundation
fn ContractTranslation() String
```

### `ContractWeather`

The interface of apps that report the weather.

```foundation
fn ContractWeather() String
```

### `ContrastForegroundFor`

Returns white or the dark accent text colour, whichever reads better
on a background; white wins from a ratio of 3.

```foundation
fn ContrastForegroundFor(background String) String
```

### `ContrastRatio`

Returns the WCAG contrast ratio of two colours, from 1 to 21.

```foundation
fn ContrastRatio(first Color, second Color) f64
```

### `CopyDispatcher`

Another handle on a UI loop, when there is one.

```foundation
fn CopyDispatcher(dispatcher Option<sit.UiDispatcher>) Option<sit.UiDispatcher>
```

### `CopyText`

Copies text to the clipboard of a widget's display.

```foundation
fn CopyText(widget sit.Widget, value String) void
```

### `CopyTextToDisplay`

Copies text to the default display clipboard.

```foundation
fn CopyTextToDisplay(value String) void
```

### `Cosine`

Returns the cosine of an angle in radians.

```foundation
fn Cosine(value f64) f64
```

### `CreateAppMenuPopover`

Creates a popover with the menu bar of an application, if it has one.

```foundation
fn CreateAppMenuPopover(application sit.Application) Option<sit.PopoverMenu>
```

### `Crossfade`

Fades one widget out and another in; the first is hidden at the end.

```foundation
fn Crossfade(from sit.Widget, to sit.Widget) AnimationGroup
```

### `CurrentAccent`

Returns the accent colour the desktop uses now.

```foundation
fn CurrentAccent() Color
```

### `CurrentAccentForeground`

Returns the text colour drawn over the current accent.

```foundation
fn CurrentAccentForeground() Color
```

### `CurrentAccentForegroundHex`

Returns the text colour drawn over the current accent as #rrggbb.

```foundation
fn CurrentAccentForegroundHex() String
```

### `CurrentAccentHex`

Returns the accent colour the desktop uses now as #rrggbb.

```foundation
fn CurrentAccentHex() String
```

### `CurrentEnvironment`

Lists the process environment as NAME=value entries.

```foundation
fn CurrentEnvironment() texts.List
```

### `CurrentGlassTuning`

```foundation
fn CurrentGlassTuning() GlassTuning
```

### `CurrentWatchFace`

Returns the selected face, falling back to Meridian for a missing provider.

```foundation
fn CurrentWatchFace(faces col.Vec<WatchFaceProvider>) String
```

### `CurveCss`

Returns a curve as a CSS timing function.

```foundation
fn CurveCss(curve Curve) String
```

### `CurveCssName`

Returns the CSS name of a curve, as in --motion-curve-enter.

```foundation
fn CurveCssName(curve Curve) String
```

### `CurveEase`

Returns the eased progress of a curve at a linear progress t.

```foundation
fn CurveEase(curve Curve, t f64) f64
```

### `CurvePoints`

Returns the bezier control points of a curve.

```foundation
fn CurvePoints(curve Curve) CurveControl
```

### `CustomWidgetOf`

```foundation
fn CustomWidgetOf(widget sit.Widget) CustomWidget
```

### `DBusActionGroupGet`

g_dbus_action_group_get: the remote action group exported at path by the owner.

```foundation
fn DBusActionGroupGet(owner String, path String) DBusActionGroup
```

### `DBusMenuModelGet`

g_dbus_menu_model_get: the remote org.gtk.Menus model exported at path by the owner.

```foundation
fn DBusMenuModelGet(owner String, path String) sit.MenuModel
```

### `DaemonHold`

Keeps the running program alive until DaemonRelease.

```foundation
fn DaemonHold() void
```

### `DaemonQuit`

Ends the running program after the current event.

```foundation
fn DaemonQuit() void
```

### `DaemonRelease`

Ends one DaemonHold; the program ends when nothing holds it for the idle time.

```foundation
fn DaemonRelease() void
```

### `DaemonRunning`

```foundation
fn DaemonRunning(owner sit.Widget, key String) bool
```

### `DataGridViewFrom`

Reopens a data grid through its typed root.

```foundation
fn DataGridViewFrom(widget sit.Widget) Option<DataGridView>
```

### `DataListViewFrom`

Reopens a table through its typed root.

```foundation
fn DataListViewFrom(widget sit.Widget) Option<DataListView>
```

### `DbusmenuMenuitemChild`

Dbusmenu.Menuitem.get_children entry at index.

```foundation
fn DbusmenuMenuitemChild(item DbusmenuMenuitem, itemIndex i32) Option<DbusmenuMenuitem>
```

### `DbusmenuMenuitemChildCount`

Dbusmenu.Menuitem.get_children count.

```foundation
fn DbusmenuMenuitemChildCount(item DbusmenuMenuitem) i32
```

### `DbusmenuMenuitemEventActivated`

Dbusmenu.MENUITEM_EVENT_ACTIVATED.

```foundation
fn DbusmenuMenuitemEventActivated() String
```

### `DbusmenuMenuitemEventClosed`

Dbusmenu.MENUITEM_EVENT_CLOSED.

```foundation
fn DbusmenuMenuitemEventClosed() String
```

### `DbusmenuMenuitemEventOpened`

Dbusmenu.MENUITEM_EVENT_OPENED.

```foundation
fn DbusmenuMenuitemEventOpened() String
```

### `DeclarativeShareTargetFromFile`

DeclarativeShareTarget.from_file.

```foundation
fn DeclarativeShareTargetFromFile(filePath String) Option<DeclarativeShareTarget>
```

### `DeclarativeShareTargetGroup`

DeclarativeShareTarget.GROUP.

```foundation
fn DeclarativeShareTargetGroup() String
```

### `DecodeScaledImage`

Decodes an image held in memory and scales it to fit a size in pixels.

```foundation
fn DecodeScaledImage(data bytes.Bytes, width i32, height i32) Result<ScaledImage, ImageLoadError>
```

### `DecorationLayout`

Returns the window button layout, such as ":minimize,maximize,close":
the desktop preference first, then the toolkit setting.

```foundation
fn DecorationLayout() String
```

### `DefaultAppForType`

Returns the default application for the content type.

```foundation
fn DefaultAppForType(mime String) Option<DesktopApp>
```

### `DefaultApplication`

Returns the registered application of the current process.

```foundation
fn DefaultApplication() Option<sit.Application>
```

### `DefaultAssetLibrary`

Returns the shared asset library for the UI loop.

```foundation
fn DefaultAssetLibrary() AssetLibrary
```

### `DefaultAssetLibraryPath`

Returns the library file: SINGULARITY_ASSET_LIBRARY when set, otherwise
singularity/library/assets.json in the user data folder.

```foundation
fn DefaultAssetLibraryPath() String
```

### `DefaultFocusStatus`

Returns the shared Focus state, connected on first use.

```foundation
fn DefaultFocusStatus() FocusStatus
```

### `DefaultNoteStore`

Returns the shared store, loading notes and starting its directory watch.

```foundation
fn DefaultNoteStore() NoteStore
```

### `DefaultNotesDir`

Returns the notes folder: SINGULARITY_NOTES_DIR when set, otherwise
singularity/notes in the user data folder.

```foundation
fn DefaultNotesDir() String
```

### `DefaultScreenReaderConfig`

Returns the configuration of a system that says nothing about its screen reader.

```foundation
fn DefaultScreenReaderConfig() ScreenReaderConfig
```

### `DefaultSpellChecker`

```foundation
fn DefaultSpellChecker() SpellChecker
```

### `DescribeAction`

Gives a shortcut the name and the group the desktop lists it under; an empty group keeps the one of the menu bar.

```foundation
fn DescribeAction(detailedAction String, label String, group String) void
```

### `DescribedAppArea`

Returns the area of an app whose described settings carry the profile
flag, or nothing when the app describes none.

```foundation
fn DescribedAppArea(appId String, label String, iconName String) Option<ProfileArea>
```

### `DescribedApps`

Returns the ids of the apps that describe their settings, each once,
the user folder first.

```foundation
fn DescribedApps() texts.List
```

### `DesktopAppForExecutable`

Finds an installed application by desktop id, then by executable basename.

```foundation
fn DesktopAppForExecutable(name String) Option<DesktopApp>
```

### `DesktopAppForFile`

Finds the application whose desktop file is at the given path.

```foundation
fn DesktopAppForFile(filename String) Option<DesktopApp>
```

### `DesktopAppForId`

Finds an installed application by desktop id and uses its display name.

```foundation
fn DesktopAppForId(id String) Option<DesktopApp>
```

### `DesktopAppForProcess`

Finds the app a process belongs to: the desktop file its launcher
recorded in its environment, then the app for its program name.

```foundation
fn DesktopAppForProcess(pid i32) Option<DesktopApp>
```

### `DesktopAppInstalled`

Tells whether an application with this id, without .desktop, is
installed.

```foundation
fn DesktopAppInstalled(appId String) bool
```

### `DesktopApps`

Lists installed applications with a desktop id in system order.

```foundation
fn DesktopApps() col.Vec<DesktopApp>
```

### `DetailPaneFrom`

Wraps a detail pane found by walking the widget tree.

```foundation
fn DetailPaneFrom(widget sit.Widget) DetailPane
```

### `DeviceScale`

Returns the scale of the surface a widget draws on, such as 2 on a
HiDPI output, or its integer scale factor before it is shown.

```foundation
fn DeviceScale(widget sit.Widget) f64
```

### `DeviceTreeCompatibles`

The names in /proc/device-tree/compatible, in order; empty when the file cannot be read.

```foundation
fn DeviceTreeCompatibles() texts.List
```

### `DisconnectThemeModeChanged`

```foundation
fn DisconnectThemeModeChanged(id i32) void
```

### `DiscoverGitRepo`

Finds the top folder of the repository a folder belongs to.

```foundation
fn DiscoverGitRepo(directory String, $done fn(Option<String>) void) void
```

### `DispatchWork`

Cancels work with its widget and applies the result on the main thread.

```foundation
fn DispatchWork(&queue Async<u8>, owner sit.Widget, qos Qos, $work transferable fn(concurrent.Cancellation) Option<transferable fn() void>) void
```

### `DockMenuReplyPathFor`

Returns the D-Bus reply object path for a dock menu app id.

```foundation
fn DockMenuReplyPathFor(appId String) String
```

### `DragLiftDimOpacity`

Returns the opacity an item keeps in place while it is dragged.

```foundation
fn DragLiftDimOpacity() f64
```

### `DragLiftScale`

Returns how much a dragged item grows as it lifts.

```foundation
fn DragLiftScale() f64
```

### `DragLiftShadowRoom`

Returns the room around a drag icon for its shadow.

```foundation
fn DragLiftShadowRoom() i32
```

### `DrawnNumbersOf`

Animates custom numbers stored by a drawn widget.

```foundation
fn DrawnNumbersOf(widget sit.Widget) DrawnNumbers
```

### `DriveConditionParse`

Reads the condition text the service reports.

```foundation
fn DriveConditionParse(value String) DriveCondition
```

### `DriveHealthAll`

Lists every drive the health service knows.

```foundation
fn DriveHealthAll($done fn(Option<col.Vec<DriveHealth>>, String) void) void
```

### `DriveHealthBusName`

Returns the bus name of the disk health service.

```foundation
fn DriveHealthBusName() String
```

### `DriveHealthExplain`

Explains every reason behind the condition, one per line.

```foundation
fn DriveHealthExplain(health DriveHealth) String
```

### `DriveHealthFrom`

Reads one drive record from a variant.

```foundation
fn DriveHealthFrom(value Variant) Option<DriveHealth>
```

### `DriveHealthIcon`

Returns the icon that marks the condition.

```foundation
fn DriveHealthIcon(health DriveHealth) String
```

### `DriveHealthInterface`

Returns the interface of the disk health service.

```foundation
fn DriveHealthInterface() String
```

### `DriveHealthLookup`

Asks the health of one device; nothing when it is not known.

```foundation
fn DriveHealthLookup(device String, $done fn(Option<DriveHealth>, String) void) void
```

### `DriveHealthMonitorNew`

Starts following the health service.

```foundation
fn DriveHealthMonitorNew($changed fn(String, DriveCondition, texts.List, bool) void) DriveHealthMonitor
```

### `DriveHealthMonitorStop`

Stops following the health service.

```foundation
fn DriveHealthMonitorStop(monitor DriveHealthMonitor) void
```

### `DriveHealthObjectPath`

Returns the object path of the disk health service.

```foundation
fn DriveHealthObjectPath() String
```

### `DriveHealthReasonText`

Explains one reason code.

```foundation
fn DriveHealthReasonText(reason String) String
```

### `DriveHealthServiceRunning`

Tells whether the health service owns its name on the system bus.

```foundation
fn DriveHealthServiceRunning($done fn(bool) void) void
```

### `DriveHealthSummary`

Describes the condition in one line.

```foundation
fn DriveHealthSummary(health DriveHealth) String
```

### `DriveHealthTroubled`

Tells whether the drive is worn or failing.

```foundation
fn DriveHealthTroubled(health DriveHealth) bool
```

### `DurationCssName`

Returns the CSS name of a duration, as in --motion-duration-medium.

```foundation
fn DurationCssName(duration Duration) String
```

### `DurationExitMs`

Returns the milliseconds of a duration when something leaves.

```foundation
fn DurationExitMs(duration Duration) u32
```

### `DurationMs`

Returns the milliseconds of a duration.

```foundation
fn DurationMs(duration Duration) u32
```

### `EmailRowFrom`

Reconstructs an EmailRow handle from its list row pointer.

SAFETY: pointer must be a list row created by NewEmailRow.

```foundation
fn EmailRowFrom(widget sit.Widget) EmailRow
```

### `EndPresenting`

Ends a presentation started with BeginPresenting.

```foundation
fn EndPresenting(cookie u32) void
```

### `EnterBackgroundWork`

Lowers the calling thread now; Finish restores it.

```foundation
fn EnterBackgroundWork() BackgroundWork
```

### `EnterPopover`

Fades a popover in and grows its content from its anchor.

```foundation
fn EnterPopover(popover sit.Popover) void
```

### `EnterScale`

Returns the scale something enters from.

```foundation
fn EnterScale() f64
```

### `EntryRowOf`

```foundation
fn EntryRowOf(widget sit.Widget) Option<EntryRow>
```

### `EvaluateHotCorner`

Decides which hot corner a pointer at x hints at on an output of width
w, and whether it pushed far enough into the edge to arm it. lastX is
the previous position, or a negative number when unknown.

```foundation
fn EvaluateHotCorner(w i32, x f64, lastX f64, cornerSize i32, edgeTrigger i32, leftEnabled bool, rightEnabled bool, leftCorner i32, rightCorner i32) HotCornerHit
```

### `ExchangeHttp`

Sends a call and returns the answer. Blocks: call it from a worker.

```foundation
fn ExchangeHttp(call HttpCall) Result<HttpAnswer, String>
```

### `ExchangeHttpBytes`

ExchangeHttp with body in place of the Body of the call.

```foundation
fn ExchangeHttpBytes(call HttpCall, $body own bytes.Bytes) Result<HttpAnswer, String>
```

### `ExchangeOverSocket`

Connects, sends request and returns what the peer sends back until it closes the connection, at
most limit bytes. Blocks: call it from a worker.

```foundation
fn ExchangeOverSocket(host String, port u16, tls bool, trustAny bool, request bytes.Bytes, limit u64, timeoutSeconds u32) Result<own bytes.Bytes, String>
```

### `ExchangeOverUnixSocket`

Exchanges one byte request with a local stream and reads until EOF.

```foundation
fn ExchangeOverUnixSocket(path String, request bytes.Bytes, limit u64, seconds u32) Result<own bytes.Bytes, String>
```

### `ExchangeOverUnixSocketCancellable`

Exchanges one byte request with a local stream, interruptible by the token.

```foundation
fn ExchangeOverUnixSocketCancellable(path String, request bytes.Bytes, limit u64, seconds u32, cancel concurrent.Cancellation) Result<own bytes.Bytes, String>
```

### `ExcludePageTransition`

Keeps page motion off a stack.

```foundation
fn ExcludePageTransition(stack sit.Stack) void
```

### `ExcludePopoverMotion`

Keeps the entrance motion off a popover.

```foundation
fn ExcludePopoverMotion(popover sit.Popover) void
```

### `ExitFactor`

Returns how much shorter an exit is than an entrance.

```foundation
fn ExitFactor() f64
```

### `ExitScale`

Returns the scale something leaves to.

```foundation
fn ExitScale() f64
```

### `ExpanderRowFrom`

Returns the expander row whose list row is a widget.

```foundation
fn ExpanderRowFrom(row sit.Widget) ExpanderRow
```

### `Exponential`

Returns e raised to a power.

```foundation
fn Exponential(value f64) f64
```

### `ExportActionAccels`

Exports the keyboard shortcuts of an application on its object path, for the lists the desktop shows.

```foundation
fn ExportActionAccels(app sit.Application, bus Bus, path String) Result<own Export, String>
```

### `ExportAppAgent`

Serves the system agent at the application path. Every call reaches
the loop as code; read it with AgentCallOf.

```foundation
fn ExportAppAgent(application Application, emitter Emitter, code u64) Result<own Export, String>
```

### `ExportCalls`

Exports an object implementing one interface of an introspection
document. Every call reaches the application loop as code, with the
call as the event item; read it with CallOf and reply from the loop.

```foundation
fn ExportCalls(bus Bus, path String, xml String, iface String, emitter Emitter, code u64) Result<own Export, String>
```

### `ExportMigration`

Serves dev.sinty.Migration1 at the object path of an application.
Every call reaches the loop as code; hand it to MigrationService.

```foundation
fn ExportMigration(application Application, emitter Emitter, code u64) Result<own MigrationExport, String>
```

### `ExportMotionDebugIfRequested`

Exports dev.sinty.MotionDebug on the session bus once, when
SINGULARITY_MOTION_DEBUG is 1, so tests can drive the motion clock and
capture windows.

```foundation
fn ExportMotionDebugIfRequested() void
```

### `ExportSearchProvider`

Serves the desktop search at the application path plus
"/SearchProvider". Every call reaches the loop as code; read it with
SearchCallOf and answer with the Reply functions.

```foundation
fn ExportSearchProvider(application Application, emitter Emitter, code u64) Result<own Export, String>
```

### `ExportStartupBoot`

Exports the start-up state of an application as dev.sinty.Startup1 at
its object path: the plan kind, the state, the report, and a Milestone
signal for every milestone reached. The export lasts until dropped.

```foundation
fn ExportStartupBoot(app sit.Application, bus Bus, path String) Result<own Export, String>
```

### `ExtractPrimaryColor`

Returns the dominant colour of an image as a CSS hex string, from memory,
the accent-colors cache file or a new computation.

```foundation
fn ExtractPrimaryColor(path String) String
```

### `FailIntent`

Answers an intent with a failure the system agent shows.

```foundation
fn FailIntent(call AgentCall, failure IntentFailure, message String) void
```

### `FailIntentWithCode`

Answers an intent with a failure of GIO by its number, as an error of the domain G_IO_ERROR.

```foundation
fn FailIntentWithCode(call AgentCall, code i32, message String) void
```

### `FailUnknownIntent`

Answers an unknown intent.

```foundation
fn FailUnknownIntent(call AgentCall) void
```

### `FileActionFromFile`

Reads an entry declared in a key file; none when it is not valid or names no way to run it.

```foundation
fn FileActionFromFile(path String) Option<FileAction>
```

### `FileEventArrived`

Tells whether an event created or brought a file into the folder.

```foundation
fn FileEventArrived(event FileEvent) bool
```

### `FileExists`

Tells whether a path exists.

```foundation
fn FileExists(path String) bool
```

### `FileHistoryEnabled`

Tells whether the desktop keeps a history of opened files, so apps
and the dock may list recent documents. Unknown means yes.

```foundation
fn FileHistoryEnabled() bool
```

### `FileStem`

Returns a file name without its last extension.

```foundation
fn FileStem(name String) String
```

