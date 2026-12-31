---
title: sinty.rasters
description: Public Foundation API of sinty.rasters, generated from the .fn sources.
sidebar:
  order: 42
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/rasters).

## Types

### `ColorTransform`

A conversion between two profiles that several owners share.

```foundation
struct ColorTransform
```

Implements: `cells.Handle<ColorTransform>`.

#### Methods

##### `Apply`

Converts the pixels of an image in place.

```foundation
fn Apply(self, img FloatImage) void
```

##### `ApplyPixels`

```foundation
fn ApplyPixels(self, rgba samples.Singles) void
```

##### `Clone`

```foundation
fn Clone(self) ColorTransform
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other ColorTransform) bool
```

##### `Source`

```foundation
fn Source(self) IccProfile
```

##### `Target`

```foundation
fn Target(self) IccProfile
```

##### `Valid`

```foundation
fn Valid(self) bool
```

##### `With`

Hands out the transform of sinty.imaging.

```foundation
fn With(self, visit fn(imaging.ColorTransform) void) void
```

### `FloatImage`

An RGBA image of single precision numbers that several owners share.

```foundation
struct FloatImage
```

Implements: `cells.Handle<FloatImage>`.

#### Methods

##### `Channel`

```foundation
fn Channel(self, c i32) samples.Singles
```

##### `Clone`

```foundation
fn Clone(self) FloatImage
```

##### `Copy`

Returns a separate image with the same pixels.

```foundation
fn Copy(self) FloatImage
```

##### `Cropped`

```foundation
fn Cropped(self, x i32, y i32, w i32, h i32) FloatImage
```

##### `Data`

Returns the numbers, four for each pixel, shared with the image.

```foundation
fn Data(self) samples.Singles
```

##### `Fill`

```foundation
fn Fill(self, r f64, g f64, b f64, a f64) void
```

##### `FlippedHorizontal`

```foundation
fn FlippedHorizontal(self) FloatImage
```

##### `GetPixel`

```foundation
fn GetPixel(self, x i32, y i32, &r f64, &g f64, &b f64, &a f64) void
```

##### `Height`

```foundation
fn Height(self) i32
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `Image`

Returns the image for sinty.imaging, sharing the pixels.

```foundation
fn Image(self) imaging.FloatImage
```

##### `IsNull`

Tells whether this is the missing image.

```foundation
fn IsNull(self) bool
```

##### `IsOpaque`

```foundation
fn IsOpaque(self) bool
```

##### `Luminance`

```foundation
fn Luminance(self, kr f64, kg f64, kb f64) samples.Singles
```

##### `Offset`

```foundation
fn Offset(self, x i32, y i32) u64
```

##### `Paste`

```foundation
fn Paste(self, src FloatImage, ox i32, oy i32) void
```

##### `PixelCount`

```foundation
fn PixelCount(self) u64
```

##### `Resized`

```foundation
fn Resized(self, w i32, h i32) FloatImage
```

##### `RotatedQuarter`

```foundation
fn RotatedQuarter(self, turns i32) FloatImage
```

##### `Same`

```foundation
fn Same(self, other FloatImage) bool
```

##### `Sample`

```foundation
fn Sample(self, x f64, y f64, &r f64, &g f64, &b f64, &a f64) void
```

##### `ScaledToFit`

```foundation
fn ScaledToFit(self, maxSide i32) FloatImage
```

##### `SetChannel`

```foundation
fn SetChannel(self, c i32, plane samples.Singles) void
```

##### `SetData`

```foundation
fn SetData(self, value samples.Singles) void
```

##### `SetPixel`

```foundation
fn SetPixel(self, x i32, y i32, r f64, g f64, b f64, a f64) void
```

##### `ToRgba16`

```foundation
fn ToRgba16(self, encode bool) cells.List<u16>
```

##### `ToRgba8`

```foundation
fn ToRgba8(self, encode bool) values.Octets
```

##### `ToTexture`

```foundation
fn ToTexture(self, encode bool) sit.Texture
```

##### `ToTexture16`

```foundation
fn ToTexture16(self, encode bool) sit.Texture
```

##### `Width`

```foundation
fn Width(self) i32
```

### `IccProfile`

A colour profile that several owners share.

```foundation
struct IccProfile
```

Implements: `cells.Handle<IccProfile>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) IccProfile
```

##### `Description`

```foundation
fn Description(self) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IdValue`

```foundation
fn IdValue(self) String
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `IsRgb`

```foundation
fn IsRgb(self) bool
```

##### `Profile`

Returns the profile for sinty.imaging.

```foundation
fn Profile(self) imaging.IccProfile
```

##### `Same`

```foundation
fn Same(self, other IccProfile) bool
```

##### `ToData`

```foundation
fn ToData(self) values.Octets
```

### `Plane`

```foundation
struct Plane
```

Implements: `cells.Handle<Plane>`.

#### Methods

##### `At`

```foundation
fn At(self, x i32, y i32) f64
```

##### `Clone`

```foundation
fn Clone(self) Plane
```

##### `Data`

```foundation
fn Data(self) samples.Singles
```

##### `GradientMagnitude`

```foundation
fn GradientMagnitude(self, x i32, y i32) f64
```

##### `Half`

```foundation
fn Half(self) Plane
```

##### `Height`

```foundation
fn Height(self) i32
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other Plane) bool
```

##### `Sample`

```foundation
fn Sample(self, x f64, y f64) f64
```

##### `SetData`

```foundation
fn SetData(self, value samples.Singles) void
```

##### `SetHeight`

```foundation
fn SetHeight(self, value i32) void
```

##### `SetWidth`

```foundation
fn SetWidth(self, value i32) void
```

##### `Width`

```foundation
fn Width(self) i32
```

### `Primaries`

The colours of the three lights of a display and of its white.

```foundation
struct Primaries
```

#### Fields

##### `Rx`

```foundation
Rx f64
```

##### `Ry`

```foundation
Ry f64
```

##### `Gx`

```foundation
Gx f64
```

##### `Gy`

```foundation
Gy f64
```

##### `Bx`

```foundation
Bx f64
```

##### `By`

```foundation
By f64
```

##### `Wx`

```foundation
Wx f64
```

##### `Wy`

```foundation
Wy f64
```

#### Methods

##### `Lights`

Returns the same primaries for sinty.imaging.

```foundation
fn Lights(self) imaging.Primaries
```

##### `ToXyz`

```foundation
fn ToXyz(self) samples.Doubles
```

### `Pyramid`

```foundation
struct Pyramid
```

Implements: `cells.Handle<Pyramid>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) Pyramid
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Levels`

```foundation
fn Levels(self) cells.List<Plane>
```

##### `Same`

```foundation
fn Same(self, other Pyramid) bool
```

##### `SetLevels`

```foundation
fn SetLevels(self, value cells.List<Plane>) void
```

### `RangeFunc`

Work on a run of rows that several owners share.

```foundation
struct RangeFunc
```

Implements: `cells.Handle<RangeFunc>`.

#### Methods

##### `Call`

```foundation
fn Call(self, start i32, end i32) void
```

##### `Clone`

```foundation
fn Clone(self) RangeFunc
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other RangeFunc) bool
```

## Enums

### `BlendMode`

How the colours of a layer mix with those below.

```foundation
enum BlendMode
```

#### Methods

##### `Key`

```foundation
fn Key(self) String
```

##### `Label`

```foundation
fn Label(self) String
```

##### `Mode`

Returns the same mode for sinty.imaging.

```foundation
fn Mode(self) imaging.BlendMode
```

##### `OraKey`

```foundation
fn OraKey(self) String
```

##### `PsdKey`

```foundation
fn PsdKey(self) String
```

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Normal`

```foundation
Normal
```

##### `Dissolve`

```foundation
Dissolve
```

##### `Darken`

```foundation
Darken
```

##### `Multiply`

```foundation
Multiply
```

##### `ColorBurn`

```foundation
ColorBurn
```

##### `LinearBurn`

```foundation
LinearBurn
```

##### `DarkerColor`

```foundation
DarkerColor
```

##### `Lighten`

```foundation
Lighten
```

##### `Screen`

```foundation
Screen
```

##### `ColorDodge`

```foundation
ColorDodge
```

##### `LinearDodge`

```foundation
LinearDodge
```

##### `LighterColor`

```foundation
LighterColor
```

##### `Overlay`

```foundation
Overlay
```

##### `SoftLight`

```foundation
SoftLight
```

##### `HardLight`

```foundation
HardLight
```

##### `VividLight`

```foundation
VividLight
```

##### `LinearLight`

```foundation
LinearLight
```

##### `PinLight`

```foundation
PinLight
```

##### `HardMix`

```foundation
HardMix
```

##### `Difference`

```foundation
Difference
```

##### `Exclusion`

```foundation
Exclusion
```

##### `Subtract`

```foundation
Subtract
```

##### `Divide`

```foundation
Divide
```

##### `Hue`

```foundation
Hue
```

##### `Saturation`

```foundation
Saturation
```

##### `Color`

```foundation
Color
```

##### `Luminosity`

```foundation
Luminosity
```

### `MotionModel`

```foundation
enum MotionModel
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Translation`

```foundation
Translation
```

##### `Similarity`

```foundation
Similarity
```

##### `Affine`

```foundation
Affine
```

##### `Homography`

```foundation
Homography
```

### `RenderingIntent`

How colours outside a profile are brought inside it.

```foundation
enum RenderingIntent
```

#### Methods

##### `Intent`

Returns the same intent for sinty.imaging.

```foundation
fn Intent(self) imaging.RenderingIntent
```

##### `Label`

```foundation
fn Label(self) String
```

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Perceptual`

```foundation
Perceptual
```

##### `RelativeColorimetric`

```foundation
RelativeColorimetric
```

##### `Saturation`

```foundation
Saturation
```

##### `AbsoluteColorimetric`

```foundation
AbsoluteColorimetric
```

## Functions

### `ApplyImage`

```foundation
fn ApplyImage(m samples.Doubles, img FloatImage) void
```

### `Backdrop`

Makes a small blurred copy of a texture to sit behind content shown at a width.

```foundation
fn Backdrop(source sit.Texture, shownWidth i32, blurRadius f64, saturation f64) sit.Texture
```

### `BlendModeCount`

```foundation
fn BlendModeCount() i32
```

### `BlendModeFromKey`

```foundation
fn BlendModeFromKey(key String) BlendMode
```

### `BlendModeOf`

```foundation
fn BlendModeOf(value i32) BlendMode
```

### `BoxPlane`

```foundation
fn BoxPlane(plane samples.Singles, w i32, h i32, radius i32) samples.Singles
```

### `Bradford`

Returns the matrix that moves colours from one white to another.

```foundation
fn Bradford(swx f64, swy f64, dwx f64, dwy f64) samples.Doubles
```

### `CairoSetSourcePixbuf`

```foundation
fn CairoSetSourcePixbuf(cr sit.Canvas, pixbuf drawing.Picture, x f64, y f64) void
```

### `Channel`

Mixes one channel of a colour over another.

```foundation
fn Channel(mode BlendMode, cb f64, cs f64) f64
```

### `ComposeSimilarity`

```foundation
fn ComposeSimilarity(tx f64, ty f64, scale f64, angle f64) samples.Doubles
```

### `Composite`

Draws an image over another; a missing mask draws all of it.

```foundation
fn Composite(dst FloatImage, src FloatImage, ox i32, oy i32, mode BlendMode, opacity f64, mask samples.Singles, perceptual bool) void
```

### `DecomposeSimilarity`

```foundation
fn DecomposeSimilarity(m samples.Doubles, &tx f64, &ty f64, &scale f64, &angle f64) void
```

### `Determinant`

```foundation
fn Determinant(m samples.Doubles) f64
```

### `DoublesOf`

Copies numbers of sinty.imaging.

```foundation
fn DoublesOf(data numeric.Numbers) samples.Doubles
```

### `EncodeByte`

```foundation
fn EncodeByte(linear f64) u8
```

### `EncodeWord`

```foundation
fn EncodeWord(linear f64) u16
```

### `Fit`

```foundation
fn Fit(motion MotionModel, src samples.Doubles, dst samples.Doubles, subset cells.List<i32>) samples.Doubles
```

### `FloatImageFromRgba16`

```foundation
fn FloatImageFromRgba16(pixels cells.List<u16>, width i32, height i32, channels i32, linearize bool) FloatImage
```

### `FloatImageFromRgba8`

```foundation
fn FloatImageFromRgba8(pixels values.Octets, width i32, height i32, stride i32, hasAlpha bool, linearize bool) FloatImage
```

### `FloatImageFromTexture`

```foundation
fn FloatImageFromTexture(texture sit.Texture, linearize bool) FloatImage
```

### `FloatImageOf`

Returns an image of sinty.imaging as a shared one with the same pixels.

```foundation
fn FloatImageOf(image imaging.FloatImage) FloatImage
```

### `FloatsOf`

Returns the numbers for sinty.imaging without copying them; a change on either side is seen on the other.

```foundation
fn FloatsOf(data samples.Singles) numeric.Floats
```

### `FrameMotion`

```foundation
fn FrameMotion(a Pyramid, b Pyramid, motion MotionModel, maxFeatures i32, threshold f64) samples.Doubles
```

### `Gaussian`

```foundation
fn Gaussian(img FloatImage, sigma f64, alpha bool) FloatImage
```

### `GaussianPlane`

```foundation
fn GaussianPlane(plane samples.Singles, w i32, h i32, sigma f64) samples.Singles
```

### `GoodFeatures`

```foundation
fn GoodFeatures(p Plane, maxCount i32, minDistance f64, quality f64, region samples.Doubles) samples.Doubles
```

### `GuidedPlane`

```foundation
fn GuidedPlane(guide samples.Singles, src samples.Singles, w i32, h i32, radius i32, eps f64) samples.Singles
```

### `IccProfileAdobeRgb`

```foundation
fn IccProfileAdobeRgb() IccProfile
```

### `IccProfileBuiltin`

```foundation
fn IccProfileBuiltin(id String) IccProfile
```

### `IccProfileBuiltinIds`

```foundation
fn IccProfileBuiltinIds() cells.List<String>
```

### `IccProfileBuiltinLabel`

```foundation
fn IccProfileBuiltinLabel(id String) String
```

### `IccProfileDisplayP3`

```foundation
fn IccProfileDisplayP3() IccProfile
```

### `IccProfileFromData`

```foundation
fn IccProfileFromData(data values.Octets) Result<IccProfile, values.Fault>
```

### `IccProfileFromFile`

```foundation
fn IccProfileFromFile(path String) Result<IccProfile, values.Fault>
```

### `IccProfileLab`

```foundation
fn IccProfileLab() IccProfile
```

### `IccProfileLinearRec2020`

```foundation
fn IccProfileLinearRec2020() IccProfile
```

### `IccProfileLinearSrgb`

```foundation
fn IccProfileLinearSrgb() IccProfile
```

### `IccProfileOf`

Returns a profile of sinty.imaging as a shared one.

```foundation
fn IccProfileOf(profile imaging.IccProfile) IccProfile
```

### `IccProfileProphoto`

```foundation
fn IccProfileProphoto() IccProfile
```

### `IccProfileRec2020`

```foundation
fn IccProfileRec2020() IccProfile
```

### `IccProfileSrgb`

```foundation
fn IccProfileSrgb() IccProfile
```

### `LinearToSrgb`

```foundation
fn LinearToSrgb(v f64) f64
```

### `LucasKanade`

```foundation
fn LucasKanade(a Pyramid, b Pyramid, x f64, y f64, guessX f64, guessY f64, window i32, &nx f64, &ny f64, &error f64) bool
```

### `Matrix3Apply`

```foundation
fn Matrix3Apply(m samples.Doubles, &r f64, &g f64, &b f64) void
```

### `Matrix3Identity`

```foundation
fn Matrix3Identity() samples.Doubles
```

### `Matrix3Invert`

```foundation
fn Matrix3Invert(m samples.Doubles) samples.Doubles
```

### `Matrix3Multiply`

```foundation
fn Matrix3Multiply(a samples.Doubles, b samples.Doubles) samples.Doubles
```

### `MinimalPoints`

```foundation
fn MinimalPoints(motion MotionModel) i32
```

### `Mix`

Mixes a colour over another.

```foundation
fn Mix(mode BlendMode, br f64, bg f64, bb f64, sr f64, sg f64, sb f64, &rr f64, &rg f64, &rb f64) void
```

### `MotionModelOf`

Returns the value with a number, or the first one.

```foundation
fn MotionModelOf(value i32) MotionModel
```

### `NccMatch`

```foundation
fn NccMatch(reference Plane, cx f64, cy f64, halfFeature i32, target Plane, guessX f64, guessY f64, search i32, &mx f64, &my f64) f64
```

### `NewColorTransform`

```foundation
fn NewColorTransform(source IccProfile, target IccProfile, intent RenderingIntent, blackPoint bool) ColorTransform
```

### `NewColorTransformProofing`

```foundation
fn NewColorTransformProofing(source IccProfile, target IccProfile, proof IccProfile, intent RenderingIntent, gamutWarning bool) ColorTransform
```

### `NewFloatImage`

Makes a clear image.

```foundation
fn NewFloatImage(width i32, height i32) FloatImage
```

### `NewFloatImageFilled`

```foundation
fn NewFloatImageFilled(width i32, height i32, r f64, g f64, b f64, a f64) FloatImage
```

### `NewFloatImageFromData`

Makes an image that shares its numbers with the caller.

```foundation
fn NewFloatImageFromData(width i32, height i32, rgba samples.Singles) FloatImage
```

### `NewPlane`

```foundation
fn NewPlane(width i32, height i32) Plane
```

### `NewPrimaries`

```foundation
fn NewPrimaries(rx f64, ry f64, gx f64, gy f64, bx f64, by f64, wx f64, wy f64) Primaries
```

### `NewPyramid`

```foundation
fn NewPyramid(basePlane Plane, count i32) Pyramid
```

### `NewRangeFunc`

```foundation
fn NewRangeFunc($run fn(i32, i32) void) RangeFunc
```

### `NoColorTransform`

```foundation
fn NoColorTransform() ColorTransform
```

### `NoFloatImage`

Returns the missing image.

```foundation
fn NoFloatImage() FloatImage
```

### `NoIccProfile`

```foundation
fn NoIccProfile() IccProfile
```

### `NoPlane`

```foundation
fn NoPlane() Plane
```

### `NoPyramid`

```foundation
fn NoPyramid() Pyramid
```

### `NoRangeFunc`

```foundation
fn NoRangeFunc() RangeFunc
```

### `NumbersOf`

Copies double precision numbers for sinty.imaging.

```foundation
fn NumbersOf(data samples.Doubles) numeric.Numbers
```

### `PixbufFromSurface`

Copies a part of a surface.

```foundation
fn PixbufFromSurface(surface drawing.Picture, x i32, y i32, width i32, height i32) drawing.Picture
```

### `PixbufFromTexture`

```foundation
fn PixbufFromTexture(texture sit.Texture) drawing.Picture
```

### `PlaneFromImage`

```foundation
fn PlaneFromImage(img FloatImage) Plane
```

### `PrimariesAdobeRgb`

```foundation
fn PrimariesAdobeRgb() Primaries
```

### `PrimariesConversion`

```foundation
fn PrimariesConversion(from Primaries, to Primaries) samples.Doubles
```

### `PrimariesDisplayP3`

```foundation
fn PrimariesDisplayP3() Primaries
```

### `PrimariesOf`

Returns primaries of sinty.imaging as these.

```foundation
fn PrimariesOf(p imaging.Primaries) Primaries
```

### `PrimariesProphoto`

```foundation
fn PrimariesProphoto() Primaries
```

### `PrimariesRec2020`

```foundation
fn PrimariesRec2020() Primaries
```

### `PrimariesRec709`

```foundation
fn PrimariesRec709() Primaries
```

### `PyramidFromImage`

```foundation
fn PyramidFromImage(img FloatImage, count i32) Pyramid
```

### `Range`

Runs work over the whole range on this thread, for code whose captures cannot move to others.

```foundation
fn Range(count i32, func RangeFunc, minChunk i32) void
```

### `Ransac`

```foundation
fn Ransac(motion MotionModel, src samples.Doubles, dst samples.Doubles, threshold f64, iterations i32, &inliers cells.List<bool>, seed u32) samples.Doubles
```

### `RenderingIntentOf`

```foundation
fn RenderingIntentOf(value i32) RenderingIntent
```

### `ResizePlane`

```foundation
fn ResizePlane(plane samples.Singles, w i32, h i32, nw i32, nh i32) samples.Singles
```

### `SamplePlane`

```foundation
fn SamplePlane(plane samples.Singles, w i32, h i32, x f64, y f64) f64
```

### `SinglesOf`

Returns numbers of sinty.imaging as shared numbers without copying them.

```foundation
fn SinglesOf(data numeric.Floats) samples.Singles
```

### `Smooth`

```foundation
fn Smooth(source samples.Doubles, sigma f64) samples.Doubles
```

### `Solve`

```foundation
fn Solve(a samples.Doubles, b samples.Doubles, n i32, x samples.Doubles) bool
```

### `SrgbDecodeTable`

```foundation
fn SrgbDecodeTable() samples.Singles
```

### `SrgbToLinear`

```foundation
fn SrgbToLinear(v f64) f64
```

### `SurfaceFromPixbuf`

Returns the picture itself, which is already a surface.

```foundation
fn SurfaceFromPixbuf(pixbuf drawing.Picture) drawing.Picture
```

### `TextureFromPixbuf`

```foundation
fn TextureFromPixbuf(pixbuf drawing.Picture) sit.Texture
```

### `Threads`

Returns how many threads image work is split over.

```foundation
fn Threads() i32
```

### `TrackFeatures`

```foundation
fn TrackFeatures(a Pyramid, b Pyramid, points samples.Doubles, window i32, maxError f64, &ok cells.List<bool>) samples.Doubles
```

### `TrackingApply`

```foundation
fn TrackingApply(m samples.Doubles, x f64, y f64, &ox f64, &oy f64) void
```

### `TrackingIdentity`

```foundation
fn TrackingIdentity() samples.Doubles
```

### `TrackingInvert`

```foundation
fn TrackingInvert(m samples.Doubles) samples.Doubles
```

### `TrackingMultiply`

```foundation
fn TrackingMultiply(a samples.Doubles, b samples.Doubles) samples.Doubles
```

### `ZeroPrimaries`

```foundation
fn ZeroPrimaries() Primaries
```
