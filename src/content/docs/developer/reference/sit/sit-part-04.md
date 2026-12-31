---
title: sit part 4 of 18
description: Public Foundation API of sit, part 4 of 18, generated from the .fn sources.
sidebar:
  order: 1.2105263157894737
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/sit).

Part 4 of 18 of the sit reference (93 declarations).

- [Package overview](/developer/reference/sit/sit/)
- [Previous part](/developer/reference/sit/sit-part-03/)
- [Next part](/developer/reference/sit/sit-part-05/)

## Types

### `VkRenderingInfo`

```foundation
struct VkRenderingInfo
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

##### `RenderArea`

```foundation
RenderArea VkRect2D
```

##### `LayerCount`

```foundation
LayerCount u32
```

##### `ViewMask`

```foundation
ViewMask u32
```

##### `ColorAttachmentCount`

```foundation
ColorAttachmentCount u32
```

##### `PColorAttachments`

```foundation
PColorAttachments *const VkRenderingAttachmentInfo
```

##### `PDepthAttachment`

```foundation
PDepthAttachment *const VkRenderingAttachmentInfo
```

##### `PStencilAttachment`

```foundation
PStencilAttachment *const VkRenderingAttachmentInfo
```

### `VkSamplerCreateInfo`

```foundation
struct VkSamplerCreateInfo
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

##### `MagFilter`

```foundation
MagFilter u32
```

##### `MinFilter`

```foundation
MinFilter u32
```

##### `MipmapMode`

```foundation
MipmapMode u32
```

##### `AddressModeU`

```foundation
AddressModeU u32
```

##### `AddressModeV`

```foundation
AddressModeV u32
```

##### `AddressModeW`

```foundation
AddressModeW u32
```

##### `MipLodBias`

```foundation
MipLodBias f32
```

##### `AnisotropyEnable`

```foundation
AnisotropyEnable u32
```

##### `MaxAnisotropy`

```foundation
MaxAnisotropy f32
```

##### `CompareEnable`

```foundation
CompareEnable u32
```

##### `CompareOp`

```foundation
CompareOp u32
```

##### `MinLod`

```foundation
MinLod f32
```

##### `MaxLod`

```foundation
MaxLod f32
```

##### `BorderColor`

```foundation
BorderColor u32
```

##### `UnnormalizedCoordinates`

```foundation
UnnormalizedCoordinates u32
```

### `VkSemaphoreCreateInfo`

```foundation
struct VkSemaphoreCreateInfo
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

### `VkShaderModuleCreateInfo`

```foundation
struct VkShaderModuleCreateInfo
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

##### `CodeSize`

```foundation
CodeSize usize
```

##### `PCode`

```foundation
PCode *const u32
```

### `VkSpecializationInfo`

```foundation
struct VkSpecializationInfo
```

#### Fields

##### `MapEntryCount`

```foundation
MapEntryCount u32
```

##### `PMapEntries`

```foundation
PMapEntries *const VkSpecializationMapEntry
```

##### `DataSize`

```foundation
DataSize usize
```

##### `PData`

```foundation
PData *const void
```

### `VkSpecializationMapEntry`

```foundation
struct VkSpecializationMapEntry
```

#### Fields

##### `ConstantID`

```foundation
ConstantID u32
```

##### `Offset`

```foundation
Offset u32
```

##### `Size`

```foundation
Size usize
```

### `VkStencilOpState`

```foundation
struct VkStencilOpState
```

#### Fields

##### `FailOp`

```foundation
FailOp u32
```

##### `PassOp`

```foundation
PassOp u32
```

##### `DepthFailOp`

```foundation
DepthFailOp u32
```

##### `CompareOp`

```foundation
CompareOp u32
```

##### `CompareMask`

```foundation
CompareMask u32
```

##### `WriteMask`

```foundation
WriteMask u32
```

##### `Reference`

```foundation
Reference u32
```

### `VkSubmitInfo`

```foundation
struct VkSubmitInfo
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

##### `PWaitDstStageMask`

```foundation
PWaitDstStageMask *const u32
```

##### `CommandBufferCount`

```foundation
CommandBufferCount u32
```

##### `PCommandBuffers`

```foundation
PCommandBuffers *const *void
```

##### `SignalSemaphoreCount`

```foundation
SignalSemaphoreCount u32
```

##### `PSignalSemaphores`

```foundation
PSignalSemaphores *const u64
```

### `VkSurfaceCapabilitiesKHR`

```foundation
struct VkSurfaceCapabilitiesKHR
```

#### Fields

##### `MinImageCount`

```foundation
MinImageCount u32
```

##### `MaxImageCount`

```foundation
MaxImageCount u32
```

##### `CurrentExtent`

```foundation
CurrentExtent VkExtent2D
```

##### `MinImageExtent`

```foundation
MinImageExtent VkExtent2D
```

##### `MaxImageExtent`

```foundation
MaxImageExtent VkExtent2D
```

##### `MaxImageArrayLayers`

```foundation
MaxImageArrayLayers u32
```

##### `SupportedTransforms`

```foundation
SupportedTransforms u32
```

##### `CurrentTransform`

```foundation
CurrentTransform u32
```

##### `SupportedCompositeAlpha`

```foundation
SupportedCompositeAlpha u32
```

##### `SupportedUsageFlags`

```foundation
SupportedUsageFlags u32
```

### `VkSurfaceFormatKHR`

```foundation
struct VkSurfaceFormatKHR
```

#### Fields

##### `Format`

```foundation
Format u32
```

##### `ColorSpace`

```foundation
ColorSpace u32
```

### `VkSwapchainCreateInfoKHR`

```foundation
struct VkSwapchainCreateInfoKHR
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

##### `Surface`

```foundation
Surface u64
```

##### `MinImageCount`

```foundation
MinImageCount u32
```

##### `ImageFormat`

```foundation
ImageFormat u32
```

##### `ImageColorSpace`

```foundation
ImageColorSpace u32
```

##### `ImageExtent`

```foundation
ImageExtent VkExtent2D
```

##### `ImageArrayLayers`

```foundation
ImageArrayLayers u32
```

##### `ImageUsage`

```foundation
ImageUsage u32
```

##### `ImageSharingMode`

```foundation
ImageSharingMode u32
```

##### `QueueFamilyIndexCount`

```foundation
QueueFamilyIndexCount u32
```

##### `PQueueFamilyIndices`

```foundation
PQueueFamilyIndices *const u32
```

##### `PreTransform`

```foundation
PreTransform u32
```

##### `CompositeAlpha`

```foundation
CompositeAlpha u32
```

##### `PresentMode`

```foundation
PresentMode u32
```

##### `Clipped`

```foundation
Clipped u32
```

##### `OldSwapchain`

```foundation
OldSwapchain u64
```

### `VkVertexInputAttributeDescription`

```foundation
struct VkVertexInputAttributeDescription
```

#### Fields

##### `Location`

```foundation
Location u32
```

##### `Binding`

```foundation
Binding u32
```

##### `Format`

```foundation
Format u32
```

##### `Offset`

```foundation
Offset u32
```

### `VkVertexInputBindingDescription`

```foundation
struct VkVertexInputBindingDescription
```

#### Fields

##### `Binding`

```foundation
Binding u32
```

##### `Stride`

```foundation
Stride u32
```

##### `InputRate`

```foundation
InputRate u32
```

### `VkViewport`

```foundation
struct VkViewport
```

#### Fields

##### `X`

```foundation
X f32
```

##### `Y`

```foundation
Y f32
```

##### `Width`

```foundation
Width f32
```

##### `Height`

```foundation
Height f32
```

##### `MinDepth`

```foundation
MinDepth f32
```

##### `MaxDepth`

```foundation
MaxDepth f32
```

### `VkWaylandSurfaceCreateInfoKHR`

```foundation
struct VkWaylandSurfaceCreateInfoKHR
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

##### `Display`

```foundation
Display *void
```

##### `Surface`

```foundation
Surface *void
```

### `VkWriteDescriptorSet`

```foundation
struct VkWriteDescriptorSet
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

##### `DescriptorType`

```foundation
DescriptorType u32
```

##### `PImageInfo`

```foundation
PImageInfo *const VkDescriptorImageInfo
```

##### `PBufferInfo`

```foundation
PBufferInfo *const VkDescriptorBufferInfo
```

##### `PTexelBufferView`

```foundation
PTexelBufferView *const u64
```

### `VulkanRenderer`

Every Vulkan object one panel window needs; it lives on the render thread only.

```foundation
struct VulkanRenderer
```

### `VulkanShared`

The Vulkan device of the process with the pipelines every surface draws with, as GDK keeps one
device for a display. Render threads reach it through its lock.

```foundation
struct VulkanShared
```

#### Fields

##### `Lock`

```foundation
Lock [8]u64
```

##### `Instance`

```foundation
Instance *void
```

##### `Physical`

```foundation
Physical *void
```

##### `Device`

```foundation
Device *void
```

##### `Queue`

```foundation
Queue *void
```

##### `Family`

```foundation
Family u32
```

##### `Accelerated`

```foundation
Accelerated u32
```

##### `Lost`

```foundation
Lost u32
```

##### `Format`

```foundation
Format u32
```

##### `SetLayout`

```foundation
SetLayout u64
```

##### `PipelineLayout`

```foundation
PipelineLayout u64
```

##### `Graphics`

```foundation
Graphics u64
```

##### `Additive`

```foundation
Additive u64
```

##### `PostLayout`

```foundation
PostLayout u64
```

##### `Post`

```foundation
Post u64
```

### `WaylandArray`

```foundation
struct WaylandArray
```

#### Fields

##### `Size`

```foundation
Size usize
```

##### `Alloc`

```foundation
Alloc usize
```

##### `Data`

```foundation
Data *void
```

### `WaylandInterface`

```foundation
struct WaylandInterface
```

#### Fields

##### `Name`

```foundation
Name *const u8
```

##### `Version`

```foundation
Version i32
```

##### `MethodCount`

```foundation
MethodCount i32
```

##### `Methods`

```foundation
Methods *const WaylandMessage
```

##### `EventCount`

```foundation
EventCount i32
```

##### `Events`

```foundation
Events *const WaylandMessage
```

### `WaylandMessage`

```foundation
struct WaylandMessage
```

#### Fields

##### `Name`

```foundation
Name *const u8
```

##### `Signature`

```foundation
Signature *const u8
```

##### `Types`

```foundation
Types *const *const WaylandInterface
```

### `WaylandPollFd`

```foundation
struct WaylandPollFd
```

#### Fields

##### `Fd`

```foundation
Fd i32
```

##### `Events`

```foundation
Events i16
```

##### `Revents`

```foundation
Revents i16
```

### `WebpAnimDecoderOptions`

```foundation
struct WebpAnimDecoderOptions
```

#### Fields

##### `ColorMode`

```foundation
ColorMode i32
```

##### `UseThreads`

```foundation
UseThreads i32
```

##### `Padding`

```foundation
Padding [7]u32
```

### `WebpAnimInfo`

```foundation
struct WebpAnimInfo
```

#### Fields

##### `CanvasWidth`

```foundation
CanvasWidth u32
```

##### `CanvasHeight`

```foundation
CanvasHeight u32
```

##### `LoopCount`

```foundation
LoopCount u32
```

##### `BackgroundColor`

```foundation
BackgroundColor u32
```

##### `FrameCount`

```foundation
FrameCount u32
```

##### `Padding`

```foundation
Padding [4]u32
```

### `WebpData`

```foundation
struct WebpData
```

#### Fields

##### `Bytes`

```foundation
Bytes *const u8
```

##### `Size`

```foundation
Size usize
```

### `WidgetBorderBox`

The CSS border box of a widget in its own coordinates, with normalized corner radii.

```foundation
struct WidgetBorderBox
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

##### `Width`

```foundation
Width f64
```

##### `Height`

```foundation
Height f64
```

##### `CornerWidths`

```foundation
CornerWidths [4]f64
```

##### `CornerHeights`

```foundation
CornerHeights [4]f64
```

### `WidgetBounds`

The border box of a widget in another widget's coordinate space.

```foundation
struct WidgetBounds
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

##### `Width`

```foundation
Width f64
```

##### `Height`

```foundation
Height f64
```

### `WidgetGetPreferredSizeResult`

gtk_widget_get_preferred_size results.

```foundation
struct WidgetGetPreferredSizeResult
```

#### Fields

##### `MinimumSize`

```foundation
MinimumSize Requisition
```

##### `NaturalSize`

```foundation
NaturalSize Requisition
```

### `WidgetId`

Identifies one widget slot in the UI thread's tree; a stale generation names a destroyed widget.

```foundation
struct WidgetId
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

### `WidgetPaintable`

GtkWidgetPaintable.

```foundation
struct WidgetPaintable
```

Implements: `IsPaintable`, `IsWidgetPaintable`.

#### Methods

##### `PaintableId`

```foundation
fn PaintableId(self) PaintableId
```

### `WidgetPoint`

```foundation
struct WidgetPoint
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

### `WidgetRef`

A handle to any widget, as returned by GetParent and the sibling accessors.

```foundation
struct WidgetRef
```

Implements: `Widget`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `Window`

```foundation
struct Window
```

Implements: `Widget`, `IsWindow`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `WindowControls`

GtkWindowControls: the minimize, maximize, close buttons and window icon of one side of a
titlebar, following the decoration layout.

```foundation
struct WindowControls
```

Implements: `Widget`, `IsWindowControls`.

#### Methods

##### `Id`

```foundation
fn Id(self) WidgetId
```

### `WindowGetDefaultSizeResult`

```foundation
struct WindowGetDefaultSizeResult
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

### `WindowGroup`

GtkWindowGroup: windows share a modal grab domain.

```foundation
struct WindowGroup
```

#### Methods

##### `AddWindow`

```foundation
fn AddWindow(self, window IsWindow) void
```

##### `ListWindows`

```foundation
fn ListWindows(self) own collections.List<Window>
```

##### `RemoveWindow`

```foundation
fn RemoveWindow(self, window IsWindow) void
```

### `WindowHandle`

SitWindowHandle: dragging it moves the window, and the titlebar gestures act on the window.

```foundation
struct WindowHandle
```

Implements: `Widget`.

#### Methods

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

## Unions

### `VkClearColorValue`

```foundation
union VkClearColorValue
```

#### Variants

##### `Float32`

```foundation
Float32 [4]f32
```

##### `Int32`

```foundation
Int32 [4]i32
```

##### `Uint32`

```foundation
Uint32 [4]u32
```

### `VkClearValue`

```foundation
union VkClearValue
```

#### Variants

##### `Color`

```foundation
Color VkClearColorValue
```

##### `DepthStencil`

```foundation
DepthStencil VkClearDepthStencilValue
```

### `WaylandArgument`

```foundation
union WaylandArgument
```

#### Variants

##### `I`

```foundation
I i32
```

##### `U`

```foundation
U u32
```

##### `S`

```foundation
S *const u8
```

##### `O`

```foundation
O *void
```

##### `A`

```foundation
A *WaylandArray
```

## Contracts

### `Editable`

GtkEditable: the interface of the widgets that edit one line of text; the wrappers delegate to their GtkText.

```foundation
contract Editable
```

#### Methods

##### `DelegateGetAccessiblePlatformState`

gtk_editable_delegate_get_accessible_platform_state.

```foundation
fn DelegateGetAccessiblePlatformState(self, platformState AccessiblePlatformState) bool
```

##### `DeleteSelection`

gtk_editable_delete_selection.

```foundation
fn DeleteSelection(self) void
```

##### `DeleteText`

gtk_editable_delete_text.

```foundation
fn DeleteText(self, startPos i32, endPos i32) void
```

##### `EditableGetAlignment`

```foundation
fn EditableGetAlignment(self) f32
```

##### `EditableSetAlignment`

```foundation
fn EditableSetAlignment(self, xalign f32) void
```

##### `FinishDelegate`

gtk_editable_finish_delegate: the text stops forwarding its changes to this editable.

```foundation
fn FinishDelegate(self) void
```

##### `GetChars`

gtk_editable_get_chars.

```foundation
fn GetChars(self, startPos i32, endPos i32) String
```

##### `GetDelegate`

gtk_editable_get_delegate: the GtkText of a wrapper; a GtkText has none.

```foundation
fn GetDelegate(self) Option<EditableRef>
```

##### `GetEditable`

```foundation
fn GetEditable(self) bool
```

##### `GetEnableUndo`

```foundation
fn GetEnableUndo(self) bool
```

##### `GetMaxWidthChars`

```foundation
fn GetMaxWidthChars(self) i32
```

##### `GetPosition`

gtk_editable_get_position: the cursor end of the selection bounds.

```foundation
fn GetPosition(self) i32
```

##### `GetSelectionBounds`

gtk_editable_get_selection_bounds: none when nothing is selected.

```foundation
fn GetSelectionBounds(self) Option<EditableGetSelectionBoundsResult>
```

##### `GetText`

```foundation
fn GetText(self) String
```

##### `GetWidthChars`

```foundation
fn GetWidthChars(self) i32
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `InitDelegate`

gtk_editable_init_delegate: the text forwards its changed signal to this editable.

```foundation
fn InitDelegate(self) void
```

##### `InsertText`

gtk_editable_insert_text: the text goes in at position; the position after it comes back.

```foundation
fn InsertText(self, textValue String, length i32, position i32) i32
```

##### `OnChanged`

::changed.

```foundation
fn OnChanged(self, $handler fn() void) Subscription
```

##### `SelectRegion`

gtk_editable_select_region.

```foundation
fn SelectRegion(self, startPos i32, endPos i32) void
```

##### `SetEditable`

```foundation
fn SetEditable(self, isEditable bool) void
```

##### `SetEnableUndo`

gtk_text_set_enable_undo.

```foundation
fn SetEnableUndo(self, enableUndo bool) void
```

##### `SetMaxWidthChars`

gtk_text_set_max_width_chars.

```foundation
fn SetMaxWidthChars(self, nChars i32) void
```

##### `SetPosition`

gtk_editable_set_position: an empty selection at position.

```foundation
fn SetPosition(self, position i32) void
```

##### `SetText`

gtk_editable_set_text on the text: gtk_text_set_text.

```foundation
fn SetText(self, textValue String) void
```

##### `SetWidthChars`

gtk_text_set_width_chars.

```foundation
fn SetWidthChars(self, nChars i32) void
```

### `EventController`

GtkEventController.

```foundation
contract EventController
```

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetCurrentEvent`

gtk_event_controller_get_current_event.

```foundation
fn GetCurrentEvent(self) Option<InputEvent>
```

##### `GetCurrentEventDevice`

gtk_event_controller_get_current_event_device.

```foundation
fn GetCurrentEventDevice(self) Option<Device>
```

##### `GetCurrentEventState`

```foundation
fn GetCurrentEventState(self) u32
```

##### `GetCurrentEventTime`

```foundation
fn GetCurrentEventTime(self) u32
```

##### `GetName`

```foundation
fn GetName(self) String
```

##### `GetPropagationLimit`

```foundation
fn GetPropagationLimit(self) PropagationLimit
```

##### `GetPropagationPhase`

```foundation
fn GetPropagationPhase(self) PropagationPhase
```

##### `GetWidget`

```foundation
fn GetWidget(self) Option<WidgetRef>
```

##### `Reset`

```foundation
fn Reset(self) void
```

##### `SetName`

```foundation
fn SetName(self, name String) void
```

##### `SetPropagationLimit`

```foundation
fn SetPropagationLimit(self, limit PropagationLimit) void
```

##### `SetPropagationPhase`

```foundation
fn SetPropagationPhase(self, phase PropagationPhase) void
```

##### `SetStaticName`

gtk_event_controller_set_static_name.

```foundation
fn SetStaticName(self, name String) void
```

### `Gesture`

GtkGesture.

```foundation
contract Gesture
```

Extends: `EventController`.

#### Methods

##### `GetBoundingBox`

gtk_gesture_get_bounding_box: x, y, width and height around the points still down.

```foundation
fn GetBoundingBox(self) Option<[4]f64>
```

##### `GetBoundingBoxCenter`

gtk_gesture_get_bounding_box_center: the touchpad point of a touchpad gesture, else the centre of the box.

```foundation
fn GetBoundingBoxCenter(self) Option<EventPosition>
```

##### `GetDevice`

gtk_gesture_get_device.

```foundation
fn GetDevice(self) Option<Device>
```

##### `GetLastUpdatedSequence`

```foundation
fn GetLastUpdatedSequence(self) EventSequence
```

##### `GetPoint`

```foundation
fn GetPoint(self, sequence EventSequence) Option<[2]f64>
```

##### `GetSequenceState`

```foundation
fn GetSequenceState(self, sequence EventSequence) EventSequenceState
```

##### `GetSequences`

```foundation
fn GetSequences(self) own collections.List<EventSequence>
```

##### `Group`

```foundation
fn Group(self, other ControllerId) void
```

##### `HandlesSequence`

```foundation
fn HandlesSequence(self, sequence EventSequence) bool
```

##### `IsActive`

```foundation
fn IsActive(self) bool
```

##### `IsGroupedWith`

```foundation
fn IsGroupedWith(self, other ControllerId) bool
```

##### `IsRecognized`

```foundation
fn IsRecognized(self) bool
```

##### `OnBegin`

```foundation
fn OnBegin(self, $handler fn(EventSequence) void) SignalHandler
```

##### `OnCancel`

```foundation
fn OnCancel(self, $handler fn(EventSequence) void) SignalHandler
```

##### `OnEnd`

```foundation
fn OnEnd(self, $handler fn(EventSequence) void) SignalHandler
```

##### `OnSequenceStateChanged`

```foundation
fn OnSequenceStateChanged(self, $handler fn(EventSequence, EventSequenceState) void) SignalHandler
```

##### `OnUpdate`

```foundation
fn OnUpdate(self, $handler fn(EventSequence) void) SignalHandler
```

##### `SetSequenceState`

```foundation
fn SetSequenceState(self, sequence EventSequence, value EventSequenceState) bool
```

##### `SetState`

```foundation
fn SetState(self, value EventSequenceState) bool
```

##### `Ungroup`

```foundation
fn Ungroup(self) void
```

### `GestureSingle`

GtkGestureSingle.

```foundation
contract GestureSingle
```

#### Methods

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetButton`

```foundation
fn GetButton(self) u32
```

##### `GetCurrentButton`

```foundation
fn GetCurrentButton(self) u32
```

##### `GetCurrentSequence`

```foundation
fn GetCurrentSequence(self) EventSequence
```

##### `GetExclusive`

```foundation
fn GetExclusive(self) bool
```

##### `GetTouchOnly`

```foundation
fn GetTouchOnly(self) bool
```

##### `SetButton`

```foundation
fn SetButton(self, button u32) void
```

##### `SetExclusive`

```foundation
fn SetExclusive(self, exclusive bool) void
```

##### `SetTouchOnly`

```foundation
fn SetTouchOnly(self, touchOnly bool) void
```

### `IsActionGroup`

The GActionGroup and GActionMap methods, shared by ActionGroup, Application and ApplicationWindow.

```foundation
contract IsActionGroup
```

#### Methods

##### `ActivateAction`

g_action_group_activate_action.

```foundation
fn ActivateAction(self, name String, parameter Option<gvariant.Variant>) void
```

##### `AddAction`

g_action_map_add_action.

```foundation
fn AddAction(self, item SimpleAction) void
```

##### `ChangeActionState`

g_action_group_change_action_state.

```foundation
fn ChangeActionState(self, name String, value gvariant.Variant) void
```

##### `GetActionEnabled`

g_action_group_get_action_enabled.

```foundation
fn GetActionEnabled(self, name String) bool
```

##### `GetActionParameterType`

g_action_group_get_action_parameter_type.

```foundation
fn GetActionParameterType(self, name String) Option<String>
```

##### `GetActionState`

g_action_group_get_action_state.

```foundation
fn GetActionState(self, name String) Option<gvariant.Variant>
```

##### `GetActionStateHint`

g_action_group_get_action_state_hint.

```foundation
fn GetActionStateHint(self, name String) Option<gvariant.Variant>
```

##### `GetActionStateType`

g_action_group_get_action_state_type.

```foundation
fn GetActionStateType(self, name String) Option<String>
```

##### `GroupHandle`

```foundation
fn GroupHandle(self) WidgetId
```

##### `HasAction`

g_action_group_has_action.

```foundation
fn HasAction(self, name String) bool
```

##### `ListActions`

g_action_group_list_actions.

```foundation
fn ListActions(self) own collections.List<String>
```

##### `LookupAction`

g_action_map_lookup_action.

```foundation
fn LookupAction(self, name String) Option<SimpleAction>
```

##### `OnActionAdded`

GActionGroup::action-added.

```foundation
fn OnActionAdded(self, $handler fn(String) void) Subscription
```

##### `OnActionEnabledChanged`

GActionGroup::action-enabled-changed.

```foundation
fn OnActionEnabledChanged(self, $handler fn(String, bool) void) Subscription
```

##### `OnActionRemoved`

GActionGroup::action-removed.

```foundation
fn OnActionRemoved(self, $handler fn(String) void) Subscription
```

##### `OnActionStateChanged`

GActionGroup::action-state-changed.

```foundation
fn OnActionStateChanged(self, $handler fn(String, gvariant.Variant) void) Subscription
```

##### `RemoveAction`

g_action_map_remove_action.

```foundation
fn RemoveAction(self, name String) void
```

### `IsActionable`

The GtkActionable methods.

```foundation
contract IsActionable
```

#### Methods

##### `GetActionName`

gtk_actionable_get_action_name.

```foundation
fn GetActionName(self) String
```

##### `GetActionTargetValue`

gtk_actionable_get_action_target_value.

```foundation
fn GetActionTargetValue(self) Option<gvariant.Variant>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetActionName`

gtk_actionable_set_action_name; an empty name unsets it.

```foundation
fn SetActionName(self, actionName String) void
```

##### `SetActionTargetValue`

gtk_actionable_set_action_target_value.

```foundation
fn SetActionTargetValue(self, target Option<gvariant.Variant>) void
```

##### `SetDetailedActionName`

gtk_actionable_set_detailed_action_name.

```foundation
fn SetDetailedActionName(self, detailedActionName String) void
```

### `IsApplication`

The GtkApplication methods.

```foundation
contract IsApplication
```

#### Methods

##### `AddWindow`

gtk_application_add_window.

```foundation
fn AddWindow(self, window IsWindow) void
```

##### `ApplicationIdentifier`

```foundation
fn ApplicationIdentifier(self) String
```

##### `GetAccelsForAction`

gtk_application_get_accels_for_action.

```foundation
fn GetAccelsForAction(self, detailedActionName String) own collections.List<String>
```

##### `GetActionsForAccel`

gtk_application_get_actions_for_accel.

```foundation
fn GetActionsForAccel(self, accel String) own collections.List<String>
```

##### `GetActiveWindow`

gtk_application_get_active_window.

```foundation
fn GetActiveWindow(self) Option<Window>
```

##### `GetDBusObjectPath`

g_application_get_dbus_object_path: empty unless the application is registered on the session bus.

```foundation
fn GetDBusObjectPath(self) String
```

##### `GetMenubar`

gtk_application_get_menubar.

```foundation
fn GetMenubar(self) Option<MenuModel>
```

##### `GetWindowById`

gtk_application_get_window_by_id.

```foundation
fn GetWindowById(self, id u32) Option<Window>
```

##### `GetWindows`

gtk_application_get_windows, most recently focused first.

```foundation
fn GetWindows(self) own collections.List<Window>
```

##### `Inhibit`

gtk_application_inhibit.

```foundation
fn Inhibit(self, window IsWindow, flags u32, reason String) u32
```

##### `ListActionDescriptions`

gtk_application_list_action_descriptions.

```foundation
fn ListActionDescriptions(self) own collections.List<String>
```

##### `OnActiveWindowChanged`

notify::active-window: the most recently focused window changed.

```foundation
fn OnActiveWindowChanged(self, $handler fn() void) Subscription
```

##### `OnMenubarChanged`

notify::menubar.

```foundation
fn OnMenubarChanged(self, $handler fn() void) Subscription
```

##### `OnWindowAdded`

The window-added signal.

```foundation
fn OnWindowAdded(self, $handler fn(Window) void) Subscription
```

##### `OnWindowRemoved`

The window-removed signal.

```foundation
fn OnWindowRemoved(self, $handler fn(Window) void) Subscription
```

##### `RemoveWindow`

gtk_application_remove_window.

```foundation
fn RemoveWindow(self, window IsWindow) void
```

##### `SetAccelsForAction`

gtk_application_set_accels_for_action.

```foundation
fn SetAccelsForAction(self, detailedActionName String, accels [String]) void
```

##### `SetMenubar`

gtk_application_set_menubar: the menu bar of the application's windows, exported for the shell's global menu.

```foundation
fn SetMenubar(self, menubar IsMenuModel) void
```

##### `Uninhibit`

gtk_application_uninhibit.

```foundation
fn Uninhibit(self, cookie u32) void
```

##### `UnsetMenubar`

gtk_application_set_menubar with no menu: the application has no menubar.

```foundation
fn UnsetMenubar(self) void
```

### `IsApplicationWindow`

The ApplicationWindow methods.

```foundation
contract IsApplicationWindow
```

#### Methods

##### `GetId`

gtk_application_window_get_id: 0 until the window joins an application.

```foundation
fn GetId(self) u32
```

##### `GetShowMenubar`

gtk_application_window_get_show_menubar.

```foundation
fn GetShowMenubar(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetShowMenubar`

gtk_application_window_set_show_menubar.

```foundation
fn SetShowMenubar(self, showMenubar bool) void
```

### `IsBitset`

The GtkBitset methods.

```foundation
contract IsBitset
```

#### Methods

##### `Add`

gtk_bitset_add.

```foundation
fn Add(self, valueValue u32) bool
```

##### `AddRange`

gtk_bitset_add_range.

```foundation
fn AddRange(self, start u32, nItems u32) void
```

##### `AddRangeClosed`

gtk_bitset_add_range_closed.

```foundation
fn AddRangeClosed(self, first u32, last u32) void
```

##### `AddRectangle`

gtk_bitset_add_rectangle.

```foundation
fn AddRectangle(self, start u32, width u32, height u32, stride u32) void
```

##### `BitsetHandle`

```foundation
fn BitsetHandle(self) [2]u32
```

##### `Contains`

gtk_bitset_contains.

```foundation
fn Contains(self, valueValue u32) bool
```

##### `Copy`

gtk_bitset_copy.

```foundation
fn Copy(self) Bitset
```

##### `Difference`

gtk_bitset_difference: the symmetric difference.

```foundation
fn Difference(self, other IsBitset) void
```

##### `Equals`

gtk_bitset_equals.

```foundation
fn Equals(self, other IsBitset) bool
```

##### `GetMaximum`

gtk_bitset_get_maximum.

```foundation
fn GetMaximum(self) u32
```

##### `GetMinimum`

gtk_bitset_get_minimum.

```foundation
fn GetMinimum(self) u32
```

##### `GetNth`

gtk_bitset_get_nth: 0 past the end.

```foundation
fn GetNth(self, nth u32) u32
```

##### `GetSize`

gtk_bitset_get_size.

```foundation
fn GetSize(self) u64
```

##### `GetSizeInRange`

gtk_bitset_get_size_in_range.

```foundation
fn GetSizeInRange(self, first u32, last u32) u64
```

##### `Intersect`

gtk_bitset_intersect.

```foundation
fn Intersect(self, other IsBitset) void
```

##### `IsEmpty`

gtk_bitset_is_empty.

```foundation
fn IsEmpty(self) bool
```

##### `Remove`

gtk_bitset_remove.

```foundation
fn Remove(self, valueValue u32) bool
```

##### `RemoveAll`

gtk_bitset_remove_all.

```foundation
fn RemoveAll(self) void
```

##### `RemoveRange`

gtk_bitset_remove_range.

```foundation
fn RemoveRange(self, start u32, nItems u32) void
```

##### `RemoveRangeClosed`

gtk_bitset_remove_range_closed.

```foundation
fn RemoveRangeClosed(self, first u32, last u32) void
```

##### `RemoveRectangle`

gtk_bitset_remove_rectangle.

```foundation
fn RemoveRectangle(self, start u32, width u32, height u32, stride u32) void
```

##### `ShiftLeft`

gtk_bitset_shift_left.

```foundation
fn ShiftLeft(self, amount u32) void
```

##### `ShiftRight`

gtk_bitset_shift_right.

```foundation
fn ShiftRight(self, amount u32) void
```

##### `Splice`

gtk_bitset_splice.

```foundation
fn Splice(self, position u32, removed u32, added u32) void
```

##### `Subtract`

gtk_bitset_subtract.

```foundation
fn Subtract(self, other IsBitset) void
```

##### `Union`

gtk_bitset_union.

```foundation
fn Union(self, other IsBitset) void
```

### `IsColumnViewColumn`

GtkColumnViewColumn: the title, factory, width and sorter of one column.

```foundation
contract IsColumnViewColumn
```

#### Methods

##### `ColumnHandle`

```foundation
fn ColumnHandle(self) WidgetId
```

##### `GetColumnView`

```foundation
fn GetColumnView(self) Option<ColumnView>
```

##### `GetExpand`

```foundation
fn GetExpand(self) bool
```

##### `GetFactory`

```foundation
fn GetFactory(self) Option<ListItemFactory>
```

##### `GetFixedWidth`

```foundation
fn GetFixedWidth(self) i32
```

##### `GetHeaderMenu`

gtk_column_view_column_get_header_menu.

```foundation
fn GetHeaderMenu(self) Option<MenuModel>
```

##### `GetId`

```foundation
fn GetId(self) String
```

##### `GetResizable`

```foundation
fn GetResizable(self) bool
```

##### `GetSorter`

```foundation
fn GetSorter(self) Option<Sorter>
```

##### `GetTitle`

```foundation
fn GetTitle(self) String
```

##### `GetVisible`

```foundation
fn GetVisible(self) bool
```

##### `OnHeaderMenu`

notify::header-menu.

```foundation
fn OnHeaderMenu(self, $handler fn() void) Subscription
```

##### `SetExpand`

```foundation
fn SetExpand(self, expand bool) void
```

##### `SetFactory`

gtk_column_view_column_set_factory: the cells made later use it.

```foundation
fn SetFactory(self, factory IsListItemFactory) void
```

##### `SetFixedWidth`

```foundation
fn SetFixedWidth(self, fixedWidth i32) void
```

##### `SetHeaderMenu`

gtk_column_view_column_set_header_menu.

```foundation
fn SetHeaderMenu(self, menu IsMenuModel) void
```

##### `SetId`

```foundation
fn SetId(self, id String) void
```

##### `SetResizable`

```foundation
fn SetResizable(self, resizable bool) void
```

##### `SetSorter`

gtk_column_view_column_set_sorter: the title shows the sort indicator.

```foundation
fn SetSorter(self, sorter IsSorter) void
```

##### `SetTitle`

gtk_column_view_column_set_title: the title label follows.

```foundation
fn SetTitle(self, title String) void
```

##### `SetVisible`

gtk_column_view_column_set_visible: the title and every cell follow.

```foundation
fn SetVisible(self, visible bool) void
```

##### `UnsetFactory`

```foundation
fn UnsetFactory(self) void
```

##### `UnsetHeaderMenu`

```foundation
fn UnsetHeaderMenu(self) void
```

##### `UnsetSorter`

```foundation
fn UnsetSorter(self) void
```

### `IsDropDown`

GtkDropDown.

```foundation
contract IsDropDown
```

#### Methods

##### `GetEnableSearch`

gtk_drop_down_get_enable_search.

```foundation
fn GetEnableSearch(self) bool
```

##### `GetFactory`

gtk_drop_down_get_factory.

```foundation
fn GetFactory(self) Option<ListItemFactory>
```

##### `GetHeaderFactory`

gtk_drop_down_get_header_factory.

```foundation
fn GetHeaderFactory(self) Option<ListItemFactory>
```

##### `GetListFactory`

gtk_drop_down_get_list_factory.

```foundation
fn GetListFactory(self) Option<ListItemFactory>
```

##### `GetModel`

gtk_drop_down_get_model.

```foundation
fn GetModel(self) Option<ListModel>
```

##### `GetSearchMatchMode`

gtk_drop_down_get_search_match_mode.

```foundation
fn GetSearchMatchMode(self) StringFilterMatchMode
```

##### `GetSelected`

gtk_drop_down_get_selected.

```foundation
fn GetSelected(self) u32
```

##### `GetSelectedItem`

gtk_drop_down_get_selected_item.

```foundation
fn GetSelectedItem(self) Option<ModelItem>
```

##### `GetShowArrow`

gtk_drop_down_get_show_arrow.

```foundation
fn GetShowArrow(self) bool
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

##### `OnModelNotify`

notify::model.

```foundation
fn OnModelNotify(self, $handler fn() void) Subscription
```

##### `OnSelectedNotify`

notify::selected and notify::selected-item.

```foundation
fn OnSelectedNotify(self, $handler fn() void) Subscription
```

##### `SetEnableSearch`

gtk_drop_down_set_enable_search.

```foundation
fn SetEnableSearch(self, enableSearch bool) void
```

##### `SetExpression`

gtk_drop_down_set_expression.

```foundation
fn SetExpression(self, $expression fn(ModelItem) String) void
```

##### `SetFactory`

gtk_drop_down_set_factory.

```foundation
fn SetFactory(self, factory IsListItemFactory) void
```

##### `SetHeaderFactory`

gtk_drop_down_set_header_factory.

```foundation
fn SetHeaderFactory(self, factory IsListItemFactory) void
```

##### `SetListFactory`

gtk_drop_down_set_list_factory.

```foundation
fn SetListFactory(self, factory IsListItemFactory) void
```

##### `SetModel`

gtk_drop_down_set_model.

```foundation
fn SetModel(self, model IsListModel) void
```

##### `SetSearchMatchMode`

gtk_drop_down_set_search_match_mode.

```foundation
fn SetSearchMatchMode(self, searchMatchMode StringFilterMatchMode) void
```

##### `SetSelected`

gtk_drop_down_set_selected.

```foundation
fn SetSelected(self, position u32) void
```

##### `SetShowArrow`

gtk_drop_down_set_show_arrow.

```foundation
fn SetShowArrow(self, showArrow bool) void
```

##### `UnsetExpression`

gtk_drop_down_set_expression with no expression.

```foundation
fn UnsetExpression(self) void
```

##### `UnsetFactory`

gtk_drop_down_set_factory with no factory.

```foundation
fn UnsetFactory(self) void
```

##### `UnsetHeaderFactory`

gtk_drop_down_set_header_factory with no factory.

```foundation
fn UnsetHeaderFactory(self) void
```

##### `UnsetListFactory`

gtk_drop_down_set_list_factory with no factory.

```foundation
fn UnsetListFactory(self) void
```

##### `UnsetModel`

gtk_drop_down_set_model with no model.

```foundation
fn UnsetModel(self) void
```

### `IsFilter`

The GtkFilter methods.

```foundation
contract IsFilter
```

#### Methods

##### `Changed`

gtk_filter_changed.

```foundation
fn Changed(self, change FilterChange) void
```

##### `FilterHandle`

```foundation
fn FilterHandle(self) WidgetId
```

##### `GetStrictness`

gtk_filter_get_strictness.

```foundation
fn GetStrictness(self) FilterMatch
```

##### `Match`

gtk_filter_match.

```foundation
fn Match(self, item ModelItem) bool
```

##### `OnChanged`

GtkFilter::changed.

```foundation
fn OnChanged(self, $handler fn(FilterChange) void) Subscription
```

### `IsGraphicsOffload`

The public GtkGraphicsOffload methods.

```foundation
contract IsGraphicsOffload
```

#### Methods

##### `GetBlackBackground`

gtk_graphics_offload_get_black_background.

```foundation
fn GetBlackBackground(self) bool
```

##### `GetChild`

gtk_graphics_offload_get_child.

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetEnabled`

gtk_graphics_offload_get_enabled.

```foundation
fn GetEnabled(self) GraphicsOffloadEnabled
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetBlackBackground`

gtk_graphics_offload_set_black_background.

```foundation
fn SetBlackBackground(self, value bool) void
```

##### `SetChild`

gtk_graphics_offload_set_child.

```foundation
fn SetChild(self, child Widget) void
```

##### `SetEnabled`

gtk_graphics_offload_set_enabled.

```foundation
fn SetEnabled(self, enabled GraphicsOffloadEnabled) void
```

### `IsHeaderBar`

```foundation
contract IsHeaderBar
```

#### Methods

##### `GetDecorationLayout`

gtk_header_bar_get_decoration_layout.

```foundation
fn GetDecorationLayout(self) Option<String>
```

##### `GetShowTitleButtons`

gtk_header_bar_get_show_title_buttons.

```foundation
fn GetShowTitleButtons(self) bool
```

##### `GetTitleWidget`

gtk_header_bar_get_title_widget.

```foundation
fn GetTitleWidget(self) Option<WidgetRef>
```

##### `GetUseNativeControls`

gtk_header_bar_get_use_native_controls.

```foundation
fn GetUseNativeControls(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `PackEnd`

gtk_header_bar_pack_end.

```foundation
fn PackEnd(self, child Widget) void
```

##### `PackStart`

gtk_header_bar_pack_start.

```foundation
fn PackStart(self, child Widget) void
```

##### `Remove`

gtk_header_bar_remove: a packed child or the title widget leaves the bar.

```foundation
fn Remove(self, child Widget) void
```

##### `SetDecorationLayout`

gtk_header_bar_set_decoration_layout, bound to both window controls.

```foundation
fn SetDecorationLayout(self, layout Option<String>) void
```

##### `SetShowTitleButtons`

gtk_header_bar_set_show_title_buttons.

```foundation
fn SetShowTitleButtons(self, setting bool) void
```

##### `SetTitleWidget`

gtk_header_bar_set_title_widget: none brings back the title label.

```foundation
fn SetTitleWidget(self, titleWidget Option<WidgetRef>) void
```

##### `SetUseNativeControls`

gtk_header_bar_set_use_native_controls: only macOS draws native controls.

```foundation
fn SetUseNativeControls(self, setting bool) void
```

### `IsIconPaintable`

GtkIconPaintable.

```foundation
contract IsIconPaintable
```

#### Methods

##### `GetFile`

gtk_icon_paintable_get_file.

```foundation
fn GetFile(self) Option<String>
```

##### `IsSymbolic`

gtk_icon_paintable_is_symbolic.

```foundation
fn IsSymbolic(self) bool
```

##### `PaintableId`

```foundation
fn PaintableId(self) PaintableId
```

### `IsIconTheme`

GtkIconTheme.

```foundation
contract IsIconTheme
```

#### Methods

##### `AddResourcePath`

gtk_icon_theme_add_resource_path: path goes last.

```foundation
fn AddResourcePath(self, path String) void
```

##### `AddSearchPath`

gtk_icon_theme_add_search_path: path goes last.

```foundation
fn AddSearchPath(self, path String) void
```

##### `GetDisplay`

gtk_icon_theme_get_display: the display theme belongs to the display, a new theme to none.

```foundation
fn GetDisplay(self) Option<Display>
```

##### `GetIconNames`

gtk_icon_theme_get_icon_names: every name in the loaded themes and the unthemed icons.

```foundation
fn GetIconNames(self) own collections.List<String>
```

##### `GetResourcePath`

gtk_icon_theme_get_resource_path.

```foundation
fn GetResourcePath(self) own collections.List<String>
```

##### `GetSearchPath`

gtk_icon_theme_get_search_path.

```foundation
fn GetSearchPath(self) own collections.List<String>
```

##### `GetThemeName`

gtk_icon_theme_get_theme_name: the custom name, the settings name for the display theme,
otherwise none.

```foundation
fn GetThemeName(self) String
```

##### `HasGicon`

gtk_icon_theme_has_gicon: any icon but a themed one counts as present.

```foundation
fn HasGicon(self, &gicon gio.Icon) bool
```

##### `HasIcon`

gtk_icon_theme_has_icon.

```foundation
fn HasIcon(self, iconName String) bool
```

##### `IconThemeIndex`

```foundation
fn IconThemeIndex(self) u32
```

##### `LookupByGicon`

gtk_icon_theme_lookup_by_gicon: a file icon loads its file, a themed icon looks up its names,
anything else is image-missing.

```foundation
fn LookupByGicon(self, &gicon gio.Icon, size i32, scale i32, direction TextDirection, flags u32) IconPaintable
```

##### `LookupIcon`

gtk_icon_theme_lookup_icon: the first of iconName and fallbacks the themes have, else
image-missing.

```foundation
fn LookupIcon(self, iconName String, fallbacks [String], size i32, scale i32, direction TextDirection, flags u32) IconPaintable
```

##### `OnChanged`

::changed: the theme or one of its directories changed.

```foundation
fn OnChanged(self, $handler fn() void) Subscription
```

##### `SetResourcePath`

gtk_icon_theme_set_resource_path.

```foundation
fn SetResourcePath(self, path [String]) void
```

##### `SetSearchPath`

gtk_icon_theme_set_search_path.

```foundation
fn SetSearchPath(self, path [String]) void
```

##### `SetThemeName`

gtk_icon_theme_set_theme_name: a custom name stops following the settings; an empty name
follows them again. The display theme takes its name from the settings only.

```foundation
fn SetThemeName(self, themeName String) void
```

### `IsImage`

The icon-size surface of GtkImage.

```foundation
contract IsImage
```

#### Methods

##### `Clear`

gtk_image_clear.

```foundation
fn Clear(self) void
```

##### `GetGicon`

gtk_image_get_gicon: a copy of the GIcon of a GICON image.

```foundation
fn GetGicon(self) Option<gio.Icon>
```

##### `GetIconName`

gtk_image_get_icon_name: the name of an ICON_NAME image, empty otherwise.

```foundation
fn GetIconName(self) String
```

##### `GetIconSize`

gtk_image_get_icon_size.

```foundation
fn GetIconSize(self) IconSize
```

##### `GetPaintable`

gtk_image_get_paintable.

```foundation
fn GetPaintable(self) Option<Paintable>
```

##### `GetPixelSize`

gtk_image_get_pixel_size.

```foundation
fn GetPixelSize(self) i32
```

##### `GetStorageType`

gtk_image_get_storage_type.

```foundation
fn GetStorageType(self) ImageType
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnNotifyIconSize`

notify::icon-size.

```foundation
fn OnNotifyIconSize(self, $handler fn() void) Subscription
```

##### `SetFromFile`

gtk_image_set_from_file.

```foundation
fn SetFromFile(self, filename String) void
```

##### `SetFromGicon`

gtk_image_set_from_gicon.

```foundation
fn SetFromGicon(self, $icon gio.Icon) void
```

##### `SetFromIconName`

gtk_image_set_from_icon_name.

```foundation
fn SetFromIconName(self, iconName String) void
```

##### `SetFromPaintable`

gtk_image_set_from_paintable.

```foundation
fn SetFromPaintable(self, paintable IsPaintable) void
```

##### `SetFromResource`

gtk_image_set_from_resource.

```foundation
fn SetFromResource(self, resourcePath String) void
```

##### `SetIconSize`

gtk_image_set_icon_size.

```foundation
fn SetIconSize(self, iconSize IconSize) void
```

##### `SetPixelSize`

gtk_image_set_pixel_size.

```foundation
fn SetPixelSize(self, pixelSize i32) void
```

##### `UnsetFromGicon`

gtk_image_set_from_gicon with no icon.

```foundation
fn UnsetFromGicon(self) void
```

##### `UnsetFromPaintable`

gtk_image_set_from_paintable (image, NULL).

```foundation
fn UnsetFromPaintable(self) void
```

### `IsLayoutManager`

GtkLayoutManager.

```foundation
contract IsLayoutManager
```

#### Methods

##### `Allocate`

gtk_layout_manager_allocate allocates the contents with the supplied width, height and baseline.

```foundation
fn Allocate(self, widget Widget, width i32, height i32, baseline i32) void
```

##### `GetLayoutChild`

gtk_layout_manager_get_layout_child.

```foundation
fn GetLayoutChild(self, child Widget) Option<LayoutChild>
```

##### `GetRequestMode`

gtk_layout_manager_get_request_mode.

```foundation
fn GetRequestMode(self) SizeRequestMode
```

##### `GetWidget`

gtk_layout_manager_get_widget.

```foundation
fn GetWidget(self) Option<WidgetRef>
```

##### `LayoutChanged`

gtk_layout_manager_layout_changed.

```foundation
fn LayoutChanged(self) void
```

##### `LayoutManagerId`

```foundation
fn LayoutManagerId(self) u64
```

##### `Measure`

gtk_layout_manager_measure measures the widget's contents, before CSS box adjustments.

```foundation
fn Measure(self, widget Widget, orientation Orientation, forSize i32) CustomMeasure
```

### `IsLevelBar`

The GtkLevelBar methods.

```foundation
contract IsLevelBar
```

#### Methods

##### `AddOffsetValue`

gtk_level_bar_add_offset_value.

```foundation
fn AddOffsetValue(self, name String, valueValue f64) void
```

##### `GetInverted`

```foundation
fn GetInverted(self) bool
```

##### `GetMaxValue`

```foundation
fn GetMaxValue(self) f64
```

##### `GetMinValue`

```foundation
fn GetMinValue(self) f64
```

##### `GetMode`

```foundation
fn GetMode(self) LevelBarMode
```

##### `GetOffsetValue`

gtk_level_bar_get_offset_value.

```foundation
fn GetOffsetValue(self, name String) Option<f64>
```

##### `GetValue`

```foundation
fn GetValue(self) f64
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnOffsetChanged`

The offset-changed signal, with the name of the offset that changed.

```foundation
fn OnOffsetChanged(self, $handler fn(String) void) Subscription
```

##### `RemoveOffsetValue`

gtk_level_bar_remove_offset_value.

```foundation
fn RemoveOffsetValue(self, name String) void
```

##### `SetInverted`

gtk_level_bar_set_inverted.

```foundation
fn SetInverted(self, inverted bool) void
```

##### `SetMaxValue`

gtk_level_bar_set_max_value.

```foundation
fn SetMaxValue(self, valueValue f64) void
```

##### `SetMinValue`

gtk_level_bar_set_min_value.

```foundation
fn SetMinValue(self, valueValue f64) void
```

##### `SetMode`

gtk_level_bar_set_mode.

```foundation
fn SetMode(self, mode LevelBarMode) void
```

##### `SetValue`

gtk_level_bar_set_value.

```foundation
fn SetValue(self, valueValue f64) void
```

### `IsListItemFactory`

GtkListItemFactory: makes and updates the widgets of list items.

```foundation
contract IsListItemFactory
```

#### Methods

##### `AsListItemFactory`

The factory as a plain GtkListItemFactory handle.

```foundation
fn AsListItemFactory(self) ListItemFactory
```

##### `FactoryHandle`

```foundation
fn FactoryHandle(self) WidgetId
```

### `IsListModel`

The GListModel methods every list model shares.

```foundation
contract IsListModel
```

#### Methods

##### `AsListModel`

The model as a plain GListModel handle.

```foundation
fn AsListModel(self) ListModel
```

##### `GetItem`

g_list_model_get_item.

```foundation
fn GetItem(self, position u32) Option<ModelItem>
```

##### `GetNItems`

g_list_model_get_n_items.

```foundation
fn GetNItems(self) u32
```

##### `GetObject`

g_list_model_get_object.

```foundation
fn GetObject(self, position u32) Option<ModelItem>
```

##### `GetSection`

gtk_section_model_get_section: models without sections are one section.

```foundation
fn GetSection(self, position u32) SectionModelGetSectionResult
```

##### `ItemsChanged`

g_list_model_items_changed.

```foundation
fn ItemsChanged(self, position u32, removed u32, added u32) void
```

##### `ModelHandle`

```foundation
fn ModelHandle(self) WidgetId
```

##### `OnItemsChanged`

GListModel::items-changed.

```foundation
fn OnItemsChanged(self, $handler fn(u32, u32, u32) void) Subscription
```

##### `OnSectionsChanged`

GtkSectionModel::sections-changed.

```foundation
fn OnSectionsChanged(self, $handler fn(u32, u32) void) Subscription
```

##### `SectionsChanged`

gtk_section_model_sections_changed.

```foundation
fn SectionsChanged(self, position u32, nItems u32) void
```

### `IsMediaControls`

The public GtkMediaControls methods.

```foundation
contract IsMediaControls
```

#### Methods

##### `GetMediaStream`

gtk_media_controls_get_media_stream.

```foundation
fn GetMediaStream(self) Option<MediaStream>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetMediaStream`

gtk_media_controls_set_media_stream.

```foundation
fn SetMediaStream(self, stream IsMediaStream) void
```

##### `UnsetMediaStream`

gtk_media_controls_set_media_stream (self, NULL).

```foundation
fn UnsetMediaStream(self) void
```

### `IsMediaFile`

GtkMediaFile: a media stream that plays a file or resource through the chosen extension.

```foundation
contract IsMediaFile
```

#### Methods

##### `Clear`

gtk_media_file_clear.

```foundation
fn Clear(self) void
```

##### `GetFile`

gtk_media_file_get_file.

```foundation
fn GetFile(self) Option<String>
```

##### `MediaStreamId`

```foundation
fn MediaStreamId(self) PaintableId
```

##### `OnNotifyFile`

notify::file.

```foundation
fn OnNotifyFile(self, $handler fn() void) Subscription
```

##### `SetFile`

gtk_media_file_set_file: the file is a path or a resource:// location.

```foundation
fn SetFile(self, file String) void
```

##### `SetFilename`

gtk_media_file_set_filename.

```foundation
fn SetFilename(self, filename String) void
```

##### `SetResource`

gtk_media_file_set_resource.

```foundation
fn SetResource(self, resourcePath String) void
```

##### `UnsetFile`

gtk_media_file_set_file (self, NULL).

```foundation
fn UnsetFile(self) void
```

### `IsMediaStream`

GtkMediaStream: the state machine shared by every media stream.

```foundation
contract IsMediaStream
```

#### Methods

##### `Ended`

gtk_media_stream_ended.

```foundation
fn Ended(self) void
```

##### `Error`

gtk_media_stream_error.

```foundation
fn Error(self, domain String, code i32, message String) void
```

##### `Gerror`

gtk_media_stream_gerror: the first error sticks, playback pauses and a seek fails.

```foundation
fn Gerror(self, error MediaError) void
```

##### `GetDuration`

gtk_media_stream_get_duration.

```foundation
fn GetDuration(self) i64
```

##### `GetEnded`

gtk_media_stream_get_ended.

```foundation
fn GetEnded(self) bool
```

##### `GetError`

gtk_media_stream_get_error.

```foundation
fn GetError(self) Option<MediaError>
```

##### `GetLoop`

gtk_media_stream_get_loop.

```foundation
fn GetLoop(self) bool
```

##### `GetMuted`

gtk_media_stream_get_muted.

```foundation
fn GetMuted(self) bool
```

##### `GetPlaying`

gtk_media_stream_get_playing.

```foundation
fn GetPlaying(self) bool
```

##### `GetTimestamp`

gtk_media_stream_get_timestamp.

```foundation
fn GetTimestamp(self) i64
```

##### `GetVolume`

gtk_media_stream_get_volume.

```foundation
fn GetVolume(self) f64
```

##### `HasAudio`

gtk_media_stream_has_audio.

```foundation
fn HasAudio(self) bool
```

##### `HasVideo`

gtk_media_stream_has_video.

```foundation
fn HasVideo(self) bool
```

##### `IsPrepared`

gtk_media_stream_is_prepared.

```foundation
fn IsPrepared(self) bool
```

##### `IsSeekable`

gtk_media_stream_is_seekable.

```foundation
fn IsSeekable(self) bool
```

##### `IsSeeking`

gtk_media_stream_is_seeking.

```foundation
fn IsSeeking(self) bool
```

##### `MediaStreamId`

```foundation
fn MediaStreamId(self) PaintableId
```

##### `OnNotifyDuration`

notify::duration.

```foundation
fn OnNotifyDuration(self, $handler fn() void) Subscription
```

##### `OnNotifyEnded`

notify::ended.

```foundation
fn OnNotifyEnded(self, $handler fn() void) Subscription
```

##### `OnNotifyError`

notify::error.

```foundation
fn OnNotifyError(self, $handler fn() void) Subscription
```

##### `OnNotifyHasAudio`

notify::has-audio.

```foundation
fn OnNotifyHasAudio(self, $handler fn() void) Subscription
```

##### `OnNotifyHasVideo`

notify::has-video.

```foundation
fn OnNotifyHasVideo(self, $handler fn() void) Subscription
```

##### `OnNotifyLoop`

notify::loop.

```foundation
fn OnNotifyLoop(self, $handler fn() void) Subscription
```

##### `OnNotifyMuted`

notify::muted.

```foundation
fn OnNotifyMuted(self, $handler fn() void) Subscription
```

##### `OnNotifyPlaying`

notify::playing.

```foundation
fn OnNotifyPlaying(self, $handler fn() void) Subscription
```

##### `OnNotifyPrepared`

notify::prepared.

```foundation
fn OnNotifyPrepared(self, $handler fn() void) Subscription
```

##### `OnNotifySeekable`

notify::seekable.

```foundation
fn OnNotifySeekable(self, $handler fn() void) Subscription
```

##### `OnNotifySeeking`

notify::seeking.

```foundation
fn OnNotifySeeking(self, $handler fn() void) Subscription
```

##### `OnNotifyTimestamp`

notify::timestamp.

```foundation
fn OnNotifyTimestamp(self, $handler fn() void) Subscription
```

##### `OnNotifyVolume`

notify::volume.

```foundation
fn OnNotifyVolume(self, $handler fn() void) Subscription
```

##### `Pause`

gtk_media_stream_pause.

```foundation
fn Pause(self) void
```

##### `Play`

gtk_media_stream_play.

```foundation
fn Play(self) void
```

##### `Prepared`

gtk_media_stream_prepared.

```foundation
fn Prepared(self, hasAudio bool, hasVideo bool, seekable bool, duration i64) void
```

##### `Realize`

gtk_media_stream_realize: the stream stays alive until the matching unrealize.

```foundation
fn Realize(self, surface Widget) void
```

##### `Seek`

gtk_media_stream_seek.

```foundation
fn Seek(self, timestamp i64) void
```

##### `SeekFailed`

gtk_media_stream_seek_failed.

```foundation
fn SeekFailed(self) void
```

##### `SeekSuccess`

gtk_media_stream_seek_success.

```foundation
fn SeekSuccess(self) void
```

##### `SetFramePaintable`

The paintable that shows the stream's current frame; implementations call it per frame.

```foundation
fn SetFramePaintable(self, frame IsPaintable) void
```

##### `SetLoop`

gtk_media_stream_set_loop.

```foundation
fn SetLoop(self, loop bool) void
```

##### `SetMuted`

gtk_media_stream_set_muted.

```foundation
fn SetMuted(self, muted bool) void
```

##### `SetPlaying`

gtk_media_stream_set_playing.

```foundation
fn SetPlaying(self, playing bool) void
```

##### `SetVolume`

gtk_media_stream_set_volume.

```foundation
fn SetVolume(self, volume f64) void
```

##### `StreamEnded`

gtk_media_stream_stream_ended.

```foundation
fn StreamEnded(self) void
```

##### `StreamPrepared`

gtk_media_stream_stream_prepared.

```foundation
fn StreamPrepared(self, hasAudio bool, hasVideo bool, seekable bool, duration i64) void
```

##### `StreamUnprepared`

gtk_media_stream_stream_unprepared.

```foundation
fn StreamUnprepared(self) void
```

##### `TypeName`

G_OBJECT_TYPE_NAME of the stream.

```foundation
fn TypeName(self) String
```

##### `Unprepared`

gtk_media_stream_unprepared.

```foundation
fn Unprepared(self) void
```

##### `Unrealize`

gtk_media_stream_unrealize.

```foundation
fn Unrealize(self, surface Widget) void
```

##### `Update`

gtk_media_stream_update.

```foundation
fn Update(self, timestamp i64) void
```

### `IsMenuButton`

GtkMenuButton.

```foundation
contract IsMenuButton
```

#### Methods

##### `GetActive`

gtk_menu_button_get_active.

```foundation
fn GetActive(self) bool
```

##### `GetAlwaysShowArrow`

gtk_menu_button_get_always_show_arrow.

```foundation
fn GetAlwaysShowArrow(self) bool
```

##### `GetCanShrink`

gtk_menu_button_get_can_shrink.

```foundation
fn GetCanShrink(self) bool
```

##### `GetChild`

gtk_menu_button_get_child.

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetHasFrame`

gtk_menu_button_get_has_frame.

```foundation
fn GetHasFrame(self) bool
```

##### `GetIconName`

gtk_menu_button_get_icon_name.

```foundation
fn GetIconName(self) String
```

##### `GetLabel`

gtk_menu_button_get_label.

```foundation
fn GetLabel(self) String
```

##### `GetMenuModel`

gtk_menu_button_get_menu_model.

```foundation
fn GetMenuModel(self) Option<MenuModel>
```

##### `GetPopover`

gtk_menu_button_get_popover.

```foundation
fn GetPopover(self) Option<Popover>
```

##### `GetPrimary`

gtk_menu_button_get_primary.

```foundation
fn GetPrimary(self) bool
```

##### `GetUseUnderline`

gtk_menu_button_get_use_underline.

```foundation
fn GetUseUnderline(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `MenuButtonGetDirection`

gtk_menu_button_get_direction.

```foundation
fn MenuButtonGetDirection(self) ArrowType
```

##### `MenuButtonSetDirection`

gtk_menu_button_set_direction.

```foundation
fn MenuButtonSetDirection(self, direction ArrowType) void
```

##### `OnActivate`

::activate.

```foundation
fn OnActivate(self, $handler fn() void) Subscription
```

##### `Popdown`

gtk_menu_button_popdown.

```foundation
fn Popdown(self) void
```

##### `Popup`

gtk_menu_button_popup.

```foundation
fn Popup(self) void
```

##### `SetActive`

gtk_menu_button_set_active.

```foundation
fn SetActive(self, active bool) void
```

##### `SetAlwaysShowArrow`

gtk_menu_button_set_always_show_arrow.

```foundation
fn SetAlwaysShowArrow(self, alwaysShowArrow bool) void
```

##### `SetCanShrink`

gtk_menu_button_set_can_shrink.

```foundation
fn SetCanShrink(self, canShrink bool) void
```

##### `SetChild`

gtk_menu_button_set_child.

```foundation
fn SetChild(self, child Widget) void
```

##### `SetCreatePopupFunc`

gtk_menu_button_set_create_popup_func.

```foundation
fn SetCreatePopupFunc(self, $func fn(MenuButton) void) void
```

##### `SetHasFrame`

gtk_menu_button_set_has_frame.

```foundation
fn SetHasFrame(self, hasFrame bool) void
```

##### `SetIconName`

gtk_menu_button_set_icon_name.

```foundation
fn SetIconName(self, iconName String) void
```

##### `SetLabel`

gtk_menu_button_set_label.

```foundation
fn SetLabel(self, label String) void
```

##### `SetMenuModel`

gtk_menu_button_set_menu_model.

```foundation
fn SetMenuModel(self, menuModel IsMenuModel) void
```

##### `SetPopover`

gtk_menu_button_set_popover.

```foundation
fn SetPopover(self, popover IsPopover) void
```

##### `SetPrimary`

gtk_menu_button_set_primary.

```foundation
fn SetPrimary(self, primary bool) void
```

##### `SetUseUnderline`

gtk_menu_button_set_use_underline.

```foundation
fn SetUseUnderline(self, useUnderline bool) void
```

##### `UnsetChild`

gtk_menu_button_set_child with no child.

```foundation
fn UnsetChild(self) void
```

##### `UnsetMenuModel`

gtk_menu_button_set_menu_model with no model.

```foundation
fn UnsetMenuModel(self) void
```

##### `UnsetPopover`

gtk_menu_button_set_popover with no popover.

```foundation
fn UnsetPopover(self) void
```

### `IsMenuModel`

The GMenuModel methods.

```foundation
contract IsMenuModel
```

#### Methods

##### `GetItemAttribute`

g_menu_model_get_item_attribute with the "s" format.

```foundation
fn GetItemAttribute(self, itemIndex i32, attributeName String) Option<String>
```

##### `GetItemAttributeValue`

g_menu_model_get_item_attribute_value.

```foundation
fn GetItemAttributeValue(self, itemIndex i32, attributeName String, expectedType Option<String>) Option<gvariant.Variant>
```

##### `GetItemLink`

g_menu_model_get_item_link.

```foundation
fn GetItemLink(self, itemIndex i32, link String) Option<MenuModel>
```

##### `GetNItems`

g_menu_model_get_n_items.

```foundation
fn GetNItems(self) i32
```

##### `IsMutable`

g_menu_model_is_mutable.

```foundation
fn IsMutable(self) bool
```

##### `ItemsChanged`

g_menu_model_items_changed.

```foundation
fn ItemsChanged(self, position i32, removed i32, added i32) void
```

##### `IterateItemAttributes`

g_menu_model_iterate_item_attributes.

```foundation
fn IterateItemAttributes(self, itemIndex i32) MenuAttributeIter
```

##### `IterateItemLinks`

g_menu_model_iterate_item_links.

```foundation
fn IterateItemLinks(self, itemIndex i32) MenuLinkIter
```

##### `MenuModelHandle`

```foundation
fn MenuModelHandle(self) WidgetId
```

##### `OnItemsChanged`

GMenuModel::items-changed.

```foundation
fn OnItemsChanged(self, $handler fn(i32, i32, i32) void) Subscription
```

### `IsPaintable`

GdkPaintable: an object that draws itself at any size and tells its users when it changes.

```foundation
contract IsPaintable
```

#### Methods

##### `AsPaintable`

GDK_PAINTABLE: the same live paintable as a plain GdkPaintable.

```foundation
fn AsPaintable(self) Paintable
```

##### `ComputeConcreteSize`

gdk_paintable_compute_concrete_size: width then height.

```foundation
fn ComputeConcreteSize(self, specifiedWidth f64, specifiedHeight f64, defaultWidth f64, defaultHeight f64) [2]f64
```

##### `GetCurrentImage`

```foundation
fn GetCurrentImage(self) Paintable
```

##### `GetFlags`

```foundation
fn GetFlags(self) u32
```

##### `GetIntrinsicAspectRatio`

```foundation
fn GetIntrinsicAspectRatio(self) f64
```

##### `GetIntrinsicHeight`

```foundation
fn GetIntrinsicHeight(self) i32
```

##### `GetIntrinsicWidth`

```foundation
fn GetIntrinsicWidth(self) i32
```

##### `InvalidateContents`

```foundation
fn InvalidateContents(self) void
```

##### `InvalidateSize`

```foundation
fn InvalidateSize(self) void
```

##### `OnInvalidateContents`

::invalidate-contents.

```foundation
fn OnInvalidateContents(self, $handler fn() void) Subscription
```

##### `OnInvalidateSize`

::invalidate-size.

```foundation
fn OnInvalidateSize(self, $handler fn() void) Subscription
```

##### `PaintableId`

```foundation
fn PaintableId(self) PaintableId
```

### `IsPicture`

The public GtkPicture methods.

```foundation
contract IsPicture
```

#### Methods

##### `GetAlternativeText`

gtk_picture_get_alternative_text.

```foundation
fn GetAlternativeText(self) String
```

##### `GetCanShrink`

gtk_picture_get_can_shrink.

```foundation
fn GetCanShrink(self) bool
```

##### `GetContentFit`

gtk_picture_get_content_fit.

```foundation
fn GetContentFit(self) ContentFit
```

##### `GetFile`

gtk_picture_get_file.

```foundation
fn GetFile(self) Option<String>
```

##### `GetIsolateContents`

gtk_picture_get_isolate_contents.

```foundation
fn GetIsolateContents(self) bool
```

##### `GetKeepAspectRatio`

gtk_picture_get_keep_aspect_ratio.

```foundation
fn GetKeepAspectRatio(self) bool
```

##### `GetPaintable`

gtk_picture_get_paintable.

```foundation
fn GetPaintable(self) Option<Paintable>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnNotifyContentFit`

notify::content-fit.

```foundation
fn OnNotifyContentFit(self, $handler fn() void) Subscription
```

##### `OnNotifyFile`

notify::file.

```foundation
fn OnNotifyFile(self, $handler fn() void) Subscription
```

##### `OnNotifyPaintable`

notify::paintable.

```foundation
fn OnNotifyPaintable(self, $handler fn() void) Subscription
```

##### `SetAlternativeText`

gtk_picture_set_alternative_text.

```foundation
fn SetAlternativeText(self, alternativeText String) void
```

##### `SetCanShrink`

gtk_picture_set_can_shrink.

```foundation
fn SetCanShrink(self, canShrink bool) void
```

##### `SetContentFit`

gtk_picture_set_content_fit.

```foundation
fn SetContentFit(self, contentFit ContentFit) void
```

##### `SetFile`

gtk_picture_set_file: a path or a resource:// location.

```foundation
fn SetFile(self, file String) void
```

##### `SetFilename`

gtk_picture_set_filename.

```foundation
fn SetFilename(self, filename String) void
```

##### `SetIsolateContents`

gtk_picture_set_isolate_contents.

```foundation
fn SetIsolateContents(self, isolateContents bool) void
```

##### `SetKeepAspectRatio`

gtk_picture_set_keep_aspect_ratio.

```foundation
fn SetKeepAspectRatio(self, keepAspectRatio bool) void
```

##### `SetPaintable`

gtk_picture_set_paintable.

```foundation
fn SetPaintable(self, paintable IsPaintable) void
```

##### `SetResource`

gtk_picture_set_resource.

```foundation
fn SetResource(self, resourcePath String) void
```

##### `UnsetAlternativeText`

gtk_picture_set_alternative_text (self, NULL).

```foundation
fn UnsetAlternativeText(self) void
```

##### `UnsetFile`

gtk_picture_set_file (self, NULL).

```foundation
fn UnsetFile(self) void
```

##### `UnsetPaintable`

gtk_picture_set_paintable (self, NULL).

```foundation
fn UnsetPaintable(self) void
```

### `IsPopover`

The GtkPopover methods; PopoverMenu shares them.

```foundation
contract IsPopover
```

#### Methods

##### `GetAutohide`

```foundation
fn GetAutohide(self) bool
```

##### `GetCascadePopdown`

```foundation
fn GetCascadePopdown(self) bool
```

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetHasArrow`

```foundation
fn GetHasArrow(self) bool
```

##### `GetMnemonicsVisible`

```foundation
fn GetMnemonicsVisible(self) bool
```

##### `GetOffset`

```foundation
fn GetOffset(self) PopoverGetOffsetResult
```

##### `GetPointingTo`

The pointing rectangle, falling back to the parent's bounds when none was set.

```foundation
fn GetPointingTo(self) Option<Rectangle>
```

##### `GetPosition`

```foundation
fn GetPosition(self) PositionType
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnClosed`

```foundation
fn OnClosed(self, $handler fn() void) Subscription
```

##### `Popdown`

```foundation
fn Popdown(self) void
```

##### `Popup`

```foundation
fn Popup(self) void
```

##### `Present`

```foundation
fn Present(self) void
```

##### `SetAutohide`

```foundation
fn SetAutohide(self, autohide bool) void
```

##### `SetCascadePopdown`

```foundation
fn SetCascadePopdown(self, cascadePopdown bool) void
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
```

##### `SetDefaultWidget`

```foundation
fn SetDefaultWidget(self, widget Widget) void
```

##### `SetHasArrow`

```foundation
fn SetHasArrow(self, hasArrow bool) void
```

##### `SetMnemonicsVisible`

```foundation
fn SetMnemonicsVisible(self, mnemonicsVisible bool) void
```

##### `SetOffset`

```foundation
fn SetOffset(self, xOffset i32, yOffset i32) void
```

##### `SetPointingTo`

```foundation
fn SetPointingTo(self, rect Option<Rectangle>) void
```

##### `SetPosition`

```foundation
fn SetPosition(self, position PositionType) void
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

##### `UnsetDefaultWidget`

```foundation
fn UnsetDefaultWidget(self) void
```

### `IsPopoverMenu`

GtkPopoverMenu.

```foundation
contract IsPopoverMenu
```

#### Methods

##### `AddChild`

gtk_popover_menu_add_child.

```foundation
fn AddChild(self, child Widget, id String) bool
```

##### `GetFlags`

gtk_popover_menu_get_flags.

```foundation
fn GetFlags(self) u32
```

##### `GetMenuModel`

gtk_popover_menu_get_menu_model.

```foundation
fn GetMenuModel(self) Option<MenuModel>
```

##### `GetVisibleSubmenu`

The "visible-submenu" property.

```foundation
fn GetVisibleSubmenu(self) String
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnNotifyVisibleSubmenu`

notify::visible-submenu.

```foundation
fn OnNotifyVisibleSubmenu(self, $handler fn() void) Subscription
```

##### `RemoveChild`

gtk_popover_menu_remove_child.

```foundation
fn RemoveChild(self, child Widget) bool
```

##### `SetFlags`

gtk_popover_menu_set_flags.

```foundation
fn SetFlags(self, flags u32) void
```

##### `SetMenuModel`

gtk_popover_menu_set_menu_model.

```foundation
fn SetMenuModel(self, model IsMenuModel) void
```

##### `SetVisibleSubmenu`

The "visible-submenu" property.

```foundation
fn SetVisibleSubmenu(self, name String) void
```

##### `UnsetMenuModel`

gtk_popover_menu_set_menu_model with no model.

```foundation
fn UnsetMenuModel(self) void
```

### `IsPopoverMenuBar`

GtkPopoverMenuBar.

```foundation
contract IsPopoverMenuBar
```

#### Methods

##### `AddChild`

gtk_popover_menu_bar_add_child.

```foundation
fn AddChild(self, child Widget, id String) bool
```

##### `GetMenuModel`

gtk_popover_menu_bar_get_menu_model.

```foundation
fn GetMenuModel(self) Option<MenuModel>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `RemoveChild`

gtk_popover_menu_bar_remove_child.

```foundation
fn RemoveChild(self, child Widget) bool
```

##### `SetMenuModel`

gtk_popover_menu_bar_set_menu_model.

```foundation
fn SetMenuModel(self, model IsMenuModel) void
```

##### `UnsetMenuModel`

gtk_popover_menu_bar_set_menu_model with no model.

```foundation
fn UnsetMenuModel(self) void
```

### `IsProgressBar`

The GtkProgressBar methods.

```foundation
contract IsProgressBar
```

#### Methods

##### `GetEllipsize`

```foundation
fn GetEllipsize(self) EllipsizeMode
```

##### `GetFraction`

```foundation
fn GetFraction(self) f64
```

##### `GetInverted`

```foundation
fn GetInverted(self) bool
```

##### `GetPulseStep`

```foundation
fn GetPulseStep(self) f64
```

##### `GetShowText`

```foundation
fn GetShowText(self) bool
```

##### `GetText`

```foundation
fn GetText(self) String
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `Pulse`

gtk_progress_bar_pulse: activity mode, and the pulse time recorded.

```foundation
fn Pulse(self) void
```

##### `SetEllipsize`

gtk_progress_bar_set_ellipsize: kept on the bar and given to its text label.

```foundation
fn SetEllipsize(self, mode EllipsizeMode) void
```

##### `SetFraction`

gtk_progress_bar_set_fraction: the bar leaves activity mode.

```foundation
fn SetFraction(self, fraction f64) void
```

##### `SetInverted`

gtk_progress_bar_set_inverted.

```foundation
fn SetInverted(self, inverted bool) void
```

##### `SetPulseStep`

```foundation
fn SetPulseStep(self, fraction f64) void
```

##### `SetShowText`

gtk_progress_bar_set_show_text: a "text" label goes first in the bar.

```foundation
fn SetShowText(self, showText bool) void
```

##### `SetText`

gtk_progress_bar_set_text.

```foundation
fn SetText(self, textValue String) void
```

### `IsRange`

The GtkRange methods; Scale, and every widget built on a range, share them.

```foundation
contract IsRange
```

#### Methods

##### `GetAdjustment`

gtk_range_get_adjustment.

```foundation
fn GetAdjustment(self) Adjustment
```

##### `GetFillLevel`

```foundation
fn GetFillLevel(self) f64
```

##### `GetFlippable`

```foundation
fn GetFlippable(self) bool
```

##### `GetInverted`

```foundation
fn GetInverted(self) bool
```

##### `GetRangeRect`

gtk_range_get_range_rect: the trough's bounds in the range.

```foundation
fn GetRangeRect(self) Rectangle
```

##### `GetRestrictToFillLevel`

```foundation
fn GetRestrictToFillLevel(self) bool
```

##### `GetRoundDigits`

```foundation
fn GetRoundDigits(self) i32
```

##### `GetShowFillLevel`

```foundation
fn GetShowFillLevel(self) bool
```

##### `GetSliderRange`

gtk_range_get_slider_range.

```foundation
fn GetSliderRange(self) RangeGetSliderRangeResult
```

##### `GetSliderSizeFixed`

```foundation
fn GetSliderSizeFixed(self) bool
```

##### `GetValue`

```foundation
fn GetValue(self) f64
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnChangeValue`

::change-value: a handler returning true stops the value from changing.

```foundation
fn OnChangeValue(self, $handler fn(ScrollType, f64) bool) Subscription
```

##### `OnValueChanged`

::value-changed.

```foundation
fn OnValueChanged(self, $handler fn() void) Subscription
```

##### `SetAdjustment`

gtk_range_set_adjustment.

```foundation
fn SetAdjustment(self, adjustment Adjustment) void
```

##### `SetFillLevel`

gtk_range_set_fill_level: a restricted value follows the new level.

```foundation
fn SetFillLevel(self, fillLevel f64) void
```

##### `SetFlippable`

gtk_range_set_flippable.

```foundation
fn SetFlippable(self, flippable bool) void
```

##### `SetIncrements`

gtk_range_set_increments.

```foundation
fn SetIncrements(self, step f64, page f64) void
```

##### `SetInverted`

gtk_range_set_inverted, with GtkScale's resort of its marks on notify::inverted.

```foundation
fn SetInverted(self, setting bool) void
```

##### `SetRange`

gtk_range_set_range: the value is first held to the fill level.

```foundation
fn SetRange(self, min f64, max f64) void
```

##### `SetRestrictToFillLevel`

gtk_range_set_restrict_to_fill_level.

```foundation
fn SetRestrictToFillLevel(self, restrictToFillLevel bool) void
```

##### `SetRoundDigits`

gtk_range_set_round_digits.

```foundation
fn SetRoundDigits(self, roundDigits i32) void
```

##### `SetShowFillLevel`

gtk_range_set_show_fill_level: the fill gizmo comes first in the trough.

```foundation
fn SetShowFillLevel(self, showFillLevel bool) void
```

##### `SetSliderSizeFixed`

gtk_range_set_slider_size_fixed.

```foundation
fn SetSliderSizeFixed(self, sizeFixed bool) void
```

##### `SetValue`

```foundation
fn SetValue(self, valueValue f64) void
```

### `IsScale`

The GtkScale methods.

```foundation
contract IsScale
```

#### Methods

##### `AddMark`

gtk_scale_add_mark.

```foundation
fn AddMark(self, value f64, position PositionType, markup Option<String>) void
```

##### `ClearMarks`

gtk_scale_clear_marks.

```foundation
fn ClearMarks(self) void
```

##### `GetDigits`

```foundation
fn GetDigits(self) i32
```

##### `GetDrawValue`

```foundation
fn GetDrawValue(self) bool
```

##### `GetHasOrigin`

```foundation
fn GetHasOrigin(self) bool
```

##### `GetLayoutOffsets`

gtk_scale_get_layout_offsets: the value label's position in the scale.

```foundation
fn GetLayoutOffsets(self) ScaleGetLayoutOffsetsResult
```

##### `GetValuePos`

```foundation
fn GetValuePos(self) PositionType
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetDigits`

gtk_scale_set_digits.

```foundation
fn SetDigits(self, digits i32) void
```

##### `SetDrawValue`

gtk_scale_set_draw_value: a "value" label goes first in the scale.

```foundation
fn SetDrawValue(self, drawValue bool) void
```

##### `SetFormatValueFunc`

gtk_scale_set_format_value_func: a function formats the drawn value.

```foundation
fn SetFormatValueFunc(self, $format fn(f64) String) void
```

##### `SetHasOrigin`

gtk_scale_set_has_origin.

```foundation
fn SetHasOrigin(self, hasOrigin bool) void
```

##### `SetValuePos`

gtk_scale_set_value_pos.

```foundation
fn SetValuePos(self, pos PositionType) void
```

### `IsScaleButton`

The GtkScaleButton methods.

```foundation
contract IsScaleButton
```

#### Methods

##### `GetActive`

gtk_scale_button_get_active.

```foundation
fn GetActive(self) bool
```

##### `GetAdjustment`

gtk_scale_button_get_adjustment.

```foundation
fn GetAdjustment(self) Adjustment
```

##### `GetHasFrame`

gtk_scale_button_get_has_frame.

```foundation
fn GetHasFrame(self) bool
```

##### `GetMinusButton`

gtk_scale_button_get_minus_button.

```foundation
fn GetMinusButton(self) Button
```

##### `GetPlusButton`

gtk_scale_button_get_plus_button.

```foundation
fn GetPlusButton(self) Button
```

##### `GetPopup`

gtk_scale_button_get_popup.

```foundation
fn GetPopup(self) Popover
```

##### `GetValue`

gtk_scale_button_get_value.

```foundation
fn GetValue(self) f64
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnPopdown`

::popdown, before the class handler hides the dock.

```foundation
fn OnPopdown(self, $handler fn() void) Subscription
```

##### `OnPopup`

::popup, before the class handler shows the dock.

```foundation
fn OnPopup(self, $handler fn() void) Subscription
```

##### `OnValueChanged`

::value-changed with the new value.

```foundation
fn OnValueChanged(self, $handler fn(f64) void) Subscription
```

##### `Popdown`

Emits ::popdown.

```foundation
fn Popdown(self) void
```

##### `Popup`

Emits ::popup.

```foundation
fn Popup(self) void
```

##### `SetAdjustment`

gtk_scale_button_set_adjustment.

```foundation
fn SetAdjustment(self, adjustment Option<Adjustment>) void
```

##### `SetHasFrame`

gtk_scale_button_set_has_frame.

```foundation
fn SetHasFrame(self, hasFrame bool) void
```

##### `SetIcons`

gtk_scale_button_set_icons.

```foundation
fn SetIcons(self, icons [String]) void
```

##### `SetValue`

gtk_scale_button_set_value.

```foundation
fn SetValue(self, valueValue f64) void
```

### `IsScrollInfo`

gtk_scroll_info_compute_for_orientation's two switches.

```foundation
contract IsScrollInfo
```

#### Methods

##### `GetEnableHorizontal`

gtk_scroll_info_get_enable_horizontal.

```foundation
fn GetEnableHorizontal(self) bool
```

##### `GetEnableVertical`

gtk_scroll_info_get_enable_vertical.

```foundation
fn GetEnableVertical(self) bool
```

##### `ScrollInfoAxes`

```foundation
fn ScrollInfoAxes(self) [2]bool
```

### `IsScrollable`

GtkScrollable.

```foundation
contract IsScrollable
```

#### Methods

##### `GetBorder`

```foundation
fn GetBorder(self) Option<Border>
```

##### `GetHadjustment`

```foundation
fn GetHadjustment(self) Option<Adjustment>
```

##### `GetHscrollPolicy`

```foundation
fn GetHscrollPolicy(self) ScrollablePolicy
```

##### `GetVadjustment`

```foundation
fn GetVadjustment(self) Option<Adjustment>
```

##### `GetVscrollPolicy`

```foundation
fn GetVscrollPolicy(self) ScrollablePolicy
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetHadjustment`

```foundation
fn SetHadjustment(self, adjustment Adjustment) void
```

##### `SetHscrollPolicy`

```foundation
fn SetHscrollPolicy(self, policy ScrollablePolicy) void
```

##### `SetVadjustment`

```foundation
fn SetVadjustment(self, adjustment Adjustment) void
```

##### `SetVscrollPolicy`

```foundation
fn SetVscrollPolicy(self, policy ScrollablePolicy) void
```

##### `UnsetHadjustment`

```foundation
fn UnsetHadjustment(self) void
```

##### `UnsetVadjustment`

```foundation
fn UnsetVadjustment(self) void
```

### `IsSelectionModel`

```foundation
contract IsSelectionModel
```

Extends: `IsListModel`.

#### Methods

##### `AsSelectionModel`

The model as a plain GtkSelectionModel handle.

```foundation
fn AsSelectionModel(self) SelectionModel
```

##### `GetSelection`

gtk_selection_model_get_selection.

```foundation
fn GetSelection(self) Bitset
```

##### `GetSelectionInRange`

gtk_selection_model_get_selection_in_range.

```foundation
fn GetSelectionInRange(self, position u32, nItems u32) Bitset
```

##### `IsSelected`

gtk_selection_model_is_selected.

```foundation
fn IsSelected(self, position u32) bool
```

##### `OnSelectionChanged`

GtkSelectionModel::selection-changed.

```foundation
fn OnSelectionChanged(self, $handler fn(u32, u32) void) Subscription
```

##### `SelectAll`

gtk_selection_model_select_all.

```foundation
fn SelectAll(self) bool
```

##### `SelectItem`

gtk_selection_model_select_item.

```foundation
fn SelectItem(self, position u32, unselectRest bool) bool
```

##### `SelectRange`

gtk_selection_model_select_range.

```foundation
fn SelectRange(self, position u32, nItems u32, unselectRest bool) bool
```

##### `SelectionChanged`

gtk_selection_model_selection_changed.

```foundation
fn SelectionChanged(self, position u32, nItems u32) void
```

##### `SetSelection`

gtk_selection_model_set_selection.

```foundation
fn SetSelection(self, selected IsBitset, mask IsBitset) bool
```

##### `UnselectAll`

gtk_selection_model_unselect_all.

```foundation
fn UnselectAll(self) bool
```

##### `UnselectItem`

gtk_selection_model_unselect_item.

```foundation
fn UnselectItem(self, position u32) bool
```

##### `UnselectRange`

gtk_selection_model_unselect_range.

```foundation
fn UnselectRange(self, position u32, nItems u32) bool
```

### `IsShortcut`

The GtkShortcut methods.

```foundation
contract IsShortcut
```

#### Methods

##### `GetAction`

gtk_shortcut_get_action.

```foundation
fn GetAction(self) Option<ShortcutAction>
```

##### `GetTrigger`

gtk_shortcut_get_trigger.

```foundation
fn GetTrigger(self) Option<ShortcutTrigger>
```

##### `SetAction`

gtk_shortcut_set_action.

```foundation
fn SetAction(self, actionValue IsShortcutAction) void
```

##### `SetTrigger`

gtk_shortcut_set_trigger.

```foundation
fn SetTrigger(self, trigger IsShortcutTrigger) void
```

##### `ShortcutHandle`

```foundation
fn ShortcutHandle(self) u32
```

##### `UnsetAction`

gtk_shortcut_set_action with NULL: the nothing action.

```foundation
fn UnsetAction(self) void
```

##### `UnsetTrigger`

gtk_shortcut_set_trigger with NULL: the never trigger.

```foundation
fn UnsetTrigger(self) void
```

### `IsShortcutAction`

The GtkShortcutAction methods.

```foundation
contract IsShortcutAction
```

#### Methods

##### `ShortcutActionHandle`

```foundation
fn ShortcutActionHandle(self) u32
```

##### `ToString`

gtk_shortcut_action_to_string.

```foundation
fn ToString(self) String
```

### `IsShortcutController`

The GtkShortcutController methods.

```foundation
contract IsShortcutController
```

#### Methods

##### `AddShortcut`

gtk_shortcut_controller_add_shortcut.

```foundation
fn AddShortcut(self, shortcut IsShortcut) void
```

##### `ControllerId`

```foundation
fn ControllerId(self) ControllerId
```

##### `GetMnemonicsModifiers`

gtk_shortcut_controller_get_mnemonics_modifiers.

```foundation
fn GetMnemonicsModifiers(self) u32
```

##### `GetScope`

gtk_shortcut_controller_get_scope.

```foundation
fn GetScope(self) ShortcutScope
```

##### `RemoveShortcut`

gtk_shortcut_controller_remove_shortcut.

```foundation
fn RemoveShortcut(self, shortcut IsShortcut) void
```

##### `SetMnemonicsModifiers`

gtk_shortcut_controller_set_mnemonics_modifiers.

```foundation
fn SetMnemonicsModifiers(self, modifiers u32) void
```

##### `SetScope`

gtk_shortcut_controller_set_scope: a rooted controller moves between managers.

```foundation
fn SetScope(self, scope ShortcutScope) void
```

### `IsShortcutTrigger`

The GtkShortcutTrigger methods.

```foundation
contract IsShortcutTrigger
```

#### Methods

##### `Compare`

gtk_shortcut_trigger_compare.

```foundation
fn Compare(self, trigger2 IsShortcutTrigger) i32
```

##### `Equal`

gtk_shortcut_trigger_equal.

```foundation
fn Equal(self, trigger2 IsShortcutTrigger) bool
```

##### `Hash`

gtk_shortcut_trigger_hash.

```foundation
fn Hash(self) u32
```

##### `ToLabel`

gtk_shortcut_trigger_to_label.

```foundation
fn ToLabel(self, displayValue Display) String
```

##### `ToString`

gtk_shortcut_trigger_to_string.

```foundation
fn ToString(self) String
```

##### `Trigger`

gtk_shortcut_trigger_trigger.

```foundation
fn Trigger(self, event KeyEvent, enableMnemonics bool) KeyMatch
```

##### `TriggerHandle`

```foundation
fn TriggerHandle(self) u32
```

### `IsSorter`

The GtkSorter methods.

```foundation
contract IsSorter
```

#### Methods

##### `Changed`

gtk_sorter_changed.

```foundation
fn Changed(self, change SorterChange) void
```

##### `Compare`

gtk_sorter_compare.

```foundation
fn Compare(self, item1 ModelItem, item2 ModelItem) Ordering
```

##### `GetOrder`

gtk_sorter_get_order.

```foundation
fn GetOrder(self) SorterOrder
```

##### `OnChanged`

GtkSorter::changed.

```foundation
fn OnChanged(self, $handler fn(SorterChange) void) Subscription
```

##### `SorterHandle`

```foundation
fn SorterHandle(self) WidgetId
```

### `IsSpinner`

The GtkSpinner methods.

```foundation
contract IsSpinner
```

#### Methods

##### `GetSpinning`

```foundation
fn GetSpinning(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetSpinning`

gtk_spinner_set_spinning.

```foundation
fn SetSpinning(self, spinning bool) void
```

##### `Start`

gtk_spinner_start.

```foundation
fn Start(self) void
```

##### `Stop`

gtk_spinner_stop.

```foundation
fn Stop(self) void
```

### `IsStackSwitcher`

```foundation
contract IsStackSwitcher
```

#### Methods

##### `GetStack`

gtk_stack_switcher_get_stack.

```foundation
fn GetStack(self) Option<Stack>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnNotifyStack`

notify::stack.

```foundation
fn OnNotifyStack(self, $handler fn() void) Subscription
```

##### `SetStack`

gtk_stack_switcher_set_stack.

```foundation
fn SetStack(self, stack Option<Stack>) void
```

### `IsTextChildAnchor`

GtkTextChildAnchor as a contract.

```foundation
contract IsTextChildAnchor
```

#### Methods

##### `Anchor`

```foundation
fn Anchor(self) TextChildAnchor
```

##### `GetDeleted`

gtk_text_child_anchor_get_deleted.

```foundation
fn GetDeleted(self) bool
```

##### `GetWidgets`

gtk_text_child_anchor_get_widgets.

```foundation
fn GetWidgets(self) own collections.List<WidgetRef>
```

### `IsTextView`

GtkTextView as a contract.

```foundation
contract IsTextView
```

Extends: `IsScrollable`.

### `IsVideo`

The public GtkVideo methods.

```foundation
contract IsVideo
```

#### Methods

##### `GetAutoplay`

gtk_video_get_autoplay.

```foundation
fn GetAutoplay(self) bool
```

##### `GetFile`

gtk_video_get_file.

```foundation
fn GetFile(self) Option<String>
```

##### `GetGraphicsOffload`

gtk_video_get_graphics_offload.

```foundation
fn GetGraphicsOffload(self) GraphicsOffloadEnabled
```

##### `GetLoop`

gtk_video_get_loop.

```foundation
fn GetLoop(self) bool
```

##### `GetMediaStream`

gtk_video_get_media_stream.

```foundation
fn GetMediaStream(self) Option<MediaStream>
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `OnNotifyMediaStream`

notify::media-stream.

```foundation
fn OnNotifyMediaStream(self, $handler fn() void) Subscription
```

##### `SetAutoplay`

gtk_video_set_autoplay.

```foundation
fn SetAutoplay(self, autoplay bool) void
```

##### `SetFile`

gtk_video_set_file: a path or a resource:// location.

```foundation
fn SetFile(self, file String) void
```

##### `SetFilename`

gtk_video_set_filename.

```foundation
fn SetFilename(self, filename String) void
```

##### `SetGraphicsOffload`

gtk_video_set_graphics_offload.

```foundation
fn SetGraphicsOffload(self, enabled GraphicsOffloadEnabled) void
```

##### `SetLoop`

gtk_video_set_loop.

```foundation
fn SetLoop(self, loop bool) void
```

##### `SetMediaStream`

gtk_video_set_media_stream.

```foundation
fn SetMediaStream(self, stream IsMediaStream) void
```

##### `SetResource`

gtk_video_set_resource.

```foundation
fn SetResource(self, resourcePath String) void
```

##### `UnsetFile`

gtk_video_set_file (self, NULL).

```foundation
fn UnsetFile(self) void
```

##### `UnsetMediaStream`

gtk_video_set_media_stream (self, NULL).

```foundation
fn UnsetMediaStream(self) void
```

### `IsWidgetPaintable`

GtkWidgetPaintable.

```foundation
contract IsWidgetPaintable
```

#### Methods

##### `GetWidget`

gtk_widget_paintable_get_widget.

```foundation
fn GetWidget(self) Option<WidgetRef>
```

##### `OnNotifyWidget`

notify::widget.

```foundation
fn OnNotifyWidget(self, $handler fn() void) Subscription
```

##### `PaintableId`

```foundation
fn PaintableId(self) PaintableId
```

##### `SetWidget`

gtk_widget_paintable_set_widget.

```foundation
fn SetWidget(self, widget Widget) void
```

##### `UnsetWidget`

gtk_widget_paintable_set_widget (self, NULL).

```foundation
fn UnsetWidget(self) void
```

### `IsWindow`

The GtkWindow methods, shared by every toplevel.

```foundation
contract IsWindow
```

Extends: `Widget`.

#### Methods

##### `AsApplicationWindow`

GTK_APPLICATION_WINDOW: the window as an application window, when it is one.

```foundation
fn AsApplicationWindow(self) Option<ApplicationWindow>
```

##### `BeginMove`

gtk_window_begin_move_drag: the toplevel moves with the serial of the last press.

```foundation
fn BeginMove(self, seat Seat, button u32, x f64, y f64, timestamp u32) void
```

##### `Close`

gtk_window_close.

```foundation
fn Close(self) void
```

##### `Destroy`

gtk_window_destroy.

```foundation
fn Destroy(self) void
```

##### `Fullscreen`

```foundation
fn Fullscreen(self) void
```

##### `FullscreenOnMonitor`

gtk_window_fullscreen_on_monitor.

```foundation
fn FullscreenOnMonitor(self, monitor Monitor) void
```

##### `GetApplication`

gtk_window_get_application.

```foundation
fn GetApplication(self) Option<Application>
```

##### `GetChild`

```foundation
fn GetChild(self) Option<WidgetRef>
```

##### `GetDecorated`

```foundation
fn GetDecorated(self) bool
```

##### `GetDefaultHeight`

```foundation
fn GetDefaultHeight(self) i32
```

##### `GetDefaultSize`

gtk_window_get_default_size: the default size set on the window, 0 when unset.

```foundation
fn GetDefaultSize(self) WindowGetDefaultSizeResult
```

##### `GetDefaultWidget`

gtk_window_get_default_widget.

```foundation
fn GetDefaultWidget(self) Option<WidgetRef>
```

##### `GetDefaultWidth`

```foundation
fn GetDefaultWidth(self) i32
```

##### `GetDeletable`

gtk_window_get_deletable.

```foundation
fn GetDeletable(self) bool
```

##### `GetDestroyWithParent`

gtk_window_get_destroy_with_parent.

```foundation
fn GetDestroyWithParent(self) bool
```

##### `GetFocus`

The widget that has the window's focus.

```foundation
fn GetFocus(self) Option<WidgetRef>
```

##### `GetFocusVisible`

```foundation
fn GetFocusVisible(self) bool
```

##### `GetGravity`

gtk_window_get_gravity.

```foundation
fn GetGravity(self) WindowGravity
```

##### `GetGroup`

gtk_window_get_group.

```foundation
fn GetGroup(self) WindowGroup
```

##### `GetHandleMenubarAccel`

gtk_window_get_handle_menubar_accel.

```foundation
fn GetHandleMenubarAccel(self) bool
```

##### `GetHideOnClose`

```foundation
fn GetHideOnClose(self) bool
```

##### `GetIconName`

gtk_window_get_icon_name.

```foundation
fn GetIconName(self) String
```

##### `GetMnemonicsVisible`

gtk_window_get_mnemonics_visible.

```foundation
fn GetMnemonicsVisible(self) bool
```

##### `GetModal`

```foundation
fn GetModal(self) bool
```

##### `GetMonitor`

The monitor the window's surface is on: the last output it entered, else the first monitor.

```foundation
fn GetMonitor(self) Option<Monitor>
```

##### `GetRenderer`

gtk_native_get_renderer.

```foundation
fn GetRenderer(self) Option<Renderer>
```

##### `GetResizable`

```foundation
fn GetResizable(self) bool
```

##### `GetTitle`

```foundation
fn GetTitle(self) String
```

##### `GetTitlebar`

```foundation
fn GetTitlebar(self) Option<WidgetRef>
```

##### `GetTransientFor`

gtk_window_get_transient_for.

```foundation
fn GetTransientFor(self) Option<Window>
```

##### `HasGroup`

gtk_window_has_group.

```foundation
fn HasGroup(self) bool
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `IsActive`

```foundation
fn IsActive(self) bool
```

##### `IsFullscreen`

```foundation
fn IsFullscreen(self) bool
```

##### `IsMaximized`

```foundation
fn IsMaximized(self) bool
```

##### `IsSuspended`

```foundation
fn IsSuspended(self) bool
```

##### `Maximize`

```foundation
fn Maximize(self) void
```

##### `Minimize`

```foundation
fn Minimize(self) void
```

##### `OnCloseRequest`

::close-request: a handler returning true keeps the window open.

```foundation
fn OnCloseRequest(self, $handler fn() bool) Subscription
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

##### `Present`

```foundation
fn Present(self) void
```

##### `RenderTexture`

```foundation
fn RenderTexture(self) Option<Texture>
```

##### `ReserveStartEdge`

singularity_window_reserve_start_edge: reserves the start edge of an Android toplevel; false on Wayland.

```foundation
fn ReserveStartEdge(self, reserved bool) bool
```

##### `RootGetFocus`

```foundation
fn RootGetFocus(self) Option<WidgetRef>
```

##### `RootSetFocus`

```foundation
fn RootSetFocus(self, focus Widget) void
```

##### `SetApplication`

gtk_window_set_application.

```foundation
fn SetApplication(self, application IsApplication) void
```

##### `SetBorderWidget`

_sit_window_set_border_widget: the widget whose border box is the visible frame, for the
resize edges and the input region.

```foundation
fn SetBorderWidget(self, widget Widget) bool
```

##### `SetChild`

```foundation
fn SetChild(self, child Widget) void
```

##### `SetDecorated`

```foundation
fn SetDecorated(self, setting bool) void
```

##### `SetDefaultSize`

```foundation
fn SetDefaultSize(self, width i32, height i32) void
```

##### `SetDefaultWidget`

gtk_window_set_default_widget.

```foundation
fn SetDefaultWidget(self, widget Widget) void
```

##### `SetDeletable`

gtk_window_set_deletable.

```foundation
fn SetDeletable(self, setting bool) void
```

##### `SetDestroyWithParent`

gtk_window_set_destroy_with_parent.

```foundation
fn SetDestroyWithParent(self, setting bool) void
```

##### `SetDisplay`

gtk_window_set_display.

```foundation
fn SetDisplay(self, display Display) void
```

##### `SetFocus`

Gives focus to focus, as GrabFocus does.

```foundation
fn SetFocus(self, focus Widget) void
```

##### `SetFocusVisible`

```foundation
fn SetFocusVisible(self, setting bool) void
```

##### `SetGravity`

gtk_window_set_gravity.

```foundation
fn SetGravity(self, gravity WindowGravity) void
```

##### `SetHandleMenubarAccel`

gtk_window_set_handle_menubar_accel.

```foundation
fn SetHandleMenubarAccel(self, enabled bool) void
```

##### `SetHideOnClose`

```foundation
fn SetHideOnClose(self, setting bool) void
```

##### `SetIconName`

gtk_window_set_icon_name.

```foundation
fn SetIconName(self, name String) void
```

##### `SetMnemonicsVisible`

gtk_window_set_mnemonics_visible.

```foundation
fn SetMnemonicsVisible(self, visible bool) void
```

##### `SetModal`

```foundation
fn SetModal(self, setting bool) void
```

##### `SetResizable`

```foundation
fn SetResizable(self, setting bool) void
```

##### `SetStartupId`

gtk_window_set_startup_id.

```foundation
fn SetStartupId(self, startupId String) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, title String) void
```

##### `SetTitlebar`

```foundation
fn SetTitlebar(self, titlebar Widget) void
```

##### `SetTransientFor`

gtk_window_set_transient_for.

```foundation
fn SetTransientFor(self, parent IsWindow) void
```

##### `SyncSystemBars`

singularity_window_sync_system_bars: tints the system bars of an Android toplevel; false on Wayland, which has
none.

```foundation
fn SyncSystemBars(self) bool
```

##### `Unfullscreen`

```foundation
fn Unfullscreen(self) void
```

##### `Unmaximize`

```foundation
fn Unmaximize(self) void
```

##### `Unminimize`

gtk_window_unminimize.

```foundation
fn Unminimize(self) void
```

##### `UnsetApplication`

gtk_window_set_application with NULL.

```foundation
fn UnsetApplication(self) void
```

##### `UnsetBorderWidget`

```foundation
fn UnsetBorderWidget(self) bool
```

##### `UnsetChild`

```foundation
fn UnsetChild(self) void
```

##### `UnsetDefaultWidget`

gtk_window_set_default_widget with no widget.

```foundation
fn UnsetDefaultWidget(self) void
```

##### `UnsetFocus`

```foundation
fn UnsetFocus(self) void
```

##### `UnsetRootFocus`

```foundation
fn UnsetRootFocus(self) void
```

##### `UnsetStartupId`

gtk_window_set_startup_id with no ID.

```foundation
fn UnsetStartupId(self) void
```

##### `UnsetTitlebar`

```foundation
fn UnsetTitlebar(self) void
```

##### `UnsetTransientFor`

gtk_window_set_transient_for with no parent.

```foundation
fn UnsetTransientFor(self) void
```

##### `UnsetWindowFocus`

```foundation
fn UnsetWindowFocus(self) void
```

##### `WindowGetFocus`

```foundation
fn WindowGetFocus(self) Option<WidgetRef>
```

##### `WindowSetFocus`

```foundation
fn WindowSetFocus(self, focus Widget) void
```

### `IsWindowControls`

```foundation
contract IsWindowControls
```

#### Methods

##### `GetDecorationLayout`

gtk_window_controls_get_decoration_layout.

```foundation
fn GetDecorationLayout(self) Option<String>
```

##### `GetEmpty`

gtk_window_controls_get_empty.

```foundation
fn GetEmpty(self) bool
```

##### `GetSide`

gtk_window_controls_get_side.

```foundation
fn GetSide(self) PackType
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetDecorationLayout`

gtk_window_controls_set_decoration_layout; none follows gtk-decoration-layout.

```foundation
fn SetDecorationLayout(self, layout Option<String>) void
```

##### `SetSide`

gtk_window_controls_set_side.

```foundation
fn SetSide(self, side PackType) void
```

### `MediaStreamImplementation`

The class vfuncs of GtkMediaStream and GtkMediaFile a stream implementation overrides; the
defaults are the ones the base classes install.

```foundation
contract MediaStreamImplementation
```

#### Methods

##### `Close`

GtkMediaFileClass.close.

```foundation
fn Close(&self, stream MediaStream) void
```

##### `Open`

GtkMediaFileClass.open.

```foundation
fn Open(&self, stream MediaStream) void
```

##### `Pause`

GtkMediaStreamClass.pause.

```foundation
fn Pause(&self, stream MediaStream) void
```

##### `Play`

GtkMediaStreamClass.play.

```foundation
fn Play(&self, stream MediaStream) bool
```

##### `Realize`

GtkMediaStreamClass.realize.

```foundation
fn Realize(&self, stream MediaStream, surface WidgetRef) void
```

##### `Seek`

GtkMediaStreamClass.seek.

```foundation
fn Seek(&self, stream MediaStream, timestamp i64) void
```

##### `Timeout`

A timer the implementation armed through ScheduleBackendTimeout ran out.

```foundation
fn Timeout(&self, stream MediaStream) bool
```

##### `Unrealize`

GtkMediaStreamClass.unrealize.

```foundation
fn Unrealize(&self, stream MediaStream, surface WidgetRef) void
```

##### `UpdateAudio`

GtkMediaStreamClass.update_audio.

```foundation
fn UpdateAudio(&self, stream MediaStream, muted bool, volume f64) void
```

### `Orientable`

```foundation
contract Orientable
```

#### Methods

##### `GetOrientation`

```foundation
fn GetOrientation(self) Orientation
```

##### `Id`

```foundation
fn Id(self) WidgetId
```

##### `SetOrientation`

```foundation
fn SetOrientation(self, orientation Orientation) void
```

