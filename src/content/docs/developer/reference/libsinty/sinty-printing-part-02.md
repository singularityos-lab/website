---
title: sinty.printing part 2 of 2
description: Public Foundation API of sinty.printing, part 2 of 2, generated from the .fn sources.
sidebar:
  order: 40.666666666666664
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/printing).

Part 2 of 2 of the sinty.printing reference (71 declarations).

- [Package overview](/developer/reference/libsinty/sinty-printing/)
- [Previous part](/developer/reference/libsinty/sinty-printing-part-01/)

## Functions

### `NoPrinterBackend`

```foundation
fn NoPrinterBackend() PrinterBackend
```

### `NoPrinterCapabilities`

```foundation
fn NoPrinterCapabilities() PrinterCapabilities
```

### `NoPrinterCard`

```foundation
fn NoPrinterCard() PrinterCard
```

### `NoPrinterPicker`

```foundation
fn NoPrinterPicker() PrinterPicker
```

### `NoRenderPageFunc`

```foundation
fn NoRenderPageFunc() RenderPageFunc
```

### `NoSampleSource`

```foundation
fn NoSampleSource() SampleSource
```

### `NoSheetRenderer`

```foundation
fn NoSheetRenderer() SheetRenderer
```

### `NoSheetSide`

```foundation
fn NoSheetSide() SheetSide
```

### `NoSheetView`

```foundation
fn NoSheetView() SheetView
```

### `NoSnapshotSource`

```foundation
fn NoSnapshotSource() SnapshotSource
```

### `NoSourceFunc`

```foundation
fn NoSourceFunc() SourceFunc
```

### `NoTextBufferSource`

```foundation
fn NoTextBufferSource() TextBufferSource
```

### `NoTorchioBackend`

```foundation
fn NoTorchioBackend() TorchioBackend
```

### `Nup`

```foundation
fn Nup(pages cells.List<i32>, spec LayoutSpec) cells.List<SheetSide>
```

### `NupOrderOf`

Returns the value with a number, or the first one.

```foundation
fn NupOrderOf(value i32) NupOrder
```

### `OutputFormatOf`

Returns the value with a number, or the first one.

```foundation
fn OutputFormatOf(value i32) OutputFormat
```

### `PageFormatFromOptions`

```foundation
fn PageFormatFromOptions(o JobOptions, caps PrinterCapabilities) PageFormat
```

### `PageSetOf`

Returns the value with a number, or the first one.

```foundation
fn PageSetOf(value i32) PageSet
```

### `PageSetup`

```foundation
fn PageSetup(window Option<sit.Window>) PageSetup
```

### `PageSetupFrom`

Reads a setup from the dictionary the print portal passes on.

```foundation
fn PageSetupFrom(dict appcore.Variant) PageSetup
```

### `PagesPerSheet`

```foundation
fn PagesPerSheet() cells.List<i32>
```

### `PaperNamed`

Finds a paper by its name, with or without the size at the end; the default one when nothing is known of it.

```foundation
fn PaperNamed(name String) Paper
```

### `PaperSize`

```foundation
fn PaperSize(keyword String) Paper
```

### `Parse`

```foundation
fn Parse(text String, nPages i32) Result<cells.List<i32>, values.Fault>
```

### `ParseNumber`

```foundation
fn ParseNumber(s String) Result<i32, values.Fault>
```

### `PhysicalSheets`

```foundation
fn PhysicalSheets(sides i32, duplex bool, copies i32) i32
```

### `PresetStoreGetDefault`

```foundation
fn PresetStoreGetDefault() PresetStore
```

### `PresetStoreInstance`

```foundation
fn PresetStoreInstance() PresetStore
```

### `PreviewStageZooms`

```foundation
fn PreviewStageZooms() cells.List<f64>
```

### `PrintDialogEnsureStyle`

```foundation
fn PrintDialogEnsureStyle() void
```

### `PrintDialogFooterTemplates`

```foundation
fn PrintDialogFooterTemplates() cells.List<String>
```

### `PrintDialogHeaderTemplates`

```foundation
fn PrintDialogHeaderTemplates() cells.List<String>
```

### `PrintDialogSamePages`

```foundation
fn PrintDialogSamePages(a cells.List<i32>, b cells.List<i32>) bool
```

### `PrintDialogStyleReady`

```foundation
fn PrintDialogStyleReady() bool
```

### `PrintSettingsFrom`

Reads the settings from a dictionary of texts.

```foundation
fn PrintSettingsFrom(dict appcore.Variant) PrintSettings
```

### `PrinterBackendCapabilitiesFrom`

```foundation
fn PrinterBackendCapabilitiesFrom(g IppGroup) PrinterCapabilities
```

### `PrinterBackendCapsAttrs`

```foundation
fn PrinterBackendCapsAttrs() cells.List<String>
```

### `PrinterBackendGetDefault`

```foundation
fn PrinterBackendGetDefault() PrinterBackend
```

### `PrinterBackendHandled`

```foundation
fn PrinterBackendHandled() cells.List<String>
```

### `PrinterBackendInstance`

```foundation
fn PrinterBackendInstance() PrinterBackend
```

### `PrinterBackendMarkersFrom`

```foundation
fn PrinterBackendMarkersFrom(g IppGroup) cells.List<Marker>
```

### `PrinterBackendPrinterAttrs`

```foundation
fn PrinterBackendPrinterAttrs() cells.List<String>
```

### `PrinterBackendPrinterFrom`

```foundation
fn PrinterBackendPrinterFrom(g IppGroup) Printer
```

### `PrinterBackendQueueUri`

```foundation
fn PrinterBackendQueueUri(name String) String
```

### `PrinterBackendSanitizeName`

```foundation
fn PrinterBackendSanitizeName(display String) String
```

### `PrinterCapabilitiesForPdf`

```foundation
fn PrinterCapabilitiesForPdf() PrinterCapabilities
```

### `PrinterKindGuess`

```foundation
fn PrinterKindGuess(makeModel String, info String, uri String) PrinterKind
```

### `PrinterKindOf`

Returns the value with a number, or the first one.

```foundation
fn PrinterKindOf(value i32) PrinterKind
```

### `PrinterPdfPrinter`

```foundation
fn PrinterPdfPrinter() String
```

### `PrinterPickerOpenPrinterSettings`

```foundation
fn PrinterPickerOpenPrinterSettings() void
```

### `PrinterSaveAsPdf`

```foundation
fn PrinterSaveAsPdf() Printer
```

### `PrinterStatusOf`

Returns the value with a number, or the first one.

```foundation
fn PrinterStatusOf(value i32) PrinterStatus
```

### `QualityLabel`

```foundation
fn QualityLabel(q i32) String
```

### `RangeModeOf`

Returns the value with a number, or the first one.

```foundation
fn RangeModeOf(value i32) RangeMode
```

### `Run`

Shows the print dialog for a print operation; Apply when the document was printed or saved.

```foundation
fn Run(window Option<sit.Window>, op PrintOperation) PrintOperationResult
```

### `RunCallbacks`

```foundation
fn RunCallbacks(window Option<sit.Window>, title String, paginate PaginateFunc, render RenderPageFunc, currentPage i32, hasSelection bool) DialogResult
```

### `RunSource`

```foundation
fn RunSource(window Option<sit.Window>, source PageSource, initial JobOptions) DialogResult
```

### `RunWithFactory`

Like Run, with a factory that makes a fresh operation whenever the page format changes, so that text reflows.

```foundation
fn RunWithFactory(window Option<sit.Window>, factory OperationFactory) PrintOperationResult
```

### `ScaleModeOf`

Returns the value with a number, or the first one.

```foundation
fn ScaleModeOf(value i32) ScaleMode
```

### `SetJobWatcherInstance`

```foundation
fn SetJobWatcherInstance(fresh JobWatcher) void
```

### `SetPresetStoreInstance`

```foundation
fn SetPresetStoreInstance(fresh PresetStore) void
```

### `SetPrintDialogStyleReady`

```foundation
fn SetPrintDialogStyleReady(fresh bool) void
```

### `SetPrinterBackendInstance`

```foundation
fn SetPrinterBackendInstance(fresh PrinterBackend) void
```

### `SnapshotSourceCssPxPerPoint`

```foundation
fn SnapshotSourceCssPxPerPoint() f64
```

### `SnapshotSourcePageBreaks`

```foundation
fn SnapshotSourcePageBreaks(surface drawing.Picture, pagePx i32, search i32) cells.List<i32>
```

### `SnapshotSourceSurfaceFromTexture`

```foundation
fn SnapshotSourceSurfaceFromTexture(texture sit.Texture) drawing.Picture
```

### `SnapshotSourceUniformRow`

```foundation
fn SnapshotSourceUniformRow(surface drawing.Picture, y i32) bool
```

### `Trim`

```foundation
fn Trim(v f64) String
```

### `Write`

```foundation
fn Write(printer Printer, path String) Result<String, values.Fault>
```

### `ZeroPlacement`

```foundation
fn ZeroPlacement() Placement
```

### `ZeroSlice`

```foundation
fn ZeroSlice() Slice
```
