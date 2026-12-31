---
title: sinty.imaging
description: Public Foundation API of sinty.imaging, generated from the .fn sources.
sidebar:
  order: 17
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/imaging).

## Types

### `CmykTransform`

Converts packed 8 bit RGB pixels to packed 8 bit CMYK pixels through an
output profile.

```foundation
struct CmykTransform
```

#### Methods

##### `Convert`

Returns the CMYK bytes of packed RGB bytes; without a valid
transform it uses the plain device formula.

```foundation
fn Convert(self, rgb num.Octets) num.Octets
```

##### `Valid`

Tells whether lcms could build the transform.

```foundation
fn Valid(self) bool
```

### `ColorTransform`

Converts colours between two profiles.

```foundation
struct ColorTransform
```

#### Methods

##### `Apply`

Converts every pixel of an image in place; alpha is copied.

```foundation
fn Apply(self, &image FloatImage) void
```

##### `ApplyPixels`

Converts RGBA values in place; alpha is copied.

```foundation
fn ApplyPixels(self, &pixels num.Floats) void
```

##### `Valid`

Tells whether lcms could build the transform.

```foundation
fn Valid(self) bool
```

### `FloatImage`

An image of single precision linear RGBA pixels, row by row.

```foundation
struct FloatImage
```

#### Fields

##### `Width`

Holds the width in pixels.

```foundation
Width i32
```

##### `Height`

Holds the height in pixels.

```foundation
Height i32
```

##### `Data`

Holds four numbers per pixel.

```foundation
Data num.Floats
```

#### Methods

##### `Channel`

Returns one channel of every pixel, 0 red to 3 alpha.

```foundation
fn Channel(self, c i32) num.Floats
```

##### `Copy`

Returns a separate copy.

```foundation
fn Copy(self) FloatImage
```

##### `Cropped`

Returns a rectangle of the image, clipped to it.

```foundation
fn Cropped(self, x i32, y i32, width i32, height i32) FloatImage
```

##### `Fill`

Sets every pixel to a colour.

```foundation
fn Fill(&self, r f64, g f64, b f64, a f64) void
```

##### `FlippedHorizontal`

Mirrors the image left to right.

```foundation
fn FlippedHorizontal(self) FloatImage
```

##### `IsOpaque`

Reports whether every pixel is opaque.

```foundation
fn IsOpaque(self) bool
```

##### `Luminance`

Returns the weighted sum of the colour channels of every pixel.

```foundation
fn Luminance(self, kr f64, kg f64, kb f64) num.Floats
```

##### `Offset`

Returns where a pixel starts in the data.

```foundation
fn Offset(self, x i32, y i32) i32
```

##### `Paste`

Copies another image over this one with its corner at a position.

```foundation
fn Paste(&self, source FloatImage, ox i32, oy i32) void
```

##### `Pixel`

Returns a pixel; positions outside the image take the nearest edge.

```foundation
fn Pixel(self, x i32, y i32) Rgba
```

##### `PixelCount`

Counts the pixels.

```foundation
fn PixelCount(self) i32
```

##### `Resized`

Returns the image at another size, averaging when it shrinks and
blending when it grows.

```foundation
fn Resized(self, width i32, height i32) FloatImage
```

##### `RotatedQuarter`

Turns the image clockwise by quarter turns.

```foundation
fn RotatedQuarter(self, turns i32) FloatImage
```

##### `Sample`

Reads the image between pixels, blending the four nearest.

```foundation
fn Sample(self, x f64, y f64) Rgba
```

##### `ScaledToFit`

Shrinks the image so its longer side is at most a size; smaller
images come back unchanged.

```foundation
fn ScaledToFit(self, maxSide i32) FloatImage
```

##### `SetChannel`

Replaces one channel of every pixel.

```foundation
fn SetChannel(&self, c i32, plane num.Floats) void
```

##### `SetPixel`

Sets a pixel; positions outside the image are ignored.

```foundation
fn SetPixel(&self, x i32, y i32, color Rgba) void
```

##### `Share`

Returns another owner of the same pixels.

```foundation
fn Share(self) FloatImage
```

##### `ToRgba16`

Returns the pixels as RGBA 16 bit words, little endian, sRGB
encoded when asked.

```foundation
fn ToRgba16(self, encode bool) Result<own bytes.Bytes, bytes.Error>
```

##### `ToRgba8`

Returns the pixels as RGBA bytes, sRGB encoded when asked.

```foundation
fn ToRgba8(self, encode bool) Result<own bytes.Bytes, bytes.Error>
```

##### `ToSurfaceBytes`

Returns the pixels as they are in the memory of an image surface:
blue, green, red and alpha bytes, multiplied by the alpha.

```foundation
fn ToSurfaceBytes(self) num.Octets
```

##### `View`

Returns a view that worker threads can share while the image is
alive.

```foundation
fn View(self) ImageView
```

### `Flow`

Where a point moved to, and how well its patch matched.

```foundation
struct Flow
```

#### Fields

##### `Found`

Tells whether the point was followed.

```foundation
Found bool
```

##### `X`

Holds the new horizontal position.

```foundation
X f64
```

##### `Y`

Holds the new vertical position.

```foundation
Y f64
```

##### `Error`

Holds the mean absolute patch difference.

```foundation
Error f64
```

### `IccProfile`

An ICC colour profile.

```foundation
struct IccProfile
```

#### Fields

##### `Id`

Holds a short name, such as srgb, or icc: and a digest.

```foundation
Id String
```

##### `Description`

Holds the description the profile carries, or the id.

```foundation
Description String
```

#### Methods

##### `Channels`

Counts the colour channels the profile describes: 3 for RGB, 4 for
CMYK.

```foundation
fn Channels(self) i32
```

##### `IsRgb`

Tells whether the profile describes RGB colours.

```foundation
fn IsRgb(self) bool
```

##### `Share`

Returns another owner of the same profile.

```foundation
fn Share(self) IccProfile
```

##### `ToData`

Returns the profile as ICC file data.

```foundation
fn ToData(self) Result<own bytes.Bytes, bytes.Error>
```

### `ImageView`

A borrowed view of an image that worker threads can share while the
image is alive; each thread must write to separate pixels.

```foundation
struct ImageView
```

#### Fields

##### `Width`

Holds the width in pixels.

```foundation
Width i32
```

##### `Height`

Holds the height in pixels.

```foundation
Height i32
```

##### `Data`

Holds four numbers per pixel.

```foundation
Data num.FloatsView
```

#### Methods

##### `Offset`

Returns where a pixel starts in the data.

```foundation
fn Offset(self, x i32, y i32) i32
```

##### `PixelAt`

Returns the pixel starting at a position of the data.

```foundation
fn PixelAt(self, i i32) Rgba
```

##### `PutAt`

Stores the pixel starting at a position of the data.

```foundation
fn PutAt(self, i i32, color Rgba) void
```

##### `Sample`

Reads the image between pixels, blending the four nearest.

```foundation
fn Sample(self, x f64, y f64) Rgba
```

### `Layering`

Settings for drawing one image over another.

```foundation
struct Layering
```

#### Fields

##### `Mode`

Holds how colours mix.

```foundation
Mode BlendMode
```

##### `Opacity`

Holds the opacity of the source, 0 to 1.

```foundation
Opacity f64
```

##### `Mask`

Holds a per pixel opacity of the source, or nothing when empty.

```foundation
Mask num.Floats
```

##### `Perceptual`

Tells whether mixing happens on sRGB encoded values.

```foundation
Perceptual bool
```

### `Match`

Where a patch was found best, and how well it matched from -1 to 1.

```foundation
struct Match
```

#### Fields

##### `Score`

Holds the correlation of the best place.

```foundation
Score f64
```

##### `X`

Holds the horizontal position found.

```foundation
X f64
```

##### `Y`

Holds the vertical position found.

```foundation
Y f64
```

### `Plane`

A single channel image of single precision values, row by row.

```foundation
struct Plane
```

#### Fields

##### `Width`

Holds the width in pixels.

```foundation
Width i32
```

##### `Height`

Holds the height in pixels.

```foundation
Height i32
```

##### `Data`

Holds one number per pixel.

```foundation
Data num.Floats
```

#### Methods

##### `At`

Returns a pixel; positions outside take the nearest edge.

```foundation
fn At(self, x i32, y i32) f64
```

##### `Copy`

Returns a separate copy.

```foundation
fn Copy(self) Plane
```

##### `GradientMagnitude`

Returns how steeply the plane changes at a pixel.

```foundation
fn GradientMagnitude(self, x i32, y i32) f64
```

##### `Half`

Returns the plane blurred and shrunk to half its size.

```foundation
fn Half(self) Plane
```

##### `Sample`

Reads the plane between pixels, blending the four nearest.

```foundation
fn Sample(self, x f64, y f64) f64
```

### `Primaries`

The chromaticities of the red, green and blue primaries and the white
point of an RGB space.

```foundation
struct Primaries
```

#### Fields

##### `Rx`

Holds red x.

```foundation
Rx f64
```

##### `Ry`

Holds red y.

```foundation
Ry f64
```

##### `Gx`

Holds green x.

```foundation
Gx f64
```

##### `Gy`

Holds green y.

```foundation
Gy f64
```

##### `Bx`

Holds blue x.

```foundation
Bx f64
```

##### `By`

Holds blue y.

```foundation
By f64
```

##### `Wx`

Holds white x.

```foundation
Wx f64
```

##### `Wy`

Holds white y.

```foundation
Wy f64
```

#### Methods

##### `ToXyz`

Returns the matrix taking linear RGB to CIE XYZ.

```foundation
fn ToXyz(self) num.Numbers
```

### `Pyramid`

A plane with smaller blurred copies of itself, each half the last.

```foundation
struct Pyramid
```

#### Methods

##### `Count`

Counts the levels, the first being full size.

```foundation
fn Count(self) i32
```

##### `Height`

Returns the height of a level.

```foundation
fn Height(self, level i32) i32
```

##### `Level`

Returns a copy of a level.

```foundation
fn Level(self, level i32) Plane
```

##### `Sample`

Reads a level between pixels, blending the four nearest.

```foundation
fn Sample(self, level i32, x f64, y f64) f64
```

##### `Width`

Returns the width of a level.

```foundation
fn Width(self, level i32) i32
```

### `Raster`

Holds 8-bit pixels row by row: 1 channel for grey, 3 for RGB, 4 for
RGBA.

```foundation
struct Raster
```

#### Fields

##### `Width`

Holds the width in pixels.

```foundation
Width i32
```

##### `Height`

Holds the height in pixels.

```foundation
Height i32
```

##### `Channels`

Holds the number of bytes per pixel.

```foundation
Channels i32
```

##### `Pixels`

Holds Width * Height * Channels bytes.

```foundation
Pixels num.Octets
```

#### Methods

##### `Channel`

Returns one channel as a grey raster.

```foundation
fn Channel(self, channel i32) Raster
```

##### `Copy`

Returns an independent copy.

```foundation
fn Copy(self) Raster
```

##### `Opaque`

Returns the pixels without the alpha channel.

```foundation
fn Opaque(self) Raster
```

##### `Oriented`

Returns a copy turned as an EXIF orientation from 1 to 8 asks: 6 is
a quarter turn clockwise, 3 a half turn, 8 a quarter turn back.

```foundation
fn Oriented(self, orientation i32) Raster
```

##### `Scaled`

Returns a copy scaled to a new size by averaging the pixels each
target pixel covers.

```foundation
fn Scaled(self, width i32, height i32) Option<Raster>
```

### `Rgba`

One pixel in linear red, green, blue and alpha.

```foundation
struct Rgba
```

#### Fields

##### `R`

Holds the red component.

```foundation
R f64
```

##### `G`

Holds the green component.

```foundation
G f64
```

##### `B`

Holds the blue component.

```foundation
B f64
```

##### `A`

Holds the opacity.

```foundation
A f64
```

### `RobustFit`

A motion fitted to noisy pairs and which pairs agree with it.

```foundation
struct RobustFit
```

#### Fields

##### `Found`

Tells whether a motion was found.

```foundation
Found bool
```

##### `Matrix`

Holds the 3 by 3 matrix, empty when none was found.

```foundation
Matrix num.Numbers
```

##### `Inliers`

Holds 1 for every pair that agrees within the threshold, else 0.

```foundation
Inliers num.Numbers
```

### `SimilarityParts`

The parts of a similarity motion.

```foundation
struct SimilarityParts
```

#### Fields

##### `Tx`

Holds the horizontal move.

```foundation
Tx f64
```

##### `Ty`

Holds the vertical move.

```foundation
Ty f64
```

##### `Scale`

Holds the scale factor.

```foundation
Scale f64
```

##### `Angle`

Holds the turn in radians.

```foundation
Angle f64
```

### `Spot`

A point in the plane.

```foundation
struct Spot
```

#### Fields

##### `X`

Holds the horizontal position.

```foundation
X f64
```

##### `Y`

Holds the vertical position.

```foundation
Y f64
```

### `Tracked`

Points followed from one frame to the next.

```foundation
struct Tracked
```

#### Fields

##### `Points`

Holds the new x and y pairs.

```foundation
Points num.Numbers
```

##### `Good`

Holds 1 for every point followed both ways, else 0.

```foundation
Good num.Numbers
```

## Enums

### `BlendMode`

How a layer mixes with what is under it.

```foundation
enum BlendMode
```

#### Variants

##### `Normal`

Draws the layer on top.

```foundation
Normal
```

##### `Dissolve`

Shows the layer as scattered dots by its opacity.

```foundation
Dissolve
```

##### `Darken`

Mixes as darken.

```foundation
Darken
```

##### `Multiply`

Mixes as multiply.

```foundation
Multiply
```

##### `ColorBurn`

Mixes as color burn.

```foundation
ColorBurn
```

##### `LinearBurn`

Mixes as linear burn.

```foundation
LinearBurn
```

##### `DarkerColor`

Mixes as darker color.

```foundation
DarkerColor
```

##### `Lighten`

Mixes as lighten.

```foundation
Lighten
```

##### `Screen`

Mixes as screen.

```foundation
Screen
```

##### `ColorDodge`

Mixes as color dodge.

```foundation
ColorDodge
```

##### `LinearDodge`

Mixes as linear dodge.

```foundation
LinearDodge
```

##### `LighterColor`

Mixes as lighter color.

```foundation
LighterColor
```

##### `Overlay`

Mixes as overlay.

```foundation
Overlay
```

##### `SoftLight`

Mixes as soft light.

```foundation
SoftLight
```

##### `HardLight`

Mixes as hard light.

```foundation
HardLight
```

##### `VividLight`

Mixes as vivid light.

```foundation
VividLight
```

##### `LinearLight`

Mixes as linear light.

```foundation
LinearLight
```

##### `PinLight`

Mixes as pin light.

```foundation
PinLight
```

##### `HardMix`

Mixes as hard mix.

```foundation
HardMix
```

##### `Difference`

Mixes as difference.

```foundation
Difference
```

##### `Exclusion`

Mixes as exclusion.

```foundation
Exclusion
```

##### `Subtract`

Mixes as subtract.

```foundation
Subtract
```

##### `Divide`

Mixes as divide.

```foundation
Divide
```

##### `Hue`

Mixes as hue.

```foundation
Hue
```

##### `Saturation`

Mixes as saturation.

```foundation
Saturation
```

##### `Color`

Mixes as color.

```foundation
Color
```

##### `Luminosity`

Mixes as luminosity.

```foundation
Luminosity
```

### `IccError`

Why a colour profile could not be loaded.

```foundation
enum IccError
```

#### Variants

##### `Invalid`

Tells that the data is not an ICC profile.

```foundation
Invalid
```

##### `Unsupported`

Tells that the profile kind is not handled.

```foundation
Unsupported
```

##### `Unreadable`

Tells that the file could not be read.

```foundation
Unreadable
```

### `MotionModel`

How much freedom a fitted motion between two frames has.

```foundation
enum MotionModel
```

#### Variants

##### `Translation`

Moves only.

```foundation
Translation
```

##### `Similarity`

Moves, turns and scales evenly.

```foundation
Similarity
```

##### `Affine`

Moves, turns, scales and shears.

```foundation
Affine
```

##### `Homography`

Adds perspective.

```foundation
Homography
```

### `RenderingIntent`

How colours outside the target gamut are brought inside it.

```foundation
enum RenderingIntent
```

#### Variants

##### `Perceptual`

Compresses the whole gamut to keep relations between colours.

```foundation
Perceptual
```

##### `RelativeColorimetric`

Keeps colours inside the gamut and clips the rest.

```foundation
RelativeColorimetric
```

##### `Saturation`

Keeps colours vivid.

```foundation
Saturation
```

##### `AbsoluteColorimetric`

Keeps colours exact, including the white point.

```foundation
AbsoluteColorimetric
```

## Functions

### `AdobeRgb`

Returns the Adobe RGB (1998) primaries.

```foundation
fn AdobeRgb() Primaries
```

### `AdobeRgbProfile`

Returns the Adobe RGB (1998) profile.

```foundation
fn AdobeRgbProfile() IccProfile
```

### `Backdrop`

Makes a small blurred, optionally desaturated copy of a texture to sit
behind content shown at a width.

```foundation
fn Backdrop(source sit.Texture, shownWidth i32, blurRadius f64, saturation f64) Result<sit.Texture, bytes.Error>
```

### `BlendChannel`

Mixes one base and one source channel by a separable blend mode.

```foundation
fn BlendChannel(mode BlendMode, cb f64, cs f64) f64
```

### `BlendMix`

Mixes a base and a source colour by a blend mode; alpha is untouched.

```foundation
fn BlendMix(mode BlendMode, base Rgba, source Rgba) Rgba
```

### `BlendModeAt`

Returns the blend mode at a position; anything else is normal.

```foundation
fn BlendModeAt(index i32) BlendMode
```

### `BlendModeCount`

Counts the blend modes.

```foundation
fn BlendModeCount() i32
```

### `BlendModeFromKey`

Reads a blend mode from its stored name, PSD code or OpenRaster name;
anything else is normal.

```foundation
fn BlendModeFromKey(value String) BlendMode
```

### `BlendModeIndex`

Returns the position of a blend mode in the list.

```foundation
fn BlendModeIndex(mode BlendMode) i32
```

### `BlendModeKey`

Returns the name a blend mode is stored under.

```foundation
fn BlendModeKey(mode BlendMode) String
```

### `BlendModeLabel`

Returns the translated name of a blend mode shown to people.

```foundation
fn BlendModeLabel(mode BlendMode) String
```

### `BlendModeOraKey`

Returns the name of a blend mode in OpenRaster files.

```foundation
fn BlendModeOraKey(mode BlendMode) String
```

### `BlendModePsdKey`

Returns the four letter code of a blend mode in PSD files.

```foundation
fn BlendModePsdKey(mode BlendMode) String
```

### `BoxPlane`

Averages a plane over a square of a radius around each pixel.

```foundation
fn BoxPlane(plane num.Floats, w i32, h i32, radius i32) num.Floats
```

### `BuiltinProfile`

Returns a built in profile by id, or nothing for an unknown id.

```foundation
fn BuiltinProfile(id String) Option<IccProfile>
```

### `BuiltinProfileIds`

Returns the ids of the built in RGB profiles.

```foundation
fn BuiltinProfileIds() [7]String
```

### `BuiltinProfileLabel`

Returns the name of a built in profile shown to people, translated
where it has words.

```foundation
fn BuiltinProfileLabel(id String) String
```

### `ComposeSimilarity`

Builds a similarity matrix from move, scale and turn.

```foundation
fn ComposeSimilarity(parts SimilarityParts) num.Numbers
```

### `Composite`

Draws a source image over a target with its corner at a position.

```foundation
fn Composite(&target FloatImage, source FloatImage, ox i32, oy i32, how Layering) void
```

### `DecodeRaster`

Decodes a JPEG or PNG file held in memory. JPEG files are turned
upright as their EXIF orientation asks; CMYK JPEG files come out as RGB.

```foundation
fn DecodeRaster(data num.Octets) Option<Raster>
```

### `DecomposeSimilarity`

Splits a similarity matrix into move, scale and turn.

```foundation
fn DecomposeSimilarity(m num.Numbers) SimilarityParts
```

### `DeviceCmyk`

Converts packed RGB bytes to packed CMYK bytes with the plain device
formula, for when no output profile is known.

```foundation
fn DeviceCmyk(rgb num.Octets) num.Octets
```

### `DeviceCmykTransform`

Returns a transform that uses the plain device formula.

```foundation
fn DeviceCmykTransform() CmykTransform
```

### `DisplayP3`

Returns the Display P3 primaries.

```foundation
fn DisplayP3() Primaries
```

### `DisplayP3Profile`

Returns the Display P3 profile.

```foundation
fn DisplayP3Profile() IccProfile
```

### `EncodeByte`

Encodes a linear value as an sRGB byte from 0 to 255.

```foundation
fn EncodeByte(linear f64) i32
```

### `EncodeJpeg`

Encodes a grey or RGB raster as a JPEG file; quality goes from 1 to 100.

```foundation
fn EncodeJpeg(raster Raster, quality i32) Option<num.Octets>
```

### `EncodePng`

Encodes a raster as a PNG file.

```foundation
fn EncodePng(raster Raster) Option<num.Octets>
```

### `EncodeTiff`

Encodes a raster as an uncompressed TIFF file.

```foundation
fn EncodeTiff(raster Raster) Option<num.Octets>
```

### `EncodeWebp`

Encodes an RGB or RGBA raster as a WebP file; quality goes from 0 to 100.

```foundation
fn EncodeWebp(raster Raster, quality f64) Option<num.Octets>
```

### `EncodeWord`

Encodes a linear value as an sRGB word from 0 to 65535.

```foundation
fn EncodeWord(linear f64) i32
```

### `FilledImage`

Makes an image filled with one colour.

```foundation
fn FilledImage(width i32, height i32, color Rgba) FloatImage
```

### `Fit`

Fits a motion taking one list of x and y pairs onto another.

```foundation
fn Fit(motion MotionModel, src num.Numbers, dst num.Numbers) Option<num.Numbers>
```

### `FitSubset`

Fits a motion to the points at some positions of two lists of x and y
pairs, or nothing when there are too few or they are degenerate.

```foundation
fn FitSubset(motion MotionModel, src num.Numbers, dst num.Numbers, subset num.Numbers) Option<num.Numbers>
```

### `FloatImageFromData`

Wraps existing RGBA data of a size.

```foundation
fn FloatImageFromData(width i32, height i32, $data num.Floats) FloatImage
```

### `FrameMotion`

Estimates the motion between two frames from tracked corners.

```foundation
fn FrameMotion(a Pyramid, b Pyramid, motion MotionModel, maxFeatures i32, threshold f64) Option<num.Numbers>
```

### `FromRgba16`

Reads 16 bit little endian rows of one to four channels, turning sRGB
into linear light when asked.

```foundation
fn FromRgba16(pixels bytes.Bytes, width i32, height i32, channels i32, linearize bool) FloatImage
```

### `FromRgba8`

Reads 8 bit RGB or RGBA rows, turning sRGB into linear light when asked.

```foundation
fn FromRgba8(pixels bytes.Bytes, width i32, height i32, stride i32, hasAlpha bool, linearize bool) FloatImage
```

### `FromTexture`

Reads the pixels of a texture, turning sRGB into linear light when asked.

```foundation
fn FromTexture(texture sit.Texture, linearize bool) FloatImage
```

### `Gaussian`

Blurs the colour channels of an image, and alpha when asked.

```foundation
fn Gaussian(image FloatImage, sigma f64, alpha bool) FloatImage
```

### `GaussianPlane`

Blurs a plane with a Gaussian of a deviation, made of three box blurs.

```foundation
fn GaussianPlane(plane num.Floats, w i32, h i32, sigma f64) num.Floats
```

### `GoodFeatures`

Finds up to a number of strong corners at least a distance apart, best
first, as x and y pairs at pixel centres; a region of x, y, width and
height limits the search when it has four numbers.

```foundation
fn GoodFeatures(p Plane, maxCount i32, minDistance f64, quality f64, region num.Numbers) num.Numbers
```

### `GuidedPlane`

Smooths a plane while keeping the edges of a guide plane (guided filter).

```foundation
fn GuidedPlane(guide num.Floats, src num.Floats, w i32, h i32, radius i32, eps f64) num.Floats
```

### `IccProfileFromData`

Reads a profile from ICC file data.

```foundation
fn IccProfileFromData(data bytes.Bytes) Result<IccProfile, IccError>
```

### `IccProfileFromFile`

Reads a profile from an ICC file.

```foundation
fn IccProfileFromFile(path String) Result<IccProfile, IccError>
```

### `IsInlier`

Tells whether a pair agrees with a robust fit.

```foundation
fn IsInlier(fit RobustFit, index i32) bool
```

### `IsTracked`

Tells whether a point was followed.

```foundation
fn IsTracked(tracked Tracked, index i32) bool
```

### `JpegOrientation`

Returns the EXIF orientation of a JPEG file, from 1 (upright) to 8; 1
for other files.

```foundation
fn JpegOrientation(data num.Octets) i32
```

### `LabProfile`

Returns the CIE Lab profile.

```foundation
fn LabProfile() IccProfile
```

### `LinearRec2020Profile`

Returns Rec. 2020 primaries with linear values.

```foundation
fn LinearRec2020Profile() IccProfile
```

### `LinearSrgbProfile`

Returns sRGB primaries with linear values.

```foundation
fn LinearSrgbProfile() IccProfile
```

### `LinearToSrgb`

Turns a linear light value into sRGB encoding; negative values mirror.

```foundation
fn LinearToSrgb(v f64) f64
```

### `LucasKanade`

Follows a point from one pyramid to another, starting from a guess,
with pyramidal Lucas-Kanade over a square window.

```foundation
fn LucasKanade(a Pyramid, b Pyramid, x f64, y f64, guessX f64, guessY f64, windowSize i32) Flow
```

### `Matrix3Apply`

Multiplies one colour by a 3 by 3 matrix, rounding to single precision.

```foundation
fn Matrix3Apply(m num.Numbers, color Rgba) Rgba
```

### `Matrix3ApplyImage`

Multiplies every pixel of an image by a 3 by 3 matrix.

```foundation
fn Matrix3ApplyImage(m num.Numbers, &image FloatImage) void
```

### `Matrix3Bradford`

Returns the Bradford matrix adapting XYZ from one white point to another.

```foundation
fn Matrix3Bradford(swx f64, swy f64, dwx f64, dwy f64) num.Numbers
```

### `Matrix3Determinant`

Returns the determinant of a 3 by 3 matrix.

```foundation
fn Matrix3Determinant(m num.Numbers) f64
```

### `Matrix3Identity`

Returns the 3 by 3 identity matrix, row by row.

```foundation
fn Matrix3Identity() num.Numbers
```

### `Matrix3Invert`

Inverts a 3 by 3 colour matrix; a singular one gives the identity.

```foundation
fn Matrix3Invert(m num.Numbers) num.Numbers
```

### `Matrix3Multiply`

Multiplies two 3 by 3 matrices.

```foundation
fn Matrix3Multiply(a num.Numbers, b num.Numbers) num.Numbers
```

### `MinimalPoints`

Counts the point pairs a motion needs.

```foundation
fn MinimalPoints(motion MotionModel) i32
```

### `MotionApply`

Moves a point by a 3 by 3 projective matrix.

```foundation
fn MotionApply(m num.Numbers, x f64, y f64) Spot
```

### `MotionInvert`

Inverts a 3 by 3 motion matrix, or nothing when it is singular.

```foundation
fn MotionInvert(m num.Numbers) Option<num.Numbers>
```

### `NccMatch`

Finds where a patch of a reference plane around a point best matches
a target plane within a search distance of a guess, by normalised cross
correlation refined below a pixel.

```foundation
fn NccMatch(reference Plane, cx f64, cy f64, halfFeature i32, target Plane, guessX f64, guessY f64, search i32) Match
```

### `NewCmykTransform`

Makes a transform from an RGB profile to a CMYK output profile.

```foundation
fn NewCmykTransform(source IccProfile, target IccProfile, intent RenderingIntent, blackPoint bool) CmykTransform
```

### `NewColorTransform`

Makes a transform between two profiles, compensating black points when
asked.

```foundation
fn NewColorTransform(source IccProfile, target IccProfile, intent RenderingIntent, blackPoint bool) ColorTransform
```

### `NewFloatImage`

Makes a transparent black image of at least one pixel each way.

```foundation
fn NewFloatImage(width i32, height i32) FloatImage
```

### `NewPlane`

Makes a plane of zeros of at least one pixel each way.

```foundation
fn NewPlane(width i32, height i32) Plane
```

### `NewProofingTransform`

Makes a transform that shows on a target how colours would look on a
proofing device, painting colours it cannot show when asked.

```foundation
fn NewProofingTransform(source IccProfile, target IccProfile, proof IccProfile, intent RenderingIntent, gamutWarning bool) ColorTransform
```

### `NewPyramid`

Builds a pyramid of up to count levels, stopping below 16 pixels.

```foundation
fn NewPyramid(base Plane, count i32) Pyramid
```

### `NewRaster`

Makes a raster of a colour: every byte set to value.

```foundation
fn NewRaster(width i32, height i32, channels i32, value i32) Raster
```

### `PlaneFromImage`

Returns the perceptual brightness of an image as a plane.

```foundation
fn PlaneFromImage(image FloatImage) Plane
```

### `PrimariesConversion`

Returns the matrix taking linear RGB in one space to another, adapting
the white point with Bradford when they differ.

```foundation
fn PrimariesConversion(from Primaries, to Primaries) num.Numbers
```

### `ProPhoto`

Returns the ProPhoto RGB primaries.

```foundation
fn ProPhoto() Primaries
```

### `ProPhotoProfile`

Returns the ProPhoto RGB profile.

```foundation
fn ProPhotoProfile() IccProfile
```

### `PyramidFromImage`

Builds a pyramid from the brightness of an image.

```foundation
fn PyramidFromImage(image FloatImage, count i32) Pyramid
```

### `Range`

Splits the range from 0 to count into one piece per thread, each at
least minChunk long, and runs them at once: the first on the calling
thread, the others on worker threads. make is called once per piece
and must return work that only touches its own part of shared buffers.

```foundation
fn Range(count i32, make fn() transferable fn(i32, i32) void, minChunk i32) void
```

### `Ransac`

Fits a motion robustly by random sampling, then refits on the pairs
that agree within a distance; the seed makes runs repeatable.

```foundation
fn Ransac(motion MotionModel, src num.Numbers, dst num.Numbers, threshold f64, iterations i32, seed u32) RobustFit
```

### `Rec2020`

Returns the Rec. 2020 primaries.

```foundation
fn Rec2020() Primaries
```

### `Rec2020Profile`

Returns the Rec. 2020 profile.

```foundation
fn Rec2020Profile() IccProfile
```

### `Rec709`

Returns the Rec. 709 and sRGB primaries.

```foundation
fn Rec709() Primaries
```

### `RenderingIntentLabel`

Returns the translated name of a rendering intent shown to people.

```foundation
fn RenderingIntentLabel(value RenderingIntent) String
```

### `ResizePlane`

Scales a plane to a new size with bilinear blending.

```foundation
fn ResizePlane(plane num.Floats, w i32, h i32, nw i32, nh i32) num.Floats
```

### `SamplePlane`

Reads a plane between pixels with bilinear blending.

```foundation
fn SamplePlane(plane num.Floats, w i32, h i32, x f64, y f64) f64
```

### `Smooth`

Smooths a sequence with a Gaussian of a deviation, holding the ends.

```foundation
fn Smooth(values num.Numbers, sigma f64) num.Numbers
```

### `SrgbDecodeTable`

Returns the 256 linear values of the sRGB byte codes.

```foundation
fn SrgbDecodeTable() num.Numbers
```

### `SrgbProfile`

Returns the standard sRGB profile.

```foundation
fn SrgbProfile() IccProfile
```

### `SrgbToLinear`

Turns an sRGB encoded value into linear light; negative values mirror.

```foundation
fn SrgbToLinear(v f64) f64
```

### `Threads`

Returns how many threads work is split over: the
SINGULARITY_IMAGING_THREADS variable when set, else the processors this
program may use, between 1 and 64.

```foundation
fn Threads() i32
```

### `ToTexture`

Returns the image as an 8 bit texture, sRGB encoded when asked.

```foundation
fn ToTexture(image FloatImage, encode bool) Result<sit.Texture, bytes.Error>
```

### `ToTexture16`

Returns the image as a 16 bit texture, sRGB encoded when asked.

```foundation
fn ToTexture16(image FloatImage, encode bool) Result<sit.Texture, bytes.Error>
```

### `TrackFeatures`

Follows points from one pyramid to another, keeping those that come
back within a pixel when followed in reverse.

```foundation
fn TrackFeatures(a Pyramid, b Pyramid, points num.Numbers, windowSize i32, maxError f64) Tracked
```
