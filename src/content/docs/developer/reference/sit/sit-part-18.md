---
title: sit part 18 of 18
description: Public Foundation API of sit, part 18 of 18, generated from the .fn sources.
sidebar:
  order: 1.9473684210526314
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/sit).

Part 18 of 18 of the sit reference (201 declarations).

- [Package overview](/developer/reference/sit/sit/)
- [Previous part](/developer/reference/sit/sit-part-17/)

## Functions

### `SnapshotTranslate`

```foundation
fn SnapshotTranslate(snapshot Snapshot, x f64, y f64) void
```

### `SpinButtonOf`

The spinbutton behind a widget handle, when it is one.

```foundation
fn SpinButtonOf(widget Widget) Option<SpinButton>
```

### `SpinButtonType`

```foundation
fn SpinButtonType() usize
```

### `SpinnerType`

The type code of GtkSpinner, for consumers that test a widget's type.

```foundation
fn SpinnerType() usize
```

### `SquareBox`

```foundation
fn SquareBox(x f32, y f32, width f32, height f32) RoundedBox
```

### `StackOf`

GTK_STACK: the stack behind a widget handle, when it is one.

```foundation
fn StackOf(widget Widget) Option<Stack>
```

### `StackPageCount`

```foundation
fn StackPageCount(stack Stack) u32
```

### `StackPageNameAt`

```foundation
fn StackPageNameAt(stack Stack, index u32) String
```

### `StackPageOf`

```foundation
fn StackPageOf(item ModelItem) Option<StackPage>
```

### `StackPageTitleAt`

```foundation
fn StackPageTitleAt(stack Stack, index u32) String
```

### `StackPages`

```foundation
fn StackPages(stack Stack) StackPagesModel
```

### `StackSwitcherType`

```foundation
fn StackSwitcherType() usize
```

### `StackType`

```foundation
fn StackType() usize
```

### `StateFlagsActive`

```foundation
fn StateFlagsActive() u32
```

### `StateFlagsBackdrop`

```foundation
fn StateFlagsBackdrop() u32
```

### `StateFlagsChecked`

```foundation
fn StateFlagsChecked() u32
```

### `StateFlagsDirLtr`

```foundation
fn StateFlagsDirLtr() u32
```

### `StateFlagsDirRtl`

```foundation
fn StateFlagsDirRtl() u32
```

### `StateFlagsDropActive`

```foundation
fn StateFlagsDropActive() u32
```

### `StateFlagsFocusVisible`

```foundation
fn StateFlagsFocusVisible() u32
```

### `StateFlagsFocusWithin`

```foundation
fn StateFlagsFocusWithin() u32
```

### `StateFlagsFocused`

```foundation
fn StateFlagsFocused() u32
```

### `StateFlagsInconsistent`

```foundation
fn StateFlagsInconsistent() u32
```

### `StateFlagsInsensitive`

```foundation
fn StateFlagsInsensitive() u32
```

### `StateFlagsLink`

```foundation
fn StateFlagsLink() u32
```

### `StateFlagsNormal`

```foundation
fn StateFlagsNormal() u32
```

### `StateFlagsPrelight`

```foundation
fn StateFlagsPrelight() u32
```

### `StateFlagsSelected`

```foundation
fn StateFlagsSelected() u32
```

### `StateFlagsVisited`

```foundation
fn StateFlagsVisited() u32
```

### `StopStride`

```foundation
fn StopStride() i32
```

### `StringObjectType`

```foundation
fn StringObjectType() usize
```

### `StyleContextAddProviderForDisplay`

_sit_style_cascade_add_provider: a provider added again moves behind every provider of the
same priority.

```foundation
fn StyleContextAddProviderForDisplay(display Display, provider CssProvider, priority u32) void
```

### `StyleContextRemoveProviderForDisplay`

```foundation
fn StyleContextRemoveProviderForDisplay(display Display, provider CssProvider) void
```

### `StyleProviderPriorityApplication`

```foundation
fn StyleProviderPriorityApplication() u32
```

### `StyleProviderPriorityFallback`

```foundation
fn StyleProviderPriorityFallback() u32
```

### `StyleProviderPrioritySettings`

```foundation
fn StyleProviderPrioritySettings() u32
```

### `StyleProviderPriorityTheme`

```foundation
fn StyleProviderPriorityTheme() u32
```

### `StyleProviderPriorityUser`

```foundation
fn StyleProviderPriorityUser() u32
```

### `SwitchOf`

GTK_SWITCH: the switch behind a widget handle, when it is one.

```foundation
fn SwitchOf(widget Widget) Option<Switch>
```

### `SwitchType`

```foundation
fn SwitchType() usize
```

### `TextBufferApplyTag`

```foundation
fn TextBufferApplyTag(buffer TextBuffer, tag TextTag, start TextIter, end TextIter) void
```

### `TextBufferApplyTagByName`

```foundation
fn TextBufferApplyTagByName(buffer TextBuffer, name String, start TextIter, end TextIter) void
```

### `TextBufferConnectApplyTagAfter`

::apply-tag, connected after the default handler.

```foundation
fn TextBufferConnectApplyTagAfter(buffer TextBuffer, $handler fn(TextTag, TextIter, TextIter) void) Subscription
```

### `TextBufferConnectDeleteRange`

::delete-range, before the default handler deletes.

```foundation
fn TextBufferConnectDeleteRange(buffer TextBuffer, $handler fn(TextIter, TextIter) void) Subscription
```

### `TextBufferConnectInsertText`

::insert-text, before the default handler inserts.

```foundation
fn TextBufferConnectInsertText(buffer TextBuffer, $handler fn(TextIter, String) void) Subscription
```

### `TextBufferConnectInsertTextAfter`

::insert-text, connected after the default handler: the place is the end of the new text.

```foundation
fn TextBufferConnectInsertTextAfter(buffer TextBuffer, $handler fn(TextIter, String) void) Subscription
```

### `TextBufferConnectRemoveTagAfter`

::remove-tag, connected after the default handler.

```foundation
fn TextBufferConnectRemoveTagAfter(buffer TextBuffer, $handler fn(TextTag, TextIter, TextIter) void) Subscription
```

### `TextBufferCreateChildAnchor`

gtk_text_buffer_create_child_anchor.

```foundation
fn TextBufferCreateChildAnchor(buffer TextBuffer, at TextIter) TextChildAnchor
```

### `TextBufferCreateMark`

```foundation
fn TextBufferCreateMark(buffer TextBuffer, at TextIter, leftGravity bool) TextMark
```

### `TextBufferCreateNamedMark`

```foundation
fn TextBufferCreateNamedMark(buffer TextBuffer, name String, at TextIter, leftGravity bool) TextMark
```

### `TextBufferDeleteRange`

```foundation
fn TextBufferDeleteRange(buffer TextBuffer, start TextIter, end TextIter) void
```

### `TextBufferEndIter`

```foundation
fn TextBufferEndIter(buffer TextBuffer) TextIter
```

### `TextBufferInsertAt`

```foundation
fn TextBufferInsertAt(buffer TextBuffer, at TextIter, value String) void
```

### `TextBufferInsertMarkup`

gtk_text_buffer_insert_markup: inserts the text of a Pango markup at an iterator and gives it tags for its attributes.
Markup with an error inserts nothing. Returns the end of the inserted text.

```foundation
fn TextBufferInsertMarkup(buffer TextBuffer, at TextIter, markup String) TextIter
```

### `TextBufferInsertPaintable`

gtk_text_buffer_insert_paintable.

```foundation
fn TextBufferInsertPaintable(buffer TextBuffer, at TextIter, paintable PaintableId) void
```

### `TextBufferIterAtChildAnchor`

gtk_text_buffer_get_iter_at_child_anchor; a deleted anchor gives the start of the buffer.

```foundation
fn TextBufferIterAtChildAnchor(buffer TextBuffer, anchor TextChildAnchor) TextIter
```

### `TextBufferIterAtLine`

gtk_text_buffer_get_iter_at_line.

```foundation
fn TextBufferIterAtLine(buffer TextBuffer, line i32) Option<TextIter>
```

### `TextBufferIterAtLineOffset`

gtk_text_buffer_get_iter_at_line_offset: none past the last line or past the end of the line.

```foundation
fn TextBufferIterAtLineOffset(buffer TextBuffer, line i32, offset i32) Option<TextIter>
```

### `TextBufferIterAtMark`

```foundation
fn TextBufferIterAtMark(buffer TextBuffer, mark TextMark) TextIter
```

### `TextBufferIterAtOffset`

gtk_text_buffer_get_iter_at_offset: -1 or past the end gives the end.

```foundation
fn TextBufferIterAtOffset(buffer TextBuffer, offset i32) TextIter
```

### `TextBufferMoveMark`

```foundation
fn TextBufferMoveMark(buffer TextBuffer, mark TextMark, at TextIter) void
```

### `TextBufferPlaceCursor`

```foundation
fn TextBufferPlaceCursor(buffer TextBuffer, at TextIter) void
```

### `TextBufferRangeText`

```foundation
fn TextBufferRangeText(buffer TextBuffer, start TextIter, end TextIter, hidden bool) String
```

### `TextBufferRemoveAllTags`

```foundation
fn TextBufferRemoveAllTags(buffer TextBuffer, start TextIter, end TextIter) void
```

### `TextBufferRemoveTag`

```foundation
fn TextBufferRemoveTag(buffer TextBuffer, tag TextTag, start TextIter, end TextIter) void
```

### `TextBufferRemoveTagByName`

```foundation
fn TextBufferRemoveTagByName(buffer TextBuffer, name String, start TextIter, end TextIter) void
```

### `TextBufferSelectRange`

```foundation
fn TextBufferSelectRange(buffer TextBuffer, insert TextIter, bound TextIter) void
```

### `TextBufferStartIter`

```foundation
fn TextBufferStartIter(buffer TextBuffer) TextIter
```

### `TextBufferText`

gtk_text_buffer_get_text over the whole buffer.

```foundation
fn TextBufferText(buffer TextBuffer) String
```

### `TextBufferType`

```foundation
fn TextBufferType() usize
```

### `TextIterBackwardChar`

gtk_text_iter_backward_char: false at the start.

```foundation
fn TextIterBackwardChar(iter TextIter) TextIterStep
```

### `TextIterBackwardLine`

gtk_text_iter_backward_line: the start of the previous line; on the first line the start of it, true when that moved.

```foundation
fn TextIterBackwardLine(iter TextIter) TextIterStep
```

### `TextIterBackwardWordStart`

gtk_text_iter_backward_word_start.

```foundation
fn TextIterBackwardWordStart(iter TextIter) TextIterStep
```

### `TextIterChar`

gtk_text_iter_get_char: 0 at the end of the buffer.

```foundation
fn TextIterChar(iter TextIter) u32
```

### `TextIterChildAnchor`

gtk_text_iter_get_child_anchor.

```foundation
fn TextIterChildAnchor(iter TextIter) Option<TextChildAnchor>
```

### `TextIterCompare`

```foundation
fn TextIterCompare(first TextIter, second TextIter) i32
```

### `TextIterEndsLine`

gtk_text_iter_ends_line: a carriage return, paragraph separator or the end, or a newline not after a carriage return of the same line.

```foundation
fn TextIterEndsLine(iter TextIter) bool
```

### `TextIterEndsWord`

```foundation
fn TextIterEndsWord(iter TextIter) bool
```

### `TextIterEqual`

```foundation
fn TextIterEqual(first TextIter, second TextIter) bool
```

### `TextIterForwardChar`

gtk_text_iter_forward_char: false when it reaches the end.

```foundation
fn TextIterForwardChar(iter TextIter) TextIterStep
```

### `TextIterForwardLine`

gtk_text_iter_forward_line: the start of the next line, or the end of the buffer on the last line.

```foundation
fn TextIterForwardLine(iter TextIter) TextIterStep
```

### `TextIterForwardToAnyTagToggle`

```foundation
fn TextIterForwardToAnyTagToggle(iter TextIter) Option<TextIter>
```

### `TextIterForwardToLineEnd`

gtk_text_iter_forward_to_line_end.

```foundation
fn TextIterForwardToLineEnd(iter TextIter) TextIterStep
```

### `TextIterForwardToTagToggle`

```foundation
fn TextIterForwardToTagToggle(iter TextIter, tag TextTag) Option<TextIter>
```

### `TextIterForwardWordEnd`

gtk_text_iter_forward_word_end.

```foundation
fn TextIterForwardWordEnd(iter TextIter) TextIterStep
```

### `TextIterInRange`

gtk_text_iter_in_range: the start included, the end excluded.

```foundation
fn TextIterInRange(iter TextIter, start TextIter, end TextIter) bool
```

### `TextIterInsideWord`

```foundation
fn TextIterInsideWord(iter TextIter) bool
```

### `TextIterIsEnd`

```foundation
fn TextIterIsEnd(iter TextIter) bool
```

### `TextIterLine`

```foundation
fn TextIterLine(iter TextIter) i32
```

### `TextIterLineOffset`

```foundation
fn TextIterLineOffset(iter TextIter) i32
```

### `TextIterOffset`

```foundation
fn TextIterOffset(iter TextIter) i32
```

### `TextIterSetLineOffset`

gtk_text_iter_set_line_offset.

```foundation
fn TextIterSetLineOffset(iter TextIter, offset i32) TextIter
```

### `TextIterStartsAnyTag`

```foundation
fn TextIterStartsAnyTag(iter TextIter) bool
```

### `TextIterStartsLine`

```foundation
fn TextIterStartsLine(iter TextIter) bool
```

### `TextIterStartsTag`

```foundation
fn TextIterStartsTag(iter TextIter, tag TextTag) bool
```

### `TextIterStartsWord`

```foundation
fn TextIterStartsWord(iter TextIter) bool
```

### `TextIterTagLanguage`

gtk_text_iter_get_language through the highest priority tag that sets one.

```foundation
fn TextIterTagLanguage(iter TextIter) String
```

### `TextIterTags`

gtk_text_iter_get_tags: the tags on the character, lowest priority first.

```foundation
fn TextIterTags(iter TextIter) own collections.List<TextTag>
```

### `TextMarkType`

```foundation
fn TextMarkType() usize
```

### `TextRunInk`

pango_glyph_string_extents for value laid out from x on baseline: the ink rectangle left, top, right, bottom,
or None when no glyph has ink, as gsk_text_node_new bounds a text node.

```foundation
fn TextRunInk(&face textFace, value String, x f64, baseline f64) Option<[4]f64>
```

### `TextRunNodes`

Appends one glyph node per shaped glyph of value, pen starting at x on baseline, and returns the advance.
Positions snap to quarter pixels horizontally as cairo 1.18 does; the remainder picks the raster phase.

```foundation
fn TextRunNodes(&nodes arena<GpuNode>, &atlas GlyphAtlas, &face textFace, faceId u32, value String, x f64, baseline f64, color Rgba, clip NodeClip) f64
```

### `TextRunNodesMapped`

TextRunNodes under a scale and translation that cairo folds into the CTM: glyphs shaped in user space are
positioned through map, rasterized by scaled at the device size, and emitted where map takes them.

```foundation
fn TextRunNodesMapped(&nodes arena<GpuNode>, &atlas GlyphAtlas, $shaped own arena<shapedGlyph>, &scaled textFace, scaledId u32, x f64, baseline f64, color Rgba, clip NodeClip, map [4]f64) f64
```

### `TextTagTableType`

```foundation
fn TextTagTableType() usize
```

### `TextTagType`

```foundation
fn TextTagType() usize
```

### `TextType`

```foundation
fn TextType() usize
```

### `TextViewFollowWidth`

Asks for the height the whole text takes at the given width, as a wrapped label does, instead of the height of the last layout.

```foundation
fn TextViewFollowWidth(textView IsTextView, follow bool) void
```

### `TextViewIterAtLocation`

gtk_text_view_get_iter_at_location: the position under a buffer point, when it is over text.

```foundation
fn TextViewIterAtLocation(textView IsTextView, x i32, y i32) Option<TextIter>
```

### `TextViewIterLocation`

gtk_text_view_get_iter_location.

```foundation
fn TextViewIterLocation(textView IsTextView, iter TextIter) Rectangle
```

### `TextViewLineAtY`

gtk_text_view_get_line_at_y.

```foundation
fn TextViewLineAtY(textView IsTextView, y i32) TextLineAt
```

### `TextViewLineYrange`

gtk_text_view_get_line_yrange.

```foundation
fn TextViewLineYrange(textView IsTextView, iter TextIter) TextLineSpan
```

### `TextViewOnSnapshotLayer`

The snapshot_layer vfunc: draw runs for the layer under the text and the one over it, in buffer coordinates.

```foundation
fn TextViewOnSnapshotLayer(textView IsTextView, $draw fn(TextViewLayer, Snapshot) void) void
```

### `TextViewScrollToIter`

gtk_text_view_scroll_to_iter: scrolls at once, by the least needed or to the given alignment; false when it did not move.

```foundation
fn TextViewScrollToIter(textView IsTextView, iter TextIter, withinMargin f64, useAlign bool, xalign f64, yalign f64) bool
```

### `TextViewSetTabStep`

Tab stops every step pixels: gtk_text_view_set_tabs with one stop in pixels at that place.

```foundation
fn TextViewSetTabStep(textView IsTextView, step i32) void
```

### `TextViewSetTabWidth`

Tab stops every chars spaces of the view's font: gtk_text_view_set_tabs with one stop at that width.

```foundation
fn TextViewSetTabWidth(textView IsTextView, chars i32) void
```

### `TextViewType`

```foundation
fn TextViewType() usize
```

### `TextureNode`

A premultiplied image from the atlas at opacity.

```foundation
fn TextureNode(x f32, y f32, width f32, height f32, uv [4]f32, opacity f32, clip NodeClip) GpuNode
```

### `TextureOf`

Returns a paintable as the texture it is, or nothing for other kinds of paintables.

```foundation
fn TextureOf(paintable IsPaintable) Option<Texture>
```

### `TextureType`

The type id of GdkTexture.

```foundation
fn TextureType() usize
```

### `ThemeAccent`

The accent colour in use as #rrggbb.

```foundation
fn ThemeAccent() String
```

### `ThemeAccentForeground`

The foreground that reads on the accent colour, as #rrggbb.

```foundation
fn ThemeAccentForeground() String
```

### `ThemeAppDark`

Tells whether applications look dark now, after any forced scheme.

```foundation
fn ThemeAppDark() bool
```

### `ThemeBaseMode`

The colour mode the user picked, before any schedule.

```foundation
fn ThemeBaseMode() ThemeColorMode
```

### `ThemeClearModeOverride`

Drops the colour mode picked with ThemeSetModeOverride.

```foundation
fn ThemeClearModeOverride() void
```

### `ThemeEffectiveMode`

The colour mode in effect now, after the adaptive and night light schedules.

```foundation
fn ThemeEffectiveMode() ThemeColorMode
```

### `ThemeFollowScheme`

Lets the application follow the system scheme again.

```foundation
fn ThemeFollowScheme() void
```

### `ThemeFollowShellTone`

Makes the application follow the shell tone: dark unless the theme mode is fully light.

```foundation
fn ThemeFollowShellTone() void
```

### `ThemeForceAccent`

Uses a #rrggbb accent colour whatever the system says.

```foundation
fn ThemeForceAccent(hex String) void
```

### `ThemeForceScheme`

Makes the application dark or light whatever the system says.

```foundation
fn ThemeForceScheme(dark bool) void
```

### `ThemeHoldDark`

Keeps the application dark while a window shows on a TV; each entering call holds it once
and each leaving call releases one hold.

```foundation
fn ThemeHoldDark(entering bool) void
```

### `ThemeLowerButtons`

Marks the application as a Singularity.Application, whose button sheets the look lowers below
the application's own styles.

```foundation
fn ThemeLowerButtons(lowered bool) void
```

### `ThemeOnChanged`

Calls handler after the look changes colours, scheme, accent or theme.

```foundation
fn ThemeOnChanged($handler fn() void) Subscription
```

### `ThemeSetModeOverride`

Picks the colour mode where no desktop settings reach the application.

```foundation
fn ThemeSetModeOverride(mode ThemeColorMode) void
```

### `ThemeShellDark`

Tells whether the shell is dark now: dark unless the theme mode is fully light.

```foundation
fn ThemeShellDark() bool
```

### `ToggleButtonOf`

The toggle button behind a widget handle, when it is one.

```foundation
fn ToggleButtonOf(widget Widget) Option<ToggleButton>
```

### `ToggleButtonType`

```foundation
fn ToggleButtonType() usize
```

### `ToplevelStateAbove`

```foundation
fn ToplevelStateAbove() u32
```

### `ToplevelStateBelow`

```foundation
fn ToplevelStateBelow() u32
```

### `ToplevelStateBottomResizable`

```foundation
fn ToplevelStateBottomResizable() u32
```

### `ToplevelStateBottomTiled`

```foundation
fn ToplevelStateBottomTiled() u32
```

### `ToplevelStateFocused`

```foundation
fn ToplevelStateFocused() u32
```

### `ToplevelStateFullscreen`

```foundation
fn ToplevelStateFullscreen() u32
```

### `ToplevelStateLeftResizable`

```foundation
fn ToplevelStateLeftResizable() u32
```

### `ToplevelStateLeftTiled`

```foundation
fn ToplevelStateLeftTiled() u32
```

### `ToplevelStateMaximized`

```foundation
fn ToplevelStateMaximized() u32
```

### `ToplevelStateMinimized`

```foundation
fn ToplevelStateMinimized() u32
```

### `ToplevelStateRightResizable`

```foundation
fn ToplevelStateRightResizable() u32
```

### `ToplevelStateRightTiled`

```foundation
fn ToplevelStateRightTiled() u32
```

### `ToplevelStateSticky`

```foundation
fn ToplevelStateSticky() u32
```

### `ToplevelStateSuspended`

```foundation
fn ToplevelStateSuspended() u32
```

### `ToplevelStateTiled`

```foundation
fn ToplevelStateTiled() u32
```

### `ToplevelStateTopResizable`

```foundation
fn ToplevelStateTopResizable() u32
```

### `ToplevelStateTopTiled`

```foundation
fn ToplevelStateTopTiled() u32
```

### `TransformScale`

```foundation
fn TransformScale(transform Transform, x f64, y f64) Transform
```

### `TransformTranslate`

```foundation
fn TransformTranslate(transform Transform, x f64, y f64) Transform
```

### `TreeListRowOf`

```foundation
fn TreeListRowOf(item ModelItem) Option<TreeListRow>
```

### `TypesetGlyphPath`

The outline of one glyph of a run, where TypesetRunPath places it.

```foundation
fn TypesetGlyphPath(canvas Canvas, &layout TypesetLayout, line i32, run i32, glyph i32) void
```

### `TypesetLinePath`

pango_cairo_layout_line_path.

```foundation
fn TypesetLinePath(canvas Canvas, &layout TypesetLayout, line i32) void
```

### `TypesetPath`

pango_cairo_layout_path.

```foundation
fn TypesetPath(canvas Canvas, &layout TypesetLayout) void
```

### `TypesetRunPath`

pango_cairo_glyph_string_path of one run of a line, the left end of the line at the current point.

```foundation
fn TypesetRunPath(canvas Canvas, &layout TypesetLayout, line i32, run i32) void
```

### `UnicodeToKeyval`

gdk_unicode_to_keyval uses the legacy keysym when one exists.

```foundation
fn UnicodeToKeyval(codepoint u32) u32
```

### `UniformBox`

Uniform corner radius clamped the way CSS scales overlapping radii.

```foundation
fn UniformBox(x f32, y f32, width f32, height f32, radius f32) RoundedBox
```

### `UnixSignalAdd`

g_unix_signal_add_full: callback runs on the UI loop after signum is delivered (SIGHUP, SIGINT, SIGTERM,
SIGUSR1, SIGUSR2, SIGWINCH or SIGCONT), until it returns false or the source is removed; deliveries between
two dispatches coalesce. Zero for any other signal.

```foundation
fn UnixSignalAdd(priority i32, signum i32, $callback fn() bool) u32
```

### `Unparent`

```foundation
fn Unparent(widget Widget) void
```

### `UpdateAccessibleCaret`

gtk_accessible_text_update_caret_position for a custom widget; offset runs only when something listens.

```foundation
fn UpdateAccessibleCaret(accessible Widget, offset fn() i32) void
```

### `UpdateAccessibleContents`

gtk_accessible_text_update_contents for a custom widget; an end of -1 is the end of the text and contents runs only when
something listens.

```foundation
fn UpdateAccessibleContents(accessible Widget, change AccessibleTextContentChange, start i32, end i32, contents fn(i32, i32) String) void
```

### `UpdateAccessibleSelection`

gtk_accessible_text_update_selection_bound for a custom widget.

```foundation
fn UpdateAccessibleSelection(accessible Widget) void
```

### `UpdateAccessibleText`

gtk_accessible_update_property with a string value (the call shape used for labels and value texts).

```foundation
fn UpdateAccessibleText(accessible Widget, property AccessibleProperty, value String) void
```

### `UpdateLayout`

pango_cairo_update_layout: the layout follows the canvas when it is next measured or drawn.

```foundation
fn UpdateLayout(canvas Canvas, &layout Layout) void
```

### `VideoOf`

The video behind a widget handle, when it is one.

```foundation
fn VideoOf(widget Widget) Option<Video>
```

### `VideoType`

The type id of GtkVideo.

```foundation
fn VideoType() usize
```

### `ViewportOf`

gtk_viewport_new: gtk_viewport_init then the construct adjustments.
Returns the viewport handle of a widget that is a viewport, or nothing.

```foundation
fn ViewportOf(widget Widget) Option<Viewport>
```

### `ViewportType`

```foundation
fn ViewportType() usize
```

### `VisitFontFamilies`

pango_font_map_list_families: hands every family with a scalable font to visit, a family once for every font of it,
then the generic names Pango adds.

```foundation
fn VisitFontFamilies(visit fn(String) void) void
```

### `VisitFontFiles`

Hands the path of every font file of a family to visit; a file with several faces comes more than once.

```foundation
fn VisitFontFiles(family String, visit fn(String) void) void
```

### `Warning`

g_warning in a caller's log domain.

```foundation
fn Warning(domain String, message String) void
```

### `WaylandDisplayGetWlCompositor`

gdk_wayland_display_get_wl_compositor: borrowed for the lifetime of the display connection.

```foundation
fn WaylandDisplayGetWlCompositor(display Display) *void
```

### `WaylandDisplayGetWlDisplay`

gdk_wayland_display_get_wl_display: borrowed for the lifetime of the display connection.

```foundation
fn WaylandDisplayGetWlDisplay(display Display) *void
```

### `WaylandMonitorGetWlOutput`

gdk_wayland_monitor_get_wl_output: null once the monitor has been invalidated.

```foundation
fn WaylandMonitorGetWlOutput(monitor Monitor) *void
```

### `WaylandSeatGetWlSeat`

gdk_wayland_seat_get_wl_seat: borrowed while the seat remains attached to the display.

```foundation
fn WaylandSeatGetWlSeat(seat Seat) *void
```

### `WaylandSurfaceGetWlSurface`

gdk_wayland_surface_get_wl_surface: null once the surface has been destroyed.

```foundation
fn WaylandSurfaceGetWlSurface(surface Surface) *void
```

### `WidgetActivateAction`

gtk_widget_activate_action without parameters.

```foundation
fn WidgetActivateAction(widget Widget, name String) bool
```

### `WidgetBooleanProperty`

g_object_get of a boolean property of a widget; GtkWidget's own properties, then those of its class.

```foundation
fn WidgetBooleanProperty(widget Widget, name String) bool
```

### `WidgetColor`

```foundation
fn WidgetColor(widget Widget) Rgba
```

### `WidgetComputePoint`

```foundation
fn WidgetComputePoint(widget Widget, target Widget, x f64, y f64) Option<[2]f64>
```

### `WidgetCreatePangoLayout`

```foundation
fn WidgetCreatePangoLayout(widget Widget, value String) Layout
```

### `WidgetFrameRate`

The current frame rate, while the widget has a frame clock.

```foundation
fn WidgetFrameRate(widget Widget) Option<f64>
```

### `WidgetHeight`

```foundation
fn WidgetHeight(widget Widget) i32
```

### `WidgetOrigin`

```foundation
fn WidgetOrigin(widget Widget, target Widget) Option<WidgetPoint>
```

### `WidgetPaintableType`

The type id of GtkWidgetPaintable.

```foundation
fn WidgetPaintableType() usize
```

### `WidgetTextLayout`

```foundation
fn WidgetTextLayout(widget Widget, value String) Option<Layout>
```

### `WidgetTypeId`

The type id of every widget, G_TYPE_WIDGET.

```foundation
fn WidgetTypeId() usize
```

### `WidgetVisible`

```foundation
fn WidgetVisible(widget Widget) bool
```

### `WidgetWidth`

```foundation
fn WidgetWidth(widget Widget) i32
```

### `WindowControlsType`

```foundation
fn WindowControlsType() usize
```

### `WindowFocus`

The widget that has the focus of window.

```foundation
fn WindowFocus(window Window) Option<WidgetRef>
```

### `WindowGetDefaultIconName`

gtk_window_get_default_icon_name.

```foundation
fn WindowGetDefaultIconName() String
```

### `WindowGetToplevels`

gtk_window_get_toplevels: every live window, in creation order.

```foundation
fn WindowGetToplevels() own collections.List<Window>
```

### `WindowSetDefaultIconName`

gtk_window_set_default_icon_name: every window without its own icon rebuilds its controls.

```foundation
fn WindowSetDefaultIconName(name String) void
```

### `WindowSetInteractiveDebugging`

gtk_window_set_interactive_debugging.

```foundation
fn WindowSetInteractiveDebugging(enabled bool) void
```

### `WindowType`

```foundation
fn WindowType() usize
```

### `WindowTypeId`

```foundation
fn WindowTypeId() usize
```
