---
title: sit part 1 of 18
description: Public Foundation API of sit, part 1 of 18, generated from the .fn sources.
sidebar:
  order: 1.0526315789473684
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/sit).

Part 1 of 18 of the sit reference (117 declarations).

- [Package overview](/developer/reference/sit/sit/)
- [Next part](/developer/reference/sit/sit-part-02/)

## Types

### `AcceleratorParseResult`

The key and modifiers gtk_accelerator_parse reports.

```foundation
struct AcceleratorParseResult
```

#### Fields

##### `AcceleratorKey`

```foundation
AcceleratorKey u32
```

##### `AcceleratorMods`

```foundation
AcceleratorMods u32
```

### `AccessibleBounds`

A rectangle in the coordinates of the accessible parent (gtk_accessible_get_bounds).

```foundation
struct AccessibleBounds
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

### `AccessibleSpan`

A piece of an accessible text and where it starts and ends, in characters.

```foundation
struct AccessibleSpan
```

#### Fields

##### `Text`

```foundation
Text String
```

##### `Start`

```foundation
Start i32
```

##### `End`

```foundation
End i32
```

### `AccessibleValue`

A GtkAccessibleValue: the value of one accessible state, property or relation.

```foundation
struct AccessibleValue
```

#### Fields

##### `Kind`

```foundation
Kind AccessibleValueKind
```

##### `Flag`

```foundation
Flag bool
```

##### `Integer`

```foundation
Integer i64
```

##### `Number`

```foundation
Number f64
```

##### `Text`

```foundation
Text String
```

### `ActionGroup`

GSimpleActionGroup, the sit.ActionGroup of the contract.

```foundation
struct ActionGroup
```

Implements: `IsActionGroup`.

#### Methods

##### `GroupHandle`

```foundation
fn GroupHandle(self) WidgetId
```

### `Adjustment`

GtkAdjustment: a value with bounds, steps and a page size, as scrolling widgets share it.

```foundation
struct Adjustment
```

#### Methods

##### `AnimateToValue`

gtk_adjustment_animate_to_value.

```foundation
fn AnimateToValue(self, valueValue f64) void
```

##### `ClampPage`

gtk_adjustment_clamp_page: moves the value so lower to upper shows within the page.

```foundation
fn ClampPage(self, lower f64, upper f64) void
```

##### `Configure`

```foundation
fn Configure(self, valueValue f64, lower f64, upper f64, stepIncrement f64, pageIncrement f64, pageSize f64) void
```

##### `GetLower`

```foundation
fn GetLower(self) f64
```

##### `GetMinimumIncrement`

gtk_adjustment_get_minimum_increment: the smaller nonzero of the step and page increments.

```foundation
fn GetMinimumIncrement(self) f64
```

##### `GetNumericProperty`

g_object_get of a GtkAdjustment property as a double.

```foundation
fn GetNumericProperty(self, name String) f64
```

##### `GetPageIncrement`

```foundation
fn GetPageIncrement(self) f64
```

##### `GetPageSize`

```foundation
fn GetPageSize(self) f64
```

##### `GetStepIncrement`

```foundation
fn GetStepIncrement(self) f64
```

##### `GetTargetValue`

gtk_adjustment_get_target_value: where an animation ends, else the value.

```foundation
fn GetTargetValue(self) f64
```

##### `GetUpper`

```foundation
fn GetUpper(self) f64
```

##### `GetValue`

```foundation
fn GetValue(self) f64
```

##### `Identity`

A value that stays the same for this adjustment and differs from every other live one.

```foundation
fn Identity(self) u64
```

##### `OnChanged`

::changed: a bound, an increment or the page size changed.

```foundation
fn OnChanged(self, $handler fn() void) Subscription
```

##### `OnValueChanged`

::value-changed.

```foundation
fn OnValueChanged(self, $handler fn() void) Subscription
```

##### `SetLower`

```foundation
fn SetLower(self, lower f64) void
```

##### `SetNumericProperty`

g_object_set of a GtkAdjustment property from a double.

```foundation
fn SetNumericProperty(self, name String, value f64) void
```

##### `SetPageIncrement`

```foundation
fn SetPageIncrement(self, pageIncrement f64) void
```

##### `SetPageSize`

```foundation
fn SetPageSize(self, pageSize f64) void
```

##### `SetStepIncrement`

```foundation
fn SetStepIncrement(self, stepIncrement f64) void
```

##### `SetUpper`

```foundation
fn SetUpper(self, upper f64) void
```

##### `SetValue`

```foundation
fn SetValue(self, valueValue f64) void
```

### `Allocation`

```foundation
struct Allocation
```

#### Fields

##### `Handle`

```foundation
Handle u64
```

##### `Memory`

```foundation
Memory u64
```

##### `Map`

```foundation
Map *void
```

### `Application`

The process-wide GtkApplication: owns the main loop, the "app" actions and the toplevels.

```foundation
struct Application
```

Implements: `IsActionGroup`, `IsApplication`.

#### Methods

##### `Activate`

g_application_activate.

```foundation
fn Activate(self) void
```

##### `ApplicationIdentifier`

```foundation
fn ApplicationIdentifier(self) String
```

##### `GetApplicationId`

g_application_get_application_id.

```foundation
fn GetApplicationId(self) String
```

##### `GetFlags`

g_application_get_flags.

```foundation
fn GetFlags(self) u32
```

##### `GetIsRegistered`

g_application_get_is_registered.

```foundation
fn GetIsRegistered(self) bool
```

##### `GetIsRemote`

g_application_get_is_remote.

```foundation
fn GetIsRemote(self) bool
```

##### `GroupHandle`

```foundation
fn GroupHandle(self) WidgetId
```

##### `Hold`

g_application_hold.

```foundation
fn Hold(self) void
```

##### `OnActivate`

The activate signal.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `OnCommandLine`

The command-line signal; the handler returns the exit status.

```foundation
fn OnCommandLine(self, $handler fn(ApplicationCommandLine) i32) Subscription
```

##### `OnNameLost`

The name-lost signal; without a handler that returns true the application quits.

```foundation
fn OnNameLost(self, $handler fn() bool) Subscription
```

##### `OnOpen`

The open signal with the files and the hint.

```foundation
fn OnOpen(self, $handler fn(ApplicationCommandLine) void) Subscription
```

##### `OnShutdown`

The shutdown signal, before the class handler.

```foundation
fn OnShutdown(self, $handler fn() void) Subscription
```

##### `OnStartup`

The startup signal, after the class handler connected the display.

```foundation
fn OnStartup(self, $handler fn() void) Subscription
```

##### `Quit`

g_application_quit.

```foundation
fn Quit(self) void
```

##### `Quitting`

Tells whether Quit was called, for a loop nested in the application loop.

```foundation
fn Quitting(self) bool
```

##### `Release`

g_application_release.

```foundation
fn Release(self) void
```

##### `Run`

g_application_run: registers, runs the local command line, then the main loop while held.

```foundation
fn Run(self, args [String]) i32
```

##### `RunServing`

Runs like RunWithArguments, with serve called once after startup outside any event: it drives the loop
with Iterate and the application goes on until Quit.

```foundation
fn RunServing(self, $arguments own collections.List<String>, $serve fn() void) i32
```

##### `RunWithArguments`

g_application_run with the arguments in a list.

```foundation
fn RunWithArguments(self, $arguments own collections.List<String>) i32
```

##### `SetFlags`

g_application_set_flags: refused once the application is registered.

```foundation
fn SetFlags(self, flags u32) void
```

##### `UseCount`

Counts the holds and windows that keep the application running.

```foundation
fn UseCount(self) u32
```

### `ApplicationBusEvent`

One incoming message of the application's session bus, for libraries sharing the connection.

```foundation
struct ApplicationBusEvent
```

#### Fields

##### `Kind`

```foundation
Kind u8
```

##### `Serial`

```foundation
Serial u32
```

##### `ReplySerial`

```foundation
ReplySerial u32
```

##### `Path`

```foundation
Path String
```

##### `Interface`

```foundation
Interface String
```

##### `Member`

```foundation
Member String
```

##### `ErrorName`

```foundation
ErrorName String
```

##### `Sender`

```foundation
Sender String
```

##### `Signature`

```foundation
Signature String
```

##### `NoReply`

```foundation
NoReply bool
```

##### `Arguments`

```foundation
Arguments gvariant.Variant
```

### `ApplicationCommandLine`

GApplicationCommandLine, also carrying the files of an open request.

```foundation
struct ApplicationCommandLine
```

#### Methods

##### `GetArguments`

g_application_command_line_get_arguments.

```foundation
fn GetArguments(self) own collections.List<String>
```

##### `GetCwd`

g_application_command_line_get_cwd.

```foundation
fn GetCwd(self) String
```

##### `GetExitStatus`

g_application_command_line_get_exit_status.

```foundation
fn GetExitStatus(self) i32
```

##### `GetFiles`

The files of the open signal, as paths or URIs.

```foundation
fn GetFiles(self) own collections.List<String>
```

##### `GetHint`

The hint of the open signal.

```foundation
fn GetHint(self) String
```

##### `GetIsRemote`

g_application_command_line_get_is_remote.

```foundation
fn GetIsRemote(self) bool
```

##### `Print`

g_application_command_line_print_literal.

```foundation
fn Print(self, message String) void
```

##### `PrintErr`

g_application_command_line_printerr_literal.

```foundation
fn PrintErr(self, message String) void
```

##### `SetExitStatus`

g_application_command_line_set_exit_status.

```foundation
fn SetExitStatus(self, exitStatus i32) void
```

### `ApplicationWindow`

A GtkApplicationWindow: a window with its "win" actions; the frame is drawn by the shell layer, not here.

```foundation
struct ApplicationWindow
```

Implements: `Widget`, `IsWindow`, `IsActionGroup`, `IsApplicationWindow`.

#### Methods

##### `GroupHandle`

```foundation
fn GroupHandle(self) WidgetId
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `AttrIterator`

```foundation
struct AttrIterator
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

#### Methods

##### `Get`

```foundation
fn Get(&self, kind String) Option<TextAttr>
```

##### `Next`

```foundation
fn Next(&self, &list AttrList) bool
```

### `AttrList`

```foundation
struct AttrList
```

#### Methods

##### `At`

```foundation
fn At(&self, index u64) TextAttribute
```

##### `Change`

```foundation
fn Change(&self, item TextAttribute) void
```

##### `Copy`

```foundation
fn Copy(&self) AttrList
```

##### `Count`

```foundation
fn Count(self) u64
```

##### `Insert`

```foundation
fn Insert(&self, $item TextAttribute) void
```

##### `Iterator`

```foundation
fn Iterator(&self) AttrIterator
```

##### `Splice`

pango_attr_list_splice.

```foundation
fn Splice(&self, &other AttrList, position u32, length u32) void
```

### `Bitset`

GtkBitset: a set of unsigned positions; dropping the handle releases it, as gtk_bitset_unref.

```foundation
struct Bitset
```

Implements: `IsBitset`.

#### Methods

##### `BitsetHandle`

```foundation
fn BitsetHandle(self) [2]u32
```

### `Border`

The non-scrolling border of a GtkScrollable.

```foundation
struct Border
```

#### Fields

##### `Left`

```foundation
Left i16
```

##### `Right`

```foundation
Right i16
```

##### `Top`

```foundation
Top i16
```

##### `Bottom`

```foundation
Bottom i16
```

### `Box`

```foundation
struct Box
```

Implements: `Widget`, `Orientable`.

#### Methods

##### `Append`

```foundation
fn Append(self, child Widget) void
```

##### `GetBaselineChild`

```foundation
fn GetBaselineChild(self) i32
```

##### `GetBaselinePosition`

```foundation
fn GetBaselinePosition(self) BaselinePosition
```

##### `GetHomogeneous`

```foundation
fn GetHomogeneous(self) bool
```

##### `GetSpacing`

```foundation
fn GetSpacing(self) i32
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `InsertChildAfter`

```foundation
fn InsertChildAfter(self, child Widget, sibling Widget) void
```

##### `Prepend`

```foundation
fn Prepend(self, child Widget) void
```

##### `Remove`

```foundation
fn Remove(self, child Widget) void
```

##### `ReorderChildAfter`

```foundation
fn ReorderChildAfter(self, child Widget, sibling Widget) void
```

##### `SetBaselineChild`

```foundation
fn SetBaselineChild(self, child i32) void
```

##### `SetBaselinePosition`

```foundation
fn SetBaselinePosition(self, position BaselinePosition) void
```

##### `SetHomogeneous`

```foundation
fn SetHomogeneous(self, homogeneous bool) void
```

##### `SetSpacing`

```foundation
fn SetSpacing(self, spacing i32) void
```

### `BoxLayout`

GtkBoxLayout: lays out children along its orientation.

```foundation
struct BoxLayout
```

Implements: `IsLayoutManager`.

#### Methods

##### `GetBaselineChild`

```foundation
fn GetBaselineChild(self) i32
```

##### `GetBaselinePosition`

```foundation
fn GetBaselinePosition(self) BaselinePosition
```

##### `LayoutManagerId`

```foundation
fn LayoutManagerId(self) u64
```

##### `SetBaselineChild`

```foundation
fn SetBaselineChild(self, child i32) void
```

##### `SetBaselinePosition`

```foundation
fn SetBaselinePosition(self, position BaselinePosition) void
```

##### `SetHomogeneous`

```foundation
fn SetHomogeneous(self, homogeneous bool) void
```

##### `SetOrientation`

```foundation
fn SetOrientation(self, orientation Orientation) void
```

##### `SetSpacing`

```foundation
fn SetSpacing(self, spacing i32) void
```

### `BuiltReadback`

The frame tables of a snapshot, ready for the render thread.

```foundation
struct BuiltReadback
```

#### Fields

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

##### `Scale`

```foundation
Scale f32
```

##### `RootScale`

```foundation
RootScale f32
```

##### `OriginX`

```foundation
OriginX f32
```

##### `OriginY`

```foundation
OriginY f32
```

##### `Quads`

```foundation
Quads own bytes.Bytes
```

##### `Stops`

```foundation
Stops own bytes.Bytes
```

##### `Groups`

```foundation
Groups own bytes.Bytes
```

##### `Draws`

```foundation
Draws own bytes.Bytes
```

##### `Atlas`

```foundation
Atlas own bytes.Bytes
```

##### `Textures`

```foundation
Textures own bytes.Bytes
```

##### `TexturePixels`

```foundation
TexturePixels own bytes.Bytes
```

### `Button`

```foundation
struct Button
```

Implements: `Widget`, `IsActionable`.

#### Methods

##### `Click`

Synchronous ::clicked emission with the class handlers of GtkButton.

```foundation
fn Click(self) void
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

##### `SetCanShrink`

```foundation
fn SetCanShrink(self, canShrink bool) void
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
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

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

### `Calendar`

GtkCalendar.

```foundation
struct Calendar
```

Implements: `Widget`.

#### Methods

##### `ClearMarks`

gtk_calendar_clear_marks.

```foundation
fn ClearMarks(self) void
```

##### `GetDay`

```foundation
fn GetDay(self) i32
```

##### `GetDayIsMarked`

gtk_calendar_get_day_is_marked.

```foundation
fn GetDayIsMarked(self, day u32) bool
```

##### `GetMonth`

```foundation
fn GetMonth(self) i32
```

##### `GetShowDayNames`

```foundation
fn GetShowDayNames(self) bool
```

##### `GetShowHeading`

```foundation
fn GetShowHeading(self) bool
```

##### `GetShowWeekNumbers`

```foundation
fn GetShowWeekNumbers(self) bool
```

##### `GetYear`

```foundation
fn GetYear(self) i32
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `MarkDay`

gtk_calendar_mark_day.

```foundation
fn MarkDay(self, day u32) void
```

##### `OnDaySelected`

::day-selected.

```foundation
fn OnDaySelected(self, $handler fn() void) Subscription
```

##### `OnNextMonth`

::next-month.

```foundation
fn OnNextMonth(self, $handler fn() void) Subscription
```

##### `OnNextYear`

::next-year.

```foundation
fn OnNextYear(self, $handler fn() void) Subscription
```

##### `OnNotify`

notify::property for day, month, year, date, show-heading, show-day-names and show-week-numbers.

```foundation
fn OnNotify(self, property String, $handler fn() void) Subscription
```

##### `OnPrevMonth`

::prev-month.

```foundation
fn OnPrevMonth(self, $handler fn() void) Subscription
```

##### `OnPrevYear`

::prev-year.

```foundation
fn OnPrevYear(self, $handler fn() void) Subscription
```

##### `SelectDay`

gtk_calendar_select_day and gtk_calendar_set_date with the year, the month from 1 and the day.

```foundation
fn SelectDay(self, year i32, month i32, day i32) void
```

##### `SetDay`

gtk_calendar_set_day.

```foundation
fn SetDay(self, day i32) void
```

##### `SetMonth`

gtk_calendar_set_month: month counts from 0.

```foundation
fn SetMonth(self, month i32) void
```

##### `SetShowDayNames`

gtk_calendar_set_show_day_names.

```foundation
fn SetShowDayNames(self, valueValue bool) void
```

##### `SetShowHeading`

gtk_calendar_set_show_heading.

```foundation
fn SetShowHeading(self, valueValue bool) void
```

##### `SetShowWeekNumbers`

gtk_calendar_set_show_week_numbers.

```foundation
fn SetShowWeekNumbers(self, valueValue bool) void
```

##### `SetYear`

gtk_calendar_set_year.

```foundation
fn SetYear(self, year i32) void
```

##### `UnmarkDay`

gtk_calendar_unmark_day.

```foundation
fn UnmarkDay(self, day u32) void
```

### `Canvas`

cairo_t on an image surface: paths, transforms, sources, strokes, fills and clips drawn as cairo's image
backend draws them.

```foundation
struct Canvas
```

#### Methods

##### `AppendPath`

```foundation
fn AppendPath(self, &path CanvasPath) void
```

##### `Arc`

cairo_arc: angles in radians, increasing clockwise in device space.

```foundation
fn Arc(self, xc f64, yc f64, radius f64, angle1 f64, angle2 f64) void
```

##### `ArcNegative`

cairo_arc_negative.

```foundation
fn ArcNegative(self, xc f64, yc f64, radius f64, angle1 f64, angle2 f64) void
```

##### `Clip`

```foundation
fn Clip(self) void
```

##### `ClipExtents`

```foundation
fn ClipExtents(self) [4]f64
```

##### `ClipPreserve`

```foundation
fn ClipPreserve(self) void
```

##### `ClosePath`

```foundation
fn ClosePath(self) void
```

##### `CopyPath`

cairo_copy_path: the current path in user space.

```foundation
fn CopyPath(self) CanvasPath
```

##### `CopyPathFlat`

cairo_copy_path_flat: the current path in user space with its curves as lines.

```foundation
fn CopyPathFlat(self) CanvasPath
```

##### `CopyPathFlatWithin`

cairo_copy_path_flat under cairo_set_tolerance.

```foundation
fn CopyPathFlatWithin(self, tolerance f64) CanvasPath
```

##### `CurveTo`

```foundation
fn CurveTo(self, x1 f64, y1 f64, x2 f64, y2 f64, x3 f64, y3 f64) void
```

##### `DeviceToUser`

```foundation
fn DeviceToUser(self, x f64, y f64) [2]f64
```

##### `DeviceToUserDistance`

```foundation
fn DeviceToUserDistance(self, dx f64, dy f64) [2]f64
```

##### `Fill`

```foundation
fn Fill(self) void
```

##### `FillExtents`

```foundation
fn FillExtents(self) [4]f64
```

##### `FillPreserve`

```foundation
fn FillPreserve(self) void
```

##### `FontExtents`

```foundation
fn FontExtents(self) CanvasFontExtents
```

##### `GetCurrentPoint`

cairo_get_current_point: the origin when there is no current point.

```foundation
fn GetCurrentPoint(self) [2]f64
```

##### `GetLineWidth`

```foundation
fn GetLineWidth(self) f64
```

##### `GetMatrix`

```foundation
fn GetMatrix(self) Matrix
```

##### `GetSource`

cairo_get_source: the pattern drawing uses; changes to it apply to this context.

```foundation
fn GetSource(self) Pattern
```

##### `GetTarget`

cairo_get_target: the surface the canvas draws on.

```foundation
fn GetTarget(self) own ImageSurface
```

##### `HasCurrentPoint`

```foundation
fn HasCurrentPoint(self) bool
```

##### `IdentityMatrix`

```foundation
fn IdentityMatrix(self) void
```

##### `InClip`

```foundation
fn InClip(self, x f64, y f64) bool
```

##### `InFill`

cairo_in_fill: whether filling the path would ink the user space point.

```foundation
fn InFill(self, x f64, y f64) bool
```

##### `InStroke`

```foundation
fn InStroke(self, x f64, y f64) bool
```

##### `LineTo`

```foundation
fn LineTo(self, x f64, y f64) void
```

##### `Mask`

cairo_mask: paints the source through the alpha of the pattern.

```foundation
fn Mask(self, pattern Pattern) void
```

##### `MaskSurface`

```foundation
fn MaskSurface(self, surface ImageSurface, x f64, y f64) void
```

##### `MoveTo`

```foundation
fn MoveTo(self, x f64, y f64) void
```

##### `NewPath`

```foundation
fn NewPath(self) void
```

##### `NewSubPath`

```foundation
fn NewSubPath(self) void
```

##### `Paint`

```foundation
fn Paint(self) void
```

##### `PaintWithAlpha`

```foundation
fn PaintWithAlpha(self, alpha f64) void
```

##### `PathExtents`

cairo_path_extents: left, top, right and bottom in user space.

```foundation
fn PathExtents(self) [4]f64
```

##### `PopGroup`

cairo_pop_group: the layer as a pattern.

```foundation
fn PopGroup(self) own Pattern
```

##### `PopGroupToSource`

```foundation
fn PopGroupToSource(self) void
```

##### `PushGroup`

cairo_push_group: what is drawn until the group is popped goes to a transparent layer.

```foundation
fn PushGroup(self) void
```

##### `Rectangle`

cairo_rectangle.

```foundation
fn Rectangle(self, x f64, y f64, width f64, height f64) void
```

##### `RelCurveTo`

```foundation
fn RelCurveTo(self, dx1 f64, dy1 f64, dx2 f64, dy2 f64, dx3 f64, dy3 f64) void
```

##### `RelLineTo`

```foundation
fn RelLineTo(self, dx f64, dy f64) void
```

##### `RelMoveTo`

```foundation
fn RelMoveTo(self, dx f64, dy f64) void
```

##### `ResetClip`

```foundation
fn ResetClip(self) void
```

##### `Restore`

```foundation
fn Restore(self) void
```

##### `Rotate`

cairo_rotate: radians.

```foundation
fn Rotate(self, angle f64) void
```

##### `Save`

```foundation
fn Save(self) void
```

##### `Scale`

```foundation
fn Scale(self, x f64, y f64) void
```

##### `SelectFontFace`

cairo_select_font_face: weight from 100 to 1000.

```foundation
fn SelectFontFace(self, family String, style FontStyle, weight FontWeight) void
```

##### `SetAntialias`

```foundation
fn SetAntialias(self, mode CanvasAntialias) void
```

##### `SetDash`

cairo_set_dash: dashes in user units; an empty list draws solid.

```foundation
fn SetDash(self, dashes [f64], offset f64) void
```

##### `SetFillRule`

```foundation
fn SetFillRule(self, rule FillRule) void
```

##### `SetFontSize`

cairo_set_font_size: user units.

```foundation
fn SetFontSize(self, size f64) void
```

##### `SetLineCap`

```foundation
fn SetLineCap(self, cap LineCap) void
```

##### `SetLineJoin`

```foundation
fn SetLineJoin(self, join LineJoin) void
```

##### `SetLineWidth`

```foundation
fn SetLineWidth(self, width f64) void
```

##### `SetMatrix`

```foundation
fn SetMatrix(self, matrix Matrix) void
```

##### `SetMiterLimit`

```foundation
fn SetMiterLimit(self, limit f64) void
```

##### `SetOperator`

```foundation
fn SetOperator(self, operator CanvasOperator) void
```

##### `SetSolid`

```foundation
fn SetSolid(self) void
```

##### `SetSource`

cairo_set_source: the pattern is locked to the current user space.

```foundation
fn SetSource(self, pattern Pattern) void
```

##### `SetSourceRgb`

```foundation
fn SetSourceRgb(self, red f64, green f64, blue f64) void
```

##### `SetSourceRgba`

```foundation
fn SetSourceRgba(self, red f64, green f64, blue f64, alpha f64) void
```

##### `SetSourceSurface`

cairo_set_source_surface: the surface with its origin at x, y in user space.

```foundation
fn SetSourceSurface(self, surface ImageSurface, x f64, y f64) void
```

##### `Share`

cairo_reference: another owner of the same canvas.

```foundation
fn Share(self) own Canvas
```

##### `ShowPage`

cairo_show_page: closes the current page and starts a new one.

```foundation
fn ShowPage(self) void
```

##### `ShowText`

cairo_show_text: the baseline starts at the current point, which moves past the text.

```foundation
fn ShowText(self, value String) void
```

##### `Stroke`

```foundation
fn Stroke(self) void
```

##### `StrokeExtents`

```foundation
fn StrokeExtents(self) [4]f64
```

##### `StrokePreserve`

```foundation
fn StrokePreserve(self) void
```

##### `TagBegin`

cairo_tag_begin: starts a link, a destination or a structure element of a tagged document.

```foundation
fn TagBegin(self, name String, attributes String) void
```

##### `TagEnd`

```foundation
fn TagEnd(self, name String) void
```

##### `TextExtents`

```foundation
fn TextExtents(self, value String) CanvasTextExtents
```

##### `TextPath`

```foundation
fn TextPath(self, value String) void
```

##### `Transform`

cairo_transform: applies matrix before the current transformation.

```foundation
fn Transform(self, matrix Matrix) void
```

##### `Translate`

```foundation
fn Translate(self, x f64, y f64) void
```

##### `UserToDevice`

```foundation
fn UserToDevice(self, x f64, y f64) [2]f64
```

##### `UserToDeviceDistance`

```foundation
fn UserToDeviceDistance(self, dx f64, dy f64) [2]f64
```

### `CanvasFontExtents`

cairo_font_extents_t.

```foundation
struct CanvasFontExtents
```

#### Fields

##### `Ascent`

```foundation
Ascent f64
```

##### `Descent`

```foundation
Descent f64
```

##### `Height`

```foundation
Height f64
```

### `CanvasPath`

cairo_path_t: a path copied in user space.

```foundation
struct CanvasPath
```

#### Methods

##### `Add`

```foundation
fn Add(&self, element PathElement) void
```

##### `At`

```foundation
fn At(&self, index i32) PathElement
```

##### `Count`

```foundation
fn Count(&self) i32
```

### `CanvasTextExtents`

cairo_text_extents_t.

```foundation
struct CanvasTextExtents
```

#### Fields

##### `XBearing`

```foundation
XBearing f64
```

##### `YBearing`

```foundation
YBearing f64
```

##### `Width`

```foundation
Width f64
```

##### `Height`

```foundation
Height f64
```

##### `XAdvance`

```foundation
XAdvance f64
```

##### `YAdvance`

```foundation
YAdvance f64
```

### `CenterBox`

GtkCenterBox.

```foundation
struct CenterBox
```

Implements: `Widget`, `Orientable`.

#### Methods

##### `GetBaselinePosition`

```foundation
fn GetBaselinePosition(self) BaselinePosition
```

##### `GetCenterWidget`

```foundation
fn GetCenterWidget(self) Option<WidgetRef>
```

##### `GetEndWidget`

```foundation
fn GetEndWidget(self) Option<WidgetRef>
```

##### `GetShrinkCenterLast`

```foundation
fn GetShrinkCenterLast(self) bool
```

##### `GetStartWidget`

```foundation
fn GetStartWidget(self) Option<WidgetRef>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetBaselinePosition`

gtk_center_box_set_baseline_position.

```foundation
fn SetBaselinePosition(self, position BaselinePosition) void
```

##### `SetCenterWidget`

```foundation
fn SetCenterWidget(self, child Widget) void
```

##### `SetEndWidget`

```foundation
fn SetEndWidget(self, child Widget) void
```

##### `SetOrientation`

The orientation setter of GtkCenterBox: the layout and the orientation classes follow on change.

```foundation
fn SetOrientation(self, orientation Orientation) void
```

##### `SetShrinkCenterLast`

gtk_center_box_set_shrink_center_last.

```foundation
fn SetShrinkCenterLast(self, shrinkCenterLast bool) void
```

##### `SetStartWidget`

```foundation
fn SetStartWidget(self, child Widget) void
```

##### `UnsetCenterWidget`

```foundation
fn UnsetCenterWidget(self) void
```

##### `UnsetEndWidget`

```foundation
fn UnsetEndWidget(self) void
```

##### `UnsetStartWidget`

```foundation
fn UnsetStartWidget(self) void
```

### `CheckButton`

SitCheckButton: a check box or, inside a group, a radio button, with a label or a child.

```foundation
struct CheckButton
```

Implements: `Widget`, `IsActionable`.

#### Methods

##### `GetActive`

```foundation
fn GetActive(self) bool
```

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetInconsistent`

```foundation
fn GetInconsistent(self) bool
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

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `OnToggled`

```foundation
fn OnToggled(self, $handler fn() void) Subscription
```

##### `SetActive`

```foundation
fn SetActive(self, setting bool) void
```

##### `SetChild`

gtk_check_button_set_child.

```foundation
fn SetChild(self, child Widget) void
```

##### `SetGroup`

gtk_check_button_set_group: both buttons become radios.

```foundation
fn SetGroup(self, group CheckButton) void
```

##### `SetInconsistent`

```foundation
fn SetInconsistent(self, inconsistent bool) void
```

##### `SetLabel`

gtk_check_button_set_label: an empty label removes the child.

```foundation
fn SetLabel(self, label String) void
```

##### `SetUseUnderline`

```foundation
fn SetUseUnderline(self, setting bool) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

##### `UnsetGroup`

```foundation
fn UnsetGroup(self) void
```

### `Clipboard`

A GdkClipboard of the display: the regular clipboard or the primary selection.

```foundation
struct Clipboard
```

#### Methods

##### `GetContent`

gdk_clipboard_get_content: the locally held provider, if any.

```foundation
fn GetContent(self) Option<ContentProvider>
```

##### `GetFormats`

gdk_clipboard_get_formats.

```foundation
fn GetFormats(self) ContentFormats
```

##### `IsLocal`

gdk_clipboard_is_local.

```foundation
fn IsLocal(self) bool
```

##### `IsPrimary`

```foundation
fn IsPrimary(self) bool
```

##### `OnChanged`

GdkClipboard::changed.

```foundation
fn OnChanged(self, $handler fn() void) Subscription
```

##### `ReadFilesAsync`

gdk_clipboard_read_value_async for a GDK_TYPE_FILE_LIST.

```foundation
fn ReadFilesAsync(self, $cancellation Option<concurrent.Cancellation>, $ready fn(Clipboard, $ClipboardReadResult) void) void
```

##### `ReadFilesFinish`

gdk_clipboard_read_value_finish and gdk_file_list_get_files: the files as paths or URIs.

```foundation
fn ReadFilesFinish(self, $result ClipboardReadResult) Result<own collections.List<String>, ClipboardReadError>
```

##### `ReadMimeTypesAsync`

gdk_clipboard_read_async with g_output_stream_splice: the content in the first of the mime types that is offered.

```foundation
fn ReadMimeTypesAsync(self, mimeTypes [String], $cancellation Option<concurrent.Cancellation>, $ready fn(Clipboard, $ClipboardReadResult) void) void
```

##### `ReadMimeTypesFinish`

gdk_clipboard_read_finish.

```foundation
fn ReadMimeTypesFinish(self, $result ClipboardReadResult) Result<ClipboardBytes, ClipboardReadError>
```

##### `ReadText`

gdk_clipboard_read_text_async, delivered on the UI thread; the primary selection of a text
widget is read from its selection at that moment, as its content provider does.

```foundation
fn ReadText(self, $handler fn(String) void) void
```

##### `ReadTextAsync`

gdk_clipboard_read_text_async.

```foundation
fn ReadTextAsync(self, $cancellation Option<concurrent.Cancellation>, $ready fn(Clipboard, $ClipboardReadResult) void) void
```

##### `ReadTextFinish`

gdk_clipboard_read_text_finish.

```foundation
fn ReadTextFinish(self, $result ClipboardReadResult) Result<String, ClipboardReadError>
```

##### `ReadTexture`

gdk_clipboard_read_texture_async, delivered on the UI thread.

```foundation
fn ReadTexture(self, $handler fn(Option<Texture>) void) void
```

##### `ReadTextureAsync`

gdk_clipboard_read_texture_async.

```foundation
fn ReadTextureAsync(self, $cancellation Option<concurrent.Cancellation>, $ready fn(Clipboard, $ClipboardReadResult) void) void
```

##### `ReadTextureFinish`

gdk_clipboard_read_texture_finish.

```foundation
fn ReadTextureFinish(self, $result ClipboardReadResult) Result<Texture, ClipboardReadError>
```

##### `SetContent`

gdk_clipboard_set_content.

```foundation
fn SetContent(self, content ContentProvider) bool
```

##### `SetText`

gdk_clipboard_set_text.

```foundation
fn SetText(self, value String) void
```

##### `SetTexture`

gdk_clipboard_set_texture.

```foundation
fn SetTexture(self, texture Texture) void
```

##### `UnsetContent`

gdk_clipboard_set_content with a null provider.

```foundation
fn UnsetContent(self) bool
```

### `ClipboardBytes`

What a read of several mime types gave: the type that was found and the content in that type.

```foundation
struct ClipboardBytes
```

#### Fields

##### `MimeType`

```foundation
MimeType String
```

##### `Data`

```foundation
Data own bytes.Bytes
```

### `ClipboardReadResult`

An asynchronous clipboard result, consumed by the corresponding Finish method.

```foundation
struct ClipboardReadResult
```

### `ColorChooserDialog`

GtkColorChooserDialog: a dialog around a GtkColorChooserWidget.

```foundation
struct ColorChooserDialog
```

Implements: `Widget`.

#### Methods

##### `AddPalette`

gtk_color_chooser_add_palette.

```foundation
fn AddPalette(self, orientation Orientation, colorsPerLine i32, colors [Rgba]) void
```

##### `GetRgba`

gtk_color_chooser_get_rgba.

```foundation
fn GetRgba(self) Rgba
```

##### `GetShowEditor`

The show-editor property.

```foundation
fn GetShowEditor(self) bool
```

##### `GetUseAlpha`

gtk_color_chooser_get_use_alpha.

```foundation
fn GetUseAlpha(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnResponse`

The response signal.

```foundation
fn OnResponse(self, $handler fn(i32) void) Subscription
```

##### `Response`

gtk_dialog_response.

```foundation
fn Response(self, response i32) void
```

##### `SetRgba`

gtk_color_chooser_set_rgba.

```foundation
fn SetRgba(self, color Rgba) void
```

##### `SetShowEditor`

The show-editor property.

```foundation
fn SetShowEditor(self, showEditor bool) void
```

##### `SetUseAlpha`

gtk_color_chooser_set_use_alpha.

```foundation
fn SetUseAlpha(self, useAlpha bool) void
```

### `ColorChooserWidget`

GtkColorChooserWidget.

```foundation
struct ColorChooserWidget
```

Implements: `Widget`.

#### Methods

##### `AddPalette`

gtk_color_chooser_add_palette.

```foundation
fn AddPalette(self, orientation Orientation, colorsPerLine i32, colors [Rgba]) void
```

##### `GetRgba`

gtk_color_chooser_get_rgba.

```foundation
fn GetRgba(self) Rgba
```

##### `GetShowEditor`

The show-editor property.

```foundation
fn GetShowEditor(self) bool
```

##### `GetUseAlpha`

gtk_color_chooser_get_use_alpha.

```foundation
fn GetUseAlpha(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnColorActivated`

The color-activated signal with the activated color.

```foundation
fn OnColorActivated(self, $handler fn(Rgba) void) Subscription
```

##### `SetRgba`

gtk_color_chooser_set_rgba.

```foundation
fn SetRgba(self, color Rgba) void
```

##### `SetShowEditor`

The show-editor property.

```foundation
fn SetShowEditor(self, showEditor bool) void
```

##### `SetUseAlpha`

gtk_color_chooser_set_use_alpha.

```foundation
fn SetUseAlpha(self, useAlpha bool) void
```

### `ColorDialog`

GtkColorDialog: the settings of the color chooser a ColorDialogButton opens.

```foundation
struct ColorDialog
```

#### Methods

##### `ChooseRgba`

gtk_color_dialog_choose_rgba with gtk_color_dialog_choose_rgba_finish.

```foundation
fn ChooseRgba(self, parent Option<Window>, initialColor Option<Rgba>, $cancellation Option<concurrent.Cancellation>) Task<Result<Rgba, DialogError>>
```

##### `ChooseRgbaAsync`

gtk_color_dialog_choose_rgba answering through a handler on the thread of the interface.

```foundation
fn ChooseRgbaAsync(self, parent Option<Window>, initialColor Option<Rgba>, $ready fn($Result<Rgba, DialogError>) void) void
```

##### `GetModal`

gtk_color_dialog_get_modal.

```foundation
fn GetModal(self) bool
```

##### `GetTitle`

gtk_color_dialog_get_title.

```foundation
fn GetTitle(self) String
```

##### `GetWithAlpha`

gtk_color_dialog_get_with_alpha.

```foundation
fn GetWithAlpha(self) bool
```

##### `SetModal`

gtk_color_dialog_set_modal.

```foundation
fn SetModal(self, modal bool) void
```

##### `SetTitle`

gtk_color_dialog_set_title.

```foundation
fn SetTitle(self, title String) void
```

##### `SetWithAlpha`

gtk_color_dialog_set_with_alpha.

```foundation
fn SetWithAlpha(self, withAlpha bool) void
```

### `ColorDialogButton`

GtkColorDialogButton: a button showing a color swatch that opens a ColorDialog.

```foundation
struct ColorDialogButton
```

Implements: `Widget`.

#### Methods

##### `GetDialog`

gtk_color_dialog_button_get_dialog.

```foundation
fn GetDialog(self) Option<ColorDialog>
```

##### `GetRgba`

gtk_color_dialog_button_get_rgba.

```foundation
fn GetRgba(self) Rgba
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnActivate`

The activate signal.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `SetDialog`

gtk_color_dialog_button_set_dialog.

```foundation
fn SetDialog(self, dialog ColorDialog) void
```

##### `SetRgba`

gtk_color_dialog_button_set_rgba.

```foundation
fn SetRgba(self, color Rgba) void
```

### `ColumnView`

GtkColumnView: a list view whose rows show one cell per column under a header of titles.

```foundation
struct ColumnView
```

Implements: `Widget`, `IsScrollable`.

#### Methods

##### `AppendColumn`

```foundation
fn AppendColumn(self, column IsColumnViewColumn) void
```

##### `GetColumns`

gtk_column_view_get_columns: a list of the columns, each a Key item naming the column.

```foundation
fn GetColumns(self) ListModel
```

##### `GetEnableRubberband`

```foundation
fn GetEnableRubberband(self) bool
```

##### `GetHeaderFactory`

```foundation
fn GetHeaderFactory(self) Option<ListItemFactory>
```

##### `GetModel`

```foundation
fn GetModel(self) Option<SelectionModel>
```

##### `GetReorderable`

```foundation
fn GetReorderable(self) bool
```

##### `GetRowFactory`

```foundation
fn GetRowFactory(self) Option<ListItemFactory>
```

##### `GetShowColumnSeparators`

```foundation
fn GetShowColumnSeparators(self) bool
```

##### `GetShowRowSeparators`

```foundation
fn GetShowRowSeparators(self) bool
```

##### `GetSingleClickActivate`

```foundation
fn GetSingleClickActivate(self) bool
```

##### `GetSorter`

gtk_column_view_get_sorter: the GtkColumnViewSorter sorting by the clicked columns.

```foundation
fn GetSorter(self) Option<Sorter>
```

##### `GetTabBehavior`

```foundation
fn GetTabBehavior(self) ListTabBehavior
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `InsertColumn`

```foundation
fn InsertColumn(self, position u32, column IsColumnViewColumn) void
```

##### `OnActivate`

GtkColumnView::activate.

```foundation
fn OnActivate(self, $handler fn(u32) void) Subscription
```

##### `RemoveColumn`

```foundation
fn RemoveColumn(self, column IsColumnViewColumn) void
```

##### `ScrollTo`

gtk_column_view_scroll_to: the row, then the column cell into view.

```foundation
fn ScrollTo(self, pos u32, column Option<ColumnViewColumn>, flags u32, scroll IsScrollInfo) void
```

##### `SetEnableRubberband`

```foundation
fn SetEnableRubberband(self, enableRubberband bool) void
```

##### `SetHeaderFactory`

```foundation
fn SetHeaderFactory(self, factory IsListItemFactory) void
```

##### `SetModel`

```foundation
fn SetModel(self, model IsSelectionModel) void
```

##### `SetReorderable`

```foundation
fn SetReorderable(self, reorderable bool) void
```

##### `SetRowFactory`

```foundation
fn SetRowFactory(self, factory IsListItemFactory) void
```

##### `SetShowColumnSeparators`

```foundation
fn SetShowColumnSeparators(self, showColumnSeparators bool) void
```

##### `SetShowRowSeparators`

```foundation
fn SetShowRowSeparators(self, showRowSeparators bool) void
```

##### `SetSingleClickActivate`

```foundation
fn SetSingleClickActivate(self, singleClickActivate bool) void
```

##### `SetTabBehavior`

```foundation
fn SetTabBehavior(self, tabBehavior ListTabBehavior) void
```

##### `SortByColumn`

gtk_column_view_sort_by_column.

```foundation
fn SortByColumn(self, column IsColumnViewColumn, direction SortType) void
```

##### `UnsetHeaderFactory`

```foundation
fn UnsetHeaderFactory(self) void
```

##### `UnsetModel`

```foundation
fn UnsetModel(self) void
```

##### `UnsetRowFactory`

```foundation
fn UnsetRowFactory(self) void
```

##### `UnsetSortColumn`

gtk_column_view_sort_by_column with no column: the sorter is cleared.

```foundation
fn UnsetSortColumn(self) void
```

### `ColumnViewColumn`

A GtkColumnViewColumn.

```foundation
struct ColumnViewColumn
```

Implements: `IsColumnViewColumn`.

#### Methods

##### `ColumnHandle`

```foundation
fn ColumnHandle(self) WidgetId
```

### `ColumnViewSorter`

GtkColumnViewSorter: the sort columns of a column view, primary first.

```foundation
struct ColumnViewSorter
```

Implements: `IsSorter`.

#### Methods

##### `GetNSortColumns`

```foundation
fn GetNSortColumns(self) u32
```

##### `GetNthSortColumn`

gtk_column_view_sorter_get_nth_sort_column: the column and its order.

```foundation
fn GetNthSortColumn(self, position u32) Option<ColumnViewSorterGetNthSortColumnResult>
```

##### `GetPrimarySortColumn`

```foundation
fn GetPrimarySortColumn(self) Option<ColumnViewColumn>
```

##### `GetPrimarySortOrder`

```foundation
fn GetPrimarySortOrder(self) SortType
```

##### `SorterHandle`

```foundation
fn SorterHandle(self) WidgetId
```

### `ColumnViewSorterGetNthSortColumnResult`

gtk_column_view_sorter_get_nth_sort_column's column and out order.

```foundation
struct ColumnViewSorterGetNthSortColumnResult
```

#### Fields

##### `Column`

```foundation
Column ColumnViewColumn
```

##### `OutSortOrder`

```foundation
OutSortOrder SortType
```

### `ContentFormats`

GdkContentFormats: the GTypes and the mime types, each in order and without repeats.

```foundation
struct ContentFormats
```

#### Methods

##### `ContainGtype`

gdk_content_formats_contain_gtype.

```foundation
fn ContainGtype(self, typeName String) bool
```

##### `ContainMimeType`

gdk_content_formats_contain_mime_type.

```foundation
fn ContainMimeType(self, mime String) bool
```

##### `GetGtypes`

gdk_content_formats_get_gtypes.

```foundation
fn GetGtypes(self) own collections.List<String>
```

##### `GetMimeTypes`

gdk_content_formats_get_mime_types.

```foundation
fn GetMimeTypes(self) own collections.List<String>
```

##### `IsEmpty`

gdk_content_formats_is_empty.

```foundation
fn IsEmpty(self) bool
```

##### `ToString`

gdk_content_formats_to_string.

```foundation
fn ToString(self) String
```

##### `UnionDeserializeGtypes`

gdk_content_formats_union_deserialize_gtypes.

```foundation
fn UnionDeserializeGtypes(self) ContentFormats
```

### `ContentProvider`

GdkContentProvider. A provider is taken by what it is given to: a drag source, a union or a
drag, as the transfer full arguments of GTK take their reference.

```foundation
struct ContentProvider
```

#### Fields

##### `Id`

```foundation
Id u64
```

#### Methods

##### `GetValue`

gdk_content_provider_get_value for a value of typeName.

```foundation
fn GetValue(self, typeName String) Option<ContentValue>
```

##### `RefFormats`

gdk_content_provider_ref_formats.

```foundation
fn RefFormats(self) ContentFormats
```

### `ContentValue`

A GValue of content: the name of its type and the field that type keeps. Files are kept as the
lines of a text/uri-list; any other type name carries an application handle and stays local.

```foundation
struct ContentValue
```

#### Fields

##### `Type`

```foundation
Type String
```

##### `Text`

```foundation
Text String
```

##### `Uris`

```foundation
Uris String
```

##### `Color`

```foundation
Color Rgba
```

##### `Image`

```foundation
Image Option<Texture>
```

##### `Handle`

```foundation
Handle u64
```

#### Methods

##### `GetFile`

g_value_get_object of a GFile, as its path, or its URI when it has none.

```foundation
fn GetFile(self) String
```

##### `GetFiles`

gdk_file_list_get_files, as paths or URIs.

```foundation
fn GetFiles(self) own collections.List<String>
```

##### `GetHandle`

The handle of an application type.

```foundation
fn GetHandle(self) u64
```

##### `GetRgba`

g_value_get_boxed of a GdkRGBA.

```foundation
fn GetRgba(self) Rgba
```

##### `GetString`

g_value_get_string.

```foundation
fn GetString(self) String
```

##### `GetTexture`

g_value_get_object of a GdkTexture.

```foundation
fn GetTexture(self) Option<Texture>
```

##### `Holds`

G_VALUE_HOLDS.

```foundation
fn Holds(self, typeName String) bool
```

### `ControllerId`

Handle of an event controller owned by the UI thread.

```foundation
struct ControllerId
```

#### Fields

##### `Slot`

```foundation
Slot u32
```

##### `Generation`

```foundation
Generation u32
```

### `CrossingData`

GtkCrossingData.

```foundation
struct CrossingData
```

#### Fields

##### `Type`

```foundation
Type CrossingType
```

##### `Direction`

```foundation
Direction CrossingDirection
```

##### `Mode`

```foundation
Mode CrossingMode
```

##### `OldTarget`

```foundation
OldTarget u32
```

##### `OldDescendent`

```foundation
OldDescendent u32
```

##### `NewTarget`

```foundation
NewTarget u32
```

##### `NewDescendent`

```foundation
NewDescendent u32
```

##### `Drop`

```foundation
Drop u64
```

### `CssProvider`

A stylesheet that can be added to a display's cascade.

```foundation
struct CssProvider
```

#### Methods

##### `LoadFromPath`

```foundation
fn LoadFromPath(self, path String) void
```

##### `LoadFromResource`

```foundation
fn LoadFromResource(self, resourcePath String) void
```

##### `LoadFromString`

```foundation
fn LoadFromString(self, source String) void
```

### `Cursor`

A named GdkCursor supplied by the display.

```foundation
struct Cursor
```

#### Methods

##### `GetName`

```foundation
fn GetName(self) String
```

### `CustomFilter`

GtkCustomFilter.

```foundation
struct CustomFilter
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

##### `SetFilterFunc`

gtk_custom_filter_set_filter_func: none unsets it; ::changed follows as GTK_FILTER_CHANGE_DIFFERENT.

```foundation
fn SetFilterFunc(self, $matchFunc fn(ModelItem) bool) void
```

##### `UnsetFilterFunc`

gtk_custom_filter_set_filter_func with NULL.

```foundation
fn UnsetFilterFunc(self) void
```

### `CustomMeasure`

The result of a measure callback: gtk_widget_measure's four outputs.

```foundation
struct CustomMeasure
```

#### Fields

##### `Minimum`

```foundation
Minimum i32
```

##### `Natural`

```foundation
Natural i32
```

##### `MinimumBaseline`

```foundation
MinimumBaseline i32
```

##### `NaturalBaseline`

```foundation
NaturalBaseline i32
```

### `CustomSorter`

GtkCustomSorter.

```foundation
struct CustomSorter
```

Implements: `IsSorter`.

#### Methods

##### `AsSorter`

```foundation
fn AsSorter(self) Sorter
```

##### `SetSortFunc`

gtk_custom_sorter_set_sort_func: ::changed follows as GTK_SORTER_CHANGE_DIFFERENT.

```foundation
fn SetSortFunc(self, $sortFunc fn(ModelItem, ModelItem) Ordering) void
```

##### `SorterHandle`

```foundation
fn SorterHandle(self) WidgetId
```

##### `UnsetSortFunc`

gtk_custom_sorter_set_sort_func with NULL.

```foundation
fn UnsetSortFunc(self) void
```

### `CustomText`

The GtkAccessibleText implementation of a custom widget. Offsets count characters and an end of -1 stands for the end
of the text.

```foundation
struct CustomText
```

#### Fields

##### `Contents`

```foundation
Contents fn(i32, i32) String
```

##### `ContentsAt`

```foundation
ContentsAt fn(i32, AccessibleTextGranularity) AccessibleSpan
```

##### `Caret`

```foundation
Caret fn() i32
```

##### `Selection`

```foundation
Selection fn() Option<[2]i32>
```

##### `Extents`

```foundation
Extents fn(i32, i32) Option<WidgetBounds>
```

##### `OffsetAt`

```foundation
OffsetAt fn(f64, f64) Option<i32>
```

##### `SetCaret`

```foundation
SetCaret fn(i32) bool
```

##### `SetSelection`

```foundation
SetSelection fn(i32, i32) bool
```

### `CustomWidget`

A widget whose measure, allocation, drawing and picking are callbacks, as a GtkWidget subclass overrides them.

```foundation
struct CustomWidget
```

Implements: `Widget`.

#### Methods

##### `FollowChildRequestMode`

The get_request_mode vfunc of a container: height-for-width when a child is, else width-for-height when a
child is, else constant.

```foundation
fn FollowChildRequestMode(self) void
```

##### `GetAdjustment`

Returns the adjustment a scrolled window gave the widget; OnNotify with "hadjustment" and "vadjustment" tells when it
changes.

```foundation
fn GetAdjustment(self, orientation Orientation) Option<Adjustment>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnAllocate`

The size_allocate vfunc: width, height and baseline of the content box. Without it every child is given the
whole content box.

```foundation
fn OnAllocate(self, $callback fn(i32, i32, i32) void) void
```

##### `OnContains`

The contains vfunc, in content coordinates.

```foundation
fn OnContains(self, $callback fn(f64, f64) bool) void
```

##### `OnDraw`

The snapshot vfunc. Without it the children are drawn.

```foundation
fn OnDraw(self, $callback fn(Snapshot, i32, i32) void) void
```

##### `OnMeasure`

The measure vfunc. Without it the widget measures as the largest of its visible children.

```foundation
fn OnMeasure(self, $callback fn(Orientation, i32) CustomMeasure) void
```

##### `SetAccessibleText`

Makes the widget a GtkAccessibleText. Call it before the widget is shown.

```foundation
fn SetAccessibleText(self, $texts CustomText) void
```

##### `SetRequestMode`

The get_request_mode vfunc as a fixed mode.

```foundation
fn SetRequestMode(self, mode SizeRequestMode) void
```

##### `SetScrollable`

Makes the widget a GtkScrollable: a scrolled window gives it its adjustments instead of putting it in a viewport.
Call it before the widget gets a scrolled window as parent.

```foundation
fn SetScrollable(self) void
```

### `CutBox`

A rounded clip that a rectangle cuts through; both hold.

```foundation
struct CutBox
```

#### Fields

##### `Shape`

```foundation
Shape RoundedBox
```

##### `Cut`

```foundation
Cut RoundedBox
```

### `DecodedPicture`

The pixels of a picture file: straight RGBA rows, turned upright.

```foundation
struct DecodedPicture
```

#### Fields

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

##### `Stride`

```foundation
Stride u64
```

##### `Data`

```foundation
Data own bytes.Bytes
```

### `Device`

GdkDevice: a logical input device of the seat.

```foundation
struct Device
```

#### Methods

##### `GetActiveLayoutIndex`

gdk_device_get_active_layout_index: -1 for a pointer.

```foundation
fn GetActiveLayoutIndex(self) i32
```

##### `GetCapsLockState`

gdk_device_get_caps_lock_state.

```foundation
fn GetCapsLockState(self) bool
```

##### `GetDeviceTool`

gdk_device_get_device_tool: logical devices carry no tablet tool.

```foundation
fn GetDeviceTool(self) Option<DeviceTool>
```

##### `GetDisplay`

gdk_device_get_display.

```foundation
fn GetDisplay(self) Display
```

##### `GetHasCursor`

gdk_device_get_has_cursor.

```foundation
fn GetHasCursor(self) bool
```

##### `GetLayoutNames`

gdk_device_get_layout_names: empty for a pointer.

```foundation
fn GetLayoutNames(self) own collections.List<String>
```

##### `GetModifierState`

gdk_device_get_modifier_state.

```foundation
fn GetModifierState(self) u32
```

##### `GetName`

gdk_device_get_name.

```foundation
fn GetName(self) String
```

##### `GetNumLockState`

gdk_device_get_num_lock_state.

```foundation
fn GetNumLockState(self) bool
```

##### `GetScrollLockState`

gdk_device_get_scroll_lock_state.

```foundation
fn GetScrollLockState(self) bool
```

##### `GetSeat`

gdk_device_get_seat.

```foundation
fn GetSeat(self) Seat
```

##### `GetSource`

gdk_device_get_source.

```foundation
fn GetSource(self) InputSource
```

##### `GetSurfaceAtPosition`

gdk_device_get_surface_at_position: the surface under the pointer and the position on it.

```foundation
fn GetSurfaceAtPosition(self) Option<DeviceSurfacePosition>
```

##### `GetTimestamp`

gdk_device_get_timestamp: the time of the last event of the device.

```foundation
fn GetTimestamp(self) u32
```

##### `OnChanged`

GdkDevice::changed.

```foundation
fn OnChanged(self, $handler fn() void) Subscription
```

##### `OnNotify`

notify::property of the device; an empty property follows them all.

```foundation
fn OnNotify(self, property String, $handler fn() void) Subscription
```

### `DeviceSurfacePosition`

The result of gdk_device_get_surface_at_position.

```foundation
struct DeviceSurfacePosition
```

#### Fields

##### `Surface`

```foundation
Surface Surface
```

##### `X`

```foundation
X f64
```

##### `Y`

```foundation
Y f64
```

### `DeviceTool`

GdkDeviceTool, identified by its hardware serial and model.

```foundation
struct DeviceTool
```

#### Methods

##### `GetAxes`

```foundation
fn GetAxes(self) u32
```

##### `GetHardwareId`

```foundation
fn GetHardwareId(self) u64
```

##### `GetSerial`

```foundation
fn GetSerial(self) u64
```

##### `GetToolType`

```foundation
fn GetToolType(self) DeviceToolType
```

### `Display`

The display of the UI thread: the Wayland connection the application runs on.

```foundation
struct Display
```

#### Methods

##### `Close`

gdk_display_close.

```foundation
fn Close(self) void
```

##### `GetAppLaunchContext`

gdk_display_get_app_launch_context.

```foundation
fn GetAppLaunchContext(self) gio.AppLaunchContext
```

##### `GetClipboard`

gdk_display_get_clipboard.

```foundation
fn GetClipboard(self) Clipboard
```

##### `GetDefaultSeat`

gdk_display_get_default_seat.

```foundation
fn GetDefaultSeat(self) Option<Seat>
```

##### `GetMonitor`

g_list_model_get_item on gdk_display_get_monitors.

```foundation
fn GetMonitor(self, position u32) Option<Monitor>
```

##### `GetMonitorAtSurface`

gdk_display_get_monitor_at_surface.

```foundation
fn GetMonitorAtSurface(self, surface Surface) Option<Monitor>
```

##### `GetMonitorCount`

g_list_model_get_n_items on gdk_display_get_monitors.

```foundation
fn GetMonitorCount(self) u32
```

##### `GetMonitors`

gdk_display_get_monitors: the monitors in the order the compositor announced them.

```foundation
fn GetMonitors(self) own collections.List<Monitor>
```

##### `GetName`

gdk_wayland_display_get_name.

```foundation
fn GetName(self) String
```

##### `GetPrimaryClipboard`

gdk_display_get_primary_clipboard.

```foundation
fn GetPrimaryClipboard(self) Clipboard
```

##### `IsClosed`

gdk_display_is_closed.

```foundation
fn IsClosed(self) bool
```

##### `OnClosed`

GdkDisplay::closed.

```foundation
fn OnClosed(self, $handler fn(bool) void) Subscription
```

##### `OnMonitorsChanged`

items-changed of gdk_display_get_monitors: position, removed, added.

```foundation
fn OnMonitorsChanged(self, $handler fn(u32, u32, u32) void) Subscription
```

### `DownloadedPixels`

The bytes of a texture downloaded in a memory format, with the row stride.

```foundation
struct DownloadedPixels
```

#### Fields

##### `Data`

```foundation
Data own bytes.Bytes
```

##### `Stride`

```foundation
Stride u64
```

### `Drag`

GdkDrag.

```foundation
struct Drag
```

#### Fields

##### `Id`

```foundation
Id u64
```

#### Methods

##### `DropDone`

gdk_drag_drop_done.

```foundation
fn DropDone(self, success bool) void
```

##### `GetActions`

gdk_drag_get_actions.

```foundation
fn GetActions(self) u32
```

##### `GetContent`

gdk_drag_get_content.

```foundation
fn GetContent(self) ContentProvider
```

##### `GetFormats`

gdk_drag_get_formats.

```foundation
fn GetFormats(self) ContentFormats
```

##### `GetSelectedAction`

gdk_drag_get_selected_action.

```foundation
fn GetSelectedAction(self) u32
```

##### `SetHotspot`

gdk_drag_set_hotspot.

```foundation
fn SetHotspot(self, x i32, y i32) void
```

### `DragIcon`

GtkDragIcon: the root shown on the drag surface of a drag.

```foundation
struct DragIcon
```

Implements: `Widget`.

#### Methods

##### `GetChild`

gtk_drag_icon_get_child.

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetChild`

gtk_drag_icon_set_child: a child shows the icon; taking the child away does not hide it.

```foundation
fn SetChild(self, child Widget) void
```

##### `UnsetChild`

gtk_drag_icon_set_child (icon, NULL).

```foundation
fn UnsetChild(self) void
```

### `DragSource`

GtkDragSource.

```foundation
struct DragSource
```

Implements: `EventController`, `Gesture`, `GestureSingle`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `DragCancel`

gtk_drag_source_drag_cancel.

```foundation
fn DragCancel(self) void
```

##### `GetActions`

gtk_drag_source_get_actions.

```foundation
fn GetActions(self) u32
```

##### `GetContent`

gtk_drag_source_get_content.

```foundation
fn GetContent(self) Option<ContentProvider>
```

##### `GetDrag`

gtk_drag_source_get_drag.

```foundation
fn GetDrag(self) Option<Drag>
```

##### `OnDragBegin`

::drag-begin.

```foundation
fn OnDragBegin(self, $handler fn(Drag) void) SignalHandler
```

##### `OnDragCancel`

::drag-cancel.

```foundation
fn OnDragCancel(self, $handler fn(Drag, u32) bool) SignalHandler
```

##### `OnDragEnd`

::drag-end.

```foundation
fn OnDragEnd(self, $handler fn(Drag, bool) void) SignalHandler
```

##### `OnNotify`

notify::content and notify::actions.

```foundation
fn OnNotify(self, property String, $handler fn() void) Subscription
```

##### `OnPrepare`

::prepare.

```foundation
fn OnPrepare(self, $handler fn(f64, f64) Option<ContentProvider>) SignalHandler
```

##### `SetActions`

gtk_drag_source_set_actions.

```foundation
fn SetActions(self, actions u32) void
```

##### `SetContent`

gtk_drag_source_set_content: the source holds the provider.

```foundation
fn SetContent(self, content Option<ContentProvider>) void
```

##### `SetIcon`

gtk_drag_source_set_icon.

```foundation
fn SetIcon(self, paintable Option<Paintable>, hotX i32, hotY i32) void
```

##### `UnsetContent`

gtk_drag_source_set_content with a null provider.

```foundation
fn UnsetContent(self) void
```

##### `UnsetIcon`

gtk_drag_source_set_icon with a null paintable uses the default drag icon.

```foundation
fn UnsetIcon(self) void
```

### `DrawingArea`

GtkDrawingArea: a widget painted by a function on a canvas the size of its content box.

```foundation
struct DrawingArea
```

Implements: `Widget`.

#### Methods

##### `GetContentHeight`

```foundation
fn GetContentHeight(self) i32
```

##### `GetContentWidth`

```foundation
fn GetContentWidth(self) i32
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnResize`

::resize: handler runs with the content width and height each time the area is given another size.

```foundation
fn OnResize(self, $handler fn(i32, i32) void) void
```

##### `SetContentHeight`

gtk_drawing_area_set_content_height: the height the area requests.

```foundation
fn SetContentHeight(self, height i32) void
```

##### `SetContentWidth`

gtk_drawing_area_set_content_width: the width the area requests.

```foundation
fn SetContentWidth(self, width i32) void
```

##### `SetDrawFunc`

gtk_drawing_area_set_draw_func: draw runs with the area, a canvas and the content width and height whenever
the area is drawn again.

```foundation
fn SetDrawFunc(self, $draw fn(DrawingArea, Canvas, i32, i32) void) void
```

### `Drop`

GdkDrop.

```foundation
struct Drop
```

#### Fields

##### `Id`

```foundation
Id u64
```

#### Methods

##### `Finish`

gdk_drop_finish.

```foundation
fn Finish(self, chosen u32) void
```

##### `GetActions`

gdk_drop_get_actions.

```foundation
fn GetActions(self) u32
```

##### `GetDrag`

gdk_drop_get_drag: the local drag this drop comes from.

```foundation
fn GetDrag(self) Option<Drag>
```

##### `GetFormats`

gdk_drop_get_formats.

```foundation
fn GetFormats(self) ContentFormats
```

##### `Read`

gdk_drop_read_async: the bytes of the first of mimes the drop offers, with that mime type.

```foundation
fn Read(self, mimes [String], $handler fn($Option<own bytes.Bytes>, String) void) void
```

##### `ReadValue`

gdk_drop_read_value_async for a value of typeName, delivered on the UI thread: None when the
drop cannot give one.

```foundation
fn ReadValue(self, typeName String, $handler fn($Option<ContentValue>) void) void
```

##### `Status`

gdk_drop_status.

```foundation
fn Status(self, actions u32, preferred u32) void
```

### `DropControllerMotion`

GtkDropControllerMotion.

```foundation
struct DropControllerMotion
```

Implements: `EventController`.

#### Methods

##### `ContainsPointer`

gtk_drop_controller_motion_contains_pointer.

```foundation
fn ContainsPointer(self) bool
```

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetDrop`

gtk_drop_controller_motion_get_drop.

```foundation
fn GetDrop(self) Option<Drop>
```

##### `IsPointer`

gtk_drop_controller_motion_is_pointer.

```foundation
fn IsPointer(self) bool
```

##### `OnEnter`

::enter.

```foundation
fn OnEnter(self, $handler fn(f64, f64) void) SignalHandler
```

##### `OnLeave`

::leave.

```foundation
fn OnLeave(self, $handler fn() void) SignalHandler
```

##### `OnMotion`

::motion.

```foundation
fn OnMotion(self, $handler fn(f64, f64) void) SignalHandler
```

### `DropDown`

```foundation
struct DropDown
```

Implements: `Widget`, `IsDropDown`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `DropTarget`

GtkDropTarget.

```foundation
struct DropTarget
```

Implements: `EventController`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetActions`

gtk_drop_target_get_actions.

```foundation
fn GetActions(self) u32
```

##### `GetCurrentDrop`

gtk_drop_target_get_current_drop.

```foundation
fn GetCurrentDrop(self) Option<Drop>
```

##### `GetFormats`

gtk_drop_target_get_formats.

```foundation
fn GetFormats(self) Option<ContentFormats>
```

##### `GetPreload`

gtk_drop_target_get_preload.

```foundation
fn GetPreload(self) bool
```

##### `GetValue`

gtk_drop_target_get_value.

```foundation
fn GetValue(self) Option<ContentValue>
```

##### `OnAccept`

::accept.

```foundation
fn OnAccept(self, $handler fn(Drop) bool) SignalHandler
```

##### `OnDrop`

::drop.

```foundation
fn OnDrop(self, $handler fn(ContentValue, f64, f64) bool) SignalHandler
```

##### `OnEnter`

::enter.

```foundation
fn OnEnter(self, $handler fn(f64, f64) u32) SignalHandler
```

##### `OnLeave`

::leave.

```foundation
fn OnLeave(self, $handler fn() void) SignalHandler
```

##### `OnMotion`

::motion.

```foundation
fn OnMotion(self, $handler fn(f64, f64) u32) SignalHandler
```

##### `Reject`

gtk_drop_target_reject.

```foundation
fn Reject(self) void
```

##### `SetActions`

gtk_drop_target_set_actions.

```foundation
fn SetActions(self, actions u32) void
```

##### `SetGtypes`

gtk_drop_target_set_gtypes.

```foundation
fn SetGtypes(self, types [String]) void
```

##### `SetPreload`

gtk_drop_target_set_preload.

```foundation
fn SetPreload(self, preload bool) void
```

### `DropTargetAsync`

GtkDropTargetAsync.

```foundation
struct DropTargetAsync
```

Implements: `EventController`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetActions`

gtk_drop_target_async_get_actions.

```foundation
fn GetActions(self) u32
```

##### `GetFormats`

gtk_drop_target_async_get_formats.

```foundation
fn GetFormats(self) Option<ContentFormats>
```

##### `OnAccept`

::accept.

```foundation
fn OnAccept(self, $handler fn(Drop) bool) SignalHandler
```

##### `OnDragEnter`

::drag-enter.

```foundation
fn OnDragEnter(self, $handler fn(Drop, f64, f64) u32) SignalHandler
```

##### `OnDragLeave`

::drag-leave.

```foundation
fn OnDragLeave(self, $handler fn(Drop) void) SignalHandler
```

##### `OnDragMotion`

::drag-motion.

```foundation
fn OnDragMotion(self, $handler fn(Drop, f64, f64) u32) SignalHandler
```

##### `OnDrop`

::drop.

```foundation
fn OnDrop(self, $handler fn(Drop, f64, f64) bool) SignalHandler
```

##### `RejectDrop`

gtk_drop_target_async_reject_drop.

```foundation
fn RejectDrop(self, drop Drop) void
```

##### `SetActions`

gtk_drop_target_async_set_actions.

```foundation
fn SetActions(self, actions u32) void
```

##### `SetFormats`

gtk_drop_target_async_set_formats.

```foundation
fn SetFormats(self, formats Option<ContentFormats>) void
```

### `EditableGetSelectionBoundsResult`

The bounds gtk_editable_get_selection_bounds returns, start before end.

```foundation
struct EditableGetSelectionBoundsResult
```

#### Fields

##### `StartPos`

```foundation
StartPos i32
```

##### `EndPos`

```foundation
EndPos i32
```

### `EditableLabel`

GtkEditableLabel: a label that turns into an entry to change its text.
Its CSS nodes are editablelabel[.editing] with a stack of the label and the text.

```foundation
struct EditableLabel
```

Implements: `Widget`.

#### Methods

##### `GetEditable`

```foundation
fn GetEditable(self) bool
```

##### `GetEditing`

Whether the text is being edited.

```foundation
fn GetEditing(self) bool
```

##### `GetText`

The text, as it stands in the entry.

```foundation
fn GetText(self) String
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnChanged`

::changed of the entry.

```foundation
fn OnChanged(self, $handler fn() void) Subscription
```

##### `SetEditable`

Lets the text be changed; turning it off drops an edit that is under way.

```foundation
fn SetEditable(self, editable bool) void
```

##### `SetMaxWidthChars`

```foundation
fn SetMaxWidthChars(self, count i32) void
```

##### `SetText`

```foundation
fn SetText(self, value String) void
```

##### `SetWidthChars`

```foundation
fn SetWidthChars(self, count i32) void
```

##### `SetXalign`

```foundation
fn SetXalign(self, xalign f32) void
```

##### `StartEditing`

gtk_editable_label_start_editing.

```foundation
fn StartEditing(self) void
```

##### `StopEditing`

gtk_editable_label_stop_editing: commit keeps the typed text, otherwise the old one returns.

```foundation
fn StopEditing(self, commit bool) void
```

### `EditableRef`

Any GtkEditable, as gtk_editable_get_delegate returns it.

```foundation
struct EditableRef
```

Implements: `Widget`, `Editable`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `EmojiChooser`

GtkEmojiChooser: a popover that lets the user pick an emoji by section or by name.

```foundation
struct EmojiChooser
```

Implements: `Widget`, `IsPopover`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnEmojiPicked`

::emoji-picked, with the text of the emoji.

```foundation
fn OnEmojiPicked(self, $handler fn(String) void) Subscription
```

### `Entry`

GtkEntry: a single line text entry with optional icons and progress.

```foundation
struct Entry
```

Implements: `Widget`, `Editable`.

#### Methods

##### `ActivateIcon`

gtk_entry_activate_icon: an activatable icon with an image emits press then release.

```foundation
fn ActivateIcon(self, iconPos EntryIconPosition) bool
```

##### `EntryGetAlignment`

```foundation
fn EntryGetAlignment(self) f32
```

##### `EntrySetAlignment`

```foundation
fn EntrySetAlignment(self, xalign f32) void
```

##### `GetActivatesDefault`

```foundation
fn GetActivatesDefault(self) bool
```

##### `GetAttributes`

gtk_entry_get_attributes.

```foundation
fn GetAttributes(self) Option<AttrList>
```

##### `GetBuffer`

```foundation
fn GetBuffer(self) EntryBuffer
```

##### `GetCurrentIconDragSource`

gtk_entry_get_current_icon_drag_source.

```foundation
fn GetCurrentIconDragSource(self) i32
```

##### `GetExtraMenu`

gtk_entry_get_extra_menu.

```foundation
fn GetExtraMenu(self) Option<MenuModel>
```

##### `GetHasFrame`

gtk_entry_get_has_frame: an entry without the flat class.

```foundation
fn GetHasFrame(self) bool
```

##### `GetIconActivatable`

```foundation
fn GetIconActivatable(self, iconPos EntryIconPosition) bool
```

##### `GetIconArea`

gtk_entry_get_icon_area: the icon's bounds in entry coordinates, rounded outwards.

```foundation
fn GetIconArea(self, iconPos EntryIconPosition) Rectangle
```

##### `GetIconAtPos`

gtk_entry_get_icon_at_pos.

```foundation
fn GetIconAtPos(self, x i32, y i32) i32
```

##### `GetIconGicon`

gtk_entry_get_icon_gicon.

```foundation
fn GetIconGicon(self, iconPos EntryIconPosition) Option<gio.Icon>
```

##### `GetIconName`

```foundation
fn GetIconName(self, iconPos EntryIconPosition) String
```

##### `GetIconPaintable`

```foundation
fn GetIconPaintable(self, iconPos EntryIconPosition) Option<Paintable>
```

##### `GetIconSensitive`

```foundation
fn GetIconSensitive(self, iconPos EntryIconPosition) bool
```

##### `GetIconStorageType`

```foundation
fn GetIconStorageType(self, iconPos EntryIconPosition) ImageType
```

##### `GetIconTooltipMarkup`

gtk_entry_get_icon_tooltip_markup.

```foundation
fn GetIconTooltipMarkup(self, iconPos EntryIconPosition) String
```

##### `GetIconTooltipText`

gtk_entry_get_icon_tooltip_text: the markup with its tags and entities resolved.

```foundation
fn GetIconTooltipText(self, iconPos EntryIconPosition) String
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

##### `GetMenuEntryIconText`

```foundation
fn GetMenuEntryIconText(self, iconPos EntryIconPosition) String
```

##### `GetOverwriteMode`

```foundation
fn GetOverwriteMode(self) bool
```

##### `GetPlaceholderText`

```foundation
fn GetPlaceholderText(self) String
```

##### `GetProgressFraction`

```foundation
fn GetProgressFraction(self) f64
```

##### `GetProgressPulseStep`

```foundation
fn GetProgressPulseStep(self) f64
```

##### `GetTextLength`

```foundation
fn GetTextLength(self) u16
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

##### `OnIconPress`

::icon-press.

```foundation
fn OnIconPress(self, $handler fn(EntryIconPosition) void) Subscription
```

##### `OnIconRelease`

::icon-release.

```foundation
fn OnIconRelease(self, $handler fn(EntryIconPosition) void) Subscription
```

##### `ProgressPulse`

```foundation
fn ProgressPulse(self) void
```

##### `ResetImContext`

gtk_entry_reset_im_context.

```foundation
fn ResetImContext(self) void
```

##### `SetActivatesDefault`

```foundation
fn SetActivatesDefault(self, setting bool) void
```

##### `SetAttributes`

gtk_entry_set_attributes.

```foundation
fn SetAttributes(self, &attributes AttrList) void
```

##### `SetBuffer`

```foundation
fn SetBuffer(self, buffer EntryBuffer) void
```

##### `SetExtraMenu`

gtk_entry_set_extra_menu.

```foundation
fn SetExtraMenu(self, model IsMenuModel) void
```

##### `SetHasFrame`

gtk_entry_set_has_frame.

```foundation
fn SetHasFrame(self, setting bool) void
```

##### `SetIconActivatable`

gtk_entry_set_icon_activatable.

```foundation
fn SetIconActivatable(self, iconPos EntryIconPosition, activatable bool) void
```

##### `SetIconDragSource`

gtk_entry_set_icon_drag_source: dragging the icon offers provider with actions.

```foundation
fn SetIconDragSource(self, iconPos EntryIconPosition, provider ContentProvider, actions u32) void
```

##### `SetIconFromGicon`

gtk_entry_set_icon_from_gicon.

```foundation
fn SetIconFromGicon(self, iconPos EntryIconPosition, $icon gio.Icon) void
```

##### `SetIconFromIconName`

gtk_entry_set_icon_from_icon_name.

```foundation
fn SetIconFromIconName(self, iconPos EntryIconPosition, iconName String) void
```

##### `SetIconFromPaintable`

gtk_entry_set_icon_from_paintable.

```foundation
fn SetIconFromPaintable(self, iconPos EntryIconPosition, paintable Option<Paintable>) void
```

##### `SetIconSensitive`

gtk_entry_set_icon_sensitive.

```foundation
fn SetIconSensitive(self, iconPos EntryIconPosition, sensitive bool) void
```

##### `SetIconTooltipMarkup`

gtk_entry_set_icon_tooltip_markup.

```foundation
fn SetIconTooltipMarkup(self, iconPos EntryIconPosition, tooltip String) void
```

##### `SetIconTooltipText`

gtk_entry_set_icon_tooltip_text: the text escaped as markup.

```foundation
fn SetIconTooltipText(self, iconPos EntryIconPosition, tooltip String) void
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
fn SetMaxLength(self, max i32) void
```

##### `SetMenuEntryIconText`

```foundation
fn SetMenuEntryIconText(self, iconPos EntryIconPosition, textValue String) void
```

##### `SetOverwriteMode`

```foundation
fn SetOverwriteMode(self, overwrite bool) void
```

##### `SetPlaceholderText`

```foundation
fn SetPlaceholderText(self, textValue String) void
```

##### `SetProgressFraction`

gtk_entry_set_progress_fraction: the bar shows while the fraction is above zero.

```foundation
fn SetProgressFraction(self, fraction f64) void
```

##### `SetProgressPulseStep`

```foundation
fn SetProgressPulseStep(self, fraction f64) void
```

##### `SetVisibility`

```foundation
fn SetVisibility(self, visible bool) void
```

##### `UnsetAttributes`

gtk_entry_set_attributes with a null list.

```foundation
fn UnsetAttributes(self) void
```

##### `UnsetExtraMenu`

gtk_entry_set_extra_menu (self.handle(), NULL).

```foundation
fn UnsetExtraMenu(self) void
```

##### `UnsetIconFromGicon`

gtk_entry_set_icon_from_gicon with no icon.

```foundation
fn UnsetIconFromGicon(self, iconPos EntryIconPosition) void
```

##### `UnsetIconFromPaintable`

```foundation
fn UnsetIconFromPaintable(self, iconPos EntryIconPosition) void
```

##### `UnsetInvisibleChar`

```foundation
fn UnsetInvisibleChar(self) void
```

### `EntryBuffer`

GtkEntryBuffer: holds the text of an editable; several widgets may share one.

```foundation
struct EntryBuffer
```

#### Methods

##### `DeleteText`

```foundation
fn DeleteText(self, position u32, count i32) u32
```

##### `EmitDeletedText`

gtk_entry_buffer_emit_deleted_text.

```foundation
fn EmitDeletedText(self, position u32, count u32) void
```

##### `EmitInsertedText`

gtk_entry_buffer_emit_inserted_text.

```foundation
fn EmitInsertedText(self, position u32, chars String, count u32) void
```

##### `GetBytes`

```foundation
fn GetBytes(self) u64
```

##### `GetLength`

```foundation
fn GetLength(self) u32
```

##### `GetMaxLength`

```foundation
fn GetMaxLength(self) i32
```

##### `GetText`

```foundation
fn GetText(self) String
```

##### `InsertText`

```foundation
fn InsertText(self, position u32, chars String, count i32) u32
```

##### `OnDeletedText`

::deleted-text with the position and the count of removed characters.

```foundation
fn OnDeletedText(self, $handler fn(u32, u32) void) Subscription
```

##### `OnInsertedText`

::inserted-text with the position, the inserted characters and their count.

```foundation
fn OnInsertedText(self, $handler fn(u32, String, u32) void) Subscription
```

##### `OnMaxLength`

notify::max-length.

```foundation
fn OnMaxLength(self, $handler fn() void) Subscription
```

##### `OnText`

notify::text.

```foundation
fn OnText(self, $handler fn() void) Subscription
```

##### `SetMaxLength`

```foundation
fn SetMaxLength(self, maxLength i32) void
```

##### `SetText`

```foundation
fn SetText(self, chars String, count i32) void
```

### `EventControllerFocus`

GtkEventControllerFocus.

```foundation
struct EventControllerFocus
```

Implements: `EventController`.

#### Methods

##### `ContainsFocus`

```foundation
fn ContainsFocus(self) bool
```

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `IsFocus`

```foundation
fn IsFocus(self) bool
```

##### `OnEnter`

```foundation
fn OnEnter(self, $handler fn() void) SignalHandler
```

##### `OnLeave`

```foundation
fn OnLeave(self, $handler fn() void) SignalHandler
```

### `EventControllerKey`

GtkEventControllerKey.

```foundation
struct EventControllerKey
```

Implements: `EventController`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `Forward`

gtk_event_controller_key_forward: send the current key event to this widget's controllers.

```foundation
fn Forward(self, widget Widget) bool
```

##### `GetGroup`

gtk_event_controller_key_get_group: the layout of the key event being handled.

```foundation
fn GetGroup(self) u32
```

##### `OnKeyPressed`

```foundation
fn OnKeyPressed(self, $handler fn(u32, u32, u32) bool) SignalHandler
```

##### `OnKeyReleased`

```foundation
fn OnKeyReleased(self, $handler fn(u32, u32, u32) void) SignalHandler
```

##### `OnModifiers`

```foundation
fn OnModifiers(self, $handler fn(u32) bool) SignalHandler
```

##### `SetImContext`

gtk_event_controller_key_set_im_context: keys go through the context first.

```foundation
fn SetImContext(self, context Option<InputMethodContext>) void
```

### `EventControllerLegacy`

GtkEventControllerLegacy: every event reaches ::event before the other controllers of its phase.

```foundation
struct EventControllerLegacy
```

Implements: `EventController`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `OnEvent`

GtkEventControllerLegacy::event: true stops the event.

```foundation
fn OnEvent(self, $handler fn(InputEvent) bool) SignalHandler
```

### `EventControllerMotion`

GtkEventControllerMotion.

```foundation
struct EventControllerMotion
```

Implements: `EventController`.

#### Methods

##### `ContainsPointer`

```foundation
fn ContainsPointer(self) bool
```

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `IsPointer`

```foundation
fn IsPointer(self) bool
```

##### `OnEnter`

```foundation
fn OnEnter(self, $handler fn(f64, f64) void) SignalHandler
```

##### `OnLeave`

```foundation
fn OnLeave(self, $handler fn() void) SignalHandler
```

##### `OnMotion`

```foundation
fn OnMotion(self, $handler fn(f64, f64) void) SignalHandler
```

### `EventControllerRef`

A typed handle to an event controller returned by Widget.ObserveControllers.

```foundation
struct EventControllerRef
```

Implements: `EventController`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

### `EventControllerScroll`

GtkEventControllerScroll.

```foundation
struct EventControllerScroll
```

Implements: `EventController`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetFlags`

```foundation
fn GetFlags(self) u32
```

##### `GetUnit`

```foundation
fn GetUnit(self) ScrollUnit
```

##### `OnDecelerate`

```foundation
fn OnDecelerate(self, $handler fn(f64, f64) void) SignalHandler
```

##### `OnScroll`

```foundation
fn OnScroll(self, $handler fn(f64, f64) bool) SignalHandler
```

##### `OnScrollBegin`

```foundation
fn OnScrollBegin(self, $handler fn() void) SignalHandler
```

##### `OnScrollEnd`

```foundation
fn OnScrollEnd(self, $handler fn() void) SignalHandler
```

##### `SetFlags`

```foundation
fn SetFlags(self, flags u32) void
```

### `EventPosition`

The surface coordinates gdk_event_get_position returns.

```foundation
struct EventPosition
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

### `EventSequence`

GdkEventSequence: the touch point an event belongs to; zero is the pointer.

```foundation
struct EventSequence
```

#### Fields

##### `Id`

```foundation
Id u64
```

### `Expander`

GtkExpander.

```foundation
struct Expander
```

Implements: `Widget`.

#### Methods

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetExpanded`

```foundation
fn GetExpanded(self) bool
```

##### `GetLabel`

gtk_expander_get_label: the label text with its markup, empty when the label widget is not a GtkLabel.

```foundation
fn GetLabel(self) String
```

##### `GetLabelWidget`

```foundation
fn GetLabelWidget(self) Option<WidgetRef>
```

##### `GetResizeToplevel`

```foundation
fn GetResizeToplevel(self) bool
```

##### `GetUseMarkup`

```foundation
fn GetUseMarkup(self) bool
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

::activate.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
```

##### `SetExpanded`

```foundation
fn SetExpanded(self, expanded bool) void
```

##### `SetLabel`

```foundation
fn SetLabel(self, label String) void
```

##### `SetLabelWidget`

```foundation
fn SetLabelWidget(self, labelWidget Widget) void
```

##### `SetResizeToplevel`

gtk_expander_set_resize_toplevel.

```foundation
fn SetResizeToplevel(self, resizeToplevel bool) void
```

##### `SetUseMarkup`

```foundation
fn SetUseMarkup(self, useMarkup bool) void
```

##### `SetUseUnderline`

```foundation
fn SetUseUnderline(self, useUnderline bool) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

##### `UnsetLabelWidget`

```foundation
fn UnsetLabelWidget(self) void
```

### `Expression`

A typed expression and the widget properties that can change its evaluation.

```foundation
struct Expression
```

#### Methods

##### `Bind`

Sets the target immediately and whenever evaluation can change.

```foundation
fn Bind(self, target Widget, context Option<WidgetRef>, $setter fn(WidgetRef, ContentValue) void) ExpressionWatch
```

##### `Evaluate`

```foundation
fn Evaluate(self, context Option<WidgetRef>) Option<ContentValue>
```

##### `GetValueType`

The registered name of the type used by the evaluated value.

```foundation
fn GetValueType(self) String
```

##### `IsStatic`

```foundation
fn IsStatic(self) bool
```

##### `Ref`

```foundation
fn Ref(self) own Expression
```

##### `Watch`

```foundation
fn Watch(self, context Option<WidgetRef>, $notify fn() void) ExpressionWatch
```

### `ExpressionDependency`

A widget property whose notification can invalidate an expression. A missing widget uses this.

```foundation
struct ExpressionDependency
```

#### Fields

##### `Widget`

```foundation
Widget Option<WidgetRef>
```

##### `Property`

```foundation
Property String
```

### `ExpressionWatch`

A live GtkExpressionWatch. Calling Unwatch also releases the notification closure.

```foundation
struct ExpressionWatch
```

#### Methods

##### `Unwatch`

```foundation
fn Unwatch(self) void
```

### `FileDialog`

GtkFileDialog: asks for files and folders through the xdg-desktop-portal FileChooser.

```foundation
struct FileDialog
```

#### Methods

##### `AddFilter`

g_list_store_append on the list of filters of gtk_file_dialog_get_filters.

```foundation
fn AddFilter(self, filter FileFilter) void
```

##### `FilterCount`

Returns how many filters the dialog offers.

```foundation
fn FilterCount(self) i32
```

##### `GetAcceptLabel`

gtk_file_dialog_get_accept_label.

```foundation
fn GetAcceptLabel(self) String
```

##### `GetDefaultFilter`

gtk_file_dialog_get_default_filter.

```foundation
fn GetDefaultFilter(self) Option<FileFilter>
```

##### `GetFilters`

gtk_file_dialog_get_filters, as the filters in order; none when never set.

```foundation
fn GetFilters(self) Option<own collections.List<FileFilter>>
```

##### `GetInitialFile`

gtk_file_dialog_get_initial_file.

```foundation
fn GetInitialFile(self) Option<String>
```

##### `GetInitialFolder`

gtk_file_dialog_get_initial_folder.

```foundation
fn GetInitialFolder(self) Option<String>
```

##### `GetInitialName`

gtk_file_dialog_get_initial_name.

```foundation
fn GetInitialName(self) String
```

##### `GetModal`

```foundation
fn GetModal(self) bool
```

##### `GetTitle`

gtk_file_dialog_get_title.

```foundation
fn GetTitle(self) String
```

##### `Open`

gtk_file_dialog_open with its finish: one existing file.

```foundation
fn Open(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>) Task<Result<String, DialogError>>
```

##### `OpenAsync`

```foundation
fn OpenAsync(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>, $ready fn(FileDialog, $FileDialogResult) void) void
```

##### `OpenFinish`

```foundation
fn OpenFinish(self, $result FileDialogResult) Result<String, DialogError>
```

##### `OpenMultiple`

gtk_file_dialog_open_multiple with its finish.

```foundation
fn OpenMultiple(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>) Task<Result<own collections.List<String>, DialogError>>
```

##### `OpenMultipleAsync`

```foundation
fn OpenMultipleAsync(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>, $ready fn(FileDialog, $FileDialogResult) void) void
```

##### `OpenMultipleFinish`

```foundation
fn OpenMultipleFinish(self, $result FileDialogResult) Result<own collections.List<String>, DialogError>
```

##### `OpenMultipleTextFiles`

gtk_file_dialog_open_multiple_text_files with its finish.

```foundation
fn OpenMultipleTextFiles(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>) Task<Result<TextFilesChoice, DialogError>>
```

##### `OpenTextFile`

gtk_file_dialog_open_text_file with its finish: the file and the chosen encoding.

```foundation
fn OpenTextFile(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>) Task<Result<TextFileChoice, DialogError>>
```

##### `Save`

gtk_file_dialog_save with its finish.

```foundation
fn Save(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>) Task<Result<String, DialogError>>
```

##### `SaveAsync`

```foundation
fn SaveAsync(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>, $ready fn(FileDialog, $FileDialogResult) void) void
```

##### `SaveFinish`

```foundation
fn SaveFinish(self, $result FileDialogResult) Result<String, DialogError>
```

##### `SaveTextFile`

gtk_file_dialog_save_text_file with its finish: the file, encoding and line ending.

```foundation
fn SaveTextFile(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>) Task<Result<SavedTextFileChoice, DialogError>>
```

##### `SelectFolder`

gtk_file_dialog_select_folder with its finish.

```foundation
fn SelectFolder(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>) Task<Result<String, DialogError>>
```

##### `SelectFolderAsync`

```foundation
fn SelectFolderAsync(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>, $ready fn(FileDialog, $FileDialogResult) void) void
```

##### `SelectFolderFinish`

```foundation
fn SelectFolderFinish(self, $result FileDialogResult) Result<String, DialogError>
```

##### `SelectMultipleFolders`

gtk_file_dialog_select_multiple_folders with its finish.

```foundation
fn SelectMultipleFolders(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>) Task<Result<own collections.List<String>, DialogError>>
```

##### `SelectMultipleFoldersAsync`

```foundation
fn SelectMultipleFoldersAsync(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>, $ready fn(FileDialog, $FileDialogResult) void) void
```

##### `SelectMultipleFoldersFinish`

```foundation
fn SelectMultipleFoldersFinish(self, $result FileDialogResult) Result<own collections.List<String>, DialogError>
```

##### `SetAcceptLabel`

gtk_file_dialog_set_accept_label.

```foundation
fn SetAcceptLabel(self, acceptLabel String) void
```

##### `SetDefaultFilter`

gtk_file_dialog_set_default_filter.

```foundation
fn SetDefaultFilter(self, filter FileFilter) void
```

##### `SetFilters`

gtk_file_dialog_set_filters.

```foundation
fn SetFilters(self, filters [FileFilter]) void
```

##### `SetInitialFile`

gtk_file_dialog_set_initial_file: sets the initial folder and name from the path.

```foundation
fn SetInitialFile(self, file String) void
```

##### `SetInitialFolder`

gtk_file_dialog_set_initial_folder: with an initial name the initial file follows.

```foundation
fn SetInitialFolder(self, folder String) void
```

##### `SetInitialName`

gtk_file_dialog_set_initial_name: with an initial folder the initial file follows.

```foundation
fn SetInitialName(self, name String) void
```

##### `SetModal`

gtk_file_dialog_set_modal.

```foundation
fn SetModal(self, modal bool) void
```

##### `SetTitle`

gtk_file_dialog_set_title.

```foundation
fn SetTitle(self, title String) void
```

##### `TakeFiltersOf`

Offers the filters of another dialog in place of its own.

```foundation
fn TakeFiltersOf(self, other FileDialog) void
```

##### `UnsetDefaultFilter`

```foundation
fn UnsetDefaultFilter(self) void
```

##### `UnsetFilters`

```foundation
fn UnsetFilters(self) void
```

##### `UnsetInitialFile`

```foundation
fn UnsetInitialFile(self) void
```

##### `UnsetInitialFolder`

```foundation
fn UnsetInitialFolder(self) void
```

### `FileDialogResult`

A one-shot GtkFileDialog result, associated with its originating dialog and operation.

```foundation
struct FileDialogResult
```

### `FileFilter`

GtkFileFilter: a set of glob, suffix and content-type rules the file chooser shows files by.

```foundation
struct FileFilter
```

#### Methods

##### `AddImageFormats`

gtk_file_filter_add_pixbuf_formats over the formats the toolkit decodes.

```foundation
fn AddImageFormats(self) void
```

##### `AddMimeType`

gtk_file_filter_add_mime_type.

```foundation
fn AddMimeType(self, mimeType String) void
```

##### `AddMimeTypes`

gtk_file_filter_add_mime_types: one rule matching any of the types, taken as given.

```foundation
fn AddMimeTypes(self, mimeTypes [String]) void
```

##### `AddPattern`

gtk_file_filter_add_pattern.

```foundation
fn AddPattern(self, pattern String) void
```

##### `AddSuffix`

gtk_file_filter_add_suffix: a case-insensitive "*.suffix" rule.

```foundation
fn AddSuffix(self, suffix String) void
```

##### `GetAttributes`

gtk_file_filter_get_attributes.

```foundation
fn GetAttributes(self) own collections.List<String>
```

##### `GetName`

gtk_file_filter_get_name.

```foundation
fn GetName(self) String
```

##### `SetName`

gtk_file_filter_set_name.

```foundation
fn SetName(self, name String) void
```

### `FileLauncher`

GtkFileLauncher: opens a file or shows it in its folder.

```foundation
struct FileLauncher
```

#### Methods

##### `GetAlwaysAsk`

gtk_file_launcher_get_always_ask.

```foundation
fn GetAlwaysAsk(self) bool
```

##### `GetFile`

gtk_file_launcher_get_file.

```foundation
fn GetFile(self) Option<String>
```

##### `GetWritable`

gtk_file_launcher_get_writable.

```foundation
fn GetWritable(self) bool
```

##### `Launch`

gtk_file_launcher_launch with gtk_file_launcher_launch_finish.

```foundation
fn Launch(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>) Task<Result<bool, LaunchError>>
```

##### `LaunchAsync`

gtk_file_launcher_launch: ready runs on the UI loop with what gtk_file_launcher_launch_finish returns.

```foundation
fn LaunchAsync(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>, $ready fn(Result<bool, LaunchError>) void) void
```

##### `OpenContainingFolder`

gtk_file_launcher_open_containing_folder with its finish.

```foundation
fn OpenContainingFolder(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>) Task<Result<bool, LaunchError>>
```

##### `OpenContainingFolderAsync`

gtk_file_launcher_open_containing_folder: ready runs on the UI loop with its result.

```foundation
fn OpenContainingFolderAsync(self, parent Option<Window>, $cancellation Option<concurrent.Cancellation>, $ready fn(Result<bool, LaunchError>) void) void
```

##### `SetAlwaysAsk`

gtk_file_launcher_set_always_ask.

```foundation
fn SetAlwaysAsk(self, alwaysAsk bool) void
```

##### `SetFile`

gtk_file_launcher_set_file.

```foundation
fn SetFile(self, file Option<String>) void
```

##### `SetWritable`

gtk_file_launcher_set_writable.

```foundation
fn SetWritable(self, writable bool) void
```

### `Filter`

A GtkFilter.

```foundation
struct Filter
```

Implements: `IsFilter`.

#### Methods

##### `FilterHandle`

```foundation
fn FilterHandle(self) WidgetId
```

### `FilterListModel`

GtkFilterListModel.

```foundation
struct FilterListModel
```

Implements: `IsListModel`.

#### Methods

##### `GetFilter`

```foundation
fn GetFilter(self) Option<Filter>
```

##### `GetModel`

```foundation
fn GetModel(self) Option<ListModel>
```

##### `ModelHandle`

```foundation
fn ModelHandle(self) WidgetId
```

##### `SetFilter`

gtk_filter_list_model_set_filter.

```foundation
fn SetFilter(self, filter IsFilter) void
```

##### `SetModel`

gtk_filter_list_model_set_model.

```foundation
fn SetModel(self, model IsListModel) void
```

##### `UnsetFilter`

```foundation
fn UnsetFilter(self) void
```

### `Fixed`

GtkFixed.

```foundation
struct Fixed
```

Implements: `Widget`.

#### Methods

##### `GetChildPosition`

gtk_fixed_get_child_position: where the child's origin lands in the fixed.

```foundation
fn GetChildPosition(self, widget Widget) FixedGetChildPositionResult
```

##### `GetChildTransform`

gtk_fixed_get_child_transform.

```foundation
fn GetChildTransform(self, widget Widget) Option<Transform>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `Move`

gtk_fixed_move.

```foundation
fn Move(self, widget Widget, x f64, y f64) void
```

##### `Put`

gtk_fixed_put.

```foundation
fn Put(self, widget Widget, x f64, y f64) void
```

##### `Remove`

gtk_fixed_remove.

```foundation
fn Remove(self, widget Widget) void
```

##### `SetChildTransform`

gtk_fixed_set_child_transform.

```foundation
fn SetChildTransform(self, widget Widget, transform Transform) void
```

##### `UnsetChildTransform`

gtk_fixed_set_child_transform with a NULL transform.

```foundation
fn UnsetChildTransform(self, widget Widget) void
```

### `FixedGetChildPositionResult`

```foundation
struct FixedGetChildPositionResult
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

### `FlowBox`

GtkFlowBox: children in reflowing lines, selectable and activatable.

```foundation
struct FlowBox
```

Implements: `Widget`, `Orientable`.

#### Methods

##### `Append`

```foundation
fn Append(self, child Widget) void
```

##### `BindModel`

gtk_flow_box_bind_model: createWidget returns the id of the widget made for an item.

```foundation
fn BindModel(self, model IsListModel, $createWidget fn(ModelItem) WidgetId) void
```

##### `GetActivateOnSingleClick`

```foundation
fn GetActivateOnSingleClick(self) bool
```

##### `GetChildAtIndex`

```foundation
fn GetChildAtIndex(self, index i32) Option<FlowBoxChild>
```

##### `GetChildAtPos`

```foundation
fn GetChildAtPos(self, x i32, y i32) Option<FlowBoxChild>
```

##### `GetColumnSpacing`

```foundation
fn GetColumnSpacing(self) u32
```

##### `GetHomogeneous`

```foundation
fn GetHomogeneous(self) bool
```

##### `GetMaxChildrenPerLine`

```foundation
fn GetMaxChildrenPerLine(self) u32
```

##### `GetMinChildrenPerLine`

```foundation
fn GetMinChildrenPerLine(self) u32
```

##### `GetOrientation`

```foundation
fn GetOrientation(self) Orientation
```

##### `GetRowSpacing`

```foundation
fn GetRowSpacing(self) u32
```

##### `GetSelectedChildren`

gtk_flow_box_get_selected_children.

```foundation
fn GetSelectedChildren(self) own collections.List<FlowBoxChild>
```

##### `GetSelectionMode`

```foundation
fn GetSelectionMode(self) SelectionMode
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `Insert`

```foundation
fn Insert(self, widget Widget, position i32) void
```

##### `InvalidateFilter`

```foundation
fn InvalidateFilter(self) void
```

##### `InvalidateSort`

```foundation
fn InvalidateSort(self) void
```

##### `OnChildActivated`

::child-activated.

```foundation
fn OnChildActivated(self, $handler fn(FlowBoxChild) void) Subscription
```

##### `OnSelectedChildrenChanged`

::selected-children-changed.

```foundation
fn OnSelectedChildrenChanged(self, $handler fn() void) Subscription
```

##### `Prepend`

```foundation
fn Prepend(self, child Widget) void
```

##### `Remove`

```foundation
fn Remove(self, widget Widget) void
```

##### `RemoveAll`

gtk_flow_box_remove_all.

```foundation
fn RemoveAll(self) void
```

##### `SelectAll`

gtk_flow_box_select_all: only in multiple selection mode.

```foundation
fn SelectAll(self) void
```

##### `SelectChild`

```foundation
fn SelectChild(self, child FlowBoxChild) void
```

##### `SelectedForeach`

```foundation
fn SelectedForeach(self, $func fn(FlowBox, FlowBoxChild) void) void
```

##### `SetAcceptUnpairedRelease`

```foundation
fn SetAcceptUnpairedRelease(self, accept bool) void
```

##### `SetActivateOnSingleClick`

```foundation
fn SetActivateOnSingleClick(self, single bool) void
```

##### `SetColumnSpacing`

```foundation
fn SetColumnSpacing(self, spacing u32) void
```

##### `SetFilterFunc`

gtk_flow_box_set_filter_func.

```foundation
fn SetFilterFunc(self, $filterFunc fn(FlowBoxChild) bool) void
```

##### `SetHadjustment`

```foundation
fn SetHadjustment(self, adjustment Adjustment) void
```

##### `SetHomogeneous`

```foundation
fn SetHomogeneous(self, homogeneous bool) void
```

##### `SetMaxChildrenPerLine`

```foundation
fn SetMaxChildrenPerLine(self, count u32) void
```

##### `SetMinChildrenPerLine`

```foundation
fn SetMinChildrenPerLine(self, count u32) void
```

##### `SetOrientation`

GtkOrientable:orientation.

```foundation
fn SetOrientation(self, orientation Orientation) void
```

##### `SetRowSpacing`

```foundation
fn SetRowSpacing(self, spacing u32) void
```

##### `SetSelectionMode`

gtk_flow_box_set_selection_mode.

```foundation
fn SetSelectionMode(self, mode SelectionMode) void
```

##### `SetSortFunc`

gtk_flow_box_set_sort_func.

```foundation
fn SetSortFunc(self, $sortFunc fn(FlowBoxChild, FlowBoxChild) i32) void
```

##### `SetVadjustment`

```foundation
fn SetVadjustment(self, adjustment Adjustment) void
```

##### `UnbindModel`

gtk_flow_box_bind_model with no model.

```foundation
fn UnbindModel(self) void
```

##### `UnselectAll`

gtk_flow_box_unselect_all: browse mode keeps its child.

```foundation
fn UnselectAll(self) void
```

##### `UnselectChild`

```foundation
fn UnselectChild(self, child FlowBoxChild) void
```

### `FlowBoxChild`

GtkFlowBoxChild: one child of a flow box.

```foundation
struct FlowBoxChild
```

Implements: `Widget`.

#### Methods

##### `Changed`

gtk_flow_box_child_changed.

```foundation
fn Changed(self) void
```

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetIndex`

gtk_flow_box_child_get_index.

```foundation
fn GetIndex(self) i32
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `IsSelected`

```foundation
fn IsSelected(self) bool
```

##### `OnActivate`

::activate.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `SetChild`

gtk_flow_box_child_set_child.

```foundation
fn SetChild(self, child Widget) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

### `FontAxisInfo`

hb_ot_var_axis_info_t.

```foundation
struct FontAxisInfo
```

#### Fields

##### `Position`

```foundation
Position u32
```

##### `Tag`

```foundation
Tag u32
```

##### `Name`

```foundation
Name u32
```

##### `Flags`

```foundation
Flags u32
```

##### `Least`

```foundation
Least f32
```

##### `Usual`

```foundation
Usual f32
```

##### `Most`

```foundation
Most f32
```

##### `Reserved`

```foundation
Reserved u32
```

### `FontDescription`

PangoFontDescription: family list, weight, style, stretch and size in points or, when absolute, in device units,
both times PANGO_SCALE.

```foundation
struct FontDescription
```

#### Methods

##### `Copy`

```foundation
fn Copy(self) FontDescription
```

##### `GetFamily`

```foundation
fn GetFamily(self) String
```

##### `GetSize`

```foundation
fn GetSize(self) i32
```

##### `GetSizeIsAbsolute`

```foundation
fn GetSizeIsAbsolute(self) bool
```

##### `GetStyle`

```foundation
fn GetStyle(self) FontStyle
```

##### `GetWeight`

The weight as a number from 100 to 1000.

```foundation
fn GetWeight(self) u32
```

##### `SetAbsoluteSize`

pango_font_description_set_absolute_size: device units times PANGO_SCALE.

```foundation
fn SetAbsoluteSize(&self, size f64) void
```

##### `SetFamily`

```foundation
fn SetFamily(&self, family String) void
```

##### `SetSize`

pango_font_description_set_size: points times PANGO_SCALE.

```foundation
fn SetSize(&self, size i32) void
```

##### `SetSmallCaps`

pango_font_description_set_variant with PANGO_VARIANT_SMALL_CAPS or PANGO_VARIANT_NORMAL.

```foundation
fn SetSmallCaps(&self, smallCaps bool) void
```

##### `SetStyle`

```foundation
fn SetStyle(&self, style FontStyle) void
```

##### `SetVariations`

pango_font_description_set_variations: axes such as "wght=200,wdth=5".

```foundation
fn SetVariations(&self, variations String) void
```

##### `SetWeight`

```foundation
fn SetWeight(&self, weight FontWeight) void
```

##### `ToString`

pango_font_description_to_string.

```foundation
fn ToString(self) String
```

### `FontDialog`

GtkFontDialog: asks for a font in a window of its own.

```foundation
struct FontDialog
```

#### Methods

##### `Choose`

gtk_font_dialog_choose_family, choose_face and choose_font: the font is given with the detail of level.

```foundation
fn Choose(self, parent Option<Window>, level FontLevel, initial Option<FontDescription>, $ready fn(Result<FontDescription, DialogError>) void) void
```

##### `GetModal`

gtk_font_dialog_get_modal.

```foundation
fn GetModal(self) bool
```

##### `GetTitle`

gtk_font_dialog_get_title.

```foundation
fn GetTitle(self) String
```

##### `SetModal`

gtk_font_dialog_set_modal.

```foundation
fn SetModal(self, modal bool) void
```

##### `SetTitle`

gtk_font_dialog_set_title.

```foundation
fn SetTitle(self, title String) void
```

### `FontDialogButton`

GtkFontDialogButton: a button showing the chosen font that opens a FontDialog.

```foundation
struct FontDialogButton
```

Implements: `Widget`.

#### Methods

##### `GetFontDesc`

gtk_font_dialog_button_get_font_desc.

```foundation
fn GetFontDesc(self) Option<FontDescription>
```

##### `GetLevel`

gtk_font_dialog_button_get_level.

```foundation
fn GetLevel(self) FontLevel
```

##### `GetUseFont`

gtk_font_dialog_button_get_use_font.

```foundation
fn GetUseFont(self) bool
```

##### `GetUseSize`

gtk_font_dialog_button_get_use_size.

```foundation
fn GetUseSize(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnActivate`

The activate signal.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `SetDialog`

gtk_font_dialog_button_set_dialog.

```foundation
fn SetDialog(self, dialog FontDialog) void
```

##### `SetFontDesc`

gtk_font_dialog_button_set_font_desc.

```foundation
fn SetFontDesc(self, font FontDescription) void
```

##### `SetLevel`

gtk_font_dialog_button_set_level: only stored and notified, the labels follow the next font change.

```foundation
fn SetLevel(self, level FontLevel) void
```

##### `SetUseFont`

gtk_font_dialog_button_set_use_font: whether the label is written in the chosen font.

```foundation
fn SetUseFont(self, useFont bool) void
```

##### `SetUseSize`

gtk_font_dialog_button_set_use_size: whether the label is written in the chosen size.

```foundation
fn SetUseSize(self, useSize bool) void
```

### `FontFace`

One face of a font family, as PangoFontFace describes it.

```foundation
struct FontFace
```

#### Fields

##### `Family`

```foundation
Family String
```

##### `Name`

```foundation
Name String
```

##### `Description`

The pango_font_face_describe description, without a size.

```foundation
Description FontDescription
```

##### `Monospace`

Whether the family has one width for every character.

```foundation
Monospace bool
```

### `FontFile`

A local font and the description of its first face.

```foundation
struct FontFile
```

#### Fields

##### `Face`

```foundation
Face FontDescription
```

### `FontSetHead`

The head of an FcFontSet.

```foundation
struct FontSetHead
```

#### Fields

##### `Count`

```foundation
Count i32
```

##### `Room`

```foundation
Room i32
```

##### `Fonts`

```foundation
Fonts **void
```

### `Frame`

GtkFrame.

```foundation
struct Frame
```

Implements: `Widget`.

#### Methods

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetLabel`

gtk_frame_get_label: empty when the label widget is not a GtkLabel.

```foundation
fn GetLabel(self) String
```

##### `GetLabelAlign`

```foundation
fn GetLabelAlign(self) f32
```

##### `GetLabelWidget`

```foundation
fn GetLabelWidget(self) Option<WidgetRef>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
```

##### `SetLabel`

```foundation
fn SetLabel(self, label String) void
```

##### `SetLabelAlign`

gtk_frame_set_label_align.

```foundation
fn SetLabelAlign(self, xalign f32) void
```

##### `SetLabelWidget`

```foundation
fn SetLabelWidget(self, labelWidget Widget) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

##### `UnsetLabelWidget`

```foundation
fn UnsetLabelWidget(self) void
```

### `FrameClock`

GdkFrameClock of a window, reached through any widget the window holds.

```foundation
struct FrameClock
```

#### Methods

##### `BeginUpdating`

gdk_frame_clock_begin_updating: keeps the clock running until EndUpdating.

```foundation
fn BeginUpdating(self) void
```

##### `EndUpdating`

gdk_frame_clock_end_updating: releases one BeginUpdating hold.

```foundation
fn EndUpdating(self) void
```

##### `GetFps`

gdk_frame_clock_get_fps: compare the first and last complete frame timings.

```foundation
fn GetFps(self) f64
```

##### `GetFrameCounter`

gdk_frame_clock_get_frame_counter: frames drawn so far by the window.

```foundation
fn GetFrameCounter(self) i64
```

##### `GetFrameTime`

gdk_frame_clock_get_frame_time: microseconds of the frame being drawn, or now between frames.

```foundation
fn GetFrameTime(self) i64
```

##### `OnAfterPaint`

The end of each frame, once the window was handed to its render thread.

```foundation
fn OnAfterPaint(self, $handler fn() void) Subscription
```

##### `OnLayout`

The layout phase of each frame, once the window is laid out and before it is drawn.

```foundation
fn OnLayout(self, $handler fn() void) Subscription
```

### `FrameStats`

Frame timings gathered on the render thread and printed every 300 frames.

```foundation
struct FrameStats
```

### `FreeTypeBitmap`

```foundation
struct FreeTypeBitmap
```

#### Fields

##### `Rows`

```foundation
Rows u32
```

##### `Width`

```foundation
Width u32
```

##### `Pitch`

```foundation
Pitch i32
```

##### `Buffer`

```foundation
Buffer *u8
```

##### `NumGrays`

```foundation
NumGrays u16
```

##### `PixelMode`

```foundation
PixelMode u8
```

##### `PaletteMode`

```foundation
PaletteMode u8
```

##### `Palette`

```foundation
Palette *void
```

### `FreeTypeBox`

```foundation
struct FreeTypeBox
```

#### Fields

##### `MinX`

```foundation
MinX i64
```

##### `MinY`

```foundation
MinY i64
```

##### `MaxX`

```foundation
MaxX i64
```

##### `MaxY`

```foundation
MaxY i64
```

### `FreeTypeFace`

```foundation
struct FreeTypeFace
```

#### Fields

##### `NumFaces`

```foundation
NumFaces i64
```

##### `FaceIndex`

```foundation
FaceIndex i64
```

##### `FaceFlags`

```foundation
FaceFlags i64
```

##### `StyleFlags`

```foundation
StyleFlags i64
```

##### `NumGlyphs`

```foundation
NumGlyphs i64
```

##### `FamilyName`

```foundation
FamilyName *u8
```

##### `StyleName`

```foundation
StyleName *u8
```

##### `NumFixedSizes`

```foundation
NumFixedSizes i32
```

##### `AvailableSizes`

```foundation
AvailableSizes *void
```

##### `NumCharmaps`

```foundation
NumCharmaps i32
```

##### `Charmaps`

```foundation
Charmaps *void
```

##### `Generic`

```foundation
Generic FreeTypeGeneric
```

##### `Bbox`

```foundation
Bbox FreeTypeBox
```

##### `UnitsPerEm`

```foundation
UnitsPerEm u16
```

##### `Ascender`

```foundation
Ascender i16
```

##### `Descender`

```foundation
Descender i16
```

##### `Height`

```foundation
Height i16
```

##### `MaxAdvanceWidth`

```foundation
MaxAdvanceWidth i16
```

##### `MaxAdvanceHeight`

```foundation
MaxAdvanceHeight i16
```

##### `UnderlinePosition`

```foundation
UnderlinePosition i16
```

##### `UnderlineThickness`

```foundation
UnderlineThickness i16
```

##### `Glyph`

```foundation
Glyph *FreeTypeGlyphSlot
```

### `FreeTypeGeneric`

```foundation
struct FreeTypeGeneric
```

#### Fields

##### `Data`

```foundation
Data *void
```

##### `Finalizer`

```foundation
Finalizer *void
```

### `FreeTypeGlyphSlot`

```foundation
struct FreeTypeGlyphSlot
```

#### Fields

##### `Library`

```foundation
Library *void
```

##### `Face`

```foundation
Face *void
```

##### `Next`

```foundation
Next *void
```

##### `GlyphIndex`

```foundation
GlyphIndex u32
```

##### `Generic`

```foundation
Generic FreeTypeGeneric
```

##### `Metrics`

```foundation
Metrics FreeTypeMetrics
```

##### `LinearHoriAdvance`

```foundation
LinearHoriAdvance i64
```

##### `LinearVertAdvance`

```foundation
LinearVertAdvance i64
```

##### `Advance`

```foundation
Advance FreeTypeVector
```

##### `Format`

```foundation
Format u32
```

##### `Bitmap`

```foundation
Bitmap FreeTypeBitmap
```

##### `BitmapLeft`

```foundation
BitmapLeft i32
```

##### `BitmapTop`

```foundation
BitmapTop i32
```

##### `Outline`

```foundation
Outline FreeTypeOutline
```

### `FreeTypeMatrix`

```foundation
struct FreeTypeMatrix
```

#### Fields

##### `Xx`

```foundation
Xx i64
```

##### `Xy`

```foundation
Xy i64
```

##### `Yx`

```foundation
Yx i64
```

##### `Yy`

```foundation
Yy i64
```

### `FreeTypeMetrics`

```foundation
struct FreeTypeMetrics
```

#### Fields

##### `Width`

```foundation
Width i64
```

##### `Height`

```foundation
Height i64
```

##### `HoriBearingX`

```foundation
HoriBearingX i64
```

##### `HoriBearingY`

```foundation
HoriBearingY i64
```

##### `HoriAdvance`

```foundation
HoriAdvance i64
```

##### `VertBearingX`

```foundation
VertBearingX i64
```

##### `VertBearingY`

```foundation
VertBearingY i64
```

##### `VertAdvance`

```foundation
VertAdvance i64
```

### `FreeTypeOutline`

```foundation
struct FreeTypeOutline
```

#### Fields

##### `Contours`

```foundation
Contours u16
```

##### `Points`

```foundation
Points u16
```

##### `PointArray`

```foundation
PointArray *FreeTypeVector
```

##### `Tags`

```foundation
Tags *u8
```

##### `ContourEnds`

```foundation
ContourEnds *u16
```

##### `Flags`

```foundation
Flags i32
```

### `FreeTypeStrike`

```foundation
struct FreeTypeStrike
```

#### Fields

##### `Height`

```foundation
Height i16
```

##### `Width`

```foundation
Width i16
```

##### `Size`

```foundation
Size i64
```

##### `XPpem`

```foundation
XPpem i64
```

##### `YPpem`

```foundation
YPpem i64
```

### `FreeTypeVector`

```foundation
struct FreeTypeVector
```

#### Fields

##### `X`

```foundation
X i64
```

##### `Y`

```foundation
Y i64
```

### `GestureClick`

GtkGestureClick.

```foundation
struct GestureClick
```

Implements: `EventController`, `Gesture`, `GestureSingle`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `OnPressed`

```foundation
fn OnPressed(self, $handler fn(i32, f64, f64) void) SignalHandler
```

##### `OnReleased`

```foundation
fn OnReleased(self, $handler fn(i32, f64, f64) void) SignalHandler
```

##### `OnStopped`

```foundation
fn OnStopped(self, $handler fn() void) SignalHandler
```

##### `OnUnpairedRelease`

```foundation
fn OnUnpairedRelease(self, $handler fn(f64, f64, u32, EventSequence) void) SignalHandler
```

### `GestureDrag`

GtkGestureDrag.

```foundation
struct GestureDrag
```

Implements: `EventController`, `Gesture`, `GestureSingle`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetOffset`

```foundation
fn GetOffset(self) Option<[2]f64>
```

##### `GetStartPoint`

```foundation
fn GetStartPoint(self) Option<[2]f64>
```

##### `OnDragBegin`

```foundation
fn OnDragBegin(self, $handler fn(f64, f64) void) SignalHandler
```

##### `OnDragEnd`

```foundation
fn OnDragEnd(self, $handler fn(f64, f64) void) SignalHandler
```

##### `OnDragUpdate`

```foundation
fn OnDragUpdate(self, $handler fn(f64, f64) void) SignalHandler
```

### `GestureLongPress`

GtkGestureLongPress.

```foundation
struct GestureLongPress
```

Implements: `EventController`, `Gesture`, `GestureSingle`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetDelayFactor`

```foundation
fn GetDelayFactor(self) f64
```

##### `OnCancelled`

```foundation
fn OnCancelled(self, $handler fn() void) SignalHandler
```

##### `OnPressed`

```foundation
fn OnPressed(self, $handler fn(f64, f64) void) SignalHandler
```

##### `SetDelayFactor`

```foundation
fn SetDelayFactor(self, factor f64) void
```

### `GesturePan`

GtkGesturePan.

```foundation
struct GesturePan
```

Implements: `EventController`, `Gesture`, `GestureSingle`.

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetOrientation`

```foundation
fn GetOrientation(self) Orientation
```

##### `OnDragBegin`

```foundation
fn OnDragBegin(self, $handler fn(f64, f64) void) SignalHandler
```

##### `OnDragEnd`

```foundation
fn OnDragEnd(self, $handler fn(f64, f64) void) SignalHandler
```

##### `OnDragUpdate`

```foundation
fn OnDragUpdate(self, $handler fn(f64, f64) void) SignalHandler
```

##### `OnPan`

```foundation
fn OnPan(self, $handler fn(PanDirection, f64) void) SignalHandler
```

##### `SetOrientation`

```foundation
fn SetOrientation(self, orientation Orientation) void
```

