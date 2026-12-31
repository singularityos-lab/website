---
title: sit part 6 of 18
description: Public Foundation API of sit, part 6 of 18, generated from the .fn sources.
sidebar:
  order: 1.3157894736842106
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/sit).

Part 6 of 18 of the sit reference (250 declarations).

- [Package overview](/developer/reference/sit/sit/)
- [Previous part](/developer/reference/sit/sit-part-05/)
- [Next part](/developer/reference/sit/sit-part-07/)

## Functions

### `DragActionAsk`

```foundation
fn DragActionAsk() u32
```

### `DragActionCopy`

```foundation
fn DragActionCopy() u32
```

### `DragActionLink`

```foundation
fn DragActionLink() u32
```

### `DragActionMove`

```foundation
fn DragActionMove() u32
```

### `DragActionNone`

GdkDragAction.

```foundation
fn DragActionNone() u32
```

### `DragCancelError`

```foundation
fn DragCancelError() u32
```

### `DragCancelNoTarget`

GdkDragCancelReason.

```foundation
fn DragCancelNoTarget() u32
```

### `DragCancelUserCancelled`

```foundation
fn DragCancelUserCancelled() u32
```

### `DragIconCreateWidgetForValue`

gtk_drag_icon_create_widget_for_value: a label for a string and a swatch for a color. Files,
paintables, text buffers and render nodes give no widget until the image takes those sources.

```foundation
fn DragIconCreateWidgetForValue(value ContentValue) Option<WidgetRef>
```

### `DragIconForDrag`

gtk_drag_icon_get_for_drag: the icon of a drag, made the first time it is asked for.

```foundation
fn DragIconForDrag(drag Drag) DragIcon
```

### `DragIconSetFromPaintable`

gtk_drag_icon_set_from_paintable.

```foundation
fn DragIconSetFromPaintable(drag Drag, paintable Paintable, hotX i32, hotY i32) void
```

### `DrawVulkan`

Draws one frame and presents it; returns microseconds spent waiting for the swapchain.

```foundation
fn DrawVulkan(&renderer VulkanRenderer, frame RenderFrame) u64
```

### `DropDownOf`

GTK_DROP_DOWN: the drop down behind a widget handle, when it is one.

```foundation
fn DropDownOf(widget Widget) Option<DropDown>
```

### `DropDownType`

```foundation
fn DropDownType() usize
```

### `EditableInsertText`

gtk_editable_insert_text with the whole text; the position after the inserted text.

```foundation
fn EditableInsertText(editable Editable, value String, position i32) i32
```

### `EditableType`

```foundation
fn EditableType() usize
```

### `EndProcess`

Ends the program as returning from main does in C: what was written is flushed, the status is kept and the
memory is left to the system. A kept call that never returns holds the end for ten seconds at most.

```foundation
fn EndProcess(status i32) void
```

### `EntryType`

```foundation
fn EntryType() usize
```

### `ErrorBell`

gtk_widget_error_bell.

```foundation
fn ErrorBell(widget Widget) void
```

### `EventControllerScrollFlagsBothAxes`

```foundation
fn EventControllerScrollFlagsBothAxes() u32
```

### `EventControllerScrollFlagsDiscrete`

```foundation
fn EventControllerScrollFlagsDiscrete() u32
```

### `EventControllerScrollFlagsHorizontal`

```foundation
fn EventControllerScrollFlagsHorizontal() u32
```

### `EventControllerScrollFlagsVertical`

```foundation
fn EventControllerScrollFlagsVertical() u32
```

### `ExpanderOf`

The expander behind a widget handle, when it is one.

```foundation
fn ExpanderOf(widget Widget) Option<Expander>
```

### `ExpanderType`

```foundation
fn ExpanderType() usize
```

### `FileDialogType`

```foundation
fn FileDialogType() usize
```

### `FileFilterType`

```foundation
fn FileFilterType() usize
```

### `FirstChild`

```foundation
fn FirstChild(widget Widget) Option<WidgetRef>
```

### `FixedType`

```foundation
fn FixedType() usize
```

### `FlowBoxChildOf`

A flow box child handle for widget when it is one.

```foundation
fn FlowBoxChildOf(widget Widget) Option<FlowBoxChild>
```

### `FlowBoxChildType`

```foundation
fn FlowBoxChildType() usize
```

### `FlowBoxOf`

A flow box handle for widget when it is one.

```foundation
fn FlowBoxOf(widget Widget) Option<FlowBox>
```

### `FlowBoxType`

```foundation
fn FlowBoxType() usize
```

### `FontCharacters`

The characters between first and last, both included, that the best matching font of a family can draw; nothing when
no font is installed: pango_context_load_font with pango_font_has_char.

```foundation
fn FontCharacters(family String, first u32, last u32) Option<own collections.List<u32>>
```

### `FontDialogButtonOf`

GTK_FONT_DIALOG_BUTTON: the font dialog button behind a widget handle, when it is one.

```foundation
fn FontDialogButtonOf(widget Widget) Option<FontDialogButton>
```

### `FontDialogButtonType`

```foundation
fn FontDialogButtonType() usize
```

### `FrameType`

```foundation
fn FrameType() usize
```

### `GetApplicationName`

g_get_application_name: the name set, else the program name.

```foundation
fn GetApplicationName() String
```

### `GetProgramName`

g_get_prgname.

```foundation
fn GetProgramName() String
```

### `GetUiDispatcher`

The dispatcher of the calling thread's UI loop, usable from other threads once moved there.

```foundation
fn GetUiDispatcher() UiDispatcher
```

### `GlassAccelerated`

```foundation
fn GlassAccelerated(widget Widget) bool
```

### `GlassSupported`

sit_glass_supported.

```foundation
fn GlassSupported() bool
```

### `GlyphNode`

A glyph coverage mask from the atlas tinted with color.

```foundation
fn GlyphNode(x f32, y f32, width f32, height f32, uv [4]f32, color Rgba, clip NodeClip) GpuNode
```

### `GradientNode`

A gradient image cut to area: geometry is start and end points for linear, center and radii for radial, in image space.

```foundation
fn GradientNode(kind f32, bounds [4]f32, area RoundedBox, place GradientPlacement, geometry [4]f32, repeating bool, aspect f32, first u64, count u64, clip NodeClip) GpuNode
```

### `GridOf`

The grid behind a widget handle, when it is one.

```foundation
fn GridOf(widget Widget) Option<Grid>
```

### `GridViewOf`

A grid view handle for widget when it is one.

```foundation
fn GridViewOf(widget Widget) Option<GridView>
```

### `GridViewType`

```foundation
fn GridViewType() usize
```

### `GroupNode`

An offscreen group drawn at opacity; uv spans its pixels, as the group sampler is unnormalized.

```foundation
fn GroupNode(x f32, y f32, width f32, height f32, pixelWidth f32, pixelHeight f32, opacity f32, group u64, additive bool) GpuNode
```

### `HeaderBarType`

```foundation
fn HeaderBarType() usize
```

### `HoldPaintable`

Keeps a paintable, such as the one of a snapshot, while the application may show it again; ReleasePaintable gives it back.

```foundation
fn HoldPaintable(paintable IsPaintable) void
```

### `IconPaintableOf`

The icon paintable behind a paintable, when it is one.

```foundation
fn IconPaintableOf(paintable IsPaintable) Option<IconPaintable>
```

### `IconPaintableType`

The type id of GtkIconPaintable.

```foundation
fn IconPaintableType() usize
```

### `IconThemeGetForDisplay`

gtk_icon_theme_get_for_display: the theme the display shares, named by its settings.

```foundation
fn IconThemeGetForDisplay(display Display) IconTheme
```

### `IdentityMatrix`

```foundation
fn IdentityMatrix() Matrix
```

### `ImContextSimpleAddComposeFile`

gtk_im_context_simple_add_compose_file.

```foundation
fn ImContextSimpleAddComposeFile(composeFile String) void
```

### `ImContextSimpleAddTable`

gtk_im_context_simple_add_table: rows of maxSeqLen keysyms then the high and low words of the
character.

```foundation
fn ImContextSimpleAddTable(&rows arena<u16>, maxSeqLen i32, sequences i32) void
```

### `ImageType`

```foundation
fn ImageType() usize
```

### `InInputDispatch`

True while the display's event source is dispatching: the code running was reached from a compositor event,
such as user input, rather than from a timeout, an idle or a posted callback.

```foundation
fn InInputDispatch() bool
```

### `Init`

gtk_init: opens the display and starts the UI thread's main context without an application, so that
windows can be shown and the loop driven with Iterate; a later Application.Run adopts this display.

```foundation
fn Init() void
```

### `InitCheck`

gtk_init_check reports whether the display could be opened.

```foundation
fn InitCheck() bool
```

### `InputHintsEmoji`

```foundation
fn InputHintsEmoji() u32
```

### `InputHintsInhibitOsk`

```foundation
fn InputHintsInhibitOsk() u32
```

### `InputHintsLowercase`

```foundation
fn InputHintsLowercase() u32
```

### `InputHintsNoEmoji`

```foundation
fn InputHintsNoEmoji() u32
```

### `InputHintsNoSpellcheck`

```foundation
fn InputHintsNoSpellcheck() u32
```

### `InputHintsNone`

```foundation
fn InputHintsNone() u32
```

### `InputHintsPrivate`

```foundation
fn InputHintsPrivate() u32
```

### `InputHintsSpellcheck`

```foundation
fn InputHintsSpellcheck() u32
```

### `InputHintsUppercaseChars`

```foundation
fn InputHintsUppercaseChars() u32
```

### `InputHintsUppercaseSentences`

```foundation
fn InputHintsUppercaseSentences() u32
```

### `InputHintsUppercaseWords`

```foundation
fn InputHintsUppercaseWords() u32
```

### `InputHintsVerticalWriting`

```foundation
fn InputHintsVerticalWriting() u32
```

### `InputHintsWordCompletion`

```foundation
fn InputHintsWordCompletion() u32
```

### `InsertBefore`

```foundation
fn InsertBefore(widget Widget, parent Widget, nextSibling Widget) void
```

### `InsetShadowNode`

An inset box-shadow drawn inside box.

```foundation
fn InsetShadowNode(box RoundedBox, offsetX f32, offsetY f32, spread f32, blur f32, color Rgba, clip NodeClip) GpuNode
```

### `InvalidListPosition`

GTK_INVALID_LIST_POSITION.

```foundation
fn InvalidListPosition() u32
```

### `Iterate`

g_main_context_iteration on the UI thread's context: dispatches what is ready (input, the frame, the
bus, timeouts and idles by priority), waiting for something when block is set. Called from a handler
that the loop is dispatching, it runs the timeouts and idles only, since the display is in use.
Without Init or an application it needs no display: bus messages, descriptors, signals, timeouts and
idles are served, as a service without windows needs.

```foundation
fn Iterate(block bool) bool
```

### `Key0`

```foundation
fn Key0() u32
```

### `Key1`

```foundation
fn Key1() u32
```

### `Key10ChannelsDown`

```foundation
fn Key10ChannelsDown() u32
```

### `Key10ChannelsUp`

```foundation
fn Key10ChannelsUp() u32
```

### `Key2`

```foundation
fn Key2() u32
```

### `Key3`

```foundation
fn Key3() u32
```

### `Key3270_AltCursor`

```foundation
fn Key3270_AltCursor() u32
```

### `Key3270_Attn`

```foundation
fn Key3270_Attn() u32
```

### `Key3270_BackTab`

```foundation
fn Key3270_BackTab() u32
```

### `Key3270_ChangeScreen`

```foundation
fn Key3270_ChangeScreen() u32
```

### `Key3270_Copy`

```foundation
fn Key3270_Copy() u32
```

### `Key3270_CursorBlink`

```foundation
fn Key3270_CursorBlink() u32
```

### `Key3270_CursorSelect`

```foundation
fn Key3270_CursorSelect() u32
```

### `Key3270_DeleteWord`

```foundation
fn Key3270_DeleteWord() u32
```

### `Key3270_Duplicate`

```foundation
fn Key3270_Duplicate() u32
```

### `Key3270_Enter`

```foundation
fn Key3270_Enter() u32
```

### `Key3270_EraseEOF`

```foundation
fn Key3270_EraseEOF() u32
```

### `Key3270_EraseInput`

```foundation
fn Key3270_EraseInput() u32
```

### `Key3270_ExSelect`

```foundation
fn Key3270_ExSelect() u32
```

### `Key3270_FieldMark`

```foundation
fn Key3270_FieldMark() u32
```

### `Key3270_Ident`

```foundation
fn Key3270_Ident() u32
```

### `Key3270_Jump`

```foundation
fn Key3270_Jump() u32
```

### `Key3270_KeyClick`

```foundation
fn Key3270_KeyClick() u32
```

### `Key3270_Left2`

```foundation
fn Key3270_Left2() u32
```

### `Key3270_PA1`

```foundation
fn Key3270_PA1() u32
```

### `Key3270_PA2`

```foundation
fn Key3270_PA2() u32
```

### `Key3270_PA3`

```foundation
fn Key3270_PA3() u32
```

### `Key3270_Play`

```foundation
fn Key3270_Play() u32
```

### `Key3270_PrintScreen`

```foundation
fn Key3270_PrintScreen() u32
```

### `Key3270_Quit`

```foundation
fn Key3270_Quit() u32
```

### `Key3270_Record`

```foundation
fn Key3270_Record() u32
```

### `Key3270_Reset`

```foundation
fn Key3270_Reset() u32
```

### `Key3270_Right2`

```foundation
fn Key3270_Right2() u32
```

### `Key3270_Rule`

```foundation
fn Key3270_Rule() u32
```

### `Key3270_Setup`

```foundation
fn Key3270_Setup() u32
```

### `Key3270_Test`

```foundation
fn Key3270_Test() u32
```

### `Key3DMode`

```foundation
fn Key3DMode() u32
```

### `Key4`

```foundation
fn Key4() u32
```

### `Key5`

```foundation
fn Key5() u32
```

### `Key6`

```foundation
fn Key6() u32
```

### `Key7`

```foundation
fn Key7() u32
```

### `Key8`

```foundation
fn Key8() u32
```

### `Key9`

```foundation
fn Key9() u32
```

### `KeyA`

```foundation
fn KeyA() u32
```

### `KeyAE`

```foundation
fn KeyAE() u32
```

### `KeyALSToggle`

```foundation
fn KeyALSToggle() u32
```

### `KeyAacute`

```foundation
fn KeyAacute() u32
```

### `KeyAbelowdot`

```foundation
fn KeyAbelowdot() u32
```

### `KeyAbreve`

```foundation
fn KeyAbreve() u32
```

### `KeyAbreveacute`

```foundation
fn KeyAbreveacute() u32
```

### `KeyAbrevebelowdot`

```foundation
fn KeyAbrevebelowdot() u32
```

### `KeyAbrevegrave`

```foundation
fn KeyAbrevegrave() u32
```

### `KeyAbrevehook`

```foundation
fn KeyAbrevehook() u32
```

### `KeyAbrevetilde`

```foundation
fn KeyAbrevetilde() u32
```

### `KeyAccessX_Enable`

```foundation
fn KeyAccessX_Enable() u32
```

### `KeyAccessX_Feedback_Enable`

```foundation
fn KeyAccessX_Feedback_Enable() u32
```

### `KeyAccessibility`

```foundation
fn KeyAccessibility() u32
```

### `KeyAcircumflex`

```foundation
fn KeyAcircumflex() u32
```

### `KeyAcircumflexacute`

```foundation
fn KeyAcircumflexacute() u32
```

### `KeyAcircumflexbelowdot`

```foundation
fn KeyAcircumflexbelowdot() u32
```

### `KeyAcircumflexgrave`

```foundation
fn KeyAcircumflexgrave() u32
```

### `KeyAcircumflexhook`

```foundation
fn KeyAcircumflexhook() u32
```

### `KeyAcircumflextilde`

```foundation
fn KeyAcircumflextilde() u32
```

### `KeyAddFavorite`

```foundation
fn KeyAddFavorite() u32
```

### `KeyAddressbook`

```foundation
fn KeyAddressbook() u32
```

### `KeyAdiaeresis`

```foundation
fn KeyAdiaeresis() u32
```

### `KeyAgrave`

```foundation
fn KeyAgrave() u32
```

### `KeyAhook`

```foundation
fn KeyAhook() u32
```

### `KeyAlt_L`

```foundation
fn KeyAlt_L() u32
```

### `KeyAlt_R`

```foundation
fn KeyAlt_R() u32
```

### `KeyAmacron`

```foundation
fn KeyAmacron() u32
```

### `KeyAogonek`

```foundation
fn KeyAogonek() u32
```

### `KeyAppSelect`

```foundation
fn KeyAppSelect() u32
```

### `KeyApplicationLeft`

```foundation
fn KeyApplicationLeft() u32
```

### `KeyApplicationRight`

```foundation
fn KeyApplicationRight() u32
```

### `KeyArabic_0`

```foundation
fn KeyArabic_0() u32
```

### `KeyArabic_1`

```foundation
fn KeyArabic_1() u32
```

### `KeyArabic_2`

```foundation
fn KeyArabic_2() u32
```

### `KeyArabic_3`

```foundation
fn KeyArabic_3() u32
```

### `KeyArabic_4`

```foundation
fn KeyArabic_4() u32
```

### `KeyArabic_5`

```foundation
fn KeyArabic_5() u32
```

### `KeyArabic_6`

```foundation
fn KeyArabic_6() u32
```

### `KeyArabic_7`

```foundation
fn KeyArabic_7() u32
```

### `KeyArabic_8`

```foundation
fn KeyArabic_8() u32
```

### `KeyArabic_9`

```foundation
fn KeyArabic_9() u32
```

### `KeyArabic_ain`

```foundation
fn KeyArabic_ain() u32
```

### `KeyArabic_alef`

```foundation
fn KeyArabic_alef() u32
```

### `KeyArabic_alefmaksura`

```foundation
fn KeyArabic_alefmaksura() u32
```

### `KeyArabic_beh`

```foundation
fn KeyArabic_beh() u32
```

### `KeyArabic_comma`

```foundation
fn KeyArabic_comma() u32
```

### `KeyArabic_dad`

```foundation
fn KeyArabic_dad() u32
```

### `KeyArabic_dal`

```foundation
fn KeyArabic_dal() u32
```

### `KeyArabic_damma`

```foundation
fn KeyArabic_damma() u32
```

### `KeyArabic_dammatan`

```foundation
fn KeyArabic_dammatan() u32
```

### `KeyArabic_ddal`

```foundation
fn KeyArabic_ddal() u32
```

### `KeyArabic_farsi_yeh`

```foundation
fn KeyArabic_farsi_yeh() u32
```

### `KeyArabic_fatha`

```foundation
fn KeyArabic_fatha() u32
```

### `KeyArabic_fathatan`

```foundation
fn KeyArabic_fathatan() u32
```

### `KeyArabic_feh`

```foundation
fn KeyArabic_feh() u32
```

### `KeyArabic_fullstop`

```foundation
fn KeyArabic_fullstop() u32
```

### `KeyArabic_gaf`

```foundation
fn KeyArabic_gaf() u32
```

### `KeyArabic_ghain`

```foundation
fn KeyArabic_ghain() u32
```

### `KeyArabic_ha`

```foundation
fn KeyArabic_ha() u32
```

### `KeyArabic_hah`

```foundation
fn KeyArabic_hah() u32
```

### `KeyArabic_hamza`

```foundation
fn KeyArabic_hamza() u32
```

### `KeyArabic_hamza_above`

```foundation
fn KeyArabic_hamza_above() u32
```

### `KeyArabic_hamza_below`

```foundation
fn KeyArabic_hamza_below() u32
```

### `KeyArabic_hamzaonalef`

```foundation
fn KeyArabic_hamzaonalef() u32
```

### `KeyArabic_hamzaonwaw`

```foundation
fn KeyArabic_hamzaonwaw() u32
```

### `KeyArabic_hamzaonyeh`

```foundation
fn KeyArabic_hamzaonyeh() u32
```

### `KeyArabic_hamzaunderalef`

```foundation
fn KeyArabic_hamzaunderalef() u32
```

### `KeyArabic_heh`

```foundation
fn KeyArabic_heh() u32
```

### `KeyArabic_heh_doachashmee`

```foundation
fn KeyArabic_heh_doachashmee() u32
```

### `KeyArabic_heh_goal`

```foundation
fn KeyArabic_heh_goal() u32
```

### `KeyArabic_jeem`

```foundation
fn KeyArabic_jeem() u32
```

### `KeyArabic_jeh`

```foundation
fn KeyArabic_jeh() u32
```

### `KeyArabic_kaf`

```foundation
fn KeyArabic_kaf() u32
```

### `KeyArabic_kasra`

```foundation
fn KeyArabic_kasra() u32
```

### `KeyArabic_kasratan`

```foundation
fn KeyArabic_kasratan() u32
```

### `KeyArabic_keheh`

```foundation
fn KeyArabic_keheh() u32
```

### `KeyArabic_khah`

```foundation
fn KeyArabic_khah() u32
```

### `KeyArabic_lam`

```foundation
fn KeyArabic_lam() u32
```

### `KeyArabic_madda_above`

```foundation
fn KeyArabic_madda_above() u32
```

### `KeyArabic_maddaonalef`

```foundation
fn KeyArabic_maddaonalef() u32
```

### `KeyArabic_meem`

```foundation
fn KeyArabic_meem() u32
```

### `KeyArabic_noon`

```foundation
fn KeyArabic_noon() u32
```

### `KeyArabic_noon_ghunna`

```foundation
fn KeyArabic_noon_ghunna() u32
```

### `KeyArabic_peh`

```foundation
fn KeyArabic_peh() u32
```

### `KeyArabic_percent`

```foundation
fn KeyArabic_percent() u32
```

### `KeyArabic_qaf`

```foundation
fn KeyArabic_qaf() u32
```

### `KeyArabic_question_mark`

```foundation
fn KeyArabic_question_mark() u32
```

### `KeyArabic_ra`

```foundation
fn KeyArabic_ra() u32
```

### `KeyArabic_rreh`

```foundation
fn KeyArabic_rreh() u32
```

### `KeyArabic_sad`

```foundation
fn KeyArabic_sad() u32
```

### `KeyArabic_seen`

```foundation
fn KeyArabic_seen() u32
```

### `KeyArabic_semicolon`

```foundation
fn KeyArabic_semicolon() u32
```

### `KeyArabic_shadda`

```foundation
fn KeyArabic_shadda() u32
```

### `KeyArabic_sheen`

```foundation
fn KeyArabic_sheen() u32
```

### `KeyArabic_sukun`

```foundation
fn KeyArabic_sukun() u32
```

### `KeyArabic_superscript_alef`

```foundation
fn KeyArabic_superscript_alef() u32
```

### `KeyArabic_switch`

```foundation
fn KeyArabic_switch() u32
```

### `KeyArabic_tah`

```foundation
fn KeyArabic_tah() u32
```

### `KeyArabic_tatweel`

```foundation
fn KeyArabic_tatweel() u32
```

### `KeyArabic_tcheh`

```foundation
fn KeyArabic_tcheh() u32
```

### `KeyArabic_teh`

```foundation
fn KeyArabic_teh() u32
```

### `KeyArabic_tehmarbuta`

```foundation
fn KeyArabic_tehmarbuta() u32
```

### `KeyArabic_thal`

```foundation
fn KeyArabic_thal() u32
```

### `KeyArabic_theh`

```foundation
fn KeyArabic_theh() u32
```

### `KeyArabic_tteh`

```foundation
fn KeyArabic_tteh() u32
```

### `KeyArabic_veh`

```foundation
fn KeyArabic_veh() u32
```

### `KeyArabic_waw`

```foundation
fn KeyArabic_waw() u32
```

### `KeyArabic_yeh`

```foundation
fn KeyArabic_yeh() u32
```

### `KeyArabic_yeh_baree`

```foundation
fn KeyArabic_yeh_baree() u32
```

### `KeyArabic_zah`

```foundation
fn KeyArabic_zah() u32
```

### `KeyArabic_zain`

```foundation
fn KeyArabic_zain() u32
```

### `KeyAring`

```foundation
fn KeyAring() u32
```

### `KeyArmenian_AT`

```foundation
fn KeyArmenian_AT() u32
```

### `KeyArmenian_AYB`

```foundation
fn KeyArmenian_AYB() u32
```

### `KeyArmenian_BEN`

```foundation
fn KeyArmenian_BEN() u32
```

### `KeyArmenian_CHA`

```foundation
fn KeyArmenian_CHA() u32
```

### `KeyArmenian_DA`

```foundation
fn KeyArmenian_DA() u32
```

### `KeyArmenian_DZA`

```foundation
fn KeyArmenian_DZA() u32
```

### `KeyArmenian_E`

```foundation
fn KeyArmenian_E() u32
```

### `KeyArmenian_FE`

```foundation
fn KeyArmenian_FE() u32
```

### `KeyArmenian_GHAT`

```foundation
fn KeyArmenian_GHAT() u32
```

### `KeyArmenian_GIM`

```foundation
fn KeyArmenian_GIM() u32
```

### `KeyArmenian_HI`

```foundation
fn KeyArmenian_HI() u32
```

### `KeyArmenian_HO`

```foundation
fn KeyArmenian_HO() u32
```

### `KeyArmenian_INI`

```foundation
fn KeyArmenian_INI() u32
```

### `KeyArmenian_JE`

```foundation
fn KeyArmenian_JE() u32
```

### `KeyArmenian_KE`

```foundation
fn KeyArmenian_KE() u32
```

### `KeyArmenian_KEN`

```foundation
fn KeyArmenian_KEN() u32
```

### `KeyArmenian_KHE`

```foundation
fn KeyArmenian_KHE() u32
```

