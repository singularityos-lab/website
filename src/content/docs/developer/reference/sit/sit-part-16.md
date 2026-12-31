---
title: sit part 16 of 18
description: Public Foundation API of sit, part 16 of 18, generated from the .fn sources.
sidebar:
  order: 1.8421052631578947
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/sit).

Part 16 of 18 of the sit reference (250 declarations).

- [Package overview](/developer/reference/sit/sit/)
- [Previous part](/developer/reference/sit/sit-part-15/)
- [Next part](/developer/reference/sit/sit-part-17/)

## Functions

### `KeyvalName`

gdk_keyval_name.

```foundation
fn KeyvalName(keyval u32) Option<String>
```

### `KeyvalToUnicode`

gdk_keyval_to_unicode.

```foundation
fn KeyvalToUnicode(keyval u32) u32
```

### `Keyvariation`

```foundation
fn Keyvariation() u32
```

### `Keyvertbar`

```foundation
fn Keyvertbar() u32
```

### `Keyvertconnector`

```foundation
fn Keyvertconnector() u32
```

### `Keyvoicedsound`

```foundation
fn Keyvoicedsound() u32
```

### `Keyvt`

```foundation
fn Keyvt() u32
```

### `Keyw`

```foundation
fn Keyw() u32
```

### `Keywacute`

```foundation
fn Keywacute() u32
```

### `Keywcircumflex`

```foundation
fn Keywcircumflex() u32
```

### `Keywdiaeresis`

```foundation
fn Keywdiaeresis() u32
```

### `Keywgrave`

```foundation
fn Keywgrave() u32
```

### `Keyx`

```foundation
fn Keyx() u32
```

### `Keyxabovedot`

```foundation
fn Keyxabovedot() u32
```

### `Keyy`

```foundation
fn Keyy() u32
```

### `Keyyacute`

```foundation
fn Keyyacute() u32
```

### `Keyybelowdot`

```foundation
fn Keyybelowdot() u32
```

### `Keyycircumflex`

```foundation
fn Keyycircumflex() u32
```

### `Keyydiaeresis`

```foundation
fn Keyydiaeresis() u32
```

### `Keyyen`

```foundation
fn Keyyen() u32
```

### `Keyygrave`

```foundation
fn Keyygrave() u32
```

### `Keyyhook`

```foundation
fn Keyyhook() u32
```

### `Keyytilde`

```foundation
fn Keyytilde() u32
```

### `Keyz`

```foundation
fn Keyz() u32
```

### `Keyzabovedot`

```foundation
fn Keyzabovedot() u32
```

### `Keyzacute`

```foundation
fn Keyzacute() u32
```

### `Keyzcaron`

```foundation
fn Keyzcaron() u32
```

### `Keyzerosubscript`

```foundation
fn Keyzerosubscript() u32
```

### `Keyzerosuperior`

```foundation
fn Keyzerosuperior() u32
```

### `Keyzstroke`

```foundation
fn Keyzstroke() u32
```

### `LabelType`

```foundation
fn LabelType() usize
```

### `LaunchErrorCode`

The GtkDialogError code of a launch error, or the GIO error code of an Io error.

```foundation
fn LaunchErrorCode(problem LaunchError) i32
```

### `LaunchErrorDomain`

The GError domain name of a launch error.

```foundation
fn LaunchErrorDomain(problem LaunchError) String
```

### `LaunchErrorMessage`

The GError message GTK sets on a launch error.

```foundation
fn LaunchErrorMessage(problem LaunchError) String
```

### `LayerAutoExclusiveZoneEnable`

sit_layer_auto_exclusive_zone_enable.

```foundation
fn LayerAutoExclusiveZoneEnable(window IsWindow) void
```

### `LayerAutoExclusiveZoneIsEnabled`

sit_layer_auto_exclusive_zone_is_enabled.

```foundation
fn LayerAutoExclusiveZoneIsEnabled(window IsWindow) bool
```

### `LayerGetAnchor`

sit_layer_get_anchor.

```foundation
fn LayerGetAnchor(window IsWindow, edge LayerShellEdge) bool
```

### `LayerGetExclusiveZone`

sit_layer_get_exclusive_zone.

```foundation
fn LayerGetExclusiveZone(window IsWindow) i32
```

### `LayerGetKeyboardMode`

sit_layer_get_keyboard_mode.

```foundation
fn LayerGetKeyboardMode(window IsWindow) LayerShellKeyboardMode
```

### `LayerGetLayer`

sit_layer_get_layer.

```foundation
fn LayerGetLayer(window IsWindow) LayerShellLayer
```

### `LayerGetMargin`

sit_layer_get_margin.

```foundation
fn LayerGetMargin(window IsWindow, edge LayerShellEdge) i32
```

### `LayerGetMonitor`

sit_layer_get_monitor.

```foundation
fn LayerGetMonitor(window IsWindow) Option<Monitor>
```

### `LayerGetNamespace`

sit_layer_get_namespace.

```foundation
fn LayerGetNamespace(window IsWindow) String
```

### `LayerGetProtocolVersion`

sit_layer_get_protocol_version.

```foundation
fn LayerGetProtocolVersion() u32
```

### `LayerGetRespectClose`

sit_layer_get_respect_close.

```foundation
fn LayerGetRespectClose(window IsWindow) bool
```

### `LayerInitForWindow`

sit_layer_init_for_window.

```foundation
fn LayerInitForWindow(window IsWindow) void
```

### `LayerIsLayerWindow`

sit_layer_is_layer_window.

```foundation
fn LayerIsLayerWindow(window IsWindow) bool
```

### `LayerIsSupported`

sit_layer_is_supported.

```foundation
fn LayerIsSupported() bool
```

### `LayerSetAnchor`

sit_layer_set_anchor.

```foundation
fn LayerSetAnchor(window IsWindow, edge LayerShellEdge, anchorToEdge bool) void
```

### `LayerSetExclusiveZone`

sit_layer_set_exclusive_zone.

```foundation
fn LayerSetExclusiveZone(window IsWindow, exclusiveZone i32) void
```

### `LayerSetKeyboardMode`

sit_layer_set_keyboard_mode.

```foundation
fn LayerSetKeyboardMode(window IsWindow, mode LayerShellKeyboardMode) void
```

### `LayerSetLayer`

sit_layer_set_layer.

```foundation
fn LayerSetLayer(window IsWindow, layer LayerShellLayer) void
```

### `LayerSetMargin`

sit_layer_set_margin.

```foundation
fn LayerSetMargin(window IsWindow, edge LayerShellEdge, marginSize i32) void
```

### `LayerSetMonitor`

sit_layer_set_monitor.

```foundation
fn LayerSetMonitor(window IsWindow, monitor Monitor) void
```

### `LayerSetNamespace`

sit_layer_set_namespace.

```foundation
fn LayerSetNamespace(window IsWindow, nameSpace String) void
```

### `LayerSetRespectClose`

sit_layer_set_respect_close.

```foundation
fn LayerSetRespectClose(window IsWindow, respectClose bool) void
```

### `LayerShellEdgeFrom`

The LayerShellEdge for a native value.

```foundation
fn LayerShellEdgeFrom(value i32) LayerShellEdge
```

### `LayerShellEdgeValue`

The native value of a LayerShellEdge.

```foundation
fn LayerShellEdgeValue(value LayerShellEdge) i32
```

### `LayerShellKeyboardModeFrom`

The LayerShellKeyboardMode for a native value.

```foundation
fn LayerShellKeyboardModeFrom(value i32) LayerShellKeyboardMode
```

### `LayerShellKeyboardModeValue`

The native value of a LayerShellKeyboardMode.

```foundation
fn LayerShellKeyboardModeValue(value LayerShellKeyboardMode) i32
```

### `LayerShellLayerFrom`

The LayerShellLayer for a native value.

```foundation
fn LayerShellLayerFrom(value i32) LayerShellLayer
```

### `LayerShellLayerValue`

The native value of a LayerShellLayer.

```foundation
fn LayerShellLayerValue(value LayerShellLayer) i32
```

### `LayerUnsetMonitor`

sit_layer_set_monitor with no monitor.

```foundation
fn LayerUnsetMonitor(window IsWindow) void
```

### `LayoutLinePath`

pango_cairo_layout_line_path.

```foundation
fn LayoutLinePath(canvas Canvas, &layout Layout, line i32) void
```

### `LayoutPath`

pango_cairo_layout_path: the outlines of the layout's glyphs join the current path, the layout's top left at the
current point.

```foundation
fn LayoutPath(canvas Canvas, &layout Layout) void
```

### `LevelBarType`

The type code of GtkLevelBar, for consumers that test a widget's type.

```foundation
fn LevelBarType() usize
```

### `LinePixelExtents`

```foundation
fn LinePixelExtents(&layout Layout, index i32) Option<RectangleInt>
```

### `LinkButtonOf`

The link button behind a widget handle, when it is one.

```foundation
fn LinkButtonOf(widget Widget) Option<LinkButton>
```

### `LinkButtonType`

```foundation
fn LinkButtonType() usize
```

### `ListBoxOf`

A list box handle for widget when it is one.

```foundation
fn ListBoxOf(widget Widget) Option<ListBox>
```

### `ListBoxRowOf`

A list box row handle for widget when it is one.

```foundation
fn ListBoxRowOf(widget Widget) Option<ListBoxRow>
```

### `ListBoxRowType`

```foundation
fn ListBoxRowType() usize
```

### `ListBoxType`

```foundation
fn ListBoxType() usize
```

### `ListItemFactoryType`

```foundation
fn ListItemFactoryType() usize
```

### `ListItemType`

```foundation
fn ListItemType() usize
```

### `ListScrollFocus`

GTK_LIST_SCROLL_FOCUS.

```foundation
fn ListScrollFocus() u32
```

### `ListScrollNone`

GTK_LIST_SCROLL_NONE.

```foundation
fn ListScrollNone() u32
```

### `ListScrollSelect`

GTK_LIST_SCROLL_SELECT.

```foundation
fn ListScrollSelect() u32
```

### `ListViewOf`

A list view handle for widget when it is one.

```foundation
fn ListViewOf(widget Widget) Option<ListView>
```

### `ListViewType`

```foundation
fn ListViewType() usize
```

### `LoadImageAnimation`

gdk_pixbuf_animation_new_from_file, showing its first frame; none for a still image.

```foundation
fn LoadImageAnimation(path String) Option<ImageAnimation>
```

### `LogLine`

```foundation
fn LogLine(message String) void
```

### `MainContextIsOwner`

g_main_context_is_owner on the default context: whether the calling thread runs the UI loop.

```foundation
fn MainContextIsOwner() bool
```

### `MajorVersion`

Major version of the Sit C API targeted by the Foundation toolkit.

```foundation
fn MajorVersion() u32
```

### `MaskGroupNode`

An offscreen group whose alpha masks color, premultiplied: the last step of a cairo shadow.

```foundation
fn MaskGroupNode(x f32, y f32, width f32, height f32, pixelWidth f32, pixelHeight f32, color Rgba, group u64) GpuNode
```

### `MaxNodes`

```foundation
fn MaxNodes() i32
```

### `MaxStops`

```foundation
fn MaxStops() i32
```

### `Measure`

```foundation
fn Measure(widget Widget, orientation Orientation, forSize i32) CustomMeasure
```

### `MediaFileOf`

The media file behind a stream, when the stream is one.

```foundation
fn MediaFileOf(stream IsMediaStream) Option<MediaFile>
```

### `MediaFileType`

The type id of GtkMediaFile.

```foundation
fn MediaFileType() usize
```

### `MediaIoErrorDomain`

G_IO_ERROR.

```foundation
fn MediaIoErrorDomain() String
```

### `MediaIoErrorFailed`

G_IO_ERROR_FAILED.

```foundation
fn MediaIoErrorFailed() i32
```

### `MediaIoErrorNotFound`

G_IO_ERROR_NOT_FOUND.

```foundation
fn MediaIoErrorNotFound() i32
```

### `MediaIoErrorNotSupported`

G_IO_ERROR_NOT_SUPPORTED.

```foundation
fn MediaIoErrorNotSupported() i32
```

### `MediaStreamType`

The type id of GtkMediaStream.

```foundation
fn MediaStreamType() usize
```

### `MenuAttributeAction`

G_MENU_ATTRIBUTE_ACTION.

```foundation
fn MenuAttributeAction() String
```

### `MenuAttributeActionNamespace`

G_MENU_ATTRIBUTE_ACTION_NAMESPACE.

```foundation
fn MenuAttributeActionNamespace() String
```

### `MenuAttributeIcon`

G_MENU_ATTRIBUTE_ICON.

```foundation
fn MenuAttributeIcon() String
```

### `MenuAttributeLabel`

G_MENU_ATTRIBUTE_LABEL.

```foundation
fn MenuAttributeLabel() String
```

### `MenuAttributeTarget`

G_MENU_ATTRIBUTE_TARGET.

```foundation
fn MenuAttributeTarget() String
```

### `MenuButtonOf`

GTK_MENU_BUTTON: the menu button behind a widget handle, when it is one.

```foundation
fn MenuButtonOf(widget Widget) Option<MenuButton>
```

### `MenuButtonType`

```foundation
fn MenuButtonType() usize
```

### `MenuLinkSection`

G_MENU_LINK_SECTION.

```foundation
fn MenuLinkSection() String
```

### `MenuLinkSubmenu`

G_MENU_LINK_SUBMENU.

```foundation
fn MenuLinkSubmenu() String
```

### `Message`

g_message in a caller's log domain.

```foundation
fn Message(domain String, message String) void
```

### `MinorVersion`

Minor version of the Sit C API targeted by the Foundation toolkit.

```foundation
fn MinorVersion() u32
```

### `MnemonicActionGet`

gtk_mnemonic_action_get.

```foundation
fn MnemonicActionGet() ShortcutAction
```

### `ModifierTypeAltMask`

```foundation
fn ModifierTypeAltMask() u32
```

### `ModifierTypeButton1Mask`

```foundation
fn ModifierTypeButton1Mask() u32
```

### `ModifierTypeButton2Mask`

```foundation
fn ModifierTypeButton2Mask() u32
```

### `ModifierTypeButton3Mask`

```foundation
fn ModifierTypeButton3Mask() u32
```

### `ModifierTypeButton4Mask`

```foundation
fn ModifierTypeButton4Mask() u32
```

### `ModifierTypeButton5Mask`

```foundation
fn ModifierTypeButton5Mask() u32
```

### `ModifierTypeControlMask`

```foundation
fn ModifierTypeControlMask() u32
```

### `ModifierTypeHyperMask`

```foundation
fn ModifierTypeHyperMask() u32
```

### `ModifierTypeLockMask`

```foundation
fn ModifierTypeLockMask() u32
```

### `ModifierTypeMetaMask`

```foundation
fn ModifierTypeMetaMask() u32
```

### `ModifierTypeShiftMask`

```foundation
fn ModifierTypeShiftMask() u32
```

### `ModifierTypeSuperMask`

```foundation
fn ModifierTypeSuperMask() u32
```

### `MultiSelectionType`

```foundation
fn MultiSelectionType() usize
```

### `NeverTriggerGet`

gtk_never_trigger_get.

```foundation
fn NeverTriggerGet() ShortcutTrigger
```

### `NewActionGroup`

g_simple_action_group_new.

```foundation
fn NewActionGroup() ActionGroup
```

### `NewAdjustment`

gtk_adjustment_new: the bounds and increments first, then the value, as the construct properties apply.

```foundation
fn NewAdjustment(valueValue f64, lower f64, upper f64, stepIncrement f64, pageIncrement f64, pageSize f64) Adjustment
```

### `NewAlternativeTrigger`

gtk_alternative_trigger_new.

```foundation
fn NewAlternativeTrigger(first IsShortcutTrigger, second IsShortcutTrigger) ShortcutTrigger
```

### `NewAnonymousTextTag`

A tag with no name, so any number of them can share a table.

```foundation
fn NewAnonymousTextTag() TextTag
```

### `NewApplication`

```foundation
fn NewApplication(identifier String, flags u32) Application
```

### `NewApplicationWindow`

gtk_application_window_new: gtk_application_window_init's "win" group, then the application.

```foundation
fn NewApplicationWindow(application IsApplication) ApplicationWindow
```

### `NewAttrList`

```foundation
fn NewAttrList() AttrList
```

### `NewBitsetEmpty`

gtk_bitset_new_empty.

```foundation
fn NewBitsetEmpty() Bitset
```

### `NewBitsetRange`

gtk_bitset_new_range.

```foundation
fn NewBitsetRange(start u32, nItems u32) Bitset
```

### `NewBoundedRecordingSurface`

cairo_recording_surface_create with extents.

```foundation
fn NewBoundedRecordingSurface(x f64, y f64, width f64, height f64) own ImageSurface
```

### `NewBox`

```foundation
fn NewBox(orientation Orientation, spacing i32) Box
```

### `NewBoxLayout`

```foundation
fn NewBoxLayout(orientation Orientation) BoxLayout
```

### `NewButton`

```foundation
fn NewButton() Button
```

### `NewButtonFromIconName`

```foundation
fn NewButtonFromIconName(iconName String) Button
```

### `NewButtonWithLabel`

```foundation
fn NewButtonWithLabel(label String) Button
```

### `NewButtonWithMnemonic`

```foundation
fn NewButtonWithMnemonic(label String) Button
```

### `NewCalendar`

gtk_calendar_new.

```foundation
fn NewCalendar() Calendar
```

### `NewCallbackAction`

gtk_callback_action_new: run reports whether the shortcut was handled.

```foundation
fn NewCallbackAction($run fn() bool) ShortcutAction
```

### `NewCanvas`

cairo_create on surface.

```foundation
fn NewCanvas(surface ImageSurface) own Canvas
```

### `NewCanvasPath`

```foundation
fn NewCanvasPath() CanvasPath
```

### `NewCenterBox`

gtk_center_box_new: horizontal, baseline centered, shrinking the center last.

```foundation
fn NewCenterBox() CenterBox
```

### `NewCheckButton`

gtk_check_button_init: the check indicator, a primary-button click gesture in the capture phase.

```foundation
fn NewCheckButton() CheckButton
```

### `NewCheckButtonWithLabel`

```foundation
fn NewCheckButtonWithLabel(label String) CheckButton
```

### `NewCheckButtonWithMnemonic`

```foundation
fn NewCheckButtonWithMnemonic(label String) CheckButton
```

### `NewClosureExpression`

```foundation
fn NewClosureExpression(valueType String, inputs [ExpressionDependency], $evaluate fn(Option<WidgetRef>) Option<ContentValue>) own Expression
```

### `NewColorChooserDialog`

gtk_color_chooser_dialog_new.

```foundation
fn NewColorChooserDialog(title Option<String>, parent Option<Window>) ColorChooserDialog
```

### `NewColorChooserWidget`

gtk_color_chooser_widget_new.

```foundation
fn NewColorChooserWidget() ColorChooserWidget
```

### `NewColorDialog`

gtk_color_dialog_new: modal, with alpha.

```foundation
fn NewColorDialog() ColorDialog
```

### `NewColorDialogButton`

gtk_color_dialog_button_init with gtk_color_dialog_button_new.

```foundation
fn NewColorDialogButton(dialog Option<ColorDialog>) ColorDialogButton
```

### `NewColumnView`

gtk_column_view_init and gtk_column_view_new: the header, the inner list view, the sorter.

```foundation
fn NewColumnView(model Option<SelectionModel>) ColumnView
```

### `NewColumnViewColumn`

gtk_column_view_column_new: the column and its title button.

```foundation
fn NewColumnViewColumn(title Option<String>, factory Option<ListItemFactory>) ColumnViewColumn
```

### `NewConstantExpression`

```foundation
fn NewConstantExpression(value ContentValue) own Expression
```

### `NewContentProviderForBytes`

gdk_content_provider_new_for_bytes.

```foundation
fn NewContentProviderForBytes(mime String, $data own bytes.Bytes) ContentProvider
```

### `NewContentProviderForValue`

gdk_content_provider_new_for_value.

```foundation
fn NewContentProviderForValue(value ContentValue) ContentProvider
```

### `NewContentProviderUnion`

gdk_content_provider_new_union: the providers become parts of the union, in order.

```foundation
fn NewContentProviderUnion(providers [ContentProvider]) ContentProvider
```

### `NewCssProvider`

```foundation
fn NewCssProvider() CssProvider
```

### `NewCursorFromName`

```foundation
fn NewCursorFromName(name String) Cursor
```

### `NewCursorFromTexture`

gdk_cursor_new_from_texture: a cursor with the pixels of texture; fallback takes its place where pixels cannot be shown.

```foundation
fn NewCursorFromTexture(texture Texture, hotspotX i32, hotspotY i32, fallback Option<Cursor>) Cursor
```

### `NewCustomFilter`

gtk_custom_filter_new.

```foundation
fn NewCustomFilter($matchFunc fn(ModelItem) bool) CustomFilter
```

### `NewCustomSorter`

gtk_custom_sorter_new.

```foundation
fn NewCustomSorter($sortFunc fn(ModelItem, ModelItem) Ordering) CustomSorter
```

### `NewCustomWidget`

A new custom widget whose CSS node is named cssName.

```foundation
fn NewCustomWidget(cssName String) CustomWidget
```

### `NewDragIconGetForDrag`

gtk_drag_icon_get_for_drag.

```foundation
fn NewDragIconGetForDrag(drag Drag) DragIcon
```

### `NewDragSource`

gtk_drag_source_new.

```foundation
fn NewDragSource() DragSource
```

### `NewDrawingArea`

gtk_drawing_area_new.

```foundation
fn NewDrawingArea() DrawingArea
```

### `NewDropControllerMotion`

gtk_drop_controller_motion_new.

```foundation
fn NewDropControllerMotion() DropControllerMotion
```

### `NewDropDown`

gtk_drop_down_new.

```foundation
fn NewDropDown(model IsListModel, $expression Option<fn(ModelItem) String>) DropDown
```

### `NewDropDownEmpty`

gtk_drop_down_new with no model.

```foundation
fn NewDropDownEmpty() DropDown
```

### `NewDropDownFromStrings`

gtk_drop_down_new_from_strings.

```foundation
fn NewDropDownFromStrings(strings [String]) DropDown
```

### `NewDropTarget`

gtk_drop_target_new: the target takes values of typeName, or anything with an empty name.

```foundation
fn NewDropTarget(typeName String, actions u32) DropTarget
```

### `NewDropTargetAsync`

gtk_drop_target_async_new.

```foundation
fn NewDropTargetAsync(formats Option<ContentFormats>, actions u32) DropTargetAsync
```

### `NewEditableLabel`

gtk_editable_label_new.

```foundation
fn NewEditableLabel(value String) EditableLabel
```

### `NewEmojiChooser`

gtk_emoji_chooser_new.

```foundation
fn NewEmojiChooser() EmojiChooser
```

### `NewEmptyFileLauncher`

A GtkFileLauncher with no file.

```foundation
fn NewEmptyFileLauncher() FileLauncher
```

### `NewEmptyPaintable`

gdk_paintable_new_empty.

```foundation
fn NewEmptyPaintable(intrinsicWidth i32, intrinsicHeight i32) Paintable
```

### `NewEmptyUriLauncher`

A GtkUriLauncher whose uri property is unset.

```foundation
fn NewEmptyUriLauncher() UriLauncher
```

### `NewEmptyWidgetPaintable`

gtk_widget_paintable_new (NULL).

```foundation
fn NewEmptyWidgetPaintable() WidgetPaintable
```

### `NewEntry`

gtk_entry_new.

```foundation
fn NewEntry() Entry
```

### `NewEntryBuffer`

gtk_entry_buffer_new.

```foundation
fn NewEntryBuffer(initialChars String, count i32) EntryBuffer
```

### `NewEntryWithBuffer`

gtk_entry_new_with_buffer.

```foundation
fn NewEntryWithBuffer(buffer EntryBuffer) Entry
```

### `NewEventControllerFocus`

```foundation
fn NewEventControllerFocus() EventControllerFocus
```

### `NewEventControllerKey`

```foundation
fn NewEventControllerKey() EventControllerKey
```

### `NewEventControllerLegacy`

gtk_event_controller_legacy_new.

```foundation
fn NewEventControllerLegacy() EventControllerLegacy
```

### `NewEventControllerMotion`

```foundation
fn NewEventControllerMotion() EventControllerMotion
```

### `NewEventControllerScroll`

```foundation
fn NewEventControllerScroll(flags u32) EventControllerScroll
```

### `NewExpander`

gtk_expander_new.

```foundation
fn NewExpander(label String) Expander
```

### `NewExpanderWithMnemonic`

gtk_expander_new_with_mnemonic.

```foundation
fn NewExpanderWithMnemonic(label String) Expander
```

### `NewFileDialog`

gtk_file_dialog_new.

```foundation
fn NewFileDialog() FileDialog
```

### `NewFileFilter`

gtk_file_filter_new.

```foundation
fn NewFileFilter() FileFilter
```

### `NewFileLauncher`

gtk_file_launcher_new.

```foundation
fn NewFileLauncher(file Option<String>) FileLauncher
```

### `NewFileLauncherFor`

A GtkFileLauncher for a local path or URI.

```foundation
fn NewFileLauncherFor(file String) FileLauncher
```

### `NewFilterListModel`

gtk_filter_list_model_new.

```foundation
fn NewFilterListModel(model IsListModel, filter IsFilter) FilterListModel
```

### `NewFilterListModelUnfiltered`

gtk_filter_list_model_new with no filter: every item shows.

```foundation
fn NewFilterListModelUnfiltered(model IsListModel) FilterListModel
```

### `NewFixed`

gtk_fixed_new: gtk_fixed_init sets overflow hidden.

```foundation
fn NewFixed() Fixed
```

### `NewFlowBox`

gtk_flow_box_init.

```foundation
fn NewFlowBox() FlowBox
```

### `NewFlowBoxChild`

gtk_flow_box_child_init.

```foundation
fn NewFlowBoxChild() FlowBoxChild
```

### `NewFontDescription`

pango_font_description_new: every field unset.

```foundation
fn NewFontDescription() FontDescription
```

### `NewFontDialog`

gtk_font_dialog_new.

```foundation
fn NewFontDialog() FontDialog
```

### `NewFontDialogButton`

gtk_font_dialog_button_init: the font and size labels in a button, at level Font with "Sans 12".

```foundation
fn NewFontDialogButton() FontDialogButton
```

### `NewFrame`

gtk_frame_new: gtk_frame_init, then the label.

```foundation
fn NewFrame(label String) Frame
```

### `NewGestureClick`

```foundation
fn NewGestureClick() GestureClick
```

### `NewGestureDrag`

```foundation
fn NewGestureDrag() GestureDrag
```

### `NewGestureLongPress`

```foundation
fn NewGestureLongPress() GestureLongPress
```

### `NewGesturePan`

```foundation
fn NewGesturePan(orientation Orientation) GesturePan
```

### `NewGestureRotate`

gtk_gesture_rotate_new.

```foundation
fn NewGestureRotate() GestureRotate
```

### `NewGestureStylus`

gtk_gesture_stylus_new.

```foundation
fn NewGestureStylus() GestureStylus
```

### `NewGestureSwipe`

```foundation
fn NewGestureSwipe() GestureSwipe
```

### `NewGestureZoom`

gtk_gesture_zoom_new.

```foundation
fn NewGestureZoom() GestureZoom
```

### `NewGlyphAtlas`

```foundation
fn NewGlyphAtlas(size i32) own GlyphAtlas
```

### `NewGraphicsOffload`

gtk_graphics_offload_new.

```foundation
fn NewGraphicsOffload(child Option<WidgetRef>) GraphicsOffload
```

### `NewGrid`

```foundation
fn NewGrid() Grid
```

### `NewGridView`

gtk_grid_view_new.

```foundation
fn NewGridView(model Option<SelectionModel>, factory Option<ListItemFactory>) GridView
```

### `NewHeaderBar`

gtk_header_bar_new: a window handle around a center box holding the start box, the title and
the end box, with window controls at both ends.

```foundation
fn NewHeaderBar() HeaderBar
```

### `NewIconPaintableForFile`

gtk_icon_paintable_new_for_file.

```foundation
fn NewIconPaintableForFile(file String, size i32, scale i32) IconPaintable
```

### `NewIconTheme`

gtk_icon_theme_new: a theme of its own with the default search and resource paths, no display
and no theme name until one is set.

```foundation
fn NewIconTheme() IconTheme
```

### `NewImage`

```foundation
fn NewImage() Image
```

### `NewImageFromGicon`

gtk_image_new_from_gicon.

```foundation
fn NewImageFromGicon($icon gio.Icon) Image
```

### `NewImageFromIconName`

```foundation
fn NewImageFromIconName(iconName String) Image
```

### `NewImageFromPaintable`

gtk_image_new_from_paintable.

```foundation
fn NewImageFromPaintable(paintable IsPaintable) Image
```

### `NewImageSurface`

cairo_image_surface_create in ARGB32, cleared to transparent.

```foundation
fn NewImageSurface(width i32, height i32) own ImageSurface
```

### `NewImageSurfaceFromPng`

cairo_image_surface_create_from_png: decodes the PNG and keeps premultiplied pixels.

```foundation
fn NewImageSurfaceFromPng(path String) own ImageSurface
```

### `NewImageSurfaceOf`

cairo_image_surface_create: Rgb24 starts opaque black, the others transparent.

```foundation
fn NewImageSurfaceOf(format SurfaceFormat, width i32, height i32) own ImageSurface
```

### `NewInputMethodContext`

The input method context of client, released with the widget.

```foundation
fn NewInputMethodContext(client Widget) InputMethodContext
```

### `NewKeyvalTrigger`

gtk_keyval_trigger_new.

```foundation
fn NewKeyvalTrigger(keyval u32, modifiers u32) ShortcutTrigger
```

### `NewLabel`

```foundation
fn NewLabel(value String) Label
```

### `NewLevelBar`

gtk_level_bar_new.

```foundation
fn NewLevelBar() LevelBar
```

### `NewLevelBarForInterval`

gtk_level_bar_new_for_interval.

```foundation
fn NewLevelBarForInterval(minValue f64, maxValue f64) LevelBar
```

### `NewLinearGradient`

cairo_pattern_create_linear.

```foundation
fn NewLinearGradient(x0 f64, y0 f64, x1 f64, y1 f64) own Pattern
```

### `NewLinkButton`

gtk_link_button_new: the uri is also the label.

```foundation
fn NewLinkButton(uri String) LinkButton
```

### `NewLinkButtonWithLabel`

gtk_link_button_new_with_label.

```foundation
fn NewLinkButtonWithLabel(uri String, label Option<String>) LinkButton
```

### `NewListBox`

gtk_list_box_init.

```foundation
fn NewListBox() ListBox
```

### `NewListBoxRow`

gtk_list_box_row_init.

```foundation
fn NewListBoxRow() ListBoxRow
```

### `NewListStore`

g_list_store_new: the item type is the ModelItem enum.

```foundation
fn NewListStore() ListStore
```

### `NewListView`

gtk_list_view_new.

```foundation
fn NewListView(model Option<SelectionModel>, factory Option<ListItemFactory>) ListView
```

### `NewLivePaintable`

Creates a paintable without a frame.

```foundation
fn NewLivePaintable() LivePaintable
```

### `NewMatrix`

cairo_matrix_init.

```foundation
fn NewMatrix(xx f64, yx f64, xy f64, yy f64, x0 f64, y0 f64) Matrix
```

### `NewMediaControls`

gtk_media_controls_new.

```foundation
fn NewMediaControls(stream Option<MediaStream>) MediaControls
```

### `NewMediaFile`

gtk_media_file_new.

```foundation
fn NewMediaFile() MediaFile
```

### `NewMediaFileForFile`

gtk_media_file_new_for_file.

```foundation
fn NewMediaFileForFile(file String) MediaFile
```

### `NewMediaFileForFilename`

gtk_media_file_new_for_filename.

```foundation
fn NewMediaFileForFilename(filename String) MediaFile
```

### `NewMediaFileForResource`

gtk_media_file_new_for_resource.

```foundation
fn NewMediaFileForResource(resourcePath String) MediaFile
```

### `NewMediaStream`

A stream subclass made by the application: its implementation supplies the vfuncs.

```foundation
fn NewMediaStream(typeName String, $implementation own MediaStreamImplementation) MediaStream
```

### `NewMemoryTexture`

gdk_memory_texture_new: rows stride bytes apart, converted to premultiplied RGBA as
gdk_memory_convert does.

```foundation
fn NewMemoryTexture(width i32, height i32, format MemoryFormat, data bytes.Bytes, stride u64) Texture
```

### `NewMenu`

g_menu_new.

```foundation
fn NewMenu() Menu
```

### `NewMenuButton`

gtk_menu_button_init.

```foundation
fn NewMenuButton() MenuButton
```

### `NewMenuItem`

g_menu_item_new.

```foundation
fn NewMenuItem(label Option<String>, detailedAction Option<String>) MenuItem
```

### `NewMenuItemFromModel`

g_menu_item_new_from_model.

```foundation
fn NewMenuItemFromModel(model IsMenuModel, itemIndex i32) MenuItem
```

### `NewMenuItemSection`

g_menu_item_new_section.

```foundation
fn NewMenuItemSection(label Option<String>, section IsMenuModel) MenuItem
```

### `NewMenuItemSubmenu`

g_menu_item_new_submenu.

```foundation
fn NewMenuItemSubmenu(label Option<String>, submenu IsMenuModel) MenuItem
```

### `NewMeshPattern`

Makes a mesh without patches.

```foundation
fn NewMeshPattern() MeshPattern
```

