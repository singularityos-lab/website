---
title: sinty.wayland
description: Public Foundation API of sinty.wayland, generated from the .fn sources.
sidebar:
  order: 60
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/wayland).

## Types

### `CardRect`

Card geometry in logical pixels.

```foundation
struct CardRect
```

#### Fields

##### `X`

Left edge.

```foundation
X f64
```

##### `Y`

Top edge.

```foundation
Y f64
```

##### `Width`

Horizontal extent.

```foundation
Width f64
```

##### `Height`

Vertical extent.

```foundation
Height f64
```

##### `Radius`

Corner radius.

```foundation
Radius f64
```

### `DesktopGesture`

One step of a desktop swipe gesture reported by the compositor.

```foundation
struct DesktopGesture
```

#### Fields

##### `Phase`

```foundation
Phase u32
```

##### `Fingers`

```foundation
Fingers u32
```

##### `Direction`

```foundation
Direction u32
```

##### `Dx`

```foundation
Dx f64
```

##### `Dy`

```foundation
Dy f64
```

##### `Cancelled`

```foundation
Cancelled bool
```

##### `Committed`

```foundation
Committed bool
```

### `IdleHandler`

Receives idle and resume notifications for a group of watches.

```foundation
struct IdleHandler
```

### `InputContext`

The state committed by a text input client.

```foundation
struct InputContext
```

#### Fields

##### `Active`

Whether a text input is focused.

```foundation
Active bool
```

##### `Surrounding`

Text around the insertion point.

```foundation
Surrounding String
```

##### `Cursor`

Byte offset in Surrounding.

```foundation
Cursor u32
```

##### `Purpose`

Content purpose requested by the client.

```foundation
Purpose u32
```

##### `Hints`

Content hint flags requested by the client.

```foundation
Hints u32
```

### `InputKey`

A physical key resolved against the compositor's current XKB state.

```foundation
struct InputKey
```

#### Fields

##### `Code`

Evdev key code.

```foundation
Code u32
```

##### `Symbol`

XKB keysym for the current layout.

```foundation
Symbol u32
```

##### `Text`

Text produced by the key, if any.

```foundation
Text String
```

##### `Pressed`

True on press and false on release.

```foundation
Pressed bool
```

##### `Modifiers`

Active Shift, Control, Alt and Super bits.

```foundation
Modifiers u32
```

### `MotionCard`

A compositor card retained by the gesture until its animation finishes.

```foundation
struct MotionCard
```

#### Methods

##### `Active`

Reports whether the compositor still owns the animation.

```foundation
fn Active(self) bool
```

##### `Close`

Frees the card at once, landed or not; it never reports landing.

```foundation
fn Close(self) void
```

##### `Land`

Finishes the gesture at the supplied position and velocity.

```foundation
fn Land(self, hide bool, rect CardRect, vx f64, vy f64) void
```

##### `OnLanded`

Runs when the compositor finishes placing the card.

```foundation
fn OnLanded(self, $done fn() void) void
```

##### `Place`

Updates the drag rectangle without releasing the card.

```foundation
fn Place(self, rect CardRect) void
```

### `OutputHead`

An output head announced by the compositor's output manager.

```foundation
struct OutputHead
```

#### Fields

##### `Key`

```foundation
Key String
```

##### `Name`

```foundation
Name String
```

##### `Description`

```foundation
Description String
```

##### `Make`

```foundation
Make String
```

##### `Model`

```foundation
Model String
```

##### `SerialNumber`

```foundation
SerialNumber String
```

##### `PhysicalWidth`

```foundation
PhysicalWidth i32
```

##### `PhysicalHeight`

```foundation
PhysicalHeight i32
```

##### `X`

```foundation
X i32
```

##### `Y`

```foundation
Y i32
```

##### `Transform`

```foundation
Transform i32
```

##### `Scale`

```foundation
Scale f64
```

##### `Enabled`

```foundation
Enabled bool
```

##### `Modes`

```foundation
Modes col.Vec<OutputMode>
```

##### `CurrentMode`

```foundation
CurrentMode Option<OutputMode>
```

##### `PreferredMode`

```foundation
PreferredMode Option<OutputMode>
```

##### `AdaptiveSync`

```foundation
AdaptiveSync u32
```

### `OutputMode`

One mode an output can show.

```foundation
struct OutputMode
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

##### `Refresh`

```foundation
Refresh i32
```

### `OutputModeEvent`

A mode the output manager reported for a head, and whether it is the preferred one.

```foundation
struct OutputModeEvent
```

#### Fields

##### `Key`

```foundation
Key String
```

##### `Mode`

```foundation
Mode OutputMode
```

##### `Preferred`

```foundation
Preferred bool
```

### `PreviewRequest`

A switcher frame request; dropping it cancels a pending capture or releases a finished one.

```foundation
struct PreviewRequest
```

### `Projection`

A named output on a projection session.

```foundation
struct Projection
```

#### Methods

##### `Frame`

Commits the current touch frame.

```foundation
fn Frame(self) void
```

##### `Key`

Delivers one key transition.

```foundation
fn Key(self, code u32, pressed bool) void
```

##### `MapTouch`

Maps the touch device to this projection.

```foundation
fn MapTouch(self, device String) void
```

##### `Release`

Removes this output and releases the native proxy.

```foundation
fn Release(self) void
```

##### `SetMode`

Applies a new size and refresh rate.

```foundation
fn SetMode(self, width i32, height i32, refresh i32) bool
```

##### `Touch`

Appends one contact to the current frame.

```foundation
fn Touch(self, actionName u32, id i32, x i32, y i32) void
```

### `ProjectionOutput`

The output name and size accepted by the compositor.

```foundation
struct ProjectionOutput
```

#### Fields

##### `Name`

Connector assigned by the compositor.

```foundation
Name String
```

##### `Width`

Output width in pixels.

```foundation
Width i32
```

##### `Height`

Output height in pixels.

```foundation
Height i32
```

### `Session`

Identifies a caller that owns listeners on the compositor connection; Stop calls release only the
listeners the same session installed.

```foundation
struct Session
```

### `SnapEvent`

One step of a compositor window drag over the snap layouts: Kind is 0 show, 1 motion, 2 hide,
3 drop; X and Y are the pointer, Area the output the drag is on.

```foundation
struct SnapEvent
```

#### Fields

##### `Kind`

```foundation
Kind i32
```

##### `Window`

```foundation
Window String
```

##### `Source`

```foundation
Source u32
```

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

##### `AreaX`

```foundation
AreaX i32
```

##### `AreaY`

```foundation
AreaY i32
```

##### `AreaWidth`

```foundation
AreaWidth i32
```

##### `AreaHeight`

```foundation
AreaHeight i32
```

### `StageState`

Persistent stage membership reported by the compositor.

```foundation
struct StageState
```

#### Fields

##### `Group`

Zero for an ungrouped window.

```foundation
Group u32
```

##### `Hidden`

Whether the stage has hidden this window.

```foundation
Hidden bool
```

### `TilingInteraction`

One step of a compositor tiling interaction on a window.

```foundation
struct TilingInteraction
```

#### Fields

##### `Window`

```foundation
Window String
```

##### `Phase`

```foundation
Phase u32
```

##### `Kind`

```foundation
Kind u32
```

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

##### `CursorX`

```foundation
CursorX i32
```

##### `CursorY`

```foundation
CursorY i32
```

##### `Edges`

```foundation
Edges u32
```

##### `Floats`

```foundation
Floats bool
```

### `WindowEvents`

The window and workspace events of the compositor, each keyed by the window or workspace key.

```foundation
struct WindowEvents
```

#### Fields

##### `Opened`

```foundation
Opened fn(String, String) void
```

##### `Closed`

```foundation
Closed fn(String) void
```

##### `Focused`

```foundation
Focused fn(String) void
```

##### `Titled`

```foundation
Titled fn(String, String) void
```

##### `StateChanged`

```foundation
StateChanged fn(String, bool, bool, bool) void
```

##### `WorkspaceOpened`

```foundation
WorkspaceOpened fn(String, String) void
```

##### `WorkspaceClosed`

```foundation
WorkspaceClosed fn(String) void
```

##### `WorkspaceChanged`

```foundation
WorkspaceChanged fn(String, u32) void
```

##### `OutputChanged`

```foundation
OutputChanged fn(String) void
```

##### `GeometryChanged`

```foundation
GeometryChanged fn(String) void
```

### `WindowProcess`

The process behind a tracked window and the source that reported it, as
zsingularity_process_manager_v1.pid sends them.

```foundation
struct WindowProcess
```

#### Fields

##### `Pid`

```foundation
Pid i32
```

##### `Source`

```foundation
Source u32
```

### `WindowState`

Geometry and presentation state from the same compositor reply.

```foundation
struct WindowState
```

#### Fields

##### `Bounds`

Compositor coordinates.

```foundation
Bounds sit.Rectangle
```

##### `Connector`

Output connector, if known.

```foundation
Connector String
```

##### `Maximized`

Whether the window occupies its work area.

```foundation
Maximized bool
```

##### `Fullscreen`

Whether the window covers the whole output.

```foundation
Fullscreen bool
```

## Enums

### `OutputEvent`

What the compositor's output manager just reported, keyed by the head it concerns.

```foundation
enum OutputEvent
```

#### Variants

##### `HeadAdded`

```foundation
HeadAdded(String)
```

##### `HeadIdentified`

```foundation
HeadIdentified(String)
```

##### `HeadUpdated`

```foundation
HeadUpdated(String)
```

##### `ModeAdded`

```foundation
ModeAdded(OutputModeEvent)
```

##### `CurrentModeChanged`

```foundation
CurrentModeChanged(OutputModeEvent)
```

##### `HeadRemoved`

```foundation
HeadRemoved(String)
```

##### `AdaptiveSyncChanged`

```foundation
AdaptiveSyncChanged(String)
```

##### `Done`

```foundation
Done(u32)
```

## Functions

### `ActivateWindow`

Activates a tracked window.

```foundation
fn ActivateWindow(key String) void
```

### `ActivateWorkspace`

Activates a workspace that is still in the live workspace map.

```foundation
fn ActivateWorkspace(session Session, key String) void
```

### `ActiveXwaylandWindow`

Returns the active XWayland window, or zero when none has focus.

```foundation
fn ActiveXwaylandWindow() u32
```

### `AddOutputHead`

Records a head the output manager announced.

```foundation
fn AddOutputHead(head *void) void
```

### `AddOutputMode`

Records a mode of the head, and whether it is the preferred one.

```foundation
fn AddOutputMode(head *void, mode OutputMode, preferred bool) void
```

### `AnnounceLaunch`

Announces an application launch before the new toplevel is mapped.

```foundation
fn AnnounceLaunch(screen sit.Display, appId String) void
```

### `AttachOutputs`

Receives every output manager event on this session, as it arrives, until DetachOutputs.

```foundation
fn AttachOutputs(session Session, $changed fn($OutputEvent) void) void
```

### `BeginOutputs`

Begins an output transaction for the advertised serial.

```foundation
fn BeginOutputs(serial u32) void
```

### `CanAnimate`

Reports whether the compositor supports animated placement.

```foundation
fn CanAnimate() bool
```

### `CanTile`

Reports whether a live toplevel can participate in tiling.

```foundation
fn CanTile(key String) bool
```

### `CapturePreview`

Requests one frame of a tracked window.

```foundation
fn CapturePreview(key String, $ready fn(Option<sit.Texture>) void) void
```

### `CaptureSwitcherPreview`

Requests one frame for a switcher item; the caller keeps the request while the item shows.

```foundation
fn CaptureSwitcherPreview(key String, $ready fn(Option<sit.Texture>) void) Option<own PreviewRequest>
```

### `CardsAvailable`

Reports whether the display supports interactive window cards.

```foundation
fn CardsAvailable() bool
```

### `ClearDropTarget`

Clears the current drop rectangle.

```foundation
fn ClearDropTarget() void
```

### `ClearIconRects`

Removes all icon destinations for a hidden surface.

```foundation
fn ClearIconRects(surface sit.Surface) void
```

### `ClickPointer`

Sends a press and release for a Linux button code.

```foundation
fn ClickPointer(button u32) void
```

### `CloseProgress`

Sets the compositor close gesture progress of a live window.

```foundation
fn CloseProgress(key String, amount f64) void
```

### `CloseWindow`

Asks a tracked window to close.

```foundation
fn CloseWindow(key String) void
```

### `ConfigureOutput`

Applies a mode only to a currently advertised output.

```foundation
fn ConfigureOutput(key String, enabled i32, x i32, y i32, scale f64, transform i32, width i32, height i32, refresh i32, adaptive i32) void
```

### `ConfigurePulse`

Sets the trigger and the input sources for gesture recognition.

```foundation
fn ConfigurePulse(enabled bool, trigger u32, sources u32) void
```

### `CreateProjection`

Creates a projection owned by the session until released.

```foundation
fn CreateProjection(session Session, name String, width i32, height i32, refresh i32, factor String) Option<ProjectionOutput>
```

### `CreateWorkspace`

Requests a workspace on the active connection.

```foundation
fn CreateWorkspace(session Session, name String) void
```

### `DetachOutputs`

Detaches only the session that is still attached.

```foundation
fn DetachOutputs(session Session) void
```

### `DetachTiled`

Detaches a window when a tiled drag becomes floating.

```foundation
fn DetachTiled(key String) void
```

### `EachOutputHead`

Visits the announced heads in the order the compositor announced them.

```foundation
fn EachOutputHead(visit fn(OutputHead) void) void
```

### `EnableSnapping`

Toggles interactive snapping.

```foundation
fn EnableSnapping(enabled bool) void
```

### `FadeWindows`

Requests the version 3 window fade and returns whether the request was sent.

```foundation
fn FadeWindows(screen sit.Display, faded bool, duration u32) bool
```

### `FindProjection`

Returns a reference to a named output until its lease is released.

```foundation
fn FindProjection(session Session, name String) Option<Projection>
```

### `FinishKeyHold`

Tells the compositor the shell is done with the current hold.

```foundation
fn FinishKeyHold() void
```

### `FinishOutputs`

Submits the pending configuration.

```foundation
fn FinishOutputs() void
```

### `ForwardInputKey`

Forwards unhandled presses and matches releases to forwarded presses.

```foundation
fn ForwardInputKey(code u32, pressed bool, handled bool) void
```

### `GeometryUpdates`

Enables window geometry events when supported.

```foundation
fn GeometryUpdates(enabled bool) bool
```

### `Globals`

Lists the global interfaces advertised on the display.

```foundation
fn Globals() String
```

### `GrabInputMethod`

Requests the keyboard grab while this text input is active.

```foundation
fn GrabInputMethod(want bool) void
```

### `HasProjection`

Reports whether the session holds a named output.

```foundation
fn HasProjection(session Session, name String) bool
```

### `HideInputPopup`

Hides the input method's candidate list.

```foundation
fn HideInputPopup() void
```

### `IdleInputOnlySupported`

Tells whether idle can be measured from input alone, ignoring the
windows that keep the session awake.

```foundation
fn IdleInputOnlySupported() bool
```

### `IdleNotifyInit`

Binds ext-idle-notify-v1 on the shell's display; false when the
compositor does not offer it.

```foundation
fn IdleNotifyInit() bool
```

### `IdleUnwatch`

Removes the watch with an id.

```foundation
fn IdleUnwatch(id i32) void
```

### `IdleWatch`

Reports through the handler when the session has been idle for a
timeout, replacing the watch with the same id.

```foundation
fn IdleWatch(id i32, timeoutMs u32, inputOnly bool, handler IdleHandler) void
```

### `InputSymbolUnicode`

Converts an XKB symbol to a Unicode scalar, or zero when it has none.

```foundation
fn InputSymbolUnicode(symbol u32) u32
```

### `IsWindow`

Reports whether the compositor still tracks the given window.

```foundation
fn IsWindow(key String) bool
```

### `KeyboardLabel`

Returns the printable character at the requested shift level.

```foundation
fn KeyboardLabel(code u32, shifted bool) String
```

### `LayoutArea`

Returns the usable area of the combined desktop.

```foundation
fn LayoutArea() Option<sit.Rectangle>
```

### `ListenSnap`

Reports compositor snap drags to the session until StopSnap; false when the compositor has no
snap layouts.

```foundation
fn ListenSnap(session Session, $handler fn(SnapEvent) void) bool
```

### `Maximize`

Maximizes or restores a tracked window.

```foundation
fn Maximize(key String, value bool) void
```

### `Minimize`

Minimizes or restores a tracked window.

```foundation
fn Minimize(key String, value bool) void
```

### `MovePointer`

Moves the virtual pointer by a relative offset.

```foundation
fn MovePointer(x f64, y f64) void
```

### `MoveWindow`

Moves a tracked window to a workspace by index.

```foundation
fn MoveWindow(key String, index u32) void
```

### `NewIdleHandler`

Makes the handler that idle watches report to.

```foundation
fn NewIdleHandler($handler fn(i32, bool) void) own IdleHandler
```

### `NewSession`

Returns a session distinct from every other session of this thread.

```foundation
fn NewSession() Session
```

### `NightTemperature`

Applies the color temperature, with zero restoring the output defaults.

```foundation
fn NightTemperature(kelvin i32) void
```

### `OutputArea`

Returns the usable area of the indexed output.

```foundation
fn OutputArea(index i32) Option<sit.Rectangle>
```

### `OutputCount`

Counts the work areas announced by the compositor.

```foundation
fn OutputCount() i32
```

### `OutputPowerSetOn`

Powers the outputs on or off.

```foundation
fn OutputPowerSetOn(on bool) void
```

### `OutputPowerSupported`

Tells whether the outputs can be powered off.

```foundation
fn OutputPowerSupported() bool
```

### `OutputSerial`

Returns the serial of the last complete head description.

```foundation
fn OutputSerial() u32
```

### `OwnsInputMethod`

Returns whether this session owns the input method.

```foundation
fn OwnsInputMethod(session Session) bool
```

### `PacingAvailable`

Whether the compositor offers the frame pacing protocol on the UI connection.

```foundation
fn PacingAvailable() bool
```

### `PasteClipboard`

Requests the standard paste shortcut through the virtual keyboard.

```foundation
fn PasteClipboard() bool
```

### `PickerArea`

Sets the picker region in compositor coordinates.

```foundation
fn PickerArea(x i32, y i32, width i32, height i32) void
```

### `PictureInPicture`

Requests picture in picture for a tracked window.

```foundation
fn PictureInPicture(key String) bool
```

### `PlaceWindow`

Changes the bounds of a tracked window.

```foundation
fn PlaceWindow(key String, rect sit.Rectangle, animated bool) void
```

### `PressKeyboardKey`

Presses and releases one key with the selected modifiers.

```foundation
fn PressKeyboardKey(code u32, modifiers u32) void
```

### `PressKeyboardSymbol`

Looks up the unshifted symbol before trying the shifted level.

```foundation
fn PressKeyboardSymbol(symbol u32, modifiers u32) bool
```

### `PreviewZone`

Shows the current zone or clears it when the picker closes.

```foundation
fn PreviewZone(x i32, y i32, width i32, height i32, visible bool) void
```

### `ProcessInfoAvailable`

singularity_process_info_available: whether the compositor offers zsingularity_process_manager_v1.

```foundation
fn ProcessInfoAvailable() bool
```

### `ProjectionAvailable`

Reports whether the compositor exposes the projection manager.

```foundation
fn ProjectionAvailable() bool
```

### `ReadWindow`

Queries a live window and releases the reply's connector string.

```foundation
fn ReadWindow(key String) Option<WindowState>
```

### `ReleaseProjections`

Releases every output the session still holds.

```foundation
fn ReleaseProjections(session Session) void
```

### `RemoveOutputHead`

Forgets a head the output manager withdrew.

```foundation
fn RemoveOutputHead(head *void) void
```

### `ReplaceInputText`

Replaces the given byte range around the caret.

```foundation
fn ReplaceInputText(left u32, right u32, value String) void
```

### `RequestCursorPosition`

Requests the next position from the compositor.

```foundation
fn RequestCursorPosition() bool
```

### `ScrollPointer`

Sends relative scroll distances to the seat.

```foundation
fn ScrollPointer(x f64, y f64) void
```

### `SetBrightness`

Remembers a connector's level across display hotplug.

```foundation
fn SetBrightness(connector String, fraction f64) void
```

### `SetClipboard`

Makes an immutable payload available as the current selection.

```foundation
fn SetClipboard(mime String, value bytes.Bytes) bool
```

### `SetIconRect`

Reports the icon in surface coordinates. Zero size removes a previous target.

```foundation
fn SetIconRect(surface sit.Surface, appId String, rect sit.Rectangle) bool
```

### `SetKeyHoldDelay`

Sets the compositor's hold threshold in milliseconds, or zero to disable.

```foundation
fn SetKeyHoldDelay(delay u32) void
```

### `SetKeyboardLayout`

Selects the keymap for the on-screen keyboard.

```foundation
fn SetKeyboardLayout(layout String, variant String) bool
```

### `SetMaxRate`

Limits the output frame rate until reset to zero or the monitor is removed.

```foundation
fn SetMaxRate(monitor sit.Monitor, rate u32) bool
```

### `SetPreedit`

Updates the composition preview in the focused field.

```foundation
fn SetPreedit(value String, first i32, last i32) void
```

### `SetScrolling`

Switches the compositor's scrolling layout.

```foundation
fn SetScrolling(enabled bool) void
```

### `SetStageGroup`

Changes the group of a tracked window.

```foundation
fn SetStageGroup(key String, group u32) void
```

### `SetStageVisibility`

Animates a window to or from the strip rectangle.

```foundation
fn SetStageVisibility(key String, visible bool, bounds sit.Rectangle) void
```

### `SetTiled`

Marks a tracked toplevel as managed by the tiler.

```foundation
fn SetTiled(key String, tiled bool) void
```

### `SetTypingLayout`

Prefer the user layout for shortcuts and modifiers.

```foundation
fn SetTypingLayout(layout String, variant String) void
```

### `ShowDropTarget`

Shows the current drop rectangle.

```foundation
fn ShowDropTarget(rect sit.Rectangle) void
```

### `ShowInputPopup`

Copies the rendered candidate list into a Wayland popup.

```foundation
fn ShowInputPopup(surface sit.ImageSurface, scale i32) void
```

### `ShowRegionPip`

Requests picture in picture for a region of the screen.

```foundation
fn ShowRegionPip(x i32, y i32, width i32, height i32) bool
```

### `Snap`

Snaps a window to a compositor slot.

```foundation
fn Snap(key String, slot u32) void
```

### `SnapZone`

Places a window in a zone expressed in thousandths of the output area.

```foundation
fn SnapZone(key String, centerX i32, centerY i32, x i32, y i32, width i32, height i32) void
```

### `StageAvailable`

Reports whether the compositor advertises stage management.

```foundation
fn StageAvailable() bool
```

### `StageWindow`

Reads a tracked window's group and visibility in one roundtrip.

```foundation
fn StageWindow(key String) StageState
```

### `StartBrightness`

Binds software dimming on the active Wayland display.

```foundation
fn StartBrightness($reset fn() void) bool
```

### `StartCard`

Starts a card for a tracked window; the caller keeps it until it lands or closes.

```foundation
fn StartCard(key String) MotionCard
```

### `StartInputMethod`

Starts the input method and retains its callbacks until it is stopped.

```foundation
fn StartInputMethod(session Session, $key fn(InputKey) bool, $context fn(InputContext) void, $click fn(f64, f64) void) bool
```

### `StopClipboard`

Discards pending transfers and stops watching the selection.

```foundation
fn StopClipboard(session Session) void
```

### `StopCursorPosition`

Releases this session's cursor listener.

```foundation
fn StopCursorPosition(session Session) void
```

### `StopInputMethod`

Releases the grab, popup, and callbacks for this session.

```foundation
fn StopInputMethod(session Session) void
```

### `StopKeyHold`

Disables hold notifications for this session.

```foundation
fn StopKeyHold(session Session) void
```

### `StopPulse`

Removes this session's callbacks and disables gesture reporting.

```foundation
fn StopPulse(session Session) void
```

### `StopResume`

Detaches the session from resume notifications.

```foundation
fn StopResume(session Session) void
```

### `StopSnap`

Ends snap event delivery to the session.

```foundation
fn StopSnap(session Session) void
```

### `StopTracking`

Ends event dispatch to the session.

```foundation
fn StopTracking(session Session) void
```

### `SurfaceSetInputPassthrough`

Lets pointer and touch input pass through the widget's surface.

```foundation
fn SurfaceSetInputPassthrough(widget sit.Widget) void
```

### `TapInputKey`

Forwards a complete keystroke to the active client.

```foundation
fn TapInputKey(code u32) void
```

### `ToggleDesktopReveal`

Toggles the compositor's desktop view.

```foundation
fn ToggleDesktopReveal() void
```

### `TrackGestures`

Reports desktop gestures to the tracking session.

```foundation
fn TrackGestures(session Session, $handler fn(DesktopGesture) void) void
```

### `TrackTiling`

Reports tiling interactions to the tracking session.

```foundation
fn TrackTiling(session Session, $handler fn(TilingInteraction) void) void
```

### `TrackWindows`

Opens the compositor connection and reports window and workspace events to this session until
StopTracking; the initial windows arrive during the call.

```foundation
fn TrackWindows(session Session, $events WindowEvents) void
```

### `Tracking`

Reports whether this session still owns the window events.

```foundation
fn Tracking(session Session) bool
```

### `TrimPreviews`

Releases idle buffers on the display thread.

```foundation
fn TrimPreviews() void
```

### `TypeText`

Queues Unicode text for the default seat on the display's main loop.

```foundation
fn TypeText(value String) void
```

### `UpdateOutputHead`

Applies the head's description event.

```foundation
fn UpdateOutputHead(head *void, name String, description String, physicalWidth i32, physicalHeight i32, x i32, y i32, transform i32, scale f64, enabled bool) void
```

### `VisitOutputHead`

Visits one announced head; false when the compositor no longer advertises it.

```foundation
fn VisitOutputHead(key String, visit fn(OutputHead) void) bool
```

### `WatchClipboard`

Watches clipboard selections on the default seat; a selection marked as a secret arrives with no data and sensitive set.

```foundation
fn WatchClipboard(session Session, $handler fn(String, bytes.Bytes, bool) void) bool
```

### `WatchCursorPosition`

Replaces the default seat's cursor position listener.

```foundation
fn WatchCursorPosition(session Session, $handler fn(i32, i32) void) void
```

### `WatchKeyHold`

Reports whether a hold started or ended and whether it was cancelled.

```foundation
fn WatchKeyHold(session Session, $handler fn(bool, bool) void) bool
```

### `WatchPulse`

Registers the default seat's gesture callbacks.

```foundation
fn WatchPulse(session Session, $begin fn(u32) void, $motion fn(f64, f64) void, $end fn(u32) void) bool
```

### `WatchResume`

Routes resume requests, keyed by window, to this session; false when the
compositor offers no manager of version 2, which sends them.

```foundation
fn WatchResume(session Session, $handler fn(String) void) bool
```

### `WindowArea`

Returns the usable area of the window output.

```foundation
fn WindowArea(key String) Option<sit.Rectangle>
```

### `WindowMonitor`

Returns the monitor of a tracked window.

```foundation
fn WindowMonitor(key String) Option<sit.Monitor>
```

### `WindowPid`

Returns the process reported for a tracked window, or zero.

```foundation
fn WindowPid(key String) i32
```

### `WindowProcessOf`

singularity_process_info_get_pid: the process of a tracked window, None when the compositor does not report one.

```foundation
fn WindowProcessOf(key String) Option<WindowProcess>
```

### `WorkspaceConnector`

Returns the output associated with the workspace.

```foundation
fn WorkspaceConnector(key String) String
```

### `WorkspaceGroup`

Returns the workspace group identifier for comparison across outputs.

```foundation
fn WorkspaceGroup(key String) String
```

### `XwaylandIcon`

Reads the icon of an Xwayland window by application id and title.

```foundation
fn XwaylandIcon(id String, title String) Option<sit.Texture>
```
