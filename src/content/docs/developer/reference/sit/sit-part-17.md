---
title: sit part 17 of 18
description: Public Foundation API of sit, part 17 of 18, generated from the .fn sources.
sidebar:
  order: 1.8947368421052633
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/sit).

Part 17 of 18 of the sit reference (250 declarations).

- [Package overview](/developer/reference/sit/sit/)
- [Previous part](/developer/reference/sit/sit-part-16/)
- [Next part](/developer/reference/sit/sit-part-18/)

## Functions

### `NewMnemonicTrigger`

gtk_mnemonic_trigger_new.

```foundation
fn NewMnemonicTrigger(keyval u32) ShortcutTrigger
```

### `NewMultiSelection`

gtk_multi_selection_new.

```foundation
fn NewMultiSelection(model IsListModel) MultiSelection
```

### `NewMutablePaintable`

```foundation
fn NewMutablePaintable(width i32, height i32) MutablePaintable
```

### `NewNamedAction`

gtk_named_action_new.

```foundation
fn NewNamedAction(name String) ShortcutAction
```

### `NewNoSelection`

gtk_no_selection_new.

```foundation
fn NewNoSelection(model IsListModel) NoSelection
```

### `NewNotebook`

gtk_notebook_new.

```foundation
fn NewNotebook() Notebook
```

### `NewOverlay`

```foundation
fn NewOverlay() Overlay
```

### `NewPaned`

gtk_paned_new.

```foundation
fn NewPaned(orientation Orientation) Paned
```

### `NewPasswordEntry`

gtk_password_entry_new.

```foundation
fn NewPasswordEntry() PasswordEntry
```

### `NewPasswordEntryBuffer`

gtk_password_entry_buffer_new: the same buffer, whose text never leaves it in the clear.

```foundation
fn NewPasswordEntryBuffer() EntryBuffer
```

### `NewPathBuilder`

gsk_path_builder_new.

```foundation
fn NewPathBuilder() PathBuilder
```

### `NewPdfSurface`

cairo_pdf_surface_create: a PDF document whose first page measures width by height points.

```foundation
fn NewPdfSurface(path String, width f64, height f64) own ImageSurface
```

### `NewPicture`

gtk_picture_new.

```foundation
fn NewPicture() Picture
```

### `NewPictureForFile`

gtk_picture_new_for_file.

```foundation
fn NewPictureForFile(file String) Picture
```

### `NewPictureForFilename`

gtk_picture_new_for_filename.

```foundation
fn NewPictureForFilename(filename String) Picture
```

### `NewPictureForPaintable`

gtk_picture_new_for_paintable.

```foundation
fn NewPictureForPaintable(paintable IsPaintable) Picture
```

### `NewPictureForResource`

gtk_picture_new_for_resource.

```foundation
fn NewPictureForResource(resourcePath String) Picture
```

### `NewPopover`

gtk_popover_new: gtk_popover_init on a hidden native.

```foundation
fn NewPopover() Popover
```

### `NewPopoverMenuBarFromModel`

gtk_popover_menu_bar_new_from_model.

```foundation
fn NewPopoverMenuBarFromModel(model IsMenuModel) PopoverMenuBar
```

### `NewPopoverMenuFromModel`

gtk_popover_menu_new_from_model.

```foundation
fn NewPopoverMenuFromModel(model IsMenuModel) PopoverMenu
```

### `NewPopoverMenuFromModelFull`

gtk_popover_menu_new_from_model_full.

```foundation
fn NewPopoverMenuFromModelFull(model IsMenuModel, flags u32) PopoverMenu
```

### `NewProgressBar`

gtk_progress_bar_new.

```foundation
fn NewProgressBar() ProgressBar
```

### `NewPropertyExpression`

```foundation
fn NewPropertyExpression(valueType String, property String, source Option<WidgetRef>, $getter fn(WidgetRef) Option<ContentValue>) own Expression
```

### `NewRadialGradient`

cairo_pattern_create_radial: from the circle at cx0, cy0 of radius0 to the one at cx1, cy1 of radius1.

```foundation
fn NewRadialGradient(cx0 f64, cy0 f64, radius0 f64, cx1 f64, cy1 f64, radius1 f64) own Pattern
```

### `NewRecentData`

Makes recent data with no name, description or groups.

```foundation
fn NewRecentData(mimeType String, appName String, appExec String) RecentData
```

### `NewRecordingSurface`

cairo_recording_surface_create without extents: keeps what is drawn, to be drawn again at any size.

```foundation
fn NewRecordingSurface() own ImageSurface
```

### `NewRectangleRegion`

```foundation
fn NewRectangleRegion(area RectangleInt) own Region
```

### `NewRegion`

```foundation
fn NewRegion() own Region
```

### `NewRevealer`

```foundation
fn NewRevealer() Revealer
```

### `NewRgbTexture`

Creates a texture from RGB or straight alpha RGBA rows, with optional row padding.

```foundation
fn NewRgbTexture(data bytes.Bytes, width i32, height i32, stride i32, alpha bool) Option<Texture>
```

### `NewScale`

gtk_scale_new.

```foundation
fn NewScale(orientation Orientation, adjustment Option<Adjustment>) Scale
```

### `NewScaleButton`

gtk_scale_button_new.

```foundation
fn NewScaleButton(min f64, max f64, step f64, icons [String]) ScaleButton
```

### `NewScaleWithRange`

gtk_scale_new_with_range: the digits follow the step.

```foundation
fn NewScaleWithRange(orientation Orientation, min f64, max f64, step f64) Scale
```

### `NewScrollInfo`

gtk_scroll_info_new.

```foundation
fn NewScrollInfo() ScrollInfo
```

### `NewScrollbar`

```foundation
fn NewScrollbar(orientation Orientation, adjustment Option<Adjustment>) Scrollbar
```

### `NewScrolledWindow`

gtk_scrolled_window_new.

```foundation
fn NewScrolledWindow() ScrolledWindow
```

### `NewSearchBar`

gtk_search_bar_new.

```foundation
fn NewSearchBar() SearchBar
```

### `NewSearchEntry`

gtk_search_entry_new.

```foundation
fn NewSearchEntry() SearchEntry
```

### `NewSeparator`

gtk_separator_new.

```foundation
fn NewSeparator(orientation Orientation) Separator
```

### `NewSettingsBindGuard`

```foundation
fn NewSettingsBindGuard() SettingsBindGuard
```

### `NewShortcut`

gtk_shortcut_new.

```foundation
fn NewShortcut(trigger IsShortcutTrigger, actionValue IsShortcutAction) Shortcut
```

### `NewShortcutController`

gtk_shortcut_controller_new.

```foundation
fn NewShortcutController() ShortcutController
```

### `NewShortcutLabel`

gtk_shortcut_label_new.

```foundation
fn NewShortcutLabel(accelerator String) ShortcutLabel
```

### `NewShortcutTriggerParseString`

gtk_shortcut_trigger_parse_string; a string that does not parse gives the never trigger.

```foundation
fn NewShortcutTriggerParseString(value String) ShortcutTrigger
```

### `NewSignalListItemFactory`

gtk_signal_list_item_factory_new.

```foundation
fn NewSignalListItemFactory() SignalListItemFactory
```

### `NewSimpleAction`

g_simple_action_new: parameterType is a basic GVariant type string such as "s", or nothing.

```foundation
fn NewSimpleAction(name String, parameterType Option<String>) SimpleAction
```

### `NewSimpleActionStateful`

g_simple_action_new_stateful.

```foundation
fn NewSimpleActionStateful(name String, parameterType Option<String>, initial gvariant.Variant) SimpleAction
```

### `NewSingleSelection`

gtk_single_selection_new.

```foundation
fn NewSingleSelection(model IsListModel) SingleSelection
```

### `NewSingleSelectionEmpty`

gtk_single_selection_new with no model.

```foundation
fn NewSingleSelectionEmpty() SingleSelection
```

### `NewSizeGroup`

gtk_size_group_new.

```foundation
fn NewSizeGroup(mode SizeGroupMode) SizeGroup
```

### `NewSnapshot`

gtk_snapshot_new, a recorder independent of widget draw callbacks.

```foundation
fn NewSnapshot() own Snapshot
```

### `NewSolidPattern`

cairo_pattern_create_rgba.

```foundation
fn NewSolidPattern(red f64, green f64, blue f64, alpha f64) own Pattern
```

### `NewSortListModel`

gtk_sort_list_model_new.

```foundation
fn NewSortListModel(model IsListModel, sorter IsSorter) SortListModel
```

### `NewSpinButton`

gtk_spin_button_new.

```foundation
fn NewSpinButton(adjustment Adjustment, climbRate f64, digits u32) SpinButton
```

### `NewSpinButtonWithRange`

gtk_spin_button_new_with_range.

```foundation
fn NewSpinButtonWithRange(min f64, max f64, step f64) SpinButton
```

### `NewSpinner`

gtk_spinner_new, with gtk_spinner_map and gtk_spinner_unmap as the first handlers of map and unmap.

```foundation
fn NewSpinner() Spinner
```

### `NewStack`

```foundation
fn NewStack() Stack
```

### `NewStackSwitcher`

gtk_stack_switcher_new: a linked horizontal box of tab buttons.

```foundation
fn NewStackSwitcher() StackSwitcher
```

### `NewStringFilter`

gtk_string_filter_new with the string of a GtkStringObject item as expression.

```foundation
fn NewStringFilter() StringFilter
```

### `NewStringList`

gtk_string_list_new.

```foundation
fn NewStringList(strings [String]) StringList
```

### `NewStringObject`

gtk_string_object_new.

```foundation
fn NewStringObject(string String) StringObject
```

### `NewStroke`

gsk_stroke_new.

```foundation
fn NewStroke(lineWidth f64) Stroke
```

### `NewSurfacePattern`

cairo_pattern_create_for_surface.

```foundation
fn NewSurfacePattern(surface ImageSurface) own Pattern
```

### `NewSvgPicture`

Parses an SVG document; nothing when it is not one.

```foundation
fn NewSvgPicture(source String) Option<SvgPicture>
```

### `NewSvgSurface`

cairo_svg_surface_create; an empty path keeps the document for SvgText.

```foundation
fn NewSvgSurface(path String, width f64, height f64) own ImageSurface
```

### `NewSwitch`

gtk_switch_init.

```foundation
fn NewSwitch() Switch
```

### `NewText`

gtk_text_new.

```foundation
fn NewText() Text
```

### `NewTextBuffer`

gtk_text_buffer_new.

```foundation
fn NewTextBuffer(table Option<TextTagTable>) TextBuffer
```

### `NewTextMark`

gtk_text_mark_new: a mark not yet in a buffer.

```foundation
fn NewTextMark(name String, leftGravity bool) TextMark
```

### `NewTextTag`

gtk_text_tag_new.

```foundation
fn NewTextTag(name String) TextTag
```

### `NewTextTagTable`

gtk_text_tag_table_new.

```foundation
fn NewTextTagTable() TextTagTable
```

### `NewTextView`

gtk_text_view_new.

```foundation
fn NewTextView() TextView
```

### `NewTextViewWithBuffer`

gtk_text_view_new_with_buffer.

```foundation
fn NewTextViewWithBuffer(buffer TextBuffer) TextView
```

### `NewTextWithBuffer`

gtk_text_new_with_buffer.

```foundation
fn NewTextWithBuffer(buffer EntryBuffer) Text
```

### `NewTextureFromBytes`

gdk_texture_new_from_bytes.

```foundation
fn NewTextureFromBytes(data bytes.Bytes) Result<Texture, TextureError>
```

### `NewTextureFromBytesAt`

gdk_texture_new_from_bytes, with an SVG drawn at the size where it fits width by height, or covers it.

```foundation
fn NewTextureFromBytesAt(data bytes.Bytes, width i32, height i32, cover bool) Result<Texture, TextureError>
```

### `NewTextureFromFilename`

gdk_texture_new_from_filename.

```foundation
fn NewTextureFromFilename(path String) Result<Texture, TextureError>
```

### `NewTextureFromFilenameAt`

gdk_texture_new_from_filename, with an SVG drawn at the size where it fits width by height, or covers it.

```foundation
fn NewTextureFromFilenameAt(path String, width i32, height i32, cover bool) Result<Texture, TextureError>
```

### `NewToggleButton`

gtk_toggle_button_init on top of gtk_button_init: the toggle class.

```foundation
fn NewToggleButton() ToggleButton
```

### `NewToggleButtonWithLabel`

```foundation
fn NewToggleButtonWithLabel(label String) ToggleButton
```

### `NewToggleButtonWithMnemonic`

```foundation
fn NewToggleButtonWithMnemonic(label String) ToggleButton
```

### `NewTransform`

The identity GskTransform.

```foundation
fn NewTransform() Transform
```

### `NewTreeExpander`

```foundation
fn NewTreeExpander() TreeExpander
```

### `NewTreeListModel`

```foundation
fn NewTreeListModel(root IsListModel, passthrough bool, autoexpand bool, $create fn($ModelItem) Option<ListModel>) TreeListModel
```

### `NewTypesetLayout`

A layout whose base direction is left to right, or right to left, whatever the text starts with.

```foundation
fn NewTypesetLayout(rtl bool) TypesetLayout
```

### `NewUriLauncher`

gtk_uri_launcher_new.

```foundation
fn NewUriLauncher(uri String) UriLauncher
```

### `NewVideo`

gtk_video_new.

```foundation
fn NewVideo() Video
```

### `NewVideoForFile`

gtk_video_new_for_file.

```foundation
fn NewVideoForFile(file String) Video
```

### `NewVideoForFilename`

gtk_video_new_for_filename.

```foundation
fn NewVideoForFilename(filename String) Video
```

### `NewVideoForMediaStream`

gtk_video_new_for_media_stream.

```foundation
fn NewVideoForMediaStream(stream IsMediaStream) Video
```

### `NewVideoForResource`

gtk_video_new_for_resource.

```foundation
fn NewVideoForResource(resourcePath String) Video
```

### `NewViewport`

```foundation
fn NewViewport(hadjustment Option<Adjustment>, vadjustment Option<Adjustment>) Viewport
```

### `NewWidgetPaintable`

gtk_widget_paintable_new.

```foundation
fn NewWidgetPaintable(widget Widget) WidgetPaintable
```

### `NewWindow`

```foundation
fn NewWindow() Window
```

### `NewWindowControls`

gtk_window_controls_new: empty and on the start side until set otherwise, never focusable.

```foundation
fn NewWindowControls(side PackType) WindowControls
```

### `NewWindowGroup`

gtk_window_group_new. The default window group has ID zero.

```foundation
fn NewWindowGroup() WindowGroup
```

### `NewWindowHandle`

```foundation
fn NewWindowHandle() WindowHandle
```

### `NextSibling`

```foundation
fn NextSibling(widget Widget) Option<WidgetRef>
```

### `NoSelectionType`

```foundation
fn NoSelectionType() usize
```

### `NoWidget`

A handle that names no widget; every method on it does nothing.

```foundation
fn NoWidget() WidgetRef
```

### `NodeStride`

```foundation
fn NodeStride() i32
```

### `NotebookOf`

GTK_NOTEBOOK: the notebook behind a widget handle, when it is one.

```foundation
fn NotebookOf(widget Widget) Option<Notebook>
```

### `NotebookType`

```foundation
fn NotebookType() usize
```

### `NothingActionGet`

gtk_nothing_action_get.

```foundation
fn NothingActionGet() ShortcutAction
```

### `OnWidgetMapped`

g_signal_add_emission_hook on GtkWidget::map: handler runs with every widget that maps, before its own ::map
handlers, until the subscription is cancelled.

```foundation
fn OnWidgetMapped($handler fn(WidgetRef) void) Subscription
```

### `OpenFontFile`

Opens a font for private use without adding it to the desktop font map.

```foundation
fn OpenFontFile(path String) Option<FontFile>
```

### `OpenVulkan`

```foundation
fn OpenVulkan(displayAddress u64, surfaceAddress u64, width u32, height u32, shared u64) Option<VulkanRenderer>
```

### `OutsetShadowNode`

An outset box-shadow cast by box.

```foundation
fn OutsetShadowNode(box RoundedBox, offsetX f32, offsetY f32, spread f32, blur f32, color Rgba, clip NodeClip) GpuNode
```

### `OverlayType`

```foundation
fn OverlayType() usize
```

### `OverlayTypeId`

```foundation
fn OverlayTypeId() usize
```

### `PaintableStaticContents`

GDK_PAINTABLE_STATIC_CONTENTS.

```foundation
fn PaintableStaticContents() u32
```

### `PaintableStaticSize`

GDK_PAINTABLE_STATIC_SIZE.

```foundation
fn PaintableStaticSize() u32
```

### `PaintableType`

The type id of GdkPaintable.

```foundation
fn PaintableType() usize
```

### `PanedOf`

The paned behind a widget handle, when it is one.

```foundation
fn PanedOf(widget Widget) Option<Paned>
```

### `PanedType`

```foundation
fn PanedType() usize
```

### `PanelClear`

```foundation
fn PanelClear() VkClearValue
```

### `PangoScale`

PANGO_SCALE: pango units per device unit.

```foundation
fn PangoScale() i32
```

### `PaperSizeGetDefault`

GTK's default paper size for the process environment's LC_PAPER locale.

```foundation
fn PaperSizeGetDefault() String
```

### `ParseFontDescription`

pango_font_description_from_string: a family list, style words and a size in points or with px in pixels.

```foundation
fn ParseFontDescription(value String) FontDescription
```

### `ParseMarkup`

```foundation
fn ParseMarkup(source String, mnemonic bool) ParsedMarkup
```

### `ParseRgba`

gdk_rgba_parse.

```foundation
fn ParseRgba(spec String) Option<Rgba>
```

### `PasswordEntryType`

```foundation
fn PasswordEntryType() usize
```

### `PickFlagsDefault`

```foundation
fn PickFlagsDefault() u32
```

### `PictureOrientation`

The EXIF orientation of a JPEG file, from 1, upright, to 8; 1 for other files.

```foundation
fn PictureOrientation(data bytes.Bytes) i32
```

### `PictureType`

The type id of GtkPicture.

```foundation
fn PictureType() usize
```

### `PopoverGetPointingTo`

gtk_popover_get_pointing_to: report whether the area was set or came from the parent.

```foundation
fn PopoverGetPointingTo(popover IsPopover) PopoverPointingToResult
```

### `PopoverMenuBarOf`

GTK_POPOVER_MENU_BAR: the menu bar behind a widget handle, when it is one.

```foundation
fn PopoverMenuBarOf(widget Widget) Option<PopoverMenuBar>
```

### `PopoverMenuBarType`

```foundation
fn PopoverMenuBarType() usize
```

### `PopoverMenuFlagsNested`

GTK_POPOVER_MENU_NESTED.

```foundation
fn PopoverMenuFlagsNested() u32
```

### `PopoverMenuFlagsSliding`

GTK_POPOVER_MENU_SLIDING.

```foundation
fn PopoverMenuFlagsSliding() u32
```

### `PopoverMenuOf`

GTK_POPOVER_MENU: the popover menu behind a widget handle, when it is one.

```foundation
fn PopoverMenuOf(widget Widget) Option<PopoverMenu>
```

### `PopoverMenuType`

```foundation
fn PopoverMenuType() usize
```

### `PopoverOf`

GTK_POPOVER: the popover behind a widget handle, when it is one.

```foundation
fn PopoverOf(widget Widget) Option<Popover>
```

### `PopoverType`

```foundation
fn PopoverType() usize
```

### `PriorityDefault`

G_PRIORITY_DEFAULT, the priority of timeouts and of input.

```foundation
fn PriorityDefault() i32
```

### `PriorityDefaultIdle`

G_PRIORITY_DEFAULT_IDLE.

```foundation
fn PriorityDefaultIdle() i32
```

### `PriorityHigh`

G_PRIORITY_HIGH.

```foundation
fn PriorityHigh() i32
```

### `PriorityHighIdle`

G_PRIORITY_HIGH_IDLE.

```foundation
fn PriorityHighIdle() i32
```

### `PriorityLow`

G_PRIORITY_LOW.

```foundation
fn PriorityLow() i32
```

### `ProbeImageSize`

Reads the dimensions of PNG, JPEG, WebP or SVG without decoding its pixels.

```foundation
fn ProbeImageSize(file String) Option<ImageSize>
```

### `ProbeMain`

Runs the toolkit probes behind sit-core: CSS, Wayland, text, Vulkan, loop, IME, app scenes and SVG.

```foundation
fn ProbeMain(args [String]) i32
```

### `ProcessExitStatus`

WEXITSTATUS.

```foundation
fn ProcessExitStatus(status i32) i32
```

### `ProcessIfExited`

WIFEXITED.

```foundation
fn ProcessIfExited(status i32) bool
```

### `ProcessIfSignaled`

WIFSIGNALED.

```foundation
fn ProcessIfSignaled(status i32) bool
```

### `ProcessTermSig`

WTERMSIG.

```foundation
fn ProcessTermSig(status i32) i32
```

### `ProgressBarOf`

The progress bar behind a widget handle, when it is one.

```foundation
fn ProgressBarOf(widget Widget) Option<ProgressBar>
```

### `ProgressBarType`

The type code of GtkProgressBar, for consumers that test a widget's type.

```foundation
fn ProgressBarType() usize
```

### `ProjectedGroupNode`

An offscreen group drawn through a 3D transform: corner x, y in window coordinates after the
perspective divide, and each corner's w, in the order top-left, top-right, bottom-right,
bottom-left of the group.

```foundation
fn ProjectedGroupNode(cornersX [4]f32, cornersY [4]f32, cornersW [4]f32, pixelWidth f32, pixelHeight f32, group u64, clip NodeClip) GpuNode
```

### `QueueAllocate`

```foundation
fn QueueAllocate(widget Widget) void
```

### `QueueDraw`

```foundation
fn QueueDraw(widget Widget) void
```

### `QueueResize`

```foundation
fn QueueResize(widget Widget) void
```

### `RaiseUnixSignalDefault`

signal(signum, SIG_DFL) followed by raise(signum): ends the process the way the signal would have without a
handler, after the handler has done its own work.

```foundation
fn RaiseUnixSignalDefault(signum i32) void
```

### `RangeFromWidget`

The GtkRange behind a widget handle: a range or a scale, never a spin button or a scrollbar.

```foundation
fn RangeFromWidget(widget Widget) Option<Range>
```

### `RangeOf`

A range handle for a widget that is a GtkRange.

```foundation
fn RangeOf(id WidgetId) Range
```

### `RangeType`

The type code of GtkRange, for consumers that test a widget's type.

```foundation
fn RangeType() usize
```

### `ReadbackVulkan`

```foundation
fn ReadbackVulkan(&renderer VulkanRenderer, request ReadbackRequest) ReadbackResult
```

### `RecentManagerGetDefault`

gtk_recent_manager_get_default: the per-thread manager of $XDG_DATA_HOME/recently-used.xbel.

```foundation
fn RecentManagerGetDefault() Option<RecentManager>
```

### `RegionContainsPoint`

```foundation
fn RegionContainsPoint(&region Region, x i32, y i32) bool
```

### `RegionExtents`

```foundation
fn RegionExtents(&region Region) RectangleInt
```

### `RegionIntersect`

```foundation
fn RegionIntersect(&region Region, &other Region) void
```

### `RegionIsEmpty`

```foundation
fn RegionIsEmpty(&region Region) bool
```

### `RegionRectangle`

```foundation
fn RegionRectangle(&region Region, index i32) Option<RectangleInt>
```

### `RegionRectangleCount`

```foundation
fn RegionRectangleCount(&region Region) i32
```

### `RegionSubtractRectangle`

```foundation
fn RegionSubtractRectangle(&region Region, cut RectangleInt) i32
```

### `RegionTranslate`

```foundation
fn RegionTranslate(&region Region, dx i32, dy i32) void
```

### `RegionUnionRectangle`

```foundation
fn RegionUnionRectangle(&region Region, area RectangleInt) i32
```

### `RegisterMediaFileExtension`

g_io_extension_point_implement on the gtk-media-file extension point.

```foundation
fn RegisterMediaFileExtension(name String, priority i32, typeName String, $create fn() own MediaStreamImplementation) void
```

### `ReleaseChildren`

ReleaseWidget for every child widget has now. Called before a container is emptied, it ends the children nothing
took over by the next turn of the loop.

```foundation
fn ReleaseChildren(widget Widget) void
```

### `ReleasePaintable`

Gives a paintable the application created back to the toolkit: it goes away with the last widget or paintable
that shows it, at once when none does. The handle must not be used to show it again.

```foundation
fn ReleasePaintable(paintable IsPaintable) void
```

### `ReleaseWidget`

The last g_object_unref of a widget taken out of its parent: at the next turn of the loop the widget and its children
end, ::destroy runs and their handlers go, unless the widget has a parent again by then.

```foundation
fn ReleaseWidget(widget Widget) void
```

### `RemoveSource`

g_source_remove: whether a live source had that id.

```foundation
fn RemoveSource(id u32) bool
```

### `RemoveTickCallback`

```foundation
fn RemoveTickCallback(widget Widget, id u32) void
```

### `RenderLoop`

The render thread: asks the UI thread for a frame whenever the GPU can take one.

```foundation
task RenderLoop(shared u64, gate u64, display u64, surface u64, key i32, $frames Receiver<RenderFrame>, $ready Sender<i32>) void
```

### `RenderLoopWithReadback`

```foundation
task RenderLoopWithReadback(shared u64, gate u64, display u64, surface u64, key i32, $frames Receiver<RenderFrame>, $ready Sender<i32>, $readback Receiver<ReadbackRequest>) void
```

### `RendererRenderTexture`

```foundation
fn RendererRenderTexture(renderer Renderer, node RenderNode, viewport RenderViewport) Option<Texture>
```

### `ResponseCancel`

GTK_RESPONSE_CANCEL.

```foundation
fn ResponseCancel() i32
```

### `ResponseClose`

GTK_RESPONSE_CLOSE.

```foundation
fn ResponseClose() i32
```

### `ResponseDeleteEvent`

GTK_RESPONSE_DELETE_EVENT.

```foundation
fn ResponseDeleteEvent() i32
```

### `ResponseNone`

GTK_RESPONSE_NONE.

```foundation
fn ResponseNone() i32
```

### `ResponseOk`

GTK_RESPONSE_OK.

```foundation
fn ResponseOk() i32
```

### `RevealerOf`

The revealer behind a widget handle, when it is one.

```foundation
fn RevealerOf(widget Widget) Option<Revealer>
```

### `RevealerType`

```foundation
fn RevealerType() usize
```

### `ScaleButtonType`

The type of ScaleButton.

```foundation
fn ScaleButtonType() usize
```

### `ScaleOf`

The scale behind a widget handle, when it is one.

```foundation
fn ScaleOf(widget Widget) Option<Scale>
```

### `ScaleType`

The type code of GtkScale, for consumers that test a widget's type.

```foundation
fn ScaleType() usize
```

### `ScheduleBackendTimeout`

g_timeout_add for an implementation: its Timeout runs every milliseconds while it returns true.

```foundation
fn ScheduleBackendTimeout(stream MediaStream, milliseconds u32) u32
```

### `ScrollableOf`

```foundation
fn ScrollableOf(widget Widget) Option<Scrollable>
```

### `ScrollbarOf`

```foundation
fn ScrollbarOf(id WidgetId) Scrollbar
```

### `ScrollbarType`

```foundation
fn ScrollbarType() usize
```

### `ScrolledWindowType`

```foundation
fn ScrolledWindowType() usize
```

### `SearchBarOf`

The search bar behind a widget handle, when it is one.

```foundation
fn SearchBarOf(widget Widget) Option<SearchBar>
```

### `SearchBarType`

```foundation
fn SearchBarType() usize
```

### `SearchEntryType`

```foundation
fn SearchEntryType() usize
```

### `SeatCapabilityKeyboard`

```foundation
fn SeatCapabilityKeyboard() u32
```

### `SeatCapabilityPointer`

```foundation
fn SeatCapabilityPointer() u32
```

### `SeatCapabilityTabletPad`

```foundation
fn SeatCapabilityTabletPad() u32
```

### `SeatCapabilityTabletStylus`

```foundation
fn SeatCapabilityTabletStylus() u32
```

### `SeatCapabilityTouch`

```foundation
fn SeatCapabilityTouch() u32
```

### `SelectionModelOf`

The selection model handle for a list model when it is one.

```foundation
fn SelectionModelOf(model IsListModel) Option<SelectionModel>
```

### `SetAccessiblePlug`

Puts the accessible tree of another process below a widget, as the only child assistive tools see.
An empty bus name takes it away.

```foundation
fn SetAccessiblePlug(widget Widget, busName String, objectPath String) void
```

### `SetApplicationName`

g_set_application_name: the localized name shown to the user.

```foundation
fn SetApplicationName(name String) void
```

### `SetLabelFontFile`

Sets the private font map and the font-description attribute on this label.

```foundation
fn SetLabelFontFile(label Label, file FontFile, points f64) void
```

### `SetParent`

```foundation
fn SetParent(widget Widget, parent Widget) void
```

### `SetProgramName`

g_set_prgname.

```foundation
fn SetProgramName(name String) void
```

### `SetVisualClip`

sit_widget_set_visual_clip with a typed rounded rectangle. None clears the clip.

```foundation
fn SetVisualClip(widget Widget, clip Option<RoundedBox>) bool
```

### `SetVisualOpacity`

```foundation
fn SetVisualOpacity(widget Widget, opacity f64) bool
```

### `SetVisualTransform`

```foundation
fn SetVisualTransform(widget Widget, transform Option<Transform>) bool
```

### `SetWidgetBooleanProperty`

g_object_set of a boolean property of a widget.

```foundation
fn SetWidgetBooleanProperty(widget Widget, name String, value bool) void
```

### `SetWidgetGlass`

```foundation
fn SetWidgetGlass(widget Widget, glass Option<Glass>) bool
```

### `SettingDelivered`

Whether the portal delivered the setting, rather than its fallback standing in.

```foundation
fn SettingDelivered(&settings displaySettings, setting String) bool
```

### `SettingNumber`

An integer, enum or boolean setting, when the portal supplies settings.

```foundation
fn SettingNumber(&settings displaySettings, setting String) Option<i32>
```

### `SettingText`

A string setting, when the portal supplies settings.

```foundation
fn SettingText(&settings displaySettings, setting String) Option<String>
```

### `SettingTextScale`

org.gnome.desktop.interface text-scaling-factor, or 1 when the portal gave none.

```foundation
fn SettingTextScale(&settings displaySettings) f64
```

### `SettingsBind`

g_settings_bind: keeps a key and a widget property in step until the widget is destroyed. Boolean keys bind to
boolean properties, numeric keys to numeric ones; with SET and without NO_SENSITIVITY the widget follows the
writability of the key.

```foundation
fn SettingsBind(settings gio.Settings, key String, object Widget, property String, flags u32) void
```

### `SettingsBindDefault`

G_SETTINGS_BIND_DEFAULT.

```foundation
fn SettingsBindDefault() u32
```

### `SettingsBindGet`

G_SETTINGS_BIND_GET.

```foundation
fn SettingsBindGet() u32
```

### `SettingsBindGetNoChanges`

G_SETTINGS_BIND_GET_NO_CHANGES.

```foundation
fn SettingsBindGetNoChanges() u32
```

### `SettingsBindInvertBoolean`

G_SETTINGS_BIND_INVERT_BOOLEAN.

```foundation
fn SettingsBindInvertBoolean() u32
```

### `SettingsBindNoSensitivity`

G_SETTINGS_BIND_NO_SENSITIVITY.

```foundation
fn SettingsBindNoSensitivity() u32
```

### `SettingsBindSet`

G_SETTINGS_BIND_SET.

```foundation
fn SettingsBindSet() u32
```

### `SettingsGetDefault`

The settings of the default display.

```foundation
fn SettingsGetDefault() Option<Settings>
```

### `SettingsGetForDisplay`

gtk_settings_get_for_display.

```foundation
fn SettingsGetForDisplay(display Display) Settings
```

### `SettingsHasProperty`

```foundation
fn SettingsHasProperty(name String) bool
```

### `ShouldLayout`

```foundation
fn ShouldLayout(widget Widget) bool
```

### `ShowLayout`

pango_cairo_show_layout: the layout drawn with the current source, its top left at the current point.

```foundation
fn ShowLayout(canvas Canvas, &layout Layout) void
```

### `ShowLayoutLine`

pango_cairo_show_layout_line: one line of the layout with its baseline at the current point.

```foundation
fn ShowLayoutLine(canvas Canvas, &layout Layout, line i32) void
```

### `ShowTypeset`

pango_cairo_show_layout: the whole text with its top left at the current point.

```foundation
fn ShowTypeset(canvas Canvas, &layout TypesetLayout) void
```

### `ShowTypesetLine`

pango_cairo_show_layout_line: one line with its left end and baseline at the current point.

```foundation
fn ShowTypesetLine(canvas Canvas, &layout TypesetLayout, line i32) void
```

### `ShowUriFull`

gtk_show_uri_full.

```foundation
fn ShowUriFull(parent Option<Window>, uri String, timestamp u32, $cancellation Option<concurrent.Cancellation>) Task<Result<bool, LaunchError>>
```

### `SignalListItemFactoryType`

```foundation
fn SignalListItemFactoryType() usize
```

### `SingleSelectionOf`

The single selection handle for a model when it is one.

```foundation
fn SingleSelectionOf(model IsListModel) Option<SingleSelection>
```

### `SingleSelectionType`

```foundation
fn SingleSelectionType() usize
```

### `SizeRequest`

```foundation
fn SizeRequest(widget Widget) [2]i32
```

### `SizeRequestModeValue`

```foundation
fn SizeRequestModeValue(mode SizeRequestMode) i32
```

### `SnapshotAppendBorder`

```foundation
fn SnapshotAppendBorder(snapshot Snapshot, outline WidgetBorderBox, widths [4]f64, colors [4]Rgba) void
```

### `SnapshotAppendColor`

```foundation
fn SnapshotAppendColor(snapshot Snapshot, color Rgba, x f64, y f64, width f64, height f64) void
```

### `SnapshotAppendGlass`

```foundation
fn SnapshotAppendGlass(snapshot Snapshot, outline WidgetBorderBox, glass Glass) bool
```

### `SnapshotAppendInsetShadow`

```foundation
fn SnapshotAppendInsetShadow(snapshot Snapshot, outline WidgetBorderBox, color Rgba, dx f64, dy f64, spread f64, blur f64) void
```

### `SnapshotAppendScaledTexture`

```foundation
fn SnapshotAppendScaledTexture(snapshot Snapshot, texture Texture, filter CanvasFilter, x f64, y f64, width f64, height f64) void
```

### `SnapshotChild`

```foundation
fn SnapshotChild(snapshot Snapshot, child Widget) void
```

### `SnapshotPop`

```foundation
fn SnapshotPop(snapshot Snapshot) void
```

### `SnapshotPushBlur`

```foundation
fn SnapshotPushBlur(snapshot Snapshot, radius f64) void
```

### `SnapshotPushClip`

```foundation
fn SnapshotPushClip(snapshot Snapshot, x f64, y f64, width f64, height f64) void
```

### `SnapshotPushColorMatrix`

```foundation
fn SnapshotPushColorMatrix(snapshot Snapshot, matrix [16]f64, offset [4]f64) void
```

### `SnapshotPushOpacity`

```foundation
fn SnapshotPushOpacity(snapshot Snapshot, opacity f64) void
```

### `SnapshotPushRoundedClip`

```foundation
fn SnapshotPushRoundedClip(snapshot Snapshot, outline WidgetBorderBox) void
```

### `SnapshotRestore`

```foundation
fn SnapshotRestore(snapshot Snapshot) void
```

### `SnapshotRotate`

```foundation
fn SnapshotRotate(snapshot Snapshot, degrees f64) void
```

### `SnapshotSave`

```foundation
fn SnapshotSave(snapshot Snapshot) void
```

### `SnapshotScale`

```foundation
fn SnapshotScale(snapshot Snapshot, x f64, y f64) void
```

