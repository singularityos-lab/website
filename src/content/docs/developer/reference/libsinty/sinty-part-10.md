---
title: sinty part 10 of 10
description: Public Foundation API of sinty, part 10 of 10, generated from the .fn sources.
sidebar:
  order: 1.9090909090909092
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sinty).

Part 10 of 10 of the sinty reference (169 declarations).

- [Package overview](/developer/reference/libsinty/sinty/)
- [Previous part](/developer/reference/libsinty/sinty-part-09/)

## Functions

### `SystemThemeSync`

Synchronizes GNOME interface settings, the published GTK theme variant,
and GTK 3/4 settings.ini files.

```foundation
fn SystemThemeSync(dark bool, contrast bool, singularityTheme bool, accent String, accentFg String, glass bool) void
```

### `TakeCallDescriptor`

Takes a descriptor passed with the call that is being handled, or gives -1; the receiver closes it. Call it before the
handler of the call returns: descriptors that were not taken are closed then.

```foundation
fn TakeCallDescriptor(index i32) i32
```

### `TerminalThemeById`

Finds a terminal theme by identifier; "auto" is built from the accent
colour, light or dark.

```foundation
fn TerminalThemeById(id String, accent String, dark bool) Option<TerminalTheme>
```

### `TerminalThemeIds`

Lists the identifiers of the built-in terminal themes, "auto" first.

```foundation
fn TerminalThemeIds() texts.List
```

### `TextBufferFind`

The places of a text in a buffer from an offset on, as pairs of offsets in characters without overlaps; objects inside a match are skipped, as TextSearchFlags.TEXT_ONLY does.

```foundation
fn TextBufferFind(buffer sit.TextBuffer, from i32, query String, caseless bool, most i32) num.Numbers
```

### `TextBufferIterAtLine`

The start of a line, or the end of the text when there is no such line.

```foundation
fn TextBufferIterAtLine(buffer sit.TextBuffer, line i32) sit.TextIterStep
```

### `TextBufferIterAtLineOffset`

A place inside a line, kept within the line and the text; Done tells whether the place exists.

```foundation
fn TextBufferIterAtLineOffset(buffer sit.TextBuffer, line i32, offset i32) sit.TextIterStep
```

### `TextIterHasTag`

Tells whether a place carries a tag.

```foundation
fn TextIterHasTag(at sit.TextIter, tag sit.TextTag) bool
```

### `TextIterLineLength`

The number of characters of the line of a place, without its line break.

```foundation
fn TextIterLineLength(at sit.TextIter) i32
```

### `TextIterMoved`

Moves a place by a number of characters; Done tells whether the whole way was there.

```foundation
fn TextIterMoved(at sit.TextIter, count i32) sit.TextIterStep
```

### `TextIterToTagToggle`

Moves to the next place where the tag, or any tag without one, begins or ends; without a further one the place is the end of the text.

```foundation
fn TextIterToTagToggle(at sit.TextIter, tag Option<sit.TextTag>) sit.TextIterStep
```

### `TextSelection`

The selection of a text; both ends are the cursor when nothing is selected.

```foundation
fn TextSelection(buffer sit.TextBuffer) TextSelected
```

### `ThemeAppDark`

Tells whether applications are dark now.

```foundation
fn ThemeAppDark() bool
```

### `ThemeBaseMode`

Returns the colour mode the user picked, before any schedule.

```foundation
fn ThemeBaseMode() ColorMode
```

### `ThemeColor`

Reads a named color from the widget's active theme.

```foundation
fn ThemeColor(widget sit.Widget, name String) Option<Color>
```

### `ThemeEffectiveMode`

Returns the colour mode in effect now, after the adaptive and night
light schedules.

```foundation
fn ThemeEffectiveMode() ColorMode
```

### `ThemePreviewFrom`

Wraps a preview made by NewThemePreview.

```foundation
fn ThemePreviewFrom(widget sit.Widget) ThemePreview
```

### `ThemeShellDark`

Tells whether the shell is dark now.

```foundation
fn ThemeShellDark() bool
```

### `TileLeafNode`

Builds a tile node entry for TileTreeFromNodes.

```foundation
fn TileLeafNode(id String) String
```

### `TileSnapCode`

Returns the number the compositor uses for a snap place.

```foundation
fn TileSnapCode(snap TileSnap) u32
```

### `TileSnapFor`

Returns where the window at index goes when count windows share an
output: one fills it, two split it, three put the first on the left,
four take the quarters and any further one fills the output.

```foundation
fn TileSnapFor(count i32, index i32) TileSnap
```

### `TileSplitNode`

Builds a split node entry for TileTreeFromNodes.

```foundation
fn TileSplitNode(horizontal bool, ratio f64) String
```

### `TileTreeFromNodes`

Rebuilds a tree from a saved node list; nothing when it is damaged.

```foundation
fn TileTreeFromNodes(nodes texts.List) Option<TileTree>
```

### `TileZoneAt`

Picks the zone under a point of a rectangle: the middle half is the
centre, the rest goes to the nearest edge.

```foundation
fn TileZoneAt(x f64, y f64, width f64, height f64) TileZone
```

### `TileZoneBefore`

Tells whether a zone puts the new tile first.

```foundation
fn TileZoneBefore(zone TileZone) bool
```

### `TileZoneCenter`

Tells whether a zone is the centre, which stacks instead of splitting.

```foundation
fn TileZoneCenter(zone TileZone) bool
```

### `TileZoneHorizontal`

Tells whether a zone splits side by side rather than one above the other.

```foundation
fn TileZoneHorizontal(zone TileZone) bool
```

### `TilingLayoutSnapBottom`

TilingLayout.SNAP_BOTTOM: the compositor snap direction for the bottom half.

```foundation
fn TilingLayoutSnapBottom() u32
```

### `TilingLayoutSnapBottomLeft`

TilingLayout.SNAP_BOTTOM_LEFT: the compositor snap direction for a quarter.

```foundation
fn TilingLayoutSnapBottomLeft() u32
```

### `TilingLayoutSnapBottomRight`

TilingLayout.SNAP_BOTTOM_RIGHT: the compositor snap direction for a quarter.

```foundation
fn TilingLayoutSnapBottomRight() u32
```

### `TilingLayoutSnapFor`

TilingLayout.snap_for: the snap direction for window index of count windows.

```foundation
fn TilingLayoutSnapFor(count i32, index i32) u32
```

### `TilingLayoutSnapLeft`

TilingLayout.SNAP_LEFT: the compositor snap direction for the left half.

```foundation
fn TilingLayoutSnapLeft() u32
```

### `TilingLayoutSnapMaximize`

TilingLayout.SNAP_MAXIMIZE: the compositor snap direction for maximizing.

```foundation
fn TilingLayoutSnapMaximize() u32
```

### `TilingLayoutSnapNone`

TilingLayout.SNAP_NONE: no snap.

```foundation
fn TilingLayoutSnapNone() u32
```

### `TilingLayoutSnapRight`

TilingLayout.SNAP_RIGHT: the compositor snap direction for the right half.

```foundation
fn TilingLayoutSnapRight() u32
```

### `TilingLayoutSnapTop`

TilingLayout.SNAP_TOP: the compositor snap direction for the top half.

```foundation
fn TilingLayoutSnapTop() u32
```

### `TilingLayoutSnapTopLeft`

TilingLayout.SNAP_TOP_LEFT: the compositor snap direction for a quarter.

```foundation
fn TilingLayoutSnapTopLeft() u32
```

### `TilingLayoutSnapTopRight`

TilingLayout.SNAP_TOP_RIGHT: the compositor snap direction for a quarter.

```foundation
fn TilingLayoutSnapTopRight() u32
```

### `TimePickerFrom`

Returns the time picker whose root box is a widget.

```foundation
fn TimePickerFrom(widget sit.Widget) TimePicker
```

### `TitlebarInsetFor`

Returns the top inset a widget needs now: the strip height when its
window is flat with floating bubbles, otherwise none.

```foundation
fn TitlebarInsetFor(widget sit.Widget) i32
```

### `TitlebarInsetHeight`

Returns the height a content surface leaves for the bubble strip of a
flat window.

```foundation
fn TitlebarInsetHeight() i32
```

### `ToastCodeCount`

How many message codes a toast bar uses, starting at its base code.

```foundation
fn ToastCodeCount() u64
```

### `ToolbarRegistered`

Tells whether an app has a toolbar whose style can be chosen.

```foundation
fn ToolbarRegistered(appId String) bool
```

### `ToolbarRegistrySchema`

Returns the schema that lists the apps with a toolbar style.

```foundation
fn ToolbarRegistrySchema() String
```

### `ToolbarSchema`

Returns the schema of the per-app toolbar settings.

```foundation
fn ToolbarSchema() String
```

### `ToolbarSettingsFor`

Returns the toolbar settings of an app, or nothing without the schema.

```foundation
fn ToolbarSettingsFor(appId String) Option<gio.Settings>
```

### `ToolbarSettingsPath`

Returns the settings path of the toolbar of an app.

```foundation
fn ToolbarSettingsPath(appId String) String
```

### `ToolbarStyleFromKey`

Returns the toolbar style of a settings key, compact when unknown.

```foundation
fn ToolbarStyleFromKey(key String) ToolbarStyle
```

### `ToolbarStyleKey`

Returns the settings key of a toolbar style.

```foundation
fn ToolbarStyleKey(style ToolbarStyle) String
```

### `TrackBackgroundEffect`

Keeps the background effect behind the current border boxes of the supplied widgets.

```foundation
fn TrackBackgroundEffect(window sit.Widget, $shapes fn() col.Vec<sit.WidgetRef>) void
```

### `TrackMigrationWindows`

Numbers application windows as they open.

```foundation
fn TrackMigrationWindows(app sit.Application) void
```

### `TrackPopoverEffect`

Keeps the background effect of a menu popover behind its contents, or
behind the whole popover for the global menu.

```foundation
fn TrackPopoverEffect(popover sit.Widget) void
```

### `TranslatePoint`

Returns a point of widget in the coordinates of target, or none when
they share no ancestor.

```foundation
fn TranslatePoint(widget sit.Widget, target sit.Widget, x f64, y f64) Option<[2]f64>
```

### `TriggerWelcomeAction`

Runs an action of the welcome page rooted at a widget.

```foundation
fn TriggerWelcomeAction(widget sit.Widget, index i32) void
```

### `TrimProcessHeap`

Returns unused heap pages to the system after an idle period.

```foundation
fn TrimProcessHeap() void
```

### `TruncateToInt`

Drops the fraction of a number, as a cast to int does, clamped to the
i32 range.

```foundation
fn TruncateToInt(value f64) i32
```

### `TryParseDouble`

double.try_parse: g_ascii_strtod that must consume the whole text without ERANGE.

```foundation
fn TryParseDouble(value String) Option<f64>
```

### `TryParseInt64`

int64.try_parse: g_ascii_strtoll in base 0 that must consume the whole text without ERANGE or EINVAL.

```foundation
fn TryParseInt64(value String) Option<i64>
```

### `TryParseUint64`

uint64.try_parse: g_ascii_strtoull in base 0 that must consume the whole text without ERANGE or EINVAL.

```foundation
fn TryParseUint64(value String) Option<u64>
```

### `TryReadTextFile`

Reads a text file and distinguishes an empty file from a read failure.

```foundation
fn TryReadTextFile(path String) Option<String>
```

### `Tween`

Replaces the animation of a property with a tween to a new value.

```foundation
fn Tween<T Animatable>($target T, property String, to f64, milliseconds u32, curve Curve) Animation
```

### `TweenColor`

Animates between two colours, handing each mixed colour to a closure.

```foundation
fn TweenColor(widget sit.Widget, from Color, to Color, $apply fn(Color) void, milliseconds u32, curve Curve) Animation
```

### `TweenSize`

Animates the size request of a widget; a negative target leaves that
direction free.

```foundation
fn TweenSize(widget sit.Widget, width i32, height i32, milliseconds u32, curve Curve) Animation
```

### `UnexportStartupBoot`

Forgets the bus a start-up export used, once it is dropped.

```foundation
fn UnexportStartupBoot(app sit.Application) void
```

### `UnownBusName`

```foundation
fn UnownBusName(id u32) void
```

### `UnpackScaledImage`

Compute.unpack_pixbuf.

```foundation
fn UnpackScaledImage(packed bytes.Bytes) Option<ScaledImage>
```

### `UnregisterProfileArea`

Tells the profiles service an area is gone.

```foundation
fn UnregisterProfileArea(area ProfileArea) void
```

### `UnwatchBusName`

Stops a watch made with Bus.WatchNameWith, as g_bus_unwatch_name: no handler runs after it returns.

```foundation
fn UnwatchBusName(id u32) void
```

### `UpdateBackgroundEffectClasses`

Sets the style classes of a widget for a background effect.

```foundation
fn UpdateBackgroundEffectClasses(widget sit.Widget, mode BackgroundEffectMode) void
```

### `UpdatedServiceAvailable`

Tells whether the update service of the running system is listening.

```foundation
fn UpdatedServiceAvailable() bool
```

### `UpdatedServiceRequest`

Sends one request to the update service and returns its answer. It
blocks, so call it from a worker thread.

```foundation
fn UpdatedServiceRequest(method String, path String, timeoutSeconds u32) Result<String, String>
```

### `UpdatedServiceSocket`

The socket of the update service that reports and changes the boot
loader and system slots.

```foundation
fn UpdatedServiceSocket() String
```

### `UseFrameClock`

Gives animations back to the frame clock.

```foundation
fn UseFrameClock() void
```

### `UseManualClock`

Freezes animations on a manual clock starting at a time in
microseconds; Advance moves it.

```foundation
fn UseManualClock(start f64) void
```

### `UserShell`

Returns the login shell of the user: the account entry, then $SHELL,
then /bin/sh.

```foundation
fn UserShell() String
```

### `ValidNoteId`

Tells whether a text can be a note id: up to 200 ASCII letters, digits,
dashes, underscores and dots, not starting with a dot.

```foundation
fn ValidNoteId(id String) bool
```

### `ValidSandboxDomain`

Checks each DNS label before it is added to a sandbox allow list.

```foundation
fn ValidSandboxDomain(domain String) bool
```

### `VariantBool`

```foundation
fn VariantBool(value bool) Variant
```

### `VariantBoxed`

```foundation
fn VariantBoxed(value Variant) Variant
```

### `VariantByte`

```foundation
fn VariantByte(value u8) Variant
```

### `VariantByteString`

```foundation
fn VariantByteString(data bytes.Bytes) Variant
```

### `VariantBytes`

```foundation
fn VariantBytes(value Variant) own bytes.Bytes
```

### `VariantDouble`

```foundation
fn VariantDouble(value f64) Variant
```

### `VariantFromFoundation`

Converts a gvariant.Variant to a sinty.Variant.

```foundation
fn VariantFromFoundation(value gvariant.Variant) Option<Variant>
```

### `VariantFromJson`

Reads JSON text as a value of a type, such as "as" or "a{sv}", the way
json-glib's json_gvariant_deserialize does, or nothing when the JSON does
not fit the type.

```foundation
fn VariantFromJson(json String, kind String) Option<Variant>
```

### `VariantHandle`

```foundation
fn VariantHandle(index i32) Variant
```

### `VariantIcon`

Reads a serialized icon from a search result.

```foundation
fn VariantIcon(value Variant) Option<gio.Icon>
```

### `VariantInt32`

```foundation
fn VariantInt32(value i32) Variant
```

### `VariantInt64`

```foundation
fn VariantInt64(value i64) Variant
```

### `VariantObjectPath`

```foundation
fn VariantObjectPath(value String) Variant
```

### `VariantStrings`

```foundation
fn VariantStrings(values texts.List) Variant
```

### `VariantText`

```foundation
fn VariantText(value String) Variant
```

### `VariantToJson`

Writes a value as JSON the way json-glib's json_gvariant_serialize does:
numbers and booleans as themselves, strings as strings, dictionaries
with string keys as objects, maybes as the value or null, and every
other container as an array.

```foundation
fn VariantToJson(value Variant) String
```

### `VariantTuple0`

Makes a tuple of the given values.

```foundation
fn VariantTuple0() Variant
```

### `VariantTuple1`

Makes a tuple of one value.

```foundation
fn VariantTuple1(first Variant) Variant
```

### `VariantTuple2`

Makes a tuple of two values.

```foundation
fn VariantTuple2(first Variant, second Variant) Variant
```

### `VariantTuple3`

Makes a tuple of three values.

```foundation
fn VariantTuple3(first Variant, second Variant, third Variant) Variant
```

### `VariantTypeLength`

Returns the length of the single complete type at the start of a type
string, or zero when it is not one.

```foundation
fn VariantTypeLength(kind String, start u64) u64
```

### `VariantUint16`

```foundation
fn VariantUint16(value u32) Variant
```

### `VariantUint32`

```foundation
fn VariantUint32(value u32) Variant
```

### `VariantUint64`

```foundation
fn VariantUint64(value u64) Variant
```

### `ViewEdgeInsetHeight`

Returns the height a content surface under the bubble bar leaves free.

```foundation
fn ViewEdgeInsetHeight() i32
```

### `VpnProviderRegistryDefault`

VpnProviderRegistry.get_default.

```foundation
fn VpnProviderRegistryDefault() VpnProviderRegistry
```

### `WallpaperBingCombinedView`

Returns a single-item list holding the consolidated Bing market when
present, or none otherwise.

```foundation
fn WallpaperBingCombinedView(choices col.Vec<WallpaperProviderChoice>) Option<col.Vec<WallpaperProviderChoice>>
```

### `WallpaperBingConsolidatedId`

Pseudo-market id for Bing's de-duplicated combined view.

```foundation
fn WallpaperBingConsolidatedId() String
```

### `WallpaperBingItems`

Parses the Bing helper's JSON array response into WallpaperItems.

```foundation
fn WallpaperBingItems(data String) Result<col.Vec<WallpaperItem>, WallpaperOcsError>
```

### `WallpaperBingMarkets`

Parses the Bing helper's TSV markets listing into sorted choices.

```foundation
fn WallpaperBingMarkets(data String) Result<col.Vec<WallpaperProviderChoice>, WallpaperOcsError>
```

### `WallpaperBingProviderId`

Synthetic provider id used by every Bing item.

```foundation
fn WallpaperBingProviderId() String
```

### `WallpaperOcsArray`

Reads an array member from an OCS JSON object.

```foundation
fn WallpaperOcsArray(&obj tree.Object, field String) Result<own tree.Array, WallpaperOcsError>
```

### `WallpaperOcsCategories`

Parses the OCS categories JSON response for a provider.

```foundation
fn WallpaperOcsCategories(data String, provider String) Result<col.Vec<WallpaperProviderChoice>, WallpaperOcsError>
```

### `WallpaperOcsDocument`

Parses a JSON document and optionally verifies schema == 1.

```foundation
fn WallpaperOcsDocument(data String, checkSchema bool) Result<own tree.Object, WallpaperOcsError>
```

### `WallpaperOcsItems`

Parses the OCS browse items JSON response.

```foundation
fn WallpaperOcsItems(data String, provider String, category String) Result<col.Vec<WallpaperItem>, WallpaperOcsError>
```

### `WallpaperOcsNumericId`

Reports whether an id consists solely of ASCII decimal digits.

```foundation
fn WallpaperOcsNumericId(id String) bool
```

### `WallpaperOcsObjectNode`

Validates that a JSON value is an object and returns it.

```foundation
fn WallpaperOcsObjectNode($node tree.Value) Result<own tree.Object, WallpaperOcsError>
```

### `WallpaperOcsOptionalInt`

Reads an optional non-negative 32-bit integer field from an OCS object.

```foundation
fn WallpaperOcsOptionalInt(&obj tree.Object, field String) Result<i32, WallpaperOcsError>
```

### `WallpaperOcsProviderId`

Reports whether an id is a known OCS provider identifier.

```foundation
fn WallpaperOcsProviderId(id String) bool
```

### `WallpaperOcsProviders`

Parses the OCS providers JSON response.

```foundation
fn WallpaperOcsProviders(data String) Result<col.Vec<WallpaperProviderChoice>, WallpaperOcsError>
```

### `WallpaperOcsTagArray`

Parses and sanitizes an optional OCS tags array.

```foundation
fn WallpaperOcsTagArray(&obj tree.Object, field String) Result<texts.List, WallpaperOcsError>
```

### `WallpaperOcsText`

Reads a string member from an OCS JSON object, checking type and presence.

```foundation
fn WallpaperOcsText(&obj tree.Object, field String, required bool) Result<String, WallpaperOcsError>
```

### `WallpaperOpenverseItems`

Parses an Openverse/Unsplash helper JSON response into WallpaperItems.

```foundation
fn WallpaperOpenverseItems(data String, expectedProvider String) Result<col.Vec<WallpaperItem>, WallpaperOcsError>
```

### `WallpaperProviderRegistryDefault`

```foundation
fn WallpaperProviderRegistryDefault() WallpaperProviderRegistry
```

### `WatchAttribute`

Watches a sysfs attribute that signals changes with POLLPRI.

```foundation
fn WatchAttribute(path String, $changed fn() bool) u32
```

### `WatchContext`

Lets a loop without a display answer setting changes and file monitors, which the loop of a display does by itself. A
service that runs its own loop calls it once; ServeDaemon already does.

```foundation
fn WatchContext() void
```

### `WatchDecorationLayout`

Runs a handler when the window button layout preference changes.

```foundation
fn WatchDecorationLayout($changed fn() void) void
```

### `WatchDeviceUse`

Starts watching matching devices and reports once a burst of events settles.

```foundation
fn WatchDeviceUse(prefix String, $changed fn() void) DeviceUseWatch
```

### `WatchFaceAnimated`

Reports whether a face needs smooth animation between whole seconds.

```foundation
fn WatchFaceAnimated(widget sit.Widget) bool
```

### `WatchFaceValue`

Reads a setting with the face's default.

```foundation
fn WatchFaceValue(face String, option WatchFaceOption) String
```

### `WatchFaces`

Returns built-in faces followed by installed providers.

```foundation
fn WatchFaces() col.Vec<WatchFaceProvider>
```

### `WatchGlobalMenu`

Starts following the global menu; changes post a message.

```foundation
fn WatchGlobalMenu(emitter Emitter, code u64) GlobalMenu
```

### `WatchPath`

Watches a folder or file; the caller keeps the watch and stops it when done.

```foundation
fn WatchPath(path String, folder bool, $changed fn(String, String, FileEvent) void) Option<FileWatch>
```

### `WatchSetting`

Calls a handler whenever a key changes; returns the handler id.

```foundation
fn WatchSetting(settings gio.Settings, key String, $changed fn() void) u64
```

### `WatchUnixSignal`

Delivers a Unix signal to the application's main loop until removed.

```foundation
fn WatchUnixSignal(number i32, $received fn() void) u32
```

### `WatchUnmanagedStartup`

Watches an application that has no start-up plan: the first window it
maps is reported as the observed shell-ready milestone.

```foundation
fn WatchUnmanagedStartup(app sit.Application) void
```

### `WebAppId`

Returns the desktop id of the web app installed from a catalog entry.

```foundation
fn WebAppId(catalogId String) String
```

### `WebAppPrefix`

The prefix of the desktop ids of web apps installed by the browser.

```foundation
fn WebAppPrefix() String
```

### `WebCalendarDownload`

WebCalendarProvider.download: fetches the calendar text on a worker.

```foundation
fn WebCalendarDownload(url String, $done fn($Result<String, String>) void) void
```

### `WebCalendarNormalizeUrl`

WebCalendarProvider.normalize_url.

```foundation
fn WebCalendarNormalizeUrl(address String) String
```

### `WebCalendarProviderFrom`

provider as WebCalendarProvider.

```foundation
fn WebCalendarProviderFrom(provider CalendarProvider) Option<WebCalendarProvider>
```

### `WebCalendarRegisterAll`

WebCalendarProvider.register_all.

```foundation
fn WebCalendarRegisterAll(manager CalendarManager) void
```

### `WebCalendarSubscribe`

WebCalendarProvider.subscribe.

```foundation
fn WebCalendarSubscribe(manager CalendarManager, name String, address String, color Option<String>, $done fn($Result<WebCalendarProvider, String>) void) void
```

### `WebTokenProperty`

Returns the custom property that carries a toolkit colour on the web.

```foundation
fn WebTokenProperty(name String) String
```

### `WebTokenTranslate`

Turns a toolkit colour expression, with @names, alpha() and mix(), into
the CSS a browser understands.

```foundation
fn WebTokenTranslate(expression String) String
```

### `WebTokensCss`

Returns the theme of the desktop as CSS custom properties for web
content: light and dark colours, every accent, the motion tokens and a
reduced motion variant. A page picks a theme or an accent with the
data-sinty-theme and data-sinty-accent attributes on its root.

```foundation
fn WebTokensCss() String
```

### `WelcomeActionCount`

Counts the actions of the welcome page rooted at a widget.

```foundation
fn WelcomeActionCount(widget sit.Widget) i32
```

### `WelcomeActionDescription`

Returns the description of an action of the welcome page rooted at a widget.

```foundation
fn WelcomeActionDescription(widget sit.Widget, index i32) String
```

### `WelcomeActionKey`

Returns the event key a welcome page emits when an action runs.

```foundation
fn WelcomeActionKey(index i32) String
```

### `WelcomeActionLabel`

Returns the title of an action of the welcome page rooted at a widget.

```foundation
fn WelcomeActionLabel(widget sit.Widget, index i32) String
```

### `WelcomeTitle`

Returns the title of the welcome page rooted at a widget.

```foundation
fn WelcomeTitle(widget sit.Widget) String
```

### `WidgetBorderBox`

Returns the border box of a widget with its CSS radii, when the
toolkit can tell.

```foundation
fn WidgetBorderBox(widget sit.Widget) Option<BorderBox>
```

### `WidgetBounds`

Measures where a widget is drawn relative to another widget.

```foundation
fn WidgetBounds(widget sit.Widget, relative sit.Widget) Option<Bounds>
```

### `WidgetData`

g_object_get_data for a text value set with SetWidgetData.

```foundation
fn WidgetData(widget sit.Widget, name String) Option<String>
```

### `WidgetFont`

Returns a copy of the font a widget draws its text with.

```foundation
fn WidgetFont(widget sit.Widget) sit.FontDescription
```

### `WidgetKey`

A text key naming a live widget, unique for its lifetime.

```foundation
fn WidgetKey(widget sit.Widget) String
```

### `WidgetName`

Returns the name of a widget that came with a message.

```foundation
fn WidgetName(item EventItem) String
```

### `WidgetNotePrefix`

The prefix of the ids of notes kept by desktop note widgets.

```foundation
fn WidgetNotePrefix() String
```

### `WidgetProperties`

Animates numeric properties of a widget.

```foundation
fn WidgetProperties(widget sit.Widget) WidgetNumbers
```

### `WindowBandColor`

Returns the colour a window paints behind the band under its bubbles.

```foundation
fn WindowBandColor(widget sit.Widget) Option<Color>
```

### `WindowStartEdgeClaimed`

Tells whether a view holds the start edge of a window.

```foundation
fn WindowStartEdgeClaimed(window sit.Widget) bool
```

### `WithAlpha`

Returns the same colour with another opacity.

```foundation
fn WithAlpha(color Color, alpha f64) Color
```

### `WithDecodedImage`

Runs load, decoding the image file at path at most once for every size
it is loaded at.

```foundation
fn WithDecodedImage(path String, load fn() void) void
```

### `WithFileLock`

Serializes edits to a file shared by multiple applications.

```foundation
fn WithFileLock(path String, work fn() bool) bool
```

### `WithdrawAppNotification`

Takes back a notification sent with this id.

```foundation
fn WithdrawAppNotification(id String) void
```

### `WorkerTask`

Declares a task that runs on a worker thread. Its result, which may be
nothing, reaches apply on the main thread once the work is done.

```foundation
fn WorkerTask<A>(id String, category StartupCategory, $work transferable fn(concurrent.Cancellation) Result<Option<Variant>, StartupError>, $apply Option<fn(&A, StartupContext, StartupResult) Result<void, StartupError>>) StartupStep<A>
```

### `WrapListRow`

Wraps row content in a motion bin so the animator can move it.

```foundation
fn WrapListRow(content sit.Widget) MotionBin
```

### `WrappedStartupPlan`

Wraps a single activate step as a plan, for apps that do not declare
their start-up as tasks.

```foundation
fn WrappedStartupPlan<A>($activate fn(&A, StartupContext) Result<void, StartupError>) StartupPlan<A>
```

### `WriteCommandBlock`

```foundation
fn WriteCommandBlock(process CommandProcess, $block own bytes.Bytes, $done fn(bool) void) void
```

### `WriteKernelFile`

Writes value to an existing kernel interface file (cgroup, sysfs, procfs) with a single write(2): opened
write-only and close-on-exec, never created or truncated; false when it cannot be opened or the write does not
take all of value.

```foundation
fn WriteKernelFile(path String, value String) bool
```

### `WritePrivateFile`

Writes a private file and replaces the destination atomically.

```foundation
fn WritePrivateFile(pathName String, contents String) bool
```

### `WriteTextFile`

Replaces the contents of a text file atomically.

```foundation
fn WriteTextFile(path String, contents String) bool
```
