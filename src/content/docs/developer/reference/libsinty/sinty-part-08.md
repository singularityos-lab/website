---
title: sinty part 8 of 10
description: Public Foundation API of sinty, part 8 of 10, generated from the .fn sources.
sidebar:
  order: 1.7272727272727273
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sinty).

Part 8 of 10 of the sinty reference (250 declarations).

- [Package overview](/developer/reference/libsinty/sinty/)
- [Previous part](/developer/reference/libsinty/sinty-part-07/)
- [Next part](/developer/reference/libsinty/sinty-part-09/)

## Functions

### `NewSpringAnimation`

Creates a spring animation between two values with a Motion spring.
While Reduced Motion is on it plays a short linear change.

```foundation
fn NewSpringAnimation(from f64, to f64, spring Spring) Animation
```

### `NewSpringAnimationWith`

Creates a spring animation with explicit physics.

```foundation
fn NewSpringAnimationWith(from f64, to f64, damping f64, stiffness f64, mass f64) Animation
```

### `NewStartupBoot`

Creates the boot of an application whose state implements
StartupBootable. The runner posts code and code + 1, which the loop
hands to Handle.

```foundation
fn NewStartupBoot<A StartupBootable<A>>(app sit.Application, emitter Emitter, code u64) StartupBoot<A>
```

### `NewStartupPlan`

Creates an empty plan of a kind.

```foundation
fn NewStartupPlan<A>(kind StartupPlanKind) StartupPlan<A>
```

### `NewStartupRequest`

Creates a request of a kind, with the URIs of files to open and a hint.

```foundation
fn NewStartupRequest(kind StartupRequestKind, files texts.List, hint String) StartupRequest
```

### `NewStartupRunner`

Creates a runner for a plan, posting its messages through emitter with
code and the code after it.

```foundation
fn NewStartupRunner<A>($plan StartupPlan<A>, app sit.Application, request StartupRequest, emitter Emitter, code u64) StartupRunner<A>
```

### `NewStateId`

Returns an id distinct from every other id this thread issued, for keying
the typed state of a service or a view.

```foundation
fn NewStateId() u64
```

### `NewStatusPage`

Creates a status page with an icon, a title and a description; an
empty value leaves that part hidden.

```foundation
fn NewStatusPage(iconName String, title String, description String) StatusPage
```

### `NewStepIsland`

Creates the bar of a flow with the titles of its steps.

```foundation
fn NewStepIsland(steps [String]) StepIsland
```

### `NewStepIslandOf`

Creates the bar of a flow whose steps are known only while the program runs.

```foundation
fn NewStepIslandOf(steps texts.List) StepIsland
```

### `NewStyleChooser`

Creates a paragraph style chooser showing Body.

```foundation
fn NewStyleChooser() StyleChooser
```

### `NewSuggestedBubble`

Creates the highlighted text bubble that confirms an edit.

```foundation
fn NewSuggestedBubble(label String) sit.Button
```

### `NewSwipeAction`

Creates a labelled swipe action with an icon and style.

```foundation
fn NewSwipeAction(label String, iconName String, style SwipeStyle) SwipeAction
```

### `NewSwipeNavigation`

Wraps content with swipe navigation.

```foundation
fn NewSwipeNavigation(content sit.Widget) SwipeNavigation
```

### `NewSwitchRow`

Creates a row with a switch.

```foundation
fn NewSwitchRow(title String, subtitle String, active bool) SwitchRow
```

### `NewTabBar`

Creates a tab bar bound to a notebook.

```foundation
fn NewTabBar(notebook sit.Notebook) TabBar
```

### `NewTabButton`

Creates a tab for a page.

```foundation
fn NewTabButton(page sit.Widget) TabButton
```

### `NewTabContainer`

Creates an empty tab container.

```foundation
fn NewTabContainer() TabContainer
```

### `NewTextBubble`

Creates a text bubble for the floating bar.

```foundation
fn NewTextBubble(label String) sit.Button
```

### `NewTextItem`

Creates a text payload for an application message.

```foundation
fn NewTextItem(value String) EventItem
```

### `NewThemePreview`

Creates a preview with the shell and app window dark or light.

```foundation
fn NewThemePreview(shellDark bool, appDark bool) ThemePreview
```

### `NewTileCache`

Creates an empty cache of square tiles.

```foundation
fn NewTileCache(tileSize i32) TileCache
```

### `NewTileTree`

Makes an empty tree.

```foundation
fn NewTileTree() TileTree
```

### `NewTimePicker`

Creates a time picker showing an "HH:MM" time.

```foundation
fn NewTimePicker(initial String) TimePicker
```

### `NewTimedAnimation`

Creates a timed animation between two values.

```foundation
fn NewTimedAnimation(from f64, to f64, milliseconds u32, easing Easing) Animation
```

### `NewToast`

Makes a toast that says a message for five seconds.

```foundation
fn NewToast(title String) Toast
```

### `NewToastBar`

Makes a toast bar that posts its messages with codes from base up to
base plus ToastCodeCount.

```foundation
fn NewToastBar(emitter Emitter, base u64) ToastBar
```

### `NewToastHost`

Creates a toast host; pressing the action of a toast runs the handler
with the code of the toast before the toast goes away.

```foundation
fn NewToastHost($handler fn(u64) void) ToastHost
```

### `NewToastOverlay`

Creates a toast overlay; toast actions post their code to the emitter.

```foundation
fn NewToastOverlay(emitter Emitter) ToastOverlay
```

### `NewToastOverlayActing`

Creates a toast overlay; toast actions call the handler with their code.

```foundation
fn NewToastOverlayActing($acted fn(u64) void) ToastOverlay
```

### `NewToolBar`

Creates a toolbar.

```foundation
fn NewToolBar() ToolBar
```

### `NewToolPalette`

Creates an empty tool palette.

```foundation
fn NewToolPalette() ToolPalette
```

### `NewTvTextKeys`

Makes a remote keyboard link for a window.

```foundation
fn NewTvTextKeys() TvTextKeys
```

### `NewVariantBuilder`

```foundation
fn NewVariantBuilder(kind String) VariantBuilder
```

### `NewVelocityTracker`

Creates an empty velocity tracker.

```foundation
fn NewVelocityTracker() VelocityTracker
```

### `NewVpnProvider`

Creates a provider whose connections come from a function the settings call each time.

```foundation
fn NewVpnProvider(id String, displayName String, $connections fn() col.Vec<VpnConnection>) VpnProvider
```

### `NewWake`

A signal nobody has raised yet.

```foundation
fn NewWake() Wake
```

### `NewWallpaperHelperProvider`

```foundation
fn NewWallpaperHelperProvider(helper String) WallpaperHelperProvider
```

### `NewWallpaperItem`

Creates an empty WallpaperItem with default values.

```foundation
fn NewWallpaperItem() WallpaperItem
```

### `NewWallpaperProvider`

```foundation
fn NewWallpaperProvider(id String, displayName String, requiresCredentials bool, supportsSearch bool, $onChoices fn(String, Option<concurrent.Cancellation>, WallpaperChoicesReply) void, $onBrowse fn(String, String, i32, bool, Option<concurrent.Cancellation>, WallpaperBrowseReply) void, $onImport fn(WallpaperItem, Option<concurrent.Cancellation>, WallpaperImportReply) void) WallpaperProvider
```

### `NewWallpaperProviderChoice`

Creates a wallpaper provider choice with the given id and display name.

```foundation
fn NewWallpaperProviderChoice(id String, name String) WallpaperProviderChoice
```

### `NewWallpaperProviderResult`

Creates an empty WallpaperProviderResult with page count 1.

```foundation
fn NewWallpaperProviderResult() WallpaperProviderResult
```

### `NewWatchFaceView`

Creates the drawing surface for a face or its preview.

```foundation
fn NewWatchFaceView(face WatchFaceProvider) sit.DrawingArea
```

### `NewWebCalendarProvider`

new WebCalendarProvider(id, name, url, color).

```foundation
fn NewWebCalendarProvider(id String, name String, url String, color String, visible bool) WebCalendarProvider
```

### `NewWelcomePage`

Creates a welcome page.

```foundation
fn NewWelcomePage(icon String, title String, subtitle String) WelcomePage
```

### `NewWidgetDrawingArea`

Creates a drawing area whose callback can query the style of the area.

```foundation
fn NewWidgetDrawingArea($draw fn(sit.DrawingArea, sit.Canvas, i32, i32) void) sit.DrawingArea
```

### `NewWidgetSize`

WidgetSize(width, height).

```foundation
fn NewWidgetSize(width i32, height i32) WidgetSize
```

### `NewWindowForm`

Starts following the form factor of a window.

```foundation
fn NewWindowForm(native sit.Window) WindowForm
```

### `NewWorkerProgress`

Prepares to show the progress of a worker with show; create it on the thread of the interface.

```foundation
fn NewWorkerProgress($show fn(i64, i64) void) WorkerProgress
```

### `NoLiveToast`

```foundation
fn NoLiveToast() LiveToast
```

### `NoteAddedMessage`

Describes where text went, for a toast: the new note or the note title.

```foundation
fn NoteAddedMessage(note NoteRef, what String) String
```

### `NoteAddedToast`

Makes the toast that tells where text went and opens the note.

```foundation
fn NoteAddedToast(note NoteRef, what String) LiveToast
```

### `NoteAttachmentName`

Names an attachment with a prefix, the current time and an extension.

```foundation
fn NoteAttachmentName(prefix String, extension String) String
```

### `NoteExtension`

The extension of the note files.

```foundation
fn NoteExtension() String
```

### `NoteSnippetOf`

Returns the lines after the title joined by spaces, without markdown,
stopping after about 160 bytes.

```foundation
fn NoteSnippetOf(body String) String
```

### `NoteStoreProblem`

Tells why the last change a note store refused on this thread was not written, or "" when it was.

```foundation
fn NoteStoreProblem() String
```

### `NoteTitleOf`

Returns the first line of a note with text, without markdown.

```foundation
fn NoteTitleOf(body String) String
```

### `NotesAvailable`

Tells whether an installed app keeps notes.

```foundation
fn NotesAvailable() bool
```

### `NulSeparated`

Joins entries into one String, each ended by a NUL byte, as programs
take their arguments and environment.

```foundation
fn NulSeparated(entries texts.List) String
```

### `NullObjectPointer`

Returns an empty handle for an optional native object.

SAFETY: the result denotes absence and must never be dereferenced.

```foundation
fn NullObjectPointer() *void
```

### `ObjectPropertiesOf`

Animates numeric properties of an adjustment.

```foundation
fn ObjectPropertiesOf(object sit.Adjustment) ObjectProperties
```

### `ObserveBackgroundWork`

Tracks whether a bar is in view without changing any priority.

```foundation
fn ObserveBackgroundWork() BackgroundWork
```

### `OfferingPlugin`

Names the plugin whose entry runs now, for the registries that keep what a plugin offers.

```foundation
fn OfferingPlugin() String
```

### `OnAccentChanged`

Calls the handler whenever the desktop accent colour changes, for as long
as the widget lives.

```foundation
fn OnAccentChanged(widget sit.Widget, $handler fn() void) void
```

### `OnGlassTuningChanged`

```foundation
fn OnGlassTuningChanged($handler fn() void) GlassTuningWatch
```

### `OnMotionChanged`

Watches changes to reduced motion, timing scale and the paper look.

```foundation
fn OnMotionChanged($handler fn() void) MotionWatch
```

### `OnMotionChangedFor`

Watches motion settings for the lifetime of the widget.

```foundation
fn OnMotionChangedFor(widget sit.Widget, $handler fn() void) void
```

### `OnNetworkChanged`

Calls a handler each time the network becomes available or unavailable.

```foundation
fn OnNetworkChanged($handler fn(bool) void) void
```

### `OnNextFrame`

```foundation
fn OnNextFrame(widget sit.Widget, $handler fn() void) void
```

### `OnSettingsChanged`

Calls handler with the key each time a setting changes, and returns the
handler id.

```foundation
fn OnSettingsChanged(settings gio.Settings, $handler fn(String) void) u64
```

### `OnSourceMarkActivated`

Calls a handler with the line and the button of a click on the column with the line marks.

```foundation
fn OnSourceMarkActivated(source SourceView, $activated fn(i32, u32) void) void
```

### `OnSourceStyleScheme`

Calls a function after every change of the style scheme of a text and returns the number to stop it with.

```foundation
fn OnSourceStyleScheme(buffer sit.TextBuffer, $changed fn() void) i32
```

### `OnStyleRecolored`

Runs a handler after the display look changes.

```foundation
fn OnStyleRecolored($handler fn() void) void
```

### `OnThemeModeChanged`

```foundation
fn OnThemeModeChanged($handler fn() void) ThemeModeWatch
```

### `OneTimeDomainMatches`

Tells whether a host is the domain or one of its subdomains, ignoring
case and a leading www.

```foundation
fn OneTimeDomainMatches(host String, domain String) bool
```

### `OpenAddressBus`

```foundation
fn OpenAddressBus(address String, $done fn($Result<Bus, String>) void) void
```

### `OpenAppSettings`

Opens the settings page of an application in the Settings app of the
shell. Returns false when the shell is not reachable.

```foundation
fn OpenAppSettings(identifier String) bool
```

### `OpenConversation`

Opens a conversation of a channel in the messaging app.

```foundation
fn OpenConversation(channel String, conversation String) void
```

### `OpenFile`

Opens a file with the app chosen for its kind: the default for folders,
the one picked in mimeapps.list, the only app that declares the kind,
and otherwise asks with ShowOpenWithDialog, offering to remember the
choice.

```foundation
fn OpenFile(file String, parent Option<sit.Window>) void
```

### `OpenFileWith`

Asks which app opens a file, without offering to remember the choice
by default.

```foundation
fn OpenFileWith(file String, parent Option<sit.Window>) void
```

### `OpenHttpConnection`

Opens a connection to the server of url, over verified TLS for https.

```foundation
fn OpenHttpConnection(url String, timeoutSeconds u32) Result<own HttpConnection, String>
```

### `OpenNetStream`

Connects to host and port, over TLS when tls is set. With trustAny any certificate is accepted,
as devices on a local network such as printers use self-signed ones.

```foundation
fn OpenNetStream(host String, port u16, tls bool, trustAny bool, timeoutSeconds u32) Result<own NetStream, String>
```

### `OpenSettings`

Opens a page of the Settings app of the shell, such as "desktop". Returns false when the shell is not reachable.

```foundation
fn OpenSettings(page String) bool
```

### `OpenShellSettings`

Opens a page of the system settings, or says why it could not.

```foundation
fn OpenShellSettings(page String) Result<void, String>
```

### `OpenUnverifiedHttpConnection`

Opens a connection to the server of url, accepting any certificate for https.

```foundation
fn OpenUnverifiedHttpConnection(url String, timeoutSeconds u32) Result<own HttpConnection, String>
```

### `OpenWebSocket`

Opens a WebSocket at a ws or wss address, asking for protocol when it is not empty.

```foundation
fn OpenWebSocket(url String, protocol String, agent String, $events WebSocketEvents) WebSocket
```

### `OrganizationPath`

Returns the device object on the system bus.

```foundation
fn OrganizationPath() String
```

### `OrganizationService`

Returns the system service used for device management.

```foundation
fn OrganizationService() String
```

### `OsdOverlayDefault`

Returns the shared overlay of the process.

```foundation
fn OsdOverlayDefault() OsdOverlay
```

### `OverlaySearchFrom`

Wraps a card made by NewOverlaySearch.

```foundation
fn OverlaySearchFrom(pointer sit.Widget) OverlaySearch
```

### `OverviewWidgetProviderHandle`

OverviewWidgetProviderHandle: the shared sinty handle for provider.

```foundation
fn OverviewWidgetProviderHandle(provider OverviewWidgetProvider) String
```

### `OverviewWidgetRegistryDefault`

OverviewWidgetRegistry.get_default.

```foundation
fn OverviewWidgetRegistryDefault() OverviewWidgetRegistry
```

### `PackScaledImage`

Compute.pack_pixbuf.

```foundation
fn PackScaledImage(image ScaledImage) own bytes.Bytes
```

### `PageDirectionBetween`

Returns the direction of a move from one page position to another.

```foundation
fn PageDirectionBetween(from i32, to i32) PageDirection
```

### `PageHeroAbove`

Returns the hero that heads a widget.

```foundation
fn PageHeroAbove(widget sit.Widget) Option<PageHero>
```

### `PageHeroIconSize`

The size of the icon of a page hero, in pixels.

```foundation
fn PageHeroIconSize() i32
```

### `PageHeroOf`

```foundation
fn PageHeroOf(widget sit.Widget) Option<PageHero>
```

### `PageIndex`

Returns the position of a page in a stack, or -1.

```foundation
fn PageIndex(stack sit.Stack, page sit.Widget) i32
```

### `PageSizeBytes`

Returns the size of a memory page in bytes, as the kernel reports it.

```foundation
fn PageSizeBytes() i64
```

### `PageTransitionDistance`

Returns how far a page slides in, in pixels.

```foundation
fn PageTransitionDistance() f64
```

### `PageTransitionExcluded`

Tells whether page motion is kept off a stack.

```foundation
fn PageTransitionExcluded(stack sit.Stack) bool
```

### `ParentDirectory`

Returns the folder part of a path, or nothing when it has none.

```foundation
fn ParentDirectory(path String) String
```

### `ParseColor`

Parses a CSS colour such as #3584e4 or rgba(0,0,0,0.5).

```foundation
fn ParseColor(spec String) Option<Color>
```

### `ParseControlLayout`

Reads a button layout such as "close:" or ":minimize,maximize,close".

```foundation
fn ParseControlLayout(layout String) ControlLayout
```

### `ParseDouble`

double.parse: g_ascii_strtod; 0 when nothing parses.

```foundation
fn ParseDouble(value String) f64
```

### `ParseInt`

int.parse: g_ascii_strtoll in base 10 narrowed as the C cast (int) does; 0 when nothing parses.

```foundation
fn ParseInt(value String) i32
```

### `ParseNote`

Reads a note file: the front matter when present, then the markdown text.

```foundation
fn ParseNote(id String, contents String) Note
```

### `ParseNoteTime`

Reads an ISO 8601 time as seconds since 1970, UTC when it names no
offset; 0 when it is not a time.

```foundation
fn ParseNoteTime(value String) i64
```

### `ParseUint64`

uint64.parse: g_ascii_strtoull in base 10; 0 when nothing parses.

```foundation
fn ParseUint64(value String) u64
```

### `ParseVariant`

```foundation
fn ParseVariant(kind String, source String) Option<Variant>
```

### `PasteText`

Posts the nonempty clipboard text as a text event.

```foundation
fn PasteText(widget sit.Widget, emitter Emitter, code u64) void
```

### `PathFromUri`

Converts a file URI to a local path; nothing when it is not one.

```foundation
fn PathFromUri(uri String) String
```

### `PathSettings`

Opens a relocatable schema at a path, when the schema is installed.

```foundation
fn PathSettings(schema String, path String) Option<gio.Settings>
```

### `Pi`

Returns pi.

```foundation
fn Pi() f64
```

### `PickNote`

Opens a menu at a spot of a widget to pick a recent note, or a new one.
The handler gets the note id, or an empty id for a new note.

```foundation
fn PickNote(anchor sit.Widget, x i32, y i32, $picked fn(String) void) void
```

### `PickNoteUnder`

Opens the same menu under a widget, such as the button that asks for a
note. Closed runs once the menu is gone.

```foundation
fn PickNoteUnder(anchor sit.Widget, $picked fn(String) void, $closed fn() void) void
```

### `PickNoteValue`

Picks one value from two edits made from the same base: the one that
changed it, or the remote one when both did.

```foundation
fn PickNoteValue(base String, local String, remote String) String
```

### `PinBrandThemes`

StyleManager.pin_brand_themes: first-party surfaces use the empty SingularityShell toolkit
theme, so the theme layer contributes nothing and the Singularity style sheets alone style
them; a later change of the name is put back.

```foundation
fn PinBrandThemes() void
```

### `PlaceInParent`

Lays a transformed child out where its parent placed it, margins
included, as measured now.

```foundation
fn PlaceInParent(transform ChildTransform) void
```

### `PlainMarkupText`

Returns the text of valid Pango markup without formatting.

```foundation
fn PlainMarkupText(markup String) Option<String>
```

### `PlaySoundFile`

Plays a sound file, again and again when loop is set. When no media backend can open it, the player
of the sound server is used; failed gets the reason when that is missing too.

```foundation
fn PlaySoundFile(path String, loop bool, $failed fn(String) void) SoundPlayback
```

### `PluginAppKey`

The key of a .plugin file that names the app shipping it.

```foundation
fn PluginAppKey() String
```

### `PluginGettextDomain`

The translations a plugin uses, or an empty text for a plugin that names none.

```foundation
fn PluginGettextDomain(plugin AppPlugin) String
```

### `PluginGettextDomainKey`

The key of a .plugin file that names the translations of its texts.

```foundation
fn PluginGettextDomainKey() String
```

### `PluginHostKey`

The key of a .plugin file that names the apps hosting it.

```foundation
fn PluginHostKey() String
```

### `PluginSettings`

The settings of the desktop that hold the choices about plugins.

```foundation
fn PluginSettings() Option<gio.Settings>
```

### `PopoverMotionOrigin`

Returns the point a popover grows from for the side it opens on: the
edge nearest its anchor.

```foundation
fn PopoverMotionOrigin(position sit.PositionType) MotionOrigin
```

### `PopupAppMenu`

Opens the menu bar of an application in a popover below an anchor,
styled like the App Menu bubble. The popover goes away when closed.

```foundation
fn PopupAppMenu(application Application, anchor sit.Widget) bool
```

### `PopupAppMenuAt`

Opens the menu bar of an application as a popover on a widget; tells
whether there was one.

```foundation
fn PopupAppMenuAt(application sit.Application, anchor sit.Widget) bool
```

### `PortalCameraPresent`

Asks the desktop portal whether a camera is present.

```foundation
fn PortalCameraPresent($done fn(bool) void) void
```

### `PortalCursorApart`

```foundation
fn PortalCursorApart() u32
```

### `PortalCursorDrawn`

```foundation
fn PortalCursorDrawn() u32
```

### `PortalCursorHidden`

```foundation
fn PortalCursorHidden() u32
```

### `PortalScreens`

```foundation
fn PortalScreens() u32
```

### `PortalWindows`

```foundation
fn PortalWindows() u32
```

### `Power`

Raises a number to a power.

```foundation
fn Power(base f64, power f64) f64
```

### `PowerSaverEnabled`

Reports the power saver state published by the desktop power profile monitor.

```foundation
fn PowerSaverEnabled() bool
```

### `PreferencesGroupOf`

```foundation
fn PreferencesGroupOf(widget sit.Widget) Option<PreferencesGroup>
```

### `PreferencesRowOf`

Returns the preferences row behind any list row.

```foundation
fn PreferencesRowOf(row sit.Widget) PreferencesRow
```

### `PrepareBubble`

Gives a widget the look of a bubble in a bubble row.

```foundation
fn PrepareBubble(widget sit.Widget) void
```

### `PresenceColorsForId`

PresenceColors.for_id: the same id always gets the same color.

```foundation
fn PresenceColorsForId(id String) String
```

### `PresenceColorsPalette`

PresenceColors.PALETTE: the colors that tell collaborators and remote pointers apart.

```foundation
fn PresenceColorsPalette() [8]String
```

### `PresenceColorsRandom`

PresenceColors.random.

```foundation
fn PresenceColorsRandom() String
```

### `PresenceColorsRgbaForId`

PresenceColors.rgba_for_id.

```foundation
fn PresenceColorsRgbaForId(id String) sit.Rgba
```

### `ProcessCommandName`

Returns the command name of a process, or "" when it is gone.

```foundation
fn ProcessCommandName(pid i32) String
```

### `ProcessExecutableName`

Returns the file name of the program a process runs, or "" when it
cannot be read.

```foundation
fn ProcessExecutableName(pid i32) String
```

### `ProcessId`

Returns the id of the running process.

```foundation
fn ProcessId() i32
```

### `ProfileAllDays`

Returns the day mask of a condition that holds every day.

```foundation
fn ProfileAllDays() i32
```

### `ProfileAreaAgent`

Returns the id of the agent area.

```foundation
fn ProfileAreaAgent() String
```

### `ProfileAreaAppPrefix`

Returns the prefix of the areas apps register.

```foundation
fn ProfileAreaAppPrefix() String
```

### `ProfileAreaAppearance`

Returns the id of the appearance area.

```foundation
fn ProfileAreaAppearance() String
```

### `ProfileAreaApps`

Returns the id of the apps and windows area.

```foundation
fn ProfileAreaApps() String
```

### `ProfileAreaAudio`

Returns the id of the sound area.

```foundation
fn ProfileAreaAudio() String
```

### `ProfileAreaBluetooth`

Returns the id of the Bluetooth area.

```foundation
fn ProfileAreaBluetooth() String
```

### `ProfileAreaDisplay`

Returns the id of the display area.

```foundation
fn ProfileAreaDisplay() String
```

### `ProfileAreaDock`

Returns the id of the dock area.

```foundation
fn ProfileAreaDock() String
```

### `ProfileAreaEnergy`

Returns the id of the energy area.

```foundation
fn ProfileAreaEnergy() String
```

### `ProfileAreaInfoFromData`

Reads an area from JSON text.

```foundation
fn ProfileAreaInfoFromData(data String) Option<ProfileAreaInfo>
```

### `ProfileAreaInfoFromJson`

Reads an area from a JSON object, or nothing without an id.

```foundation
fn ProfileAreaInfoFromJson(&object tree.Object) Option<ProfileAreaInfo>
```

### `ProfileAreaInfosFromData`

Reads a list of areas from a JSON array; unreadable items are skipped.

```foundation
fn ProfileAreaInfosFromData(data String) col.Vec<ProfileAreaInfo>
```

### `ProfileAreaInterface`

Returns the D-Bus interface a settings area implements.

```foundation
fn ProfileAreaInterface() String
```

### `ProfileAreaLabel`

Returns the label of a settings area.

```foundation
fn ProfileAreaLabel(id String) String
```

### `ProfileAreaLauncher`

Returns the id of the launcher area.

```foundation
fn ProfileAreaLauncher() String
```

### `ProfileAreaNoRead`

```foundation
fn ProfileAreaNoRead(key String) Option<String>
```

### `ProfileAreaNoWrite`

```foundation
fn ProfileAreaNoWrite(key String, json String) void
```

### `ProfileAreaNotifications`

Returns the ids of the setting areas a profile can change.

```foundation
fn ProfileAreaNotifications() String
```

### `ProfileAreaOf`

Returns a handle to the area with the given id.

```foundation
fn ProfileAreaOf(id String) ProfileArea
```

### `ProfileAreaPathPrefix`

Returns the object path settings areas are exported under.

```foundation
fn ProfileAreaPathPrefix() String
```

### `ProfileAreaPathSegment`

Returns the object path segment of an area id: letters and digits kept,
everything else turned into underscores.

```foundation
fn ProfileAreaPathSegment(id String) String
```

### `ProfileAreaPrinter`

Returns the id of the printing area.

```foundation
fn ProfileAreaPrinter() String
```

### `ProfileAreaState`

Returns the id of the area that keeps state between activations.

```foundation
fn ProfileAreaState() String
```

### `ProfileAreaSystem`

Returns the id of the system area.

```foundation
fn ProfileAreaSystem() String
```

### `ProfileAreaVpn`

Returns the id of the VPN area.

```foundation
fn ProfileAreaVpn() String
```

### `ProfileAreaWidgets`

Returns the id of the widgets area.

```foundation
fn ProfileAreaWidgets() String
```

### `ProfileBoolValue`

Writes a boolean as a JSON value.

```foundation
fn ProfileBoolValue(value bool) String
```

### `ProfileConditionFromJson`

Reads a condition from a JSON object, or nothing when its type is
missing or unknown.

```foundation
fn ProfileConditionFromJson(&object tree.Object) Option<ProfileCondition>
```

### `ProfileConditionKindKnown`

Tells whether an id names a condition kind.

```foundation
fn ProfileConditionKindKnown(id String) bool
```

### `ProfileConditionKindLabel`

Returns the label of a condition kind.

```foundation
fn ProfileConditionKindLabel(kind String) String
```

### `ProfileConditionKinds`

Returns the ids of the condition kinds, in the order the editor lists
them.

```foundation
fn ProfileConditionKinds() texts.List
```

### `ProfileDaysText`

Describes a day mask, such as "on weekdays".

```foundation
fn ProfileDaysText(days i32) String
```

### `ProfileDescribeCondition`

Describes a condition in a sentence.

```foundation
fn ProfileDescribeCondition(condition ProfileCondition) String
```

### `ProfileDescribeRule`

Describes a rule as its conditions joined by "and".

```foundation
fn ProfileDescribeRule(rule ProfileRule) String
```

### `ProfileDisplayName`

Returns the name to show for a profile, translated for built-in ones.

```foundation
fn ProfileDisplayName(profile Profile) String
```

### `ProfileDoubleValue`

Writes a number as a JSON value.

```foundation
fn ProfileDoubleValue(value f64) String
```

### `ProfileFormatMinute`

Writes a minute of the day as HH:MM.

```foundation
fn ProfileFormatMinute(minute i32) String
```

### `ProfileFormatVersion`

Returns the version of the profile file format.

```foundation
fn ProfileFormatVersion() i64
```

### `ProfileFromData`

Reads a profile from JSON text.

```foundation
fn ProfileFromData(data String) Option<Profile>
```

### `ProfileFromJson`

Reads a profile from a JSON object, or nothing without an id.

```foundation
fn ProfileFromJson(&object tree.Object) Option<Profile>
```

### `ProfileIntValue`

Writes an integer as a JSON value.

```foundation
fn ProfileIntValue(value i64) String
```

### `ProfileListContains`

Tells whether a list holds an item containing the needle, ignoring case;
an empty needle matches any non-empty list.

```foundation
fn ProfileListContains(list texts.List, needle String) bool
```

### `ProfileNormalizeValue`

Returns a JSON value as compact text; text that is not JSON becomes a
JSON string.

```foundation
fn ProfileNormalizeValue(json String) String
```

### `ProfileNotificationsRules`

Returns the notification rules value of a built-in profile.

```foundation
fn ProfileNotificationsRules(timeSensitive bool, repeatedCalls bool, badges bool, muteSounds bool) String
```

### `ProfileOptionFromJson`

Reads an option from a JSON object, or nothing without a key.

```foundation
fn ProfileOptionFromJson(&object tree.Object) Option<ProfileOption>
```

### `ProfileOptionKind`

Returns the id of an option kind, falling back to structured.

```foundation
fn ProfileOptionKind(id String) String
```

### `ProfileParseMinute`

Reads HH:MM as a minute of the day, or the fallback when it is not a
valid time.

```foundation
fn ProfileParseMinute(value String, fallback i32) i32
```

### `ProfileRuleFromJson`

Reads a rule from a JSON object; unreadable conditions are skipped.

```foundation
fn ProfileRuleFromJson(&object tree.Object) ProfileRule
```

### `ProfileSameValue`

Tells whether two JSON values are equal; nothing equals only nothing.

```foundation
fn ProfileSameValue(first Option<String>, second Option<String>) bool
```

### `ProfileSetDefaults`

Returns the built-in profiles: Work, Evening, Game, Presentation and
Sleep.

```foundation
fn ProfileSetDefaults() ProfileSet
```

### `ProfileSetFromData`

Reads a profile set, or nothing when the text is not a profile file of
a version this code reads. Profiles with a repeated id are skipped.

```foundation
fn ProfileSetFromData(data String) Option<ProfileSet>
```

### `ProfileStringValue`

Writes a string as a JSON value.

```foundation
fn ProfileStringValue(value String) String
```

### `ProfilesClientDefault`

Returns the process-wide profiles client, connected on first use.

```foundation
fn ProfilesClientDefault() ProfilesClient
```

### `ProfilesServiceInterface`

Returns the D-Bus interface of the profiles service.

```foundation
fn ProfilesServiceInterface() String
```

### `ProfilesServiceName`

Returns the bus name of the profiles service.

```foundation
fn ProfilesServiceName() String
```

### `ProfilesServicePath`

Returns the object path of the profiles service.

```foundation
fn ProfilesServicePath() String
```

### `PushAlphaMask`

Starts an alpha mask. The first Pop ends the mask and the second ends the source.

```foundation
fn PushAlphaMask(snapshot Snapshot) void
```

### `PushBorderClip`

```foundation
fn PushBorderClip(snapshot Snapshot, box BorderBox) void
```

### `PushCornerClip`

Clips a snapshot with separate horizontal and vertical radii
for each corner, clockwise from the top left.

```foundation
fn PushCornerClip(snapshot Snapshot, bounds [12]f32) void
```

### `PushSpark`

Adds a point in the range 0 to 1 and redraws the line.

```foundation
fn PushSpark(line SparkLine, value f64) void
```

### `QuickNoteId`

The id of the note shown by the quick notes widget.

```foundation
fn QuickNoteId() String
```

### `QuickSettingTileFrom`

Reopens a tile through its typed button.

```foundation
fn QuickSettingTileFrom(widget sit.Widget) Option<QuickSettingTile>
```

### `QuitApplication`

Ends the application run by RunApp once the current message is handled.

```foundation
fn QuitApplication() void
```

### `RadialGradient`

Paints a circular gradient from the centre to the outer radius.

```foundation
fn RadialGradient(snapshot Snapshot, x f64, y f64, radius f64, stops col.Vec<ColorStop>) void
```

### `ReadAloudButtonFrom`

Reopens a read-aloud control through its typed button.

```foundation
fn ReadAloudButtonFrom(widget sit.Widget) Option<ReadAloudButton>
```

### `ReadAppPlugin`

Reads a .plugin file.

```foundation
fn ReadAppPlugin(path String) Option<AppPlugin>
```

### `ReadBackgroundEffect`

Reads the background effect from settings, Disabled when they lack the
key or ask for the plain look.

```foundation
fn ReadBackgroundEffect(settings Option<gio.Settings>) BackgroundEffectMode
```

### `ReadBackgroundStrength`

Reads the blur strength from 0 to 100 from settings, or from the
desktop settings when none are given, 60 when the key is missing.

```foundation
fn ReadBackgroundStrength(settings Option<gio.Settings>) i32
```

### `ReadCommandBlock`

```foundation
fn ReadCommandBlock(process CommandProcess, length u64, stop concurrent.Cancellation, $done fn(Option<own bytes.Bytes>) void) void
```

### `ReadFileStamp`

Reads size and modification time from one filesystem snapshot.

```foundation
fn ReadFileStamp(path String) Result<FileStamp, String>
```

### `ReadOrganization`

Reads enrollment only when the agent is present or activatable.

```foundation
fn ReadOrganization(bus Bus, $done fn(OrganizationDevice) void) void
```

### `ReadScreenReaderConfig`

Reads one configuration file; None when it cannot be read.

```foundation
fn ReadScreenReaderConfig(path String) Option<ScreenReaderConfig>
```

### `ReadSourceSnippets`

Reads the snippets of a snippet file.

```foundation
fn ReadSourceSnippets(source String) col.Vec<SourceSnippet>
```

### `ReadTextFile`

Reads a whole text file.

```foundation
fn ReadTextFile(path String) String
```

### `ReadableAccent`

Returns the accent, lightened on dark surfaces or darkened on light
ones until it reaches a contrast of 3 with the window background.

```foundation
fn ReadableAccent(hex String, dark bool) String
```

### `RecentDocumentsFor`

Lists the recent documents an app opened, newest first and at most
limit of them. The app is named by its program and its desktop id
without ".desktop"; local files that no longer exist are left out.

```foundation
fn RecentDocumentsFor(executable String, appId String, limit i32) col.Vec<RecentDocument>
```

### `RecentNotes`

Lists the notes changed last, as known since the last look.

```foundation
fn RecentNotes() col.Vec<NoteRef>
```

### `RecordStartupProfile`

Folds the times of a finished start-up into a profile and writes it
on a worker thread.

```foundation
fn RecordStartupProfile<A>(&profile StartupProfile, &runner StartupRunner<A>) void
```

### `RecurrenceFrequencyFromRrule`

RecurrenceFrequency.from_rrule.

```foundation
fn RecurrenceFrequencyFromRrule(value String) RecurrenceFrequency
```

### `RecurrenceFrequencyToRrule`

RecurrenceFrequency.to_rrule.

```foundation
fn RecurrenceFrequencyToRrule(value RecurrenceFrequency) String
```

### `RecurrenceOccurrenceKey`

RecurrenceRule.occurrence_key.

```foundation
fn RecurrenceOccurrenceKey(value gio.DateTime) String
```

### `RecurrenceOrdinal`

RecurrenceRule.ordinal.

```foundation
fn RecurrenceOrdinal(position i32) String
```

### `RecurrenceRuleParse`

RecurrenceRule.parse.

```foundation
fn RecurrenceRuleParse(source Option<String>) Option<RecurrenceRule>
```

### `RecurrenceWeekdayName`

RecurrenceRule.weekday_name.

```foundation
fn RecurrenceWeekdayName(weekday i32, abbreviated bool) String
```

### `RedirectProcessLog`

Sends both output streams to a newly truncated session log.

```foundation
fn RedirectProcessLog(path String) bool
```

### `RefreshRecentNotes`

Asks for the notes changed last, for the next look.

```foundation
fn RefreshRecentNotes() void
```

### `RegisterHubCardProvider`

Registers a renderer for Hub items in the current application.

```foundation
fn RegisterHubCardProvider($handles fn($Variant) bool, $build fn($Variant, HubCardActions) sit.WidgetRef) void
```

### `RegisterOverviewWidgetModuleLoader`

Registers the loader that resolves a module path and symbol to a provider.

OverviewWidgetRegistry.load_manifest calls it in place of GLib.Module.open,
Module.symbol and the C factory; the loader keeps the module alive for the
life of the registry. It returns an error message such as dlopen failed,
symbol not found or factory did not return an OverviewWidgetProvider.

```foundation
fn RegisterOverviewWidgetModuleLoader($loader fn(String, String) Result<OverviewWidgetProvider, String>) void
```

### `RegisterProfileArea`

Exports an app's settings area and registers it with the profiles
service, so profiles can change it. The area stays exported while the
returned value is kept, even when the service does not take it; the
handler learns whether it did.

```foundation
fn RegisterProfileArea(area ProfileArea, $read fn(String) Option<String>, $write fn(String, String) void, $done fn(bool) void) Option<own Export>
```

### `RegisterToolbar`

Records that an app has a toolbar whose style can be chosen.

```foundation
fn RegisterToolbar(appId String) void
```

### `RegisterWatchFace`

Registers a Foundation provider and its rendering functions for this UI loop.

```foundation
fn RegisterWatchFace($face WatchFaceProvider, $refresh fn(WatchFaceFrame) WatchFaceRefresh, $draw fn(sit.Canvas, WatchFaceFrame) void) bool
```

### `RelativeLuminance`

Returns the WCAG relative luminance of a colour, from 0 to 1.

```foundation
fn RelativeLuminance(color Color) f64
```

### `RemoteActionGroup`

```foundation
fn RemoteActionGroup(bus Bus, name String, path String) Option<sit.ActionGroup>
```

### `RemoteErrorName`

g_dbus_error_get_remote_error: the D-Bus error name a remote failure message carries, None for a local failure.

```foundation
fn RemoteErrorName(message String) Option<String>
```

### `RemoteMenu`

```foundation
fn RemoteMenu(bus Bus, name String, path String) Option<sit.MenuModel>
```

### `RemoveFile`

Removes a file; tells whether it went away.

```foundation
fn RemoveFile(path String) bool
```

### `RemoveGlass`

Removes the glass behind a widget.

```foundation
fn RemoveGlass(widget sit.Widget) void
```

### `RemoveSourceCompletion`

Takes a source of proposals away.

```foundation
fn RemoveSourceCompletion(source SourceView, id String) void
```

### `RemoveSourceHover`

Takes a hover source away.

```foundation
fn RemoveSourceHover(source SourceView, id String) void
```

### `RemoveSourceMarks`

Removes the marks of a category between two places, both included.

```foundation
fn RemoveSourceMarks(buffer sit.TextBuffer, start sit.TextIter, end sit.TextIter, category String) void
```

### `RenderFontSample`

Draws "Aa" on a light card, written in a family or in a font file, as PNG data.

```foundation
fn RenderFontSample(family String, file String, width i32, height i32) Option<own bytes.Bytes>
```

### `RenderWindow`

Renders a mapped window into a texture.

```foundation
fn RenderWindow(window sit.Window) Option<sit.Texture>
```

