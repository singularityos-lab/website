---
title: sinty.qr
description: Public Foundation API of sinty.qr, generated from the .fn sources.
sidebar:
  order: 41
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/qr).

## Types

### `Code`

A QR code in byte mode, laid out as a square of dark and light modules.

```foundation
struct Code
```

#### Fields

##### `Version`

The version, from 1 to 40.

```foundation
Version i32
```

##### `Size`

The side of the square in modules.

```foundation
Size i32
```

##### `Level`

The error correction level.

```foundation
Level Level
```

##### `Mask`

The mask pattern, from 0 to 7.

```foundation
Mask i32
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) Code
```

##### `Module`

Tells whether a module is dark; positions outside the square are light.

```foundation
fn Module(self, x i32, y i32) bool
```

##### `PenaltyScore`

Scores how hard the current pattern is to read; lower is better.

```foundation
fn PenaltyScore(self) i32
```

## Enums

### `EncodeError`

Explains why a text could not become a code.

```foundation
enum EncodeError
```

#### Variants

##### `TooLong`

The data does not fit in the largest allowed version.

```foundation
TooLong
```

##### `Invalid`

A version range or a mask is out of bounds.

```foundation
Invalid
```

### `Level`

Names how much of a code can be damaged and still read back.

```foundation
enum Level
```

#### Variants

##### `Low`

Recovers about 7% of the code.

```foundation
Low
```

##### `Medium`

Recovers about 15% of the code.

```foundation
Medium
```

##### `Quartile`

Recovers about 25% of the code.

```foundation
Quartile
```

##### `High`

Recovers about 30% of the code.

```foundation
High
```

## Functions

### `AlignmentPositions`

Lists the centres of the alignment patterns of a version.

```foundation
fn AlignmentPositions(version i32) num.Numbers
```

### `DataCodewords`

Counts the data codewords of a version at a level.

```foundation
fn DataCodewords(version i32, level Level) i32
```

### `DecodeAvailable`

Tells whether QR codes can be read: decoding loads libzbar at run time.

```foundation
fn DecodeAvailable() bool
```

### `DecodeGray`

Reads every QR code in an 8 bit grayscale image of width by height
pixels, one byte a pixel row after row; empty when none is found or
libzbar is missing.

```foundation
fn DecodeGray(gray bytes.Bytes, width i32, height i32) texts.List
```

### `DecodePixels`

Reads every QR code and barcode in RGBA pixels, also when the colours are inverted. The list holds pairs, as
DecodeSymbols. With resize a picture over 2400 pixels is made smaller, and one under 400 pixels is also tried larger.

```foundation
fn DecodePixels(pixels bytes.Bytes, width i32, height i32, stride u64, alpha bool, resize bool) texts.List
```

### `DecodeQrPixels`

Reads only the QR codes in RGBA pixels, dark on light. The list holds their texts. With resize a picture over 2400
pixels is made smaller, and one under 400 pixels is also tried larger.

```foundation
fn DecodeQrPixels(pixels bytes.Bytes, width i32, height i32, stride u64, alpha bool, resize bool) texts.List
```

### `DecodeSymbols`

Reads every QR code and barcode in an 8 bit grayscale image. The list holds pairs: the format id
("qr", "ean13", "ean8", "upca" or "code128") and the text.

```foundation
fn DecodeSymbols(gray bytes.Bytes, width i32, height i32) texts.List
```

### `DecodeTexture`

Reads every QR code in a texture, sampled down so that its longer side
is at most maxSide pixels.

```foundation
fn DecodeTexture(texture sit.Texture, maxSide i32) texts.List
```

### `DescribeError`

Describes an encode error in the user's language.

```foundation
fn DescribeError(error EncodeError) String
```

### `Draw`

Draws a code with its quiet border at a position, each module a square of
the given side, black on white.

```foundation
fn Draw(code Code, context sit.Canvas, x f64, y f64, module f64) void
```

### `EncodeBytes`

Encodes bytes with the smallest version between two bounds that fits;
a mask of -1 picks the best one.

```foundation
fn EncodeBytes(data num.Octets, level Level, minVersion i32, maxVersion i32, mask i32) Result<Code, EncodeError>
```

### `EncodeText`

Encodes the UTF-8 bytes of a text with the smallest version that fits;
a mask of -1 picks the best one.

```foundation
fn EncodeText(value String, level Level, mask i32) Result<Code, EncodeError>
```

### `FormatBits`

Returns the two bits the format information stores for a level.

```foundation
fn FormatBits(level Level) i32
```

### `FormatWord`

Returns the 15 bit format word for a level and a mask.

```foundation
fn FormatWord(level Level, mask i32) i32
```

### `LevelFromId`

Reads a one letter name back; anything unknown is Medium.

```foundation
fn LevelFromId(id String) Level
```

### `LevelId`

Returns the one letter name of a level: L, M, Q or H.

```foundation
fn LevelId(level Level) String
```

### `LevelLabel`

Returns the translated name of a level with the share it recovers.

```foundation
fn LevelLabel(level Level) String
```

### `Levels`

Lists the levels from the weakest to the strongest.

```foundation
fn Levels() [4]Level
```

### `MaskBit`

Tells whether a mask pattern flips the module at a position.

```foundation
fn MaskBit(mask i32, x i32, y i32) bool
```

### `MaxBytes`

Counts the bytes a version holds at a level.

```foundation
fn MaxBytes(version i32, level Level) i32
```

### `MaxVersion`

The largest QR version.

```foundation
fn MaxVersion() i32
```

### `MinVersion`

The smallest QR version.

```foundation
fn MinVersion() i32
```

### `NormalizeWifiSecurity`

Maps a security name to the WIFI: payload spelling: "WEP", "SAE", "WPA",
or "nopass" for an open network.

```foundation
fn NormalizeWifiSecurity(value String) String
```

### `Quiet`

The light modules kept around a code so readers find its edges.

```foundation
fn Quiet() i32
```

### `RawDataModules`

Counts the modules of a version that carry data and error correction.

```foundation
fn RawDataModules(version i32) i32
```

### `ToSurface`

Renders a code to a new image, each module a square of pixels.

```foundation
fn ToSurface(code Code, module i32) own sit.ImageSurface
```

### `WifiEscape`

Escapes the characters a WIFI: payload reserves with a backslash.

```foundation
fn WifiEscape(value String) String
```

### `WifiPayload`

Builds the WIFI: text phone cameras read to join a network.

```foundation
fn WifiPayload(ssid String, security String, password String, hidden bool) String
```
