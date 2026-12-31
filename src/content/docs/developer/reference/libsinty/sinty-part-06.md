---
title: sinty part 6 of 10
description: Public Foundation API of sinty, part 6 of 10, generated from the .fn sources.
sidebar:
  order: 1.5454545454545454
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sinty).

Part 6 of 10 of the sinty reference (250 declarations).

- [Package overview](/developer/reference/libsinty/sinty/)
- [Previous part](/developer/reference/libsinty/sinty-part-05/)
- [Next part](/developer/reference/libsinty/sinty-part-07/)

## Functions

### `FilesPluginHandle`

The text the entry of a module returns for its plugin.

```foundation
fn FilesPluginHandle(plugin FilesPlugin) String
```

### `FillCheckerboard`

Fills the current path with a light checkerboard of 8 pixel cells, the
backdrop for translucent colours, and clears the path.

```foundation
fn FillCheckerboard(canvas sit.Canvas, width f64, height f64) void
```

### `FindApp`

Finds an installed application by id, with or without .desktop, also
among the desktop files of the user that the menu has not indexed yet.

```foundation
fn FindApp(appId String) Option<gio.AppInfo>
```

### `FindData`

Finds a data file below the XDG data directories.

Returns an empty String when no directory has it.

```foundation
fn FindData(relative String) String
```

### `FindFreeCell`

Walks down then right from a cell, one grid step at a time, until taken
reports a free cell; a column that passes bottom wraps to originY.

```foundation
fn FindFreeCell(start GridCell, originY i32, grid i32, bottom i32, taken fn(i32, i32) bool) GridCell
```

### `FindLocaleFolder`

Gives the first folder that holds a catalog of a domain for one of the languages.

```foundation
fn FindLocaleFolder(domain String, folders texts.List, languages texts.List) Option<String>
```

### `FindOneTimeCode`

Finds the one-time code in a message: the candidate closest to a code
keyword, or a web OTP line bound to a domain. Title and sender help name
the service and may be empty.

```foundation
fn FindOneTimeCode(title String, body String, sender String) Option<OneTimeCode>
```

### `FindThemeDirectory`

Returns the folder of an installed theme that ships a Singularity
style sheet, or an empty text.

```foundation
fn FindThemeDirectory(name String) String
```

### `FinishProcess`

Ends the process with status once its loop is over, leaving the memory
it still holds to the system.

```foundation
fn FinishProcess(status i32) void
```

### `FinishSnapshotCrossfades`

Ends all running crossfades.

```foundation
fn FinishSnapshotCrossfades() void
```

### `FlashScreen`

Shows a full-screen white flash over every window, as a screenshot
does, and closes it after 350 ms.

```foundation
fn FlashScreen() void
```

### `FloatOf`

Converts a 64-bit integer to a float.

```foundation
fn FloatOf(value i64) f64
```

### `FloatOfInt`

Converts a 32-bit integer to a float.

```foundation
fn FloatOfInt(value i32) f64
```

### `FloatOfUnsigned`

Converts an unsigned 32-bit integer to a float.

```foundation
fn FloatOfUnsigned(value u32) f64
```

### `FnModuleAbiVersion`

FnModuleAbiVersion: the ABI major expected from every Fn module.

```foundation
fn FnModuleAbiVersion() u32
```

### `FocusBusName`

The bus name of the Focus state of the shell.

```foundation
fn FocusBusName() String
```

### `FocusInterface`

The interface of the Focus state of the shell.

```foundation
fn FocusInterface() String
```

### `FocusIsCancel`

Tells whether a widget is marked as the cancel one.

```foundation
fn FocusIsCancel(widget sit.Widget) bool
```

### `FocusIsCovered`

Tells whether something drawn over an overlay covers the centre of a
widget, seen from a root widget.

```foundation
fn FocusIsCovered(widget sit.Widget, root sit.Widget) bool
```

### `FocusIsPrimary`

Tells whether a widget is marked primary or is a suggested action.

```foundation
fn FocusIsPrimary(widget sit.Widget) bool
```

### `FocusKey`

Returns the widget's focus key, if it has one.

```foundation
fn FocusKey(widget sit.Widget) Option<String>
```

### `FocusObjectPath`

The object path of the Focus state of the shell.

```foundation
fn FocusObjectPath() String
```

### `FocusPathOf`

Returns the child index of each step from root down to target.

```foundation
fn FocusPathOf(target sit.Widget, root sit.Widget) vectors.Vec<i32>
```

### `FocusRetarget`

Asks the window of a widget to move focus to the widget with the key.

```foundation
fn FocusRetarget(widget sit.Widget, key String) void
```

### `FocusRingInterpolate`

```foundation
fn FocusRingInterpolate(from ringRect, to ringRect, t f64) ringRect
```

### `FocusRingTarget`

Returns the widget the ring goes around for a focused widget.

```foundation
fn FocusRingTarget(focus sit.Widget) sit.WidgetRef
```

### `FocusSetCancel`

Marks a widget as the one that cancels its surface.

```foundation
fn FocusSetCancel(widget sit.Widget, cancel bool) void
```

### `FocusSetKey`

Tags a widget with the key windows use to find it again.

```foundation
fn FocusSetKey(widget sit.Widget, key Option<String>) void
```

### `FocusSetPrimary`

Marks a widget as the one a window focuses first.

```foundation
fn FocusSetPrimary(widget sit.Widget, primary bool) void
```

### `FoldAngleProperty`

Returns the D-Bus property with the hinge angle.

```foundation
fn FoldAngleProperty() String
```

### `FoldCatalogEnv`

Returns the environment variable naming a fold catalog to use instead
of the installed ones.

```foundation
fn FoldCatalogEnv() String
```

### `FoldClosedBelow`

Returns the hinge angle below which the device counts as closed.

```foundation
fn FoldClosedBelow() f64
```

### `FoldDefault`

Returns the shared fold tracker, loading its device description on first use.

```foundation
fn FoldDefault() Fold
```

### `FoldDescriptionForConvertible`

Returns the description used for a convertible laptop without a
catalog entry.

```foundation
fn FoldDescriptionForConvertible() FoldDescription
```

### `FoldDescriptionPick`

Picks the catalog entry for the running device from its device-tree
compatibles, its DMI product name or its model; a single entry without
match rules always applies.

```foundation
fn FoldDescriptionPick(catalog String, compatibles texts.List, product String, model String) Option<FoldDescription>
```

### `FoldFlatFrom`

Returns the hinge angle from which the device counts as flat.

```foundation
fn FoldFlatFrom() f64
```

### `FoldHingeOffset`

Returns where a vertical hinge crosses a widget, from its left edge, when
the widget fills a maximized window on the inner screen of a half-open
foldable.

```foundation
fn FoldHingeOffset(widget sit.Widget) Option<i32>
```

### `FoldIsBuiltin`

Tells whether a connector names a built-in panel.

```foundation
fn FoldIsBuiltin(connector String) bool
```

### `FoldIsConvertibleChassis`

Tells whether a DMI chassis type is a convertible or a detachable.

```foundation
fn FoldIsConvertibleChassis(chassisType String) bool
```

### `FoldLoadDescription`

Finds the description of the running device: from the catalog named by
SINTY_FOLD_CATALOG, or from /etc/sinty/fold.json and the installed
singularity/folds.json files, or from a convertible chassis type.

```foundation
fn FoldLoadDescription() Option<FoldDescription>
```

### `FoldModelMatches`

Tells whether a model name is a catalog model name, whole: Flip7 FE
matches Flip7, Flip70 does not.

```foundation
fn FoldModelMatches(model String, wanted String) bool
```

### `FoldMonitorHeight`

Returns the height of a monitor in device pixels.

```foundation
fn FoldMonitorHeight(monitor sit.Monitor) i32
```

### `FoldMonitorWidth`

Returns the width of a monitor in device pixels.

```foundation
fn FoldMonitorWidth(monitor sit.Monitor) i32
```

### `FoldPostureFor`

Returns the posture for a lid state, a hinge angle in degrees, negative
when unknown, and the tablet mode switch.

```foundation
fn FoldPostureFor(lidClosed bool, hingeAngle f64, tabletMode bool) FoldPosture
```

### `FoldPostureId`

Returns the id of a posture, such as half-open.

```foundation
fn FoldPostureId(posture FoldPosture) String
```

### `FoldPostureIsOpen`

Tells whether a posture shows the inner screen.

```foundation
fn FoldPostureIsOpen(posture FoldPosture) bool
```

### `FoldPostureIsTablet`

Tells whether a posture is used as a tablet.

```foundation
fn FoldPostureIsTablet(posture FoldPosture) bool
```

### `FoldScreenBuiltin`

Returns the connector name that stands for any built-in panel.

```foundation
fn FoldScreenBuiltin() String
```

### `FoldTabletProperty`

Returns the D-Bus property with the tablet mode switch.

```foundation
fn FoldTabletProperty() String
```

### `FoldTabletop`

Returns where a horizontal hinge crosses a widget, from its top edge,
when a foldable stands half open like a laptop.

```foundation
fn FoldTabletop(widget sit.Widget) Option<i32>
```

### `FoldTentFrom`

Returns the hinge angle from which the device counts as a tent.

```foundation
fn FoldTentFrom() f64
```

### `FoldTentUntil`

Returns the hinge angle from which the device counts as folded back.

```foundation
fn FoldTentUntil() f64
```

### `FolderNames`

Lists the names in a directory.

```foundation
fn FolderNames(path String) texts.List
```

### `FontFileIcon`

The icon of a font file: a sample written in that font, kept until the file changes.

```foundation
fn FontFileIcon(file String, size i32) Option<sit.Texture>
```

### `ForegroundColor`

Returns the foreground colour the style gives a widget.

```foundation
fn ForegroundColor(widget sit.Widget) Color
```

### `ForgetSourceStyleScheme`

Stops a function started with OnSourceStyleScheme.

```foundation
fn ForgetSourceStyleScheme(buffer sit.TextBuffer, id i32) void
```

### `FormFactorApplyCssClass`

Keeps the form factor CSS class in sync with the current output.

```foundation
fn FormFactorApplyCssClass(widget sit.Widget, monitor Option<sit.Monitor>) void
```

### `FormFactorAt`

```foundation
fn FormFactorAt(monitor Option<sit.Monitor>) FormFactorKind
```

### `FormFactorAuto`

Returns the preference that picks the form factor from the hardware.

```foundation
fn FormFactorAuto() String
```

### `FormFactorClassify`

Guesses the kind of a screen from its connector and size in
millimetres.

```foundation
fn FormFactorClassify(connector String, widthMm i32, heightMm i32) FormFactorKind
```

### `FormFactorClassifyMain`

Guesses the kind of the main screen: only handheld kinds stand, the
rest count as desktop.

```foundation
fn FormFactorClassifyMain(connector String, widthMm i32, heightMm i32) FormFactorKind
```

### `FormFactorCurrent`

```foundation
fn FormFactorCurrent() FormFactorKind
```

### `FormFactorDefault`

Returns the shared tracker, reading environment and settings on first use.

```foundation
fn FormFactorDefault() FormFactor
```

### `FormFactorDetect`

```foundation
fn FormFactorDetect(monitor sit.Monitor) FormFactorKind
```

### `FormFactorEnv`

Returns the environment variable that forces a form factor.

```foundation
fn FormFactorEnv() String
```

### `FormFactorIsMain`

Reports whether this is the output hosting the shell.

```foundation
fn FormFactorIsMain(monitor sit.Monitor) bool
```

### `FormFactorIsProjection`

Tells whether an output description marks a projection.

```foundation
fn FormFactorIsProjection(description String) bool
```

### `FormFactorIsProjectionMonitor`

```foundation
fn FormFactorIsProjectionMonitor(monitor sit.Monitor) bool
```

### `FormFactorKey`

Returns the desktop settings key with the chosen form factor.

```foundation
fn FormFactorKey() String
```

### `FormFactorKindAt`

Returns a kind by its position in declaration order.

```foundation
fn FormFactorKindAt(index i32) FormFactorKind
```

### `FormFactorKindCount`

Counts the kinds.

```foundation
fn FormFactorKindCount() i32
```

### `FormFactorKindEquals`

Tells whether two kinds are the same.

```foundation
fn FormFactorKindEquals(first FormFactorKind, second FormFactorKind) bool
```

### `FormFactorKindId`

Returns the id of a kind, such as phone.

```foundation
fn FormFactorKindId(kind FormFactorKind) String
```

### `FormFactorKindIsFullScreen`

Tells whether a kind runs every window full screen.

```foundation
fn FormFactorKindIsFullScreen(kind FormFactorKind) bool
```

### `FormFactorKindIsHandheld`

Tells whether a kind is held in the hand.

```foundation
fn FormFactorKindIsHandheld(kind FormFactorKind) bool
```

### `FormFactorKindIsTouchFirst`

Tells whether a kind is used mostly by touch.

```foundation
fn FormFactorKindIsTouchFirst(kind FormFactorKind) bool
```

### `FormFactorKindParse`

Reads a kind id, ignoring case and surrounding spaces.

```foundation
fn FormFactorKindParse(id String) Option<FormFactorKind>
```

### `FormFactorMainMonitor`

```foundation
fn FormFactorMainMonitor() Option<sit.Monitor>
```

### `FormFactorMonitorOf`

```foundation
fn FormFactorMonitorOf(widget sit.Widget) Option<sit.Monitor>
```

### `FormFactorOfWidget`

```foundation
fn FormFactorOfWidget(widget sit.Widget) FormFactorKind
```

### `FormFactorOutputsEnv`

Returns the environment variable that forces per-output form factors.

```foundation
fn FormFactorOutputsEnv() String
```

### `FormFactorOutputsKey`

Returns the desktop settings key with the per-output form factors.

```foundation
fn FormFactorOutputsKey() String
```

### `FormFactorProjectedKind`

Reads the kind a projected output asks for from its description.

```foundation
fn FormFactorProjectedKind(description String) Option<FormFactorKind>
```

### `FormFactorProjectedMonitorKind`

```foundation
fn FormFactorProjectedMonitorKind(monitor sit.Monitor) Option<FormFactorKind>
```

### `FormFactorProjectionPrefix`

Returns the description prefix of projected outputs.

```foundation
fn FormFactorProjectionPrefix() String
```

### `FormFactorShellMonitorKey`

Returns the desktop settings key with the monitor that holds the shell.

```foundation
fn FormFactorShellMonitorKey() String
```

### `FormFactorsSupport`

Tells whether declared form factor ids include a kind; nothing declared
supports every kind.

```foundation
fn FormFactorsSupport(ids Option<texts.List>, kind FormFactorKind) bool
```

### `FormatColor`

Writes a colour in a notation, with upper-case digits for Hex when
asked.

```foundation
fn FormatColor(color Color, notation ColorFormat, upperHex bool) String
```

### `FormatNoteTime`

Formats seconds since 1970 as UTC, such as 2026-12-14T09:30:00Z.

```foundation
fn FormatNoteTime(seconds i64) String
```

### `FormatUnixLocal`

Formats a Unix time in the local time zone; empty when the time or the
format is not valid.

```foundation
fn FormatUnixLocal(seconds i64, format String) String
```

### `FormatUnixUtc`

Formats a Unix timestamp in UTC.

```foundation
fn FormatUnixUtc(seconds i64, format String) String
```

### `FormatUtcAsLocal`

Formats a moment given as a UTC date plus seconds after its midnight in
the local time zone; empty when it cannot be formatted.

```foundation
fn FormatUtcAsLocal(year i32, month i32, day i32, seconds f64, format String) String
```

### `FrostedGlass`

Returns the frosted glass for panels, tuned by the user.

```foundation
fn FrostedGlass() Glass
```

### `GettextDomainForApp`

The translations an app uses: the name of its program, or singularity- and the last part of its id.

```foundation
fn GettextDomainForApp(appId String, program String) String
```

### `GitFileStateOf`

Reads a state back from its number.

```foundation
fn GitFileStateOf(code i32) GitFileState
```

### `GlassAccelerated`

```foundation
fn GlassAccelerated(widget sit.Widget) bool
```

### `GlassOf`

Returns the glass of a material.

```foundation
fn GlassOf(material GlassMaterial) Glass
```

### `GlassSupported`

```foundation
fn GlassSupported() bool
```

### `GlobMatch`

Matches a name against a glob with * and ?.

```foundation
fn GlobMatch(pattern String, name String) bool
```

### `GuessSourceLanguage`

Picks the language id for a file from its name and guessed content
type, or "" when none fits.

```foundation
fn GuessSourceLanguage(fileName String) String
```

### `HandlesUriScheme`

Reports whether an installed application opens links of the given scheme.

```foundation
fn HandlesUriScheme(scheme String) bool
```

### `HasApp`

Tells whether an app with this id is installed.

```foundation
fn HasApp(appId String) bool
```

### `HasChosenDefaultApp`

Tells whether someone chose a default app for a kind of file in a
mimeapps.list file, instead of leaving it to the system order.

```foundation
fn HasChosenDefaultApp(contentType String) bool
```

### `HasDesktopApp`

Tells whether a desktop entry such as "dev.sinty.calendar" is installed.

```foundation
fn HasDesktopApp(appId String) bool
```

### `HasFloatingBubbles`

Tells whether the window of a widget draws its bubbles over the content.

```foundation
fn HasFloatingBubbles(widget sit.Widget) bool
```

### `HighlightSourceBufferNow`

```foundation
fn HighlightSourceBufferNow(buffer sit.TextBuffer) void
```

### `HingeSplitFrom`

Wraps a split made by NewHingeSplit.

```foundation
fn HingeSplitFrom(widget sit.Widget) HingeSplit
```

### `HingeSplitParts`

Works out the split of a HingeSplit of a height.

```foundation
fn HingeSplitParts(height i32, bottomNatural i32, overlay bool, onFold bool, foldAt i32) HingeParts
```

### `HoldTvDark`

Keeps one dark-theme hold per window in TV mode.

```foundation
fn HoldTvDark(entering bool) void
```

### `HoverControlsForWindow`

Creates a bubble row with the window controls requested by the desktop.

```foundation
fn HoverControlsForWindow(widget sit.Widget, withDrag bool, withClose bool) HoverControls
```

### `HsvToColor`

Converts hue, saturation and value into an opaque colour.

```foundation
fn HsvToColor(hue f64, saturation f64, value f64) Color
```

### `HsvToHex`

Formats hue, saturation and value as #rrggbb.

```foundation
fn HsvToHex(hue f64, saturation f64, value f64) String
```

### `HttpExchange`

Sends request over HTTP or verified HTTPS and returns the complete answer, or the failure as text.
Blocks: call it from a worker.

```foundation
fn HttpExchange($request httpx.Request) Result<httpx.Response, String>
```

### `HttpExchangeNtlm`

Sends request with NTLM authentication as libsoup's SoupAuthNTLM does: the plain request first,
then on an NTLM challenge the negotiate and authenticate messages over one kept connection.
user may carry the domain as DOMAIN\user. Blocks: call it from a worker.

```foundation
fn HttpExchangeNtlm($request httpx.Request, user String, secret String) Result<httpx.Response, String>
```

### `HttpExchangeNtlmWith`

HttpExchangeNtlm that accepts any certificate when trustAny is set.

```foundation
fn HttpExchangeNtlmWith($request httpx.Request, user String, secret String, trustAny bool) Result<httpx.Response, String>
```

### `HttpStream`

Sends request and hands the body of the final answer to sink a piece at a time, following
redirects as the request allows. accept sees the head of the final answer first and may refuse
its body. Gives up between pieces once stop is requested. Blocks: call it from a worker.

```foundation
fn HttpStream($request httpx.Request, stop concurrent.Cancellation, accept fn(HttpHead) Result<bool, String>, sink fn(bytes.Bytes, HttpProgress) Result<void, String>) Result<HttpHead, String>
```

### `IconColor`

Returns the weighted average of an icon's vivid pixels, falling back to all visible pixels.

```foundation
fn IconColor(&icon gio.Icon) Option<Color>
```

### `IconForString`

Parses a named, file or serialized icon as stored in a desktop entry.

```foundation
fn IconForString(value String) Option<gio.Icon>
```

### `IconHoverDwellMs`

Returns how long the pointer rests on an icon before it moves.

```foundation
fn IconHoverDwellMs() u32
```

### `IconMotionAnimated`

Tells whether an image shows an icon with motion.

```foundation
fn IconMotionAnimated(image sit.Image) bool
```

### `IconMotionDockLimit`

The longest motion, in milliseconds, an icon plays in the dock.

```foundation
fn IconMotionDockLimit() u32
```

### `IconMotionEnabled`

Tells whether the user lets icons move; on when the setting is missing.

```foundation
fn IconMotionEnabled() bool
```

### `IconMotionPlay`

Plays the motion of an animated icon once; returns whether it plays.

```foundation
fn IconMotionPlay(image sit.Image, limitMs u32, detail f64, delayMs u32) bool
```

### `IconMotionPlayWhenShown`

Plays the motion of an image each time it is shown.

```foundation
fn IconMotionPlayWhenShown(image sit.Image) void
```

### `IconMotionSetSource`

Records the file an image was loaded from, for playing its motion.

```foundation
fn IconMotionSetSource(image sit.Image, file Option<String>) void
```

### `IconMotionStop`

Stops the motion an image plays.

```foundation
fn IconMotionStop(image sit.Image) void
```

### `IconPressSquash`

Returns how much an icon squashes while pressed.

```foundation
fn IconPressSquash() f64
```

### `IconVariant`

Serializes an icon as g_icon_serialize does.

```foundation
fn IconVariant(icon gio.Icon) Variant
```

### `IcsEscape`

Ics.escape.

```foundation
fn IcsEscape(value String) String
```

### `IcsParse`

Ics.parse.

```foundation
fn IcsParse(source String) IcsDocument
```

### `IcsParseDuration`

Ics.parse_duration, in microseconds.

```foundation
fn IcsParseDuration(value String) i64
```

### `IcsReply`

Ics.reply.

```foundation
fn IcsReply(evt CalendarEvent, attendeeEmail String, status String) String
```

### `IcsSerialize`

Ics.serialize.

```foundation
fn IcsSerialize(events col.Vec<CalendarEvent>, method String) String
```

### `IcsUnescape`

Ics.unescape.

```foundation
fn IcsUnescape(value String) String
```

### `IcsWithString`

Ics.with_string.

```foundation
fn IcsWithString(values texts.List, item String) texts.List
```

### `IndicatorLift`

Returns how many pixels the indicator grows while it moves.

```foundation
fn IndicatorLift() f64
```

### `IndicatorMaxStretch`

Returns the most the indicator stretches.

```foundation
fn IndicatorMaxStretch() f64
```

### `IndicatorMovingClass`

Returns the class a host carries while its indicator moves.

```foundation
fn IndicatorMovingClass() String
```

### `IndicatorStretch`

Returns how much the indicator stretches per pixel a second.

```foundation
fn IndicatorStretch() f64
```

### `InfoBarResponseClose`

The response of the close button of an info bar.

```foundation
fn InfoBarResponseClose() i32
```

### `InsertSourceSnippet`

Inserts a snippet at the cursor and selects its first place to fill in.

```foundation
fn InsertSourceSnippet(source SourceView, body String) void
```

### `InspectorEmptyState`

Creates the compact empty state an inspector page shows when it has
nothing to inspect.

```foundation
fn InspectorEmptyState(icon String, title String, description String) sit.WidgetRef
```

### `InstallBubbleButtons`

```foundation
fn InstallBubbleButtons() void
```

### `InstallFocusRing`

Lays a focus ring over a window, following its focus.

```foundation
fn InstallFocusRing(window sit.Window, overlay sit.Overlay) FocusRing
```

### `InstallMotionCss`

Installs and keeps the motion CSS variables in sync.

```foundation
fn InstallMotionCss() void
```

### `InstallOverviewWidgetModuleLoader`

InstallOverviewWidgetModuleLoader: registers the Fn module loader with the registry.

```foundation
fn InstallOverviewWidgetModuleLoader() void
```

### `InstallSpellIntegration`

Spell checks eligible text fields as they take focus in an application's windows.

```foundation
fn InstallSpellIntegration(application sit.Application) void
```

### `InstallWidgetMotion`

Gives each switch, page stack and popover its motion when it maps.

```foundation
fn InstallWidgetMotion() void
```

### `IsActionRow`

Tells whether a widget is a row made by NewActionRow.

```foundation
fn IsActionRow(widget sit.Widget) bool
```

### `IsBusName`

Checks a bus name as g_dbus_is_name does.

```foundation
fn IsBusName(name String) bool
```

### `IsDarkBackground`

Tells whether a #rrggbb background reads as dark.

```foundation
fn IsDarkBackground(hex String) bool
```

### `IsExecutable`

Tells whether a path can be executed, also when it is a link.

```foundation
fn IsExecutable(path String) bool
```

### `IsFolder`

Tells whether a path is a folder.

```foundation
fn IsFolder(path String) bool
```

### `IsFontFile`

Tells whether a file is a font that FontFileIcon can show.

```foundation
fn IsFontFile(file String, mime String) bool
```

### `IsObjectPath`

Checks a D-Bus object path.

```foundation
fn IsObjectPath(path String) bool
```

### `IsOpenRequest`

Tells whether a request asks to open files.

```foundation
fn IsOpenRequest(request StartupRequest) bool
```

### `IsPageLikeTransition`

Tells whether a stack transition moves whole pages sideways or fades
them, the kinds page motion replaces.

```foundation
fn IsPageLikeTransition(kind sit.StackTransitionType) bool
```

### `IsPlainButton`

Tells whether a button is a plain one that takes the bubble look: it
carries only neutral classes and sits in no control that draws its own
buttons.

```foundation
fn IsPlainButton(widget sit.Widget) bool
```

### `IsPreferencesGroup`

Reports whether a widget is the root of a preferences group.

```foundation
fn IsPreferencesGroup(widget sit.Widget) bool
```

### `IsPresent`

Tells whether an option holds a value.

```foundation
fn IsPresent<T>(value Option<T>) bool
```

### `IsSearchBubble`

Reports whether the widget is a search bubble.

```foundation
fn IsSearchBubble(widget sit.Widget) bool
```

### `IsSegmentedControl`

Tells whether a widget is a segmented control made by NewSegmentedControl.

```foundation
fn IsSegmentedControl(widget sit.Widget) bool
```

### `IsSelectionRow`

Reports whether a widget is the list row of a selection control.

```foundation
fn IsSelectionRow(widget sit.Widget) bool
```

### `IsServiceRequest`

Tells whether a request comes from a service activation, which shows no window.

```foundation
fn IsServiceRequest(request StartupRequest) bool
```

### `IsSidebarToggle`

Tells whether a bubble toggles the window sidebar.

```foundation
fn IsSidebarToggle(widget sit.Widget) bool
```

### `IsSwitcher`

Tells whether a widget is a bubble switcher or a segmented control.

```foundation
fn IsSwitcher(widget sit.Widget) bool
```

### `IsWelcomePage`

Tells whether a widget is the root of a welcome page.

```foundation
fn IsWelcomePage(widget sit.Widget) bool
```

### `ItemText`

Reads the text sent in an application message.

```foundation
fn ItemText(item EventItem) String
```

### `KeepAgentCall`

Keeps an agent call to answer asynchronously.

```foundation
fn KeepAgentCall(call AgentCall) AgentCall
```

### `KeepSearchCall`

Keeps a search call to answer after the current message.

```foundation
fn KeepSearchCall(call SearchCall) SearchCall
```

### `LargeIconName`

Returns the full colour form of a symbolic icon when the Singularity
icon theme draws one, for icons shown large; otherwise the name itself.

```foundation
fn LargeIconName(name String) String
```

### `Launch`

Opens a URI with the application that handles it.

```foundation
fn Launch(window sit.Widget, uri String) void
```

### `LaunchBoundCommand`

Starts a program that ends when the app ends; its output and its errors are read together, line by line.

```foundation
fn LaunchBoundCommand(argv texts.List) Result<CommandProcess, String>
```

### `LaunchCommand`

```foundation
fn LaunchCommand($args own collections.List<String>, streams CommandStreams) Result<CommandProcess, String>
```

### `LaunchCommandWithErrorFd`

```foundation
fn LaunchCommandWithErrorFd($args own collections.List<String>, streams CommandStreams, stderr i32) Result<CommandProcess, String>
```

### `LaunchDesktopApp`

Starts the application of a desktop entry such as "dev.sinty.calendar"
on the default display; returns why it could not, or nothing.

```foundation
fn LaunchDesktopApp(appId String) String
```

### `LaunchDesktopAppAction`

Starts an action of an application, such as the updates action of a
store, or the application itself when it does not declare the action.
Returns an empty text, or what went wrong.

```foundation
fn LaunchDesktopAppAction(appId String, actionName String) String
```

### `LaunchDesktopAppWithUri`

Opens a URI with the application of a desktop entry such as
"dev.sinty.files"; returns why it could not, or nothing.

```foundation
fn LaunchDesktopAppWithUri(appId String, uri String) String
```

### `LaunchSessionHelper`

```foundation
fn LaunchSessionHelper($args own collections.List<String>) Result<CommandProcess, String>
```

### `LaunchSubprocess`

g_subprocess_launcher_spawnv: flags are GSubprocessFlags bits (stdin pipe or inherit, stdout pipe or silence,
stderr pipe, silence or merge); a piped stderr is read as the output of the command, so it excludes a piped
stdout. environment is the launcher's full environment.

```foundation
fn LaunchSubprocess(argv col.Vec<String>, flags u32, environment col.Vec<String>) Result<CommandProcess, String>
```

### `LedMatrixViewFrom`

Wraps the widget of an existing LED matrix view.

```foundation
fn LedMatrixViewFrom(widget sit.Widget) LedMatrixView
```

### `LensGlass`

Returns the lens glass for small moving parts, tuned by the user.

```foundation
fn LensGlass() Glass
```

### `LiftDragIcon`

Marks a drag card as lifted and grows it.

```foundation
fn LiftDragIcon(bin MotionBin) void
```

### `LimitProcessPools`

Limits retained memory before starting the desktop worker threads.

```foundation
fn LimitProcessPools(count i32) void
```

### `LinearGradient`

Paints a gradient over a rectangle, running from one point to another.

```foundation
fn LinearGradient(snapshot Snapshot, x f64, y f64, width f64, height f64, fromX f64, fromY f64, toX f64, toY f64, stops col.Vec<ColorStop>) void
```

### `ListKeyOf`

Returns the tag of a row, empty when untagged.

```foundation
fn ListKeyOf(row sit.Widget) String
```

### `ListSingularityThemes`

Lists the installed themes that ship a Singularity style sheet, sorted
and without the built-in Singularity theme.

```foundation
fn ListSingularityThemes() texts.List
```

### `LoadAgentCard`

Asks a card module for the card of an intent result; .None when it has nothing to show. The entry named symbol takes the intent,
its arguments and its result as texts that end with a zero, and returns an AgentCardHandle.

```foundation
fn LoadAgentCard(path String, symbol String, intent String, args String, result String) Result<Option<sit.WidgetRef>, String>
```

### `LoadAppSettings`

Reads the settings descriptor of an app, with or without a .desktop
suffix; apps with a toolbar also get the toolbar style item. Nothing
when the app describes no settings.

```foundation
fn LoadAppSettings(appId String) Option<AppSettingsDescriptor>
```

### `LoadCss`

Loads application style rules above the shared theme.

```foundation
fn LoadCss(css String) void
```

### `LoadCssUnderTheme`

Loads application style rules beneath the shared theme, so theme rules win.

```foundation
fn LoadCssUnderTheme(css String) void
```

### `LoadFileActions`

Lists the entries installed in singularity/files-actions under the data directories; a user copy hides a system one.

```foundation
fn LoadFileActions() col.Vec<FileAction>
```

### `LoadFilesPlugin`

Opens the module of a plugin and returns what its entry, singularity_files_plugin_new, made; .None for a module of something else.

```foundation
fn LoadFilesPlugin(path String) Result<Option<FilesPlugin>, String>
```

### `LoadOverviewWidgetModule`

LoadOverviewWidgetModule: opens an overview widget module and resolves its factory symbol.

```foundation
fn LoadOverviewWidgetModule(path String, symbol String) Result<OverviewWidgetProvider, String>
```

### `LoadScaledImage`

Loads an image from a file, scaled to fit a size in pixels while keeping
its aspect ratio, or stretched to that size.

```foundation
fn LoadScaledImage(path String, width i32, height i32, keepAspect bool) Result<ScaledImage, ImageLoadError>
```

### `LoadScaledTexture`

Loads an image from a file as a texture, scaled to fit a size in pixels
while keeping its aspect ratio, or stretched to that size.

```foundation
fn LoadScaledTexture(path String, width i32, height i32, keepAspect bool) Result<sit.Texture, ImageLoadError>
```

### `LoadScreenReaderConfig`

Reads the first configuration file found in the system directories.

```foundation
fn LoadScreenReaderConfig() ScreenReaderConfig
```

### `LoadStartupProfile`

Loads the profile of an app for the condition of a request. Times of
tasks the plan no longer has are dropped.

```foundation
fn LoadStartupProfile<A>(appId String, plan StartupPlan<A>, request StartupRequest) StartupProfile
```

### `LoadStyle`

Loads an application style sheet above the shared theme.

```foundation
fn LoadStyle(path String) void
```

### `LoadTheme`

Watches the theme already owned by the display.

```foundation
fn LoadTheme() ThemeWatch
```

### `LocalAccount`

An account that only this application knows, such as a folder another person shares; the manager does not list it. The facts
are the ones the accounts service gives.

```foundation
fn LocalAccount(id String, facts Variant) Account
```

### `LocalClock`

Reads the local wall clock time of day.

```foundation
fn LocalClock() ClockTime
```

### `LocalDate`

Reads today's local date; 1 January 1970 when the clock cannot be read.

```foundation
fn LocalDate() CalendarDate
```

### `LocalNow`

```foundation
fn LocalNow() LocalTime
```

### `LocalProviderCreate`

LocalProvider.create.

```foundation
fn LocalProviderCreate(manager CalendarManager, displayName String, color String) LocalProvider
```

### `LocalProviderFrom`

provider as LocalProvider.

```foundation
fn LocalProviderFrom(provider CalendarProvider) Option<LocalProvider>
```

### `LocalProviderRegisterAll`

LocalProvider.register_all.

```foundation
fn LocalProviderRegisterAll(manager CalendarManager) void
```

### `LocalTimeAt`

```foundation
fn LocalTimeAt(seconds i64) LocalTime
```

### `LocalWallpaperApply`

Sets the regular file at path as the desktop wallpaper directly.

```foundation
fn LocalWallpaperApply(path String) bool
```

### `LocalWallpaperFallBackIfMissing`

Resets the wallpaper to the default when the current local file no longer
exists; returns true when reset.

```foundation
fn LocalWallpaperFallBackIfMissing() bool
```

### `LocalWallpaperIsActive`

Reports whether the active wallpaper is the local file at path.

```foundation
fn LocalWallpaperIsActive(path String) bool
```

### `LookupChildTransform`

Returns the transform of a child if one was made.

```foundation
fn LookupChildTransform(child sit.Widget) Option<ChildTransform>
```

### `LookupPageTransition`

Returns the page motion of a stack if it has one.

```foundation
fn LookupPageTransition(stack sit.Stack) Option<PageTransition>
```

### `LookupSwitchMotion`

Returns the motion of a switch if it has one.

```foundation
fn LookupSwitchMotion(target sit.Switch) Option<SwitchMotion>
```

### `LowerProcessPriority`

Lowers the CPU and disk priority of the whole process for good.

```foundation
fn LowerProcessPriority() void
```

### `MainTask`

Declares a task that runs once on the main thread.

```foundation
fn MainTask<A>(id String, category StartupCategory, $work fn(&A, StartupContext) Result<void, StartupError>) StartupStep<A>
```

### `MakeFolder`

Makes a directory and its parents.

```foundation
fn MakeFolder(path String) bool
```

### `MakePrivateFolder`

Makes a directory and its parents with private permissions.

```foundation
fn MakePrivateFolder(path String) bool
```

### `MarkMigrationLive`

Marks a widget whose pixels change on their own, such as a clock or a
graph: a move does not compare what it and its children show.

```foundation
fn MarkMigrationLive(widget sit.Widget) void
```

### `MeasureChild`

```foundation
fn MeasureChild(child sit.Widget, orientation i32, forSize i32) Measure
```

### `MediaBackdrop`

Scales the blur to the output width before applying the color gain.

```foundation
fn MediaBackdrop(path String, width i32, blur i32, gain f64) Option<sit.Texture>
```

### `MediaPlayerCardAlwaysVisible`

Tells whether a media player card stays shown while nothing plays.

```foundation
fn MediaPlayerCardAlwaysVisible(card sit.Widget) bool
```

### `MediaStreamsChanged`

```foundation
fn MediaStreamsChanged() void
```

### `MenuAction`

```foundation
fn MenuAction(name String) sit.SimpleAction
```

### `MenuCount`

```foundation
fn MenuCount(model sit.IsMenuModel) i32
```

### `MenuInt32Action`

```foundation
fn MenuInt32Action(name String, $handler fn(i32) void) sit.SimpleAction
```

### `MenuLink`

```foundation
fn MenuLink(model sit.IsMenuModel, index i32, key String) Option<sit.MenuModel>
```

### `MenuOf`

Builds a menu, or a menu section, from its lines.

```foundation
fn MenuOf(lines [MenuLine]) sit.Menu
```

### `MenuRemoveAll`

```foundation
fn MenuRemoveAll(menu sit.Menu) void
```

### `MenuSection`

Builds a menu section from label and detailed command pairs.

```foundation
fn MenuSection(entries texts.List) sit.Menu
```

### `MenuString`

```foundation
fn MenuString(model sit.IsMenuModel, index i32, key String) String
```

### `MergeNoteLines`

Merges two edits of a text made from the same base, line by line. None
when both changed the same lines differently, or when a text has more
than 4000 lines.

```foundation
fn MergeNoteLines(base String, local String, remote String) Option<String>
```

### `MessagingInstalled`

Tells whether an installed app serves conversations.

```foundation
fn MessagingInstalled() bool
```

### `MigrationAddressOf`

Returns the bus name an app instance that is not unique owns to
receive moves.

```foundation
fn MigrationAddressOf(appId String) String
```

### `MigrationCapture`

Captures the state of an app that implements Migratable: its data,
the files it uses, and every window it can rebuild, with the state
of their widgets and which window each one belongs to.

```foundation
fn MigrationCapture<A Migratable<A>>(app sit.Application, &state A) Result<Variant, MigrationError>
```

### `MigrationCompare`

Compares two captured app states and lists what differs: the app
data, the windows, and every saved widget value except on live
widgets.

```foundation
fn MigrationCompare(before Variant, after Variant, &differences texts.List) void
```

### `MigrationComparedPicture`

Returns the picture of a window with live widgets and overlay
scrollbars blanked, so two pictures compare only what stays still.

```foundation
fn MigrationComparedPicture(window sit.Window) MigrationPicture
```

### `MigrationLocalPath`

Returns where a portable path is on this device, as a path, or as the
URI it was kept as.

```foundation
fn MigrationLocalPath(portable String) String
```

### `MigrationMarkLive`

Marks the tiles whose pixels differ between two pictures of the same
size as live.

```foundation
fn MigrationMarkLive(first MigrationPicture, second MigrationPicture, width i32, &live vectors.Vec<bool>) void
```

### `MigrationPathOf`

Returns the path of a widget below a root, or "/" for the root.

```foundation
fn MigrationPathOf(root sit.Widget, widget sit.Widget) String
```

### `MigrationPictureOf`

Returns the pixels of a window as it is drawn now, four bytes each.

```foundation
fn MigrationPictureOf(window sit.Window) MigrationPicture
```

### `MigrationPortablePath`

Returns a path that means the same file on another device: inside the
home folder it starts with "~". A file without a path is kept as its
URI.

```foundation
fn MigrationPortablePath(path String) String
```

### `MigrationPreviewFetch`

Preview.fetch: asks app_id on the session bus for its migration snapshot pictures; done receives them, or an error.

```foundation
fn MigrationPreviewFetch(appId String, cancel Option<concurrent.Cancellation>, $done fn(col.Vec<MigrationPreview>, String) void) void
```

### `MigrationRelease`

Lets go of every window an app can rebuild, after it moved away.

```foundation
fn MigrationRelease<A Migratable<A>>(app sit.Application, &state A) void
```

### `MigrationSamePicture`

Tells whether two pictures are the same, except in live tiles.

```foundation
fn MigrationSamePicture(first MigrationPicture, second MigrationPicture, width i32, live vectors.Vec<bool>) bool
```

### `MigrationSegment`

Returns the step of a widget in a path: its name and its place among
the siblings that share it, or its type and its place among the
siblings of that type that have no name of their own.

```foundation
fn MigrationSegment(widget sit.Widget) String
```

### `MigrationSnapshot`

Returns a picture of every window that can move, for the preview a
device shows before it takes the app.

```foundation
fn MigrationSnapshot<A Migratable<A>>(app sit.Application, &state A) Variant
```

### `MigrationStateType`

Returns the type of a captured app state.

```foundation
fn MigrationStateType() String
```

### `MigrationVersion`

Returns the version of the app state format.

```foundation
fn MigrationVersion() u32
```

### `MigrationWidgetsType`

Returns the type of the saved widgets of a window.

```foundation
fn MigrationWidgetsType() String
```

