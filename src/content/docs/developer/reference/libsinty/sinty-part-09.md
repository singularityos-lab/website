---
title: sinty part 9 of 10
description: Public Foundation API of sinty, part 9 of 10, generated from the .fn sources.
sidebar:
  order: 1.8181818181818183
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sinty).

Part 9 of 10 of the sinty reference (250 declarations).

- [Package overview](/developer/reference/libsinty/sinty/)
- [Previous part](/developer/reference/libsinty/sinty-part-08/)
- [Next part](/developer/reference/libsinty/sinty-part-10/)

## Functions

### `ReplyIntent`

Answers an intent with a JSON result.

```foundation
fn ReplyIntent(call AgentCall, result String) void
```

### `ReplySearchCopy`

Answers ActivateResult or ActivateAction by asking the shell to copy
text. A sensitive text is tagged so clipboard managers skip it;
clearAfter is the number of seconds before the shell clears it, or 0
to keep it.

```foundation
fn ReplySearchCopy(call SearchCall, copied String, sensitive bool, clearAfter u32) void
```

### `ReplySearchDone`

Answers ActivateResult or ActivateAction when the app handled it, and
LaunchSearch.

```foundation
fn ReplySearchDone(call SearchCall) void
```

### `ReplySearchMetas`

Answers GetResultMetas.

```foundation
fn ReplySearchMetas(call SearchCall, &metas SearchMetas) void
```

### `ReplySearchResults`

Answers GetInitialResultSet or GetSubsearchResultSet.

```foundation
fn ReplySearchResults(call SearchCall, ids texts.List) void
```

### `ReserveStartEdge`

Reserves the start edge for the window's sidebar gesture.

```foundation
fn ReserveStartEdge(widget sit.Widget, reserved bool) bool
```

### `ResetSandboxPermission`

Restores a declared permission or revokes a file picker grant.

```foundation
fn ResetSandboxPermission(app SandboxApp, permission SandboxPermission) bool
```

### `ResetSandboxPermissions`

Restores app defaults without revoking file picker grants.

```foundation
fn ResetSandboxPermissions(app SandboxApp) bool
```

### `ResetSettings`

Resets every key of a schema to its default.

```foundation
fn ResetSettings(settings gio.Settings, schema String) void
```

### `ResolveAppLink`

Returns the application to open a URI with, the URI dropped when it
takes none, or its Store page when it is not installed. An empty URI
just starts the application.

```foundation
fn ResolveAppLink(appId String, uri String) Option<AppLink>
```

### `ResolveIconThemeFor`

```foundation
fn ResolveIconThemeFor(theme String, accent String) String
```

### `RestEpsilon`

Returns the distance below which a spring counts as settled.

```foundation
fn RestEpsilon() f64
```

### `Reveal`

Fades a widget in; a motion bin around it also slides or grows it with
the preset.

```foundation
fn Reveal(widget sit.Widget, preset Preset, delay u32) AnimationGroup
```

### `RevealSkeleton`

Fades a placeholder out and the real content in.

```foundation
fn RevealSkeleton(placeholder sit.Widget, content sit.Widget) AnimationGroup
```

### `RgbToHsv`

Converts red, green and blue from 0 to 1 into hue, saturation and value.

```foundation
fn RgbToHsv(red f64, green f64, blue f64) Hsv
```

### `Rgba`

Creates a colour from its components, each from 0 to 1.

```foundation
fn Rgba(red f64, green f64, blue f64, alpha f64) Color
```

### `RoundToInt`

Rounds a number to the nearest integer, clamped to the i32 range.

```foundation
fn RoundToInt(value f64) i32
```

### `RoundToUnsigned`

Rounds a number to the nearest unsigned integer, clamped at zero.

```foundation
fn RoundToUnsigned(value f64) u32
```

### `RoundedRectangle`

Adds a rectangle with rounded corners to the path, the radius kept
within half the shorter side.

```foundation
fn RoundedRectangle(canvas sit.Canvas, x f64, y f64, width f64, height f64, radius f64) void
```

### `RowHasAction`

Tells whether something happens when an action row is activated.

```foundation
fn RowHasAction(widget sit.Widget) bool
```

### `RowKind`

Returns the kind of a preferences row: switch, expander, spin, entry,
or empty for a plain row.

```foundation
fn RowKind(widget sit.Widget) String
```

### `RowSwipeOf`

Returns the swipe actions of a row and wraps its content on first use.

```foundation
fn RowSwipeOf(row sit.Widget) RowSwipe
```

### `RowSwitch`

Returns the switch of a row made by NewSwitchRow, or nothing.

```foundation
fn RowSwitch(widget sit.Widget) Option<sit.Switch>
```

### `RunApp`

Runs an application to its end: one instance owns the name, serves the desktop and leaves when its last window
closes. The program ends there with the status: nothing after this call runs.

```foundation
fn RunApp<A AppState<A>>(identifier String, program String, name String, single bool, args [String], $make fn(AppHost) A) i32
```

### `RunApplication`

Runs the primary instance, forwards invocations to a running instance and ends the program with the status, as
returning it from main does in C: nothing after this call runs.

```foundation
fn RunApplication($application Application, arguments texts.List, $serve fn(Application) i32) i32
```

### `RunCancellable`

Keeps a worker cancellation request alive through the blocking call.

```foundation
fn RunCancellable<T>(stop concurrent.Cancellation, $work transferable fn(concurrent.Cancellation) T, $done fn(T) void) bool
```

### `RunCommand`

Runs a program to completion and collects its output on the calling thread.

```foundation
fn RunCommand(argv texts.List, flags u32) Result<CommandResult, String>
```

### `RunCommandCancellable`

Runs a command without pipes and terminates the child on cancellation.

```foundation
fn RunCommandCancellable(argv texts.List, flags u32, stop concurrent.Cancellation) bool
```

### `RunCommandWithInput`

Feeds input to a command. An empty environment inherits the caller's environment.

```foundation
fn RunCommandWithInput(argv texts.List, input String, environment texts.List) Result<CommandResult, String>
```

### `RunDaemon`

Runs a program without windows on the session bus: register exports its objects before the name is taken, activate
answers each activation. The options are those of an application service: --gapplication-service and
--gapplication-replace. A second copy activates the first and ends. The program ends when it is idle, with the
status, as returning it from main does in C: nothing after this call runs.

```foundation
fn RunDaemon(options DaemonOptions, arguments texts.List, register fn(Bus) void, $activate fn() void) i32
```

### `RunForResult`

Runs work on a worker thread, then gives what it returns to done, which owns it, on the
thread of the interface. Returns false when the job could not be queued.

```foundation
fn RunForResult<T>($work transferable fn() T, $done fn($T) void) bool
```

### `RunGitIn`

Runs a git command in a folder and answers on the calling UI loop.

```foundation
fn RunGitIn(directory String, argv [String], $done fn(GitResult) void) void
```

### `RunInThread`

Runs work on a worker thread and delivers done on the calling UI loop.

```foundation
fn RunInThread($work fn() void, $done fn() void) bool
```

### `RunSnapshotCrossfade`

Captures visible windows, runs a change and crossfades into the new state.

```foundation
fn RunSnapshotCrossfade($change fn() void, milliseconds u32) void
```

### `RunWithResult`

Runs work on a worker thread, then hands what it returns to done on the
thread of the default main context. Work must not touch widgets. Returns
false when the job could not be queued.

```foundation
fn RunWithResult<T>($work transferable fn() T, $done fn(T) void) bool
```

### `RunningSandboxApps`

Returns the unique origins of running containers.

```foundation
fn RunningSandboxApps() texts.List
```

### `RuntimeDataDirs`

Runtime.data_dirs: the directories that may hold subdir under a data directory, most specific first.

```foundation
fn RuntimeDataDirs(subdir String) texts.List
```

### `RuntimeFindDataFiles`

Runtime.find_data_files: the files ending in suffix under RuntimeDataDirs(subdir); a name found twice keeps its most specific copy.

```foundation
fn RuntimeFindDataFiles(subdir String, suffix String) texts.List
```

### `SafeSetString`

Writes a string key, or warns and does nothing when the schema has no
such key.

```foundation
fn SafeSetString(settings gio.Settings, key String, value String) bool
```

### `SafeSetStrings`

Writes a string list key, or warns and does nothing when the schema has
no such key.

```foundation
fn SafeSetStrings(settings gio.Settings, key String, values texts.List) bool
```

### `SafeSetValue`

Writes a key of any type, or warns and does nothing when the schema has
no such key.

```foundation
fn SafeSetValue(settings gio.Settings, key String, value Variant) bool
```

### `SafeSettings`

Opens a settings schema when it is installed.

```foundation
fn SafeSettings(schema String) Option<gio.Settings>
```

### `SandboxAppForDesktop`

Resolves portal and desktop aliases, including exported cpak launchers.

```foundation
fn SandboxAppForDesktop(desktopId String) Option<SandboxApp>
```

### `SandboxAppIdForPid`

Resolves a process to its Flatpak scope or the nearest cpak container.

```foundation
fn SandboxAppIdForPid(pid i32) String
```

### `SandboxApps`

Returns installed apps in configured backend order.

```foundation
fn SandboxApps() col.Vec<SandboxApp>
```

### `SandboxDomains`

Returns the domain allow list for a cpak application.

```foundation
fn SandboxDomains(app SandboxApp) texts.List
```

### `SandboxFilesystemLabel`

Describes a filesystem token, including read-only and create modes.

```foundation
fn SandboxFilesystemLabel(token String) String
```

### `SandboxGrantList`

Returns the file picker grants for an app as a cacheable snapshot.

```foundation
fn SandboxGrantList(app SandboxApp) String
```

### `SandboxGroupTitle`

Returns the heading of a sandbox section.

```foundation
fn SandboxGroupTitle(group String) String
```

### `SandboxGroups`

Returns the sandbox sections in display order.

```foundation
fn SandboxGroups() texts.List
```

### `SandboxNetworkDomains`

```foundation
fn SandboxNetworkDomains(app SandboxApp) texts.List
```

### `SandboxPermissions`

Reads the permissions currently effective for the app.

```foundation
fn SandboxPermissions(app SandboxApp) col.Vec<SandboxPermission>
```

### `SandboxPermissionsWithGrants`

Reads permissions using a previously fetched list of file picker grants.

```foundation
fn SandboxPermissionsWithGrants(app SandboxApp, grants String) col.Vec<SandboxPermission>
```

### `SandboxSetNetworkDomains`

```foundation
fn SandboxSetNetworkDomains(app SandboxApp, domains texts.List) bool
```

### `SaveClipboardImage`

Saves a clipboard image as PNG and posts the tag and resulting path.

```foundation
fn SaveClipboardImage(widget sit.Widget, folder String, tag String, emitter Emitter, code u64) void
```

### `ScaledImageFromPixels`

Makes an image from rows of straight red, green, blue and alpha bytes.

```foundation
fn ScaledImageFromPixels(width i32, height i32, $pixels own bytes.Bytes, stride u64) ScaledImage
```

### `ScaledImageTexture`

Turns decoded pixels into a texture of the calling thread.

```foundation
fn ScaledImageTexture(image ScaledImage) Result<sit.Texture, ImageLoadError>
```

### `SchemaKeys`

Returns every key of an installed schema.

```foundation
fn SchemaKeys(schema String) texts.List
```

### `ScreenFlashRun`

ScreenFlash.flash: triggers a brief full-screen white flash and closes automatically.

```foundation
fn ScreenFlashRun() void
```

### `SearchActionCopyText`

SearchAction.copy_text: an action that puts the text on the clipboard.

```foundation
fn SearchActionCopyText(value String, label Option<String>) SearchAction
```

### `SearchBubbleOf`

Wraps a search bubble found by walking the widget tree.

```foundation
fn SearchBubbleOf(widget sit.Widget) SearchBubble
```

### `SearchCallOf`

Reads a desktop search call that came with a message.

```foundation
fn SearchCallOf($item EventItem) SearchCall
```

### `SearchProviderRegistryDefault`

SearchProviderRegistry.get_default.

```foundation
fn SearchProviderRegistryDefault() SearchProviderRegistry
```

### `SearchResultPreviewForColor`

SearchResultPreview.for_color: None when spec is not a colour Gdk.RGBA.parse understands.

```foundation
fn SearchResultPreviewForColor(spec String) Option<SearchResultPreview>
```

### `SearchResultPreviewForIcon`

SearchResultPreview.for_icon.

```foundation
fn SearchResultPreviewForIcon(icon gio.Icon) SearchResultPreview
```

### `SearchResultPreviewForPaintable`

SearchResultPreview.for_paintable.

```foundation
fn SearchResultPreviewForPaintable(paintable sit.Paintable) SearchResultPreview
```

### `SearchResultPreviewForText`

SearchResultPreview.for_text.

```foundation
fn SearchResultPreviewForText(value String) SearchResultPreview
```

### `SearchResultPreviewLargeSize`

SearchResultPreview.LARGE_SIZE.

```foundation
fn SearchResultPreviewLargeSize() i32
```

### `SectionedListFrom`

Reopens a sectioned list through its typed root.

```foundation
fn SectionedListFrom(widget sit.Widget) Option<SectionedList>
```

### `SelectRowLabel`

Selects an option by its visible label and notifies the row's handlers.

```foundation
fn SelectRowLabel(row SelectionRow, label String) bool
```

### `SelectionLabels`

Returns all labels in selection order, including hidden search results.

```foundation
fn SelectionLabels(row SelectionRow) texts.List
```

### `SelectionRowFrom`

Returns the selection row whose list row is a widget.

```foundation
fn SelectionRowFrom(row sit.Widget) SelectionRow
```

### `SelectionRowOf`

Returns the selection row a widget is, or nothing.

```foundation
fn SelectionRowOf(widget sit.Widget) Option<SelectionRow>
```

### `SendAppNotification`

Shows a notification of the running application, in place of the one sent before with the same id. False without an application.

```foundation
fn SendAppNotification(id String, notification AppNotification) bool
```

### `SendHttp`

Sends a call and hands the answer, or the failure as text, to done on the interface thread.

```foundation
fn SendHttp($call HttpCall, $done fn(Result<HttpAnswer, String>) void) void
```

### `SendHttpBytes`

Sends a call with body in place of its Body, as uploads of files need.

```foundation
fn SendHttpBytes($call HttpCall, $body own bytes.Bytes, $done fn(Result<HttpAnswer, String>) void) void
```

### `SendMessage`

Sends a text to a conversation; done gets an empty text, or why it was not sent.

```foundation
fn SendMessage(channel String, conversation String, content String, $done fn(String) void) void
```

### `ServeApp`

Does what RunApp does and returns the status, for a program that goes on after its application.

```foundation
fn ServeApp<A AppState<A>>(identifier String, program String, name String, single bool, args [String], $make fn(AppHost) A) i32
```

### `ServeApplication`

Does what RunApplication does and returns the status, for a program that goes on after its application.

```foundation
fn ServeApplication($application Application, arguments texts.List, $serve fn(Application) i32) i32
```

### `ServeDaemon`

Does what RunDaemon does and returns the status, for a program that goes on after its service.

```foundation
fn ServeDaemon(options DaemonOptions, arguments texts.List, register fn(Bus) void, $activate fn() void) i32
```

### `ServeDockReplies`

Serves the entries answered at the moment of the click for an application id; only the process that owns the dock
can trigger them. Call it before the application runs so a dock action that starts it over D-Bus finds it.

```foundation
fn ServeDockReplies(bus Bus, identifier String, $handler fn(DockPick) void) Result<void, String>
```

### `ServicePlan`

The plan of a start-up that shows nothing, for an application started to answer a service call.

```foundation
fn ServicePlan<A>(version String) StartupPlan<A>
```

### `SessionBus`

```foundation
fn SessionBus() Option<Bus>
```

### `SessionBusResult`

g_bus_get_sync (G_BUS_TYPE_SESSION): the shared session bus, or the message of the GError GLib sets.

```foundation
fn SessionBusResult() Result<Bus, String>
```

### `SetAccessibleLabel`

Gives a widget an accessible label for screen readers.

```foundation
fn SetAccessibleLabel(widget sit.Widget, label String) void
```

### `SetClampMaximum`

Sets the widest a clamp lets its child grow.

```foundation
fn SetClampMaximum(clamp sit.Widget, maximum i32) void
```

### `SetDefaultAppForType`

Sets the default application and returns an error message on failure.

```foundation
fn SetDefaultAppForType(id String, mime String) String
```

### `SetDragIconFitted`

Sets a centred drag icon and scales it down to the requested maximum size.

```foundation
fn SetDragIconFitted(source sit.DragSource, widget sit.Widget, paintable sit.Paintable, maxSide f64) void
```

### `SetDragIconSnapshot`

Sets a centred still image of the widget as the drag icon.

```foundation
fn SetDragIconSnapshot(source sit.DragSource, widget sit.Widget) bool
```

### `SetEnvironment`

Sets one NAME=value entry in an environment list, replacing an old one.

```foundation
fn SetEnvironment(entries texts.List, name String, value String) texts.List
```

### `SetFocusRingTarget`

Draws the focus ring of a widget around another widget.

```foundation
fn SetFocusRingTarget(focus sit.Widget, target sit.Widget) void
```

### `SetListKey`

Tags a row so a rebuild recognizes it across new widgets.

```foundation
fn SetListKey(row sit.Widget, key String) void
```

### `SetMediaPlayerCardAlwaysVisible`

Keeps a media player card shown while nothing plays, or lets it hide.

```foundation
fn SetMediaPlayerCardAlwaysVisible(card sit.Widget, always bool) void
```

### `SetMediaStreamControl`

```foundation
fn SetMediaStreamControl($find fn(i32, texts.List) MediaStreams, $mute fn(i32, texts.List, bool) void) void
```

### `SetMigrationStateful`

Saves and restores a widget's own state when it moves between windows.

```foundation
fn SetMigrationStateful(widget sit.Widget, $save fn() Option<Variant>, $restore fn($Variant) void) void
```

### `SetMotionDurationScale`

Changes the factor applied to every duration.

```foundation
fn SetMotionDurationScale(scale f64) void
```

### `SetMotionPaused`

Pauses or resumes every animation.

```foundation
fn SetMotionPaused(paused bool) void
```

### `SetMotionReduced`

Changes the desktop reduced-motion preference.

```foundation
fn SetMotionReduced(reduce bool) void
```

### `SetSandboxDomains`

Replaces the cpak network allow list. An empty list allows all domains.

```foundation
fn SetSandboxDomains(app SandboxApp, domains texts.List) bool
```

### `SetSandboxPermission`

Allows or blocks one editable permission.

```foundation
fn SetSandboxPermission(app SandboxApp, permission SandboxPermission, enabled bool) bool
```

### `SetScaleFactorOf`

Changes the scale factor of the bin a widget pointer refers to.

```foundation
fn SetScaleFactorOf(owner sit.Widget, factor f64) void
```

### `SetScaleFormat`

Shows the value of a scale as the format function writes it.

```foundation
fn SetScaleFormat(scale sit.IsScale, $format fn(f64) String) void
```

### `SetServiceIdle`

Changes how long a process started for a service call waits without a window or a hold before it ends. Call it
before the application runs; without it the wait is 10000 milliseconds, and zero keeps the process until it quits.

```foundation
fn SetServiceIdle(milliseconds u32) void
```

### `SetSettingsStrings`

Writes a list of strings.

```foundation
fn SetSettingsStrings(settings gio.Settings, key String, values texts.List) void
```

### `SetSettingsValue`

Writes a value when it matches the type of the settings key.

```foundation
fn SetSettingsValue(settings gio.Settings, key String, value Variant) bool
```

### `SetSettingsVariant`

Stores a value of any type in a settings key; false when the key does
not take it.

```foundation
fn SetSettingsVariant(settings gio.Settings, key String, value Variant) bool
```

### `SetSourceBufferHighlighted`

Turns the colours of the language of a text on or off.

```foundation
fn SetSourceBufferHighlighted(buffer sit.TextBuffer, highlighted bool) void
```

### `SetSourceBufferLanguage`

Highlights a buffer using the language named by id.

```foundation
fn SetSourceBufferLanguage(buffer sit.TextBuffer, id String) void
```

### `SetSourceBufferLanguageForFile`

```foundation
fn SetSourceBufferLanguageForFile(buffer sit.TextBuffer, fileName String) String
```

### `SetSourceBufferStyleScheme`

```foundation
fn SetSourceBufferStyleScheme(buffer sit.TextBuffer, id String) void
```

### `SetSourceBufferStyleSchemeXml`

```foundation
fn SetSourceBufferStyleSchemeXml(buffer sit.TextBuffer, source String) void
```

### `SetSourceLanguageFolders`

Sets the folders searched for language definitions, the first one wins; an empty list means the standard ones.

```foundation
fn SetSourceLanguageFolders(folders texts.List) void
```

### `SetSourceLineMarks`

Shows or hides the column with the line marks of a source view.

```foundation
fn SetSourceLineMarks(source SourceView, visible bool) void
```

### `SetSourceMarkIcon`

Gives the marks of a category their icon, their place among the others and the text of their tooltip.

```foundation
fn SetSourceMarkIcon(source SourceView, category String, icon String, priority i32, $tooltip Option<fn(i32) String>) void
```

### `SetSourceMatchingBrackets`

Turns the highlight of the bracket that matches the one at the cursor on or off.

```foundation
fn SetSourceMatchingBrackets(source SourceView, active bool) void
```

### `SetSourceRightMargin`

Sets the column of the right margin.

```foundation
fn SetSourceRightMargin(source SourceView, column i32) void
```

### `SetSourceRightMarginVisible`

Shows the line at the right margin, or hides it.

```foundation
fn SetSourceRightMarginVisible(source SourceView, visible bool) void
```

### `SetSourceSnippetFolders`

Sets the folders with the snippet files, which end in .snippets.

```foundation
fn SetSourceSnippetFolders(folders texts.List) void
```

### `SetSourceSpacesVisible`

Draws a dot on every space and an arrow on every tab, or stops.

```foundation
fn SetSourceSpacesVisible(source SourceView, visible bool) void
```

### `SetSparkColor`

Draws the line in a colour; an empty text follows the system accent.

```foundation
fn SetSparkColor(line SparkLine, color String) void
```

### `SetSpellLanguage`

Sets a field's spell checking language. An empty language uses the desktop languages.

```foundation
fn SetSpellLanguage(widget sit.Widget, language String) void
```

### `SetSystemThemeName`

Writes gtk-theme-name for a GTK version directory in settings.ini.

```foundation
fn SetSystemThemeName(version String, theme String) void
```

### `SetThemeOverride`

Forces a colour mode when the desktop schema is missing.

```foundation
fn SetThemeOverride(mode ColorMode) void
```

### `SetWatchFaceInputs`

Updates the battery, notification count and wallpaper shown by a watch face.

```foundation
fn SetWatchFaceInputs(widget sit.Widget, battery f64, charging bool, notifications u32, wallpaper Option<sit.Texture>) void
```

### `SetWatchFaceValue`

Stores one customization and notifies the provider's views.

```foundation
fn SetWatchFaceValue(face WatchFaceProvider, key String, value String) void
```

### `SetWidgetCss`

Gives a widget a CSS class and rules of its own, such as a colour read
at run time, at application priority.

```foundation
fn SetWidgetCss(widget sit.Widget, className String, css String) void
```

### `SetWidgetData`

g_object_set_data for a text value on a widget; dropped with the widget.

```foundation
fn SetWidgetData(widget sit.Widget, name String, value String) void
```

### `SetWindowBandColor`

Sets the color painted behind the band under the window's bubbles.

```foundation
fn SetWindowBandColor(window sit.Widget, spec String) void
```

### `SetWindowBorderWidget`

Hands the frame of a window to the toolkit, so the compositor sees its
rounded card as the window.

```foundation
fn SetWindowBorderWidget(window sit.IsWindow, frame sit.Widget) bool
```

### `SettingToggleAction`

Settings.create_action for an on or off key: the action shows the key and activating it flips it.

```foundation
fn SettingToggleAction(settings gio.Settings, key String) sit.SimpleAction
```

### `SettingsAcceptsString`

Reports whether the installed schema accepts a string for the given key.

```foundation
fn SettingsAcceptsString(settings gio.Settings, key String, value String) bool
```

### `SettingsStrings`

Reads a list of strings.

```foundation
fn SettingsStrings(settings gio.Settings, key String) texts.List
```

### `SettingsValue`

Reads a key as a variant; nothing when the key does not exist.

```foundation
fn SettingsValue(settings gio.Settings, key String) Option<Variant>
```

### `ShareTargetsActivateAppAction`

ShareTargets.activate_app_action.

```foundation
fn ShareTargetsActivateAppAction(appId String, actionName String, parameter Option<Variant>) void
```

### `ShareTargetsDefault`

ShareTargets.get_default.

```foundation
fn ShareTargetsDefault() ShareTargets
```

### `ShareTargetsFindAppInfo`

ShareTargets.find_app_info.

```foundation
fn ShareTargetsFindAppInfo(appId String) Option<gio.AppInfo>
```

### `SharedClockDefault`

Returns the clock shared by the UI loop.

```foundation
fn SharedClockDefault() SharedClock
```

### `SharedCompute`

Returns the shared computation cache of this process. Call it first on
the main thread; workers then capture the value it returns.

```foundation
fn SharedCompute() Compute
```

### `ShellConfirmDialogFrom`

Returns the confirmation whose window is the given one.

```foundation
fn ShellConfirmDialogFrom(window sit.Window) ShellConfirmDialog
```

### `ShellDialogFrom`

Returns the shell dialog whose window is the given one.

```foundation
fn ShellDialogFrom(window sit.Window) ShellDialog
```

### `ShellSplit`

Splits shell arguments and returns an empty list when parsing fails.

```foundation
fn ShellSplit(command String) texts.List
```

### `ShowNote`

Shows a note in the notes app.

```foundation
fn ShowNote(noteId String) void
```

### `ShowOpenWithDialog`

Asks which app opens a file, listing the suggested apps, the others that
declare the kind of file and then every app. The handler gets the chosen
app and whether to make it the default for the kind; it is not run when
the dialog is closed.

```foundation
fn ShowOpenWithDialog(parent Option<sit.Window>, contentType String, fileName String, rememberDefault bool, $chosen fn(gio.AppInfo, bool) void) AppDialog
```

### `ShowStartupErrorDialog`

Shows that a task the application needs failed. Without a window the
application quits once the dialog is answered.

```foundation
fn ShowStartupErrorDialog(app sit.Application, window Option<sit.Window>, error StartupError) void
```

### `ShrinkTexture`

Shrinks a texture to fit a size in pixels, keeping its aspect ratio; a
texture that already fits comes back unchanged.

```foundation
fn ShrinkTexture(texture sit.Texture, maxWidth i32, maxHeight i32) sit.Texture
```

### `SidebarRowOf`

Returns the sidebar row a widget is, if it was made by NewSidebarRow.

```foundation
fn SidebarRowOf(widget sit.Widget) Option<SidebarRow>
```

### `Sine`

Returns the sine of an angle in radians.

```foundation
fn Sine(value f64) f64
```

### `SingleTaskPlan`

Adds one main thread task that reaches every milestone: the whole start-up of an application that has a single step.

```foundation
fn SingleTaskPlan<A>(version String, id String, category StartupCategory, $work fn(&A, StartupContext) Result<void, StartupError>) StartupPlan<A>
```

### `SkeletonSheenPeriodMs`

Returns the length of one sheen sweep in milliseconds.

```foundation
fn SkeletonSheenPeriodMs() u32
```

### `SkeletonSheenPhase`

Returns where the sheen is in its sweep at a time in microseconds, from
0 to 1; scale stretches the sweep like the Motion duration scale.

```foundation
fn SkeletonSheenPhase(timeUs i64, scale f64) f64
```

### `SkipAllAnimations`

Jumps every running animation to its end.

```foundation
fn SkipAllAnimations() void
```

### `SlideDistance`

Returns the distance in pixels of a slide.

```foundation
fn SlideDistance() f64
```

### `SnapLayoutsAvailable`

Reports whether the compositor can show snap layouts for this widget.

```foundation
fn SnapLayoutsAvailable(widget sit.Widget) bool
```

### `SnapToGrid`

Snaps a coordinate to the nearest cell of a grid that starts at origin,
never before the first cell.

```foundation
fn SnapToGrid(value f64, origin i32, grid i32) i32
```

### `SnapToPixels`

Rounds a length to the device pixel grid of a scale.

```foundation
fn SnapToPixels(value f64, scale f64) f64
```

### `SnapshotCrossfadeActiveCount`

Returns how many snapshot crossfades are running.

```foundation
fn SnapshotCrossfadeActiveCount() u32
```

### `SnapshotPaintable`

Returns a still image of a widget with a nonzero size.

```foundation
fn SnapshotPaintable(widget sit.Widget) Option<sit.Paintable>
```

### `SourceBufferLanguage`

```foundation
fn SourceBufferLanguage(buffer sit.TextBuffer) String
```

### `SourceBufferStyle`

Returns what the style scheme of a text says about a style, such as "def:keyword".

```foundation
fn SourceBufferStyle(buffer sit.TextBuffer, style String) SourceStyle
```

### `SourceBufferStyleScheme`

```foundation
fn SourceBufferStyleScheme(buffer sit.TextBuffer) String
```

### `SourceLanguageFolders`

Lists the folders searched for language definitions, the first one wins.

```foundation
fn SourceLanguageFolders() texts.List
```

### `SourceLanguages`

Reads the language definitions in the search folders; a definition in
an earlier folder hides one with the same id in a later folder.

```foundation
fn SourceLanguages() SourceLanguageCatalog
```

### `SourceMarkLines`

Returns the lines with a mark of a category, in order.

```foundation
fn SourceMarkLines(buffer sit.TextBuffer, category String) col.Vec<i32>
```

### `SourceRightMargin`

Returns the column of the right margin.

```foundation
fn SourceRightMargin(source SourceView) i32
```

### `SourceRightMarginVisible`

Tells whether a source view shows the line at the right margin.

```foundation
fn SourceRightMarginVisible(source SourceView) bool
```

### `SourceSchemeXml`

Writes the style scheme of a terminal theme by id, or "" for an
unknown id; "auto" follows the desktop accent and light or dark look.

```foundation
fn SourceSchemeXml(themeId String) String
```

### `SourceSchemeXmlFor`

Writes a GtkSourceView style scheme for a terminal theme, with the id
"sinty-" followed by the theme id.

```foundation
fn SourceSchemeXmlFor(theme TerminalTheme) String
```

### `SourceSnippetFolders`

Returns the folders with the snippet files.

```foundation
fn SourceSnippetFolders() texts.List
```

### `SourceSnippetsFor`

Returns the snippets for a language.

```foundation
fn SourceSnippetsFor(language String) col.Vec<SourceSnippet>
```

### `SourceSpacesVisible`

Tells whether a source view draws a dot on every space and an arrow on every tab.

```foundation
fn SourceSpacesVisible(source SourceView) bool
```

### `SourceStyleSchemeById`

Finds a style scheme by id in the search folders; "sinty-" ids are made
from the terminal theme of the same name.

```foundation
fn SourceStyleSchemeById(id String) Option<SourceStyleScheme>
```

### `SourceStyleSchemeFolders`

Lists the folders searched for style schemes, the user's first.

```foundation
fn SourceStyleSchemeFolders() texts.List
```

### `SourceStyleSchemeFromXml`

Reads a style scheme from its XML text.

```foundation
fn SourceStyleSchemeFromXml(source String) Option<SourceStyleScheme>
```

### `SourceStyleSchemeIds`

Lists the ids of the style schemes in the search folders followed by
one "sinty-" scheme per terminal theme.

```foundation
fn SourceStyleSchemeIds() texts.List
```

### `SourceViewFrom`

Wraps a typed text view configured as a source view.

```foundation
fn SourceViewFrom(textView sit.TextView) SourceView
```

### `SparqlConnectionBusNewAsync`

tracker_sparql_connection_bus_new_async: binds an endpoint on the session bus once it answers a ping.

```foundation
fn SparqlConnectionBusNewAsync(serviceName String, objectPath Option<String>, $done fn(Result<SparqlConnection, String>) void) void
```

### `SpawnSilenced`

```foundation
fn SpawnSilenced(argv texts.List) Result<bool, String>
```

### `SpawnWatched`

Starts command with the streams of this process and calls exited with its exit code once it ends;
returns the process id.

```foundation
fn SpawnWatched($command own collections.Queue<String>, $exited fn(i32) void) Result<i32, String>
```

### `SpawnWatchedSilent`

SpawnWatched with the output and errors of the command discarded.

```foundation
fn SpawnWatchedSilent($command own collections.Queue<String>, $exited fn(i32) void) Result<i32, String>
```

### `SpeechDefault`

Returns the shared client of the speech service.

```foundation
fn SpeechDefault() Speech
```

### `SpellCheckerForLanguage`

Returns the checker for one language, such as en_US or it; the tag is
normalised and the checker is shared.

```foundation
fn SpellCheckerForLanguage(language String) SpellChecker
```

### `SpellCheckingAvailable`

Tells whether spell checking can run: it needs libenchant at run time.

```foundation
fn SpellCheckingAvailable() bool
```

### `SplitDiffLines`

Splits a text into lines without the empty one after a final line break.

```foundation
fn SplitDiffLines(value String) texts.List
```

### `SplitViewFrom`

Wraps a split view found by walking the tree.

```foundation
fn SplitViewFrom(widget sit.Widget) SplitView
```

### `SpringAtRest`

Tells whether a spring is close enough to rest to stop.

```foundation
fn SpringAtRest(displacement f64, velocity f64, epsilon f64) bool
```

### `SpringDamping`

Returns the damping of a spring.

```foundation
fn SpringDamping(spring Spring) f64
```

### `SpringDampingRatio`

Returns the damping ratio of a spring; below 1 it bounces.

```foundation
fn SpringDampingRatio(spring Spring) f64
```

### `SpringEvaluate`

Evaluates a damped spring released with a displacement and a velocity,
after a number of seconds.

```foundation
fn SpringEvaluate(damping f64, stiffness f64, mass f64, displacement f64, velocity f64, seconds f64) SpringState
```

### `SpringMass`

Returns the mass of a spring.

```foundation
fn SpringMass(spring Spring) f64
```

### `SpringSettleTime`

Returns the seconds a spring needs to come to rest, at most ten.

```foundation
fn SpringSettleTime(damping f64, stiffness f64, mass f64, displacement f64, velocity f64, epsilon f64) f64
```

### `SpringStiffness`

Returns the stiffness of a spring.

```foundation
fn SpringStiffness(spring Spring) f64
```

### `SpringTo`

Retargets a running spring or starts a new one for the property.

```foundation
fn SpringTo<T Animatable>($target T, property String, to f64, spring Spring, velocity Option<f64>) Animation
```

### `SquareRoot`

Returns the square root of a number.

```foundation
fn SquareRoot(value f64) f64
```

### `SrgbLuminance`

Returns the relative luminance of red, green and blue from 0 to 1.

```foundation
fn SrgbLuminance(red f64, green f64, blue f64) f64
```

### `Stagger`

Gives each animation the delay of its index in a staggered entrance.

```foundation
fn Stagger(items [Animation], step u32, cap u32) void
```

### `StaggerCap`

Returns the index after which the stagger stops growing.

```foundation
fn StaggerCap() u32
```

### `StaggerDelay`

Returns the delay of the item at an index of a staggered entrance.

```foundation
fn StaggerDelay(index u32, step u32, cap u32) u32
```

### `StaggerStep`

Returns the default stagger step in milliseconds.

```foundation
fn StaggerStep() u32
```

### `Start`

Starts the toolkit for an application and loads the Singularity theme.

```foundation
fn Start(identifier String, name String) Runtime
```

### `StartCapturedCommand`

Starts a replacement command and delivers its result on the calling UI loop.
Returns false if the worker could not be started.

```foundation
fn StartCapturedCommand(&owner CommandCapture, argv texts.List, environment texts.List, $done fn(Result<CommandResult, String>) void) bool
```

### `StartDaemon`

```foundation
fn StartDaemon(owner sit.Widget, key String, argv texts.List) Result<bool, String>
```

### `StartDispatch`

Creates the worker queue for a main loop.

```foundation
fn StartDispatch(emitter Emitter, code u64) Async<u8>
```

### `StartPipeCommand`

```foundation
fn StartPipeCommand($args own collections.List<String>, input bool) Result<CommandProcess, String>
```

### `StartUiTask`

Runs a task beside the UI loop until it ends, without holding the loop.

```foundation
fn StartUiTask($pending Task<void>) void
```

### `StartupBootReport`

Returns the start-up report of an application as JSON: its plan, its
state, the milestones reached and every task with its times.

```foundation
fn StartupBootReport(app sit.Application) String
```

### `StartupCancelled`

Returns an error for a task that stopped because start-up was cancelled.

```foundation
fn StartupCancelled(message String) StartupError
```

### `StartupConditionOf`

Returns the condition a profile is kept for: the request kind, and
whether it opens files.

```foundation
fn StartupConditionOf(request StartupRequest) String
```

### `StartupFailed`

Returns an error for a task that failed.

```foundation
fn StartupFailed(message String) StartupError
```

### `StartupLingerMs`

Holds how long a worker keeps running after start-up is cancelled
before it is reported as lingering, in milliseconds.

```foundation
fn StartupLingerMs() u32
```

### `StartupObserverAttach`

Hands the observer the report of the plan, written with the trace.

```foundation
fn StartupObserverAttach(report String) void
```

### `StartupObserverElapsedUs`

Returns the time since the process started, or since the launcher
started it when SINGULARITY_STARTUP_T0 says when, in microseconds.

```foundation
fn StartupObserverElapsedUs() i64
```

### `StartupObserverEnabled`

Tells whether start-up tracing is on, through SINGULARITY_STARTUP_TRACE.

```foundation
fn StartupObserverEnabled() bool
```

### `StartupObserverExpectPlan`

Tells the observer a start-up plan runs, so it waits for its report.

```foundation
fn StartupObserverExpectPlan() void
```

### `StartupObserverLayout`

Records the time a frame spent in layout, in microseconds.

```foundation
fn StartupObserverLayout(spentUs i64) void
```

### `StartupObserverMark`

Records a named event in the trace, with a detail when not empty.

```foundation
fn StartupObserverMark(name String, detail String) void
```

### `StartupObserverOnFinished`

Calls a handler with the report once the trace is written.

```foundation
fn StartupObserverOnFinished($handler fn(String) void) void
```

### `StartupObserverPainted`

Records that a window painted a frame. The first paint and frame
counter mark first-paint; presentedUs, when known, marks
first-presented.

```foundation
fn StartupObserverPainted(frame i64, presentedUs i64) void
```

### `StartupObserverRender`

Records the time a frame spent rendering, in microseconds.

```foundation
fn StartupObserverRender(spentUs i64) void
```

### `StartupObserverSetApp`

Records the id of the application the trace belongs to.

```foundation
fn StartupObserverSetApp(id String) void
```

### `StartupObserverSettled`

Tells whether the trace was written and no more events are kept.

```foundation
fn StartupObserverSettled() bool
```

### `StartupPolicyActive`

Reads the policies from SINGULARITY_STARTUP_POLICIES, a comma list of
compute, scheduler, memory or all. Unset means all.

```foundation
fn StartupPolicyActive() StartupPolicy
```

### `StartupReuseRegion`

Returns the shared computation region start-up results are kept in.

```foundation
fn StartupReuseRegion() u32
```

### `StaticBandHeight`

Height of the band left at the top of a page with a classic titlebar.

```foundation
fn StaticBandHeight() i32
```

### `StepIslandFrom`

Reopens a step indicator through its typed root.

```foundation
fn StepIslandFrom(widget sit.Widget) Option<StepIsland>
```

### `StepsTask`

Declares a task that runs on the main thread in slices: the work
returns true while it has more to do.

```foundation
fn StepsTask<A>(id String, category StartupCategory, $work fn(&A, StartupContext) Result<bool, StartupError>) StartupStep<A>
```

### `StopAttributeWatch`

Stops an attribute or device descriptor source.

```foundation
fn StopAttributeWatch(id u32) void
```

### `StopDaemon`

```foundation
fn StopDaemon(owner sit.Widget, key String) void
```

### `StoreAppId`

The desktop id of the Store.

```foundation
fn StoreAppId() String
```

### `StorePage`

Returns the Store page of an application; nothing when the Store is
not installed.

```foundation
fn StorePage(appId String) Option<AppLink>
```

### `StorePageId`

Returns the application id a Store page names; nothing when the URI is
not a Store page or names nothing.

```foundation
fn StorePageId(uri String) Option<String>
```

### `StorePageUri`

Returns the Store page of an application.

```foundation
fn StorePageUri(appId String) String
```

### `StoreScheme`

The URI scheme of Store pages, as in appstream://dev.sinty.notes.

```foundation
fn StoreScheme() String
```

### `StripNoteMarkup`

Returns a markdown line as plain text: no headings, list markers, links,
images, emphasis, callout tags or inline HTML. Comments become empty.

```foundation
fn StripNoteMarkup(line String) String
```

### `StripRemoteError`

```foundation
fn StripRemoteError(message String) String
```

### `SwipeStyleCssClass`

Returns the style class of a swipe style.

```foundation
fn SwipeStyleCssClass(style SwipeStyle) String
```

### `SwitchLensScale`

Returns how much a switch knob grows while held.

```foundation
fn SwitchLensScale() f64
```

### `SwitchMaxStretch`

Returns the most a moving switch knob stretches.

```foundation
fn SwitchMaxStretch() f64
```

### `SwitchRowFrom`

Returns the switch row whose list row is a widget.

```foundation
fn SwitchRowFrom(row sit.Widget) SwitchRow
```

### `SwitchStretch`

Returns how much a moving switch knob stretches per unit of speed.

```foundation
fn SwitchStretch() f64
```

### `SwitcherOf`

Wraps a switcher found by walking the tree.

```foundation
fn SwitcherOf(widget sit.Widget) Option<Switcher>
```

### `SwitcherOptionLabel`

Returns the label of an option of a switcher.

```foundation
fn SwitcherOptionLabel(switcher Switcher, name String) String
```

### `SwitcherOptionNames`

Returns the names of the options of a switcher, in order.

```foundation
fn SwitcherOptionNames(switcher Switcher) texts.List
```

### `SymbolicIconForMimeType`

Returns the symbolic icon for a MIME type, with the generic text icon as fallback.

```foundation
fn SymbolicIconForMimeType(mime String) gio.Icon
```

### `SyncSystemBars`

Paints the system bars of a hosted window with the window colour.

```foundation
fn SyncSystemBars(widget sit.Widget) bool
```

### `SystemBus`

```foundation
fn SystemBus() Option<Bus>
```

### `SystemBusResult`

g_bus_get_sync (G_BUS_TYPE_SYSTEM): the shared system bus, or the message of the GError GLib sets.

```foundation
fn SystemBusResult() Result<Bus, String>
```

### `SystemDataDirs`

```foundation
fn SystemDataDirs() texts.List
```

### `SystemThemeFollow`

Follows desktop theme, accent, contrast and glass settings, keeping GTK
themes and settings.ini in sync.

```foundation
fn SystemThemeFollow() void
```

### `SystemThemeName`

Returns the base name of the generated GTK system theme.

```foundation
fn SystemThemeName() String
```

### `SystemThemePublish`

Publishes an accent-tinted GTK 3/4 theme variant under the user themes
directory and returns its theme name.

```foundation
fn SystemThemePublish(scheme String, accent String, accentFg String, glass bool) String
```

