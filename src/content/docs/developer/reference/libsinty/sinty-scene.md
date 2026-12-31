---
title: sinty.scene
description: Public Foundation API of sinty.scene, generated from the .fn sources.
sidebar:
  order: 46
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/scene).

## Types

### `Batch`

```foundation
struct Batch
```

Implements: `cells.Handle<Batch>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) Batch
```

##### `Data`

```foundation
fn Data(self) samples.Singles
```

##### `Depth`

```foundation
fn Depth(self) bool
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Prim`

```foundation
fn Prim(self) i32
```

##### `Push`

```foundation
fn Push(self, p Vec3, c sit.Rgba) void
```

##### `Same`

```foundation
fn Same(self, other Batch) bool
```

##### `SetData`

```foundation
fn SetData(self, value samples.Singles) void
```

##### `SetDepth`

```foundation
fn SetDepth(self, value bool) void
```

##### `SetPrim`

```foundation
fn SetPrim(self, value i32) void
```

##### `SetSize`

```foundation
fn SetSize(self, value f64) void
```

##### `SetUsed`

```foundation
fn SetUsed(self, value i32) void
```

##### `Size`

```foundation
fn Size(self) f64
```

##### `Used`

```foundation
fn Used(self) i32
```

### `Camera`

```foundation
struct Camera
```

Implements: `cells.Handle<Camera>`.

#### Methods

##### `Basis`

```foundation
fn Basis(self, &right Vec3, &up Vec3, &forward Vec3) void
```

##### `Blend`

```foundation
fn Blend(self, to Camera, t f64) Camera
```

##### `Clone`

```foundation
fn Clone(self) Camera
```

##### `Copy`

```foundation
fn Copy(self) Camera
```

##### `Distance`

```foundation
fn Distance(self) f64
```

##### `Eye`

```foundation
fn Eye(self) Vec3
```

##### `Fov`

```foundation
fn Fov(self) f64
```

##### `Frame`

```foundation
fn Frame(self, min Vec3, max Vec3) void
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Pitch`

```foundation
fn Pitch(self) f64
```

##### `Project`

```foundation
fn Project(self, p Vec3, width i32, height i32, &sx f64, &sy f64, &depth f64) bool
```

##### `Ray`

```foundation
fn Ray(self, x f64, y f64, width i32, height i32) Ray
```

##### `Same`

```foundation
fn Same(self, other Camera) bool
```

##### `SetDistance`

```foundation
fn SetDistance(self, value f64) void
```

##### `SetFov`

```foundation
fn SetFov(self, value f64) void
```

##### `SetPitch`

```foundation
fn SetPitch(self, value f64) void
```

##### `SetTarget`

```foundation
fn SetTarget(self, value Vec3) void
```

##### `SetYaw`

```foundation
fn SetYaw(self, value f64) void
```

##### `Target`

```foundation
fn Target(self) Vec3
```

##### `UnitsPerPixel`

```foundation
fn UnitsPerPixel(self, at Vec3, height i32) f64
```

##### `Yaw`

```foundation
fn Yaw(self) f64
```

### `Gpu`

```foundation
struct Gpu
```

Implements: `cells.Handle<Gpu>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) Gpu
```

##### `GeometrySerial`

```foundation
fn GeometrySerial(self) u32
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IdValue`

```foundation
fn IdValue(self) i32
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `PositionSerial`

```foundation
fn PositionSerial(self) u32
```

##### `Same`

```foundation
fn Same(self, other Gpu) bool
```

##### `Seen`

```foundation
fn Seen(self) u32
```

##### `SetGeometrySerial`

```foundation
fn SetGeometrySerial(self, value u32) void
```

##### `SetIdValue`

```foundation
fn SetIdValue(self, value i32) void
```

##### `SetPositionSerial`

```foundation
fn SetPositionSerial(self, value u32) void
```

##### `SetSeen`

```foundation
fn SetSeen(self, value u32) void
```

### `Hit`

```foundation
struct Hit
```

#### Fields

##### `Mesh`

```foundation
Mesh Mesh
```

##### `Triangle`

```foundation
Triangle i32
```

##### `Distance`

```foundation
Distance f64
```

##### `U`

```foundation
U f64
```

##### `V`

```foundation
V f64
```

##### `Point`

```foundation
Point Vec3
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Hit
```

##### `NearestVertex`

```foundation
fn NearestVertex(self) i32
```

### `Material`

```foundation
struct Material
```

Implements: `cells.Handle<Material>`.

#### Methods

##### `BackColor`

```foundation
fn BackColor(self) Option<sit.Rgba>
```

##### `CastShadow`

```foundation
fn CastShadow(self) bool
```

##### `Clearcoat`

```foundation
fn Clearcoat(self) f64
```

##### `Clone`

```foundation
fn Clone(self) Material
```

##### `Color`

```foundation
fn Color(self) sit.Rgba
```

##### `Copy`

```foundation
fn Copy(self) Material
```

##### `DoubleSided`

```foundation
fn DoubleSided(self) bool
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Metallic`

```foundation
fn Metallic(self) f64
```

##### `Roughness`

```foundation
fn Roughness(self) f64
```

##### `Same`

```foundation
fn Same(self, other Material) bool
```

##### `SetBackColor`

```foundation
fn SetBackColor(self, value Option<sit.Rgba>) void
```

##### `SetCastShadow`

```foundation
fn SetCastShadow(self, value bool) void
```

##### `SetClearcoat`

```foundation
fn SetClearcoat(self, value f64) void
```

##### `SetColor`

```foundation
fn SetColor(self, value sit.Rgba) void
```

##### `SetDoubleSided`

```foundation
fn SetDoubleSided(self, value bool) void
```

##### `SetMetallic`

```foundation
fn SetMetallic(self, value f64) void
```

##### `SetRoughness`

```foundation
fn SetRoughness(self, value f64) void
```

##### `SetShading`

```foundation
fn SetShading(self, value Shading) void
```

##### `SetSheen`

```foundation
fn SetSheen(self, value f64) void
```

##### `SetTexture`

```foundation
fn SetTexture(self, value drawing.Picture) void
```

##### `SetTextureSize`

```foundation
fn SetTextureSize(self, value f64) void
```

##### `SetWeave`

```foundation
fn SetWeave(self, value f64) void
```

##### `SetWeaveScale`

```foundation
fn SetWeaveScale(self, value f64) void
```

##### `Shading`

```foundation
fn Shading(self) Shading
```

##### `Sheen`

```foundation
fn Sheen(self) f64
```

##### `Texture`

```foundation
fn Texture(self) drawing.Picture
```

##### `TextureSize`

```foundation
fn TextureSize(self) f64
```

##### `Weave`

```foundation
fn Weave(self) f64
```

##### `WeaveScale`

```foundation
fn WeaveScale(self) f64
```

### `Mesh`

```foundation
struct Mesh
```

Implements: `cells.Handle<Mesh>`.

#### Methods

##### `Bounds`

```foundation
fn Bounds(self, &min Vec3, &max Vec3) bool
```

##### `Clone`

```foundation
fn Clone(self) Mesh
```

##### `ComputeNormals`

```foundation
fn ComputeNormals(self) void
```

##### `GeometrySerial`

```foundation
fn GeometrySerial(self) u32
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `Intersect`

```foundation
fn Intersect(self, ray Ray, &best Hit) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Lines`

```foundation
fn Lines(self) cells.List<u32>
```

##### `Material`

```foundation
fn Material(self) Material
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Normals`

```foundation
fn Normals(self) samples.Singles
```

##### `Pickable`

```foundation
fn Pickable(self) bool
```

##### `PositionSerial`

```foundation
fn PositionSerial(self) u32
```

##### `Positions`

```foundation
fn Positions(self) samples.Singles
```

##### `Same`

```foundation
fn Same(self, other Mesh) bool
```

##### `Scalars`

```foundation
fn Scalars(self) samples.Singles
```

##### `SetGeometrySerial`

```foundation
fn SetGeometrySerial(self, value u32) void
```

##### `SetLines`

```foundation
fn SetLines(self, value cells.List<u32>) void
```

##### `SetMaterial`

```foundation
fn SetMaterial(self, value Material) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetNormals`

```foundation
fn SetNormals(self, value samples.Singles) void
```

##### `SetPickable`

```foundation
fn SetPickable(self, value bool) void
```

##### `SetPositionSerial`

```foundation
fn SetPositionSerial(self, value u32) void
```

##### `SetPositions`

```foundation
fn SetPositions(self, value samples.Singles) void
```

##### `SetScalars`

```foundation
fn SetScalars(self, value samples.Singles) void
```

##### `SetTriangles`

```foundation
fn SetTriangles(self, value cells.List<u32>) void
```

##### `SetUvs`

```foundation
fn SetUvs(self, value samples.Singles) void
```

##### `SetVertex`

```foundation
fn SetVertex(self, i i32, p Vec3) void
```

##### `SetVisible`

```foundation
fn SetVisible(self, value bool) void
```

##### `TouchGeometry`

```foundation
fn TouchGeometry(self) void
```

##### `TouchPositions`

```foundation
fn TouchPositions(self) void
```

##### `TriangleCount`

```foundation
fn TriangleCount(self) i32
```

##### `Triangles`

```foundation
fn Triangles(self) cells.List<u32>
```

##### `Uvs`

```foundation
fn Uvs(self) samples.Singles
```

##### `Vertex`

```foundation
fn Vertex(self, i i32) Vec3
```

##### `VertexCount`

```foundation
fn VertexCount(self) i32
```

##### `Visible`

```foundation
fn Visible(self) bool
```

### `Overlay`

```foundation
struct Overlay
```

Implements: `cells.Handle<Overlay>`.

#### Methods

##### `Batch`

```foundation
fn Batch(self, prim i32, size f64, depth bool) Batch
```

##### `Batches`

```foundation
fn Batches(self) cells.List<Batch>
```

##### `Circle`

```foundation
fn Circle(self, center Vec3, normal Vec3, radius f64, color sit.Rgba, width f64, depth bool) void
```

##### `Clone`

```foundation
fn Clone(self) Overlay
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Line`

```foundation
fn Line(self, a Vec3, b Vec3, color sit.Rgba, width f64, depth bool) void
```

##### `Point`

```foundation
fn Point(self, p Vec3, color sit.Rgba, size f64, depth bool) void
```

##### `Polyline`

```foundation
fn Polyline(self, pts cells.List<Vec3>, color sit.Rgba, width f64, depth bool, closed bool) void
```

##### `Same`

```foundation
fn Same(self, other Overlay) bool
```

##### `SetBatches`

```foundation
fn SetBatches(self, value cells.List<Batch>) void
```

##### `Triangle`

```foundation
fn Triangle(self, a Vec3, b Vec3, c Vec3, color sit.Rgba, depth bool) void
```

### `Ray`

```foundation
struct Ray
```

#### Fields

##### `Origin`

```foundation
Origin Vec3
```

##### `Direction`

```foundation
Direction Vec3
```

#### Methods

##### `At`

```foundation
fn At(self, t f64) Vec3
```

##### `Plane`

```foundation
fn Plane(self, point Vec3, normal Vec3, &hit Vec3) bool
```

##### `SegmentDistance`

```foundation
fn SegmentDistance(self, a Vec3, b Vec3, &along f64) f64
```

### `SceneView`

```foundation
struct SceneView
```

Implements: `cells.Handle<SceneView>`.

#### Methods

##### `ActiveLevel`

```foundation
fn ActiveLevel(self) i32
```

##### `AdaptiveQuality`

```foundation
fn AdaptiveQuality(self) bool
```

##### `Add`

```foundation
fn Add(self, mesh Mesh) void
```

##### `AnimBegin`

```foundation
fn AnimBegin(self) i64
```

##### `AnimFrom`

```foundation
fn AnimFrom(self) Camera
```

##### `AnimLength`

```foundation
fn AnimLength(self) i64
```

##### `AnimTo`

```foundation
fn AnimTo(self) Camera
```

##### `AnimateTo`

```foundation
fn AnimateTo(self, to Camera, ms u32) void
```

##### `AutoBackground`

```foundation
fn AutoBackground(self) bool
```

##### `AutoFloor`

```foundation
fn AutoFloor(self) bool
```

##### `BackgroundBottom`

```foundation
fn BackgroundBottom(self) sit.Rgba
```

##### `BackgroundTop`

```foundation
fn BackgroundTop(self) sit.Rgba
```

##### `Base`

```foundation
fn Base(self) sit.CustomWidget
```

##### `Camera`

```foundation
fn Camera(self) Camera
```

##### `Changed`

```foundation
fn Changed(self) void
```

##### `Clear`

```foundation
fn Clear(self) void
```

##### `Clone`

```foundation
fn Clone(self) SceneView
```

##### `DisconnectHandler`

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `DragButton`

```foundation
fn DragButton(self) u32
```

##### `DragMode`

```foundation
fn DragMode(self) Drag
```

##### `DragStart`

```foundation
fn DragStart(self) Camera
```

##### `DrawScene`

```foundation
fn DrawScene(self, cam Camera, w i32, h i32, transparent bool, withOverlay bool) void
```

##### `EmitCameraChanged`

```foundation
fn EmitCameraChanged(self) void
```

##### `EmitDragged`

```foundation
fn EmitDragged(self, x f64, y f64, stateValue u32) void
```

##### `EmitFailed`

```foundation
fn EmitFailed(self, message String) void
```

##### `EmitHover`

```foundation
fn EmitHover(self, x f64, y f64) void
```

##### `EmitOverlay`

```foundation
fn EmitOverlay(self, o Overlay) void
```

##### `EmitPressed`

```foundation
fn EmitPressed(self, x f64, y f64, button u32, stateValue u32) bool
```

##### `EmitReleased`

```foundation
fn EmitReleased(self, x f64, y f64, button u32) void
```

##### `FloorY`

```foundation
fn FloorY(self) f64
```

##### `ForgetCameraChanged`

```foundation
fn ForgetCameraChanged(self, id u64) void
```

##### `ForgetDragged`

```foundation
fn ForgetDragged(self, id u64) void
```

##### `ForgetFailed`

```foundation
fn ForgetFailed(self, id u64) void
```

##### `ForgetHover`

```foundation
fn ForgetHover(self, id u64) void
```

##### `ForgetOverlay`

```foundation
fn ForgetOverlay(self, id u64) void
```

##### `ForgetPressed`

```foundation
fn ForgetPressed(self, id u64) void
```

##### `ForgetReleased`

```foundation
fn ForgetReleased(self, id u64) void
```

##### `FrameAll`

```foundation
fn FrameAll(self, animate bool) void
```

##### `FrameAverage`

```foundation
fn FrameAverage(self) f64
```

##### `FrameMs`

```foundation
fn FrameMs(self) f64
```

##### `FrameNo`

```foundation
fn FrameNo(self) u32
```

##### `FramesAtLevel`

```foundation
fn FramesAtLevel(self) i32
```

##### `Gpu`

```foundation
fn Gpu(self) cells.Map<Mesh, Gpu>
```

##### `Grid`

```foundation
fn Grid(self) bool
```

##### `Has`

```foundation
fn Has(self, mesh Mesh) bool
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `LastFrame`

```foundation
fn LastFrame(self) i64
```

##### `List`

```foundation
fn List(self) cells.List<Mesh>
```

##### `MaxDistance`

```foundation
fn MaxDistance(self) f64
```

##### `Meshes`

```foundation
fn Meshes(self) cells.List<Mesh>
```

##### `MinDistance`

```foundation
fn MinDistance(self) f64
```

##### `OnCameraChanged`

```foundation
fn OnCameraChanged(self, $handler fn() void) u64
```

##### `OnDragged`

```foundation
fn OnDragged(self, $handler fn(f64, f64, u32) void) u64
```

##### `OnFailed`

```foundation
fn OnFailed(self, $handler fn(String) void) u64
```

##### `OnHover`

```foundation
fn OnHover(self, $handler fn(f64, f64) void) u64
```

##### `OnOverlay`

```foundation
fn OnOverlay(self, $handler fn(Overlay) void) u64
```

##### `OnPressed`

```foundation
fn OnPressed(self, $handler fn(f64, f64, u32, u32) bool) u64
```

##### `OnReleased`

```foundation
fn OnReleased(self, $handler fn(f64, f64, u32) void) u64
```

##### `OrbitWithPrimary`

```foundation
fn OrbitWithPrimary(self) bool
```

##### `OrbitWithSecondary`

```foundation
fn OrbitWithSecondary(self) bool
```

##### `PanFrom`

```foundation
fn PanFrom(self, start Camera, dx f64, dy f64) void
```

##### `PickAt`

```foundation
fn PickAt(self, x f64, y f64, &hit Hit) bool
```

##### `PickRay`

```foundation
fn PickRay(self, r Ray, &hit Hit) bool
```

##### `PinchX`

```foundation
fn PinchX(self) f64
```

##### `PinchY`

```foundation
fn PinchY(self) f64
```

##### `PointerX`

```foundation
fn PointerX(self) f64
```

##### `PointerY`

```foundation
fn PointerY(self) f64
```

##### `Project`

```foundation
fn Project(self, p Vec3, &x f64, &y f64) bool
```

##### `QualityLevel`

```foundation
fn QualityLevel(self) i32
```

##### `QueueRender`

Asks for a new frame.

```foundation
fn QueueRender(self) void
```

##### `RampMax`

```foundation
fn RampMax(self) f64
```

##### `RampMin`

```foundation
fn RampMin(self) f64
```

##### `Ray`

```foundation
fn Ray(self, x f64, y f64) Ray
```

##### `Remove`

```foundation
fn Remove(self, mesh Mesh) void
```

##### `ResolveBackground`

```foundation
fn ResolveBackground(self, &top sit.Rgba, &bottom sit.Rgba) void
```

##### `RotateLast`

```foundation
fn RotateLast(self) f64
```

##### `Same`

```foundation
fn Same(self, other SceneView) bool
```

##### `SceneBounds`

```foundation
fn SceneBounds(self, &min Vec3, &max Vec3) bool
```

##### `SetActiveLevel`

```foundation
fn SetActiveLevel(self, value i32) void
```

##### `SetAdaptiveQuality`

```foundation
fn SetAdaptiveQuality(self, value bool) void
```

##### `SetAnimBegin`

```foundation
fn SetAnimBegin(self, value i64) void
```

##### `SetAnimFrom`

```foundation
fn SetAnimFrom(self, value Camera) void
```

##### `SetAnimLength`

```foundation
fn SetAnimLength(self, value i64) void
```

##### `SetAnimTo`

```foundation
fn SetAnimTo(self, value Camera) void
```

##### `SetAutoBackground`

```foundation
fn SetAutoBackground(self, value bool) void
```

##### `SetAutoFloor`

```foundation
fn SetAutoFloor(self, value bool) void
```

##### `SetBackgroundBottom`

```foundation
fn SetBackgroundBottom(self, value sit.Rgba) void
```

##### `SetBackgroundTop`

```foundation
fn SetBackgroundTop(self, value sit.Rgba) void
```

##### `SetCamera`

```foundation
fn SetCamera(self, value Camera) void
```

##### `SetDragButton`

```foundation
fn SetDragButton(self, value u32) void
```

##### `SetDragMode`

```foundation
fn SetDragMode(self, value Drag) void
```

##### `SetDragStart`

```foundation
fn SetDragStart(self, value Camera) void
```

##### `SetFloorY`

```foundation
fn SetFloorY(self, value f64) void
```

##### `SetFrameAverage`

```foundation
fn SetFrameAverage(self, value f64) void
```

##### `SetFrameMs`

```foundation
fn SetFrameMs(self, value f64) void
```

##### `SetFrameNo`

```foundation
fn SetFrameNo(self, value u32) void
```

##### `SetFramesAtLevel`

```foundation
fn SetFramesAtLevel(self, value i32) void
```

##### `SetGpu`

```foundation
fn SetGpu(self, value cells.Map<Mesh, Gpu>) void
```

##### `SetGrid`

```foundation
fn SetGrid(self, value bool) void
```

##### `SetLastFrame`

```foundation
fn SetLastFrame(self, value i64) void
```

##### `SetList`

```foundation
fn SetList(self, value cells.List<Mesh>) void
```

##### `SetMaxDistance`

```foundation
fn SetMaxDistance(self, value f64) void
```

##### `SetMinDistance`

```foundation
fn SetMinDistance(self, value f64) void
```

##### `SetOrbitWithPrimary`

```foundation
fn SetOrbitWithPrimary(self, value bool) void
```

##### `SetOrbitWithSecondary`

```foundation
fn SetOrbitWithSecondary(self, value bool) void
```

##### `SetPinchX`

```foundation
fn SetPinchX(self, value f64) void
```

##### `SetPinchY`

```foundation
fn SetPinchY(self, value f64) void
```

##### `SetPointerX`

```foundation
fn SetPointerX(self, value f64) void
```

##### `SetPointerY`

```foundation
fn SetPointerY(self, value f64) void
```

##### `SetQualityLevel`

```foundation
fn SetQualityLevel(self, value i32) void
```

##### `SetRampMax`

```foundation
fn SetRampMax(self, value f64) void
```

##### `SetRampMin`

```foundation
fn SetRampMin(self, value f64) void
```

##### `SetRotateLast`

```foundation
fn SetRotateLast(self, value f64) void
```

##### `SetSettleId`

```foundation
fn SetSettleId(self, value u32) void
```

##### `SetShadingOverride`

```foundation
fn SetShadingOverride(self, value i32) void
```

##### `SetShadows`

```foundation
fn SetShadows(self, value bool) void
```

##### `SetTextures`

```foundation
fn SetTextures(self, value cells.Map<drawing.Picture, i32>) void
```

##### `SetTickId`

```foundation
fn SetTickId(self, value u32) void
```

##### `SetWireframe`

```foundation
fn SetWireframe(self, value bool) void
```

##### `SetZoomStart`

```foundation
fn SetZoomStart(self, value f64) void
```

##### `SettleId`

```foundation
fn SettleId(self) u32
```

##### `ShadingOverride`

```foundation
fn ShadingOverride(self) i32
```

##### `Shadows`

```foundation
fn Shadows(self) bool
```

##### `SnapshotImage`

```foundation
fn SnapshotImage(self, width i32, height i32, seen Camera, transparent bool) drawing.Picture
```

##### `StopAnimation`

```foundation
fn StopAnimation(self) void
```

##### `Sync`

```foundation
fn Sync(self) void
```

##### `TextureOf`

```foundation
fn TextureOf(self, pix drawing.Picture) i32
```

##### `Textures`

```foundation
fn Textures(self) cells.Map<drawing.Picture, i32>
```

##### `TickId`

```foundation
fn TickId(self) u32
```

##### `Wireframe`

```foundation
fn Wireframe(self) bool
```

##### `ZoomAbout`

```foundation
fn ZoomAbout(self, factor f64, x f64, y f64) void
```

##### `ZoomStart`

```foundation
fn ZoomStart(self) f64
```

### `Vec3`

```foundation
struct Vec3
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

##### `Z`

```foundation
Z f64
```

#### Methods

##### `Add`

```foundation
fn Add(self, o Vec3) Vec3
```

##### `Cross`

```foundation
fn Cross(self, o Vec3) Vec3
```

##### `Distance`

```foundation
fn Distance(self, o Vec3) f64
```

##### `Dot`

```foundation
fn Dot(self, o Vec3) f64
```

##### `Length`

```foundation
fn Length(self) f64
```

##### `Lerp`

```foundation
fn Lerp(self, o Vec3, t f64) Vec3
```

##### `Normalized`

```foundation
fn Normalized(self) Vec3
```

##### `Scale`

```foundation
fn Scale(self, s f64) Vec3
```

##### `Sub`

```foundation
fn Sub(self, o Vec3) Vec3
```

## Enums

### `Drag`

```foundation
enum Drag
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `None`

```foundation
None
```

##### `Tool`

```foundation
Tool
```

##### `Orbit`

```foundation
Orbit
```

##### `Pan`

```foundation
Pan
```

##### `Dolly`

```foundation
Dolly
```

### `Shading`

```foundation
enum Shading
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Surface`

```foundation
Surface
```

##### `Ramp`

```foundation
Ramp
```

##### `Zebra`

```foundation
Zebra
```

##### `Clay`

```foundation
Clay
```

##### `Flat`

```foundation
Flat
```

## Functions

### `BuildSceneView`

Prepares the widget and its controllers.

```foundation
fn BuildSceneView(made SceneView) void
```

### `DragOf`

Returns the value with a number, or the first one.

```foundation
fn DragOf(value i32) Drag
```

### `FreshSceneView`

Returns a view without its controllers, for a widget built on it.

```foundation
fn FreshSceneView() SceneView
```

### `NewBatch`

```foundation
fn NewBatch() Batch
```

### `NewCamera`

```foundation
fn NewCamera() Camera
```

### `NewGpu`

```foundation
fn NewGpu() Gpu
```

### `NewMaterial`

```foundation
fn NewMaterial() Material
```

### `NewMesh`

```foundation
fn NewMesh() Mesh
```

### `NewOverlay`

```foundation
fn NewOverlay() Overlay
```

### `NewSceneView`

Creates a view that shows meshes in three dimensions.

```foundation
fn NewSceneView() SceneView
```

### `NewVec3`

```foundation
fn NewVec3(x f64, y f64, z f64) Vec3
```

### `NoBatch`

```foundation
fn NoBatch() Batch
```

### `NoCamera`

```foundation
fn NoCamera() Camera
```

### `NoGpu`

```foundation
fn NoGpu() Gpu
```

### `NoMaterial`

```foundation
fn NoMaterial() Material
```

### `NoMesh`

```foundation
fn NoMesh() Mesh
```

### `NoOverlay`

```foundation
fn NoOverlay() Overlay
```

### `NoSceneView`

```foundation
fn NoSceneView() SceneView
```

### `ShadingOf`

Returns the value with a number, or the first one.

```foundation
fn ShadingOf(value i32) Shading
```

### `ZeroHit`

```foundation
fn ZeroHit() Hit
```

### `ZeroRay`

```foundation
fn ZeroRay() Ray
```

### `ZeroVec3`

```foundation
fn ZeroVec3() Vec3
```
