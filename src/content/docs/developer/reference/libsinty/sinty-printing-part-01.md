---
title: sinty.printing part 1 of 2
description: Public Foundation API of sinty.printing, part 1 of 2, generated from the .fn sources.
sidebar:
  order: 40.333333333333336
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/printing).

Part 1 of 2 of the sinty.printing reference (178 declarations).

- [Package overview](/developer/reference/libsinty/sinty-printing/)
- [Next part](/developer/reference/libsinty/sinty-printing-part-02/)

## Types

### `CallbackSource`

```foundation
struct CallbackSource
```

Implements: `cells.Handle<CallbackSource>`.

#### Methods

##### `Base`

Returns the source as any code that prints takes it.

```foundation
fn Base(self) PageSource
```

##### `Clone`

```foundation
fn Clone(self) CallbackSource
```

##### `Format`

```foundation
fn Format(self) PageFormat
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Paginate`

```foundation
fn Paginate(self, formatValue PageFormat) Result<i32, values.Fault>
```

##### `PaginateFunc`

```foundation
fn PaginateFunc(self) PaginateFunc
```

##### `RenderFunc`

```foundation
fn RenderFunc(self) RenderPageFunc
```

##### `RenderPage`

```foundation
fn RenderPage(self, cr sit.Canvas, index i32) void
```

##### `Same`

```foundation
fn Same(self, other CallbackSource) bool
```

##### `SetFormat`

```foundation
fn SetFormat(self, value PageFormat) void
```

##### `SetPaginateFunc`

```foundation
fn SetPaginateFunc(self, value PaginateFunc) void
```

##### `SetRenderFunc`

```foundation
fn SetRenderFunc(self, value RenderPageFunc) void
```

### `CupsBackend`

```foundation
struct CupsBackend
```

Implements: `cells.Handle<CupsBackend>`.

#### Methods

##### `AddDiscovered`

```foundation
fn AddDiscovered(self, device DiscoveredPrinter, name String) Result<bool, values.Fault>
```

##### `AddPrinter`

```foundation
fn AddPrinter(self, name String, uri String, info String, location String, driver Option<String>) Result<bool, values.Fault>
```

##### `Admin`

```foundation
fn Admin(self, op IppOperation, name String) IppRequest
```

##### `Clone`

```foundation
fn Clone(self) CupsBackend
```

##### `Discover`

```foundation
fn Discover(self, cancellable streams.Cancellable) Result<cells.List<DiscoveredPrinter>, values.Fault>
```

##### `Features`

```foundation
fn Features(self) i32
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

##### `LegacyDrivers`

```foundation
fn LegacyDrivers(self) Result<cells.List<LegacyDriver>, values.Fault>
```

##### `RemovePrinter`

```foundation
fn RemovePrinter(self, name String) Result<bool, values.Fault>
```

##### `Run`

```foundation
fn Run(self, req IppRequest) Result<bool, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other CupsBackend) bool
```

##### `SetDefault`

```foundation
fn SetDefault(self, name String) Result<bool, values.Fault>
```

##### `SetDefaultOptions`

```foundation
fn SetDefaultOptions(self, name String, options JobOptions) Result<bool, values.Fault>
```

##### `SetInfo`

```foundation
fn SetInfo(self, name String, info String, location String) Result<bool, values.Fault>
```

##### `SetPaused`

```foundation
fn SetPaused(self, name String, paused bool) Result<bool, values.Fault>
```

##### `SetShared`

```foundation
fn SetShared(self, name String, shared bool) Result<bool, values.Fault>
```

### `DiscoveredPrinter`

```foundation
struct DiscoveredPrinter
```

Implements: `cells.Handle<DiscoveredPrinter>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) DiscoveredPrinter
```

##### `Driverless`

```foundation
fn Driverless(self) bool
```

##### `IconName`

```foundation
fn IconName(self) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Key`

```foundation
fn Key(self) String
```

##### `Location`

```foundation
fn Location(self) String
```

##### `MakeModel`

```foundation
fn MakeModel(self) String
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Same`

```foundation
fn Same(self, other DiscoveredPrinter) bool
```

##### `SetDriverless`

```foundation
fn SetDriverless(self, value bool) void
```

##### `SetKey`

```foundation
fn SetKey(self, value String) void
```

##### `SetLocation`

```foundation
fn SetLocation(self, value String) void
```

##### `SetMakeModel`

```foundation
fn SetMakeModel(self, value String) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetSource`

```foundation
fn SetSource(self, value String) void
```

##### `SetUri`

```foundation
fn SetUri(self, value String) void
```

##### `Source`

```foundation
fn Source(self) String
```

##### `Uri`

```foundation
fn Uri(self) String
```

### `ExtraOption`

```foundation
struct ExtraOption
```

Implements: `cells.Handle<ExtraOption>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) ExtraOption
```

##### `DefaultValue`

```foundation
fn DefaultValue(self) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Label`

```foundation
fn Label(self) String
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Same`

```foundation
fn Same(self, other ExtraOption) bool
```

##### `SetDefaultValue`

```foundation
fn SetDefaultValue(self, value String) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetTag`

```foundation
fn SetTag(self, value String) void
```

##### `SetValues`

```foundation
fn SetValues(self, value cells.List<String>) void
```

##### `Tag`

```foundation
fn Tag(self) String
```

##### `Values`

```foundation
fn Values(self) cells.List<String>
```

### `ExtraOptions`

```foundation
struct ExtraOptions
```

Implements: `cells.Handle<ExtraOptions>`.

#### Methods

##### `Add`

```foundation
fn Add(self, key String, kind ExtraKind, title String, subtitle Option<String>) ExtraSetting
```

##### `AddChoice`

```foundation
fn AddChoice(self, key String, title String, ids cells.List<String>, labels cells.List<String>, active String) ExtraSetting
```

##### `AddNote`

```foundation
fn AddNote(self, key String, title String, text String) ExtraSetting
```

##### `AddNumber`

```foundation
fn AddNumber(self, key String, title String, subtitle Option<String>, min f64, max f64, step f64, current f64, digits i32) ExtraSetting
```

##### `AddSwitch`

```foundation
fn AddSwitch(self, key String, title String, subtitle Option<String>, active bool) ExtraSetting
```

##### `Clone`

```foundation
fn Clone(self) ExtraOptions
```

##### `Description`

```foundation
fn Description(self) String
```

##### `DisconnectHandler`

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `EmitChanged`

```foundation
fn EmitChanged(self, key String, reflow bool) void
```

##### `Find`

```foundation
fn Find(self, key String) ExtraSetting
```

##### `ForgetChanged`

```foundation
fn ForgetChanged(self, id u64) void
```

##### `GetBool`

```foundation
fn GetBool(self, key String) bool
```

##### `GetChoice`

```foundation
fn GetChoice(self, key String) String
```

##### `GetNumber`

```foundation
fn GetNumber(self, key String) f64
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `IsVisible`

```foundation
fn IsVisible(self, key String) bool
```

##### `Items`

```foundation
fn Items(self) cells.List<ExtraSetting>
```

##### `List`

```foundation
fn List(self) cells.List<ExtraSetting>
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn(String, bool) void) u64
```

##### `Reset`

```foundation
fn Reset(self) void
```

##### `Restore`

```foundation
fn Restore(self, from cells.Map<String, appcore.Variant>) void
```

##### `Same`

```foundation
fn Same(self, other ExtraOptions) bool
```

##### `SetBool`

```foundation
fn SetBool(self, key String, v bool) void
```

##### `SetChoice`

```foundation
fn SetChoice(self, key String, id String) void
```

##### `SetDescription`

```foundation
fn SetDescription(self, value String) void
```

##### `SetList`

```foundation
fn SetList(self, value cells.List<ExtraSetting>) void
```

##### `SetNumber`

```foundation
fn SetNumber(self, key String, v f64) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, value String) void
```

##### `SetValue`

```foundation
fn SetValue(self, key String, v appcore.Variant) bool
```

##### `ShowWhen`

```foundation
fn ShowWhen(self, key String, dependsKey String, valuesValue cells.List<String>) void
```

##### `Store`

```foundation
fn Store(self, into cells.Map<String, appcore.Variant>) void
```

##### `Title`

```foundation
fn Title(self) String
```

### `ExtraSetting`

```foundation
struct ExtraSetting
```

Implements: `cells.Handle<ExtraSetting>`.

#### Methods

##### `Accepts`

```foundation
fn Accepts(self, v appcore.Variant) bool
```

##### `ChoiceIds`

```foundation
fn ChoiceIds(self) cells.List<String>
```

##### `ChoiceIndex`

```foundation
fn ChoiceIndex(self) i32
```

##### `ChoiceLabels`

```foundation
fn ChoiceLabels(self) cells.List<String>
```

##### `Clone`

```foundation
fn Clone(self) ExtraSetting
```

##### `DefaultValue`

```foundation
fn DefaultValue(self) appcore.Variant
```

##### `DependsKey`

```foundation
fn DependsKey(self) String
```

##### `DependsValues`

```foundation
fn DependsValues(self) cells.List<String>
```

##### `Digits`

```foundation
fn Digits(self) i32
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Key`

```foundation
fn Key(self) String
```

##### `Kind`

```foundation
fn Kind(self) ExtraKind
```

##### `Max`

```foundation
fn Max(self) f64
```

##### `Min`

```foundation
fn Min(self) f64
```

##### `Reflow`

```foundation
fn Reflow(self) bool
```

##### `Same`

```foundation
fn Same(self, other ExtraSetting) bool
```

##### `SetChoiceIds`

```foundation
fn SetChoiceIds(self, value cells.List<String>) void
```

##### `SetChoiceLabels`

```foundation
fn SetChoiceLabels(self, value cells.List<String>) void
```

##### `SetDefaultValue`

```foundation
fn SetDefaultValue(self, value appcore.Variant) void
```

##### `SetDependsKey`

```foundation
fn SetDependsKey(self, value String) void
```

##### `SetDependsValues`

```foundation
fn SetDependsValues(self, value cells.List<String>) void
```

##### `SetDigits`

```foundation
fn SetDigits(self, value i32) void
```

##### `SetKey`

```foundation
fn SetKey(self, value String) void
```

##### `SetKind`

```foundation
fn SetKind(self, value ExtraKind) void
```

##### `SetMax`

```foundation
fn SetMax(self, value f64) void
```

##### `SetMin`

```foundation
fn SetMin(self, value f64) void
```

##### `SetReflow`

```foundation
fn SetReflow(self, value bool) void
```

##### `SetStep`

```foundation
fn SetStep(self, value f64) void
```

##### `SetSubtitle`

```foundation
fn SetSubtitle(self, value String) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, value String) void
```

##### `SetValue`

```foundation
fn SetValue(self, value appcore.Variant) void
```

##### `Step`

```foundation
fn Step(self) f64
```

##### `Subtitle`

```foundation
fn Subtitle(self) String
```

##### `Title`

```foundation
fn Title(self) String
```

##### `Value`

```foundation
fn Value(self) appcore.Variant
```

### `InkBar`

```foundation
struct InkBar
```

Implements: `cells.Handle<InkBar>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) InkBar
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Marker`

```foundation
fn Marker(self) Marker
```

##### `RoundedLarge`

```foundation
fn RoundedLarge(self) bool
```

##### `Same`

```foundation
fn Same(self, other InkBar) bool
```

##### `SetMarker`

```foundation
fn SetMarker(self, value Marker) void
```

##### `SetRoundedLarge`

```foundation
fn SetRoundedLarge(self, value bool) void
```

##### `Snapshot`

```foundation
fn Snapshot(self, snapshot sit.Snapshot) void
```

### `InkLevels`

```foundation
struct InkLevels
```

Implements: `cells.Handle<InkLevels>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) InkLevels
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Large`

```foundation
fn Large(self) bool
```

##### `LargeRow`

```foundation
fn LargeRow(self, m Marker) sit.WidgetRef
```

##### `Same`

```foundation
fn Same(self, other InkLevels) bool
```

##### `SetLarge`

```foundation
fn SetLarge(self, value bool) void
```

##### `SetMarkers`

```foundation
fn SetMarkers(self, markers cells.List<Marker>) void
```

##### `SmallBar`

```foundation
fn SmallBar(self, m Marker) sit.WidgetRef
```

### `IppGroup`

```foundation
struct IppGroup
```

Implements: `cells.Handle<IppGroup>`.

#### Methods

##### `Boolean`

```foundation
fn Boolean(self, key String, fallback bool) bool
```

##### `Clone`

```foundation
fn Clone(self) IppGroup
```

##### `Collections`

```foundation
fn Collections(self, key String) cells.List<IppGroup>
```

##### `Dict`

```foundation
fn Dict(self) appcore.VariantDict
```

##### `Has`

```foundation
fn Has(self, key String) bool
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `Integer`

```foundation
fn Integer(self, key String, fallback i32) i32
```

##### `Ints`

```foundation
fn Ints(self, key String) cells.List<i32>
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Keys`

```foundation
fn Keys(self) cells.List<String>
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Raw`

```foundation
fn Raw(self, key String) appcore.Variant
```

##### `Same`

```foundation
fn Same(self, other IppGroup) bool
```

##### `SetDict`

```foundation
fn SetDict(self, value appcore.VariantDict) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetSource`

```foundation
fn SetSource(self, value appcore.Variant) void
```

##### `Source`

```foundation
fn Source(self) appcore.Variant
```

##### `Str`

```foundation
fn Str(self, key String) Option<String>
```

##### `Strs`

```foundation
fn Strs(self, key String) cells.List<String>
```

##### `Time`

```foundation
fn Time(self, key String) i64
```

### `IppRequest`

```foundation
struct IppRequest
```

Implements: `cells.Handle<IppRequest>`.

#### Methods

##### `Add`

```foundation
fn Add(self, group String, tag String, name String, valueValue appcore.Variant) IppRequest
```

##### `Attrs`

```foundation
fn Attrs(self) appcore.VariantBuilder
```

##### `Clone`

```foundation
fn Clone(self) IppRequest
```

##### `DocumentPath`

```foundation
fn DocumentPath(self) Option<String>
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `JobAttr`

```foundation
fn JobAttr(self, tag String, name String, valueValue appcore.Variant) IppRequest
```

##### `Operation`

```foundation
fn Operation(self) IppOperation
```

##### `OperationAttr`

```foundation
fn OperationAttr(self, tag String, name String, valueValue appcore.Variant) IppRequest
```

##### `PrinterAttr`

```foundation
fn PrinterAttr(self, tag String, name String, valueValue appcore.Variant) IppRequest
```

##### `PrinterUri`

```foundation
fn PrinterUri(self, valueValue String) IppRequest
```

##### `Requested`

```foundation
fn Requested(self, names cells.List<String>) IppRequest
```

##### `Resource`

```foundation
fn Resource(self) String
```

##### `Same`

```foundation
fn Same(self, other IppRequest) bool
```

##### `Send`

Sends the request on a worker and pauses the running work until the answer is there.

```foundation
fn Send(self, cancellable streams.Cancellable) Result<IppResponse, values.Fault>
```

##### `SendSync`

Sends the request and blocks until the answer is there.

```foundation
fn SendSync(self) Result<IppResponse, values.Fault>
```

##### `SetAttrs`

```foundation
fn SetAttrs(self, value appcore.VariantBuilder) void
```

##### `SetDocumentPath`

```foundation
fn SetDocumentPath(self, value Option<String>) void
```

##### `SetOperation`

```foundation
fn SetOperation(self, value IppOperation) void
```

##### `SetResource`

```foundation
fn SetResource(self, value String) void
```

##### `SetUri`

```foundation
fn SetUri(self, value Option<String>) void
```

##### `Uri`

```foundation
fn Uri(self) Option<String>
```

##### `User`

```foundation
fn User(self) IppRequest
```

### `IppResponse`

```foundation
struct IppResponse
```

Implements: `cells.Handle<IppResponse>`.

#### Methods

##### `Check`

```foundation
fn Check(self) Result<bool, values.Fault>
```

##### `Clone`

```foundation
fn Clone(self) IppResponse
```

##### `First`

```foundation
fn First(self, name String) IppGroup
```

##### `Groups`

```foundation
fn Groups(self) cells.List<IppGroup>
```

##### `GroupsOf`

```foundation
fn GroupsOf(self, name String) cells.List<IppGroup>
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Message`

```foundation
fn Message(self) String
```

##### `Ok`

```foundation
fn Ok(self) bool
```

##### `Same`

```foundation
fn Same(self, other IppResponse) bool
```

##### `SetGroups`

```foundation
fn SetGroups(self, value cells.List<IppGroup>) void
```

##### `SetMessage`

```foundation
fn SetMessage(self, value String) void
```

##### `SetStatus`

```foundation
fn SetStatus(self, value i32) void
```

##### `Status`

```foundation
fn Status(self) i32
```

### `JobInfo`

```foundation
struct JobInfo
```

Implements: `cells.Handle<JobInfo>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) JobInfo
```

##### `Completed`

```foundation
fn Completed(self) i64
```

##### `Created`

```foundation
fn Created(self) i64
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

##### `PagesDone`

```foundation
fn PagesDone(self) i32
```

##### `PagesTotal`

```foundation
fn PagesTotal(self) i32
```

##### `Printer`

```foundation
fn Printer(self) String
```

##### `Reasons`

```foundation
fn Reasons(self) cells.List<String>
```

##### `Same`

```foundation
fn Same(self, other JobInfo) bool
```

##### `SetCompleted`

```foundation
fn SetCompleted(self, value i64) void
```

##### `SetCreated`

```foundation
fn SetCreated(self, value i64) void
```

##### `SetIdValue`

```foundation
fn SetIdValue(self, value i32) void
```

##### `SetPagesDone`

```foundation
fn SetPagesDone(self, value i32) void
```

##### `SetPagesTotal`

```foundation
fn SetPagesTotal(self, value i32) void
```

##### `SetPrinter`

```foundation
fn SetPrinter(self, value String) void
```

##### `SetReasons`

```foundation
fn SetReasons(self, value cells.List<String>) void
```

##### `SetSizeKb`

```foundation
fn SetSizeKb(self, value i32) void
```

##### `SetState`

```foundation
fn SetState(self, value JobState) void
```

##### `SetStateMessage`

```foundation
fn SetStateMessage(self, value String) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, value String) void
```

##### `SetUser`

```foundation
fn SetUser(self, value String) void
```

##### `SizeKb`

```foundation
fn SizeKb(self) i32
```

##### `State`

```foundation
fn State(self) JobState
```

##### `StateMessage`

```foundation
fn StateMessage(self) String
```

##### `Title`

```foundation
fn Title(self) String
```

##### `User`

```foundation
fn User(self) String
```

### `JobOptions`

```foundation
struct JobOptions
```

Implements: `cells.Handle<JobOptions>`.

#### Methods

##### `AddJobAttributes`

```foundation
fn AddJobAttributes(self, req IppRequest, caps PrinterCapabilities) IppRequest
```

##### `AppOptions`

```foundation
fn AppOptions(self) cells.Map<String, appcore.Variant>
```

##### `Apply`

```foundation
fn Apply(self, dict appcore.Variant) void
```

##### `ApplyDefaults`

```foundation
fn ApplyDefaults(self, caps PrinterCapabilities) void
```

##### `Booklet`

```foundation
fn Booklet(self) bool
```

##### `Borders`

```foundation
fn Borders(self) bool
```

##### `Clone`

```foundation
fn Clone(self) JobOptions
```

##### `Collate`

```foundation
fn Collate(self) bool
```

##### `Copies`

```foundation
fn Copies(self) i32
```

##### `Copy`

```foundation
fn Copy(self) JobOptions
```

##### `Duplex`

```foundation
fn Duplex(self) Duplex
```

##### `Duplexed`

```foundation
fn Duplexed(self) bool
```

##### `Extras`

```foundation
fn Extras(self) cells.Map<String, String>
```

##### `Footer`

```foundation
fn Footer(self) String
```

##### `FromGtkSettings`

Takes over what the settings of a print portal request say.

```foundation
fn FromGtkSettings(self, s PrintSettings) void
```

##### `Geometry`

```foundation
fn Geometry(self, &widthPt f64, &heightPt f64) void
```

##### `Grayscale`

```foundation
fn Grayscale(self) bool
```

##### `Header`

```foundation
fn Header(self) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Landscape`

```foundation
fn Landscape(self) bool
```

##### `MarginBottom`

```foundation
fn MarginBottom(self) f64
```

##### `MarginLeft`

```foundation
fn MarginLeft(self) f64
```

##### `MarginRight`

```foundation
fn MarginRight(self) f64
```

##### `MarginTop`

```foundation
fn MarginTop(self) f64
```

##### `Margins`

```foundation
fn Margins(self) MarginsMode
```

##### `MarginsPt`

```foundation
fn MarginsPt(self, caps PrinterCapabilities, &top f64, &bottom f64, &left f64, &right f64) void
```

##### `Media`

```foundation
fn Media(self) String
```

##### `MediaSource`

```foundation
fn MediaSource(self) String
```

##### `MediaType`

```foundation
fn MediaType(self) String
```

##### `NupOrder`

```foundation
fn NupOrder(self) NupOrder
```

##### `NupOrderToGtk`

```foundation
fn NupOrderToGtk(self) NumberUpLayout
```

##### `OutputFormat`

```foundation
fn OutputFormat(self) OutputFormat
```

##### `OutputPath`

```foundation
fn OutputPath(self) String
```

##### `PageSet`

```foundation
fn PageSet(self) PageSet
```

##### `PagesPerSheet`

```foundation
fn PagesPerSheet(self) i32
```

##### `Printer`

```foundation
fn Printer(self) String
```

##### `Quality`

```foundation
fn Quality(self) i32
```

##### `RangeMode`

```foundation
fn RangeMode(self) RangeMode
```

##### `Ranges`

```foundation
fn Ranges(self) String
```

##### `Reverse`

```foundation
fn Reverse(self) bool
```

##### `Same`

```foundation
fn Same(self, other JobOptions) bool
```

##### `Scale`

```foundation
fn Scale(self) i32
```

##### `ScaleMode`

```foundation
fn ScaleMode(self) ScaleMode
```

##### `SetAppOptions`

```foundation
fn SetAppOptions(self, value cells.Map<String, appcore.Variant>) void
```

##### `SetBooklet`

```foundation
fn SetBooklet(self, value bool) void
```

##### `SetBorders`

```foundation
fn SetBorders(self, value bool) void
```

##### `SetCollate`

```foundation
fn SetCollate(self, value bool) void
```

##### `SetCopies`

```foundation
fn SetCopies(self, value i32) void
```

##### `SetDuplex`

```foundation
fn SetDuplex(self, value Duplex) void
```

##### `SetExtras`

```foundation
fn SetExtras(self, value cells.Map<String, String>) void
```

##### `SetFooter`

```foundation
fn SetFooter(self, value String) void
```

##### `SetGrayscale`

```foundation
fn SetGrayscale(self, value bool) void
```

##### `SetHeader`

```foundation
fn SetHeader(self, value String) void
```

##### `SetLandscape`

```foundation
fn SetLandscape(self, value bool) void
```

##### `SetMarginBottom`

```foundation
fn SetMarginBottom(self, value f64) void
```

##### `SetMarginLeft`

```foundation
fn SetMarginLeft(self, value f64) void
```

##### `SetMarginRight`

```foundation
fn SetMarginRight(self, value f64) void
```

##### `SetMarginTop`

```foundation
fn SetMarginTop(self, value f64) void
```

##### `SetMargins`

```foundation
fn SetMargins(self, value MarginsMode) void
```

##### `SetMedia`

```foundation
fn SetMedia(self, value String) void
```

##### `SetMediaSource`

```foundation
fn SetMediaSource(self, value String) void
```

##### `SetMediaType`

```foundation
fn SetMediaType(self, value String) void
```

##### `SetNupOrder`

```foundation
fn SetNupOrder(self, value NupOrder) void
```

##### `SetOutputFormat`

```foundation
fn SetOutputFormat(self, value OutputFormat) void
```

##### `SetOutputPath`

```foundation
fn SetOutputPath(self, value String) void
```

##### `SetPageSet`

```foundation
fn SetPageSet(self, value PageSet) void
```

##### `SetPagesPerSheet`

```foundation
fn SetPagesPerSheet(self, value i32) void
```

##### `SetPrinter`

```foundation
fn SetPrinter(self, value String) void
```

##### `SetQuality`

```foundation
fn SetQuality(self, value i32) void
```

##### `SetRangeMode`

```foundation
fn SetRangeMode(self, value RangeMode) void
```

##### `SetRanges`

```foundation
fn SetRanges(self, value String) void
```

##### `SetReverse`

```foundation
fn SetReverse(self, value bool) void
```

##### `SetScale`

```foundation
fn SetScale(self, value i32) void
```

##### `SetScaleMode`

```foundation
fn SetScaleMode(self, value ScaleMode) void
```

##### `SetWatermark`

```foundation
fn SetWatermark(self, value String) void
```

##### `SetWatermarkOpacity`

```foundation
fn SetWatermarkOpacity(self, value i32) void
```

##### `ToGtkSettings`

Returns the options as the settings the print portal gives to applications that render the document themselves.

```foundation
fn ToGtkSettings(self) PrintSettings
```

##### `ToVariant`

```foundation
fn ToVariant(self, includeTransient bool) appcore.Variant
```

##### `Watermark`

```foundation
fn Watermark(self) String
```

##### `WatermarkOpacity`

```foundation
fn WatermarkOpacity(self) i32
```

### `JobWatcher`

```foundation
struct JobWatcher
```

Implements: `cells.Handle<JobWatcher>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) JobWatcher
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
fn Same(self, other JobWatcher) bool
```

##### `Watch`

```foundation
fn Watch(self, printer Printer, jobId i32, title String) void
```

### `LayoutSpec`

```foundation
struct LayoutSpec
```

Implements: `cells.Handle<LayoutSpec>`.

#### Methods

##### `Booklet`

```foundation
fn Booklet(self) bool
```

##### `Clone`

```foundation
fn Clone(self) LayoutSpec
```

##### `Gutter`

```foundation
fn Gutter(self) f64
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Order`

```foundation
fn Order(self) NupOrder
```

##### `PageHeight`

```foundation
fn PageHeight(self) f64
```

##### `PageSet`

```foundation
fn PageSet(self) PageSet
```

##### `PageWidth`

```foundation
fn PageWidth(self) f64
```

##### `PagesPerSheet`

```foundation
fn PagesPerSheet(self) i32
```

##### `Reverse`

```foundation
fn Reverse(self) bool
```

##### `Same`

```foundation
fn Same(self, other LayoutSpec) bool
```

##### `ScaleMode`

```foundation
fn ScaleMode(self) ScaleMode
```

##### `ScalePercent`

```foundation
fn ScalePercent(self) f64
```

##### `SetBooklet`

```foundation
fn SetBooklet(self, value bool) void
```

##### `SetGutter`

```foundation
fn SetGutter(self, value f64) void
```

##### `SetOrder`

```foundation
fn SetOrder(self, value NupOrder) void
```

##### `SetPageHeight`

```foundation
fn SetPageHeight(self, value f64) void
```

##### `SetPageSet`

```foundation
fn SetPageSet(self, value PageSet) void
```

##### `SetPageWidth`

```foundation
fn SetPageWidth(self, value f64) void
```

##### `SetPagesPerSheet`

```foundation
fn SetPagesPerSheet(self, value i32) void
```

##### `SetReverse`

```foundation
fn SetReverse(self, value bool) void
```

##### `SetScaleMode`

```foundation
fn SetScaleMode(self, value ScaleMode) void
```

##### `SetScalePercent`

```foundation
fn SetScalePercent(self, value f64) void
```

##### `SetSheetHeight`

```foundation
fn SetSheetHeight(self, value f64) void
```

##### `SetSheetWidth`

```foundation
fn SetSheetWidth(self, value f64) void
```

##### `SheetHeight`

```foundation
fn SheetHeight(self) f64
```

##### `SheetWidth`

```foundation
fn SheetWidth(self) f64
```

### `LegacyDriver`

```foundation
struct LegacyDriver
```

Implements: `cells.Handle<LegacyDriver>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) LegacyDriver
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

##### `Make`

```foundation
fn Make(self) String
```

##### `MakeModel`

```foundation
fn MakeModel(self) String
```

##### `Same`

```foundation
fn Same(self, other LegacyDriver) bool
```

##### `SetIdValue`

```foundation
fn SetIdValue(self, value String) void
```

##### `SetMake`

```foundation
fn SetMake(self, value String) void
```

##### `SetMakeModel`

```foundation
fn SetMakeModel(self, value String) void
```

### `Marker`

```foundation
struct Marker
```

Implements: `cells.Handle<Marker>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) Marker
```

##### `Color`

```foundation
fn Color(self) String
```

##### `HighLevel`

```foundation
fn HighLevel(self) i32
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Known`

```foundation
fn Known(self) bool
```

##### `Level`

```foundation
fn Level(self) i32
```

##### `Low`

```foundation
fn Low(self) bool
```

##### `LowLevel`

```foundation
fn LowLevel(self) i32
```

##### `MarkerType`

```foundation
fn MarkerType(self) String
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Rgba`

```foundation
fn Rgba(self) sit.Rgba
```

##### `Same`

```foundation
fn Same(self, other Marker) bool
```

##### `SetColor`

```foundation
fn SetColor(self, value String) void
```

##### `SetHighLevel`

```foundation
fn SetHighLevel(self, value i32) void
```

##### `SetLevel`

```foundation
fn SetLevel(self, value i32) void
```

##### `SetLowLevel`

```foundation
fn SetLowLevel(self, value i32) void
```

##### `SetMarkerType`

```foundation
fn SetMarkerType(self, value String) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

### `MediaSize`

```foundation
struct MediaSize
```

Implements: `cells.Handle<MediaSize>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) MediaSize
```

##### `HeightMm`

```foundation
fn HeightMm(self) f64
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Keyword`

```foundation
fn Keyword(self) String
```

##### `Label`

```foundation
fn Label(self) String
```

##### `Same`

```foundation
fn Same(self, other MediaSize) bool
```

##### `SetHeightMm`

```foundation
fn SetHeightMm(self, value f64) void
```

##### `SetKeyword`

```foundation
fn SetKeyword(self, value String) void
```

##### `SetWidthMm`

```foundation
fn SetWidthMm(self, value f64) void
```

##### `WidthMm`

```foundation
fn WidthMm(self) f64
```

### `OperationFactory`

```foundation
struct OperationFactory
```

Implements: `cells.Handle<OperationFactory>`.

#### Methods

##### `Call`

```foundation
fn Call(self) PrintOperation
```

##### `Clone`

```foundation
fn Clone(self) OperationFactory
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
fn Same(self, other OperationFactory) bool
```

### `OperationSource`

```foundation
struct OperationSource
```

Implements: `cells.Handle<OperationSource>`.

#### Methods

##### `Base`

Returns the source as any code that prints takes it.

```foundation
fn Base(self) PageSource
```

##### `CanReflow`

```foundation
fn CanReflow(self) bool
```

##### `Clone`

```foundation
fn Clone(self) OperationSource
```

##### `Factory`

```foundation
fn Factory(self) OperationFactory
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `LastOperation`

```foundation
fn LastOperation(self) PrintOperation
```

##### `Op`

```foundation
fn Op(self) PrintOperation
```

##### `Pages`

```foundation
fn Pages(self) cells.List<drawing.Picture>
```

##### `Paginate`

```foundation
fn Paginate(self, formatValue PageFormat) Result<i32, values.Fault>
```

##### `Parent`

```foundation
fn Parent(self) Option<sit.Window>
```

##### `ReadOperation`

```foundation
fn ReadOperation(self, o PrintOperation) void
```

##### `RenderPage`

```foundation
fn RenderPage(self, cr sit.Canvas, index i32) void
```

##### `Same`

```foundation
fn Same(self, other OperationSource) bool
```

##### `SetFactory`

```foundation
fn SetFactory(self, value OperationFactory) void
```

##### `SetLastOperation`

```foundation
fn SetLastOperation(self, value PrintOperation) void
```

##### `SetOp`

```foundation
fn SetOp(self, value PrintOperation) void
```

##### `SetPages`

```foundation
fn SetPages(self, value cells.List<drawing.Picture>) void
```

##### `SetParent`

```foundation
fn SetParent(self, value Option<sit.Window>) void
```

##### `SetUsed`

```foundation
fn SetUsed(self, value bool) void
```

##### `Used`

```foundation
fn Used(self) bool
```

### `PageFormat`

```foundation
struct PageFormat
```

Implements: `cells.Handle<PageFormat>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) PageFormat
```

##### `ContentHeight`

```foundation
fn ContentHeight(self) f64
```

##### `ContentWidth`

```foundation
fn ContentWidth(self) f64
```

##### `Height`

```foundation
fn Height(self) f64
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Landscape`

```foundation
fn Landscape(self) bool
```

##### `MarginBottom`

```foundation
fn MarginBottom(self) f64
```

##### `MarginLeft`

```foundation
fn MarginLeft(self) f64
```

##### `MarginRight`

```foundation
fn MarginRight(self) f64
```

##### `MarginTop`

```foundation
fn MarginTop(self) f64
```

##### `Media`

```foundation
fn Media(self) String
```

##### `Same`

```foundation
fn Same(self, other PageFormat) bool
```

##### `SameLayout`

```foundation
fn SameLayout(self, other PageFormat) bool
```

##### `SetHeight`

```foundation
fn SetHeight(self, value f64) void
```

##### `SetLandscape`

```foundation
fn SetLandscape(self, value bool) void
```

##### `SetMarginBottom`

```foundation
fn SetMarginBottom(self, value f64) void
```

##### `SetMarginLeft`

```foundation
fn SetMarginLeft(self, value f64) void
```

##### `SetMarginRight`

```foundation
fn SetMarginRight(self, value f64) void
```

##### `SetMarginTop`

```foundation
fn SetMarginTop(self, value f64) void
```

##### `SetMedia`

```foundation
fn SetMedia(self, value String) void
```

##### `SetWidth`

```foundation
fn SetWidth(self, value f64) void
```

##### `ToPageSetup`

```foundation
fn ToPageSetup(self) PageSetup
```

##### `Width`

```foundation
fn Width(self) f64
```

### `PageRange`

A run of pages, counted from zero, both ends included.

```foundation
struct PageRange
```

#### Fields

##### `Start`

```foundation
Start i32
```

##### `End`

```foundation
End i32
```

### `PageSetup`

The paper, its orientation and its margins, which are in points.

```foundation
struct PageSetup
```

Implements: `cells.Handle<PageSetup>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) PageSetup
```

##### `GetBottomMargin`

```foundation
fn GetBottomMargin(self) f64
```

##### `GetLeftMargin`

```foundation
fn GetLeftMargin(self) f64
```

##### `GetOrientation`

```foundation
fn GetOrientation(self) PageOrientation
```

##### `GetPaperSize`

```foundation
fn GetPaperSize(self) Paper
```

##### `GetRightMargin`

```foundation
fn GetRightMargin(self) f64
```

##### `GetTopMargin`

```foundation
fn GetTopMargin(self) f64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other PageSetup) bool
```

##### `SetMargins`

```foundation
fn SetMargins(self, top f64, bottom f64, left f64, right f64) void
```

##### `SetOrientation`

```foundation
fn SetOrientation(self, value PageOrientation) void
```

##### `SetPaperSize`

```foundation
fn SetPaperSize(self, value Paper) void
```

##### `ToVariant`

Returns the setup as the dictionary the print portal passes on.

```foundation
fn ToVariant(self) appcore.Variant
```

### `PageSetupDialog`

```foundation
struct PageSetupDialog
```

Implements: `cells.Handle<PageSetupDialog>`.

#### Methods

##### `Applied`

```foundation
fn Applied(self) bool
```

##### `Build`

```foundation
fn Build(self) void
```

##### `Clone`

```foundation
fn Clone(self) PageSetupDialog
```

##### `DisconnectHandler`

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `EmitFinished`

```foundation
fn EmitFinished(self, applied bool) void
```

##### `ForgetFinished`

```foundation
fn ForgetFinished(self, id u64) void
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `LandscapeBtn`

```foundation
fn LandscapeBtn(self) sit.ToggleButton
```

##### `MarginRows`

```foundation
fn MarginRows(self) cells.List<sinty.SpinRow>
```

##### `MarginsDrop`

```foundation
fn MarginsDrop(self) sinty.ChoiceButton
```

##### `OnFinished`

```foundation
fn OnFinished(self, $handler fn(bool) void) u64
```

##### `Options`

```foundation
fn Options(self) JobOptions
```

##### `PaperDrop`

```foundation
fn PaperDrop(self) sinty.ChoiceButton
```

##### `PaperKeys`

```foundation
fn PaperKeys(self) cells.List<String>
```

##### `Same`

```foundation
fn Same(self, other PageSetupDialog) bool
```

##### `SetApplied`

```foundation
fn SetApplied(self, value bool) void
```

##### `SetLandscapeBtn`

```foundation
fn SetLandscapeBtn(self, value sit.ToggleButton) void
```

##### `SetMarginRows`

```foundation
fn SetMarginRows(self, value cells.List<sinty.SpinRow>) void
```

##### `SetMarginsDrop`

```foundation
fn SetMarginsDrop(self, value sinty.ChoiceButton) void
```

##### `SetOptions`

```foundation
fn SetOptions(self, value JobOptions) void
```

##### `SetPaperDrop`

```foundation
fn SetPaperDrop(self, value sinty.ChoiceButton) void
```

##### `SetPaperKeys`

```foundation
fn SetPaperKeys(self, value cells.List<String>) void
```

##### `SyncMargins`

```foundation
fn SyncMargins(self) void
```

### `PageSource`

```foundation
struct PageSource
```

Implements: `cells.Handle<PageSource>`.

#### Methods

##### `AsCallbackSource`

```foundation
fn AsCallbackSource(self) CallbackSource
```

##### `AsOperationSource`

```foundation
fn AsOperationSource(self) OperationSource
```

##### `AsSampleSource`

```foundation
fn AsSampleSource(self) SampleSource
```

##### `AsSnapshotSource`

```foundation
fn AsSnapshotSource(self) SnapshotSource
```

##### `AsTextBufferSource`

```foundation
fn AsTextBufferSource(self) TextBufferSource
```

##### `CanReflow`

```foundation
fn CanReflow(self) bool
```

##### `Clone`

```foundation
fn Clone(self) PageSource
```

##### `CurrentPage`

```foundation
fn CurrentPage(self) i32
```

##### `DocumentPages`

```foundation
fn DocumentPages(self) i32
```

##### `ExtraOptions`

```foundation
fn ExtraOptions(self) ExtraOptions
```

##### `HasSelection`

```foundation
fn HasSelection(self) bool
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `ImposesPages`

```foundation
fn ImposesPages(self) bool
```

##### `IsCallbackSource`

```foundation
fn IsCallbackSource(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `IsOperationSource`

```foundation
fn IsOperationSource(self) bool
```

##### `IsSampleSource`

```foundation
fn IsSampleSource(self) bool
```

##### `IsSnapshotSource`

```foundation
fn IsSnapshotSource(self) bool
```

##### `IsTextBufferSource`

```foundation
fn IsTextBufferSource(self) bool
```

##### `PageHeight`

```foundation
fn PageHeight(self) f64
```

##### `PageSelection`

```foundation
fn PageSelection(self) cells.List<i32>
```

##### `PageWidth`

```foundation
fn PageWidth(self) f64
```

##### `Paginate`

```foundation
fn Paginate(self, formatValue PageFormat) Result<i32, values.Fault>
```

##### `PrintSelection`

```foundation
fn PrintSelection(self) bool
```

##### `RenderPage`

```foundation
fn RenderPage(self, cr sit.Canvas, index i32) void
```

##### `RouteCanReflow`

Lets a subclass say whether a new page format changes its layout.

```foundation
fn RouteCanReflow(self, $call fn(PageSource) bool) void
```

##### `RouteImposesPages`

Lets a subclass say whether it arranges several pages on a sheet itself.

```foundation
fn RouteImposesPages(self, $call fn(PageSource) bool) void
```

##### `RoutePaginate`

Lets a subclass lay the document out.

```foundation
fn RoutePaginate(self, $call fn(PageSource, PageFormat) Result<i32, values.Fault>) void
```

##### `RouteRenderPage`

Lets a subclass draw a page.

```foundation
fn RouteRenderPage(self, $call fn(PageSource, sit.Canvas, i32) void) void
```

##### `Same`

```foundation
fn Same(self, other PageSource) bool
```

##### `SetCurrentPage`

```foundation
fn SetCurrentPage(self, value i32) void
```

##### `SetDocumentPages`

```foundation
fn SetDocumentPages(self, value i32) void
```

##### `SetExtraOptions`

```foundation
fn SetExtraOptions(self, value ExtraOptions) void
```

##### `SetHasSelection`

```foundation
fn SetHasSelection(self, value bool) void
```

##### `SetPageHeight`

```foundation
fn SetPageHeight(self, value f64) void
```

##### `SetPageSelection`

```foundation
fn SetPageSelection(self, value cells.List<i32>) void
```

##### `SetPageWidth`

```foundation
fn SetPageWidth(self, value f64) void
```

##### `SetPrintSelection`

```foundation
fn SetPrintSelection(self, value bool) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, value String) void
```

##### `Title`

```foundation
fn Title(self) String
```

### `PaginateFunc`

```foundation
struct PaginateFunc
```

Implements: `cells.Handle<PaginateFunc>`.

#### Methods

##### `Call`

```foundation
fn Call(self, formatValue PageFormat) i32
```

##### `Clone`

```foundation
fn Clone(self) PaginateFunc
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
fn Same(self, other PaginateFunc) bool
```

### `Paper`

```foundation
struct Paper
```

#### Fields

##### `Name`

```foundation
Name String
```

##### `DisplayName`

```foundation
DisplayName String
```

##### `Width`

```foundation
Width f64
```

##### `Height`

```foundation
Height f64
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Paper
```

### `Paragraph`

```foundation
struct Paragraph
```

Implements: `cells.Handle<Paragraph>`.

#### Methods

##### `Above`

```foundation
fn Above(self) f64
```

##### `Below`

```foundation
fn Below(self) f64
```

##### `Clone`

```foundation
fn Clone(self) Paragraph
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Layout`

```foundation
fn Layout(self) drawing.TextLayout
```

##### `Left`

```foundation
fn Left(self) f64
```

##### `Same`

```foundation
fn Same(self, other Paragraph) bool
```

##### `SetAbove`

```foundation
fn SetAbove(self, value f64) void
```

##### `SetBelow`

```foundation
fn SetBelow(self, value f64) void
```

##### `SetLayout`

```foundation
fn SetLayout(self, value drawing.TextLayout) void
```

##### `SetLeft`

```foundation
fn SetLeft(self, value f64) void
```

### `Placement`

```foundation
struct Placement
```

#### Fields

##### `Page`

```foundation
Page i32
```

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

##### `Rotated`

```foundation
Rotated bool
```

##### `Scale`

```foundation
Scale f64
```

### `PresetStore`

```foundation
struct PresetStore
```

Implements: `cells.Handle<PresetStore>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) PresetStore
```

##### `DeletePreset`

```foundation
fn DeletePreset(self, name String) Result<bool, values.Fault>
```

##### `DisconnectHandler`

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `EmitChanged`

```foundation
fn EmitChanged(self) void
```

##### `ForgetChanged`

```foundation
fn ForgetChanged(self, id u64) void
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `LastUsed`

```foundation
fn LastUsed(self, appId String) JobOptions
```

##### `ListPresets`

```foundation
fn ListPresets(self) cells.List<String>
```

##### `Load`

```foundation
fn Load(self) platform.KeyFile
```

##### `LoadPreset`

```foundation
fn LoadPreset(self, name String) JobOptions
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn() void) u64
```

##### `Path`

```foundation
fn Path(self) String
```

##### `Read`

```foundation
fn Read(self, kf platform.KeyFile, group String) JobOptions
```

##### `Remember`

```foundation
fn Remember(self, appId String, options JobOptions) void
```

##### `Same`

```foundation
fn Same(self, other PresetStore) bool
```

##### `SavePreset`

```foundation
fn SavePreset(self, name String, options JobOptions) Result<bool, values.Fault>
```

##### `SetPath`

```foundation
fn SetPath(self, value String) void
```

##### `Store`

```foundation
fn Store(self, kf platform.KeyFile) Result<bool, values.Fault>
```

### `PreviewStage`

```foundation
struct PreviewStage
```

Implements: `cells.Handle<PreviewStage>`.

#### Methods

##### `ApplySides`

```foundation
fn ApplySides(self, renderer SheetRenderer, sides cells.List<SheetSide>) void
```

##### `Bubble`

```foundation
fn Bubble(self, icon String, tip String) sit.Button
```

##### `Clone`

```foundation
fn Clone(self) PreviewStage
```

##### `Current`

```foundation
fn Current(self) i32
```

##### `DisconnectHandler`

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `EmitSideChanged`

```foundation
fn EmitSideChanged(self, index i32) void
```

##### `FitZoom`

```foundation
fn FitZoom(self) f64
```

##### `ForgetSideChanged`

```foundation
fn ForgetSideChanged(self, id u64) void
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `MessagePage`

```foundation
fn MessagePage(self) sinty.StatusPage
```

##### `NextBtn`

```foundation
fn NextBtn(self) sit.Button
```

##### `OnSideChanged`

```foundation
fn OnSideChanged(self, $handler fn(i32) void) u64
```

##### `Position`

```foundation
fn Position(self) sit.Label
```

##### `PrevBtn`

```foundation
fn PrevBtn(self) sit.Button
```

##### `Renderer`

```foundation
fn Renderer(self) SheetRenderer
```

##### `Same`

```foundation
fn Same(self, other PreviewStage) bool
```

##### `Scroller`

```foundation
fn Scroller(self) sit.ScrolledWindow
```

##### `SetCurrent`

```foundation
fn SetCurrent(self, value i32) void
```

##### `SetLoading`

```foundation
fn SetLoading(self) void
```

##### `SetMessage`

```foundation
fn SetMessage(self, title String, description String) void
```

##### `SetMessagePage`

```foundation
fn SetMessagePage(self, value sinty.StatusPage) void
```

##### `SetNextBtn`

```foundation
fn SetNextBtn(self, value sit.Button) void
```

##### `SetPosition`

```foundation
fn SetPosition(self, value sit.Label) void
```

##### `SetPrevBtn`

```foundation
fn SetPrevBtn(self, value sit.Button) void
```

##### `SetRenderer`

```foundation
fn SetRenderer(self, value SheetRenderer) void
```

##### `SetScroller`

```foundation
fn SetScroller(self, value sit.ScrolledWindow) void
```

##### `SetSides`

```foundation
fn SetSides(self, value cells.List<SheetSide>) void
```

##### `SetStack`

```foundation
fn SetStack(self, value sit.Stack) void
```

##### `SetThumbScroller`

```foundation
fn SetThumbScroller(self, value sit.ScrolledWindow) void
```

##### `SetThumbs`

```foundation
fn SetThumbs(self, value sit.Box) void
```

##### `SetView`

```foundation
fn SetView(self, value SheetView) void
```

##### `SetZoom`

```foundation
fn SetZoom(self, z f64) void
```

##### `SetZoomLabel`

```foundation
fn SetZoomLabel(self, value sit.Button) void
```

##### `ShowSide`

```foundation
fn ShowSide(self, index i32) void
```

##### `Sides`

```foundation
fn Sides(self) cells.List<SheetSide>
```

##### `Stack`

```foundation
fn Stack(self) sit.Stack
```

##### `StepZoom`

```foundation
fn StepZoom(self, dir i32) void
```

##### `ThumbScroller`

```foundation
fn ThumbScroller(self) sit.ScrolledWindow
```

##### `Thumbs`

```foundation
fn Thumbs(self) sit.Box
```

##### `View`

```foundation
fn View(self) SheetView
```

##### `ZoomLabel`

```foundation
fn ZoomLabel(self) sit.Button
```

### `PrintContext`

The page a print operation is drawing on, measured in points inside the margins.

```foundation
struct PrintContext
```

Implements: `cells.Handle<PrintContext>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) PrintContext
```

##### `GetHeight`

Returns the height of the printable area.

```foundation
fn GetHeight(self) f64
```

##### `GetPageSetup`

Returns the paper and the margins.

```foundation
fn GetPageSetup(self) PageSetup
```

##### `GetWidth`

Returns the width of the printable area.

```foundation
fn GetWidth(self) f64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other PrintContext) bool
```

### `PrintDialog`

```foundation
struct PrintDialog
```

Implements: `cells.Handle<PrintDialog>`.

#### Methods

##### `AddNearby`

```foundation
fn AddNearby(self, d DiscoveredPrinter) void
```

##### `AdvancedRow`

```foundation
fn AdvancedRow(self) sinty.ExpanderRow
```

##### `AdvancedRows`

```foundation
fn AdvancedRows(self) cells.List<sit.WidgetRef>
```

##### `AppId`

```foundation
fn AppId(self) String
```

##### `ApplyOnly`

```foundation
fn ApplyOnly(self) bool
```

##### `Banner`

```foundation
fn Banner(self) sinty.Banner
```

##### `BookletRow`

```foundation
fn BookletRow(self) sinty.SwitchRow
```

##### `BordersRow`

```foundation
fn BordersRow(self) sinty.SwitchRow
```

##### `Build`

```foundation
fn Build(self) void
```

##### `BuildDevice`

```foundation
fn BuildDevice(self) sinty.PreferencesGroup
```

##### `BuildExtras`

```foundation
fn BuildExtras(self, extras ExtraOptions) sit.WidgetRef
```

##### `BuildLayout`

```foundation
fn BuildLayout(self) sit.WidgetRef
```

##### `BuildMore`

```foundation
fn BuildMore(self) sit.WidgetRef
```

##### `BuildOutput`

```foundation
fn BuildOutput(self) sinty.PreferencesGroup
```

##### `BuildPages`

```foundation
fn BuildPages(self) sit.WidgetRef
```

##### `BuildPresets`

```foundation
fn BuildPresets(self) sit.WidgetRef
```

##### `Busy`

```foundation
fn Busy(self) bool
```

##### `Capabilities`

```foundation
fn Capabilities(self) PrinterCapabilities
```

##### `ChoosePath`

```foundation
fn ChoosePath(self, png bool) Option<String>
```

##### `Clone`

```foundation
fn Clone(self) PrintDialog
```

##### `CollateRow`

```foundation
fn CollateRow(self) sinty.SwitchRow
```

##### `ColorDrop`

```foundation
fn ColorDrop(self) sinty.ChoiceButton
```

##### `ColorRow`

```foundation
fn ColorRow(self) sinty.ActionRow
```

##### `Confirm`

```foundation
fn Confirm(self) void
```

##### `CopiesRow`

```foundation
fn CopiesRow(self) sinty.SpinRow
```

##### `DeviceGroup`

```foundation
fn DeviceGroup(self) sinty.PreferencesGroup
```

##### `DisconnectHandler`

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `DocumentSelection`

```foundation
fn DocumentSelection(self, src PageSource, &problem Option<String>) cells.List<i32>
```

##### `Drop`

```foundation
fn Drop(self, labels cells.List<String>, accessible String) sinty.ChoiceButton
```

##### `DuplexDrop`

```foundation
fn DuplexDrop(self) sinty.ChoiceButton
```

##### `DuplexRow`

```foundation
fn DuplexRow(self) sinty.ActionRow
```

##### `EmitFinished`

```foundation
fn EmitFinished(self, result DialogResult) void
```

##### `ExtraRows`

```foundation
fn ExtraRows(self) cells.Map<String, sit.WidgetRef>
```

##### `ExtrasGroup`

```foundation
fn ExtrasGroup(self) Option<sinty.PreferencesGroup>
```

##### `FillPresets`

```foundation
fn FillPresets(self) void
```

##### `Finish`

```foundation
fn Finish(self) void
```

##### `FooterDrop`

```foundation
fn FooterDrop(self) sinty.ChoiceButton
```

##### `FooterTemplate`

```foundation
fn FooterTemplate(self, i u32) String
```

##### `ForgetFinished`

```foundation
fn ForgetFinished(self, id u64) void
```

##### `FormatDrop`

```foundation
fn FormatDrop(self) sinty.ChoiceButton
```

##### `Generation`

```foundation
fn Generation(self) i32
```

##### `HeaderDrop`

```foundation
fn HeaderDrop(self) sinty.ChoiceButton
```

##### `HeaderTemplate`

```foundation
fn HeaderTemplate(self, i u32) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `Impose`

```foundation
fn Impose(self, formatValue PageFormat) void
```

##### `IndexOf`

```foundation
fn IndexOf(self, list cells.List<String>, v String) u32
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `JobId`

```foundation
fn JobId(self) i32
```

##### `LandscapeBtn`

```foundation
fn LandscapeBtn(self) sit.ToggleButton
```

##### `LastSelection`

```foundation
fn LastSelection(self) cells.List<i32>
```

##### `LoadPrinters`

```foundation
fn LoadPrinters(self) void
```

##### `MarginRows`

```foundation
fn MarginRows(self) cells.List<sinty.SpinRow>
```

##### `MarginsDrop`

```foundation
fn MarginsDrop(self) sinty.ChoiceButton
```

##### `NPages`

```foundation
fn NPages(self) i32
```

##### `NativeWindow`

Returns the window of the dialog, for a caller that shows it itself.

```foundation
fn NativeWindow(self) Option<sit.Window>
```

##### `NupActionRow`

```foundation
fn NupActionRow(self) sinty.ActionRow
```

##### `NupDrop`

```foundation
fn NupDrop(self) sinty.ChoiceButton
```

##### `OnChanged`

```foundation
fn OnChanged(self, reflow bool) void
```

##### `OnFinished`

```foundation
fn OnFinished(self, $handler fn(DialogResult) void) u64
```

##### `OpenDialog`

Shows the dialog.

```foundation
fn OpenDialog(self) void
```

##### `Options`

```foundation
fn Options(self) JobOptions
```

##### `OrderDrop`

```foundation
fn OrderDrop(self) sinty.ChoiceButton
```

##### `OrderRow`

```foundation
fn OrderRow(self) sinty.ActionRow
```

##### `OrientationIcon`

```foundation
fn OrientationIcon(self, landscape bool) sit.WidgetRef
```

##### `OutputGroup`

```foundation
fn OutputGroup(self) sinty.PreferencesGroup
```

##### `PagesetDrop`

```foundation
fn PagesetDrop(self) sinty.ChoiceButton
```

##### `PaginatedFormat`

```foundation
fn PaginatedFormat(self) PageFormat
```

##### `PaperDrop`

```foundation
fn PaperDrop(self) sinty.ChoiceButton
```

##### `PaperKeys`

```foundation
fn PaperKeys(self) cells.List<String>
```

##### `PendingReflow`

```foundation
fn PendingReflow(self) bool
```

##### `Picker`

```foundation
fn Picker(self) PrinterPicker
```

##### `PortraitBtn`

```foundation
fn PortraitBtn(self) sit.ToggleButton
```

##### `PresetDrop`

```foundation
fn PresetDrop(self) sinty.ChoiceButton
```

##### `PresetNames`

```foundation
fn PresetNames(self) cells.List<String>
```

##### `PrintButton`

```foundation
fn PrintButton(self) sit.Button
```

##### `Printer`

```foundation
fn Printer(self) Printer
```

##### `QualityDrop`

```foundation
fn QualityDrop(self) sinty.ChoiceButton
```

##### `QualityRow`

```foundation
fn QualityRow(self) sinty.ActionRow
```

##### `QualityValues`

```foundation
fn QualityValues(self) cells.List<i32>
```

##### `RangeDrop`

```foundation
fn RangeDrop(self) sinty.ChoiceButton
```

##### `RangeEntry`

```foundation
fn RangeEntry(self) sinty.EntryRow
```

##### `RangeModes`

```foundation
fn RangeModes(self) cells.List<RangeMode>
```

##### `ReadWidgets`

```foundation
fn ReadWidgets(self) void
```

##### `RebuildAdvanced`

```foundation
fn RebuildAdvanced(self, caps PrinterCapabilities) void
```

##### `Refresh`

```foundation
fn Refresh(self, reflow bool) void
```

##### `Renderer`

```foundation
fn Renderer(self) SheetRenderer
```

##### `Result`

```foundation
fn Result(self) DialogResult
```

##### `ReverseRow`

```foundation
fn ReverseRow(self) sinty.SwitchRow
```

##### `RowWith`

```foundation
fn RowWith(self, g sinty.PreferencesGroup, title String, suffix sit.WidgetRef, subtitle Option<String>) sinty.ActionRow
```

##### `Same`

```foundation
fn Same(self, other PrintDialog) bool
```

##### `SavePreset`

```foundation
fn SavePreset(self, anchor sit.WidgetRef) void
```

##### `SaveToFile`

```foundation
fn SaveToFile(self) void
```

##### `SavedFiles`

```foundation
fn SavedFiles(self) cells.List<String>
```

##### `ScaleActionRow`

```foundation
fn ScaleActionRow(self) sinty.ActionRow
```

##### `ScaleDrop`

```foundation
fn ScaleDrop(self) sinty.ChoiceButton
```

##### `ScaleRow`

```foundation
fn ScaleRow(self) sinty.SpinRow
```

##### `Schedule`

```foundation
fn Schedule(self, reflow bool) void
```

##### `SelectPrinter`

```foundation
fn SelectPrinter(self, p Printer) void
```

##### `SelectedPages`

```foundation
fn SelectedPages(self, &problem Option<String>) cells.List<i32>
```

##### `SelectionHint`

```foundation
fn SelectionHint(self) sinty.ActionRow
```

##### `SendToPrinter`

```foundation
fn SendToPrinter(self) void
```

##### `SetAdvancedRow`

```foundation
fn SetAdvancedRow(self, value sinty.ExpanderRow) void
```

##### `SetAdvancedRows`

```foundation
fn SetAdvancedRows(self, value cells.List<sit.WidgetRef>) void
```

##### `SetAppId`

```foundation
fn SetAppId(self, value String) void
```

##### `SetApplyOnly`

```foundation
fn SetApplyOnly(self, value bool) void
```

##### `SetBanner`

```foundation
fn SetBanner(self, value sinty.Banner) void
```

##### `SetBookletRow`

```foundation
fn SetBookletRow(self, value sinty.SwitchRow) void
```

##### `SetBordersRow`

```foundation
fn SetBordersRow(self, value sinty.SwitchRow) void
```

##### `SetBusy`

```foundation
fn SetBusy(self, value bool) void
```

##### `SetCapabilities`

```foundation
fn SetCapabilities(self, value PrinterCapabilities) void
```

##### `SetCollateRow`

```foundation
fn SetCollateRow(self, value sinty.SwitchRow) void
```

##### `SetColorDrop`

```foundation
fn SetColorDrop(self, value sinty.ChoiceButton) void
```

##### `SetColorRow`

```foundation
fn SetColorRow(self, value sinty.ActionRow) void
```

##### `SetCopiesRow`

```foundation
fn SetCopiesRow(self, value sinty.SpinRow) void
```

##### `SetDeviceGroup`

```foundation
fn SetDeviceGroup(self, value sinty.PreferencesGroup) void
```

##### `SetDuplexDrop`

```foundation
fn SetDuplexDrop(self, value sinty.ChoiceButton) void
```

##### `SetDuplexRow`

```foundation
fn SetDuplexRow(self, value sinty.ActionRow) void
```

##### `SetExtraRows`

```foundation
fn SetExtraRows(self, value cells.Map<String, sit.WidgetRef>) void
```

##### `SetExtrasGroup`

```foundation
fn SetExtrasGroup(self, value Option<sinty.PreferencesGroup>) void
```

##### `SetFooterDrop`

```foundation
fn SetFooterDrop(self, value sinty.ChoiceButton) void
```

##### `SetFormatDrop`

```foundation
fn SetFormatDrop(self, value sinty.ChoiceButton) void
```

##### `SetGeneration`

```foundation
fn SetGeneration(self, value i32) void
```

##### `SetHeaderDrop`

```foundation
fn SetHeaderDrop(self, value sinty.ChoiceButton) void
```

##### `SetJobId`

```foundation
fn SetJobId(self, value i32) void
```

##### `SetLandscapeBtn`

```foundation
fn SetLandscapeBtn(self, value sit.ToggleButton) void
```

##### `SetLastSelection`

```foundation
fn SetLastSelection(self, value cells.List<i32>) void
```

##### `SetMarginRows`

```foundation
fn SetMarginRows(self, value cells.List<sinty.SpinRow>) void
```

##### `SetMarginsDrop`

```foundation
fn SetMarginsDrop(self, value sinty.ChoiceButton) void
```

##### `SetNPages`

```foundation
fn SetNPages(self, value i32) void
```

##### `SetNupActionRow`

```foundation
fn SetNupActionRow(self, value sinty.ActionRow) void
```

##### `SetNupDrop`

```foundation
fn SetNupDrop(self, value sinty.ChoiceButton) void
```

##### `SetOptions`

```foundation
fn SetOptions(self, value JobOptions) void
```

##### `SetOrderDrop`

```foundation
fn SetOrderDrop(self, value sinty.ChoiceButton) void
```

##### `SetOrderRow`

```foundation
fn SetOrderRow(self, value sinty.ActionRow) void
```

##### `SetOutputGroup`

```foundation
fn SetOutputGroup(self, value sinty.PreferencesGroup) void
```

##### `SetPagesetDrop`

```foundation
fn SetPagesetDrop(self, value sinty.ChoiceButton) void
```

##### `SetPaginatedFormat`

```foundation
fn SetPaginatedFormat(self, value PageFormat) void
```

##### `SetPaperDrop`

```foundation
fn SetPaperDrop(self, value sinty.ChoiceButton) void
```

##### `SetPaperKeys`

```foundation
fn SetPaperKeys(self, value cells.List<String>) void
```

##### `SetPendingReflow`

```foundation
fn SetPendingReflow(self, value bool) void
```

##### `SetPicker`

```foundation
fn SetPicker(self, value PrinterPicker) void
```

##### `SetPortraitBtn`

```foundation
fn SetPortraitBtn(self, value sit.ToggleButton) void
```

##### `SetPresetDrop`

```foundation
fn SetPresetDrop(self, value sinty.ChoiceButton) void
```

##### `SetPresetNames`

```foundation
fn SetPresetNames(self, value cells.List<String>) void
```

##### `SetPrintButton`

```foundation
fn SetPrintButton(self, value sit.Button) void
```

##### `SetPrinter`

```foundation
fn SetPrinter(self, value Printer) void
```

##### `SetQualityDrop`

```foundation
fn SetQualityDrop(self, value sinty.ChoiceButton) void
```

##### `SetQualityRow`

```foundation
fn SetQualityRow(self, value sinty.ActionRow) void
```

##### `SetQualityValues`

```foundation
fn SetQualityValues(self, value cells.List<i32>) void
```

##### `SetRangeDrop`

```foundation
fn SetRangeDrop(self, value sinty.ChoiceButton) void
```

##### `SetRangeEntry`

```foundation
fn SetRangeEntry(self, value sinty.EntryRow) void
```

##### `SetRangeModes`

```foundation
fn SetRangeModes(self, value cells.List<RangeMode>) void
```

##### `SetRenderer`

```foundation
fn SetRenderer(self, value SheetRenderer) void
```

##### `SetResult`

```foundation
fn SetResult(self, value DialogResult) void
```

##### `SetReverseRow`

```foundation
fn SetReverseRow(self, value sinty.SwitchRow) void
```

##### `SetSavedFiles`

```foundation
fn SetSavedFiles(self, value cells.List<String>) void
```

##### `SetScaleActionRow`

```foundation
fn SetScaleActionRow(self, value sinty.ActionRow) void
```

##### `SetScaleDrop`

```foundation
fn SetScaleDrop(self, value sinty.ChoiceButton) void
```

##### `SetScaleRow`

```foundation
fn SetScaleRow(self, value sinty.SpinRow) void
```

##### `SetSelectionHint`

```foundation
fn SetSelectionHint(self, value sinty.ActionRow) void
```

##### `SetSides`

```foundation
fn SetSides(self, value cells.List<SheetSide>) void
```

##### `SetSource`

```foundation
fn SetSource(self, value PageSource) void
```

##### `SetSourceDirty`

```foundation
fn SetSourceDirty(self, value bool) void
```

##### `SetSourceDrop`

```foundation
fn SetSourceDrop(self, value sinty.ChoiceButton) void
```

##### `SetSourceKeys`

```foundation
fn SetSourceKeys(self, value cells.List<String>) void
```

##### `SetSourceRow`

```foundation
fn SetSourceRow(self, value sinty.ActionRow) void
```

##### `SetStage`

```foundation
fn SetStage(self, value PreviewStage) void
```

##### `SetSummary`

```foundation
fn SetSummary(self, value sit.Label) void
```

##### `SetSyncing`

```foundation
fn SetSyncing(self, value bool) void
```

##### `SetTypeDrop`

```foundation
fn SetTypeDrop(self, value sinty.ChoiceButton) void
```

##### `SetTypeKeys`

```foundation
fn SetTypeKeys(self, value cells.List<String>) void
```

##### `SetTypeRow`

```foundation
fn SetTypeRow(self, value sinty.ActionRow) void
```

##### `SetUpdateSource`

```foundation
fn SetUpdateSource(self, value u32) void
```

##### `SetWatermarkOpacity`

```foundation
fn SetWatermarkOpacity(self, value sinty.SpinRow) void
```

##### `SetWatermarkRow`

```foundation
fn SetWatermarkRow(self, value sinty.EntryRow) void
```

##### `ShowError`

```foundation
fn ShowError(self, title String, message String) void
```

##### `ShowWarning`

```foundation
fn ShowWarning(self, message String) void
```

##### `Sides`

```foundation
fn Sides(self) cells.List<SheetSide>
```

##### `Source`

```foundation
fn Source(self) PageSource
```

##### `SourceDirty`

```foundation
fn SourceDirty(self) bool
```

##### `SourceDrop`

```foundation
fn SourceDrop(self) sinty.ChoiceButton
```

##### `SourceKeys`

```foundation
fn SourceKeys(self) cells.List<String>
```

##### `SourceRow`

```foundation
fn SourceRow(self) sinty.ActionRow
```

##### `Stage`

```foundation
fn Stage(self) PreviewStage
```

##### `Summary`

```foundation
fn Summary(self) sit.Label
```

##### `SyncDeviceLists`

```foundation
fn SyncDeviceLists(self) void
```

##### `SyncWidgets`

```foundation
fn SyncWidgets(self) void
```

##### `Syncing`

```foundation
fn Syncing(self) bool
```

##### `TypeDrop`

```foundation
fn TypeDrop(self) sinty.ChoiceButton
```

##### `TypeKeys`

```foundation
fn TypeKeys(self) cells.List<String>
```

##### `TypeRow`

```foundation
fn TypeRow(self) sinty.ActionRow
```

##### `UpdateExtraVisibility`

```foundation
fn UpdateExtraVisibility(self) void
```

##### `UpdateSource`

```foundation
fn UpdateSource(self) u32
```

##### `UpdateSummary`

```foundation
fn UpdateSummary(self) void
```

##### `UpdateVisibility`

```foundation
fn UpdateVisibility(self) void
```

##### `WatermarkOpacity`

```foundation
fn WatermarkOpacity(self) sinty.SpinRow
```

##### `WatermarkRow`

```foundation
fn WatermarkRow(self) sinty.EntryRow
```

### `PrintOperation`

A document that is laid out once and then drawn page by page.

```foundation
struct PrintOperation
```

Implements: `cells.Handle<PrintOperation>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) PrintOperation
```

##### `CurrentPage`

```foundation
fn CurrentPage(self) i32
```

##### `DefaultPageSetup`

```foundation
fn DefaultPageSetup(self) PageSetup
```

##### `HasSelection`

```foundation
fn HasSelection(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `JobName`

```foundation
fn JobName(self) String
```

##### `NPages`

```foundation
fn NPages(self) i32
```

##### `OnBeginPrint`

Sets the work done before the first page, where the document can say how many pages it has.

```foundation
fn OnBeginPrint(self, $handler fn(PrintContext) void) void
```

##### `OnDrawPage`

Sets the drawing of one page, with the origin at the top left of the printable area.

```foundation
fn OnDrawPage(self, $handler fn(PrintContext, sit.Canvas, i32) void) void
```

##### `OnEndPrint`

Sets the work done after the last page.

```foundation
fn OnEndPrint(self, $handler fn(PrintContext) void) void
```

##### `OnPaginate`

Sets the step that lays the document out; it runs again until it returns true.

```foundation
fn OnPaginate(self, $handler fn(PrintContext) bool) void
```

##### `PrintSettings`

```foundation
fn PrintSettings(self) PrintSettings
```

##### `Same`

```foundation
fn Same(self, other PrintOperation) bool
```

##### `SetCurrentPage`

```foundation
fn SetCurrentPage(self, value i32) void
```

##### `SetDefaultPageSetup`

```foundation
fn SetDefaultPageSetup(self, value PageSetup) void
```

##### `SetHasSelection`

```foundation
fn SetHasSelection(self, value bool) void
```

##### `SetJobName`

```foundation
fn SetJobName(self, value String) void
```

##### `SetNPages`

```foundation
fn SetNPages(self, value i32) void
```

##### `SetPrintSettings`

```foundation
fn SetPrintSettings(self, value PrintSettings) void
```

### `PrintSettings`

What the user chose, as the words applications and the print portal exchange.

```foundation
struct PrintSettings
```

Implements: `cells.Handle<PrintSettings>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) PrintSettings
```

##### `Get`

```foundation
fn Get(self, key String) Option<String>
```

##### `GetBool`

```foundation
fn GetBool(self, key String, fallback bool) bool
```

##### `GetCollate`

```foundation
fn GetCollate(self) bool
```

##### `GetDouble`

```foundation
fn GetDouble(self, key String, fallback f64) f64
```

##### `GetDuplex`

```foundation
fn GetDuplex(self) PrintDuplex
```

##### `GetInt`

```foundation
fn GetInt(self, key String, fallback i32) i32
```

##### `GetNCopies`

```foundation
fn GetNCopies(self) i32
```

##### `GetNumberUp`

```foundation
fn GetNumberUp(self) i32
```

##### `GetNumberUpLayout`

```foundation
fn GetNumberUpLayout(self) NumberUpLayout
```

##### `GetOrientation`

```foundation
fn GetOrientation(self) PageOrientation
```

##### `GetPageRanges`

```foundation
fn GetPageRanges(self) cells.List<PageRange>
```

##### `GetPageSet`

```foundation
fn GetPageSet(self) PageSet
```

##### `GetPaperSize`

```foundation
fn GetPaperSize(self) Option<Paper>
```

##### `GetPrintPages`

```foundation
fn GetPrintPages(self) PrintPages
```

##### `GetPrinter`

```foundation
fn GetPrinter(self) Option<String>
```

##### `GetQuality`

Returns "low", "normal", "high" or "draft".

```foundation
fn GetQuality(self) String
```

##### `GetReverse`

```foundation
fn GetReverse(self) bool
```

##### `GetScale`

```foundation
fn GetScale(self) f64
```

##### `GetUseColor`

```foundation
fn GetUseColor(self) bool
```

##### `HasKey`

```foundation
fn HasKey(self, key String) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Keys`

```foundation
fn Keys(self) cells.List<String>
```

##### `Same`

```foundation
fn Same(self, other PrintSettings) bool
```

##### `Set`

```foundation
fn Set(self, key String, value String) void
```

##### `SetBool`

```foundation
fn SetBool(self, key String, value bool) void
```

##### `SetCollate`

```foundation
fn SetCollate(self, value bool) void
```

##### `SetDefaultSource`

```foundation
fn SetDefaultSource(self, value String) void
```

##### `SetDouble`

```foundation
fn SetDouble(self, key String, value f64) void
```

##### `SetDuplex`

```foundation
fn SetDuplex(self, value PrintDuplex) void
```

##### `SetInt`

```foundation
fn SetInt(self, key String, value i32) void
```

##### `SetMediaType`

```foundation
fn SetMediaType(self, value String) void
```

##### `SetNCopies`

```foundation
fn SetNCopies(self, value i32) void
```

##### `SetNumberUp`

```foundation
fn SetNumberUp(self, value i32) void
```

##### `SetNumberUpLayout`

```foundation
fn SetNumberUpLayout(self, value NumberUpLayout) void
```

##### `SetOrientation`

```foundation
fn SetOrientation(self, value PageOrientation) void
```

##### `SetPageRanges`

```foundation
fn SetPageRanges(self, ranges cells.List<PageRange>) void
```

##### `SetPageSet`

```foundation
fn SetPageSet(self, value PageSet) void
```

##### `SetPaperSize`

```foundation
fn SetPaperSize(self, paper Paper) void
```

##### `SetPrintPages`

```foundation
fn SetPrintPages(self, value PrintPages) void
```

##### `SetPrinter`

```foundation
fn SetPrinter(self, value String) void
```

##### `SetQuality`

```foundation
fn SetQuality(self, value String) void
```

##### `SetReverse`

```foundation
fn SetReverse(self, value bool) void
```

##### `SetScale`

```foundation
fn SetScale(self, value f64) void
```

##### `SetUseColor`

```foundation
fn SetUseColor(self, value bool) void
```

##### `ToVariant`

Returns the settings as a dictionary of texts.

```foundation
fn ToVariant(self) appcore.Variant
```

##### `Unset`

```foundation
fn Unset(self, key String) void
```

### `Printer`

```foundation
struct Printer
```

Implements: `cells.Handle<Printer>`.

#### Methods

##### `Accepting`

```foundation
fn Accepting(self) bool
```

##### `AttentionReason`

```foundation
fn AttentionReason(self) Option<String>
```

##### `Clone`

```foundation
fn Clone(self) Printer
```

##### `DeviceUri`

```foundation
fn DeviceUri(self) String
```

##### `DisplayName`

```foundation
fn DisplayName(self) String
```

##### `HasReason`

```foundation
fn HasReason(self, prefix String) bool
```

##### `IconName`

```foundation
fn IconName(self) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `Info`

```foundation
fn Info(self) String
```

##### `IsDefault`

```foundation
fn IsDefault(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `IsPdf`

```foundation
fn IsPdf(self) bool
```

##### `Kind`

```foundation
fn Kind(self) PrinterKind
```

##### `Location`

```foundation
fn Location(self) String
```

##### `LowSupplies`

```foundation
fn LowSupplies(self) bool
```

##### `MakeModel`

```foundation
fn MakeModel(self) String
```

##### `Markers`

```foundation
fn Markers(self) cells.List<Marker>
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Offline`

```foundation
fn Offline(self) bool
```

##### `PrinterType`

```foundation
fn PrinterType(self) i32
```

##### `PrinterUri`

```foundation
fn PrinterUri(self) String
```

##### `QueuedJobs`

```foundation
fn QueuedJobs(self) i32
```

##### `Remote`

```foundation
fn Remote(self) bool
```

##### `Same`

```foundation
fn Same(self, other Printer) bool
```

##### `SetAccepting`

```foundation
fn SetAccepting(self, value bool) void
```

##### `SetDeviceUri`

```foundation
fn SetDeviceUri(self, value String) void
```

##### `SetInfo`

```foundation
fn SetInfo(self, value String) void
```

##### `SetIsDefault`

```foundation
fn SetIsDefault(self, value bool) void
```

##### `SetLocation`

```foundation
fn SetLocation(self, value String) void
```

##### `SetMakeModel`

```foundation
fn SetMakeModel(self, value String) void
```

##### `SetMarkers`

```foundation
fn SetMarkers(self, value cells.List<Marker>) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetPrinterType`

```foundation
fn SetPrinterType(self, value i32) void
```

##### `SetPrinterUri`

```foundation
fn SetPrinterUri(self, value String) void
```

##### `SetQueuedJobs`

```foundation
fn SetQueuedJobs(self, value i32) void
```

##### `SetRemote`

```foundation
fn SetRemote(self, value bool) void
```

##### `SetShared`

```foundation
fn SetShared(self, value bool) void
```

##### `SetState`

```foundation
fn SetState(self, value i32) void
```

##### `SetStateMessage`

```foundation
fn SetStateMessage(self, value String) void
```

##### `SetStateReasons`

```foundation
fn SetStateReasons(self, value cells.List<String>) void
```

##### `SetTemporary`

```foundation
fn SetTemporary(self, value bool) void
```

##### `Shared`

```foundation
fn Shared(self) bool
```

##### `State`

```foundation
fn State(self) i32
```

##### `StateMessage`

```foundation
fn StateMessage(self) String
```

##### `StateReasons`

```foundation
fn StateReasons(self) cells.List<String>
```

##### `Status`

```foundation
fn Status(self) PrinterStatus
```

##### `StatusText`

```foundation
fn StatusText(self) String
```

##### `Temporary`

```foundation
fn Temporary(self) bool
```

### `PrinterBackend`

```foundation
struct PrinterBackend
```

Implements: `cells.Handle<PrinterBackend>`.

#### Methods

##### `AddDiscovered`

```foundation
fn AddDiscovered(self, device DiscoveredPrinter, name String) Result<bool, values.Fault>
```

##### `AddPrinter`

```foundation
fn AddPrinter(self, name String, uri String, info String, location String, driver Option<String>) Result<bool, values.Fault>
```

##### `AsCupsBackend`

```foundation
fn AsCupsBackend(self) CupsBackend
```

##### `AsTorchioBackend`

```foundation
fn AsTorchioBackend(self) TorchioBackend
```

##### `Can`

```foundation
fn Can(self, feature i32) bool
```

##### `CancelJob`

```foundation
fn CancelJob(self, jobId i32) Result<bool, values.Fault>
```

##### `Capabilities`

```foundation
fn Capabilities(self, name String) Result<PrinterCapabilities, values.Fault>
```

##### `Clone`

```foundation
fn Clone(self) PrinterBackend
```

##### `DefaultPrinter`

```foundation
fn DefaultPrinter(self) Option<String>
```

##### `DisconnectHandler`

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `Discover`

```foundation
fn Discover(self, cancellable streams.Cancellable) Result<cells.List<DiscoveredPrinter>, values.Fault>
```

##### `EmitPrintersChanged`

```foundation
fn EmitPrintersChanged(self) void
```

##### `Features`

```foundation
fn Features(self) i32
```

##### `FillMarkers`

```foundation
fn FillMarkers(self, p Printer) void
```

##### `ForgetPrintersChanged`

```foundation
fn ForgetPrintersChanged(self, id u64) void
```

##### `GetPrinter`

```foundation
fn GetPrinter(self, name String) Result<Printer, values.Fault>
```

##### `HoldJob`

```foundation
fn HoldJob(self, jobId i32) Result<bool, values.Fault>
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IdValue`

```foundation
fn IdValue(self) String
```

##### `IsCupsBackend`

```foundation
fn IsCupsBackend(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `IsTorchioBackend`

```foundation
fn IsTorchioBackend(self) bool
```

##### `JobOperation`

```foundation
fn JobOperation(self, op IppOperation, jobId i32) Result<bool, values.Fault>
```

##### `LegacyDrivers`

```foundation
fn LegacyDrivers(self) Result<cells.List<LegacyDriver>, values.Fault>
```

##### `ListJobs`

```foundation
fn ListJobs(self, printer Option<String>, completed bool) Result<cells.List<JobInfo>, values.Fault>
```

##### `ListPrinters`

```foundation
fn ListPrinters(self) Result<cells.List<Printer>, values.Fault>
```

##### `OnPrintersChanged`

```foundation
fn OnPrintersChanged(self, $handler fn() void) u64
```

##### `Probe`

```foundation
fn Probe(self, uri String) Result<IppGroup, values.Fault>
```

##### `ReleaseJob`

```foundation
fn ReleaseJob(self, jobId i32) Result<bool, values.Fault>
```

##### `RemovePrinter`

```foundation
fn RemovePrinter(self, name String) Result<bool, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other PrinterBackend) bool
```

##### `SetDefault`

```foundation
fn SetDefault(self, name String) Result<bool, values.Fault>
```

##### `SetDefaultOptions`

```foundation
fn SetDefaultOptions(self, name String, options JobOptions) Result<bool, values.Fault>
```

##### `SetInfo`

```foundation
fn SetInfo(self, name String, info String, location String) Result<bool, values.Fault>
```

##### `SetPaused`

```foundation
fn SetPaused(self, name String, paused bool) Result<bool, values.Fault>
```

##### `SetShared`

```foundation
fn SetShared(self, name String, shared bool) Result<bool, values.Fault>
```

##### `Submit`

```foundation
fn Submit(self, printer String, document String, title String, options JobOptions, caps PrinterCapabilities, formatValue String) Result<i32, values.Fault>
```

### `PrinterCapabilities`

```foundation
struct PrinterCapabilities
```

Implements: `cells.Handle<PrinterCapabilities>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) PrinterCapabilities
```

##### `ColorDefault`

```foundation
fn ColorDefault(self) String
```

##### `ColorModes`

```foundation
fn ColorModes(self) cells.List<String>
```

##### `CopiesMax`

```foundation
fn CopiesMax(self) i32
```

##### `Extras`

```foundation
fn Extras(self) cells.List<ExtraOption>
```

##### `FindMedia`

```foundation
fn FindMedia(self, keyword String) MediaSize
```

##### `Formats`

```foundation
fn Formats(self) cells.List<String>
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `MarginsMm100`

```foundation
fn MarginsMm100(self) cells.List<i32>
```

##### `Media`

```foundation
fn Media(self) cells.List<MediaSize>
```

##### `MediaDefault`

```foundation
fn MediaDefault(self) String
```

##### `MediaTypeDefault`

```foundation
fn MediaTypeDefault(self) String
```

##### `MediaTypes`

```foundation
fn MediaTypes(self) cells.List<String>
```

##### `OutputBins`

```foundation
fn OutputBins(self) cells.List<String>
```

##### `Qualities`

```foundation
fn Qualities(self) cells.List<i32>
```

##### `QualityDefault`

```foundation
fn QualityDefault(self) i32
```

##### `Same`

```foundation
fn Same(self, other PrinterCapabilities) bool
```

##### `SetColorDefault`

```foundation
fn SetColorDefault(self, value String) void
```

##### `SetColorModes`

```foundation
fn SetColorModes(self, value cells.List<String>) void
```

##### `SetCopiesMax`

```foundation
fn SetCopiesMax(self, value i32) void
```

##### `SetExtras`

```foundation
fn SetExtras(self, value cells.List<ExtraOption>) void
```

##### `SetFormats`

```foundation
fn SetFormats(self, value cells.List<String>) void
```

##### `SetMarginsMm100`

```foundation
fn SetMarginsMm100(self, value cells.List<i32>) void
```

##### `SetMedia`

```foundation
fn SetMedia(self, value cells.List<MediaSize>) void
```

##### `SetMediaDefault`

```foundation
fn SetMediaDefault(self, value String) void
```

##### `SetMediaTypeDefault`

```foundation
fn SetMediaTypeDefault(self, value String) void
```

##### `SetMediaTypes`

```foundation
fn SetMediaTypes(self, value cells.List<String>) void
```

##### `SetOutputBins`

```foundation
fn SetOutputBins(self, value cells.List<String>) void
```

##### `SetQualities`

```foundation
fn SetQualities(self, value cells.List<i32>) void
```

##### `SetQualityDefault`

```foundation
fn SetQualityDefault(self, value i32) void
```

##### `SetSides`

```foundation
fn SetSides(self, value cells.List<String>) void
```

##### `SetSidesDefault`

```foundation
fn SetSidesDefault(self, value String) void
```

##### `SetSourceDefault`

```foundation
fn SetSourceDefault(self, value String) void
```

##### `SetSources`

```foundation
fn SetSources(self, value cells.List<String>) void
```

##### `Sides`

```foundation
fn Sides(self) cells.List<String>
```

##### `SidesDefault`

```foundation
fn SidesDefault(self) String
```

##### `SourceDefault`

```foundation
fn SourceDefault(self) String
```

##### `Sources`

```foundation
fn Sources(self) cells.List<String>
```

##### `SupportsColor`

```foundation
fn SupportsColor(self) bool
```

##### `SupportsDuplex`

```foundation
fn SupportsDuplex(self) bool
```

### `PrinterCard`

```foundation
struct PrinterCard
```

Implements: `cells.Handle<PrinterCard>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) PrinterCard
```

##### `DefaultStar`

```foundation
fn DefaultStar(self) sit.Image
```

##### `Dot`

```foundation
fn Dot(self) sit.Box
```

##### `Icon`

```foundation
fn Icon(self) sit.Image
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `Inks`

```foundation
fn Inks(self) InkLevels
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Location`

```foundation
fn Location(self) sit.Label
```

##### `NameLabel`

```foundation
fn NameLabel(self) sit.Label
```

##### `Printer`

```foundation
fn Printer(self) Printer
```

##### `Same`

```foundation
fn Same(self, other PrinterCard) bool
```

##### `SetDefaultStar`

```foundation
fn SetDefaultStar(self, value sit.Image) void
```

##### `SetDot`

```foundation
fn SetDot(self, value sit.Box) void
```

##### `SetIcon`

```foundation
fn SetIcon(self, value sit.Image) void
```

##### `SetInks`

```foundation
fn SetInks(self, value InkLevels) void
```

##### `SetLocation`

```foundation
fn SetLocation(self, value sit.Label) void
```

##### `SetNameLabel`

```foundation
fn SetNameLabel(self, value sit.Label) void
```

##### `SetPrinter`

```foundation
fn SetPrinter(self, value Printer) void
```

##### `SetStatusLabel`

```foundation
fn SetStatusLabel(self, value sit.Label) void
```

##### `StatusLabel`

```foundation
fn StatusLabel(self) sit.Label
```

##### `Update`

```foundation
fn Update(self, p Printer) void
```

### `PrinterPicker`

```foundation
struct PrinterPicker
```

Implements: `cells.Handle<PrinterPicker>`.

#### Methods

##### `ApplyPrinters`

```foundation
fn ApplyPrinters(self, printers cells.List<Printer>, selectedName Option<String>) void
```

##### `Button`

```foundation
fn Button(self) sit.Button
```

##### `Cards`

```foundation
fn Cards(self) cells.List<PrinterCard>
```

##### `Choose`

```foundation
fn Choose(self, p Printer) void
```

##### `Clone`

```foundation
fn Clone(self) PrinterPicker
```

##### `CurrentBox`

```foundation
fn CurrentBox(self) sit.Box
```

##### `CurrentCard`

```foundation
fn CurrentCard(self) PrinterCard
```

##### `CurrentName`

```foundation
fn CurrentName(self) String
```

##### `DisconnectHandler`

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `Discover`

```foundation
fn Discover(self, head sit.Box) void
```

##### `Discovered`

```foundation
fn Discovered(self) bool
```

##### `DiscoveryEnabled`

```foundation
fn DiscoveryEnabled(self) bool
```

##### `EmitAddRequested`

```foundation
fn EmitAddRequested(self, device DiscoveredPrinter) void
```

##### `EmitSelected`

```foundation
fn EmitSelected(self, printer Printer) void
```

##### `ForgetAddRequested`

```foundation
fn ForgetAddRequested(self, id u64) void
```

##### `ForgetSelected`

```foundation
fn ForgetSelected(self, id u64) void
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

```foundation
fn List(self) sit.ListBox
```

##### `Nearby`

```foundation
fn Nearby(self) sit.ListBox
```

##### `NearbySpinner`

```foundation
fn NearbySpinner(self) sit.Spinner
```

##### `NearbyTitle`

```foundation
fn NearbyTitle(self) sit.Label
```

##### `OnAddRequested`

```foundation
fn OnAddRequested(self, $handler fn(DiscoveredPrinter) void) u64
```

##### `OnSelected`

```foundation
fn OnSelected(self, $handler fn(Printer) void) u64
```

##### `Popover`

```foundation
fn Popover(self) sit.Popover
```

##### `Printers`

```foundation
fn Printers(self) cells.List<Printer>
```

##### `RefreshPrinter`

```foundation
fn RefreshPrinter(self, p Printer) void
```

##### `Same`

```foundation
fn Same(self, other PrinterPicker) bool
```

##### `Scroller`

```foundation
fn Scroller(self) sit.ScrolledWindow
```

##### `SetButton`

```foundation
fn SetButton(self, value sit.Button) void
```

##### `SetCurrentBox`

```foundation
fn SetCurrentBox(self, value sit.Box) void
```

##### `SetCurrentCard`

```foundation
fn SetCurrentCard(self, value PrinterCard) void
```

##### `SetCurrentName`

```foundation
fn SetCurrentName(self, value String) void
```

##### `SetDiscovered`

```foundation
fn SetDiscovered(self, value bool) void
```

##### `SetDiscoveryEnabled`

```foundation
fn SetDiscoveryEnabled(self, value bool) void
```

##### `SetList`

```foundation
fn SetList(self, value sit.ListBox) void
```

##### `SetNearby`

```foundation
fn SetNearby(self, value sit.ListBox) void
```

##### `SetNearbySpinner`

```foundation
fn SetNearbySpinner(self, value sit.Spinner) void
```

##### `SetNearbyTitle`

```foundation
fn SetNearbyTitle(self, value sit.Label) void
```

##### `SetPopover`

```foundation
fn SetPopover(self, value sit.Popover) void
```

##### `SetPrinters`

```foundation
fn SetPrinters(self, value cells.List<Printer>) void
```

##### `SetScroller`

```foundation
fn SetScroller(self, value sit.ScrolledWindow) void
```

##### `ShowCurrent`

```foundation
fn ShowCurrent(self, p Printer) void
```

### `RenderPageFunc`

```foundation
struct RenderPageFunc
```

Implements: `cells.Handle<RenderPageFunc>`.

#### Methods

##### `Call`

```foundation
fn Call(self, cr sit.Canvas, page i32, formatValue PageFormat) void
```

##### `Clone`

```foundation
fn Clone(self) RenderPageFunc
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
fn Same(self, other RenderPageFunc) bool
```

### `SampleSource`

```foundation
struct SampleSource
```

Implements: `cells.Handle<SampleSource>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) SampleSource
```

##### `Format`

```foundation
fn Format(self) PageFormat
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Paginate`

```foundation
fn Paginate(self, formatValue PageFormat) Result<i32, values.Fault>
```

##### `RenderPage`

```foundation
fn RenderPage(self, cr sit.Canvas, index i32) void
```

##### `Same`

```foundation
fn Same(self, other SampleSource) bool
```

##### `SetFormat`

```foundation
fn SetFormat(self, value PageFormat) void
```

### `SheetRenderer`

```foundation
struct SheetRenderer
```

Implements: `cells.Handle<SheetRenderer>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) SheetRenderer
```

##### `DrawPageDecorations`

```foundation
fn DrawPageDecorations(self, cr sit.Canvas, page i32) void
```

##### `DrawSide`

```foundation
fn DrawSide(self, cr sit.Canvas, side SheetSide, preview bool) void
```

##### `DrawWatermark`

```foundation
fn DrawWatermark(self, cr sit.Canvas, side SheetSide) void
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Options`

```foundation
fn Options(self) JobOptions
```

##### `Same`

```foundation
fn Same(self, other SheetRenderer) bool
```

##### `SetOptions`

```foundation
fn SetOptions(self, value JobOptions) void
```

##### `SetSource`

```foundation
fn SetSource(self, value PageSource) void
```

##### `SetTotalPages`

```foundation
fn SetTotalPages(self, value i32) void
```

##### `SetWhen`

```foundation
fn SetWhen(self, value platform.DateTime) void
```

##### `Source`

```foundation
fn Source(self) PageSource
```

##### `TotalPages`

```foundation
fn TotalPages(self) i32
```

##### `When`

```foundation
fn When(self) platform.DateTime
```

##### `WritePdf`

```foundation
fn WritePdf(self, path String, sides cells.List<SheetSide>) Result<bool, values.Fault>
```

##### `WritePng`

```foundation
fn WritePng(self, path String, sides cells.List<SheetSide>, dpi f64) Result<cells.List<String>, values.Fault>
```

### `SheetSide`

```foundation
struct SheetSide
```

Implements: `cells.Handle<SheetSide>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) SheetSide
```

##### `Height`

```foundation
fn Height(self) f64
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Placements`

```foundation
fn Placements(self) cells.List<Placement>
```

##### `Same`

```foundation
fn Same(self, other SheetSide) bool
```

##### `SetHeight`

```foundation
fn SetHeight(self, value f64) void
```

##### `SetPlacements`

```foundation
fn SetPlacements(self, value cells.List<Placement>) void
```

##### `SetWidth`

```foundation
fn SetWidth(self, value f64) void
```

##### `Width`

```foundation
fn Width(self) f64
```

### `SheetView`

```foundation
struct SheetView
```

Implements: `cells.Handle<SheetView>`.

#### Methods

##### `Cache`

```foundation
fn Cache(self) drawing.Picture
```

##### `CacheH`

```foundation
fn CacheH(self) i32
```

##### `CacheScale`

```foundation
fn CacheScale(self) i32
```

##### `CacheW`

```foundation
fn CacheW(self) i32
```

##### `Clone`

```foundation
fn Clone(self) SheetView
```

##### `DisconnectHandler`

```foundation
fn DisconnectHandler(self, id u64) void
```

##### `EmitNotice`

```foundation
fn EmitNotice(self, property String) void
```

##### `ForgetNotice`

```foundation
fn ForgetNotice(self, id u64) void
```

##### `GetRequestMode`

```foundation
fn GetRequestMode(self) sit.SizeRequestMode
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Measure`

```foundation
fn Measure(self, orientation sit.Orientation, forSize i32, &minimum i32, &natural i32, &minimumBaseline i32, &naturalBaseline i32) void
```

##### `OnNotice`

```foundation
fn OnNotice(self, $handler fn(String) void) u64
```

##### `OnNotify`

Calls the handler each time this property is set.

```foundation
fn OnNotify(self, name String, $handler fn() void) u64
```

##### `Refresh`

```foundation
fn Refresh(self) void
```

##### `Renderer`

```foundation
fn Renderer(self) SheetRenderer
```

##### `Same`

```foundation
fn Same(self, other SheetView) bool
```

##### `SetCache`

```foundation
fn SetCache(self, value drawing.Picture) void
```

##### `SetCacheH`

```foundation
fn SetCacheH(self, value i32) void
```

##### `SetCacheScale`

```foundation
fn SetCacheScale(self, value i32) void
```

##### `SetCacheW`

```foundation
fn SetCacheW(self, value i32) void
```

##### `SetRenderer`

```foundation
fn SetRenderer(self, value SheetRenderer) void
```

##### `SetSide`

```foundation
fn SetSide(self, value SheetSide) void
```

##### `SetThumbnail`

```foundation
fn SetThumbnail(self, value bool) void
```

##### `SetZoom`

```foundation
fn SetZoom(self, value f64) void
```

##### `SheetRect`

```foundation
fn SheetRect(self, &x f64, &y f64, &w f64, &h f64) void
```

##### `Side`

```foundation
fn Side(self) SheetSide
```

##### `Snapshot`

```foundation
fn Snapshot(self, snapshot sit.Snapshot) void
```

##### `Thumbnail`

```foundation
fn Thumbnail(self) bool
```

##### `Zoom`

```foundation
fn Zoom(self) f64
```

### `Slice`

```foundation
struct Slice
```

#### Fields

##### `Paragraph`

```foundation
Paragraph i32
```

##### `FirstLine`

```foundation
FirstLine i32
```

##### `LastLine`

```foundation
LastLine i32
```

##### `Y`

```foundation
Y f64
```

### `SnapshotSource`

```foundation
struct SnapshotSource
```

Implements: `cells.Handle<SnapshotSource>`.

#### Methods

##### `Base`

Returns the source as any code that prints takes it.

```foundation
fn Base(self) PageSource
```

##### `Clone`

```foundation
fn Clone(self) SnapshotSource
```

##### `Cuts`

```foundation
fn Cuts(self) cells.List<i32>
```

##### `Format`

```foundation
fn Format(self) PageFormat
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Paginate`

```foundation
fn Paginate(self, formatValue PageFormat) Result<i32, values.Fault>
```

##### `PixelsPerPoint`

```foundation
fn PixelsPerPoint(self) f64
```

##### `RenderPage`

```foundation
fn RenderPage(self, cr sit.Canvas, index i32) void
```

##### `RenderStrip`

```foundation
fn RenderStrip(self, cssWidth i32, resolution f64) Result<drawing.Picture, values.Fault>
```

##### `Resolution`

```foundation
fn Resolution(self) f64
```

##### `RouteRenderStrip`

Lets a subclass draw the whole document as one strip, some pixels of a style sheet wide.

```foundation
fn RouteRenderStrip(self, $call fn(SnapshotSource, i32, f64) Result<drawing.Picture, values.Fault>) void
```

##### `Same`

```foundation
fn Same(self, other SnapshotSource) bool
```

##### `Serial`

```foundation
fn Serial(self) i32
```

##### `SetCuts`

```foundation
fn SetCuts(self, value cells.List<i32>) void
```

##### `SetFormat`

```foundation
fn SetFormat(self, value PageFormat) void
```

##### `SetPixelsPerPoint`

```foundation
fn SetPixelsPerPoint(self, value f64) void
```

##### `SetResolution`

```foundation
fn SetResolution(self, value f64) void
```

##### `SetSerial`

```foundation
fn SetSerial(self, value i32) void
```

##### `SetSlices`

```foundation
fn SetSlices(self, value cells.Map<i32, drawing.Picture>) void
```

##### `SetStrip`

```foundation
fn SetStrip(self, value drawing.Picture) void
```

##### `Slices`

```foundation
fn Slices(self) cells.Map<i32, drawing.Picture>
```

##### `Strip`

```foundation
fn Strip(self) drawing.Picture
```

### `SourceFunc`

```foundation
struct SourceFunc
```

Implements: `cells.Handle<SourceFunc>`.

#### Methods

##### `Call`

```foundation
fn Call(self) bool
```

##### `Clone`

```foundation
fn Clone(self) SourceFunc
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
fn Same(self, other SourceFunc) bool
```

### `TextBufferSource`

```foundation
struct TextBufferSource
```

Implements: `cells.Handle<TextBufferSource>`.

#### Methods

##### `AddTagAttrs`

```foundation
fn AddTagAttrs(self, list drawing.TextAttributes, style sit.TextTagStyle, a u32, b u32) void
```

##### `Base`

Returns the source as any code that prints takes it.

```foundation
fn Base(self) PageSource
```

##### `Buffer`

```foundation
fn Buffer(self) sit.TextBuffer
```

##### `BuildParagraph`

```foundation
fn BuildParagraph(self, cr sit.Canvas, start sit.TextIter, end sit.TextIter, width f64) Paragraph
```

##### `Clone`

```foundation
fn Clone(self) TextBufferSource
```

##### `Flow`

```foundation
fn Flow(self) void
```

##### `Font`

```foundation
fn Font(self) String
```

##### `Format`

```foundation
fn Format(self) PageFormat
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `Insert`

```foundation
fn Insert(self, list drawing.TextAttributes, attr drawing.Attribute, a u32, b u32) void
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Pages`

```foundation
fn Pages(self) cells.List<cells.List<Slice>>
```

##### `Paginate`

```foundation
fn Paginate(self, formatValue PageFormat) Result<i32, values.Fault>
```

##### `Paragraphs`

```foundation
fn Paragraphs(self) cells.List<Paragraph>
```

##### `RenderPage`

```foundation
fn RenderPage(self, cr sit.Canvas, index i32) void
```

##### `Same`

```foundation
fn Same(self, other TextBufferSource) bool
```

##### `SetBuffer`

```foundation
fn SetBuffer(self, value sit.TextBuffer) void
```

##### `SetFont`

```foundation
fn SetFont(self, value String) void
```

##### `SetFormat`

```foundation
fn SetFormat(self, value PageFormat) void
```

##### `SetPages`

```foundation
fn SetPages(self, value cells.List<cells.List<Slice>>) void
```

##### `SetParagraphs`

```foundation
fn SetParagraphs(self, value cells.List<Paragraph>) void
```

### `TorchioBackend`

```foundation
struct TorchioBackend
```

Implements: `cells.Handle<TorchioBackend>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) TorchioBackend
```

##### `Features`

```foundation
fn Features(self) i32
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

##### `LegacyDrivers`

```foundation
fn LegacyDrivers(self) Result<cells.List<LegacyDriver>, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other TorchioBackend) bool
```

##### `SetShared`

```foundation
fn SetShared(self, name String, shared bool) Result<bool, values.Fault>
```

## Enums

### `DialogResult`

```foundation
enum DialogResult
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Cancelled`

```foundation
Cancelled
```

##### `Printed`

```foundation
Printed
```

##### `Saved`

```foundation
Saved
```

##### `Applied`

```foundation
Applied
```

### `Duplex`

```foundation
enum Duplex
```

#### Methods

##### `Keyword`

```foundation
fn Keyword(self) String
```

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `OneSided`

```foundation
OneSided
```

##### `LongEdge`

```foundation
LongEdge
```

##### `ShortEdge`

```foundation
ShortEdge
```

### `ExtraKind`

```foundation
enum ExtraKind
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Switch`

```foundation
Switch
```

##### `Choice`

```foundation
Choice
```

##### `Number`

```foundation
Number
```

##### `Note`

```foundation
Note
```

### `IppOperation`

```foundation
enum IppOperation
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `PrintJob`

```foundation
PrintJob
```

##### `ValidateJob`

```foundation
ValidateJob
```

##### `CreateJob`

```foundation
CreateJob
```

##### `SendDocument`

```foundation
SendDocument
```

##### `CancelJob`

```foundation
CancelJob
```

##### `GetJobAttributes`

```foundation
GetJobAttributes
```

##### `GetJobs`

```foundation
GetJobs
```

##### `GetPrinterAttributes`

```foundation
GetPrinterAttributes
```

##### `HoldJob`

```foundation
HoldJob
```

##### `ReleaseJob`

```foundation
ReleaseJob
```

##### `RestartJob`

```foundation
RestartJob
```

##### `PausePrinter`

```foundation
PausePrinter
```

##### `ResumePrinter`

```foundation
ResumePrinter
```

##### `PurgeJobs`

```foundation
PurgeJobs
```

##### `CupsGetDefault`

```foundation
CupsGetDefault
```

##### `CupsGetPrinters`

```foundation
CupsGetPrinters
```

##### `CupsAddModifyPrinter`

```foundation
CupsAddModifyPrinter
```

##### `CupsDeletePrinter`

```foundation
CupsDeletePrinter
```

##### `CupsAcceptJobs`

```foundation
CupsAcceptJobs
```

##### `CupsRejectJobs`

```foundation
CupsRejectJobs
```

##### `CupsSetDefault`

```foundation
CupsSetDefault
```

##### `CupsGetDevices`

```foundation
CupsGetDevices
```

### `JobState`

```foundation
enum JobState
```

#### Methods

##### `Finished`

```foundation
fn Finished(self) bool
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

##### `Pending`

```foundation
Pending
```

##### `Held`

```foundation
Held
```

##### `Processing`

```foundation
Processing
```

##### `Stopped`

```foundation
Stopped
```

##### `Canceled`

```foundation
Canceled
```

##### `Aborted`

```foundation
Aborted
```

##### `Completed`

```foundation
Completed
```

### `MarginsMode`

```foundation
enum MarginsMode
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Default`

```foundation
Default
```

##### `None`

```foundation
None
```

##### `Minimum`

```foundation
Minimum
```

##### `Custom`

```foundation
Custom
```

### `NumberUpLayout`

The order of several pages on one sheet: the first two letters say how the first row runs.

```foundation
enum NumberUpLayout
```

#### Methods

##### `Word`

```foundation
fn Word(self) String
```

#### Variants

##### `Lrtb`

```foundation
Lrtb
```

##### `Lrbt`

```foundation
Lrbt
```

##### `Rltb`

```foundation
Rltb
```

##### `Rlbt`

```foundation
Rlbt
```

##### `Tblr`

```foundation
Tblr
```

##### `Tbrl`

```foundation
Tbrl
```

##### `Btlr`

```foundation
Btlr
```

##### `Btrl`

```foundation
Btrl
```

### `NupOrder`

```foundation
enum NupOrder
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `LeftRightTopBottom`

```foundation
LeftRightTopBottom
```

##### `RightLeftTopBottom`

```foundation
RightLeftTopBottom
```

##### `TopBottomLeftRight`

```foundation
TopBottomLeftRight
```

##### `TopBottomRightLeft`

```foundation
TopBottomRightLeft
```

### `OutputFormat`

```foundation
enum OutputFormat
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Pdf`

```foundation
Pdf
```

##### `Png`

```foundation
Png
```

### `PageOrientation`

How a page lies on the paper.

```foundation
enum PageOrientation
```

#### Methods

##### `Word`

```foundation
fn Word(self) String
```

#### Variants

##### `Portrait`

```foundation
Portrait
```

##### `Landscape`

```foundation
Landscape
```

##### `ReversePortrait`

```foundation
ReversePortrait
```

##### `ReverseLandscape`

```foundation
ReverseLandscape
```

### `PageSet`

```foundation
enum PageSet
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `All`

```foundation
All
```

##### `Odd`

```foundation
Odd
```

##### `Even`

```foundation
Even
```

### `PrintDuplex`

Which way the second side of a sheet is turned.

```foundation
enum PrintDuplex
```

#### Variants

##### `Simplex`

```foundation
Simplex
```

##### `Horizontal`

```foundation
Horizontal
```

##### `Vertical`

```foundation
Vertical
```

### `PrintOperationResult`

How a print run ended.

```foundation
enum PrintOperationResult
```

#### Variants

##### `Error`

```foundation
Error
```

##### `Apply`

```foundation
Apply
```

##### `Cancel`

```foundation
Cancel
```

##### `InProgress`

```foundation
InProgress
```

### `PrintPages`

Which pages the user wants.

```foundation
enum PrintPages
```

#### Variants

##### `All`

```foundation
All
```

##### `Current`

```foundation
Current
```

##### `Selection`

```foundation
Selection
```

##### `Ranges`

```foundation
Ranges
```

### `PrinterKind`

```foundation
enum PrinterKind
```

#### Methods

##### `IconName`

```foundation
fn IconName(self) String
```

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Generic`

```foundation
Generic
```

##### `Laser`

```foundation
Laser
```

##### `Inkjet`

```foundation
Inkjet
```

##### `Label`

```foundation
Label
```

##### `Printer3d`

```foundation
Printer3d
```

##### `Multifunction`

```foundation
Multifunction
```

##### `Network`

```foundation
Network
```

##### `Pdf`

```foundation
Pdf
```

### `PrinterStatus`

```foundation
enum PrinterStatus
```

#### Methods

##### `CssClass`

```foundation
fn CssClass(self) String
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

##### `Ready`

```foundation
Ready
```

##### `Printing`

```foundation
Printing
```

##### `Paused`

```foundation
Paused
```

##### `Offline`

```foundation
Offline
```

##### `Attention`

```foundation
Attention
```

##### `Rejecting`

```foundation
Rejecting
```

### `RangeMode`

```foundation
enum RangeMode
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `All`

```foundation
All
```

##### `Current`

```foundation
Current
```

##### `Selection`

```foundation
Selection
```

##### `Custom`

```foundation
Custom
```

### `ScaleMode`

```foundation
enum ScaleMode
```

#### Methods

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Fit`

```foundation
Fit
```

##### `Actual`

```foundation
Actual
```

##### `Custom`

```foundation
Custom
```

## Functions

### `AppIdentifier`

Names the application whose print settings are kept.

```foundation
fn AppIdentifier() String
```

### `BestMatch`

```foundation
fn BestMatch(wanted String, available cells.List<MediaSize>) Option<String>
```

### `Booklet`

```foundation
fn Booklet(pages cells.List<i32>, spec LayoutSpec) cells.List<SheetSide>
```

### `BookletOrder`

```foundation
fn BookletOrder(nPages i32) cells.List<i32>
```

### `BuildPageSource`

Runs the constructor of the base class.

```foundation
fn BuildPageSource(made PageSource) void
```

### `BuildSnapshotSource`

Runs the constructor of the base class.

```foundation
fn BuildSnapshotSource(made SnapshotSource) void
```

### `CellPosition`

```foundation
fn CellPosition(k i32, cols i32, rows i32, order NupOrder, &colValue i32, &row i32) void
```

### `Common`

```foundation
fn Common() cells.List<String>
```

### `CustomPaper`

Makes a paper of any size.

```foundation
fn CustomPaper(name String, displayName String, width f64, height f64) Paper
```

### `DefaultKeyword`

```foundation
fn DefaultKeyword() String
```

### `DialogResultOf`

Returns the value with a number, or the first one.

```foundation
fn DialogResultOf(value i32) DialogResult
```

### `DuplexFromKeyword`

```foundation
fn DuplexFromKeyword(k String) Duplex
```

### `DuplexOf`

Returns the value with a number, or the first one.

```foundation
fn DuplexOf(value i32) Duplex
```

### `ExpandTemplate`

```foundation
fn ExpandTemplate(template String, title String, page i32, pages i32, whenValue platform.DateTime) String
```

### `ExtraKindOf`

Returns the value with a number, or the first one.

```foundation
fn ExtraKindOf(value i32) ExtraKind
```

### `Format`

```foundation
fn Format(pages cells.List<i32>) String
```

### `FreshPageSource`

Makes the base of a source defined in another package; its routes say what it does.

```foundation
fn FreshPageSource() PageSource
```

### `FreshSnapshotSource`

Makes the base of a snapshot source defined in another package.

```foundation
fn FreshSnapshotSource() SnapshotSource
```

### `FromKeyword`

```foundation
fn FromKeyword(keyword String) MediaSize
```

### `Grid`

```foundation
fn Grid(n i32, sheetW f64, sheetH f64, pageW f64, pageH f64, &cols i32, &rows i32, &rotated bool) void
```

### `Humanize`

```foundation
fn Humanize(keyword String) String
```

### `Impose`

```foundation
fn Impose(pages cells.List<i32>, spec LayoutSpec) cells.List<SheetSide>
```

### `IppOperationOf`

Returns the value with a number, or the first one.

```foundation
fn IppOperationOf(value i32) IppOperation
```

### `IppRequestServer`

```foundation
fn IppRequestServer() String
```

### `JobOptionsTransient`

```foundation
fn JobOptionsTransient() cells.List<String>
```

### `JobStateOf`

Returns the value with a number, or the first one.

```foundation
fn JobStateOf(value i32) JobState
```

### `JobWatcherGetDefault`

```foundation
fn JobWatcherGetDefault() JobWatcher
```

### `JobWatcherInstance`

```foundation
fn JobWatcherInstance() JobWatcher
```

### `JobWatcherServiceId`

```foundation
fn JobWatcherServiceId() String
```

### `JobWatcherServicePath`

```foundation
fn JobWatcherServicePath() String
```

### `KeywordForPaper`

```foundation
fn KeywordForPaper(paper Paper) String
```

### `Label`

```foundation
fn Label(keyword String, widthMm f64, heightMm f64) String
```

### `MarginsModeOf`

Returns the value with a number, or the first one.

```foundation
fn MarginsModeOf(value i32) MarginsMode
```

### `NewCallbackSource`

```foundation
fn NewCallbackSource(title String, paginate PaginateFunc, render RenderPageFunc) CallbackSource
```

### `NewCupsBackend`

```foundation
fn NewCupsBackend() CupsBackend
```

### `NewDiscoveredPrinter`

```foundation
fn NewDiscoveredPrinter() DiscoveredPrinter
```

### `NewExtraOption`

```foundation
fn NewExtraOption(name String) ExtraOption
```

### `NewExtraOptions`

```foundation
fn NewExtraOptions(title String, description String) ExtraOptions
```

### `NewExtraSetting`

```foundation
fn NewExtraSetting(key String, kind ExtraKind, title String) ExtraSetting
```

### `NewInkBar`

```foundation
fn NewInkBar(marker Marker, large bool) InkBar
```

### `NewInkLevels`

```foundation
fn NewInkLevels(large bool) InkLevels
```

### `NewIppGroup`

```foundation
fn NewIppGroup(valueValue appcore.Variant) IppGroup
```

### `NewIppGroupFromDict`

```foundation
fn NewIppGroupFromDict(valueValue appcore.Variant) IppGroup
```

### `NewIppRequest`

```foundation
fn NewIppRequest(operation IppOperation) IppRequest
```

### `NewIppResponse`

```foundation
fn NewIppResponse(reply appcore.Variant) IppResponse
```

### `NewJobInfo`

```foundation
fn NewJobInfo() JobInfo
```

### `NewJobOptions`

```foundation
fn NewJobOptions() JobOptions
```

### `NewJobWatcher`

```foundation
fn NewJobWatcher() JobWatcher
```

### `NewLayoutSpec`

```foundation
fn NewLayoutSpec() LayoutSpec
```

### `NewLegacyDriver`

```foundation
fn NewLegacyDriver() LegacyDriver
```

### `NewMarker`

```foundation
fn NewMarker() Marker
```

### `NewMediaSize`

```foundation
fn NewMediaSize(keyword String, widthMm f64, heightMm f64) MediaSize
```

### `NewOperationFactory`

```foundation
fn NewOperationFactory($run fn() PrintOperation) OperationFactory
```

### `NewOperationSource`

```foundation
fn NewOperationSource(op PrintOperation, parent Option<sit.Window>) OperationSource
```

### `NewOperationSourceWithFactory`

```foundation
fn NewOperationSourceWithFactory(factory OperationFactory, parent Option<sit.Window>) OperationSource
```

### `NewPageFormat`

```foundation
fn NewPageFormat() PageFormat
```

### `NewPageRanges`

A paper size; distances are in millimetres.
Makes an empty list of page ranges.

```foundation
fn NewPageRanges() cells.List<PageRange>
```

### `NewPageSetup`

Makes a setup with the default paper, upright, with margins of a quarter of an inch.

```foundation
fn NewPageSetup() PageSetup
```

### `NewPageSetupDialog`

```foundation
fn NewPageSetupDialog(parent Option<sit.Window>, initial JobOptions) PageSetupDialog
```

### `NewPaginateFunc`

```foundation
fn NewPaginateFunc($run fn(PageFormat) i32) PaginateFunc
```

### `NewParagraph`

```foundation
fn NewParagraph() Paragraph
```

### `NewPresetStore`

```foundation
fn NewPresetStore(path String) PresetStore
```

### `NewPreviewStage`

```foundation
fn NewPreviewStage() PreviewStage
```

### `NewPrintDialog`

```foundation
fn NewPrintDialog(parent Option<sit.Window>, source PageSource, initial JobOptions, appId String) PrintDialog
```

### `NewPrintOperation`

```foundation
fn NewPrintOperation() PrintOperation
```

### `NewPrintSettings`

```foundation
fn NewPrintSettings() PrintSettings
```

### `NewPrinter`

```foundation
fn NewPrinter() Printer
```

### `NewPrinterCapabilities`

```foundation
fn NewPrinterCapabilities() PrinterCapabilities
```

### `NewPrinterCard`

```foundation
fn NewPrinterCard(printer Printer, iconSize i32) PrinterCard
```

### `NewPrinterPicker`

```foundation
fn NewPrinterPicker() PrinterPicker
```

### `NewRenderPageFunc`

```foundation
fn NewRenderPageFunc($run fn(sit.Canvas, i32, PageFormat) void) RenderPageFunc
```

### `NewSampleSource`

```foundation
fn NewSampleSource() SampleSource
```

### `NewSheetRenderer`

```foundation
fn NewSheetRenderer(source PageSource, options JobOptions) SheetRenderer
```

### `NewSheetSide`

```foundation
fn NewSheetSide() SheetSide
```

### `NewSheetView`

```foundation
fn NewSheetView(thumbnail bool) SheetView
```

### `NewSourceFunc`

```foundation
fn NewSourceFunc($run fn() bool) SourceFunc
```

### `NewTextBufferSource`

```foundation
fn NewTextBufferSource(buffer sit.TextBuffer, title String) TextBufferSource
```

### `NewTorchioBackend`

```foundation
fn NewTorchioBackend() TorchioBackend
```

### `NoCallbackSource`

```foundation
fn NoCallbackSource() CallbackSource
```

### `NoCupsBackend`

```foundation
fn NoCupsBackend() CupsBackend
```

### `NoDiscoveredPrinter`

```foundation
fn NoDiscoveredPrinter() DiscoveredPrinter
```

### `NoExtraOption`

```foundation
fn NoExtraOption() ExtraOption
```

### `NoExtraOptions`

```foundation
fn NoExtraOptions() ExtraOptions
```

### `NoExtraSetting`

```foundation
fn NoExtraSetting() ExtraSetting
```

### `NoInkBar`

```foundation
fn NoInkBar() InkBar
```

### `NoInkLevels`

```foundation
fn NoInkLevels() InkLevels
```

### `NoIppGroup`

```foundation
fn NoIppGroup() IppGroup
```

### `NoIppRequest`

```foundation
fn NoIppRequest() IppRequest
```

### `NoIppResponse`

```foundation
fn NoIppResponse() IppResponse
```

### `NoJobInfo`

```foundation
fn NoJobInfo() JobInfo
```

### `NoJobOptions`

```foundation
fn NoJobOptions() JobOptions
```

### `NoJobWatcher`

```foundation
fn NoJobWatcher() JobWatcher
```

### `NoLayoutSpec`

```foundation
fn NoLayoutSpec() LayoutSpec
```

### `NoLegacyDriver`

```foundation
fn NoLegacyDriver() LegacyDriver
```

### `NoMarker`

```foundation
fn NoMarker() Marker
```

### `NoMediaSize`

```foundation
fn NoMediaSize() MediaSize
```

### `NoOperationFactory`

```foundation
fn NoOperationFactory() OperationFactory
```

### `NoOperationSource`

```foundation
fn NoOperationSource() OperationSource
```

### `NoPageFormat`

```foundation
fn NoPageFormat() PageFormat
```

### `NoPageSetup`

```foundation
fn NoPageSetup() PageSetup
```

### `NoPageSetupDialog`

```foundation
fn NoPageSetupDialog() PageSetupDialog
```

### `NoPageSource`

```foundation
fn NoPageSource() PageSource
```

### `NoPaginateFunc`

```foundation
fn NoPaginateFunc() PaginateFunc
```

### `NoParagraph`

```foundation
fn NoParagraph() Paragraph
```

### `NoPresetStore`

```foundation
fn NoPresetStore() PresetStore
```

### `NoPreviewStage`

```foundation
fn NoPreviewStage() PreviewStage
```

### `NoPrintDialog`

```foundation
fn NoPrintDialog() PrintDialog
```

### `NoPrintOperation`

```foundation
fn NoPrintOperation() PrintOperation
```

### `NoPrintSettings`

```foundation
fn NoPrintSettings() PrintSettings
```

### `NoPrinter`

```foundation
fn NoPrinter() Printer
```

