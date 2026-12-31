---
title: sinty.assets
description: Public Foundation API of sinty.assets, generated from the .fn sources.
sidebar:
  order: 4
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/assets).

## Types

### `Asset`

A colour, fabric, trim or other piece that the creative applications share.

```foundation
struct Asset
```

Implements: `cells.Handle<Asset>`.

#### Methods

##### `App`

```foundation
fn App(self) String
```

##### `Clone`

```foundation
fn Clone(self) Asset
```

##### `Copy`

```foundation
fn Copy(self) Asset
```

##### `GetField`

Reads a field, or gives the fallback when it is missing.

```foundation
fn GetField(self, key String, fallback String) String
```

##### `GetNumber`

Reads a field as a number, or gives the fallback when it is missing or no number.

```foundation
fn GetNumber(self, key String, fallback f64) f64
```

##### `HasField`

```foundation
fn HasField(self, key String) bool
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

##### `Item`

Returns the asset as the toolkit keeps it.

```foundation
fn Item(self) sinty.Asset
```

##### `Kind`

```foundation
fn Kind(self) String
```

##### `Modified`

```foundation
fn Modified(self) i64
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Same`

```foundation
fn Same(self, other Asset) bool
```

##### `SetApp`

```foundation
fn SetApp(self, value String) void
```

##### `SetField`

```foundation
fn SetField(self, key String, value String) void
```

##### `SetIdValue`

```foundation
fn SetIdValue(self, value String) void
```

##### `SetKind`

```foundation
fn SetKind(self, value String) void
```

##### `SetModified`

```foundation
fn SetModified(self, value i64) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetVersion`

```foundation
fn SetVersion(self, value i32) void
```

##### `Version`

```foundation
fn Version(self) i32
```

### `AssetLibrary`

The library of the person, one file for every application.

```foundation
struct AssetLibrary
```

Implements: `cells.Handle<AssetLibrary>`.

#### Methods

##### `Add`

```foundation
fn Add(self, asset Asset) Result<Asset, values.Fault>
```

##### `Clone`

```foundation
fn Clone(self) AssetLibrary
```

##### `DisconnectHandler`

Ends a handler that OnChanged started.

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `Find`

Looks an asset up; the null asset stands for none.

```foundation
fn Find(self, id String) Asset
```

##### `FromDragText`

Reads the asset that was dropped from another application.

```foundation
fn FromDragText(self, value String) Asset
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `List`

Lists the assets of a kind that match the text of a search; empty texts take everything.

```foundation
fn List(self, kind Option<String>, query Option<String>) cells.List<Asset>
```

##### `OnChanged`

Runs the handler after every change, also of other applications.

```foundation
fn OnChanged(self, $handler fn() void) u64
```

##### `Path`

```foundation
fn Path(self) String
```

##### `Remove`

Removes an asset and tells whether it was there.

```foundation
fn Remove(self, id String) Result<bool, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other AssetLibrary) bool
```

##### `Update`

```foundation
fn Update(self, asset Asset) Result<bool, values.Fault>
```

## Functions

### `AssetLibraryDragText`

Returns the text an asset is dragged as between applications.

```foundation
fn AssetLibraryDragText(asset Asset) String
```

### `AssetLibraryGetDefault`

Returns the library of the person.

```foundation
fn AssetLibraryGetDefault() AssetLibrary
```

### `NewAsset`

Makes an asset with no name and no fields.

```foundation
fn NewAsset() Asset
```

### `NewAssetLibrary`

Opens an asset file; an empty path takes the one of the person.

```foundation
fn NewAssetLibrary(path String) AssetLibrary
```

### `NoAsset`

Returns the asset that stands for none.

```foundation
fn NoAsset() Asset
```

### `NoAssetLibrary`

Returns the library that stands for none.

```foundation
fn NoAssetLibrary() AssetLibrary
```
