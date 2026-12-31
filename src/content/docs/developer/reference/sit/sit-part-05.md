---
title: sit part 5 of 18
description: Public Foundation API of sit, part 5 of 18, generated from the .fn sources.
sidebar:
  order: 1.263157894736842
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/sit).

Part 5 of 18 of the sit reference (250 declarations).

- [Package overview](/developer/reference/sit/sit/)
- [Previous part](/developer/reference/sit/sit-part-04/)
- [Next part](/developer/reference/sit/sit-part-06/)

## Contracts

### `Widget`

```foundation
contract Widget
```

#### Methods

##### `ActionSetEnabled`

gtk_widget_action_set_enabled.

```foundation
fn ActionSetEnabled(self, actionName String, enabled bool) void
```

##### `Activate`

gtk_widget_activate.

```foundation
fn Activate(self) bool
```

##### `ActivateActionVariant`

gtk_widget_activate_action_variant.

```foundation
fn ActivateActionVariant(self, name String, parameter Option<gvariant.Variant>) bool
```

##### `ActivateDefault`

gtk_widget_activate_default.

```foundation
fn ActivateDefault(self) void
```

##### `AddController`

```foundation
fn AddController(self, controller EventController) void
```

##### `AddCssClass`

```foundation
fn AddCssClass(self, cssClass String) void
```

##### `AddMnemonicLabel`

gtk_widget_add_mnemonic_label.

```foundation
fn AddMnemonicLabel(self, label Widget) void
```

##### `AddStyleProvider`

gtk_style_context_add_provider: provider styles this widget and its own CSS subnodes, over the display's
providers.

```foundation
fn AddStyleProvider(self, provider CssProvider, priority u32) void
```

##### `AddTickCallback`

```foundation
fn AddTickCallback(self, $callback fn(FrameClock) bool) u32
```

##### `Allocate`

gtk_widget_allocate: transform places the widget in its parent's content box.

```foundation
fn Allocate(self, width i32, height i32, baseline i32, transform Transform) void
```

##### `Announce`

gtk_accessible_announce.

```foundation
fn Announce(self, message String, priority AccessibleAnnouncementPriority) void
```

##### `AsBox`

```foundation
fn AsBox(self) Option<Box>
```

##### `AsButton`

```foundation
fn AsButton(self) Option<Button>
```

##### `AsCustomWidget`

```foundation
fn AsCustomWidget(self) Option<CustomWidget>
```

##### `AsEditable`

```foundation
fn AsEditable(self) Option<EditableRef>
```

##### `AsEntry`

```foundation
fn AsEntry(self) Option<Entry>
```

##### `AsFixed`

```foundation
fn AsFixed(self) Option<Fixed>
```

##### `AsImage`

```foundation
fn AsImage(self) Option<Image>
```

##### `AsLabel`

```foundation
fn AsLabel(self) Option<Label>
```

##### `AsListBox`

```foundation
fn AsListBox(self) Option<ListBox>
```

##### `AsMenuButton`

```foundation
fn AsMenuButton(self) Option<MenuButton>
```

##### `AsOverlay`

```foundation
fn AsOverlay(self) Option<Overlay>
```

##### `AsPopover`

```foundation
fn AsPopover(self) Option<Popover>
```

##### `AsScrollable`

```foundation
fn AsScrollable(self) Option<Scrollable>
```

##### `AsScrolledWindow`

```foundation
fn AsScrolledWindow(self) Option<ScrolledWindow>
```

##### `AsSearchEntry`

```foundation
fn AsSearchEntry(self) Option<SearchEntry>
```

##### `AsText`

```foundation
fn AsText(self) Option<Text>
```

##### `AsTextView`

```foundation
fn AsTextView(self) Option<TextView>
```

##### `AsWidget`

GTK_WIDGET: the widget as a plain handle.

```foundation
fn AsWidget(self) WidgetRef
```

##### `AsWindow`

```foundation
fn AsWindow(self) Option<Window>
```

##### `ChildFocus`

Moves focus into or within the widget in direction; false when it stays out.

```foundation
fn ChildFocus(self, direction DirectionType) bool
```

##### `ComputeBounds`

gtk_widget_compute_bounds.

```foundation
fn ComputeBounds(self, target Widget) Option<WidgetBounds>
```

##### `ComputeExpand`

```foundation
fn ComputeExpand(self, orientation Orientation) bool
```

##### `ComputePoint`

gtk_widget_compute_point.

```foundation
fn ComputePoint(self, target Widget, x f64, y f64) Option<[2]f64>
```

##### `Contains`

gtk_widget_contains: whether the point, in widget coordinates, is inside the widget's shape.

```foundation
fn Contains(self, x f64, y f64) bool
```

##### `CreateBorderRegion`

gtk_widget_create_border_region.

```foundation
fn CreateBorderRegion(self, transform Transform) Option<own Region>
```

##### `CreatePangoLayout`

gtk_widget_create_pango_layout.

```foundation
fn CreatePangoLayout(self, value String) Layout
```

##### `DragCheckThreshold`

gtk_drag_check_threshold.

```foundation
fn DragCheckThreshold(self, startX i32, startY i32, currentX i32, currentY i32) bool
```

##### `ErrorBell`

gtk_widget_error_bell.

```foundation
fn ErrorBell(self) void
```

##### `FrameClock`

```foundation
fn FrameClock(self) Option<FrameClock>
```

##### `GetAccessibleId`

gtk_accessible_get_accessible_id: the buildable id.

```foundation
fn GetAccessibleId(self) String
```

##### `GetAccessibleParent`

gtk_accessible_get_accessible_parent.

```foundation
fn GetAccessibleParent(self) Option<WidgetRef>
```

##### `GetAccessibleRole`

gtk_accessible_get_accessible_role.

```foundation
fn GetAccessibleRole(self) AccessibleRole
```

##### `GetAllocatedWidth`

```foundation
fn GetAllocatedWidth(self) i32
```

##### `GetAncestor`

gtk_widget_get_ancestor.

```foundation
fn GetAncestor(self, tipo usize) Option<WidgetRef>
```

##### `GetBaseline`

```foundation
fn GetBaseline(self) i32
```

##### `GetBorderBox`

gtk_widget_get_border_box: the CSS border box and corner radii in widget coordinates.

```foundation
fn GetBorderBox(self) WidgetBorderBox
```

##### `GetBounds`

gtk_accessible_get_bounds.

```foundation
fn GetBounds(self) Option<AccessibleBounds>
```

##### `GetBuildableId`

gtk_buildable_get_buildable_id.

```foundation
fn GetBuildableId(self) String
```

##### `GetCanFocus`

```foundation
fn GetCanFocus(self) bool
```

##### `GetCanTarget`

```foundation
fn GetCanTarget(self) bool
```

##### `GetChildVisible`

gtk_widget_get_child_visible.

```foundation
fn GetChildVisible(self) bool
```

##### `GetClipboard`

gtk_widget_get_clipboard.

```foundation
fn GetClipboard(self) Clipboard
```

##### `GetColor`

gtk_widget_get_color.

```foundation
fn GetColor(self) Rgba
```

##### `GetCssClasses`

gtk_widget_get_css_classes.

```foundation
fn GetCssClasses(self) own collections.List<String>
```

##### `GetCssName`

```foundation
fn GetCssName(self) String
```

##### `GetCursor`

gtk_widget_get_cursor.

```foundation
fn GetCursor(self) Option<Cursor>
```

##### `GetDirection`

```foundation
fn GetDirection(self) TextDirection
```

##### `GetDisplay`

gtk_widget_get_display.

```foundation
fn GetDisplay(self) Display
```

##### `GetFirstAccessibleChild`

gtk_accessible_get_first_accessible_child.

```foundation
fn GetFirstAccessibleChild(self) Option<WidgetRef>
```

##### `GetFirstChild`

```foundation
fn GetFirstChild(self) Option<WidgetRef>
```

##### `GetFocusChild`

```foundation
fn GetFocusChild(self) Option<WidgetRef>
```

##### `GetFocusOnClick`

```foundation
fn GetFocusOnClick(self) bool
```

##### `GetFocusable`

```foundation
fn GetFocusable(self) bool
```

##### `GetFontDescription`

pango_context_get_font_description (gtk_widget_get_pango_context): the font of the widget's style.

```foundation
fn GetFontDescription(self) FontDescription
```

##### `GetFrameClock`

gtk_widget_get_frame_clock.

```foundation
fn GetFrameClock(self) Option<FrameClock>
```

##### `GetGlassAccelerated`

```foundation
fn GetGlassAccelerated(self) bool
```

##### `GetHalign`

```foundation
fn GetHalign(self) Align
```

##### `GetHasTooltip`

```foundation
fn GetHasTooltip(self) bool
```

##### `GetHeight`

```foundation
fn GetHeight(self) i32
```

##### `GetHexpand`

```foundation
fn GetHexpand(self) bool
```

##### `GetHexpandSet`

```foundation
fn GetHexpandSet(self) bool
```

##### `GetLastChild`

```foundation
fn GetLastChild(self) Option<WidgetRef>
```

##### `GetLayoutManager`

gtk_widget_get_layout_manager.

```foundation
fn GetLayoutManager(self) Option<LayoutManager>
```

##### `GetLimitEvents`

gtk_widget_get_limit_events.

```foundation
fn GetLimitEvents(self) bool
```

##### `GetMapped`

```foundation
fn GetMapped(self) bool
```

##### `GetMarginBottom`

```foundation
fn GetMarginBottom(self) i32
```

##### `GetMarginEnd`

```foundation
fn GetMarginEnd(self) i32
```

##### `GetMarginStart`

```foundation
fn GetMarginStart(self) i32
```

##### `GetMarginTop`

```foundation
fn GetMarginTop(self) i32
```

##### `GetName`

```foundation
fn GetName(self) String
```

##### `GetNative`

gtk_widget_get_native: the nearest window, popover, drag icon or tooltip window, the widget
itself included.

```foundation
fn GetNative(self) Option<Native>
```

##### `GetNextAccessibleSibling`

gtk_accessible_get_next_accessible_sibling.

```foundation
fn GetNextAccessibleSibling(self) Option<WidgetRef>
```

##### `GetNextSibling`

```foundation
fn GetNextSibling(self) Option<WidgetRef>
```

##### `GetNumericProperty`

g_object_get of a numeric property, as a double.

```foundation
fn GetNumericProperty(self, name String) f64
```

##### `GetOpacity`

```foundation
fn GetOpacity(self) f64
```

##### `GetOverflow`

```foundation
fn GetOverflow(self) Overflow
```

##### `GetParent`

```foundation
fn GetParent(self) Option<WidgetRef>
```

##### `GetPlatformState`

gtk_accessible_get_platform_state.

```foundation
fn GetPlatformState(self, platform AccessiblePlatformState) bool
```

##### `GetPreferredSize`

gtk_widget_get_preferred_size.

```foundation
fn GetPreferredSize(self) WidgetGetPreferredSizeResult
```

##### `GetPrevSibling`

```foundation
fn GetPrevSibling(self) Option<WidgetRef>
```

##### `GetPrimaryClipboard`

gtk_widget_get_primary_clipboard.

```foundation
fn GetPrimaryClipboard(self) Clipboard
```

##### `GetRealized`

```foundation
fn GetRealized(self) bool
```

##### `GetReceivesDefault`

gtk_widget_get_receives_default.

```foundation
fn GetReceivesDefault(self) bool
```

##### `GetRequestMode`

```foundation
fn GetRequestMode(self) SizeRequestMode
```

##### `GetRoot`

gtk_widget_get_root: the window or drag icon at the top of the widget's tree.

```foundation
fn GetRoot(self) Option<Root>
```

##### `GetScaleFactor`

gtk_widget_get_scale_factor.

```foundation
fn GetScaleFactor(self) i32
```

##### `GetSensitive`

```foundation
fn GetSensitive(self) bool
```

##### `GetSettings`

gtk_widget_get_settings.

```foundation
fn GetSettings(self) Settings
```

##### `GetSize`

```foundation
fn GetSize(self, orientation Orientation) i32
```

##### `GetSizeRequest`

gtk_widget_get_size_request: width and height, -1 where unset.

```foundation
fn GetSizeRequest(self) [2]i32
```

##### `GetStateFlags`

```foundation
fn GetStateFlags(self) u32
```

##### `GetTooltipMarkup`

```foundation
fn GetTooltipMarkup(self) String
```

##### `GetTooltipText`

```foundation
fn GetTooltipText(self) String
```

##### `GetTypeName`

G_OBJECT_TYPE_NAME.

```foundation
fn GetTypeName(self) String
```

##### `GetValign`

```foundation
fn GetValign(self) Align
```

##### `GetVexpand`

```foundation
fn GetVexpand(self) bool
```

##### `GetVexpandSet`

```foundation
fn GetVexpandSet(self) bool
```

##### `GetVisible`

```foundation
fn GetVisible(self) bool
```

##### `GetVisualTransform`

sit_widget_get_visual_transform.

```foundation
fn GetVisualTransform(self) Option<Transform>
```

##### `GetWidth`

```foundation
fn GetWidth(self) i32
```

##### `GlassAccelerated`

sit_widget_get_glass_accelerated.

```foundation
fn GlassAccelerated(self) bool
```

##### `GrabFocus`

Makes the widget the focus of its window; false when it cannot take focus.

```foundation
fn GrabFocus(self) bool
```

##### `HasCssClass`

```foundation
fn HasCssClass(self, cssClass String) bool
```

##### `HasDefault`

gtk_widget_has_default.

```foundation
fn HasDefault(self) bool
```

##### `HasFocus`

Whether the widget is the focus of an active window.

```foundation
fn HasFocus(self) bool
```

##### `HasVisibleFocus`

```foundation
fn HasVisibleFocus(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `InDestruction`

```foundation
fn InDestruction(self) bool
```

##### `InsertActionGroup`

gtk_widget_insert_action_group.

```foundation
fn InsertActionGroup(self, name String, group IsActionGroup) void
```

##### `InsertAfter`

```foundation
fn InsertAfter(self, parent Widget, previousSibling Widget) void
```

##### `InsertBefore`

gtk_widget_insert_before: before nextSibling, or last when nextSibling is no widget.

```foundation
fn InsertBefore(self, parent Widget, nextSibling Widget) void
```

##### `IsA`

gtk_widget_is_a.

```foundation
fn IsA(self, tipo usize) bool
```

##### `IsAlive`

Whether the handle still names a live widget: false once the widget was destroyed and its
slot reused.

```foundation
fn IsAlive(self) bool
```

##### `IsAncestor`

```foundation
fn IsAncestor(self, ancestor Widget) bool
```

##### `IsDrawable`

gtk_widget_is_drawable: visible and mapped.

```foundation
fn IsDrawable(self) bool
```

##### `IsFocus`

```foundation
fn IsFocus(self) bool
```

##### `IsSensitive`

```foundation
fn IsSensitive(self) bool
```

##### `IsVisible`

```foundation
fn IsVisible(self) bool
```

##### `KeynavFailed`

gtk_widget_keynav_failed.

```foundation
fn KeynavFailed(self, direction DirectionType) bool
```

##### `ListMnemonicLabels`

gtk_widget_list_mnemonic_labels.

```foundation
fn ListMnemonicLabels(self) own collections.List<WidgetRef>
```

##### `LookupColor`

gtk_style_context_lookup_color: resolves a named color of the widget's CSS context.

```foundation
fn LookupColor(self, name String) Option<Rgba>
```

##### `Map`

gtk_widget_map.

```foundation
fn Map(self) void
```

##### `Measure`

gtk_widget_measure.

```foundation
fn Measure(self, orientation Orientation, forSize i32) CustomMeasure
```

##### `MnemonicActivate`

gtk_widget_mnemonic_activate.

```foundation
fn MnemonicActivate(self, groupCycling bool) bool
```

##### `Notify`

g_object_notify: runs the OnNotify handlers of a property that is kept outside the toolkit.

```foundation
fn Notify(self, property String) void
```

##### `ObserveChildren`

gtk_widget_observe_children.

```foundation
fn ObserveChildren(self) ListModel
```

##### `ObserveControllers`

gtk_widget_observe_controllers.

```foundation
fn ObserveControllers(self) ListModel
```

##### `OnAllocated`

The size_allocate of a window: runs once the window and everything in it have their new places,
before the frame that shows them is sent.

```foundation
fn OnAllocated(self, $handler fn() void) Subscription
```

##### `OnDestroy`

::destroy.

```foundation
fn OnDestroy(self, $handler fn() void) Subscription
```

##### `OnMap`

```foundation
fn OnMap(self, $handler fn() void) Subscription
```

##### `OnMonitorChanged`

Called with the new monitor whenever the window holding the widget moves to another monitor.

```foundation
fn OnMonitorChanged(self, $handler fn(Monitor) void) Subscription
```

##### `OnNotify`

::notify: the handler runs after the named property changed; an empty name follows every
property.

```foundation
fn OnNotify(self, property String, $handler fn() void) Subscription
```

##### `OnQueryTooltip`

::query-tooltip: a handler that fills in the tooltip and returns true shows it.

```foundation
fn OnQueryTooltip(self, $handler fn(i32, i32, bool, Tooltip) bool) Subscription
```

##### `OnRealize`

::realize.

```foundation
fn OnRealize(self, $handler fn() void) Subscription
```

##### `OnUnmap`

```foundation
fn OnUnmap(self, $handler fn() void) Subscription
```

##### `OnUnrealize`

::unrealize.

```foundation
fn OnUnrealize(self, $handler fn() void) Subscription
```

##### `Pick`

gtk_widget_pick.

```foundation
fn Pick(self, x f64, y f64, flags u32) Option<WidgetRef>
```

##### `QueueAllocate`

gtk_widget_queue_allocate.

```foundation
fn QueueAllocate(self) void
```

##### `QueueDraw`

```foundation
fn QueueDraw(self) void
```

##### `QueueResize`

```foundation
fn QueueResize(self) void
```

##### `Realize`

gtk_widget_realize.

```foundation
fn Realize(self) void
```

##### `RemoveActionGroup`

gtk_widget_insert_action_group with a NULL group.

```foundation
fn RemoveActionGroup(self, name String) void
```

##### `RemoveController`

```foundation
fn RemoveController(self, controller EventController) void
```

##### `RemoveCssClass`

```foundation
fn RemoveCssClass(self, cssClass String) void
```

##### `RemoveMnemonicLabel`

gtk_widget_remove_mnemonic_label.

```foundation
fn RemoveMnemonicLabel(self, label Widget) void
```

##### `RemoveStyleProvider`

gtk_style_context_remove_provider.

```foundation
fn RemoveStyleProvider(self, provider CssProvider) void
```

##### `RemoveTickCallback`

```foundation
fn RemoveTickCallback(self, id u32) void
```

##### `RenderPaintableTexture`

```foundation
fn RenderPaintableTexture(self, paintable IsPaintable, width i32, height i32) Option<Texture>
```

##### `ResetProperty`

gtk_accessible_reset_property.

```foundation
fn ResetProperty(self, which AccessibleProperty) void
```

##### `ResetRelation`

gtk_accessible_reset_relation.

```foundation
fn ResetRelation(self, which AccessibleRelation) void
```

##### `ResetState`

gtk_accessible_reset_state.

```foundation
fn ResetState(self, which AccessibleState) void
```

##### `SetAccessibleParent`

gtk_accessible_set_accessible_parent.

```foundation
fn SetAccessibleParent(self, parent Widget, nextSibling Option<WidgetRef>) void
```

##### `SetAccessibleRole`

gtk_widget_set_accessible_role, the accessible-role property.

```foundation
fn SetAccessibleRole(self, role AccessibleRole) void
```

##### `SetBuildableId`

gtk_buildable_set_buildable_id: the id a widget built from a description carries.

```foundation
fn SetBuildableId(self, id String) void
```

##### `SetCanFocus`

```foundation
fn SetCanFocus(self, canFocus bool) void
```

##### `SetCanTarget`

```foundation
fn SetCanTarget(self, canTarget bool) void
```

##### `SetChildVisible`

gtk_widget_set_child_visible: the widget maps or unmaps with its parent's mapped state.

```foundation
fn SetChildVisible(self, childVisible bool) void
```

##### `SetCssClasses`

```foundation
fn SetCssClasses(self, classes [String]) void
```

##### `SetCursor`

gtk_widget_set_cursor.

```foundation
fn SetCursor(self, cursor Cursor) void
```

##### `SetCursorFromName`

gtk_widget_set_cursor_from_name.

```foundation
fn SetCursorFromName(self, name String) void
```

##### `SetDirection`

```foundation
fn SetDirection(self, dir TextDirection) void
```

##### `SetFocusChild`

```foundation
fn SetFocusChild(self, child Widget) void
```

##### `SetFocusDelegate`

Overrides grab_focus: the focus this widget is asked to take goes to target, a widget inside it; no widget ends it.

```foundation
fn SetFocusDelegate(self, target Widget) void
```

##### `SetFocusOnClick`

```foundation
fn SetFocusOnClick(self, focusOnClick bool) void
```

##### `SetFocusable`

```foundation
fn SetFocusable(self, focusable bool) void
```

##### `SetGlass`

sit_widget_set_glass: draws the border box as glass below its background; None removes it.

```foundation
fn SetGlass(self, glass Option<Glass>) bool
```

##### `SetHalign`

```foundation
fn SetHalign(self, align Align) void
```

##### `SetHasTooltip`

```foundation
fn SetHasTooltip(self, hasTooltip bool) void
```

##### `SetHexpand`

```foundation
fn SetHexpand(self, expand bool) void
```

##### `SetHexpandSet`

```foundation
fn SetHexpandSet(self, set bool) void
```

##### `SetKeynavFailedHandled`

Handles ::keynav-failed for direction: the focus stays and the error bell is not rung.

```foundation
fn SetKeynavFailedHandled(self, direction DirectionType) void
```

##### `SetLayoutManager`

gtk_widget_set_layout_manager.

```foundation
fn SetLayoutManager(self, manager IsLayoutManager) void
```

##### `SetLimitEvents`

gtk_widget_set_limit_events.

```foundation
fn SetLimitEvents(self, enabled bool) void
```

##### `SetMarginBottom`

```foundation
fn SetMarginBottom(self, margin i32) void
```

##### `SetMarginEnd`

```foundation
fn SetMarginEnd(self, margin i32) void
```

##### `SetMarginStart`

```foundation
fn SetMarginStart(self, margin i32) void
```

##### `SetMarginTop`

```foundation
fn SetMarginTop(self, margin i32) void
```

##### `SetName`

```foundation
fn SetName(self, name String) void
```

##### `SetNumericProperty`

g_object_set of a numeric property from a double, truncated for integer properties.

```foundation
fn SetNumericProperty(self, name String, value f64) void
```

##### `SetOpacity`

```foundation
fn SetOpacity(self, opacity f64) void
```

##### `SetOverflow`

```foundation
fn SetOverflow(self, overflow Overflow) void
```

##### `SetParent`

gtk_widget_set_parent: appends the widget as the last child of parent.

```foundation
fn SetParent(self, parent Widget) void
```

##### `SetReceivesDefault`

gtk_widget_set_receives_default.

```foundation
fn SetReceivesDefault(self, setting bool) void
```

##### `SetSensitive`

```foundation
fn SetSensitive(self, sensitive bool) void
```

##### `SetSizeRequest`

```foundation
fn SetSizeRequest(self, width i32, height i32) void
```

##### `SetStateFlags`

```foundation
fn SetStateFlags(self, flags u32, clear bool) void
```

##### `SetTooltipMarkup`

gtk_widget_set_tooltip_markup.

```foundation
fn SetTooltipMarkup(self, markup String) void
```

##### `SetTooltipText`

gtk_widget_set_tooltip_text.

```foundation
fn SetTooltipText(self, textValue String) void
```

##### `SetValign`

```foundation
fn SetValign(self, align Align) void
```

##### `SetVexpand`

```foundation
fn SetVexpand(self, expand bool) void
```

##### `SetVexpandSet`

```foundation
fn SetVexpandSet(self, set bool) void
```

##### `SetVisible`

```foundation
fn SetVisible(self, visible bool) void
```

##### `SetVisualClip`

sit_widget_set_visual_clip with gsk_rounded_rect_init_from_rect: clips drawing and picking to the rectangle in
content coordinates with every corner of radius, without a new layout.

```foundation
fn SetVisualClip(self, x f64, y f64, width f64, height f64, radius f64) bool
```

##### `SetVisualOpacity`

sit_widget_set_visual_opacity: sets the opacity and keeps the content for later fades.

```foundation
fn SetVisualOpacity(self, opacity f64) bool
```

##### `SetVisualTransform`

sit_widget_set_visual_transform: composes transform, in content coordinates, with the allocation and CSS
transform for rendering, picking and coordinate conversion, without a new layout; None restores the allocation
transform. Natives and non-finite transforms are refused.

```foundation
fn SetVisualTransform(self, transform Option<Transform>) bool
```

##### `ShouldLayout`

gtk_widget_should_layout: visible and not a native.

```foundation
fn ShouldLayout(self) bool
```

##### `SizeAllocate`

gtk_widget_size_allocate: the box x, y, width, height in the parent's content box.

```foundation
fn SizeAllocate(self, x i32, y i32, width i32, height i32, baseline i32) void
```

##### `SnapLayoutEnter`

singularity_snap_button_enter: opens the compositor's snap layouts over this widget's box.

```foundation
fn SnapLayoutEnter(self) void
```

##### `SnapLayoutLeave`

singularity_snap_button_leave: closes the snap layouts this widget opened.

```foundation
fn SnapLayoutLeave(self) void
```

##### `SnapLayoutsAvailable`

singularity_snap_button_available: whether the compositor offers snap layouts.

```foundation
fn SnapLayoutsAvailable(self) bool
```

##### `SnapshotTexture`

```foundation
fn SnapshotTexture(self, includeRoot bool) Option<Texture>
```

##### `TriggerTooltipQuery`

gtk_widget_trigger_tooltip_query.

```foundation
fn TriggerTooltipQuery(self) void
```

##### `Unmap`

gtk_widget_unmap.

```foundation
fn Unmap(self) void
```

##### `Unparent`

```foundation
fn Unparent(self) void
```

##### `Unrealize`

gtk_widget_unrealize.

```foundation
fn Unrealize(self) void
```

##### `UnsetAccessibleParent`

gtk_accessible_set_accessible_parent with a NULL parent.

```foundation
fn UnsetAccessibleParent(self) void
```

##### `UnsetCursor`

```foundation
fn UnsetCursor(self) void
```

##### `UnsetFocusChild`

```foundation
fn UnsetFocusChild(self) void
```

##### `UnsetLayoutManager`

```foundation
fn UnsetLayoutManager(self) void
```

##### `UnsetStateFlags`

```foundation
fn UnsetStateFlags(self, flags u32) void
```

##### `UnsetVisualClip`

sit_widget_set_visual_clip with NULL.

```foundation
fn UnsetVisualClip(self) bool
```

##### `UnsetVisualTransform`

sit_widget_set_visual_transform with no transform.

```foundation
fn UnsetVisualTransform(self) bool
```

##### `UpdateNextAccessibleSibling`

gtk_accessible_update_next_accessible_sibling.

```foundation
fn UpdateNextAccessibleSibling(self, nextSibling Option<WidgetRef>) void
```

##### `UpdatePlatformState`

gtk_accessible_update_platform_state.

```foundation
fn UpdatePlatformState(self, platform AccessiblePlatformState) void
```

##### `UpdateProperty`

gtk_accessible_update_property for one property.

```foundation
fn UpdateProperty(self, which AccessibleProperty, value AccessibleValue) void
```

##### `UpdateRelation`

gtk_accessible_update_relation for a single-valued relation.

```foundation
fn UpdateRelation(self, which AccessibleRelation, value AccessibleValue) void
```

##### `UpdateRelationTargets`

gtk_accessible_update_relation for a reference relation: the widgets it points at.

```foundation
fn UpdateRelationTargets(self, which AccessibleRelation, &targets arena<WidgetRef>) void
```

##### `UpdateState`

gtk_accessible_update_state for one state.

```foundation
fn UpdateState(self, which AccessibleState, value AccessibleValue) void
```

## Enums

### `AccessibleAnnouncementPriority`

```foundation
enum AccessibleAnnouncementPriority
```

#### Variants

##### `Low`

```foundation
Low
```

##### `Medium`

```foundation
Medium
```

##### `High`

```foundation
High
```

### `AccessibleAutocomplete`

```foundation
enum AccessibleAutocomplete
```

#### Variants

##### `None`

```foundation
None
```

##### `Inline`

```foundation
Inline
```

##### `List`

```foundation
List
```

##### `Both`

```foundation
Both
```

### `AccessibleInvalidState`

```foundation
enum AccessibleInvalidState
```

#### Variants

##### `False`

```foundation
False
```

##### `True`

```foundation
True
```

##### `Grammar`

```foundation
Grammar
```

##### `Spelling`

```foundation
Spelling
```

### `AccessibleNaming`

GtkAccessibleNaming.

```foundation
enum AccessibleNaming
```

#### Variants

##### `Allowed`

```foundation
Allowed
```

##### `Prohibited`

```foundation
Prohibited
```

##### `Required`

```foundation
Required
```

##### `Recommended`

```foundation
Recommended
```

##### `NotRecommended`

```foundation
NotRecommended
```

### `AccessiblePlatformState`

GtkAccessiblePlatformState.

```foundation
enum AccessiblePlatformState
```

#### Variants

##### `Focusable`

```foundation
Focusable
```

##### `Focused`

```foundation
Focused
```

##### `Active`

```foundation
Active
```

### `AccessibleProperty`

```foundation
enum AccessibleProperty
```

#### Variants

##### `Autocomplete`

```foundation
Autocomplete
```

##### `Description`

```foundation
Description
```

##### `HasPopup`

```foundation
HasPopup
```

##### `KeyShortcuts`

```foundation
KeyShortcuts
```

##### `Label`

```foundation
Label
```

##### `Level`

```foundation
Level
```

##### `Modal`

```foundation
Modal
```

##### `MultiLine`

```foundation
MultiLine
```

##### `MultiSelectable`

```foundation
MultiSelectable
```

##### `Orientation`

```foundation
Orientation
```

##### `Placeholder`

```foundation
Placeholder
```

##### `ReadOnly`

```foundation
ReadOnly
```

##### `Required`

```foundation
Required
```

##### `RoleDescription`

```foundation
RoleDescription
```

##### `Sort`

```foundation
Sort
```

##### `ValueMax`

```foundation
ValueMax
```

##### `ValueMin`

```foundation
ValueMin
```

##### `ValueNow`

```foundation
ValueNow
```

##### `ValueText`

```foundation
ValueText
```

##### `HelpText`

```foundation
HelpText
```

### `AccessibleRelation`

```foundation
enum AccessibleRelation
```

#### Variants

##### `ActiveDescendant`

```foundation
ActiveDescendant
```

##### `ColCount`

```foundation
ColCount
```

##### `ColIndex`

```foundation
ColIndex
```

##### `ColIndexText`

```foundation
ColIndexText
```

##### `ColSpan`

```foundation
ColSpan
```

##### `Controls`

```foundation
Controls
```

##### `DescribedBy`

```foundation
DescribedBy
```

##### `Details`

```foundation
Details
```

##### `ErrorMessage`

```foundation
ErrorMessage
```

##### `FlowTo`

```foundation
FlowTo
```

##### `LabelledBy`

```foundation
LabelledBy
```

##### `Owns`

```foundation
Owns
```

##### `PosInSet`

```foundation
PosInSet
```

##### `RowCount`

```foundation
RowCount
```

##### `RowIndex`

```foundation
RowIndex
```

##### `RowIndexText`

```foundation
RowIndexText
```

##### `RowSpan`

```foundation
RowSpan
```

##### `SetSize`

```foundation
SetSize
```

##### `LabelFor`

```foundation
LabelFor
```

##### `DescriptionFor`

```foundation
DescriptionFor
```

##### `ControlledBy`

```foundation
ControlledBy
```

##### `DetailsFor`

```foundation
DetailsFor
```

##### `ErrorMessageFor`

```foundation
ErrorMessageFor
```

##### `FlowFrom`

```foundation
FlowFrom
```

### `AccessibleRole`

```foundation
enum AccessibleRole
```

#### Variants

##### `Alert`

```foundation
Alert
```

##### `AlertDialog`

```foundation
AlertDialog
```

##### `Banner`

```foundation
Banner
```

##### `Button`

```foundation
Button
```

##### `Caption`

```foundation
Caption
```

##### `Cell`

```foundation
Cell
```

##### `Checkbox`

```foundation
Checkbox
```

##### `ColumnHeader`

```foundation
ColumnHeader
```

##### `ComboBox`

```foundation
ComboBox
```

##### `Command`

```foundation
Command
```

##### `Composite`

```foundation
Composite
```

##### `Dialog`

```foundation
Dialog
```

##### `Document`

```foundation
Document
```

##### `Feed`

```foundation
Feed
```

##### `Form`

```foundation
Form
```

##### `Generic`

```foundation
Generic
```

##### `Grid`

```foundation
Grid
```

##### `GridCell`

```foundation
GridCell
```

##### `Group`

```foundation
Group
```

##### `Heading`

```foundation
Heading
```

##### `Img`

```foundation
Img
```

##### `Input`

```foundation
Input
```

##### `Label`

```foundation
Label
```

##### `Landmark`

```foundation
Landmark
```

##### `Legend`

```foundation
Legend
```

##### `Link`

```foundation
Link
```

##### `List`

```foundation
List
```

##### `ListBox`

```foundation
ListBox
```

##### `ListItem`

```foundation
ListItem
```

##### `Log`

```foundation
Log
```

##### `Main`

```foundation
Main
```

##### `Marquee`

```foundation
Marquee
```

##### `Math`

```foundation
Math
```

##### `Meter`

```foundation
Meter
```

##### `Menu`

```foundation
Menu
```

##### `MenuBar`

```foundation
MenuBar
```

##### `MenuItem`

```foundation
MenuItem
```

##### `MenuItemCheckbox`

```foundation
MenuItemCheckbox
```

##### `MenuItemRadio`

```foundation
MenuItemRadio
```

##### `Navigation`

```foundation
Navigation
```

##### `None`

```foundation
None
```

##### `Note`

```foundation
Note
```

##### `Option`

```foundation
Option
```

##### `Presentation`

```foundation
Presentation
```

##### `ProgressBar`

```foundation
ProgressBar
```

##### `Radio`

```foundation
Radio
```

##### `RadioGroup`

```foundation
RadioGroup
```

##### `Range`

```foundation
Range
```

##### `Region`

```foundation
Region
```

##### `Row`

```foundation
Row
```

##### `RowGroup`

```foundation
RowGroup
```

##### `RowHeader`

```foundation
RowHeader
```

##### `Scrollbar`

```foundation
Scrollbar
```

##### `Search`

```foundation
Search
```

##### `SearchBox`

```foundation
SearchBox
```

##### `Section`

```foundation
Section
```

##### `SectionHead`

```foundation
SectionHead
```

##### `Select`

```foundation
Select
```

##### `Separator`

```foundation
Separator
```

##### `Slider`

```foundation
Slider
```

##### `SpinButton`

```foundation
SpinButton
```

##### `Status`

```foundation
Status
```

##### `Structure`

```foundation
Structure
```

##### `Switch`

```foundation
Switch
```

##### `Tab`

```foundation
Tab
```

##### `Table`

```foundation
Table
```

##### `TabList`

```foundation
TabList
```

##### `TabPanel`

```foundation
TabPanel
```

##### `TextBox`

```foundation
TextBox
```

##### `Time`

```foundation
Time
```

##### `Timer`

```foundation
Timer
```

##### `Toolbar`

```foundation
Toolbar
```

##### `Tooltip`

```foundation
Tooltip
```

##### `Tree`

```foundation
Tree
```

##### `TreeGrid`

```foundation
TreeGrid
```

##### `TreeItem`

```foundation
TreeItem
```

##### `Widget`

```foundation
Widget
```

##### `Window`

```foundation
Window
```

##### `ToggleButton`

```foundation
ToggleButton
```

##### `Application`

```foundation
Application
```

##### `Paragraph`

```foundation
Paragraph
```

##### `BlockQuote`

```foundation
BlockQuote
```

##### `Article`

```foundation
Article
```

##### `Comment`

```foundation
Comment
```

##### `Terminal`

```foundation
Terminal
```

### `AccessibleSort`

```foundation
enum AccessibleSort
```

#### Variants

##### `None`

```foundation
None
```

##### `Ascending`

```foundation
Ascending
```

##### `Descending`

```foundation
Descending
```

##### `Other`

```foundation
Other
```

### `AccessibleState`

```foundation
enum AccessibleState
```

#### Variants

##### `Busy`

```foundation
Busy
```

##### `Checked`

```foundation
Checked
```

##### `Disabled`

```foundation
Disabled
```

##### `Expanded`

```foundation
Expanded
```

##### `Hidden`

```foundation
Hidden
```

##### `Invalid`

```foundation
Invalid
```

##### `Pressed`

```foundation
Pressed
```

##### `Selected`

```foundation
Selected
```

##### `Visited`

```foundation
Visited
```

### `AccessibleTextContentChange`

```foundation
enum AccessibleTextContentChange
```

#### Variants

##### `Insert`

```foundation
Insert
```

##### `Remove`

```foundation
Remove
```

### `AccessibleTextGranularity`

```foundation
enum AccessibleTextGranularity
```

#### Variants

##### `Character`

```foundation
Character
```

##### `Word`

```foundation
Word
```

##### `Sentence`

```foundation
Sentence
```

##### `Line`

```foundation
Line
```

##### `Paragraph`

```foundation
Paragraph
```

### `AccessibleTristate`

```foundation
enum AccessibleTristate
```

#### Variants

##### `False`

```foundation
False
```

##### `True`

```foundation
True
```

##### `Mixed`

```foundation
Mixed
```

### `AccessibleValueKind`

```foundation
enum AccessibleValueKind
```

#### Variants

##### `Undefined`

```foundation
Undefined
```

##### `Boolean`

```foundation
Boolean
```

##### `Tristate`

```foundation
Tristate
```

##### `Token`

```foundation
Token
```

##### `Integer`

```foundation
Integer
```

##### `Number`

```foundation
Number
```

##### `String`

```foundation
String
```

##### `References`

```foundation
References
```

### `Align`

```foundation
enum Align
```

#### Variants

##### `Fill`

```foundation
Fill
```

##### `Start`

```foundation
Start
```

##### `End`

```foundation
End
```

##### `Center`

```foundation
Center
```

##### `BaselineFill`

```foundation
BaselineFill
```

##### `Baseline`

```foundation
Baseline
```

##### `BaselineCenter`

```foundation
BaselineCenter
```

### `ArrowType`

GtkArrowType.

```foundation
enum ArrowType
```

#### Variants

##### `Up`

```foundation
Up
```

##### `Down`

```foundation
Down
```

##### `Left`

```foundation
Left
```

##### `Right`

```foundation
Right
```

##### `None`

```foundation
None
```

### `AtspiComponentLayer`

AtspiComponentLayer.

```foundation
enum AtspiComponentLayer
```

#### Variants

##### `Invalid`

```foundation
Invalid
```

##### `Background`

```foundation
Background
```

##### `Canvas`

```foundation
Canvas
```

##### `Widget`

```foundation
Widget
```

##### `Mdi`

```foundation
Mdi
```

##### `Popup`

```foundation
Popup
```

##### `Overlay`

```foundation
Overlay
```

##### `Window`

```foundation
Window
```

### `AtspiCoordType`

AtspiCoordType.

```foundation
enum AtspiCoordType
```

#### Variants

##### `Screen`

```foundation
Screen
```

##### `Window`

```foundation
Window
```

##### `Parent`

```foundation
Parent
```

### `AtspiLive`

AtspiLive.

```foundation
enum AtspiLive
```

#### Variants

##### `Polite`

```foundation
Polite
```

##### `Assertive`

```foundation
Assertive
```

### `AtspiRelation`

AtspiRelationType.

```foundation
enum AtspiRelation
```

#### Variants

##### `Null`

```foundation
Null
```

##### `LabelFor`

```foundation
LabelFor
```

##### `LabelledBy`

```foundation
LabelledBy
```

##### `ControllerFor`

```foundation
ControllerFor
```

##### `ControlledBy`

```foundation
ControlledBy
```

##### `MemberOf`

```foundation
MemberOf
```

##### `TooltipFor`

```foundation
TooltipFor
```

##### `NodeChildOf`

```foundation
NodeChildOf
```

##### `NodeParentOf`

```foundation
NodeParentOf
```

##### `Extended`

```foundation
Extended
```

##### `FlowsTo`

```foundation
FlowsTo
```

##### `FlowsFrom`

```foundation
FlowsFrom
```

##### `SubwindowOf`

```foundation
SubwindowOf
```

##### `Embeds`

```foundation
Embeds
```

##### `EmbeddedBy`

```foundation
EmbeddedBy
```

##### `PopupFor`

```foundation
PopupFor
```

##### `ParentWindowOf`

```foundation
ParentWindowOf
```

##### `DescriptionFor`

```foundation
DescriptionFor
```

##### `DescribedBy`

```foundation
DescribedBy
```

##### `Details`

```foundation
Details
```

##### `DetailsFor`

```foundation
DetailsFor
```

##### `ErrorMessage`

```foundation
ErrorMessage
```

##### `ErrorFor`

```foundation
ErrorFor
```

### `AtspiRole`

AtspiRole.

```foundation
enum AtspiRole
```

#### Variants

##### `Invalid`

```foundation
Invalid
```

##### `AcceleratorLabel`

```foundation
AcceleratorLabel
```

##### `Alert`

```foundation
Alert
```

##### `Animation`

```foundation
Animation
```

##### `Arrow`

```foundation
Arrow
```

##### `Calendar`

```foundation
Calendar
```

##### `Canvas`

```foundation
Canvas
```

##### `CheckBox`

```foundation
CheckBox
```

##### `CheckMenuItem`

```foundation
CheckMenuItem
```

##### `ColorChooser`

```foundation
ColorChooser
```

##### `ColumnHeader`

```foundation
ColumnHeader
```

##### `ComboBox`

```foundation
ComboBox
```

##### `DateEditor`

```foundation
DateEditor
```

##### `DesktopIcon`

```foundation
DesktopIcon
```

##### `DesktopFrame`

```foundation
DesktopFrame
```

##### `Dial`

```foundation
Dial
```

##### `Dialog`

```foundation
Dialog
```

##### `DirectoryPane`

```foundation
DirectoryPane
```

##### `DrawingArea`

```foundation
DrawingArea
```

##### `FileChooser`

```foundation
FileChooser
```

##### `Filler`

```foundation
Filler
```

##### `FocusTraversable`

```foundation
FocusTraversable
```

##### `FontChooser`

```foundation
FontChooser
```

##### `Frame`

```foundation
Frame
```

##### `GlassPane`

```foundation
GlassPane
```

##### `HtmlContainer`

```foundation
HtmlContainer
```

##### `Icon`

```foundation
Icon
```

##### `Image`

```foundation
Image
```

##### `InternalFrame`

```foundation
InternalFrame
```

##### `Label`

```foundation
Label
```

##### `LayeredPane`

```foundation
LayeredPane
```

##### `List`

```foundation
List
```

##### `ListItem`

```foundation
ListItem
```

##### `Menu`

```foundation
Menu
```

##### `MenuBar`

```foundation
MenuBar
```

##### `MenuItem`

```foundation
MenuItem
```

##### `OptionPane`

```foundation
OptionPane
```

##### `PageTab`

```foundation
PageTab
```

##### `PageTabList`

```foundation
PageTabList
```

##### `Panel`

```foundation
Panel
```

##### `PasswordText`

```foundation
PasswordText
```

##### `PopupMenu`

```foundation
PopupMenu
```

##### `ProgressBar`

```foundation
ProgressBar
```

##### `PushButton`

```foundation
PushButton
```

##### `RadioButton`

```foundation
RadioButton
```

##### `RadioMenuItem`

```foundation
RadioMenuItem
```

##### `RootPane`

```foundation
RootPane
```

##### `RowHeader`

```foundation
RowHeader
```

##### `ScrollBar`

```foundation
ScrollBar
```

##### `ScrollPane`

```foundation
ScrollPane
```

##### `Separator`

```foundation
Separator
```

##### `Slider`

```foundation
Slider
```

##### `SpinButton`

```foundation
SpinButton
```

##### `SplitPane`

```foundation
SplitPane
```

##### `StatusBar`

```foundation
StatusBar
```

##### `Table`

```foundation
Table
```

##### `TableCell`

```foundation
TableCell
```

##### `TableColumnHeader`

```foundation
TableColumnHeader
```

##### `TableRowHeader`

```foundation
TableRowHeader
```

##### `TearoffMenuItem`

```foundation
TearoffMenuItem
```

##### `Terminal`

```foundation
Terminal
```

##### `Text`

```foundation
Text
```

##### `ToggleButton`

```foundation
ToggleButton
```

##### `ToolBar`

```foundation
ToolBar
```

##### `ToolTip`

```foundation
ToolTip
```

##### `Tree`

```foundation
Tree
```

##### `TreeTable`

```foundation
TreeTable
```

##### `Unknown`

```foundation
Unknown
```

##### `Viewport`

```foundation
Viewport
```

##### `Window`

```foundation
Window
```

##### `Extended`

```foundation
Extended
```

##### `Header`

```foundation
Header
```

##### `Footer`

```foundation
Footer
```

##### `Paragraph`

```foundation
Paragraph
```

##### `Ruler`

```foundation
Ruler
```

##### `Application`

```foundation
Application
```

##### `Autocomplete`

```foundation
Autocomplete
```

##### `Editbar`

```foundation
Editbar
```

##### `Embedded`

```foundation
Embedded
```

##### `Entry`

```foundation
Entry
```

##### `Chart`

```foundation
Chart
```

##### `Caption`

```foundation
Caption
```

##### `DocumentFrame`

```foundation
DocumentFrame
```

##### `Heading`

```foundation
Heading
```

##### `Page`

```foundation
Page
```

##### `Section`

```foundation
Section
```

##### `RedundantObject`

```foundation
RedundantObject
```

##### `Form`

```foundation
Form
```

##### `Link`

```foundation
Link
```

##### `InputMethodWindow`

```foundation
InputMethodWindow
```

##### `TableRow`

```foundation
TableRow
```

##### `TreeItem`

```foundation
TreeItem
```

##### `DocumentSpreadsheet`

```foundation
DocumentSpreadsheet
```

##### `DocumentPresentation`

```foundation
DocumentPresentation
```

##### `DocumentText`

```foundation
DocumentText
```

##### `DocumentWeb`

```foundation
DocumentWeb
```

##### `DocumentEmail`

```foundation
DocumentEmail
```

##### `Comment`

```foundation
Comment
```

##### `ListBox`

```foundation
ListBox
```

##### `Grouping`

```foundation
Grouping
```

##### `ImageMap`

```foundation
ImageMap
```

##### `Notification`

```foundation
Notification
```

##### `InfoBar`

```foundation
InfoBar
```

##### `LevelBar`

```foundation
LevelBar
```

##### `TitleBar`

```foundation
TitleBar
```

##### `BlockQuote`

```foundation
BlockQuote
```

##### `Audio`

```foundation
Audio
```

##### `Video`

```foundation
Video
```

##### `Definition`

```foundation
Definition
```

##### `Article`

```foundation
Article
```

##### `Landmark`

```foundation
Landmark
```

##### `Log`

```foundation
Log
```

##### `Marquee`

```foundation
Marquee
```

##### `Math`

```foundation
Math
```

##### `Rating`

```foundation
Rating
```

##### `Timer`

```foundation
Timer
```

##### `Static`

```foundation
Static
```

##### `MathFraction`

```foundation
MathFraction
```

##### `MathRoot`

```foundation
MathRoot
```

##### `Subscript`

```foundation
Subscript
```

##### `Superscript`

```foundation
Superscript
```

##### `DescriptionList`

```foundation
DescriptionList
```

##### `DescriptionTerm`

```foundation
DescriptionTerm
```

##### `DescriptionValue`

```foundation
DescriptionValue
```

##### `Footnote`

```foundation
Footnote
```

##### `ContentDeletion`

```foundation
ContentDeletion
```

##### `ContentInsertion`

```foundation
ContentInsertion
```

##### `Mark`

```foundation
Mark
```

##### `Suggestion`

```foundation
Suggestion
```

##### `PushButtonMenu`

```foundation
PushButtonMenu
```

##### `Switch`

```foundation
Switch
```

### `AtspiScrollType`

AtspiScrollType.

```foundation
enum AtspiScrollType
```

#### Variants

##### `TopLeft`

```foundation
TopLeft
```

##### `BottomRight`

```foundation
BottomRight
```

##### `TopEdge`

```foundation
TopEdge
```

##### `BottomEdge`

```foundation
BottomEdge
```

##### `LeftEdge`

```foundation
LeftEdge
```

##### `RightEdge`

```foundation
RightEdge
```

##### `Anywhere`

```foundation
Anywhere
```

### `AtspiState`

AtspiStateType.

```foundation
enum AtspiState
```

#### Variants

##### `Invalid`

```foundation
Invalid
```

##### `Active`

```foundation
Active
```

##### `Armed`

```foundation
Armed
```

##### `Busy`

```foundation
Busy
```

##### `Checked`

```foundation
Checked
```

##### `Collapsed`

```foundation
Collapsed
```

##### `Defunct`

```foundation
Defunct
```

##### `Editable`

```foundation
Editable
```

##### `Enabled`

```foundation
Enabled
```

##### `Expandable`

```foundation
Expandable
```

##### `Expanded`

```foundation
Expanded
```

##### `Focusable`

```foundation
Focusable
```

##### `Focused`

```foundation
Focused
```

##### `HasTooltip`

```foundation
HasTooltip
```

##### `Horizontal`

```foundation
Horizontal
```

##### `Iconified`

```foundation
Iconified
```

##### `Modal`

```foundation
Modal
```

##### `MultiLine`

```foundation
MultiLine
```

##### `Multiselectable`

```foundation
Multiselectable
```

##### `Opaque`

```foundation
Opaque
```

##### `Pressed`

```foundation
Pressed
```

##### `Resizable`

```foundation
Resizable
```

##### `Selectable`

```foundation
Selectable
```

##### `Selected`

```foundation
Selected
```

##### `Sensitive`

```foundation
Sensitive
```

##### `Showing`

```foundation
Showing
```

##### `SingleLine`

```foundation
SingleLine
```

##### `Stale`

```foundation
Stale
```

##### `Transient`

```foundation
Transient
```

##### `Vertical`

```foundation
Vertical
```

##### `Visible`

```foundation
Visible
```

##### `ManagesDescendants`

```foundation
ManagesDescendants
```

##### `Indeterminate`

```foundation
Indeterminate
```

##### `Required`

```foundation
Required
```

##### `Truncated`

```foundation
Truncated
```

##### `Animated`

```foundation
Animated
```

##### `InvalidEntry`

```foundation
InvalidEntry
```

##### `SupportsAutocompletion`

```foundation
SupportsAutocompletion
```

##### `SelectableText`

```foundation
SelectableText
```

##### `IsDefault`

```foundation
IsDefault
```

##### `Visited`

```foundation
Visited
```

##### `Checkable`

```foundation
Checkable
```

##### `HasPopup`

```foundation
HasPopup
```

##### `ReadOnly`

```foundation
ReadOnly
```

### `AtspiTextBoundary`

AtspiTextBoundaryType.

```foundation
enum AtspiTextBoundary
```

#### Variants

##### `Char`

```foundation
Char
```

##### `WordStart`

```foundation
WordStart
```

##### `WordEnd`

```foundation
WordEnd
```

##### `SentenceStart`

```foundation
SentenceStart
```

##### `SentenceEnd`

```foundation
SentenceEnd
```

##### `LineStart`

```foundation
LineStart
```

##### `LineEnd`

```foundation
LineEnd
```

### `AtspiTextGranularity`

AtspiTextGranularity.

```foundation
enum AtspiTextGranularity
```

#### Variants

##### `Char`

```foundation
Char
```

##### `Word`

```foundation
Word
```

##### `Sentence`

```foundation
Sentence
```

##### `Line`

```foundation
Line
```

##### `Paragraph`

```foundation
Paragraph
```

### `AxisUse`

GdkAxisUse, in GDK order.

```foundation
enum AxisUse
```

#### Variants

##### `Ignore`

```foundation
Ignore
```

##### `X`

```foundation
X
```

##### `Y`

```foundation
Y
```

##### `DeltaX`

```foundation
DeltaX
```

##### `DeltaY`

```foundation
DeltaY
```

##### `Pressure`

```foundation
Pressure
```

##### `XTilt`

```foundation
XTilt
```

##### `YTilt`

```foundation
YTilt
```

##### `Wheel`

```foundation
Wheel
```

##### `Distance`

```foundation
Distance
```

##### `Rotation`

```foundation
Rotation
```

##### `Slider`

```foundation
Slider
```

##### `Last`

```foundation
Last
```

### `BackgroundEffect`

SitBackgroundEffect: the material a compositor draws behind a surface.

```foundation
enum BackgroundEffect
```

#### Variants

##### `Disabled`

```foundation
Disabled
```

##### `Glass`

```foundation
Glass
```

##### `Blur`

```foundation
Blur
```

##### `Liquid`

```foundation
Liquid
```

### `BaselinePosition`

```foundation
enum BaselinePosition
```

#### Variants

##### `Top`

```foundation
Top
```

##### `Center`

```foundation
Center
```

##### `Bottom`

```foundation
Bottom
```

### `CanvasAntialias`

cairo_antialias_t.

```foundation
enum CanvasAntialias
```

#### Variants

##### `Default`

```foundation
Default
```

##### `None`

```foundation
None
```

##### `Gray`

```foundation
Gray
```

##### `Subpixel`

```foundation
Subpixel
```

##### `Fast`

```foundation
Fast
```

##### `Good`

```foundation
Good
```

##### `Best`

```foundation
Best
```

### `CanvasExtend`

cairo_extend_t.

```foundation
enum CanvasExtend
```

#### Variants

##### `None`

```foundation
None
```

##### `Repeat`

```foundation
Repeat
```

##### `Reflect`

```foundation
Reflect
```

##### `Pad`

```foundation
Pad
```

### `CanvasFilter`

cairo_filter_t.

```foundation
enum CanvasFilter
```

#### Variants

##### `Fast`

```foundation
Fast
```

##### `Good`

```foundation
Good
```

##### `Best`

```foundation
Best
```

##### `Nearest`

```foundation
Nearest
```

##### `Bilinear`

```foundation
Bilinear
```

##### `Gaussian`

```foundation
Gaussian
```

### `CanvasOperator`

cairo_operator_t: the operators a canvas composites with.

```foundation
enum CanvasOperator
```

#### Variants

##### `Clear`

```foundation
Clear
```

##### `Source`

```foundation
Source
```

##### `Over`

```foundation
Over
```

##### `Screen`

```foundation
Screen
```

##### `In`

```foundation
In
```

##### `Out`

```foundation
Out
```

##### `Atop`

```foundation
Atop
```

##### `Dest`

```foundation
Dest
```

##### `DestOver`

```foundation
DestOver
```

##### `DestIn`

```foundation
DestIn
```

##### `DestOut`

```foundation
DestOut
```

##### `DestAtop`

```foundation
DestAtop
```

##### `Xor`

```foundation
Xor
```

##### `Add`

```foundation
Add
```

##### `Saturate`

```foundation
Saturate
```

##### `Multiply`

```foundation
Multiply
```

##### `Overlay`

```foundation
Overlay
```

##### `Darken`

```foundation
Darken
```

##### `Lighten`

```foundation
Lighten
```

##### `ColorDodge`

```foundation
ColorDodge
```

##### `ColorBurn`

```foundation
ColorBurn
```

##### `HardLight`

```foundation
HardLight
```

##### `SoftLight`

```foundation
SoftLight
```

##### `Difference`

```foundation
Difference
```

##### `Exclusion`

```foundation
Exclusion
```

##### `HslHue`

```foundation
HslHue
```

##### `HslSaturation`

```foundation
HslSaturation
```

##### `HslColor`

```foundation
HslColor
```

##### `HslLuminosity`

```foundation
HslLuminosity
```

### `ClipboardReadError`

The failure of an asynchronous clipboard operation.

```foundation
enum ClipboardReadError
```

#### Variants

##### `Cancelled`

```foundation
Cancelled
```

##### `Unsupported`

```foundation
Unsupported
```

##### `TransferFailed`

```foundation
TransferFailed
```

##### `InvalidData`

```foundation
InvalidData
```

##### `WrongResult`

```foundation
WrongResult
```

### `ContentFit`

GtkContentFit.

```foundation
enum ContentFit
```

#### Variants

##### `Fill`

```foundation
Fill
```

##### `Contain`

```foundation
Contain
```

##### `Cover`

```foundation
Cover
```

##### `ScaleDown`

```foundation
ScaleDown
```

### `CornerType`

GtkCornerType.

```foundation
enum CornerType
```

#### Variants

##### `TopLeft`

```foundation
TopLeft
```

##### `BottomLeft`

```foundation
BottomLeft
```

##### `TopRight`

```foundation
TopRight
```

##### `BottomRight`

```foundation
BottomRight
```

### `CrossingDirection`

GtkCrossingDirection.

```foundation
enum CrossingDirection
```

#### Variants

##### `In`

```foundation
In
```

##### `Out`

```foundation
Out
```

### `CrossingMode`

GdkCrossingMode.

```foundation
enum CrossingMode
```

#### Variants

##### `Normal`

```foundation
Normal
```

##### `Grab`

```foundation
Grab
```

##### `Ungrab`

```foundation
Ungrab
```

##### `GtkGrab`

```foundation
GtkGrab
```

##### `GtkUngrab`

```foundation
GtkUngrab
```

##### `StateChanged`

```foundation
StateChanged
```

##### `TouchBegin`

```foundation
TouchBegin
```

##### `TouchEnd`

```foundation
TouchEnd
```

##### `DeviceSwitch`

```foundation
DeviceSwitch
```

### `CrossingType`

GtkCrossingType.

```foundation
enum CrossingType
```

#### Variants

##### `Pointer`

```foundation
Pointer
```

##### `Focus`

```foundation
Focus
```

##### `Active`

```foundation
Active
```

##### `Drop`

```foundation
Drop
```

### `DeviceToolType`

GdkDeviceToolType.

```foundation
enum DeviceToolType
```

#### Variants

##### `Unknown`

```foundation
Unknown
```

##### `Pen`

```foundation
Pen
```

##### `Eraser`

```foundation
Eraser
```

##### `Brush`

```foundation
Brush
```

##### `Pencil`

```foundation
Pencil
```

##### `Airbrush`

```foundation
Airbrush
```

##### `Mouse`

```foundation
Mouse
```

##### `Lens`

```foundation
Lens
```

### `DialogError`

GtkDialogError: the ways an asynchronous dialog operation ends without a result.

```foundation
enum DialogError
```

#### Variants

##### `Failed`

```foundation
Failed(String)
```

##### `Cancelled`

```foundation
Cancelled
```

##### `Dismissed`

```foundation
Dismissed
```

### `DirectionType`

The directions keyboard focus moves in.

```foundation
enum DirectionType
```

#### Variants

##### `TabForward`

```foundation
TabForward
```

##### `TabBackward`

```foundation
TabBackward
```

##### `Up`

```foundation
Up
```

##### `Down`

```foundation
Down
```

##### `Left`

```foundation
Left
```

##### `Right`

```foundation
Right
```

### `EllipsizeMode`

```foundation
enum EllipsizeMode
```

#### Variants

##### `None`

```foundation
None
```

##### `Start`

```foundation
Start
```

##### `Middle`

```foundation
Middle
```

##### `End`

```foundation
End
```

### `EntryIconPosition`

GtkEntryIconPosition.

```foundation
enum EntryIconPosition
```

#### Variants

##### `Primary`

```foundation
Primary
```

##### `Secondary`

```foundation
Secondary
```

### `EventSequenceState`

GtkEventSequenceState.

```foundation
enum EventSequenceState
```

#### Variants

##### `None`

```foundation
None
```

##### `Claimed`

```foundation
Claimed
```

##### `Denied`

```foundation
Denied
```

### `EventType`

GdkEventType, in GDK order.

```foundation
enum EventType
```

#### Variants

##### `Delete`

```foundation
Delete
```

##### `MotionNotify`

```foundation
MotionNotify
```

##### `ButtonPress`

```foundation
ButtonPress
```

##### `ButtonRelease`

```foundation
ButtonRelease
```

##### `KeyPress`

```foundation
KeyPress
```

##### `KeyRelease`

```foundation
KeyRelease
```

##### `EnterNotify`

```foundation
EnterNotify
```

##### `LeaveNotify`

```foundation
LeaveNotify
```

##### `FocusChange`

```foundation
FocusChange
```

##### `ProximityIn`

```foundation
ProximityIn
```

##### `ProximityOut`

```foundation
ProximityOut
```

##### `DragEnter`

```foundation
DragEnter
```

##### `DragLeave`

```foundation
DragLeave
```

##### `DragMotion`

```foundation
DragMotion
```

##### `DropStart`

```foundation
DropStart
```

##### `Scroll`

```foundation
Scroll
```

##### `GrabBroken`

```foundation
GrabBroken
```

##### `TouchBegin`

```foundation
TouchBegin
```

##### `TouchUpdate`

```foundation
TouchUpdate
```

##### `TouchEnd`

```foundation
TouchEnd
```

##### `TouchCancel`

```foundation
TouchCancel
```

##### `TouchpadSwipe`

```foundation
TouchpadSwipe
```

##### `TouchpadPinch`

```foundation
TouchpadPinch
```

##### `PadButtonPress`

```foundation
PadButtonPress
```

##### `PadButtonRelease`

```foundation
PadButtonRelease
```

##### `PadRing`

```foundation
PadRing
```

##### `PadStrip`

```foundation
PadStrip
```

##### `PadGroupMode`

```foundation
PadGroupMode
```

##### `TouchpadHold`

```foundation
TouchpadHold
```

##### `PadDial`

```foundation
PadDial
```

### `FillRule`

cairo_fill_rule_t.

```foundation
enum FillRule
```

#### Variants

##### `Winding`

```foundation
Winding
```

##### `EvenOdd`

```foundation
EvenOdd
```

### `FilterChange`

GtkFilterChange.

```foundation
enum FilterChange
```

#### Variants

##### `Different`

```foundation
Different
```

##### `LessStrict`

```foundation
LessStrict
```

##### `MoreStrict`

```foundation
MoreStrict
```

##### `DifferentRewatch`

```foundation
DifferentRewatch
```

##### `LessStrictRewatch`

```foundation
LessStrictRewatch
```

##### `MoreStrictRewatch`

```foundation
MoreStrictRewatch
```

### `FilterMatch`

GtkFilterMatch.

```foundation
enum FilterMatch
```

#### Variants

##### `Some`

```foundation
Some
```

##### `None`

```foundation
None
```

##### `All`

```foundation
All
```

### `FontLevel`

GtkFontLevel: how much of a font the dialog button chooses.

```foundation
enum FontLevel
```

#### Variants

##### `Family`

```foundation
Family
```

##### `Face`

```foundation
Face
```

##### `Font`

```foundation
Font
```

##### `Features`

```foundation
Features
```

### `FontStyle`

PangoStyle.

```foundation
enum FontStyle
```

#### Variants

##### `Normal`

```foundation
Normal
```

##### `Oblique`

```foundation
Oblique
```

##### `Italic`

```foundation
Italic
```

### `FontWeight`

PangoWeight.

```foundation
enum FontWeight
```

#### Variants

##### `Thin`

```foundation
Thin
```

##### `Ultralight`

```foundation
Ultralight
```

##### `Light`

```foundation
Light
```

##### `Semilight`

```foundation
Semilight
```

##### `Book`

```foundation
Book
```

##### `Normal`

```foundation
Normal
```

##### `Medium`

```foundation
Medium
```

##### `Semibold`

```foundation
Semibold
```

##### `Bold`

```foundation
Bold
```

##### `Ultrabold`

```foundation
Ultrabold
```

##### `Heavy`

```foundation
Heavy
```

##### `Ultraheavy`

```foundation
Ultraheavy
```

### `GraphicsOffloadEnabled`

GtkGraphicsOffloadEnabled.

```foundation
enum GraphicsOffloadEnabled
```

#### Variants

##### `Enabled`

```foundation
Enabled
```

##### `Disabled`

```foundation
Disabled
```

### `IconSize`

GtkIconSize.

```foundation
enum IconSize
```

#### Variants

##### `Inherit`

```foundation
Inherit
```

##### `Normal`

```foundation
Normal
```

##### `Large`

```foundation
Large
```

### `ImageType`

GtkImageType.

```foundation
enum ImageType
```

#### Variants

##### `Empty`

```foundation
Empty
```

##### `IconName`

```foundation
IconName
```

##### `Gicon`

```foundation
Gicon
```

##### `Paintable`

```foundation
Paintable
```

### `InputPurpose`

GtkInputPurpose.

```foundation
enum InputPurpose
```

#### Variants

##### `FreeForm`

```foundation
FreeForm
```

##### `Alpha`

```foundation
Alpha
```

##### `Digits`

```foundation
Digits
```

##### `Number`

```foundation
Number
```

##### `Phone`

```foundation
Phone
```

##### `Url`

```foundation
Url
```

##### `Email`

```foundation
Email
```

##### `Name`

```foundation
Name
```

##### `Password`

```foundation
Password
```

##### `Pin`

```foundation
Pin
```

##### `Terminal`

```foundation
Terminal
```

### `InputSource`

GdkInputSource.

```foundation
enum InputSource
```

#### Variants

##### `Mouse`

```foundation
Mouse
```

##### `Pen`

```foundation
Pen
```

##### `Keyboard`

```foundation
Keyboard
```

##### `Touchscreen`

```foundation
Touchscreen
```

##### `Touchpad`

```foundation
Touchpad
```

##### `Trackpoint`

```foundation
Trackpoint
```

##### `TabletPad`

```foundation
TabletPad
```

### `Justification`

```foundation
enum Justification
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

##### `Center`

```foundation
Center
```

##### `Fill`

```foundation
Fill
```

### `KeyMatch`

GdkKeyMatch.

```foundation
enum KeyMatch
```

#### Variants

##### `None`

```foundation
None
```

##### `Partial`

```foundation
Partial
```

##### `Exact`

```foundation
Exact
```

### `LaunchError`

```foundation
enum LaunchError
```

#### Variants

##### `Failed`

```foundation
Failed(String)
```

##### `Cancelled`

```foundation
Cancelled(String)
```

##### `Dismissed`

```foundation
Dismissed(String)
```

##### `Io`

```foundation
Io(launchIoFailure)
```

### `LayerShellEdge`

The edge of a layer surface an anchor or margin applies to.

```foundation
enum LayerShellEdge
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

##### `Top`

```foundation
Top
```

##### `Bottom`

```foundation
Bottom
```

##### `EntryNumber`

```foundation
EntryNumber
```

### `LayerShellKeyboardMode`

How a layer surface takes keyboard focus.

```foundation
enum LayerShellKeyboardMode
```

#### Variants

##### `None`

```foundation
None
```

##### `Exclusive`

```foundation
Exclusive
```

##### `OnDemand`

```foundation
OnDemand
```

##### `EntryNumber`

```foundation
EntryNumber
```

### `LayerShellLayer`

The layer of a layer surface.

```foundation
enum LayerShellLayer
```

#### Variants

##### `Background`

```foundation
Background
```

##### `Bottom`

```foundation
Bottom
```

##### `Top`

```foundation
Top
```

##### `Overlay`

```foundation
Overlay
```

##### `EntryNumber`

```foundation
EntryNumber
```

### `LayoutAlignment`

PangoAlignment.

```foundation
enum LayoutAlignment
```

#### Variants

##### `Left`

```foundation
Left
```

##### `Center`

```foundation
Center
```

##### `Right`

```foundation
Right
```

### `LevelBarMode`

GtkLevelBarMode: one continuous block or one block per unit.

```foundation
enum LevelBarMode
```

#### Variants

##### `Continuous`

```foundation
Continuous
```

##### `Discrete`

```foundation
Discrete
```

### `LineCap`

cairo_line_cap_t.

```foundation
enum LineCap
```

#### Variants

##### `Butt`

```foundation
Butt
```

##### `Round`

```foundation
Round
```

##### `Square`

```foundation
Square
```

### `LineJoin`

cairo_line_join_t.

```foundation
enum LineJoin
```

#### Variants

##### `Miter`

```foundation
Miter
```

##### `Round`

```foundation
Round
```

##### `Bevel`

```foundation
Bevel
```

### `ListTabBehavior`

GtkListTabBehavior.

```foundation
enum ListTabBehavior
```

#### Variants

##### `All`

```foundation
All
```

##### `Item`

```foundation
Item
```

##### `Cell`

```foundation
Cell
```

### `MaskMode`

GskMaskMode.

```foundation
enum MaskMode
```

#### Variants

##### `Alpha`

```foundation
Alpha
```

##### `InvertedAlpha`

```foundation
InvertedAlpha
```

##### `Luminance`

```foundation
Luminance
```

##### `InvertedLuminance`

```foundation
InvertedLuminance
```

### `MemoryFormat`

GdkMemoryFormat: the layouts NewMemoryTexture reads.

```foundation
enum MemoryFormat
```

#### Variants

##### `B8G8R8A8_PREMULTIPLIED`

```foundation
B8G8R8A8_PREMULTIPLIED
```

##### `A8R8G8B8_PREMULTIPLIED`

```foundation
A8R8G8B8_PREMULTIPLIED
```

##### `R8G8B8A8_PREMULTIPLIED`

```foundation
R8G8B8A8_PREMULTIPLIED
```

##### `B8G8R8A8`

```foundation
B8G8R8A8
```

##### `A8R8G8B8`

```foundation
A8R8G8B8
```

##### `R8G8B8A8`

```foundation
R8G8B8A8
```

##### `A8B8G8R8`

```foundation
A8B8G8R8
```

##### `R8G8B8`

```foundation
R8G8B8
```

##### `B8G8R8`

```foundation
B8G8R8
```

##### `R16G16B16`

```foundation
R16G16B16
```

##### `R16G16B16A16_PREMULTIPLIED`

```foundation
R16G16B16A16_PREMULTIPLIED
```

##### `R16G16B16A16`

```foundation
R16G16B16A16
```

##### `R16G16B16_FLOAT`

```foundation
R16G16B16_FLOAT
```

##### `R16G16B16A16_FLOAT_PREMULTIPLIED`

```foundation
R16G16B16A16_FLOAT_PREMULTIPLIED
```

##### `R16G16B16A16_FLOAT`

```foundation
R16G16B16A16_FLOAT
```

##### `R32G32B32_FLOAT`

```foundation
R32G32B32_FLOAT
```

##### `R32G32B32A32_FLOAT_PREMULTIPLIED`

```foundation
R32G32B32A32_FLOAT_PREMULTIPLIED
```

##### `R32G32B32A32_FLOAT`

```foundation
R32G32B32A32_FLOAT
```

##### `G8A8_PREMULTIPLIED`

```foundation
G8A8_PREMULTIPLIED
```

##### `G8A8`

```foundation
G8A8
```

##### `G8`

```foundation
G8
```

##### `G16A16_PREMULTIPLIED`

```foundation
G16A16_PREMULTIPLIED
```

##### `G16A16`

```foundation
G16A16
```

##### `G16`

```foundation
G16
```

##### `A8`

```foundation
A8
```

##### `A16`

```foundation
A16
```

##### `A16_FLOAT`

```foundation
A16_FLOAT
```

##### `A32_FLOAT`

```foundation
A32_FLOAT
```

##### `A8B8G8R8_PREMULTIPLIED`

```foundation
A8B8G8R8_PREMULTIPLIED
```

##### `B8G8R8X8`

```foundation
B8G8R8X8
```

##### `X8R8G8B8`

```foundation
X8R8G8B8
```

##### `R8G8B8X8`

```foundation
R8G8B8X8
```

##### `X8B8G8R8`

```foundation
X8B8G8R8
```

### `ModelItem`

One item of a list model; the item types the consumers keep in GListModel.

```foundation
enum ModelItem
```

#### Variants

##### `None`

```foundation
None
```

##### `Text`

```foundation
Text(String)
```

##### `Widget`

```foundation
Widget(WidgetId)
```

##### `StackPage`

```foundation
StackPage(WidgetId)
```

##### `TreeRow`

```foundation
TreeRow(u64)
```

##### `Controller`

```foundation
Controller(ControllerId)
```

##### `Number`

```foundation
Number(i64)
```

##### `Key`

```foundation
Key(u64)
```

### `MovementStep`

GtkMovementStep, the steps the list and flow box move-cursor signals use.

```foundation
enum MovementStep
```

#### Variants

##### `LogicalPositions`

```foundation
LogicalPositions
```

##### `VisualPositions`

```foundation
VisualPositions
```

##### `Words`

```foundation
Words
```

##### `DisplayLines`

```foundation
DisplayLines
```

##### `DisplayLineEnds`

```foundation
DisplayLineEnds
```

##### `Paragraphs`

```foundation
Paragraphs
```

##### `ParagraphEnds`

```foundation
ParagraphEnds
```

##### `Pages`

```foundation
Pages
```

##### `BufferEnds`

```foundation
BufferEnds
```

##### `HorizontalPages`

```foundation
HorizontalPages
```

### `NaturalWrapMode`

```foundation
enum NaturalWrapMode
```

#### Variants

##### `Inherit`

```foundation
Inherit
```

##### `None`

```foundation
None
```

##### `Word`

```foundation
Word
```

### `NodeClip`

```foundation
enum NodeClip
```

#### Variants

##### `Unclipped`

```foundation
Unclipped
```

##### `Rect`

```foundation
Rect(RoundedBox)
```

##### `Rounded`

```foundation
Rounded(RoundedBox)
```

##### `RoundedCut`

```foundation
RoundedCut(CutBox)
```

### `Ordering`

GtkOrdering.

```foundation
enum Ordering
```

#### Variants

##### `Smaller`

```foundation
Smaller
```

##### `Equal`

```foundation
Equal
```

##### `Larger`

```foundation
Larger
```

### `Orientation`

```foundation
enum Orientation
```

#### Variants

##### `Horizontal`

```foundation
Horizontal
```

##### `Vertical`

```foundation
Vertical
```

### `Overflow`

```foundation
enum Overflow
```

#### Variants

##### `Visible`

```foundation
Visible
```

##### `Hidden`

```foundation
Hidden
```

### `PackType`

GtkPackType: the end of a box or header a widget is packed at.

```foundation
enum PackType
```

#### Variants

##### `Start`

```foundation
Start
```

##### `End`

```foundation
End
```

### `PanDirection`

GtkPanDirection.

```foundation
enum PanDirection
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

### `PathElementKind`

cairo_path_data_type_t.

```foundation
enum PathElementKind
```

#### Variants

##### `MoveTo`

```foundation
MoveTo
```

##### `LineTo`

```foundation
LineTo
```

##### `CurveTo`

```foundation
CurveTo
```

##### `ClosePath`

```foundation
ClosePath
```

### `PdfMetadata`

cairo_pdf_metadata_t.

```foundation
enum PdfMetadata
```

#### Variants

##### `Title`

```foundation
Title
```

##### `Author`

```foundation
Author
```

##### `Subject`

```foundation
Subject
```

##### `Keywords`

```foundation
Keywords
```

##### `Creator`

```foundation
Creator
```

##### `CreateDate`

```foundation
CreateDate
```

##### `ModDate`

```foundation
ModDate
```

### `PdfVersion`

cairo_pdf_version_t.

```foundation
enum PdfVersion
```

#### Variants

##### `Version14`

```foundation
Version14
```

##### `Version15`

```foundation
Version15
```

##### `Version16`

```foundation
Version16
```

##### `Version17`

```foundation
Version17
```

### `PolicyType`

GtkPolicyType.

```foundation
enum PolicyType
```

#### Variants

##### `Always`

```foundation
Always
```

##### `Automatic`

```foundation
Automatic
```

##### `Never`

```foundation
Never
```

##### `External`

```foundation
External
```

### `PositionType`

```foundation
enum PositionType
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

##### `Top`

```foundation
Top
```

##### `Bottom`

```foundation
Bottom
```

### `ProgressState`

```foundation
enum ProgressState
```

#### Variants

##### `Before`

```foundation
Before
```

##### `During`

```foundation
During
```

##### `After`

```foundation
After
```

### `PropagationLimit`

GtkPropagationLimit.

```foundation
enum PropagationLimit
```

#### Variants

##### `None`

```foundation
None
```

##### `SameNative`

```foundation
SameNative
```

### `PropagationPhase`

GtkPropagationPhase.

```foundation
enum PropagationPhase
```

#### Variants

##### `None`

```foundation
None
```

##### `Capture`

```foundation
Capture
```

##### `Bubble`

```foundation
Bubble
```

##### `Target`

```foundation
Target
```

### `RevealerTransitionType`

```foundation
enum RevealerTransitionType
```

#### Variants

##### `None`

```foundation
None
```

##### `Crossfade`

```foundation
Crossfade
```

##### `SlideRight`

```foundation
SlideRight
```

##### `SlideLeft`

```foundation
SlideLeft
```

##### `SlideUp`

```foundation
SlideUp
```

##### `SlideDown`

```foundation
SlideDown
```

##### `SwingRight`

```foundation
SwingRight
```

##### `SwingLeft`

```foundation
SwingLeft
```

##### `SwingUp`

```foundation
SwingUp
```

##### `SwingDown`

```foundation
SwingDown
```

##### `FadeSlideRight`

```foundation
FadeSlideRight
```

##### `FadeSlideLeft`

```foundation
FadeSlideLeft
```

##### `FadeSlideUp`

```foundation
FadeSlideUp
```

##### `FadeSlideDown`

```foundation
FadeSlideDown
```

### `ScrollDirection`

GdkScrollDirection.

```foundation
enum ScrollDirection
```

#### Variants

##### `Up`

```foundation
Up
```

##### `Down`

```foundation
Down
```

##### `Left`

```foundation
Left
```

##### `Right`

```foundation
Right
```

##### `Smooth`

```foundation
Smooth
```

### `ScrollType`

GtkScrollType.

```foundation
enum ScrollType
```

#### Variants

##### `None`

```foundation
None
```

##### `Jump`

```foundation
Jump
```

##### `StepBackward`

```foundation
StepBackward
```

##### `StepForward`

```foundation
StepForward
```

##### `PageBackward`

```foundation
PageBackward
```

##### `PageForward`

```foundation
PageForward
```

##### `StepUp`

```foundation
StepUp
```

##### `StepDown`

```foundation
StepDown
```

##### `PageUp`

```foundation
PageUp
```

##### `PageDown`

```foundation
PageDown
```

##### `StepLeft`

```foundation
StepLeft
```

##### `StepRight`

```foundation
StepRight
```

##### `PageLeft`

```foundation
PageLeft
```

##### `PageRight`

```foundation
PageRight
```

##### `Start`

```foundation
Start
```

##### `End`

```foundation
End
```

### `ScrollUnit`

GdkScrollUnit.

```foundation
enum ScrollUnit
```

#### Variants

##### `Wheel`

```foundation
Wheel
```

##### `Surface`

```foundation
Surface
```

### `ScrollablePolicy`

GtkScrollablePolicy.

```foundation
enum ScrollablePolicy
```

#### Variants

##### `Minimum`

```foundation
Minimum
```

##### `Natural`

```foundation
Natural
```

### `SelectionMode`

GtkSelectionMode.

```foundation
enum SelectionMode
```

#### Variants

##### `None`

```foundation
None
```

##### `Single`

```foundation
Single
```

##### `Browse`

```foundation
Browse
```

##### `Multiple`

```foundation
Multiple
```

### `ShortcutScope`

GtkShortcutScope.

```foundation
enum ShortcutScope
```

#### Variants

##### `Local`

```foundation
Local
```

##### `Managed`

```foundation
Managed
```

##### `Global`

```foundation
Global
```

### `SizeGroupMode`

GtkSizeGroupMode without the unused none.

```foundation
enum SizeGroupMode
```

#### Variants

##### `Horizontal`

```foundation
Horizontal
```

##### `Vertical`

```foundation
Vertical
```

##### `Both`

```foundation
Both
```

### `SizeRequestMode`

```foundation
enum SizeRequestMode
```

#### Variants

##### `HeightForWidth`

```foundation
HeightForWidth
```

##### `WidthForHeight`

```foundation
WidthForHeight
```

##### `ConstantSize`

```foundation
ConstantSize
```

### `SortType`

GtkSortType.

```foundation
enum SortType
```

#### Variants

##### `Ascending`

```foundation
Ascending
```

##### `Descending`

```foundation
Descending
```

### `SorterChange`

GtkSorterChange.

```foundation
enum SorterChange
```

#### Variants

##### `Different`

```foundation
Different
```

##### `Inverted`

```foundation
Inverted
```

##### `LessStrict`

```foundation
LessStrict
```

##### `MoreStrict`

```foundation
MoreStrict
```

### `SorterOrder`

GtkSorterOrder.

```foundation
enum SorterOrder
```

#### Variants

##### `Partial`

```foundation
Partial
```

##### `None`

```foundation
None
```

##### `Total`

```foundation
Total
```

### `SpinButtonUpdatePolicy`

GtkSpinButtonUpdatePolicy.

```foundation
enum SpinButtonUpdatePolicy
```

#### Variants

##### `Always`

```foundation
Always
```

##### `IfValid`

```foundation
IfValid
```

### `SpinType`

GtkSpinType.

```foundation
enum SpinType
```

#### Variants

##### `StepForward`

```foundation
StepForward
```

##### `StepBackward`

```foundation
StepBackward
```

##### `PageForward`

```foundation
PageForward
```

##### `PageBackward`

```foundation
PageBackward
```

##### `Home`

```foundation
Home
```

##### `End`

```foundation
End
```

##### `UserDefined`

```foundation
UserDefined
```

### `StackTransitionType`

```foundation
enum StackTransitionType
```

#### Variants

##### `None`

```foundation
None
```

##### `Crossfade`

```foundation
Crossfade
```

##### `SlideRight`

```foundation
SlideRight
```

##### `SlideLeft`

```foundation
SlideLeft
```

##### `SlideUp`

```foundation
SlideUp
```

##### `SlideDown`

```foundation
SlideDown
```

##### `SlideLeftRight`

```foundation
SlideLeftRight
```

##### `SlideUpDown`

```foundation
SlideUpDown
```

##### `OverUp`

```foundation
OverUp
```

##### `OverDown`

```foundation
OverDown
```

##### `OverLeft`

```foundation
OverLeft
```

##### `OverRight`

```foundation
OverRight
```

##### `UnderUp`

```foundation
UnderUp
```

##### `UnderDown`

```foundation
UnderDown
```

##### `UnderLeft`

```foundation
UnderLeft
```

##### `UnderRight`

```foundation
UnderRight
```

##### `OverUpDown`

```foundation
OverUpDown
```

##### `OverDownUp`

```foundation
OverDownUp
```

##### `OverLeftRight`

```foundation
OverLeftRight
```

##### `OverRightLeft`

```foundation
OverRightLeft
```

##### `RotateLeft`

```foundation
RotateLeft
```

##### `RotateRight`

```foundation
RotateRight
```

##### `RotateLeftRight`

```foundation
RotateLeftRight
```

### `StringFilterMatchMode`

GtkStringFilterMatchMode.

```foundation
enum StringFilterMatchMode
```

#### Variants

##### `Exact`

```foundation
Exact
```

##### `Substring`

```foundation
Substring
```

##### `Prefix`

```foundation
Prefix
```

### `SubpixelLayout`

wl_output.subpixel, as GdkSubpixelLayout.

```foundation
enum SubpixelLayout
```

#### Variants

##### `Unknown`

```foundation
Unknown
```

##### `None`

```foundation
None
```

##### `HorizontalRgb`

```foundation
HorizontalRgb
```

##### `HorizontalBgr`

```foundation
HorizontalBgr
```

##### `VerticalRgb`

```foundation
VerticalRgb
```

##### `VerticalBgr`

```foundation
VerticalBgr
```

### `SurfaceFormat`

cairo_format_t.

```foundation
enum SurfaceFormat
```

#### Variants

##### `Argb32`

```foundation
Argb32
```

##### `Rgb24`

```foundation
Rgb24
```

##### `A8`

```foundation
A8
```

### `TabStopAlignment`

PangoTabAlign.

```foundation
enum TabStopAlignment
```

#### Variants

##### `Left`

```foundation
Left
```

##### `Center`

```foundation
Center
```

##### `Right`

```foundation
Right
```

##### `Decimal`

```foundation
Decimal
```

### `TextAttr`

```foundation
enum TextAttr
```

#### Variants

##### `FontDesc`

```foundation
FontDesc(String)
```

##### `Family`

```foundation
Family(String)
```

##### `Style`

```foundation
Style(String)
```

##### `Variant`

```foundation
Variant(String)
```

##### `Stretch`

```foundation
Stretch(String)
```

##### `Underline`

```foundation
Underline(String)
```

##### `Overline`

```foundation
Overline(String)
```

##### `Gravity`

```foundation
Gravity(String)
```

##### `GravityHint`

```foundation
GravityHint(String)
```

##### `TextTransform`

```foundation
TextTransform(String)
```

##### `FontScale`

```foundation
FontScale(String)
```

##### `Language`

```foundation
Language(String)
```

##### `FontFeatures`

```foundation
FontFeatures(String)
```

##### `Weight`

```foundation
Weight(u32)
```

##### `ForegroundAlpha`

```foundation
ForegroundAlpha(u32)
```

##### `BackgroundAlpha`

```foundation
BackgroundAlpha(u32)
```

##### `Show`

```foundation
Show(u32)
```

##### `Size`

```foundation
Size(i64)
```

##### `AbsoluteSize`

```foundation
AbsoluteSize(i64)
```

##### `Rise`

```foundation
Rise(i64)
```

##### `BaselineShift`

```foundation
BaselineShift(i64)
```

##### `LetterSpacing`

```foundation
LetterSpacing(i64)
```

##### `AbsoluteLineHeight`

```foundation
AbsoluteLineHeight(i64)
```

##### `Scale`

```foundation
Scale(f64)
```

##### `LineHeight`

```foundation
LineHeight(f64)
```

##### `Strikethrough`

```foundation
Strikethrough(bool)
```

##### `Fallback`

```foundation
Fallback(bool)
```

##### `AllowBreaks`

```foundation
AllowBreaks(bool)
```

##### `InsertHyphens`

```foundation
InsertHyphens(bool)
```

##### `Word`

```foundation
Word(bool)
```

##### `Sentence`

```foundation
Sentence(bool)
```

##### `Foreground`

```foundation
Foreground([3]u32)
```

##### `Background`

```foundation
Background([3]u32)
```

##### `UnderlineColor`

```foundation
UnderlineColor([3]u32)
```

##### `OverlineColor`

```foundation
OverlineColor([3]u32)
```

##### `StrikethroughColor`

```foundation
StrikethroughColor([3]u32)
```

##### `Shape`

The ink and logical rectangles of a shape: x, y, width and height in pango units, from the baseline.

```foundation
Shape([8]i64)
```

### `TextDirection`

```foundation
enum TextDirection
```

#### Variants

##### `None`

```foundation
None
```

##### `Ltr`

```foundation
Ltr
```

##### `Rtl`

```foundation
Rtl
```

### `TextViewLayer`

GtkTextViewLayer: what is drawn under the text and what is drawn over it.

```foundation
enum TextViewLayer
```

#### Variants

##### `BelowText`

```foundation
BelowText
```

##### `AboveText`

```foundation
AboveText
```

### `TextWindowType`

GtkTextWindowType.

```foundation
enum TextWindowType
```

#### Variants

##### `Widget`

```foundation
Widget
```

##### `Text`

```foundation
Text
```

##### `Left`

```foundation
Left
```

##### `Right`

```foundation
Right
```

##### `Top`

```foundation
Top
```

##### `Bottom`

```foundation
Bottom
```

### `ThemeColorMode`

How an application picks between the light and dark look.

```foundation
enum ThemeColorMode
```

#### Variants

##### `Dual`

```foundation
Dual
```

##### `Light`

```foundation
Light
```

##### `Dark`

```foundation
Dark
```

### `TouchpadPhase`

GdkTouchpadGesturePhase.

```foundation
enum TouchpadPhase
```

#### Variants

##### `Begin`

```foundation
Begin
```

##### `Update`

```foundation
Update
```

##### `End`

```foundation
End
```

##### `Cancel`

```foundation
Cancel
```

### `WindowGravity`

GtkWindowGravity, including the anchors that follow the widget's text direction.

```foundation
enum WindowGravity
```

#### Variants

##### `TopLeft`

```foundation
TopLeft
```

##### `Top`

```foundation
Top
```

##### `TopRight`

```foundation
TopRight
```

##### `Left`

```foundation
Left
```

##### `Center`

```foundation
Center
```

##### `Right`

```foundation
Right
```

##### `BottomLeft`

```foundation
BottomLeft
```

##### `Bottom`

```foundation
Bottom
```

##### `BottomRight`

```foundation
BottomRight
```

##### `TopStart`

```foundation
TopStart
```

##### `TopEnd`

```foundation
TopEnd
```

##### `Start`

```foundation
Start
```

##### `End`

```foundation
End
```

##### `BottomStart`

```foundation
BottomStart
```

##### `BottomEnd`

```foundation
BottomEnd
```

### `WrapMode`

GtkWrapMode.

```foundation
enum WrapMode
```

#### Variants

##### `None`

```foundation
None
```

##### `Char`

```foundation
Char
```

##### `Word`

```foundation
Word
```

##### `WordChar`

```foundation
WordChar
```

## Functions

### `AcceleratorGetDefaultModMask`

gtk_accelerator_get_default_mod_mask.

```foundation
fn AcceleratorGetDefaultModMask() u32
```

### `AcceleratorGetLabel`

gtk_accelerator_get_label.

```foundation
fn AcceleratorGetLabel(acceleratorKey u32, acceleratorMods u32) String
```

### `AcceleratorName`

gtk_accelerator_name.

```foundation
fn AcceleratorName(acceleratorKey u32, acceleratorMods u32) String
```

### `AcceleratorParse`

gtk_accelerator_parse.

```foundation
fn AcceleratorParse(accelerator String) Option<AcceleratorParseResult>
```

### `AcceleratorValid`

gtk_accelerator_valid.

```foundation
fn AcceleratorValid(keyval u32, modifiers u32) bool
```

### `AccessibleAnnouncementPriorityFrom`

```foundation
fn AccessibleAnnouncementPriorityFrom(value i32) AccessibleAnnouncementPriority
```

### `AccessibleAnnouncementPriorityValue`

```foundation
fn AccessibleAnnouncementPriorityValue(value AccessibleAnnouncementPriority) i32
```

### `AccessibleAutocompleteFrom`

```foundation
fn AccessibleAutocompleteFrom(value i32) AccessibleAutocomplete
```

### `AccessibleAutocompleteValue`

```foundation
fn AccessibleAutocompleteValue(value AccessibleAutocomplete) i32
```

### `AccessibleBoolean`

gtk_boolean_accessible_value_new.

```foundation
fn AccessibleBoolean(value bool) AccessibleValue
```

### `AccessibleDesktop`

atspi_get_desktop(0) on the accessibility bus.

```foundation
fn AccessibleDesktop(callTimeoutMs i32, startupTimeoutMs i32) Option<RemoteAccessible>
```

### `AccessibleInteger`

gtk_int_accessible_value_new.

```foundation
fn AccessibleInteger(value i32) AccessibleValue
```

### `AccessibleInvalidStateFrom`

```foundation
fn AccessibleInvalidStateFrom(value i32) AccessibleInvalidState
```

### `AccessibleInvalidStateValue`

```foundation
fn AccessibleInvalidStateValue(value AccessibleInvalidState) i32
```

### `AccessibleNumber`

gtk_number_accessible_value_new.

```foundation
fn AccessibleNumber(value f64) AccessibleValue
```

### `AccessiblePropertyFrom`

```foundation
fn AccessiblePropertyFrom(value i32) AccessibleProperty
```

### `AccessiblePropertyValue`

```foundation
fn AccessiblePropertyValue(value AccessibleProperty) i32
```

### `AccessibleRelationFrom`

```foundation
fn AccessibleRelationFrom(value i32) AccessibleRelation
```

### `AccessibleRelationValue`

```foundation
fn AccessibleRelationValue(value AccessibleRelation) i32
```

### `AccessibleRoleFrom`

```foundation
fn AccessibleRoleFrom(value i32) AccessibleRole
```

### `AccessibleRoleValue`

```foundation
fn AccessibleRoleValue(value AccessibleRole) i32
```

### `AccessibleSortFrom`

```foundation
fn AccessibleSortFrom(value i32) AccessibleSort
```

### `AccessibleSortValue`

```foundation
fn AccessibleSortValue(value AccessibleSort) i32
```

### `AccessibleStateFrom`

```foundation
fn AccessibleStateFrom(value i32) AccessibleState
```

### `AccessibleStateValue`

```foundation
fn AccessibleStateValue(value AccessibleState) i32
```

### `AccessibleString`

gtk_string_accessible_value_new.

```foundation
fn AccessibleString(value String) AccessibleValue
```

### `AccessibleTextContentChangeFrom`

```foundation
fn AccessibleTextContentChangeFrom(value i32) AccessibleTextContentChange
```

### `AccessibleTextContentChangeValue`

```foundation
fn AccessibleTextContentChangeValue(value AccessibleTextContentChange) i32
```

### `AccessibleTextGranularityFrom`

```foundation
fn AccessibleTextGranularityFrom(value i32) AccessibleTextGranularity
```

### `AccessibleTextGranularityValue`

```foundation
fn AccessibleTextGranularityValue(value AccessibleTextGranularity) i32
```

### `AccessibleToken`

A token value: the enum value of invalid, autocomplete, orientation or sort.

```foundation
fn AccessibleToken(value i32) AccessibleValue
```

### `AccessibleTristateFrom`

```foundation
fn AccessibleTristateFrom(value i32) AccessibleTristate
```

### `AccessibleTristateOf`

gtk_tristate_accessible_value_new.

```foundation
fn AccessibleTristateOf(value AccessibleTristate) AccessibleValue
```

### `AccessibleTristateValue`

```foundation
fn AccessibleTristateValue(value AccessibleTristate) i32
```

### `AccessibleUndefined`

gtk_undefined_accessible_value_new.

```foundation
fn AccessibleUndefined() AccessibleValue
```

### `ActionPrintDetailedName`

g_action_print_detailed_name: name, name::target for a valid string target, or name(target) in GVariant text.

```foundation
fn ActionPrintDetailedName(name String, target Option<gvariant.Variant>) String
```

### `ActivateActionGet`

gtk_activate_action_get.

```foundation
fn ActivateActionGet() ShortcutAction
```

### `AddChildWatch`

g_child_watch_add_full: callback runs once with the pid and its wait status after the child ends.

```foundation
fn AddChildWatch(priority i32, pid i32, $callback fn(i32, i32) void) u32
```

### `AddFd`

g_unix_fd_add_full: callback runs with the ready conditions (the GIOCondition bits, as poll reports them) each time
fd is ready for one of events, until it returns false or the source is removed.

```foundation
fn AddFd(priority i32, fd i32, events u32, $callback fn(u32) bool) u32
```

### `AddFontFile`

pango_font_map_add_font_file on the default font map: from now on the program finds the fonts of a file by
their family, as if they were installed; false when the file has none.

```foundation
fn AddFontFile(path String) bool
```

### `AddIdle`

g_idle_add_full: callback runs on each iteration in which no source of a more urgent priority is ready.

```foundation
fn AddIdle(priority i32, $callback fn() bool) u32
```

### `AddTickCallback`

```foundation
fn AddTickCallback(widget Widget, $callback fn(FrameClock) bool) u32
```

### `AddTimeout`

g_timeout_add_full.

```foundation
fn AddTimeout(priority i32, milliseconds u32, $callback fn() bool) u32
```

### `AddTimeoutSeconds`

g_timeout_add_seconds_full: whole seconds, due on a second boundary so that the wakeups of several
sources coalesce.

```foundation
fn AddTimeoutSeconds(priority i32, seconds u32, $callback fn() bool) u32
```

### `AlignValue`

```foundation
fn AlignValue(alignment Align) i32
```

### `Allocate`

```foundation
fn Allocate(widget Widget, width i32, height i32, baseline i32, transform Transform) void
```

### `AppendBorder`

Appends a border whose sides may differ in color; corners split along their diagonal as GSK does.

```foundation
fn AppendBorder(&nodes arena<GpuNode>, box RoundedBox, widths [4]f32, colors [4]Rgba, clip NodeClip) void
```

### `AppendCssBackground`

gtk_css_style_snapshot_background: outset shadows, the color under the image layers drawn last to first, inset shadows.

```foundation
fn AppendCssBackground(&state UiState, &nodes arena<GpuNode>, &scene snapshotScene, &style cssStyle, &boxes cssBoxes, clip NodeClip) void
```

### `AppendCssBorder`

The border of a node, in the style of each side.

```foundation
fn AppendCssBorder(&state UiState, &nodes arena<GpuNode>, &scene snapshotScene, &style cssStyle, &boxes cssBoxes, clip NodeClip) void
```

### `AppendCssOutline`

The outline drawn outside the border box at outline-offset.

```foundation
fn AppendCssOutline(&state UiState, &nodes arena<GpuNode>, &scene snapshotScene, &style cssStyle, &boxes cssBoxes, clip NodeClip) void
```

### `ApplicationBusAvailable`

Whether the UI's application session bus can be shared by libraries.

```foundation
fn ApplicationBusAvailable() bool
```

### `ApplicationBusChildNodes`

Adds to nodes the child nodes the application itself exports below path: its windows and its menus, each once.

```foundation
fn ApplicationBusChildNodes(path String, nodes String) String
```

### `ApplicationBusClaimPath`

Routes method calls on path to the library inbox; claims nest, one release per claim.

```foundation
fn ApplicationBusClaimPath(path String) void
```

### `ApplicationBusEventCall`

The event kind of a method call.

```foundation
fn ApplicationBusEventCall() u8
```

### `ApplicationBusEventError`

The event kind of an error reply.

```foundation
fn ApplicationBusEventError() u8
```

### `ApplicationBusEventReturn`

The event kind of a successful reply.

```foundation
fn ApplicationBusEventReturn() u8
```

### `ApplicationBusEventSignal`

The event kind of a signal.

```foundation
fn ApplicationBusEventSignal() u8
```

### `ApplicationBusInterfaces`

The description of the interfaces the application itself exports on path, for a library that answers Introspect there.

```foundation
fn ApplicationBusInterfaces(path String) String
```

### `ApplicationBusReleasePath`

Gives back one claim of path.

```foundation
fn ApplicationBusReleasePath(path String) void
```

### `ApplicationBusSend`

Sends one message a library built on the application's session connection.

```foundation
fn ApplicationBusSend($message own dbus.Message) Result<u32, String>
```

### `ApplicationBusSetInbox`

Hands the library sharing the connection every reply and signal, and the calls on its paths.

```foundation
fn ApplicationBusSetInbox($inbox Sender<ApplicationBusEvent>) void
```

### `ApplicationBusUniqueName`

The unique name of the application's session connection.

```foundation
fn ApplicationBusUniqueName() String
```

### `ApplicationFlagsAllowReplacement`

G_APPLICATION_ALLOW_REPLACEMENT.

```foundation
fn ApplicationFlagsAllowReplacement() u32
```

### `ApplicationFlagsCanOverrideAppId`

G_APPLICATION_CAN_OVERRIDE_APP_ID.

```foundation
fn ApplicationFlagsCanOverrideAppId() u32
```

### `ApplicationFlagsDefaultFlags`

G_APPLICATION_DEFAULT_FLAGS.

```foundation
fn ApplicationFlagsDefaultFlags() u32
```

### `ApplicationFlagsHandlesCommandLine`

G_APPLICATION_HANDLES_COMMAND_LINE.

```foundation
fn ApplicationFlagsHandlesCommandLine() u32
```

### `ApplicationFlagsHandlesOpen`

G_APPLICATION_HANDLES_OPEN.

```foundation
fn ApplicationFlagsHandlesOpen() u32
```

### `ApplicationFlagsIsLauncher`

G_APPLICATION_IS_LAUNCHER.

```foundation
fn ApplicationFlagsIsLauncher() u32
```

### `ApplicationFlagsIsService`

G_APPLICATION_IS_SERVICE.

```foundation
fn ApplicationFlagsIsService() u32
```

### `ApplicationFlagsNonUnique`

G_APPLICATION_NON_UNIQUE.

```foundation
fn ApplicationFlagsNonUnique() u32
```

### `ApplicationFlagsReplace`

G_APPLICATION_REPLACE.

```foundation
fn ApplicationFlagsReplace() u32
```

### `ApplicationFlagsSendEnvironment`

G_APPLICATION_SEND_ENVIRONMENT.

```foundation
fn ApplicationFlagsSendEnvironment() u32
```

### `ApplicationGetDefault`

gtk_application_new: an invalid id is treated as none.
g_application_get_default: the application of this UI thread once created.

```foundation
fn ApplicationGetDefault() Option<Application>
```

### `ApplicationIdIsValid`

g_application_id_is_valid.

```foundation
fn ApplicationIdIsValid(identifier String) bool
```

### `ApplicationInhibitFlagsIdle`

GTK_APPLICATION_INHIBIT_IDLE.

```foundation
fn ApplicationInhibitFlagsIdle() u32
```

### `ApplicationInhibitFlagsLogout`

GTK_APPLICATION_INHIBIT_LOGOUT.

```foundation
fn ApplicationInhibitFlagsLogout() u32
```

### `ApplicationInhibitFlagsSuspend`

GTK_APPLICATION_INHIBIT_SUSPEND.

```foundation
fn ApplicationInhibitFlagsSuspend() u32
```

### `ApplicationInhibitFlagsSwitch`

GTK_APPLICATION_INHIBIT_SWITCH.

```foundation
fn ApplicationInhibitFlagsSwitch() u32
```

### `ApplicationWindowType`

The type of ApplicationWindow.

```foundation
fn ApplicationWindowType() usize
```

### `AsPicture`

Returns a widget as a picture when it is one.

```foundation
fn AsPicture(widget Widget) Option<Picture>
```

### `AtlasBytes`

```foundation
fn AtlasBytes() i32
```

### `AtlasSize`

```foundation
fn AtlasSize() i32
```

### `BeforeEnd`

Keeps a call that EndProcess makes on this thread before the program ends, such as waiting for a file that
another thread still writes.

```foundation
fn BeforeEnd($call fn() void) void
```

### `BorderBox`

```foundation
fn BorderBox(widget Widget) WidgetBorderBox
```

### `BorderNode`

A border node of one color; widths are top, right, bottom, left.

```foundation
fn BorderNode(box RoundedBox, widths [4]f32, color Rgba, clip NodeClip) GpuNode
```

### `BoxType`

```foundation
fn BoxType() usize
```

### `ButtonType`

```foundation
fn ButtonType() usize
```

### `CalendarOf`

GTK_CALENDAR: the calendar behind a widget handle, when it is one.

```foundation
fn CalendarOf(widget Widget) Option<Calendar>
```

### `CalendarType`

```foundation
fn CalendarType() usize
```

### `CancelBackendTimeout`

g_source_remove for a timer armed by ScheduleBackendTimeout.

```foundation
fn CancelBackendTimeout(source u32) void
```

### `CanvasStatusText`

cairo_status_to_string for the states a surface can be in.

```foundation
fn CanvasStatusText(status i32) String
```

### `CenterBoxType`

```foundation
fn CenterBoxType() usize
```

### `CheckButtonOf`

The check button behind a widget handle, when it is one.

```foundation
fn CheckButtonOf(widget Widget) Option<CheckButton>
```

### `CheckButtonType`

```foundation
fn CheckButtonType() usize
```

### `ChooseApplication`

Opens the modal GtkAppChooserDialog and delivers the selected application on acceptance.

```foundation
fn ChooseApplication(parent IsWindow, kind String, $chosen fn(Option<gio.AppInfo>) void) void
```

### `CloseLoop`

Closes the display and the session bus that Init opened and an application left open; a program calls it
as its last use of the UI, while the values of the UI thread are still there.

```foundation
fn CloseLoop() void
```

### `CloseVulkan`

gdk_vulkan_context_dispose with the display's device: a closed surface gives back everything its
renderer made; the device and the pipelines of the process stay.

```foundation
fn CloseVulkan(&renderer VulkanRenderer) void
```

### `ColorChooserDialogType`

```foundation
fn ColorChooserDialogType() usize
```

### `ColorChooserWidgetType`

```foundation
fn ColorChooserWidgetType() usize
```

### `ColorDialogButtonOf`

GTK_COLOR_DIALOG_BUTTON: the color dialog button behind a widget handle, when it is one.

```foundation
fn ColorDialogButtonOf(widget Widget) Option<ColorDialogButton>
```

### `ColorDialogButtonType`

```foundation
fn ColorDialogButtonType() usize
```

### `ColorDialogType`

```foundation
fn ColorDialogType() usize
```

### `ColorMatrixGroupNode`

An offscreen group drawn through a color matrix as gsk_color_matrix_node_draw applies it with cairo: rows are
graphene's row-vector matrix, offset is added after, each pixel unpremultiplied first and quantized to 8 bits after.

```foundation
fn ColorMatrixGroupNode(x f32, y f32, width f32, height f32, pixelWidth f32, pixelHeight f32, rows [16]f32, offset [4]f32, group u64) GpuNode
```

### `ColorNode`

A rounded color node: background-color under border-radius.

```foundation
fn ColorNode(box RoundedBox, color Rgba, clip NodeClip) GpuNode
```

### `ColumnViewColumnOf`

The column behind an item of a column view's GetColumns list, when it is a live column.

```foundation
fn ColumnViewColumnOf(item ModelItem) Option<ColumnViewColumn>
```

### `ColumnViewColumnType`

```foundation
fn ColumnViewColumnType() usize
```

### `ColumnViewOf`

The columnview behind a widget handle, when it is one.

```foundation
fn ColumnViewOf(widget Widget) Option<ColumnView>
```

### `ColumnViewSorterOf`

The column view sorter handle for a sorter when it is one.

```foundation
fn ColumnViewSorterOf(sorter IsSorter) Option<ColumnViewSorter>
```

### `ColumnViewSorterType`

```foundation
fn ColumnViewSorterType() usize
```

### `ColumnViewType`

```foundation
fn ColumnViewType() usize
```

### `ComputeBounds`

```foundation
fn ComputeBounds(widget Widget, target Widget) Option<WidgetBounds>
```

### `ConnectGestureCancel`

Connects the sequence cancellation handler without retaining the sequence.

```foundation
fn ConnectGestureCancel(gesture Gesture, $handler fn() void) SignalHandler
```

### `ContentFormatsForGtype`

gdk_content_formats_new_for_gtype.

```foundation
fn ContentFormatsForGtype(typeName String) ContentFormats
```

### `ContentFormatsForMimeTypes`

gdk_content_formats_new of mime types.

```foundation
fn ContentFormatsForMimeTypes(mimes [String]) ContentFormats
```

### `ContentTypeFile`

The g_type_name of G_TYPE_FILE.

```foundation
fn ContentTypeFile() String
```

### `ContentTypeFileList`

The g_type_name of GDK_TYPE_FILE_LIST.

```foundation
fn ContentTypeFileList() String
```

### `ContentTypeRgba`

```foundation
fn ContentTypeRgba() String
```

### `ContentTypeString`

The g_type_name of G_TYPE_STRING.

```foundation
fn ContentTypeString() String
```

### `ContentTypeTextBuffer`

The g_type_name of GDK_TYPE_RGBA.
The g_type_name of GTK_TYPE_TEXT_BUFFER.

```foundation
fn ContentTypeTextBuffer() String
```

### `ContentTypeTexture`

The g_type_name of GDK_TYPE_TEXTURE.

```foundation
fn ContentTypeTexture() String
```

### `ContentValueOfFile`

A G_TYPE_FILE value of a path or URI.

```foundation
fn ContentValueOfFile(file String) ContentValue
```

### `ContentValueOfFiles`

gdk_file_list_new_from_array of paths or URIs.

```foundation
fn ContentValueOfFiles(files [String]) ContentValue
```

### `ContentValueOfObject`

A value of an application type, known by its name and carried by handle; it has no serializer,
so it only travels inside the application, as a GObject of an application GType does.

```foundation
fn ContentValueOfObject(typeName String, handle u64) ContentValue
```

### `ContentValueOfRgba`

A GDK_TYPE_RGBA value.

```foundation
fn ContentValueOfRgba(color Rgba) ContentValue
```

### `ContentValueOfString`

g_value_set_string on a G_TYPE_STRING value.

```foundation
fn ContentValueOfString(value String) ContentValue
```

### `ContentValueOfTexture`

A GDK_TYPE_TEXTURE value.

```foundation
fn ContentValueOfTexture(texture Texture) ContentValue
```

### `ControllerOf`

```foundation
fn ControllerOf(item ModelItem) Option<EventControllerRef>
```

### `CreateLayout`

pango_cairo_create_layout: a layout in the context's default font, serif at 12 points.

```foundation
fn CreateLayout(canvas Canvas) Layout
```

### `Critical`

g_critical in a caller's log domain.

```foundation
fn Critical(domain String, message String) void
```

### `Debug`

g_debug in a caller's log domain, shown only when G_MESSAGES_DEBUG names the domain or "all".

```foundation
fn Debug(domain String, message String) void
```

### `DecodePicture`

Decodes a picture file held in memory, upright as its EXIF orientation asks. It may run on any thread.

```foundation
fn DecodePicture(data bytes.Bytes) Option<DecodedPicture>
```

### `DefaultSettings`

```foundation
fn DefaultSettings() Option<Settings>
```

### `DeferTask`

Keeps a task a handler spawned so that the handler can return at once: the UI loop joins it after the
handlers of the iteration ran, before it waits for the next event.

```foundation
fn DeferTask($work Task<void>) void
```

### `DialogDismissed`

Reports whether the user dismissed a dialog.

```foundation
fn DialogDismissed(problem DialogError) bool
```

### `DialogErrorMessage`

The GError message GTK attaches to each dialog error.

```foundation
fn DialogErrorMessage(problem DialogError) String
```

### `DisplayGetDefault`

```foundation
fn DisplayGetDefault() Option<Display>
```

