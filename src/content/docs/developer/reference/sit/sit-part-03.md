---
title: sit part 3 of 18
description: Public Foundation API of sit, part 3 of 18, generated from the .fn sources.
sidebar:
  order: 1.1578947368421053
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/sit).

Part 3 of 18 of the sit reference (133 declarations).

- [Package overview](/developer/reference/sit/sit/)
- [Previous part](/developer/reference/sit/sit-part-02/)
- [Next part](/developer/reference/sit/sit-part-04/)

## Types

### `SimpleAction`

GSimpleAction.

```foundation
struct SimpleAction
```

#### Methods

##### `Activate`

g_action_activate.

```foundation
fn Activate(self, parameter Option<gvariant.Variant>) void
```

##### `ChangeState`

g_action_change_state.

```foundation
fn ChangeState(self, value gvariant.Variant) void
```

##### `GetEnabled`

g_action_get_enabled.

```foundation
fn GetEnabled(self) bool
```

##### `GetName`

g_action_get_name.

```foundation
fn GetName(self) String
```

##### `GetParameterType`

g_action_get_parameter_type.

```foundation
fn GetParameterType(self) Option<String>
```

##### `GetState`

g_action_get_state.

```foundation
fn GetState(self) Option<gvariant.Variant>
```

##### `GetStateHint`

g_action_get_state_hint.

```foundation
fn GetStateHint(self) Option<gvariant.Variant>
```

##### `GetStateType`

g_action_get_state_type.

```foundation
fn GetStateType(self) Option<String>
```

##### `Handle`

```foundation
fn Handle(self) WidgetId
```

##### `OnActivate`

GSimpleAction::activate.

```foundation
fn OnActivate(self, $handler fn(Option<gvariant.Variant>) void) Subscription
```

##### `OnChangeState`

GSimpleAction::change-state, with the requested state.

```foundation
fn OnChangeState(self, $handler fn(Option<gvariant.Variant>) void) Subscription
```

##### `OnEnabledNotify`

notify::enabled.

```foundation
fn OnEnabledNotify(self, $handler fn() void) Subscription
```

##### `OnStateNotify`

notify::state.

```foundation
fn OnStateNotify(self, $handler fn() void) Subscription
```

##### `SetEnabled`

g_simple_action_set_enabled.

```foundation
fn SetEnabled(self, enabled bool) void
```

##### `SetState`

g_simple_action_set_state.

```foundation
fn SetState(self, value gvariant.Variant) void
```

##### `SetStateHint`

g_simple_action_set_state_hint.

```foundation
fn SetStateHint(self, hint Option<gvariant.Variant>) void
```

### `SingleSelection`

GtkSingleSelection.

```foundation
struct SingleSelection
```

Implements: `IsSelectionModel`.

#### Methods

##### `GetAutoselect`

```foundation
fn GetAutoselect(self) bool
```

##### `GetCanUnselect`

```foundation
fn GetCanUnselect(self) bool
```

##### `GetModel`

```foundation
fn GetModel(self) Option<ListModel>
```

##### `GetSelected`

```foundation
fn GetSelected(self) u32
```

##### `GetSelectedItem`

gtk_single_selection_get_selected_item.

```foundation
fn GetSelectedItem(self) Option<ModelItem>
```

##### `ModelHandle`

```foundation
fn ModelHandle(self) WidgetId
```

##### `OnSelectedNotify`

notify::selected and notify::selected-item.

```foundation
fn OnSelectedNotify(self, $handler fn() void) Subscription
```

##### `SetAutoselect`

gtk_single_selection_set_autoselect.

```foundation
fn SetAutoselect(self, autoselect bool) void
```

##### `SetCanUnselect`

gtk_single_selection_set_can_unselect.

```foundation
fn SetCanUnselect(self, canUnselect bool) void
```

##### `SetModel`

gtk_single_selection_set_model.

```foundation
fn SetModel(self, model IsListModel) void
```

##### `SetSelected`

gtk_single_selection_set_selected.

```foundation
fn SetSelected(self, position u32) void
```

##### `UnsetModel`

```foundation
fn UnsetModel(self) void
```

### `SizeGroup`

GtkSizeGroup: widgets that ask for the same size. Copies name the same group.

```foundation
struct SizeGroup
```

#### Methods

##### `AddWidget`

gtk_size_group_add_widget.

```foundation
fn AddWidget(self, widget Widget) void
```

##### `Release`

Gives the group back and lets go of the widgets still in it.

```foundation
fn Release(self) void
```

##### `RemoveWidget`

gtk_size_group_remove_widget.

```foundation
fn RemoveWidget(self, widget Widget) void
```

### `Snapshot`

A GtkSnapshot handed to a custom widget's draw callback. Coordinates are in the widget's content box; the calls
are recorded and become render nodes when the window's frame is built.

```foundation
struct Snapshot
```

#### Methods

##### `AppendBorder`

gtk_snapshot_append_border with one radius: widths and colors top, right, bottom, left.

```foundation
fn AppendBorder(self, x f64, y f64, width f64, height f64, radius f64, widths [4]f64, colors [4]Rgba) void
```

##### `AppendCairo`

gtk_snapshot_append_cairo: draw paints, in snapshot coordinates, a surface covering x, y, width, height
at the window's scale; the node keeps the result as its texture.

```foundation
fn AppendCairo(self, x f64, y f64, width f64, height f64, draw fn(Canvas) void) void
```

##### `AppendChild`

gtk_widget_snapshot_child.

```foundation
fn AppendChild(self, child Widget) void
```

##### `AppendChildren`

gtk_widget_snapshot_child for every child, in order.

```foundation
fn AppendChildren(self) void
```

##### `AppendColor`

gtk_snapshot_append_color.

```foundation
fn AppendColor(self, color Rgba, x f64, y f64, width f64, height f64) void
```

##### `AppendConicGradient`

gtk_snapshot_append_conic_gradient: rotation in degrees clockwise from the top.

```foundation
fn AppendConicGradient(self, x f64, y f64, width f64, height f64, centerX f64, centerY f64, angle f64, stops collections.Vec<GradientStop>) void
```

##### `AppendFill`

gtk_snapshot_append_fill: the path filled with color, rasterized over its bounds.

```foundation
fn AppendFill(self, path Path, rule FillRule, color Rgba) void
```

##### `AppendGlass`

sit_snapshot_append_glass inside the custom widget snapshot.

```foundation
fn AppendGlass(self, x f64, y f64, width f64, height f64, radius f64, glass Glass) void
```

##### `AppendInsetShadow`

gtk_snapshot_append_inset_shadow.

```foundation
fn AppendInsetShadow(self, x f64, y f64, width f64, height f64, radius f64, color Rgba, dx f64, dy f64, spread f64, blur f64) void
```

##### `AppendLinearGradient`

gtk_snapshot_append_linear_gradient.

```foundation
fn AppendLinearGradient(self, x f64, y f64, width f64, height f64, fromX f64, fromY f64, toX f64, toY f64, stops collections.Vec<GradientStop>) void
```

##### `AppendOutsetShadow`

gtk_snapshot_append_outset_shadow.

```foundation
fn AppendOutsetShadow(self, x f64, y f64, width f64, height f64, radius f64, color Rgba, dx f64, dy f64, spread f64, blur f64) void
```

##### `AppendPaintable`

gdk_paintable_snapshot at the origin.

```foundation
fn AppendPaintable(self, paintable IsPaintable, width f64, height f64) void
```

##### `AppendRadialGradient`

gtk_snapshot_append_radial_gradient.

```foundation
fn AppendRadialGradient(self, x f64, y f64, width f64, height f64, centerX f64, centerY f64, radiusX f64, radiusY f64, start f64, end f64, stops collections.Vec<GradientStop>) void
```

##### `AppendRepeatingLinearGradient`

gtk_snapshot_append_repeating_linear_gradient.

```foundation
fn AppendRepeatingLinearGradient(self, x f64, y f64, width f64, height f64, fromX f64, fromY f64, toX f64, toY f64, stops collections.Vec<GradientStop>) void
```

##### `AppendRepeatingRadialGradient`

gtk_snapshot_append_repeating_radial_gradient.

```foundation
fn AppendRepeatingRadialGradient(self, x f64, y f64, width f64, height f64, centerX f64, centerY f64, radiusX f64, radiusY f64, start f64, end f64, stops collections.Vec<GradientStop>) void
```

##### `AppendScaledTexture`

gtk_snapshot_append_scaled_texture.

```foundation
fn AppendScaledTexture(self, texture Texture, filter CanvasFilter, x f64, y f64, width f64, height f64) void
```

##### `AppendStroke`

gtk_snapshot_append_stroke: the path stroked with color, rasterized over its stroke bounds.

```foundation
fn AppendStroke(self, path Path, stroke Stroke, color Rgba) void
```

##### `AppendTextGrid`

Draws one line of text with every character advance pixels after the one before, as terminals and tables of
codes do; an advance of zero keeps the advances of the font. The text starts at x and stands on baseline.

```foundation
fn AppendTextGrid(self, value String, font FontDescription, advance f64, color Rgba, x f64, baseline f64) void
```

##### `Pop`

gtk_snapshot_pop.

```foundation
fn Pop(self) void
```

##### `PushBlur`

gtk_snapshot_push_blur.

```foundation
fn PushBlur(self, radius f64) void
```

##### `PushClip`

gtk_snapshot_push_clip.

```foundation
fn PushClip(self, x f64, y f64, width f64, height f64) void
```

##### `PushColorMatrix`

gtk_snapshot_push_color_matrix: matrix in graphene's row order, offset added after it.

```foundation
fn PushColorMatrix(self, matrix [16]f64, offset [4]f64) void
```

##### `PushMask`

gtk_snapshot_push_mask: the first Pop ends the mask, the second ends the source.

```foundation
fn PushMask(self, mode MaskMode) void
```

##### `PushOpacity`

gtk_snapshot_push_opacity.

```foundation
fn PushOpacity(self, opacity f64) void
```

##### `PushRoundedClip`

gtk_snapshot_push_rounded_clip with one radius on every corner.

```foundation
fn PushRoundedClip(self, x f64, y f64, width f64, height f64, radius f64) void
```

##### `PushRoundedClipCorners`

gtk_snapshot_push_rounded_clip: corner radii top-left, top-right, bottom-right, bottom-left.

```foundation
fn PushRoundedClipCorners(self, x f64, y f64, width f64, height f64, widths [4]f64, heights [4]f64) void
```

##### `Restore`

gtk_snapshot_restore.

```foundation
fn Restore(self) void
```

##### `Rotate`

gtk_snapshot_rotate: degrees clockwise.

```foundation
fn Rotate(self, degrees f64) void
```

##### `Save`

gtk_snapshot_save.

```foundation
fn Save(self) void
```

##### `Scale`

gtk_snapshot_scale.

```foundation
fn Scale(self, x f64, y f64) void
```

##### `ToNode`

gtk_snapshot_to_node; seals a standalone snapshot.

```foundation
fn ToNode(self) Option<own RenderNode>
```

##### `ToPaintable`

gtk_snapshot_to_paintable; seals a standalone snapshot into a paintable of the given intrinsic size,
or of the size of what was drawn when a side is not positive.

```foundation
fn ToPaintable(self, width f64, height f64) Paintable
```

##### `Translate`

gtk_snapshot_translate.

```foundation
fn Translate(self, x f64, y f64) void
```

##### `Unowned`

A handle to the same snapshot that does not own its recording, for wrappers that keep it past one call.

```foundation
fn Unowned(self) Snapshot
```

### `SortListModel`

GtkSortListModel.

```foundation
struct SortListModel
```

Implements: `IsListModel`.

#### Methods

##### `GetModel`

```foundation
fn GetModel(self) Option<ListModel>
```

##### `GetSorter`

```foundation
fn GetSorter(self) Option<Sorter>
```

##### `ModelHandle`

```foundation
fn ModelHandle(self) WidgetId
```

##### `SetModel`

gtk_sort_list_model_set_model.

```foundation
fn SetModel(self, model IsListModel) void
```

##### `SetSorter`

gtk_sort_list_model_set_sorter.

```foundation
fn SetSorter(self, sorter IsSorter) void
```

##### `UnsetSorter`

```foundation
fn UnsetSorter(self) void
```

### `Sorter`

A GtkSorter.

```foundation
struct Sorter
```

Implements: `IsSorter`.

#### Methods

##### `SorterHandle`

```foundation
fn SorterHandle(self) WidgetId
```

### `SpinButton`

GtkSpinButton: a numeric entry with step buttons, driven by an adjustment.

```foundation
struct SpinButton
```

Implements: `Widget`, `Editable`.

#### Methods

##### `Configure`

gtk_spin_button_configure.

```foundation
fn Configure(self, adjustment Adjustment, climbRate f64, digits u32) void
```

##### `GetActivatesDefault`

```foundation
fn GetActivatesDefault(self) bool
```

##### `GetAdjustment`

```foundation
fn GetAdjustment(self) Adjustment
```

##### `GetClimbRate`

```foundation
fn GetClimbRate(self) f64
```

##### `GetDigits`

```foundation
fn GetDigits(self) u32
```

##### `GetIncrements`

```foundation
fn GetIncrements(self) SpinButtonGetIncrementsResult
```

##### `GetNumeric`

```foundation
fn GetNumeric(self) bool
```

##### `GetOrientation`

```foundation
fn GetOrientation(self) Orientation
```

##### `GetRange`

```foundation
fn GetRange(self) SpinButtonGetRangeResult
```

##### `GetSnapToTicks`

```foundation
fn GetSnapToTicks(self) bool
```

##### `GetTextWidget`

gtk_spin_button_get_text_widget.

```foundation
fn GetTextWidget(self) Text
```

##### `GetUpdatePolicy`

```foundation
fn GetUpdatePolicy(self) SpinButtonUpdatePolicy
```

##### `GetValue`

```foundation
fn GetValue(self) f64
```

##### `GetValueAsInt`

gtk_spin_button_get_value_as_int.

```foundation
fn GetValueAsInt(self) i32
```

##### `GetWrap`

```foundation
fn GetWrap(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnActivate`

::activate.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `OnChangeValue`

::change-value: a keybinding asks to move the value.

```foundation
fn OnChangeValue(self, $handler fn(ScrollType) void) Subscription
```

##### `OnOutput`

::output: a handler that shows the value itself returns true.

```foundation
fn OnOutput(self, $handler fn() bool) Subscription
```

##### `OnValueChanged`

::value-changed.

```foundation
fn OnValueChanged(self, $handler fn() void) Subscription
```

##### `OnWrapped`

::wrapped.

```foundation
fn OnWrapped(self, $handler fn() void) Subscription
```

##### `SetActivatesDefault`

```foundation
fn SetActivatesDefault(self, activatesDefault bool) void
```

##### `SetAdjustment`

```foundation
fn SetAdjustment(self, adjustment Adjustment) void
```

##### `SetClimbRate`

```foundation
fn SetClimbRate(self, climbRate f64) void
```

##### `SetDigits`

```foundation
fn SetDigits(self, digits u32) void
```

##### `SetIncrements`

gtk_spin_button_set_increments.

```foundation
fn SetIncrements(self, step f64, page f64) void
```

##### `SetNumeric`

```foundation
fn SetNumeric(self, numeric bool) void
```

##### `SetOrientation`

```foundation
fn SetOrientation(self, orientation Orientation) void
```

##### `SetRange`

gtk_spin_button_set_range.

```foundation
fn SetRange(self, min f64, max f64) void
```

##### `SetSnapToTicks`

gtk_spin_button_set_snap_to_ticks.

```foundation
fn SetSnapToTicks(self, snapToTicks bool) void
```

##### `SetUpdatePolicy`

```foundation
fn SetUpdatePolicy(self, policy SpinButtonUpdatePolicy) void
```

##### `SetValue`

```foundation
fn SetValue(self, valueValue f64) void
```

##### `SetWrap`

gtk_spin_button_set_wrap.

```foundation
fn SetWrap(self, wrap bool) void
```

##### `Spin`

```foundation
fn Spin(self, direction SpinType, increment f64) void
```

##### `Update`

```foundation
fn Update(self) void
```

### `SpinButtonGetIncrementsResult`

The increments gtk_spin_button_get_increments returns.

```foundation
struct SpinButtonGetIncrementsResult
```

#### Fields

##### `Step`

```foundation
Step f64
```

##### `Page`

```foundation
Page f64
```

### `SpinButtonGetRangeResult`

The bounds gtk_spin_button_get_range returns.

```foundation
struct SpinButtonGetRangeResult
```

#### Fields

##### `Min`

```foundation
Min f64
```

##### `Max`

```foundation
Max f64
```

### `Spinner`

GtkSpinner.

```foundation
struct Spinner
```

Implements: `Widget`, `IsSpinner`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `Stack`

SitStack: shows one of its children at a time, with an animated transition between them.

```foundation
struct Stack
```

Implements: `Widget`.

#### Methods

##### `AddChild`

```foundation
fn AddChild(self, child Widget) StackPage
```

##### `AddNamed`

```foundation
fn AddNamed(self, child Widget, name String) StackPage
```

##### `AddTitled`

```foundation
fn AddTitled(self, child Widget, name String, title String) StackPage
```

##### `GetChildByName`

```foundation
fn GetChildByName(self, name String) Option<WidgetRef>
```

##### `GetHhomogeneous`

```foundation
fn GetHhomogeneous(self) bool
```

##### `GetInterpolateSize`

```foundation
fn GetInterpolateSize(self) bool
```

##### `GetPage`

```foundation
fn GetPage(self, child Widget) StackPage
```

##### `GetPageAt`

```foundation
fn GetPageAt(self, index u32) Option<StackPage>
```

##### `GetPageCount`

```foundation
fn GetPageCount(self) u32
```

##### `GetPages`

gtk_stack_get_pages: the live page list and its visible-child selection.

```foundation
fn GetPages(self) StackPagesModel
```

##### `GetTransitionDuration`

```foundation
fn GetTransitionDuration(self) u32
```

##### `GetTransitionRunning`

```foundation
fn GetTransitionRunning(self) bool
```

##### `GetTransitionType`

```foundation
fn GetTransitionType(self) StackTransitionType
```

##### `GetVhomogeneous`

```foundation
fn GetVhomogeneous(self) bool
```

##### `GetVisibleChild`

```foundation
fn GetVisibleChild(self) Option<WidgetRef>
```

##### `GetVisibleChildName`

```foundation
fn GetVisibleChildName(self) String
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnPagesChanged`

The pages model changed: a page was added or removed.

```foundation
fn OnPagesChanged(self, $handler fn() void) Subscription
```

##### `OnTransitionRunning`

notify::transition-running.

```foundation
fn OnTransitionRunning(self, $handler fn() void) Subscription
```

##### `OnVisibleChild`

notify::visible-child.

```foundation
fn OnVisibleChild(self, $handler fn() void) Subscription
```

##### `OnVisibleChildName`

notify::visible-child-name.

```foundation
fn OnVisibleChildName(self, $handler fn() void) Subscription
```

##### `Remove`

gtk_stack_remove.

```foundation
fn Remove(self, child Widget) void
```

##### `SetHhomogeneous`

```foundation
fn SetHhomogeneous(self, hhomogeneous bool) void
```

##### `SetInterpolateSize`

gtk_stack_set_interpolate_size; on by default, so a stack sized by its page moves smoothly between sizes.

```foundation
fn SetInterpolateSize(self, interpolateSize bool) void
```

##### `SetTransitionDuration`

```foundation
fn SetTransitionDuration(self, duration u32) void
```

##### `SetTransitionType`

```foundation
fn SetTransitionType(self, transition StackTransitionType) void
```

##### `SetVhomogeneous`

```foundation
fn SetVhomogeneous(self, vhomogeneous bool) void
```

##### `SetVisibleChild`

gtk_stack_set_visible_child: a hidden child is not shown.

```foundation
fn SetVisibleChild(self, child Widget) void
```

##### `SetVisibleChildFull`

gtk_stack_set_visible_child_full.

```foundation
fn SetVisibleChildFull(self, name String, transition StackTransitionType) void
```

##### `SetVisibleChildName`

```foundation
fn SetVisibleChildName(self, name String) void
```

### `StackPage`

SitStackPage: the page a child of a stack has, with the name and title switchers show.

```foundation
struct StackPage
```

#### Methods

##### `GetChild`

```foundation
fn GetChild(self) WidgetRef
```

##### `GetIconName`

```foundation
fn GetIconName(self) String
```

##### `GetName`

```foundation
fn GetName(self) String
```

##### `GetNeedsAttention`

```foundation
fn GetNeedsAttention(self) bool
```

##### `GetTitle`

```foundation
fn GetTitle(self) String
```

##### `GetUseUnderline`

```foundation
fn GetUseUnderline(self) bool
```

##### `GetVisible`

```foundation
fn GetVisible(self) bool
```

##### `OnChanged`

Any property of the page changed.

```foundation
fn OnChanged(self, $handler fn() void) Subscription
```

##### `SetIconName`

```foundation
fn SetIconName(self, iconName String) void
```

##### `SetName`

```foundation
fn SetName(self, name String) void
```

##### `SetNeedsAttention`

```foundation
fn SetNeedsAttention(self, needsAttention bool) void
```

##### `SetTitle`

gtk_stack_page_set_title: the title is also the accessible label of the page.

```foundation
fn SetTitle(self, title String) void
```

##### `SetUseUnderline`

```foundation
fn SetUseUnderline(self, useUnderline bool) void
```

##### `SetVisible`

gtk_stack_page_set_visible.

```foundation
fn SetVisible(self, visible bool) void
```

### `StackPagesModel`

The live GtkStackPages list and selection model.

```foundation
struct StackPagesModel
```

Implements: `IsSelectionModel`.

#### Methods

##### `ModelHandle`

```foundation
fn ModelHandle(self) WidgetId
```

### `StackSwitcher`

GtkStackSwitcher: one toggle button per page of a stack, selecting the visible child.

```foundation
struct StackSwitcher
```

Implements: `Widget`, `Orientable`, `IsStackSwitcher`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `StringFilter`

GtkStringFilter.

```foundation
struct StringFilter
```

Implements: `IsFilter`.

#### Methods

##### `AsFilter`

```foundation
fn AsFilter(self) Filter
```

##### `FilterHandle`

```foundation
fn FilterHandle(self) WidgetId
```

##### `GetIgnoreCase`

```foundation
fn GetIgnoreCase(self) bool
```

##### `GetMatchMode`

```foundation
fn GetMatchMode(self) StringFilterMatchMode
```

##### `GetSearch`

```foundation
fn GetSearch(self) String
```

##### `SetExpression`

gtk_string_filter_set_expression with a closure expression.

```foundation
fn SetExpression(self, $expression fn(ModelItem) String) void
```

##### `SetIgnoreCase`

gtk_string_filter_set_ignore_case.

```foundation
fn SetIgnoreCase(self, ignoreCase bool) void
```

##### `SetItemStringExpression`

gtk_string_filter_set_expression with the string of a GtkStringObject item.

```foundation
fn SetItemStringExpression(self) void
```

##### `SetMatchMode`

gtk_string_filter_set_match_mode.

```foundation
fn SetMatchMode(self, mode StringFilterMatchMode) void
```

##### `SetSearch`

gtk_string_filter_set_search.

```foundation
fn SetSearch(self, search String) void
```

##### `UnsetExpression`

gtk_string_filter_set_expression with NULL.

```foundation
fn UnsetExpression(self) void
```

### `StringList`

GtkStringList: a list model of strings.

```foundation
struct StringList
```

Implements: `IsListModel`.

#### Methods

##### `Append`

gtk_string_list_append.

```foundation
fn Append(self, string String) void
```

##### `Find`

gtk_string_list_find: GTK_INVALID_LIST_POSITION when absent.

```foundation
fn Find(self, string String) u32
```

##### `GetString`

gtk_string_list_get_string: empty past the end, where GTK returns NULL.

```foundation
fn GetString(self, position u32) String
```

##### `GetStringObject`

The GtkStringObject at position.

```foundation
fn GetStringObject(self, position u32) Option<StringObject>
```

##### `ModelHandle`

```foundation
fn ModelHandle(self) WidgetId
```

##### `Remove`

gtk_string_list_remove.

```foundation
fn Remove(self, position u32) void
```

##### `Splice`

gtk_string_list_splice.

```foundation
fn Splice(self, position u32, nRemovals u32, additions [String]) void
```

##### `Take`

gtk_string_list_take.

```foundation
fn Take(self, string String) void
```

### `StringObject`

GtkStringObject: the item a GtkStringList holds.

```foundation
struct StringObject
```

#### Methods

##### `GetString`

gtk_string_object_get_string.

```foundation
fn GetString(self) String
```

### `Stroke`

GskStroke.

```foundation
struct Stroke
```

#### Fields

##### `LineWidth`

```foundation
LineWidth f64
```

##### `LineCap`

```foundation
LineCap LineCap
```

##### `LineJoin`

```foundation
LineJoin LineJoin
```

##### `MiterLimit`

```foundation
MiterLimit f64
```

#### Methods

##### `SetDash`

gsk_stroke_set_dash: the lengths of the dashes and of the gaps between them, in turn; none draws a plain line.

```foundation
fn SetDash(&self, dashes [f64]) void
```

##### `SetDashOffset`

gsk_stroke_set_dash_offset.

```foundation
fn SetDashOffset(&self, offset f64) void
```

##### `SetLineCap`

gsk_stroke_set_line_cap.

```foundation
fn SetLineCap(&self, cap LineCap) void
```

##### `SetLineJoin`

gsk_stroke_set_line_join.

```foundation
fn SetLineJoin(&self, join LineJoin) void
```

##### `SetMiterLimit`

gsk_stroke_set_miter_limit.

```foundation
fn SetMiterLimit(&self, limit f64) void
```

### `Subscription`

Detaches an event handler before its widget is destroyed.

```foundation
struct Subscription
```

#### Methods

##### `Cancel`

```foundation
fn Cancel(self) void
```

### `Surface`

GdkSurface: the surface of a realized native widget.

```foundation
struct Surface
```

#### Methods

##### `AsToplevel`

GDK_IS_TOPLEVEL: the surface of a window is a toplevel, the one of a popover is a popup.

```foundation
fn AsToplevel(self) Option<Toplevel>
```

##### `GetDevicePosition`

gdk_surface_get_device_position: where the pointer is over the surface and the modifier and
button mask; None while it is over another surface.

```foundation
fn GetDevicePosition(self, device Device) Option<SurfaceDevicePosition>
```

##### `GetDisplay`

gdk_surface_get_display.

```foundation
fn GetDisplay(self) Display
```

##### `GetFrameClock`

gdk_surface_get_frame_clock.

```foundation
fn GetFrameClock(self) Option<FrameClock>
```

##### `GetHeight`

gdk_surface_get_height.

```foundation
fn GetHeight(self) i32
```

##### `GetMapped`

gdk_surface_get_mapped.

```foundation
fn GetMapped(self) bool
```

##### `GetScale`

gdk_surface_get_scale.

```foundation
fn GetScale(self) f64
```

##### `GetScaleFactor`

gdk_surface_get_scale_factor: the scale rounded up to a whole number.

```foundation
fn GetScaleFactor(self) i32
```

##### `GetWidth`

gdk_surface_get_width: the surface, shadow included, in application pixels.

```foundation
fn GetWidth(self) i32
```

##### `OnEnterMonitor`

GdkSurface::enter-monitor.

```foundation
fn OnEnterMonitor(self, $handler fn(Monitor) void) Subscription
```

##### `OnLeaveMonitor`

GdkSurface::leave-monitor.

```foundation
fn OnLeaveMonitor(self, $handler fn(Monitor) void) Subscription
```

##### `Same`

Whether two handles are the same surface.

```foundation
fn Same(self, other Surface) bool
```

##### `SetInputRegion`

gdk_surface_set_input_region: only the region, in surface coordinates, takes pointer and
touch input; an empty region lets every event through to the surfaces below.

```foundation
fn SetInputRegion(self, &region Region) void
```

##### `UnsetInputRegion`

gdk_surface_set_input_region with NULL: the whole surface takes input again.

```foundation
fn UnsetInputRegion(self) void
```

### `SurfaceDevicePosition`

The result of gdk_surface_get_device_position.

```foundation
struct SurfaceDevicePosition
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

##### `Mask`

```foundation
Mask u32
```

### `SvgDimensions`

What rsvg_handle_get_intrinsic_dimensions tells about the size of a document.

```foundation
struct SvgDimensions
```

#### Fields

##### `Width`

```foundation
Width Option<SvgLength>
```

##### `Height`

```foundation
Height Option<SvgLength>
```

##### `ViewBox`

```foundation
ViewBox Option<[4]f64>
```

### `SvgLength`

A length of an SVG document: a number and its unit, "" for user units and "%" for a share.

```foundation
struct SvgLength
```

#### Fields

##### `Value`

```foundation
Value f64
```

##### `Unit`

```foundation
Unit String
```

### `SvgPicture`

A parsed SVG document that is drawn on canvases as paths, text and images.

```foundation
struct SvgPicture
```

#### Methods

##### `Dimensions`

The size attributes of the root as they are written.

```foundation
fn Dimensions(&self) SvgDimensions
```

##### `DrawTo`

rsvg_handle_render_document: draws the whole document fitted into a rectangle.

```foundation
fn DrawTo(&self, canvas Canvas, x f64, y f64, width f64, height f64) void
```

### `Switch`

SitSwitch: a two-state control with a handle that slides or is clicked across.

```foundation
struct Switch
```

Implements: `Widget`, `IsActionable`.

#### Methods

##### `GetActive`

```foundation
fn GetActive(self) bool
```

##### `GetState`

```foundation
fn GetState(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnActivate`

::activate.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `OnActive`

notify::active.

```foundation
fn OnActive(self, $handler fn() void) Subscription
```

##### `OnState`

notify::state.

```foundation
fn OnState(self, $handler fn() void) Subscription
```

##### `OnStateSet`

::state-set: a handler returning true keeps the default handler from setting the state.

```foundation
fn OnStateSet(self, $handler fn(bool) bool) Subscription
```

##### `SetActive`

```foundation
fn SetActive(self, isActive bool) void
```

##### `SetState`

```foundation
fn SetState(self, value bool) void
```

### `Text`

GtkText: a single line of editable text, the delegate of GtkEntry, GtkSearchEntry, GtkPasswordEntry and GtkSpinButton.

```foundation
struct Text
```

Implements: `Widget`, `Editable`.

#### Methods

##### `GetActivatesDefault`

```foundation
fn GetActivatesDefault(self) bool
```

##### `GetAttributes`

gtk_text_get_attributes.

```foundation
fn GetAttributes(self) Option<AttrList>
```

##### `GetAttributesIdentity`

```foundation
fn GetAttributesIdentity(self) u64
```

##### `GetBuffer`

```foundation
fn GetBuffer(self) EntryBuffer
```

##### `GetEnableEmojiCompletion`

```foundation
fn GetEnableEmojiCompletion(self) bool
```

##### `GetExtraMenu`

gtk_text_get_extra_menu.

```foundation
fn GetExtraMenu(self) Option<MenuModel>
```

##### `GetInputHints`

```foundation
fn GetInputHints(self) u32
```

##### `GetInputPurpose`

```foundation
fn GetInputPurpose(self) InputPurpose
```

##### `GetInvisibleChar`

```foundation
fn GetInvisibleChar(self) u32
```

##### `GetMaxLength`

```foundation
fn GetMaxLength(self) i32
```

##### `GetOverwriteMode`

```foundation
fn GetOverwriteMode(self) bool
```

##### `GetPlaceholderText`

```foundation
fn GetPlaceholderText(self) String
```

##### `GetPropagateTextWidth`

```foundation
fn GetPropagateTextWidth(self) bool
```

##### `GetTextLength`

```foundation
fn GetTextLength(self) u16
```

##### `GetTruncateMultiline`

```foundation
fn GetTruncateMultiline(self) bool
```

##### `GetVisibility`

```foundation
fn GetVisibility(self) bool
```

##### `GrabFocusWithoutSelecting`

```foundation
fn GrabFocusWithoutSelecting(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnActivate`

::activate.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `OnPreeditChanged`

::preedit-changed.

```foundation
fn OnPreeditChanged(self, $handler fn(String) void) Subscription
```

##### `RestoreHistory`

```foundation
fn RestoreHistory(self, history gvariant.Variant) bool
```

##### `SaveHistory`

```foundation
fn SaveHistory(self) Option<gvariant.Variant>
```

##### `SetActivatesDefault`

```foundation
fn SetActivatesDefault(self, activates bool) void
```

##### `SetAttributes`

gtk_text_set_attributes.

```foundation
fn SetAttributes(self, &attributes AttrList) void
```

##### `SetBuffer`

```foundation
fn SetBuffer(self, buffer EntryBuffer) void
```

##### `SetEnableEmojiCompletion`

```foundation
fn SetEnableEmojiCompletion(self, enableEmojiCompletion bool) void
```

##### `SetExtraMenu`

gtk_text_set_extra_menu.

```foundation
fn SetExtraMenu(self, model IsMenuModel) void
```

##### `SetInputHints`

```foundation
fn SetInputHints(self, hints u32) void
```

##### `SetInputPurpose`

```foundation
fn SetInputPurpose(self, purpose InputPurpose) void
```

##### `SetInvisibleChar`

```foundation
fn SetInvisibleChar(self, ch u32) void
```

##### `SetMaxLength`

```foundation
fn SetMaxLength(self, length i32) void
```

##### `SetOverwriteMode`

```foundation
fn SetOverwriteMode(self, overwrite bool) void
```

##### `SetPlaceholderText`

```foundation
fn SetPlaceholderText(self, textValue String) void
```

##### `SetPropagateTextWidth`

```foundation
fn SetPropagateTextWidth(self, propagateTextWidth bool) void
```

##### `SetTruncateMultiline`

```foundation
fn SetTruncateMultiline(self, truncateMultiline bool) void
```

##### `SetVisibility`

```foundation
fn SetVisibility(self, visible bool) void
```

##### `UnsetAttributes`

gtk_text_set_attributes with a null list.

```foundation
fn UnsetAttributes(self) void
```

##### `UnsetExtraMenu`

gtk_text_set_extra_menu (self.handle(), NULL).

```foundation
fn UnsetExtraMenu(self) void
```

##### `UnsetInvisibleChar`

```foundation
fn UnsetInvisibleChar(self) void
```

### `TextAttribute`

A half-open UTF-8 byte range.

```foundation
struct TextAttribute
```

#### Fields

##### `Start`

```foundation
Start u32
```

##### `End`

```foundation
End u32
```

##### `Value`

```foundation
Value TextAttr
```

#### Methods

##### `Copy`

pango_attribute_copy.

```foundation
fn Copy(self) TextAttribute
```

##### `CopyValue`

The value alone, for an attribute over another range.

```foundation
fn CopyValue(self) TextAttr
```

##### `Kind`

```foundation
fn Kind(self) String
```

### `TextBuffer`

GtkTextBuffer.

```foundation
struct TextBuffer
```

#### Methods

##### `AddCommitNotify`

gtk_text_buffer_add_commit_notify.

```foundation
fn AddCommitNotify(self, flags u32, $commitNotify fn(TextBuffer, u32, u32, u32) void) u32
```

##### `AddSelectionClipboard`

```foundation
fn AddSelectionClipboard(self, clipboard Clipboard) void
```

##### `BeginIrreversibleAction`

```foundation
fn BeginIrreversibleAction(self) void
```

##### `BeginUserAction`

```foundation
fn BeginUserAction(self) void
```

##### `CopyClipboard`

```foundation
fn CopyClipboard(self, clipboard Clipboard) void
```

##### `CreateTag`

gtk_text_buffer_create_tag: a tag added to the buffer's table, without a name when it is empty.

```foundation
fn CreateTag(self, name String) TextTag
```

##### `CutClipboard`

gtk_text_buffer_cut_clipboard.

```foundation
fn CutClipboard(self, clipboard Clipboard, defaultEditable bool) void
```

##### `DeleteMark`

```foundation
fn DeleteMark(self, mark TextMark) void
```

##### `DeleteMarkByName`

```foundation
fn DeleteMarkByName(self, name String) void
```

##### `DeleteSelection`

```foundation
fn DeleteSelection(self, interactive bool, defaultEditable bool) bool
```

##### `EndIrreversibleAction`

```foundation
fn EndIrreversibleAction(self) void
```

##### `EndUserAction`

```foundation
fn EndUserAction(self) void
```

##### `GetCanRedo`

```foundation
fn GetCanRedo(self) bool
```

##### `GetCanUndo`

```foundation
fn GetCanUndo(self) bool
```

##### `GetCharCount`

```foundation
fn GetCharCount(self) i32
```

##### `GetEnableUndo`

```foundation
fn GetEnableUndo(self) bool
```

##### `GetHasSelection`

```foundation
fn GetHasSelection(self) bool
```

##### `GetInsert`

```foundation
fn GetInsert(self) TextMark
```

##### `GetLineCount`

```foundation
fn GetLineCount(self) i32
```

##### `GetMark`

```foundation
fn GetMark(self, name String) Option<TextMark>
```

##### `GetMaxUndoLevels`

```foundation
fn GetMaxUndoLevels(self) u32
```

##### `GetModified`

```foundation
fn GetModified(self) bool
```

##### `GetSelectionBound`

```foundation
fn GetSelectionBound(self) TextMark
```

##### `GetSelectionBounds`

```foundation
fn GetSelectionBounds(self) Option<TextBufferGetSelectionBoundsResult>
```

##### `GetSelectionContent`

gtk_text_buffer_get_selection_content: the selected text at this moment.

```foundation
fn GetSelectionContent(self) String
```

##### `GetTagTable`

```foundation
fn GetTagTable(self) TextTagTable
```

##### `Identity`

```foundation
fn Identity(self) u64
```

##### `InsertAtCursor`

```foundation
fn InsertAtCursor(self, textValue String, len i32) void
```

##### `InsertInteractiveAtCursor`

```foundation
fn InsertInteractiveAtCursor(self, textValue String, len i32, defaultEditable bool) bool
```

##### `OnBeginUserAction`

::begin-user-action.

```foundation
fn OnBeginUserAction(self, $handler fn() void) Subscription
```

##### `OnChanged`

::changed.

```foundation
fn OnChanged(self, $handler fn() void) Subscription
```

##### `OnCursorPosition`

notify::cursor-position: the insert mark moved or the text changed.

```foundation
fn OnCursorPosition(self, $handler fn() void) Subscription
```

##### `OnDestroy`

When the last reference to the buffer goes: the buffer finalizes.

```foundation
fn OnDestroy(self, $handler fn() void) Subscription
```

##### `OnEndUserAction`

::end-user-action.

```foundation
fn OnEndUserAction(self, $handler fn() void) Subscription
```

##### `OnHasSelectionChanged`

notify::has-selection: a selection was made or is gone.

```foundation
fn OnHasSelectionChanged(self, $handler fn() void) Subscription
```

##### `OnMarkSet`

::mark-set: the location and the mark.

```foundation
fn OnMarkSet(self, $handler fn(TextIter, TextMark) void) Subscription
```

##### `OnModifiedChanged`

::modified-changed.

```foundation
fn OnModifiedChanged(self, $handler fn() void) Subscription
```

##### `OnPasteDone`

::paste-done.

```foundation
fn OnPasteDone(self, $handler fn() void) Subscription
```

##### `OnUndoStateChanged`

notify::can-undo and notify::can-redo.

```foundation
fn OnUndoStateChanged(self, $handler fn() void) Subscription
```

##### `PasteClipboard`

```foundation
fn PasteClipboard(self, clipboard Clipboard, overrideLocation Option<TextIter>, defaultEditable bool) void
```

##### `Redo`

gtk_text_buffer_redo with the default ::redo handler.

```foundation
fn Redo(self) void
```

##### `Ref`

g_object_ref: the buffer stays until every holder let it go.

```foundation
fn Ref(self) TextBuffer
```

##### `RemoveCommitNotify`

```foundation
fn RemoveCommitNotify(self, commitNotifyHandler u32) void
```

##### `RemoveSelectionClipboard`

```foundation
fn RemoveSelectionClipboard(self, clipboard Clipboard) void
```

##### `RestoreHistory`

```foundation
fn RestoreHistory(self, history gvariant.Variant) bool
```

##### `SaveHistory`

```foundation
fn SaveHistory(self) Option<gvariant.Variant>
```

##### `SetEnableUndo`

```foundation
fn SetEnableUndo(self, enableUndo bool) void
```

##### `SetMaxUndoLevels`

```foundation
fn SetMaxUndoLevels(self, maxUndoLevels u32) void
```

##### `SetModified`

```foundation
fn SetModified(self, setting bool) void
```

##### `SetText`

```foundation
fn SetText(self, textValue String, len i32) void
```

##### `Undo`

gtk_text_buffer_undo with the default ::undo handler.

```foundation
fn Undo(self) void
```

##### `Unref`

g_object_unref: the last reference finalizes the buffer.

```foundation
fn Unref(self) void
```

### `TextBufferGetSelectionBoundsResult`

The selection a buffer has: start before end.

```foundation
struct TextBufferGetSelectionBoundsResult
```

#### Fields

##### `Start`

```foundation
Start TextIter
```

##### `End`

```foundation
End TextIter
```

### `TextChildAnchor`

A GtkTextChildAnchor: the place in a buffer where text views show child widgets.

```foundation
struct TextChildAnchor
```

Implements: `IsTextChildAnchor`.

#### Methods

##### `Anchor`

```foundation
fn Anchor(self) TextChildAnchor
```

##### `Identity`

Returns the number that tells this anchor from every other one.

```foundation
fn Identity(self) u64
```

### `TextFileChoice`

The file and encoding of gtk_file_dialog_open_text_file_finish.

```foundation
struct TextFileChoice
```

#### Fields

##### `Path`

```foundation
Path String
```

##### `Encoding`

```foundation
Encoding Option<String>
```

### `TextFilesChoice`

The files and encoding of gtk_file_dialog_open_multiple_text_files_finish.

```foundation
struct TextFilesChoice
```

#### Fields

##### `Paths`

```foundation
Paths own collections.List<String>
```

##### `Encoding`

```foundation
Encoding Option<String>
```

### `TextIter`

GtkTextIter: a character position in a buffer.

```foundation
struct TextIter
```

### `TextIterStep`

The position a move reached and whether the move succeeded.

```foundation
struct TextIterStep
```

#### Fields

##### `At`

```foundation
At TextIter
```

##### `Done`

```foundation
Done bool
```

### `TextLineAt`

The line found at a height of a text view, with its top in buffer coordinates.

```foundation
struct TextLineAt
```

#### Fields

##### `At`

```foundation
At TextIter
```

##### `Top`

```foundation
Top i32
```

### `TextLineSpan`

The vertical span of a line in buffer coordinates.

```foundation
struct TextLineSpan
```

#### Fields

##### `Y`

```foundation
Y i32
```

##### `Height`

```foundation
Height i32
```

### `TextMark`

GtkTextMark.

```foundation
struct TextMark
```

#### Methods

##### `GetBuffer`

```foundation
fn GetBuffer(self) Option<TextBuffer>
```

##### `GetDeleted`

```foundation
fn GetDeleted(self) bool
```

##### `GetLeftGravity`

```foundation
fn GetLeftGravity(self) bool
```

##### `GetName`

```foundation
fn GetName(self) String
```

##### `GetVisible`

```foundation
fn GetVisible(self) bool
```

##### `Identity`

Returns the number that tells this mark from every other one.

```foundation
fn Identity(self) u64
```

##### `SetVisible`

gtk_text_mark_set_visible: a visible mark draws as a cursor in the views of its buffer.

```foundation
fn SetVisible(self, setting bool) void
```

### `TextTag`

GtkTextTag.

```foundation
struct TextTag
```

#### Methods

##### `Changed`

gtk_text_tag_changed: the table and every buffer showing the tag learn of it.

```foundation
fn Changed(self, sizeChanged bool) void
```

##### `GetBoolProperty`

g_object_get on a boolean property of GtkTextTag, by its GObject name.

```foundation
fn GetBoolProperty(self, name String) bool
```

##### `GetName`

```foundation
fn GetName(self) String
```

##### `GetPriority`

```foundation
fn GetPriority(self) i32
```

##### `Identity`

```foundation
fn Identity(self) u64
```

##### `SetBackground`

```foundation
fn SetBackground(self, color String) void
```

##### `SetBoolProperty`

g_object_set on a boolean property of GtkTextTag, by its GObject name.

```foundation
fn SetBoolProperty(self, name String, value bool) void
```

##### `SetEditable`

```foundation
fn SetEditable(self, editable bool) void
```

##### `SetFamily`

```foundation
fn SetFamily(self, family String) void
```

##### `SetForeground`

```foundation
fn SetForeground(self, color String) void
```

##### `SetInvisible`

```foundation
fn SetInvisible(self, invisible bool) void
```

##### `SetNumberProperty`

g_object_set on a number property of GtkTextTag, by its GObject name.

```foundation
fn SetNumberProperty(self, name String, value f64) void
```

##### `SetParagraphBackground`

```foundation
fn SetParagraphBackground(self, color String) void
```

##### `SetPriority`

gtk_text_tag_set_priority: the other tags of the table shift to keep priorities dense.

```foundation
fn SetPriority(self, priority i32) void
```

##### `SetRgbaProperty`

g_object_set on a colour property of GtkTextTag, by its GObject name with or without -rgba.

```foundation
fn SetRgbaProperty(self, name String, color Rgba) void
```

##### `SetScale`

```foundation
fn SetScale(self, scale f64) void
```

##### `SetStringProperty`

g_object_set on a string property of GtkTextTag, by its GObject name.

```foundation
fn SetStringProperty(self, name String, value String) void
```

##### `SetWeight`

```foundation
fn SetWeight(self, weight i32) void
```

##### `Style`

The properties the tag sets, as g_object_get reads them with their "-set" companions.

```foundation
fn Style(self) TextTagStyle
```

### `TextTagStyle`

What a text tag changes; what it leaves alone is nothing. Sizes are in points, distances in pixels.

```foundation
struct TextTagStyle
```

#### Fields

##### `Foreground`

```foundation
Foreground Option<Rgba>
```

##### `Background`

```foundation
Background Option<Rgba>
```

##### `Family`

```foundation
Family Option<String>
```

##### `Size`

```foundation
Size Option<f64>
```

##### `Scale`

```foundation
Scale Option<f64>
```

##### `Weight`

```foundation
Weight Option<i32>
```

##### `Style`

```foundation
Style Option<FontStyle>
```

##### `Underline`

"none", "single", "double", "low" or "error".

```foundation
Underline Option<String>
```

##### `Strikethrough`

```foundation
Strikethrough Option<bool>
```

##### `Justification`

```foundation
Justification Option<Justification>
```

##### `LeftMargin`

```foundation
LeftMargin Option<i32>
```

##### `Indent`

```foundation
Indent Option<i32>
```

##### `PixelsAboveLines`

```foundation
PixelsAboveLines Option<i32>
```

##### `PixelsBelowLines`

```foundation
PixelsBelowLines Option<i32>
```

### `TextTagTable`

GtkTextTagTable.

```foundation
struct TextTagTable
```

#### Methods

##### `Add`

gtk_text_tag_table_add: a named tag must be unique; the new tag gets the highest priority.

```foundation
fn Add(self, tag TextTag) bool
```

##### `Foreach`

gtk_text_tag_table_foreach: the named tags, then the anonymous ones.

```foundation
fn Foreach(self, $func fn(TextTag) void) void
```

##### `GetSize`

```foundation
fn GetSize(self) i32
```

##### `Lookup`

```foundation
fn Lookup(self, name String) Option<TextTag>
```

##### `OnTagAdded`

```foundation
fn OnTagAdded(self, $handler fn(TextTag) void) Subscription
```

##### `OnTagChanged`

```foundation
fn OnTagChanged(self, $handler fn(TextTag, bool) void) Subscription
```

##### `OnTagRemoved`

```foundation
fn OnTagRemoved(self, $handler fn(TextTag) void) Subscription
```

##### `Remove`

gtk_text_tag_table_remove: the tag leaves every buffer, the others keep dense priorities.

```foundation
fn Remove(self, tag TextTag) void
```

### `TextView`

A GtkTextView.

```foundation
struct TextView
```

Implements: `Widget`, `IsTextView`.

#### Methods

##### `AddChildAtAnchor`

gtk_text_view_add_child_at_anchor.

```foundation
fn AddChildAtAnchor(self, child Widget, anchor IsTextChildAnchor) void
```

##### `AddOverlay`

gtk_text_view_add_overlay.

```foundation
fn AddOverlay(self, child Widget, xpos i32, ypos i32) void
```

##### `BufferToWindowCoords`

gtk_text_view_buffer_to_window_coords.

```foundation
fn BufferToWindowCoords(self, win TextWindowType, bufferX i32, bufferY i32) TextViewBufferToWindowCoordsResult
```

##### `GetAcceptsTab`

gtk_text_view_get_accepts_tab.

```foundation
fn GetAcceptsTab(self) bool
```

##### `GetBottomMargin`

gtk_text_view_get_bottom_margin.

```foundation
fn GetBottomMargin(self) i32
```

##### `GetBuffer`

gtk_text_view_get_buffer.

```foundation
fn GetBuffer(self) TextBuffer
```

##### `GetCursorVisible`

gtk_text_view_get_cursor_visible.

```foundation
fn GetCursorVisible(self) bool
```

##### `GetEditable`

gtk_text_view_get_editable.

```foundation
fn GetEditable(self) bool
```

##### `GetExtraMenu`

gtk_text_view_get_extra_menu.

```foundation
fn GetExtraMenu(self) Option<MenuModel>
```

##### `GetGutter`

gtk_text_view_get_gutter: the widget the gutter of win holds.

```foundation
fn GetGutter(self, win TextWindowType) Option<WidgetRef>
```

##### `GetIndent`

gtk_text_view_get_indent.

```foundation
fn GetIndent(self) i32
```

##### `GetInputHints`

gtk_text_view_get_input_hints.

```foundation
fn GetInputHints(self) u32
```

##### `GetInputPurpose`

gtk_text_view_get_input_purpose.

```foundation
fn GetInputPurpose(self) InputPurpose
```

##### `GetJustification`

gtk_text_view_get_justification.

```foundation
fn GetJustification(self) Justification
```

##### `GetLeftMargin`

gtk_text_view_get_left_margin.

```foundation
fn GetLeftMargin(self) i32
```

##### `GetMonospace`

gtk_text_view_get_monospace: whether the view has the monospace style class.

```foundation
fn GetMonospace(self) bool
```

##### `GetOverwrite`

gtk_text_view_get_overwrite.

```foundation
fn GetOverwrite(self) bool
```

##### `GetPixelsAboveLines`

gtk_text_view_get_pixels_above_lines.

```foundation
fn GetPixelsAboveLines(self) i32
```

##### `GetPixelsBelowLines`

gtk_text_view_get_pixels_below_lines.

```foundation
fn GetPixelsBelowLines(self) i32
```

##### `GetPixelsInsideWrap`

gtk_text_view_get_pixels_inside_wrap.

```foundation
fn GetPixelsInsideWrap(self) i32
```

##### `GetRightMargin`

gtk_text_view_get_right_margin.

```foundation
fn GetRightMargin(self) i32
```

##### `GetTopMargin`

gtk_text_view_get_top_margin.

```foundation
fn GetTopMargin(self) i32
```

##### `GetVisibleOffset`

gtk_text_view_get_visible_offset.

```foundation
fn GetVisibleOffset(self) TextViewGetVisibleOffsetResult
```

##### `GetVisibleRect`

gtk_text_view_get_visible_rect.

```foundation
fn GetVisibleRect(self) Rectangle
```

##### `GetWrapMode`

gtk_text_view_get_wrap_mode.

```foundation
fn GetWrapMode(self) WrapMode
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `ImContextFilterKeypress`

gtk_text_view_im_context_filter_keypress.

```foundation
fn ImContextFilterKeypress(self, event InputEvent) bool
```

##### `MoveMarkOnscreen`

gtk_text_view_move_mark_onscreen.

```foundation
fn MoveMarkOnscreen(self, mark TextMark) bool
```

##### `MoveOverlay`

gtk_text_view_move_overlay.

```foundation
fn MoveOverlay(self, child Widget, xpos i32, ypos i32) void
```

##### `OnCopyClipboard`

::copy-clipboard, before the selection is copied; a handler that returns true stops the copy.

```foundation
fn OnCopyClipboard(self, $handler fn() bool) Subscription
```

##### `OnCutClipboard`

::cut-clipboard, before the selection is cut; a handler that returns true stops the cut.

```foundation
fn OnCutClipboard(self, $handler fn() bool) Subscription
```

##### `OnPasteClipboard`

::paste-clipboard, before the text is pasted; a handler that returns true stops the paste.

```foundation
fn OnPasteClipboard(self, $handler fn() bool) Subscription
```

##### `OnPreeditChanged`

GtkTextView::preedit-changed.

```foundation
fn OnPreeditChanged(self, $handler fn(String) void) Subscription
```

##### `OnSelectAll`

::select-all with its select argument; a handler that returns true stops it.

```foundation
fn OnSelectAll(self, $handler fn(bool) bool) Subscription
```

##### `PlaceCursorOnscreen`

gtk_text_view_place_cursor_onscreen.

```foundation
fn PlaceCursorOnscreen(self) bool
```

##### `Remove`

gtk_text_view_remove.

```foundation
fn Remove(self, child Widget) void
```

##### `ResetCursorBlink`

gtk_text_view_reset_cursor_blink.

```foundation
fn ResetCursorBlink(self) void
```

##### `ResetImContext`

gtk_text_view_reset_im_context.

```foundation
fn ResetImContext(self) void
```

##### `ScrollMarkOnscreen`

gtk_text_view_scroll_mark_onscreen.

```foundation
fn ScrollMarkOnscreen(self, mark TextMark) void
```

##### `ScrollToMark`

gtk_text_view_scroll_to_mark.

```foundation
fn ScrollToMark(self, mark TextMark, withinMargin f64, useAlign bool, xalign f64, yalign f64) void
```

##### `SetAcceptsTab`

gtk_text_view_set_accepts_tab.

```foundation
fn SetAcceptsTab(self, acceptsTab bool) void
```

##### `SetBottomMargin`

gtk_text_view_set_bottom_margin.

```foundation
fn SetBottomMargin(self, bottomMargin i32) void
```

##### `SetBuffer`

gtk_text_view_set_buffer.

```foundation
fn SetBuffer(self, buffer TextBuffer) void
```

##### `SetCursorVisible`

gtk_text_view_set_cursor_visible.

```foundation
fn SetCursorVisible(self, setting bool) void
```

##### `SetEditable`

gtk_text_view_set_editable.

```foundation
fn SetEditable(self, setting bool) void
```

##### `SetExtraMenu`

gtk_text_view_set_extra_menu.

```foundation
fn SetExtraMenu(self, model IsMenuModel) void
```

##### `SetGutter`

gtk_text_view_set_gutter.

```foundation
fn SetGutter(self, win TextWindowType, widget Widget) void
```

##### `SetIndent`

gtk_text_view_set_indent.

```foundation
fn SetIndent(self, indent i32) void
```

##### `SetInputHints`

gtk_text_view_set_input_hints.

```foundation
fn SetInputHints(self, hints u32) void
```

##### `SetInputPurpose`

gtk_text_view_set_input_purpose.

```foundation
fn SetInputPurpose(self, purpose InputPurpose) void
```

##### `SetJustification`

gtk_text_view_set_justification.

```foundation
fn SetJustification(self, justification Justification) void
```

##### `SetLeftMargin`

gtk_text_view_set_left_margin.

```foundation
fn SetLeftMargin(self, leftMargin i32) void
```

##### `SetMonospace`

gtk_text_view_set_monospace.

```foundation
fn SetMonospace(self, monospace bool) void
```

##### `SetOverwrite`

gtk_text_view_set_overwrite.

```foundation
fn SetOverwrite(self, overwrite bool) void
```

##### `SetPixelsAboveLines`

gtk_text_view_set_pixels_above_lines.

```foundation
fn SetPixelsAboveLines(self, pixelsAboveLines i32) void
```

##### `SetPixelsBelowLines`

gtk_text_view_set_pixels_below_lines.

```foundation
fn SetPixelsBelowLines(self, pixelsBelowLines i32) void
```

##### `SetPixelsInsideWrap`

gtk_text_view_set_pixels_inside_wrap.

```foundation
fn SetPixelsInsideWrap(self, pixelsInsideWrap i32) void
```

##### `SetRightMargin`

gtk_text_view_set_right_margin.

```foundation
fn SetRightMargin(self, rightMargin i32) void
```

##### `SetTopMargin`

gtk_text_view_set_top_margin.

```foundation
fn SetTopMargin(self, topMargin i32) void
```

##### `SetWrapMode`

gtk_text_view_set_wrap_mode.

```foundation
fn SetWrapMode(self, wrapMode WrapMode) void
```

##### `UnsetBuffer`

gtk_text_view_set_buffer (text_view, NULL).

```foundation
fn UnsetBuffer(self) void
```

##### `UnsetExtraMenu`

gtk_text_view_set_extra_menu (text_view, NULL).

```foundation
fn UnsetExtraMenu(self) void
```

##### `UnsetGutter`

gtk_text_view_set_gutter (text_view, win, NULL).

```foundation
fn UnsetGutter(self, win TextWindowType) void
```

##### `WindowToBufferCoords`

gtk_text_view_window_to_buffer_coords.

```foundation
fn WindowToBufferCoords(self, win TextWindowType, windowX i32, windowY i32) TextViewWindowToBufferCoordsResult
```

### `TextViewBufferToWindowCoordsResult`

The window coordinates gtk_text_view_buffer_to_window_coords returns.

```foundation
struct TextViewBufferToWindowCoordsResult
```

#### Fields

##### `WindowX`

```foundation
WindowX i32
```

##### `WindowY`

```foundation
WindowY i32
```

### `TextViewGetVisibleOffsetResult`

The scroll offsets gtk_text_view_get_visible_offset returns.

```foundation
struct TextViewGetVisibleOffsetResult
```

#### Fields

##### `XOffset`

```foundation
XOffset f64
```

##### `YOffset`

```foundation
YOffset f64
```

### `TextViewWindowToBufferCoordsResult`

The buffer coordinates gtk_text_view_window_to_buffer_coords returns.

```foundation
struct TextViewWindowToBufferCoordsResult
```

#### Fields

##### `BufferX`

```foundation
BufferX i32
```

##### `BufferY`

```foundation
BufferY i32
```

### `Texture`

GdkTexture: immutable pixels of a fixed size.

```foundation
struct Texture
```

Implements: `IsPaintable`.

#### Methods

##### `Download`

gdk_texture_downloader downloaded in a memory format.

```foundation
fn Download(self, format MemoryFormat) Result<DownloadedPixels, TextureError>
```

##### `GetHeight`

```foundation
fn GetHeight(self) i32
```

##### `GetWidth`

```foundation
fn GetWidth(self) i32
```

##### `PaintableId`

```foundation
fn PaintableId(self) PaintableId
```

##### `SaveToPng`

gdk_texture_save_to_png.

```foundation
fn SaveToPng(self, filename String) bool
```

##### `SaveToPngBytes`

gdk_texture_save_to_png_bytes.

```foundation
fn SaveToPngBytes(self) Result<own bytes.Bytes, TextureError>
```

##### `SaveToTiff`

gdk_texture_save_to_tiff: no TIFF encoder is linked, so it fails as a failed write does.

```foundation
fn SaveToTiff(self, filename String) bool
```

##### `Scaled`

The texture drawn at another size as an 8-bit texture, as cairo paints a scaled surface; None when it
has no pixels or the size is empty.

```foundation
fn Scaled(self, width i32, height i32) Option<Texture>
```

##### `ToImageSurface`

Copies the immutable texture to a premultiplied BGRA image surface.

```foundation
fn ToImageSurface(self) Result<own ImageSurface, TextureError>
```

### `TextureError`

The error a texture constructor reports.

```foundation
struct TextureError
```

#### Fields

##### `Message`

```foundation
Message String
```

### `ToggleButton`

SitToggleButton: a button that stays pressed in until clicked again, alone or one of a group.

```foundation
struct ToggleButton
```

Implements: `Widget`, `IsActionable`.

#### Methods

##### `GetActive`

```foundation
fn GetActive(self) bool
```

##### `GetCanShrink`

```foundation
fn GetCanShrink(self) bool
```

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetHasFrame`

```foundation
fn GetHasFrame(self) bool
```

##### `GetIconName`

```foundation
fn GetIconName(self) String
```

##### `GetLabel`

```foundation
fn GetLabel(self) String
```

##### `GetUseUnderline`

```foundation
fn GetUseUnderline(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnActivate`

GtkButton::activate runs after the class begins the keyboard press animation.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `OnClicked`

```foundation
fn OnClicked(self, $handler fn() void) Subscription
```

##### `OnToggled`

```foundation
fn OnToggled(self, $handler fn() void) Subscription
```

##### `SetActive`

```foundation
fn SetActive(self, isActive bool) void
```

##### `SetCanShrink`

```foundation
fn SetCanShrink(self, canShrink bool) void
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
```

##### `SetGroup`

```foundation
fn SetGroup(self, group ToggleButton) void
```

##### `SetHasFrame`

```foundation
fn SetHasFrame(self, hasFrame bool) void
```

##### `SetIconName`

```foundation
fn SetIconName(self, iconName String) void
```

##### `SetLabel`

```foundation
fn SetLabel(self, value String) void
```

##### `SetUseUnderline`

```foundation
fn SetUseUnderline(self, useUnderline bool) void
```

##### `Toggled`

gtk_toggle_button_toggled.

```foundation
fn Toggled(self) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

##### `UnsetGroup`

```foundation
fn UnsetGroup(self) void
```

### `Tooltip`

GtkTooltip as query-tooltip handlers see it.

```foundation
struct Tooltip
```

#### Methods

##### `SetCustom`

gtk_tooltip_set_custom: the widget replaces the image and the label; none removes it.

```foundation
fn SetCustom(self, custom Option<WidgetRef>) void
```

##### `SetIcon`

gtk_tooltip_set_icon; no paintable hides the image.

```foundation
fn SetIcon(self, paintable Option<Paintable>) void
```

##### `SetIconFromGicon`

gtk_tooltip_set_icon_from_gicon.

```foundation
fn SetIconFromGicon(self, $icon gio.Icon) void
```

##### `SetIconFromIconName`

gtk_tooltip_set_icon_from_icon_name; no name hides the image.

```foundation
fn SetIconFromIconName(self, iconName Option<String>) void
```

##### `SetMarkup`

gtk_tooltip_set_markup; no markup hides the label.

```foundation
fn SetMarkup(self, markup Option<String>) void
```

##### `SetText`

gtk_tooltip_set_text; no text hides the label.

```foundation
fn SetText(self, value Option<String>) void
```

##### `SetTipArea`

gtk_tooltip_set_tip_area: the area of the widget the tooltip belongs to; none clears it.

```foundation
fn SetTipArea(self, rect Option<Rectangle>) void
```

##### `UnsetCustom`

```foundation
fn UnsetCustom(self) void
```

##### `UnsetIcon`

```foundation
fn UnsetIcon(self) void
```

##### `UnsetIconFromGicon`

gtk_tooltip_set_icon_from_gicon with no icon.

```foundation
fn UnsetIconFromGicon(self) void
```

### `Toplevel`

GdkToplevel: the surface of a window.

```foundation
struct Toplevel
```

#### Methods

##### `BeginMove`

gdk_toplevel_begin_move.

```foundation
fn BeginMove(self, seat Seat, button u32, x f64, y f64, timestamp u32) void
```

##### `GetState`

gdk_toplevel_get_state: the GdkToplevelState flags.

```foundation
fn GetState(self) u32
```

##### `InhibitSystemShortcuts`

gdk_toplevel_inhibit_system_shortcuts: the compositor's own shortcuts reach the window.

```foundation
fn InhibitSystemShortcuts(self) void
```

##### `Minimize`

gdk_toplevel_minimize.

```foundation
fn Minimize(self) bool
```

##### `OnNotifyShortcutsInhibited`

notify::shortcuts-inhibited of the toplevel.

```foundation
fn OnNotifyShortcutsInhibited(self, $handler fn() void) Subscription
```

##### `OnNotifyState`

notify::state of the toplevel.

```foundation
fn OnNotifyState(self, $handler fn() void) Subscription
```

##### `RestoreSystemShortcuts`

gdk_toplevel_restore_system_shortcuts.

```foundation
fn RestoreSystemShortcuts(self) void
```

##### `SetApplicationId`

gdk_wayland_toplevel_set_application_id.

```foundation
fn SetApplicationId(self, identifier String) void
```

##### `SetTitle`

gdk_toplevel_set_title.

```foundation
fn SetTitle(self, title String) void
```

##### `SetTransientForExported`

gdk_wayland_toplevel_set_transient_for_exported: a window of another client becomes the parent.

```foundation
fn SetTransientForExported(self, handle String) bool
```

##### `ShortcutsInhibited`

GdkToplevel:shortcuts-inhibited: the compositor honours the request right now.

```foundation
fn ShortcutsInhibited(self) bool
```

### `Transform`

GskTransform as a value: a 4x4 matrix in graphene's row-vector convention, the newest step applied first.

```foundation
struct Transform
```

#### Methods

##### `Rotate`

gsk_transform_rotate: degrees clockwise around the z axis.

```foundation
fn Rotate(self, degrees f64) Transform
```

##### `Scale`

gsk_transform_scale.

```foundation
fn Scale(self, x f64, y f64) Transform
```

##### `Translate`

gsk_transform_translate.

```foundation
fn Translate(self, x f64, y f64) Transform
```

##### `TranslationOf`

The x and y of a translation-only transform.

```foundation
fn TranslationOf(self) Option<[2]f64>
```

### `TranslatedKey`

A key translated with one modifier state: keyval, consumed sit modifiers, layout and level.

```foundation
struct TranslatedKey
```

#### Fields

##### `Keyval`

```foundation
Keyval u32
```

##### `Consumed`

```foundation
Consumed u32
```

##### `Layout`

```foundation
Layout u32
```

##### `Level`

```foundation
Level u32
```

### `TreeExpander`

GtkTreeExpander.

```foundation
struct TreeExpander
```

Implements: `Widget`.

#### Methods

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetHideExpander`

```foundation
fn GetHideExpander(self) bool
```

##### `GetIndentForDepth`

```foundation
fn GetIndentForDepth(self) bool
```

##### `GetIndentForIcon`

```foundation
fn GetIndentForIcon(self) bool
```

##### `GetItem`

```foundation
fn GetItem(self) Option<ModelItem>
```

##### `GetListRow`

```foundation
fn GetListRow(self) Option<TreeListRow>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
```

##### `SetHideExpander`

```foundation
fn SetHideExpander(self, hidden bool) void
```

##### `SetIndentForDepth`

```foundation
fn SetIndentForDepth(self, enabled bool) void
```

##### `SetIndentForIcon`

```foundation
fn SetIndentForIcon(self, enabled bool) void
```

##### `SetListRow`

```foundation
fn SetListRow(self, row Option<TreeListRow>) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

### `TreeListModel`

GtkTreeListModel: the live pre-order projection of the root model and expanded children.

```foundation
struct TreeListModel
```

Implements: `IsListModel`.

#### Methods

##### `GetAutoexpand`

```foundation
fn GetAutoexpand(self) bool
```

##### `GetChildRow`

```foundation
fn GetChildRow(self, position u32) Option<TreeListRow>
```

##### `GetModel`

```foundation
fn GetModel(self) ListModel
```

##### `GetPassthrough`

```foundation
fn GetPassthrough(self) bool
```

##### `GetRow`

```foundation
fn GetRow(self, position u32) Option<TreeListRow>
```

##### `ModelHandle`

```foundation
fn ModelHandle(self) WidgetId
```

##### `OnNotify`

```foundation
fn OnNotify(self, property String, $handler fn() void) Subscription
```

##### `SetAutoexpand`

```foundation
fn SetAutoexpand(self, enabled bool) void
```

### `TreeListRow`

GtkTreeListRow: a persistent handle to an item in a tree model.

```foundation
struct TreeListRow
```

#### Methods

##### `GetChildRow`

```foundation
fn GetChildRow(self, position u32) Option<TreeListRow>
```

##### `GetChildren`

```foundation
fn GetChildren(self) Option<ListModel>
```

##### `GetDepth`

```foundation
fn GetDepth(self) u32
```

##### `GetExpanded`

```foundation
fn GetExpanded(self) bool
```

##### `GetItem`

```foundation
fn GetItem(self) ModelItem
```

##### `GetParent`

```foundation
fn GetParent(self) Option<TreeListRow>
```

##### `GetPosition`

```foundation
fn GetPosition(self) u32
```

##### `IsExpandable`

```foundation
fn IsExpandable(self) bool
```

##### `OnNotify`

```foundation
fn OnNotify(self, property String, $handler fn() void) Subscription
```

##### `SetExpanded`

```foundation
fn SetExpanded(self, enabled bool) void
```

### `TypesetBox`

A rectangle in pango units.

```foundation
struct TypesetBox
```

#### Fields

##### `X`

```foundation
X i32
```

##### `Y`

```foundation
Y i32
```

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

### `TypesetBreak`

PangoLogAttr as far as line breaking needs it.

```foundation
struct TypesetBreak
```

#### Fields

##### `LineBreak`

```foundation
LineBreak bool
```

##### `MandatoryBreak`

```foundation
MandatoryBreak bool
```

##### `CharBreak`

```foundation
CharBreak bool
```

##### `CursorPosition`

```foundation
CursorPosition bool
```

##### `White`

```foundation
White bool
```

##### `WordStart`

```foundation
WordStart bool
```

##### `WordEnd`

```foundation
WordEnd bool
```

### `TypesetBreaks`

```foundation
struct TypesetBreaks
```

#### Methods

##### `At`

```foundation
fn At(&self, index i32) TypesetBreak
```

##### `Count`

```foundation
fn Count(&self) i32
```

### `TypesetExtents`

The ink and logical rectangles of a line or of the whole text, in pango units.

```foundation
struct TypesetExtents
```

#### Fields

##### `Ink`

```foundation
Ink TypesetBox
```

##### `Logical`

```foundation
Logical TypesetBox
```

### `TypesetGlyph`

One glyph of a run; Cluster is the byte of the run its text starts at.

```foundation
struct TypesetGlyph
```

#### Fields

##### `Glyph`

```foundation
Glyph u32
```

##### `Cluster`

```foundation
Cluster i32
```

##### `Advance`

```foundation
Advance f64
```

##### `OffsetX`

```foundation
OffsetX f64
```

##### `OffsetY`

```foundation
OffsetY f64
```

### `TypesetHit`

The byte under a position and how many characters to add when it falls on the far side of the cluster.

```foundation
struct TypesetHit
```

#### Fields

##### `Index`

```foundation
Index i32
```

##### `Trailing`

```foundation
Trailing i32
```

##### `Inside`

```foundation
Inside bool
```

### `TypesetLayout`

A PangoLayout for documents: 72 dots per inch, no hinting, positions to the unit, tab stops and full justification.

```foundation
struct TypesetLayout
```

#### Methods

##### `AddTab`

Adds a tab stop at a position in pango units; decimal is the character a decimal stop aligns.

```foundation
fn AddTab(&self, alignment TabStopAlignment, position i32, decimal u32) void
```

##### `Breaks`

pango_layout_get_log_attrs_readonly: one entry per character and one for the end.

```foundation
fn Breaks(&self) TypesetBreaks
```

##### `ClearTabs`

```foundation
fn ClearTabs(&self) void
```

##### `Extents`

pango_layout_get_extents.

```foundation
fn Extents(&self) TypesetExtents
```

##### `FollowText`

pango_layout_set_auto_dir: every paragraph takes the direction of its first strong letter.

```foundation
fn FollowText(&self) void
```

##### `GetFontDescription`

```foundation
fn GetFontDescription(&self) FontDescription
```

##### `GetText`

```foundation
fn GetText(&self) String
```

##### `IndexToX`

pango_layout_line_index_to_x.

```foundation
fn IndexToX(&self, line i32, index i32, trailing bool) i32
```

##### `LineBaseline`

The baseline of a line from the top of the layout.

```foundation
fn LineBaseline(&self, line i32) i32
```

##### `LineCount`

```foundation
fn LineCount(&self) i32
```

##### `LineExtents`

pango_layout_line_get_extents: from the left end of the line and its baseline.

```foundation
fn LineExtents(&self, line i32) TypesetExtents
```

##### `LineRange`

The first byte of a line and its length.

```foundation
fn LineRange(&self, line i32) [2]i32
```

##### `PlacedLineExtents`

pango_layout_iter_get_line_extents: from the top left of the layout.

```foundation
fn PlacedLineExtents(&self, line i32) TypesetExtents
```

##### `Runs`

The runs of a line from left to right.

```foundation
fn Runs(&self, line i32) TypesetRuns
```

##### `SetAlignment`

```foundation
fn SetAlignment(&self, alignment LayoutAlignment) void
```

##### `SetAttributes`

```foundation
fn SetAttributes(&self, &attributes AttrList) void
```

##### `SetFontDescription`

```foundation
fn SetFontDescription(&self, font FontDescription) void
```

##### `SetIndent`

In pango units: a positive indent moves the first line of a paragraph, a negative one the other lines.

```foundation
fn SetIndent(&self, indent i32) void
```

##### `SetJustify`

```foundation
fn SetJustify(&self, justify bool) void
```

##### `SetJustifyLastLine`

```foundation
fn SetJustifyLastLine(&self, justify bool) void
```

##### `SetLineSpacing`

pango_layout_set_line_spacing: the distance of baselines as a factor of the font height, 0 for the natural one.

```foundation
fn SetLineSpacing(&self, factor f64) void
```

##### `SetSpacing`

In pango units: room between lines, unused while a line spacing factor is set.

```foundation
fn SetSpacing(&self, spacing i32) void
```

##### `SetText`

```foundation
fn SetText(&self, value String) void
```

##### `SetWidth`

In pango units, -1 for one line per paragraph.

```foundation
fn SetWidth(&self, width i32) void
```

##### `SetWrap`

```foundation
fn SetWrap(&self, wrap WrapMode) void
```

##### `UnknownGlyphs`

```foundation
fn UnknownGlyphs(&self) i32
```

##### `XToIndex`

pango_layout_line_x_to_index.

```foundation
fn XToIndex(&self, line i32, x i32) TypesetHit
```

##### `XyToIndex`

pango_layout_xy_to_index.

```foundation
fn XyToIndex(&self, x i32, y i32) TypesetHit
```

### `TypesetRun`

A run of one font on a line, with what a document writer needs to embed it.

```foundation
struct TypesetRun
```

#### Fields

##### `Offset`

The bytes of the text the run covers.

```foundation
Offset i32
```

##### `Length`

```foundation
Length i32
```

##### `Level`

```foundation
Level i32
```

##### `FontFile`

```foundation
FontFile String
```

##### `FontIndex`

```foundation
FontIndex i32
```

##### `Embolden`

```foundation
Embolden bool
```

##### `Size`

```foundation
Size f64
```

##### `X`

```foundation
X f64
```

##### `Width`

```foundation
Width f64
```

##### `Foreground`

```foundation
Foreground Option<[3]f64>
```

##### `ForegroundAlpha`

```foundation
ForegroundAlpha Option<f64>
```

##### `Underline`

0 none, 1 single, 2 double.

```foundation
Underline i32
```

##### `Strikethrough`

```foundation
Strikethrough bool
```

##### `UnderlinePosition`

```foundation
UnderlinePosition f64
```

##### `UnderlineThickness`

```foundation
UnderlineThickness f64
```

##### `StrikethroughPosition`

```foundation
StrikethroughPosition f64
```

##### `StrikethroughThickness`

```foundation
StrikethroughThickness f64
```

#### Methods

##### `GlyphAt`

```foundation
fn GlyphAt(&self, index i32) TypesetGlyph
```

##### `GlyphCount`

```foundation
fn GlyphCount(&self) i32
```

### `TypesetRuns`

```foundation
struct TypesetRuns
```

#### Methods

##### `Count`

```foundation
fn Count(&self) i32
```

##### `Visit`

Lends a run; nothing happens when there is none at index.

```foundation
fn Visit(&self, index i32, visit fn(&TypesetRun) void) void
```

### `UiDispatcher`

A handle on the UI thread's loop that any thread can hold: functions posted through it run on the UI
thread in the order they were posted, as g_main_context_invoke on the default context does.

```foundation
struct UiDispatcher
```

#### Methods

##### `Clone`

Another handle on the same UI loop.

```foundation
fn Clone(self) UiDispatcher
```

##### `Post`

Queues callback and wakes the UI loop; the loop runs it between two iterations.

```foundation
fn Post(self, $callback transferable fn() void) void
```

##### `Posting`

Post for a task: the caller suspends on the returned task instead of running others meanwhile.

```foundation
fn Posting(self, $callback transferable fn() void) Task<void>
```

### `UiState`

Everything the widgets of one UI thread share: the widget tree, its CSS tree and the theme.

```foundation
struct UiState
```

### `UiThread`

Ties a handle to the thread that created it; the raw marker keeps handles off other threads.

```foundation
struct UiThread
```

### `UriLaunchResult`

The result of gtk_uri_launcher_launch, tied to the launcher that started it.

```foundation
struct UriLaunchResult
```

### `UriLauncher`

GtkUriLauncher: opens a URI with the default handler.

```foundation
struct UriLauncher
```

#### Methods

##### `CanLaunch`

gtk_uri_launcher_can_launch.

```foundation
fn CanLaunch(self, parent Option<Window>) bool
```

##### `GetUri`

gtk_uri_launcher_get_uri.

```foundation
fn GetUri(self) Option<String>
```

##### `Launch`

gtk_uri_launcher_launch with gtk_uri_launcher_launch_finish.

```foundation
fn Launch(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>) Task<Result<bool, LaunchError>>
```

##### `LaunchAsync`

```foundation
fn LaunchAsync(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>, $ready fn(UriLauncher, $UriLaunchResult) void) void
```

##### `LaunchFinish`

```foundation
fn LaunchFinish(self, $result UriLaunchResult) Result<bool, LaunchError>
```

##### `SetUri`

gtk_uri_launcher_set_uri.

```foundation
fn SetUri(self, uri Option<String>) void
```

### `Video`

GtkVideo.

```foundation
struct Video
```

Implements: `Widget`, `IsVideo`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `Viewport`

GtkViewport.

```foundation
struct Viewport
```

Implements: `Widget`.

#### Methods

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetHadjustment`

```foundation
fn GetHadjustment(self) Adjustment
```

##### `GetHscrollPolicy`

```foundation
fn GetHscrollPolicy(self) ScrollablePolicy
```

##### `GetScrollToFocus`

```foundation
fn GetScrollToFocus(self) bool
```

##### `GetVadjustment`

```foundation
fn GetVadjustment(self) Adjustment
```

##### `GetVscrollPolicy`

```foundation
fn GetVscrollPolicy(self) ScrollablePolicy
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `ScrollTo`

```foundation
fn ScrollTo(self, descendant Widget) void
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
```

##### `SetHadjustment`

```foundation
fn SetHadjustment(self, adjustment Adjustment) void
```

##### `SetHscrollPolicy`

```foundation
fn SetHscrollPolicy(self, policy ScrollablePolicy) void
```

##### `SetScrollToFocus`

gtk_viewport_set_scroll_to_focus.

```foundation
fn SetScrollToFocus(self, scrollToFocus bool) void
```

##### `SetVadjustment`

```foundation
fn SetVadjustment(self, adjustment Adjustment) void
```

##### `SetVscrollPolicy`

```foundation
fn SetVscrollPolicy(self, policy ScrollablePolicy) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

### `VkAllocationCallbacks`

```foundation
struct VkAllocationCallbacks
```

#### Fields

##### `PUserData`

```foundation
PUserData *void
```

##### `PfnAllocation`

```foundation
PfnAllocation *void
```

##### `PfnReallocation`

```foundation
PfnReallocation *void
```

##### `PfnFree`

```foundation
PfnFree *void
```

##### `PfnInternalAllocation`

```foundation
PfnInternalAllocation *void
```

##### `PfnInternalFree`

```foundation
PfnInternalFree *void
```

### `VkApplicationInfo`

```foundation
struct VkApplicationInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `PApplicationName`

```foundation
PApplicationName *const u8
```

##### `ApplicationVersion`

```foundation
ApplicationVersion u32
```

##### `PEngineName`

```foundation
PEngineName *const u8
```

##### `EngineVersion`

```foundation
EngineVersion u32
```

##### `ApiVersion`

```foundation
ApiVersion u32
```

### `VkBufferCreateInfo`

```foundation
struct VkBufferCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `Size`

```foundation
Size u64
```

##### `Usage`

```foundation
Usage u32
```

##### `SharingMode`

```foundation
SharingMode u32
```

##### `QueueFamilyIndexCount`

```foundation
QueueFamilyIndexCount u32
```

##### `PQueueFamilyIndices`

```foundation
PQueueFamilyIndices *const u32
```

### `VkBufferImageCopy`

```foundation
struct VkBufferImageCopy
```

#### Fields

##### `BufferOffset`

```foundation
BufferOffset u64
```

##### `BufferRowLength`

```foundation
BufferRowLength u32
```

##### `BufferImageHeight`

```foundation
BufferImageHeight u32
```

##### `ImageSubresource`

```foundation
ImageSubresource VkImageSubresourceLayers
```

##### `ImageOffset`

```foundation
ImageOffset VkOffset3D
```

##### `ImageExtent`

```foundation
ImageExtent VkExtent3D
```

### `VkBufferMemoryBarrier`

```foundation
struct VkBufferMemoryBarrier
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `SrcAccessMask`

```foundation
SrcAccessMask u32
```

##### `DstAccessMask`

```foundation
DstAccessMask u32
```

##### `SrcQueueFamilyIndex`

```foundation
SrcQueueFamilyIndex u32
```

##### `DstQueueFamilyIndex`

```foundation
DstQueueFamilyIndex u32
```

##### `Buffer`

```foundation
Buffer u64
```

##### `Offset`

```foundation
Offset u64
```

##### `Size`

```foundation
Size u64
```

### `VkClearDepthStencilValue`

```foundation
struct VkClearDepthStencilValue
```

#### Fields

##### `Depth`

```foundation
Depth f32
```

##### `Stencil`

```foundation
Stencil u32
```

### `VkCommandBufferAllocateInfo`

```foundation
struct VkCommandBufferAllocateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `CommandPool`

```foundation
CommandPool u64
```

##### `Level`

```foundation
Level u32
```

##### `CommandBufferCount`

```foundation
CommandBufferCount u32
```

### `VkCommandBufferBeginInfo`

```foundation
struct VkCommandBufferBeginInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `PInheritanceInfo`

```foundation
PInheritanceInfo *const VkCommandBufferInheritanceInfo
```

### `VkCommandBufferInheritanceInfo`

```foundation
struct VkCommandBufferInheritanceInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `RenderPass`

```foundation
RenderPass u64
```

##### `Subpass`

```foundation
Subpass u32
```

##### `Framebuffer`

```foundation
Framebuffer u64
```

##### `OcclusionQueryEnable`

```foundation
OcclusionQueryEnable u32
```

##### `QueryFlags`

```foundation
QueryFlags u32
```

##### `PipelineStatistics`

```foundation
PipelineStatistics u32
```

### `VkCommandPoolCreateInfo`

```foundation
struct VkCommandPoolCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `QueueFamilyIndex`

```foundation
QueueFamilyIndex u32
```

### `VkComponentMapping`

```foundation
struct VkComponentMapping
```

#### Fields

##### `R`

```foundation
R u32
```

##### `G`

```foundation
G u32
```

##### `B`

```foundation
B u32
```

##### `A`

```foundation
A u32
```

### `VkCopyDescriptorSet`

```foundation
struct VkCopyDescriptorSet
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `SrcSet`

```foundation
SrcSet u64
```

##### `SrcBinding`

```foundation
SrcBinding u32
```

##### `SrcArrayElement`

```foundation
SrcArrayElement u32
```

##### `DstSet`

```foundation
DstSet u64
```

##### `DstBinding`

```foundation
DstBinding u32
```

##### `DstArrayElement`

```foundation
DstArrayElement u32
```

##### `DescriptorCount`

```foundation
DescriptorCount u32
```

### `VkDescriptorBufferInfo`

```foundation
struct VkDescriptorBufferInfo
```

#### Fields

##### `Buffer`

```foundation
Buffer u64
```

##### `Offset`

```foundation
Offset u64
```

##### `Range`

```foundation
Range u64
```

### `VkDescriptorImageInfo`

```foundation
struct VkDescriptorImageInfo
```

#### Fields

##### `Sampler`

```foundation
Sampler u64
```

##### `ImageView`

```foundation
ImageView u64
```

##### `ImageLayout`

```foundation
ImageLayout u32
```

### `VkDescriptorPoolCreateInfo`

```foundation
struct VkDescriptorPoolCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `MaxSets`

```foundation
MaxSets u32
```

##### `PoolSizeCount`

```foundation
PoolSizeCount u32
```

##### `PPoolSizes`

```foundation
PPoolSizes *const VkDescriptorPoolSize
```

### `VkDescriptorPoolSize`

```foundation
struct VkDescriptorPoolSize
```

#### Fields

##### `Type`

```foundation
Type u32
```

##### `DescriptorCount`

```foundation
DescriptorCount u32
```

### `VkDescriptorSetAllocateInfo`

```foundation
struct VkDescriptorSetAllocateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `DescriptorPool`

```foundation
DescriptorPool u64
```

##### `DescriptorSetCount`

```foundation
DescriptorSetCount u32
```

##### `PSetLayouts`

```foundation
PSetLayouts *const u64
```

### `VkDescriptorSetLayoutBinding`

```foundation
struct VkDescriptorSetLayoutBinding
```

#### Fields

##### `Binding`

```foundation
Binding u32
```

##### `DescriptorType`

```foundation
DescriptorType u32
```

##### `DescriptorCount`

```foundation
DescriptorCount u32
```

##### `StageFlags`

```foundation
StageFlags u32
```

##### `PImmutableSamplers`

```foundation
PImmutableSamplers *const u64
```

### `VkDescriptorSetLayoutCreateInfo`

```foundation
struct VkDescriptorSetLayoutCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `BindingCount`

```foundation
BindingCount u32
```

##### `PBindings`

```foundation
PBindings *const VkDescriptorSetLayoutBinding
```

### `VkDeviceCreateInfo`

```foundation
struct VkDeviceCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `QueueCreateInfoCount`

```foundation
QueueCreateInfoCount u32
```

##### `PQueueCreateInfos`

```foundation
PQueueCreateInfos *const VkDeviceQueueCreateInfo
```

##### `EnabledLayerCount`

```foundation
EnabledLayerCount u32
```

##### `PpEnabledLayerNames`

```foundation
PpEnabledLayerNames *const *const u8
```

##### `EnabledExtensionCount`

```foundation
EnabledExtensionCount u32
```

##### `PpEnabledExtensionNames`

```foundation
PpEnabledExtensionNames *const *const u8
```

##### `PEnabledFeatures`

```foundation
PEnabledFeatures *const VkPhysicalDeviceFeatures
```

### `VkDeviceQueueCreateInfo`

```foundation
struct VkDeviceQueueCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `QueueFamilyIndex`

```foundation
QueueFamilyIndex u32
```

##### `QueueCount`

```foundation
QueueCount u32
```

##### `PQueuePriorities`

```foundation
PQueuePriorities *const f32
```

### `VkExtent2D`

```foundation
struct VkExtent2D
```

#### Fields

##### `Width`

```foundation
Width u32
```

##### `Height`

```foundation
Height u32
```

### `VkExtent3D`

```foundation
struct VkExtent3D
```

#### Fields

##### `Width`

```foundation
Width u32
```

##### `Height`

```foundation
Height u32
```

##### `Depth`

```foundation
Depth u32
```

### `VkFenceCreateInfo`

```foundation
struct VkFenceCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

### `VkGraphicsPipelineCreateInfo`

```foundation
struct VkGraphicsPipelineCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `StageCount`

```foundation
StageCount u32
```

##### `PStages`

```foundation
PStages *const VkPipelineShaderStageCreateInfo
```

##### `PVertexInputState`

```foundation
PVertexInputState *const VkPipelineVertexInputStateCreateInfo
```

##### `PInputAssemblyState`

```foundation
PInputAssemblyState *const VkPipelineInputAssemblyStateCreateInfo
```

##### `PTessellationState`

```foundation
PTessellationState *const VkPipelineTessellationStateCreateInfo
```

##### `PViewportState`

```foundation
PViewportState *const VkPipelineViewportStateCreateInfo
```

##### `PRasterizationState`

```foundation
PRasterizationState *const VkPipelineRasterizationStateCreateInfo
```

##### `PMultisampleState`

```foundation
PMultisampleState *const VkPipelineMultisampleStateCreateInfo
```

##### `PDepthStencilState`

```foundation
PDepthStencilState *const VkPipelineDepthStencilStateCreateInfo
```

##### `PColorBlendState`

```foundation
PColorBlendState *const VkPipelineColorBlendStateCreateInfo
```

##### `PDynamicState`

```foundation
PDynamicState *const VkPipelineDynamicStateCreateInfo
```

##### `Layout`

```foundation
Layout u64
```

##### `RenderPass`

```foundation
RenderPass u64
```

##### `Subpass`

```foundation
Subpass u32
```

##### `BasePipelineHandle`

```foundation
BasePipelineHandle u64
```

##### `BasePipelineIndex`

```foundation
BasePipelineIndex i32
```

### `VkImageCopy`

```foundation
struct VkImageCopy
```

#### Fields

##### `SrcSubresource`

```foundation
SrcSubresource VkImageSubresourceLayers
```

##### `SrcOffset`

```foundation
SrcOffset VkOffset3D
```

##### `DstSubresource`

```foundation
DstSubresource VkImageSubresourceLayers
```

##### `DstOffset`

```foundation
DstOffset VkOffset3D
```

##### `Extent`

```foundation
Extent VkExtent3D
```

### `VkImageCreateInfo`

```foundation
struct VkImageCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `ImageType`

```foundation
ImageType u32
```

##### `Format`

```foundation
Format u32
```

##### `Extent`

```foundation
Extent VkExtent3D
```

##### `MipLevels`

```foundation
MipLevels u32
```

##### `ArrayLayers`

```foundation
ArrayLayers u32
```

##### `Samples`

```foundation
Samples u32
```

##### `Tiling`

```foundation
Tiling u32
```

##### `Usage`

```foundation
Usage u32
```

##### `SharingMode`

```foundation
SharingMode u32
```

##### `QueueFamilyIndexCount`

```foundation
QueueFamilyIndexCount u32
```

##### `PQueueFamilyIndices`

```foundation
PQueueFamilyIndices *const u32
```

##### `InitialLayout`

```foundation
InitialLayout u32
```

### `VkImageMemoryBarrier`

```foundation
struct VkImageMemoryBarrier
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `SrcAccessMask`

```foundation
SrcAccessMask u32
```

##### `DstAccessMask`

```foundation
DstAccessMask u32
```

##### `OldLayout`

```foundation
OldLayout u32
```

##### `NewLayout`

```foundation
NewLayout u32
```

##### `SrcQueueFamilyIndex`

```foundation
SrcQueueFamilyIndex u32
```

##### `DstQueueFamilyIndex`

```foundation
DstQueueFamilyIndex u32
```

##### `Image`

```foundation
Image u64
```

##### `SubresourceRange`

```foundation
SubresourceRange VkImageSubresourceRange
```

### `VkImageSubresourceLayers`

```foundation
struct VkImageSubresourceLayers
```

#### Fields

##### `AspectMask`

```foundation
AspectMask u32
```

##### `MipLevel`

```foundation
MipLevel u32
```

##### `BaseArrayLayer`

```foundation
BaseArrayLayer u32
```

##### `LayerCount`

```foundation
LayerCount u32
```

### `VkImageSubresourceRange`

```foundation
struct VkImageSubresourceRange
```

#### Fields

##### `AspectMask`

```foundation
AspectMask u32
```

##### `BaseMipLevel`

```foundation
BaseMipLevel u32
```

##### `LevelCount`

```foundation
LevelCount u32
```

##### `BaseArrayLayer`

```foundation
BaseArrayLayer u32
```

##### `LayerCount`

```foundation
LayerCount u32
```

### `VkImageViewCreateInfo`

```foundation
struct VkImageViewCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `Image`

```foundation
Image u64
```

##### `ViewType`

```foundation
ViewType u32
```

##### `Format`

```foundation
Format u32
```

##### `Components`

```foundation
Components VkComponentMapping
```

##### `SubresourceRange`

```foundation
SubresourceRange VkImageSubresourceRange
```

### `VkInstanceCreateInfo`

```foundation
struct VkInstanceCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `PApplicationInfo`

```foundation
PApplicationInfo *const VkApplicationInfo
```

##### `EnabledLayerCount`

```foundation
EnabledLayerCount u32
```

##### `PpEnabledLayerNames`

```foundation
PpEnabledLayerNames *const *const u8
```

##### `EnabledExtensionCount`

```foundation
EnabledExtensionCount u32
```

##### `PpEnabledExtensionNames`

```foundation
PpEnabledExtensionNames *const *const u8
```

### `VkMemoryAllocateInfo`

```foundation
struct VkMemoryAllocateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `AllocationSize`

```foundation
AllocationSize u64
```

##### `MemoryTypeIndex`

```foundation
MemoryTypeIndex u32
```

### `VkMemoryBarrier`

```foundation
struct VkMemoryBarrier
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `SrcAccessMask`

```foundation
SrcAccessMask u32
```

##### `DstAccessMask`

```foundation
DstAccessMask u32
```

### `VkMemoryHeap`

```foundation
struct VkMemoryHeap
```

#### Fields

##### `Size`

```foundation
Size u64
```

##### `Flags`

```foundation
Flags u32
```

### `VkMemoryRequirements`

```foundation
struct VkMemoryRequirements
```

#### Fields

##### `Size`

```foundation
Size u64
```

##### `Alignment`

```foundation
Alignment u64
```

##### `MemoryTypeBits`

```foundation
MemoryTypeBits u32
```

### `VkMemoryType`

```foundation
struct VkMemoryType
```

#### Fields

##### `PropertyFlags`

```foundation
PropertyFlags u32
```

##### `HeapIndex`

```foundation
HeapIndex u32
```

### `VkOffset2D`

```foundation
struct VkOffset2D
```

#### Fields

##### `X`

```foundation
X i32
```

##### `Y`

```foundation
Y i32
```

### `VkOffset3D`

```foundation
struct VkOffset3D
```

#### Fields

##### `X`

```foundation
X i32
```

##### `Y`

```foundation
Y i32
```

##### `Z`

```foundation
Z i32
```

### `VkPhysicalDeviceDynamicRenderingFeatures`

```foundation
struct VkPhysicalDeviceDynamicRenderingFeatures
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *void
```

##### `DynamicRendering`

```foundation
DynamicRendering u32
```

### `VkPhysicalDeviceFeatures`

```foundation
struct VkPhysicalDeviceFeatures
```

#### Fields

##### `RobustBufferAccess`

```foundation
RobustBufferAccess u32
```

##### `FullDrawIndexUint32`

```foundation
FullDrawIndexUint32 u32
```

##### `ImageCubeArray`

```foundation
ImageCubeArray u32
```

##### `IndependentBlend`

```foundation
IndependentBlend u32
```

##### `GeometryShader`

```foundation
GeometryShader u32
```

##### `TessellationShader`

```foundation
TessellationShader u32
```

##### `SampleRateShading`

```foundation
SampleRateShading u32
```

##### `DualSrcBlend`

```foundation
DualSrcBlend u32
```

##### `LogicOp`

```foundation
LogicOp u32
```

##### `MultiDrawIndirect`

```foundation
MultiDrawIndirect u32
```

##### `DrawIndirectFirstInstance`

```foundation
DrawIndirectFirstInstance u32
```

##### `DepthClamp`

```foundation
DepthClamp u32
```

##### `DepthBiasClamp`

```foundation
DepthBiasClamp u32
```

##### `FillModeNonSolid`

```foundation
FillModeNonSolid u32
```

##### `DepthBounds`

```foundation
DepthBounds u32
```

##### `WideLines`

```foundation
WideLines u32
```

##### `LargePoints`

```foundation
LargePoints u32
```

##### `AlphaToOne`

```foundation
AlphaToOne u32
```

##### `MultiViewport`

```foundation
MultiViewport u32
```

##### `SamplerAnisotropy`

```foundation
SamplerAnisotropy u32
```

##### `TextureCompressionETC2`

```foundation
TextureCompressionETC2 u32
```

##### `TextureCompressionASTC_LDR`

```foundation
TextureCompressionASTC_LDR u32
```

##### `TextureCompressionBC`

```foundation
TextureCompressionBC u32
```

##### `OcclusionQueryPrecise`

```foundation
OcclusionQueryPrecise u32
```

##### `PipelineStatisticsQuery`

```foundation
PipelineStatisticsQuery u32
```

##### `VertexPipelineStoresAndAtomics`

```foundation
VertexPipelineStoresAndAtomics u32
```

##### `FragmentStoresAndAtomics`

```foundation
FragmentStoresAndAtomics u32
```

##### `ShaderTessellationAndGeometryPointSize`

```foundation
ShaderTessellationAndGeometryPointSize u32
```

##### `ShaderImageGatherExtended`

```foundation
ShaderImageGatherExtended u32
```

##### `ShaderStorageImageExtendedFormats`

```foundation
ShaderStorageImageExtendedFormats u32
```

##### `ShaderStorageImageMultisample`

```foundation
ShaderStorageImageMultisample u32
```

##### `ShaderStorageImageReadWithoutFormat`

```foundation
ShaderStorageImageReadWithoutFormat u32
```

##### `ShaderStorageImageWriteWithoutFormat`

```foundation
ShaderStorageImageWriteWithoutFormat u32
```

##### `ShaderUniformBufferArrayDynamicIndexing`

```foundation
ShaderUniformBufferArrayDynamicIndexing u32
```

##### `ShaderSampledImageArrayDynamicIndexing`

```foundation
ShaderSampledImageArrayDynamicIndexing u32
```

##### `ShaderStorageBufferArrayDynamicIndexing`

```foundation
ShaderStorageBufferArrayDynamicIndexing u32
```

##### `ShaderStorageImageArrayDynamicIndexing`

```foundation
ShaderStorageImageArrayDynamicIndexing u32
```

##### `ShaderClipDistance`

```foundation
ShaderClipDistance u32
```

##### `ShaderCullDistance`

```foundation
ShaderCullDistance u32
```

##### `ShaderFloat64`

```foundation
ShaderFloat64 u32
```

##### `ShaderInt64`

```foundation
ShaderInt64 u32
```

##### `ShaderInt16`

```foundation
ShaderInt16 u32
```

##### `ShaderResourceResidency`

```foundation
ShaderResourceResidency u32
```

##### `ShaderResourceMinLod`

```foundation
ShaderResourceMinLod u32
```

##### `SparseBinding`

```foundation
SparseBinding u32
```

##### `SparseResidencyBuffer`

```foundation
SparseResidencyBuffer u32
```

##### `SparseResidencyImage2D`

```foundation
SparseResidencyImage2D u32
```

##### `SparseResidencyImage3D`

```foundation
SparseResidencyImage3D u32
```

##### `SparseResidency2Samples`

```foundation
SparseResidency2Samples u32
```

##### `SparseResidency4Samples`

```foundation
SparseResidency4Samples u32
```

##### `SparseResidency8Samples`

```foundation
SparseResidency8Samples u32
```

##### `SparseResidency16Samples`

```foundation
SparseResidency16Samples u32
```

##### `SparseResidencyAliased`

```foundation
SparseResidencyAliased u32
```

##### `VariableMultisampleRate`

```foundation
VariableMultisampleRate u32
```

##### `InheritedQueries`

```foundation
InheritedQueries u32
```

### `VkPhysicalDeviceLimits`

```foundation
struct VkPhysicalDeviceLimits
```

#### Fields

##### `MaxImageDimension1D`

```foundation
MaxImageDimension1D u32
```

##### `MaxImageDimension2D`

```foundation
MaxImageDimension2D u32
```

##### `MaxImageDimension3D`

```foundation
MaxImageDimension3D u32
```

##### `MaxImageDimensionCube`

```foundation
MaxImageDimensionCube u32
```

##### `MaxImageArrayLayers`

```foundation
MaxImageArrayLayers u32
```

##### `MaxTexelBufferElements`

```foundation
MaxTexelBufferElements u32
```

##### `MaxUniformBufferRange`

```foundation
MaxUniformBufferRange u32
```

##### `MaxStorageBufferRange`

```foundation
MaxStorageBufferRange u32
```

##### `MaxPushConstantsSize`

```foundation
MaxPushConstantsSize u32
```

##### `MaxMemoryAllocationCount`

```foundation
MaxMemoryAllocationCount u32
```

##### `MaxSamplerAllocationCount`

```foundation
MaxSamplerAllocationCount u32
```

##### `BufferImageGranularity`

```foundation
BufferImageGranularity u64
```

##### `SparseAddressSpaceSize`

```foundation
SparseAddressSpaceSize u64
```

##### `MaxBoundDescriptorSets`

```foundation
MaxBoundDescriptorSets u32
```

##### `MaxPerStageDescriptorSamplers`

```foundation
MaxPerStageDescriptorSamplers u32
```

##### `MaxPerStageDescriptorUniformBuffers`

```foundation
MaxPerStageDescriptorUniformBuffers u32
```

##### `MaxPerStageDescriptorStorageBuffers`

```foundation
MaxPerStageDescriptorStorageBuffers u32
```

##### `MaxPerStageDescriptorSampledImages`

```foundation
MaxPerStageDescriptorSampledImages u32
```

##### `MaxPerStageDescriptorStorageImages`

```foundation
MaxPerStageDescriptorStorageImages u32
```

##### `MaxPerStageDescriptorInputAttachments`

```foundation
MaxPerStageDescriptorInputAttachments u32
```

##### `MaxPerStageResources`

```foundation
MaxPerStageResources u32
```

##### `MaxDescriptorSetSamplers`

```foundation
MaxDescriptorSetSamplers u32
```

##### `MaxDescriptorSetUniformBuffers`

```foundation
MaxDescriptorSetUniformBuffers u32
```

##### `MaxDescriptorSetUniformBuffersDynamic`

```foundation
MaxDescriptorSetUniformBuffersDynamic u32
```

##### `MaxDescriptorSetStorageBuffers`

```foundation
MaxDescriptorSetStorageBuffers u32
```

##### `MaxDescriptorSetStorageBuffersDynamic`

```foundation
MaxDescriptorSetStorageBuffersDynamic u32
```

##### `MaxDescriptorSetSampledImages`

```foundation
MaxDescriptorSetSampledImages u32
```

##### `MaxDescriptorSetStorageImages`

```foundation
MaxDescriptorSetStorageImages u32
```

##### `MaxDescriptorSetInputAttachments`

```foundation
MaxDescriptorSetInputAttachments u32
```

##### `MaxVertexInputAttributes`

```foundation
MaxVertexInputAttributes u32
```

##### `MaxVertexInputBindings`

```foundation
MaxVertexInputBindings u32
```

##### `MaxVertexInputAttributeOffset`

```foundation
MaxVertexInputAttributeOffset u32
```

##### `MaxVertexInputBindingStride`

```foundation
MaxVertexInputBindingStride u32
```

##### `MaxVertexOutputComponents`

```foundation
MaxVertexOutputComponents u32
```

##### `MaxTessellationGenerationLevel`

```foundation
MaxTessellationGenerationLevel u32
```

##### `MaxTessellationPatchSize`

```foundation
MaxTessellationPatchSize u32
```

##### `MaxTessellationControlPerVertexInputComponents`

```foundation
MaxTessellationControlPerVertexInputComponents u32
```

##### `MaxTessellationControlPerVertexOutputComponents`

```foundation
MaxTessellationControlPerVertexOutputComponents u32
```

##### `MaxTessellationControlPerPatchOutputComponents`

```foundation
MaxTessellationControlPerPatchOutputComponents u32
```

##### `MaxTessellationControlTotalOutputComponents`

```foundation
MaxTessellationControlTotalOutputComponents u32
```

##### `MaxTessellationEvaluationInputComponents`

```foundation
MaxTessellationEvaluationInputComponents u32
```

##### `MaxTessellationEvaluationOutputComponents`

```foundation
MaxTessellationEvaluationOutputComponents u32
```

##### `MaxGeometryShaderInvocations`

```foundation
MaxGeometryShaderInvocations u32
```

##### `MaxGeometryInputComponents`

```foundation
MaxGeometryInputComponents u32
```

##### `MaxGeometryOutputComponents`

```foundation
MaxGeometryOutputComponents u32
```

##### `MaxGeometryOutputVertices`

```foundation
MaxGeometryOutputVertices u32
```

##### `MaxGeometryTotalOutputComponents`

```foundation
MaxGeometryTotalOutputComponents u32
```

##### `MaxFragmentInputComponents`

```foundation
MaxFragmentInputComponents u32
```

##### `MaxFragmentOutputAttachments`

```foundation
MaxFragmentOutputAttachments u32
```

##### `MaxFragmentDualSrcAttachments`

```foundation
MaxFragmentDualSrcAttachments u32
```

##### `MaxFragmentCombinedOutputResources`

```foundation
MaxFragmentCombinedOutputResources u32
```

##### `MaxComputeSharedMemorySize`

```foundation
MaxComputeSharedMemorySize u32
```

##### `MaxComputeWorkGroupCount`

```foundation
MaxComputeWorkGroupCount [3]u32
```

##### `MaxComputeWorkGroupInvocations`

```foundation
MaxComputeWorkGroupInvocations u32
```

##### `MaxComputeWorkGroupSize`

```foundation
MaxComputeWorkGroupSize [3]u32
```

##### `SubPixelPrecisionBits`

```foundation
SubPixelPrecisionBits u32
```

##### `SubTexelPrecisionBits`

```foundation
SubTexelPrecisionBits u32
```

##### `MipmapPrecisionBits`

```foundation
MipmapPrecisionBits u32
```

##### `MaxDrawIndexedIndexValue`

```foundation
MaxDrawIndexedIndexValue u32
```

##### `MaxDrawIndirectCount`

```foundation
MaxDrawIndirectCount u32
```

##### `MaxSamplerLodBias`

```foundation
MaxSamplerLodBias f32
```

##### `MaxSamplerAnisotropy`

```foundation
MaxSamplerAnisotropy f32
```

##### `MaxViewports`

```foundation
MaxViewports u32
```

##### `MaxViewportDimensions`

```foundation
MaxViewportDimensions [2]u32
```

##### `ViewportBoundsRange`

```foundation
ViewportBoundsRange [2]f32
```

##### `ViewportSubPixelBits`

```foundation
ViewportSubPixelBits u32
```

##### `MinMemoryMapAlignment`

```foundation
MinMemoryMapAlignment usize
```

##### `MinTexelBufferOffsetAlignment`

```foundation
MinTexelBufferOffsetAlignment u64
```

##### `MinUniformBufferOffsetAlignment`

```foundation
MinUniformBufferOffsetAlignment u64
```

##### `MinStorageBufferOffsetAlignment`

```foundation
MinStorageBufferOffsetAlignment u64
```

##### `MinTexelOffset`

```foundation
MinTexelOffset i32
```

##### `MaxTexelOffset`

```foundation
MaxTexelOffset u32
```

##### `MinTexelGatherOffset`

```foundation
MinTexelGatherOffset i32
```

##### `MaxTexelGatherOffset`

```foundation
MaxTexelGatherOffset u32
```

##### `MinInterpolationOffset`

```foundation
MinInterpolationOffset f32
```

##### `MaxInterpolationOffset`

```foundation
MaxInterpolationOffset f32
```

##### `SubPixelInterpolationOffsetBits`

```foundation
SubPixelInterpolationOffsetBits u32
```

##### `MaxFramebufferWidth`

```foundation
MaxFramebufferWidth u32
```

##### `MaxFramebufferHeight`

```foundation
MaxFramebufferHeight u32
```

##### `MaxFramebufferLayers`

```foundation
MaxFramebufferLayers u32
```

##### `FramebufferColorSampleCounts`

```foundation
FramebufferColorSampleCounts u32
```

##### `FramebufferDepthSampleCounts`

```foundation
FramebufferDepthSampleCounts u32
```

##### `FramebufferStencilSampleCounts`

```foundation
FramebufferStencilSampleCounts u32
```

##### `FramebufferNoAttachmentsSampleCounts`

```foundation
FramebufferNoAttachmentsSampleCounts u32
```

##### `MaxColorAttachments`

```foundation
MaxColorAttachments u32
```

##### `SampledImageColorSampleCounts`

```foundation
SampledImageColorSampleCounts u32
```

##### `SampledImageIntegerSampleCounts`

```foundation
SampledImageIntegerSampleCounts u32
```

##### `SampledImageDepthSampleCounts`

```foundation
SampledImageDepthSampleCounts u32
```

##### `SampledImageStencilSampleCounts`

```foundation
SampledImageStencilSampleCounts u32
```

##### `StorageImageSampleCounts`

```foundation
StorageImageSampleCounts u32
```

##### `MaxSampleMaskWords`

```foundation
MaxSampleMaskWords u32
```

##### `TimestampComputeAndGraphics`

```foundation
TimestampComputeAndGraphics u32
```

##### `TimestampPeriod`

```foundation
TimestampPeriod f32
```

##### `MaxClipDistances`

```foundation
MaxClipDistances u32
```

##### `MaxCullDistances`

```foundation
MaxCullDistances u32
```

##### `MaxCombinedClipAndCullDistances`

```foundation
MaxCombinedClipAndCullDistances u32
```

##### `DiscreteQueuePriorities`

```foundation
DiscreteQueuePriorities u32
```

##### `PointSizeRange`

```foundation
PointSizeRange [2]f32
```

##### `LineWidthRange`

```foundation
LineWidthRange [2]f32
```

##### `PointSizeGranularity`

```foundation
PointSizeGranularity f32
```

##### `LineWidthGranularity`

```foundation
LineWidthGranularity f32
```

##### `StrictLines`

```foundation
StrictLines u32
```

##### `StandardSampleLocations`

```foundation
StandardSampleLocations u32
```

##### `OptimalBufferCopyOffsetAlignment`

```foundation
OptimalBufferCopyOffsetAlignment u64
```

##### `OptimalBufferCopyRowPitchAlignment`

```foundation
OptimalBufferCopyRowPitchAlignment u64
```

##### `NonCoherentAtomSize`

```foundation
NonCoherentAtomSize u64
```

### `VkPhysicalDeviceMemoryProperties`

```foundation
struct VkPhysicalDeviceMemoryProperties
```

#### Fields

##### `MemoryTypeCount`

```foundation
MemoryTypeCount u32
```

##### `MemoryTypes`

```foundation
MemoryTypes [32]VkMemoryType
```

##### `MemoryHeapCount`

```foundation
MemoryHeapCount u32
```

##### `MemoryHeaps`

```foundation
MemoryHeaps [16]VkMemoryHeap
```

### `VkPhysicalDeviceProperties`

```foundation
struct VkPhysicalDeviceProperties
```

#### Fields

##### `ApiVersion`

```foundation
ApiVersion u32
```

##### `DriverVersion`

```foundation
DriverVersion u32
```

##### `VendorID`

```foundation
VendorID u32
```

##### `DeviceID`

```foundation
DeviceID u32
```

##### `DeviceType`

```foundation
DeviceType u32
```

##### `DeviceName`

```foundation
DeviceName [256]u8
```

##### `PipelineCacheUUID`

```foundation
PipelineCacheUUID [16]u8
```

##### `Limits`

```foundation
Limits VkPhysicalDeviceLimits
```

##### `SparseProperties`

```foundation
SparseProperties VkPhysicalDeviceSparseProperties
```

### `VkPhysicalDeviceSparseProperties`

```foundation
struct VkPhysicalDeviceSparseProperties
```

#### Fields

##### `ResidencyStandard2DBlockShape`

```foundation
ResidencyStandard2DBlockShape u32
```

##### `ResidencyStandard2DMultisampleBlockShape`

```foundation
ResidencyStandard2DMultisampleBlockShape u32
```

##### `ResidencyStandard3DBlockShape`

```foundation
ResidencyStandard3DBlockShape u32
```

##### `ResidencyAlignedMipSize`

```foundation
ResidencyAlignedMipSize u32
```

##### `ResidencyNonResidentStrict`

```foundation
ResidencyNonResidentStrict u32
```

### `VkPipelineColorBlendAttachmentState`

```foundation
struct VkPipelineColorBlendAttachmentState
```

#### Fields

##### `BlendEnable`

```foundation
BlendEnable u32
```

##### `SrcColorBlendFactor`

```foundation
SrcColorBlendFactor u32
```

##### `DstColorBlendFactor`

```foundation
DstColorBlendFactor u32
```

##### `ColorBlendOp`

```foundation
ColorBlendOp u32
```

##### `SrcAlphaBlendFactor`

```foundation
SrcAlphaBlendFactor u32
```

##### `DstAlphaBlendFactor`

```foundation
DstAlphaBlendFactor u32
```

##### `AlphaBlendOp`

```foundation
AlphaBlendOp u32
```

##### `ColorWriteMask`

```foundation
ColorWriteMask u32
```

### `VkPipelineColorBlendStateCreateInfo`

```foundation
struct VkPipelineColorBlendStateCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `LogicOpEnable`

```foundation
LogicOpEnable u32
```

##### `LogicOp`

```foundation
LogicOp u32
```

##### `AttachmentCount`

```foundation
AttachmentCount u32
```

##### `PAttachments`

```foundation
PAttachments *const VkPipelineColorBlendAttachmentState
```

##### `BlendConstants`

```foundation
BlendConstants [4]f32
```

### `VkPipelineDepthStencilStateCreateInfo`

```foundation
struct VkPipelineDepthStencilStateCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `DepthTestEnable`

```foundation
DepthTestEnable u32
```

##### `DepthWriteEnable`

```foundation
DepthWriteEnable u32
```

##### `DepthCompareOp`

```foundation
DepthCompareOp u32
```

##### `DepthBoundsTestEnable`

```foundation
DepthBoundsTestEnable u32
```

##### `StencilTestEnable`

```foundation
StencilTestEnable u32
```

##### `Front`

```foundation
Front VkStencilOpState
```

##### `Back`

```foundation
Back VkStencilOpState
```

##### `MinDepthBounds`

```foundation
MinDepthBounds f32
```

##### `MaxDepthBounds`

```foundation
MaxDepthBounds f32
```

### `VkPipelineDynamicStateCreateInfo`

```foundation
struct VkPipelineDynamicStateCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `DynamicStateCount`

```foundation
DynamicStateCount u32
```

##### `PDynamicStates`

```foundation
PDynamicStates *const u32
```

### `VkPipelineInputAssemblyStateCreateInfo`

```foundation
struct VkPipelineInputAssemblyStateCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `Topology`

```foundation
Topology u32
```

##### `PrimitiveRestartEnable`

```foundation
PrimitiveRestartEnable u32
```

### `VkPipelineLayoutCreateInfo`

```foundation
struct VkPipelineLayoutCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `SetLayoutCount`

```foundation
SetLayoutCount u32
```

##### `PSetLayouts`

```foundation
PSetLayouts *const u64
```

##### `PushConstantRangeCount`

```foundation
PushConstantRangeCount u32
```

##### `PPushConstantRanges`

```foundation
PPushConstantRanges *const VkPushConstantRange
```

### `VkPipelineMultisampleStateCreateInfo`

```foundation
struct VkPipelineMultisampleStateCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `RasterizationSamples`

```foundation
RasterizationSamples u32
```

##### `SampleShadingEnable`

```foundation
SampleShadingEnable u32
```

##### `MinSampleShading`

```foundation
MinSampleShading f32
```

##### `PSampleMask`

```foundation
PSampleMask *const u32
```

##### `AlphaToCoverageEnable`

```foundation
AlphaToCoverageEnable u32
```

##### `AlphaToOneEnable`

```foundation
AlphaToOneEnable u32
```

### `VkPipelineRasterizationStateCreateInfo`

```foundation
struct VkPipelineRasterizationStateCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `DepthClampEnable`

```foundation
DepthClampEnable u32
```

##### `RasterizerDiscardEnable`

```foundation
RasterizerDiscardEnable u32
```

##### `PolygonMode`

```foundation
PolygonMode u32
```

##### `CullMode`

```foundation
CullMode u32
```

##### `FrontFace`

```foundation
FrontFace u32
```

##### `DepthBiasEnable`

```foundation
DepthBiasEnable u32
```

##### `DepthBiasConstantFactor`

```foundation
DepthBiasConstantFactor f32
```

##### `DepthBiasClamp`

```foundation
DepthBiasClamp f32
```

##### `DepthBiasSlopeFactor`

```foundation
DepthBiasSlopeFactor f32
```

##### `LineWidth`

```foundation
LineWidth f32
```

### `VkPipelineRenderingCreateInfo`

```foundation
struct VkPipelineRenderingCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `ViewMask`

```foundation
ViewMask u32
```

##### `ColorAttachmentCount`

```foundation
ColorAttachmentCount u32
```

##### `PColorAttachmentFormats`

```foundation
PColorAttachmentFormats *const u32
```

##### `DepthAttachmentFormat`

```foundation
DepthAttachmentFormat u32
```

##### `StencilAttachmentFormat`

```foundation
StencilAttachmentFormat u32
```

### `VkPipelineShaderStageCreateInfo`

```foundation
struct VkPipelineShaderStageCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `Stage`

```foundation
Stage u32
```

##### `Module`

```foundation
Module u64
```

##### `PName`

```foundation
PName *const u8
```

##### `PSpecializationInfo`

```foundation
PSpecializationInfo *const VkSpecializationInfo
```

### `VkPipelineTessellationStateCreateInfo`

```foundation
struct VkPipelineTessellationStateCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `PatchControlPoints`

```foundation
PatchControlPoints u32
```

### `VkPipelineVertexInputStateCreateInfo`

```foundation
struct VkPipelineVertexInputStateCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `VertexBindingDescriptionCount`

```foundation
VertexBindingDescriptionCount u32
```

##### `PVertexBindingDescriptions`

```foundation
PVertexBindingDescriptions *const VkVertexInputBindingDescription
```

##### `VertexAttributeDescriptionCount`

```foundation
VertexAttributeDescriptionCount u32
```

##### `PVertexAttributeDescriptions`

```foundation
PVertexAttributeDescriptions *const VkVertexInputAttributeDescription
```

### `VkPipelineViewportStateCreateInfo`

```foundation
struct VkPipelineViewportStateCreateInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `Flags`

```foundation
Flags u32
```

##### `ViewportCount`

```foundation
ViewportCount u32
```

##### `PViewports`

```foundation
PViewports *const VkViewport
```

##### `ScissorCount`

```foundation
ScissorCount u32
```

##### `PScissors`

```foundation
PScissors *const VkRect2D
```

### `VkPresentInfoKHR`

```foundation
struct VkPresentInfoKHR
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `WaitSemaphoreCount`

```foundation
WaitSemaphoreCount u32
```

##### `PWaitSemaphores`

```foundation
PWaitSemaphores *const u64
```

##### `SwapchainCount`

```foundation
SwapchainCount u32
```

##### `PSwapchains`

```foundation
PSwapchains *const u64
```

##### `PImageIndices`

```foundation
PImageIndices *const u32
```

##### `PResults`

```foundation
PResults *u32
```

### `VkPushConstantRange`

```foundation
struct VkPushConstantRange
```

#### Fields

##### `StageFlags`

```foundation
StageFlags u32
```

##### `Offset`

```foundation
Offset u32
```

##### `Size`

```foundation
Size u32
```

### `VkQueueFamilyProperties`

```foundation
struct VkQueueFamilyProperties
```

#### Fields

##### `QueueFlags`

```foundation
QueueFlags u32
```

##### `QueueCount`

```foundation
QueueCount u32
```

##### `TimestampValidBits`

```foundation
TimestampValidBits u32
```

##### `MinImageTransferGranularity`

```foundation
MinImageTransferGranularity VkExtent3D
```

### `VkRect2D`

```foundation
struct VkRect2D
```

#### Fields

##### `Offset`

```foundation
Offset VkOffset2D
```

##### `Extent`

```foundation
Extent VkExtent2D
```

### `VkRenderingAttachmentInfo`

```foundation
struct VkRenderingAttachmentInfo
```

#### Fields

##### `SType`

```foundation
SType u32
```

##### `PNext`

```foundation
PNext *const void
```

##### `ImageView`

```foundation
ImageView u64
```

##### `ImageLayout`

```foundation
ImageLayout u32
```

##### `ResolveMode`

```foundation
ResolveMode u32
```

##### `ResolveImageView`

```foundation
ResolveImageView u64
```

##### `ResolveImageLayout`

```foundation
ResolveImageLayout u32
```

##### `LoadOp`

```foundation
LoadOp u32
```

##### `StoreOp`

```foundation
StoreOp u32
```

##### `ClearValue`

```foundation
ClearValue VkClearValue
```

