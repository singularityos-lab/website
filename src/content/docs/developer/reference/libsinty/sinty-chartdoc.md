---
title: sinty.chartdoc
description: Public Foundation API of sinty.chartdoc, generated from the .fn sources.
sidebar:
  order: 6
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/chartdoc).

## Types

### `Axis`

One axis of a chart, for several owners; limits that are not a number are automatic.

```foundation
struct Axis
```

Implements: `cells.Handle<Axis>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) Axis
```

##### `Copy`

Returns a separate copy.

```foundation
fn Copy(self) Axis
```

##### `Gridlines`

```foundation
fn Gridlines(self) bool
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `LogBase`

```foundation
fn LogBase(self) f64
```

##### `MajorUnit`

```foundation
fn MajorUnit(self) f64
```

##### `Max`

```foundation
fn Max(self) f64
```

##### `Min`

```foundation
fn Min(self) f64
```

##### `NumberFormat`

```foundation
fn NumberFormat(self) String
```

##### `Reverse`

```foundation
fn Reverse(self) bool
```

##### `Same`

```foundation
fn Same(self, other Axis) bool
```

##### `SetGridlines`

```foundation
fn SetGridlines(self, value bool) void
```

##### `SetLogBase`

```foundation
fn SetLogBase(self, value f64) void
```

##### `SetMajorUnit`

```foundation
fn SetMajorUnit(self, value f64) void
```

##### `SetMax`

```foundation
fn SetMax(self, value f64) void
```

##### `SetMin`

```foundation
fn SetMin(self, value f64) void
```

##### `SetNumberFormat`

```foundation
fn SetNumberFormat(self, value String) void
```

##### `SetReverse`

```foundation
fn SetReverse(self, value bool) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, value String) void
```

##### `SetVisible`

```foundation
fn SetVisible(self, value bool) void
```

##### `Title`

```foundation
fn Title(self) String
```

##### `Value`

Returns the plain value the charts package works with.

```foundation
fn Value(self) charts.Axis
```

##### `Visible`

```foundation
fn Visible(self) bool
```

### `ChartPainter`

Draws chart specifications, writing the numbers with a function of the document.

```foundation
struct ChartPainter
```

Implements: `cells.Handle<ChartPainter>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) ChartPainter
```

##### `Dark`

```foundation
fn Dark(self) bool
```

##### `Draw`

```foundation
fn Draw(self, canvas sit.Canvas, spec ChartSpec, width f64, height f64) void
```

##### `FontFamily`

```foundation
fn FontFamily(self) String
```

##### `FontScale`

```foundation
fn FontScale(self) f64
```

##### `FormatNumber`

```foundation
fn FormatNumber(self, value f64, numberFormat String) String
```

##### `FormatValue`

```foundation
fn FormatValue(self, value f64, numberFormat String) String
```

##### `Frame`

```foundation
fn Frame(self) bool
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `RenderImage`

Draws the chart on a new image of the size times the scale.

```foundation
fn RenderImage(self, spec ChartSpec, width i32, height i32, scale f64) own sit.ImageSurface
```

##### `Same`

```foundation
fn Same(self, other ChartPainter) bool
```

##### `Selected`

```foundation
fn Selected(self) bool
```

##### `SeriesColor`

```foundation
fn SeriesColor(self, spec ChartSpec, index i32) String
```

##### `SetDark`

```foundation
fn SetDark(self, value bool) void
```

##### `SetFontFamily`

```foundation
fn SetFontFamily(self, value String) void
```

##### `SetFontScale`

```foundation
fn SetFontScale(self, value f64) void
```

##### `SetFormatter`

Sets what writes the numbers that have a format of their own.

```foundation
fn SetFormatter(self, $write fn(f64, String) String) void
```

##### `SetFrame`

```foundation
fn SetFrame(self, value bool) void
```

##### `SetSelected`

```foundation
fn SetSelected(self, value bool) void
```

### `ChartSpec`

Everything that describes a chart apart from where it is drawn, for several owners.

```foundation
struct ChartSpec
```

Implements: `cells.Handle<ChartSpec>`.

#### Methods

##### `BinWidth`

```foundation
fn BinWidth(self) f64
```

##### `Bins`

```foundation
fn Bins(self) i32
```

##### `Categories`

```foundation
fn Categories(self) cells.List<String>
```

##### `CategoryLabels`

```foundation
fn CategoryLabels(self) cells.List<String>
```

##### `Clone`

```foundation
fn Clone(self) ChartSpec
```

##### `Copy`

Returns a separate copy.

```foundation
fn Copy(self) ChartSpec
```

##### `DataLabels`

```foundation
fn DataLabels(self) bool
```

##### `FilledRadar`

```foundation
fn FilledRadar(self) bool
```

##### `FirstSliceAngle`

```foundation
fn FirstSliceAngle(self) i32
```

##### `GapWidth`

```foundation
fn GapWidth(self) i32
```

##### `Grouping`

```foundation
fn Grouping(self) charts.Grouping
```

##### `HasSecondary`

```foundation
fn HasSecondary(self) bool
```

##### `HoleSize`

```foundation
fn HoleSize(self) i32
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsCombo`

Tells whether a series is drawn as another kind than the chart.

```foundation
fn IsCombo(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Kind`

```foundation
fn Kind(self) charts.ChartType
```

##### `Legend`

```foundation
fn Legend(self) charts.LegendPosition
```

##### `LinesOnScatter`

```foundation
fn LinesOnScatter(self) bool
```

##### `Markers`

```foundation
fn Markers(self) bool
```

##### `Overlap`

```foundation
fn Overlap(self) i32
```

##### `Palette`

```foundation
fn Palette(self) String
```

##### `Same`

```foundation
fn Same(self, other ChartSpec) bool
```

##### `Series`

```foundation
fn Series(self) cells.List<Series>
```

##### `SetBinWidth`

```foundation
fn SetBinWidth(self, value f64) void
```

##### `SetBins`

```foundation
fn SetBins(self, value i32) void
```

##### `SetCategories`

```foundation
fn SetCategories(self, value cells.List<String>) void
```

##### `SetDataLabels`

```foundation
fn SetDataLabels(self, value bool) void
```

##### `SetFilledRadar`

```foundation
fn SetFilledRadar(self, value bool) void
```

##### `SetFirstSliceAngle`

```foundation
fn SetFirstSliceAngle(self, value i32) void
```

##### `SetGapWidth`

```foundation
fn SetGapWidth(self, value i32) void
```

##### `SetGrouping`

```foundation
fn SetGrouping(self, value charts.Grouping) void
```

##### `SetHoleSize`

```foundation
fn SetHoleSize(self, value i32) void
```

##### `SetKind`

```foundation
fn SetKind(self, value charts.ChartType) void
```

##### `SetLegend`

```foundation
fn SetLegend(self, value charts.LegendPosition) void
```

##### `SetLinesOnScatter`

```foundation
fn SetLinesOnScatter(self, value bool) void
```

##### `SetMarkers`

```foundation
fn SetMarkers(self, value bool) void
```

##### `SetOverlap`

```foundation
fn SetOverlap(self, value i32) void
```

##### `SetPalette`

```foundation
fn SetPalette(self, value String) void
```

##### `SetSeries`

```foundation
fn SetSeries(self, value cells.List<Series>) void
```

##### `SetSmooth`

```foundation
fn SetSmooth(self, value bool) void
```

##### `SetStyle`

```foundation
fn SetStyle(self, value i32) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, value String) void
```

##### `SetVaryColors`

```foundation
fn SetVaryColors(self, value bool) void
```

##### `SetXAxis`

```foundation
fn SetXAxis(self, value Axis) void
```

##### `SetY2Axis`

```foundation
fn SetY2Axis(self, value Axis) void
```

##### `SetYAxis`

```foundation
fn SetYAxis(self, value Axis) void
```

##### `Smooth`

```foundation
fn Smooth(self) bool
```

##### `Style`

```foundation
fn Style(self) i32
```

##### `Title`

```foundation
fn Title(self) String
```

##### `TypeOf`

Returns the kind a series is drawn as.

```foundation
fn TypeOf(self, series Series) charts.ChartType
```

##### `Value`

Returns the plain value the charts package works with.

```foundation
fn Value(self) charts.ChartSpec
```

##### `VaryColors`

```foundation
fn VaryColors(self) bool
```

##### `XAxis`

```foundation
fn XAxis(self) Axis
```

##### `Y2Axis`

```foundation
fn Y2Axis(self) Axis
```

##### `YAxis`

```foundation
fn YAxis(self) Axis
```

### `DataTable`

The grid of texts behind a chart, for several owners.

```foundation
struct DataTable
```

Implements: `cells.Handle<DataTable>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) DataTable
```

##### `Columns`

```foundation
fn Columns(self) i32
```

##### `GetNumber`

```foundation
fn GetNumber(self, row i32, column i32) f64
```

##### `GetText`

```foundation
fn GetText(self, row i32, column i32) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Resize`

```foundation
fn Resize(self, rows i32, columns i32) void
```

##### `Rows`

```foundation
fn Rows(self) i32
```

##### `Same`

```foundation
fn Same(self, other DataTable) bool
```

##### `SetNumber`

```foundation
fn SetNumber(self, row i32, column i32, value f64) void
```

##### `SetText`

```foundation
fn SetText(self, row i32, column i32, value String) void
```

##### `ToSpec`

Returns a chart of the grid, drawn like a style or as a plain one when the style is null.

```foundation
fn ToSpec(self, style ChartSpec, seriesInRows bool, firstRow bool, firstColumn bool) ChartSpec
```

### `ErrorBars`

The error bars of a series, for several owners.

```foundation
struct ErrorBars
```

Implements: `cells.Handle<ErrorBars>`.

#### Methods

##### `Amount`

```foundation
fn Amount(self) f64
```

##### `Clone`

```foundation
fn Clone(self) ErrorBars
```

##### `Copy`

Returns a separate copy.

```foundation
fn Copy(self) ErrorBars
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Kind`

```foundation
fn Kind(self) charts.ErrorBarType
```

##### `Same`

```foundation
fn Same(self, other ErrorBars) bool
```

##### `SetAmount`

```foundation
fn SetAmount(self, value f64) void
```

##### `SetKind`

```foundation
fn SetKind(self, value charts.ErrorBarType) void
```

##### `Value`

Returns the plain value the charts package works with.

```foundation
fn Value(self) charts.ErrorBars
```

### `Series`

One series of values, for several owners.

```foundation
struct Series
```

Implements: `cells.Handle<Series>`.

#### Methods

##### `Categories`

```foundation
fn Categories(self) cells.List<String>
```

##### `CategoriesRef`

```foundation
fn CategoriesRef(self) String
```

##### `Clone`

```foundation
fn Clone(self) Series
```

##### `Color`

```foundation
fn Color(self) String
```

##### `Copy`

Returns a separate copy.

```foundation
fn Copy(self) Series
```

##### `ErrorBars`

```foundation
fn ErrorBars(self) ErrorBars
```

##### `HasType`

```foundation
fn HasType(self) bool
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Kind`

```foundation
fn Kind(self) charts.ChartType
```

##### `Labels`

```foundation
fn Labels(self) bool
```

##### `LineWidth`

```foundation
fn LineWidth(self) f64
```

##### `Marker`

```foundation
fn Marker(self) charts.MarkerStyle
```

##### `Name`

```foundation
fn Name(self) String
```

##### `NameRef`

```foundation
fn NameRef(self) String
```

##### `Same`

```foundation
fn Same(self, other Series) bool
```

##### `Secondary`

```foundation
fn Secondary(self) bool
```

##### `SetCategories`

```foundation
fn SetCategories(self, value cells.List<String>) void
```

##### `SetCategoriesRef`

```foundation
fn SetCategoriesRef(self, value String) void
```

##### `SetColor`

```foundation
fn SetColor(self, value String) void
```

##### `SetErrorBars`

```foundation
fn SetErrorBars(self, value ErrorBars) void
```

##### `SetHasType`

```foundation
fn SetHasType(self, value bool) void
```

##### `SetKind`

```foundation
fn SetKind(self, value charts.ChartType) void
```

##### `SetLabels`

```foundation
fn SetLabels(self, value bool) void
```

##### `SetLineWidth`

```foundation
fn SetLineWidth(self, value f64) void
```

##### `SetMarker`

```foundation
fn SetMarker(self, value charts.MarkerStyle) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetNameRef`

```foundation
fn SetNameRef(self, value String) void
```

##### `SetSecondary`

```foundation
fn SetSecondary(self, value bool) void
```

##### `SetSizes`

```foundation
fn SetSizes(self, value cells.List<f64>) void
```

##### `SetSizesRef`

```foundation
fn SetSizesRef(self, value String) void
```

##### `SetSmooth`

```foundation
fn SetSmooth(self, value bool) void
```

##### `SetTrendline`

```foundation
fn SetTrendline(self, value Trendline) void
```

##### `SetValues`

```foundation
fn SetValues(self, value cells.List<f64>) void
```

##### `SetValuesRef`

```foundation
fn SetValuesRef(self, value String) void
```

##### `SetXRef`

```foundation
fn SetXRef(self, value String) void
```

##### `SetXvalues`

```foundation
fn SetXvalues(self, value cells.List<f64>) void
```

##### `Sizes`

```foundation
fn Sizes(self) cells.List<f64>
```

##### `SizesRef`

```foundation
fn SizesRef(self) String
```

##### `Smooth`

```foundation
fn Smooth(self) bool
```

##### `Trendline`

```foundation
fn Trendline(self) Trendline
```

##### `Value`

Returns the plain value the charts package works with.

```foundation
fn Value(self) charts.Series
```

##### `Values`

```foundation
fn Values(self) cells.List<f64>
```

##### `ValuesRef`

```foundation
fn ValuesRef(self) String
```

##### `XRef`

```foundation
fn XRef(self) String
```

##### `Xvalues`

```foundation
fn Xvalues(self) cells.List<f64>
```

### `Trendline`

One trend line drawn over a series, for several owners.

```foundation
struct Trendline
```

Implements: `cells.Handle<Trendline>`.

#### Methods

##### `Backward`

```foundation
fn Backward(self) f64
```

##### `Clone`

```foundation
fn Clone(self) Trendline
```

##### `Copy`

Returns a separate copy.

```foundation
fn Copy(self) Trendline
```

##### `Forward`

```foundation
fn Forward(self) f64
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Kind`

```foundation
fn Kind(self) charts.TrendType
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Order`

```foundation
fn Order(self) i32
```

##### `Period`

```foundation
fn Period(self) i32
```

##### `Same`

```foundation
fn Same(self, other Trendline) bool
```

##### `SetBackward`

```foundation
fn SetBackward(self, value f64) void
```

##### `SetForward`

```foundation
fn SetForward(self, value f64) void
```

##### `SetKind`

```foundation
fn SetKind(self, value charts.TrendType) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetOrder`

```foundation
fn SetOrder(self, value i32) void
```

##### `SetPeriod`

```foundation
fn SetPeriod(self, value i32) void
```

##### `SetShowEquation`

```foundation
fn SetShowEquation(self, value bool) void
```

##### `SetShowR2`

```foundation
fn SetShowR2(self, value bool) void
```

##### `ShowEquation`

```foundation
fn ShowEquation(self) bool
```

##### `ShowR2`

```foundation
fn ShowR2(self) bool
```

##### `Value`

Returns the plain value the charts package works with.

```foundation
fn Value(self) charts.Trendline
```

### `XmlElement`

One element of an XML text read as a whole, for several owners.

```foundation
struct XmlElement
```

Implements: `cells.Handle<XmlElement>`.

#### Methods

##### `All`

Returns every child with a local name.

```foundation
fn All(self, local String) cells.List<XmlElement>
```

##### `AllText`

```foundation
fn AllText(self) String
```

##### `Attr`

Returns an attribute by its name with or without the prefix, or a fallback.

```foundation
fn Attr(self, key String, fallback String) String
```

##### `Child`

Returns the first child with a local name.

```foundation
fn Child(self, local String) XmlElement
```

##### `Children`

```foundation
fn Children(self) cells.List<XmlElement>
```

##### `Clone`

```foundation
fn Clone(self) XmlElement
```

##### `Find`

Returns the first element below with a local name.

```foundation
fn Find(self, local String) XmlElement
```

##### `FindAll`

Adds every element below with a local name to a list.

```foundation
fn FindAll(self, local String, found cells.List<XmlElement>) void
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Local`

Returns the name without its prefix.

```foundation
fn Local(self) String
```

##### `Name`

Returns the name with its prefix.

```foundation
fn Name(self) String
```

##### `Parent`

```foundation
fn Parent(self) XmlElement
```

##### `Same`

```foundation
fn Same(self, other XmlElement) bool
```

##### `Text`

Returns the text of the element without that of its children.

```foundation
fn Text(self) String
```

##### `Val`

Returns the attribute val of a child.

```foundation
fn Val(self, local String, fallback String) String
```

## Functions

### `AxisOf`

Wraps a plain value.

```foundation
fn AxisOf(value charts.Axis) Axis
```

### `ChartSpecOf`

Wraps a plain value.

```foundation
fn ChartSpecOf(value charts.ChartSpec) ChartSpec
```

### `DataTableFromSpec`

```foundation
fn DataTableFromSpec(spec ChartSpec) DataTable
```

### `ErrorBarsOf`

Wraps a plain value.

```foundation
fn ErrorBarsOf(value charts.ErrorBars) ErrorBars
```

### `NewAxis`

```foundation
fn NewAxis() Axis
```

### `NewChartPainter`

```foundation
fn NewChartPainter() ChartPainter
```

### `NewChartSpec`

```foundation
fn NewChartSpec() ChartSpec
```

### `NewDataTable`

```foundation
fn NewDataTable(rows i32, columns i32) DataTable
```

### `NewErrorBars`

```foundation
fn NewErrorBars() ErrorBars
```

### `NewSeries`

```foundation
fn NewSeries() Series
```

### `NewTrendline`

```foundation
fn NewTrendline() Trendline
```

### `NoAxis`

```foundation
fn NoAxis() Axis
```

### `NoChartPainter`

```foundation
fn NoChartPainter() ChartPainter
```

### `NoChartSpec`

```foundation
fn NoChartSpec() ChartSpec
```

### `NoDataTable`

```foundation
fn NoDataTable() DataTable
```

### `NoErrorBars`

```foundation
fn NoErrorBars() ErrorBars
```

### `NoSeries`

```foundation
fn NoSeries() Series
```

### `NoTrendline`

```foundation
fn NoTrendline() Trendline
```

### `NoXmlElement`

```foundation
fn NoXmlElement() XmlElement
```

### `ReadDrawingMlChart`

Reads a chart part of an office document, null when it holds no chart.

```foundation
fn ReadDrawingMlChart(source String) ChartSpec
```

### `ReadOdfContent`

Reads the content of an OpenDocument chart, null when it holds no chart.

```foundation
fn ReadOdfContent(source String) ChartSpec
```

### `SeriesOf`

Wraps a plain value.

```foundation
fn SeriesOf(value charts.Series) Series
```

### `TrendlineOf`

Wraps a plain value.

```foundation
fn TrendlineOf(value charts.Trendline) Trendline
```

### `WriteDrawingMlAny`

Writes a chart as the part its kind needs and tells whether that is an extended one.

```foundation
fn WriteDrawingMlAny(spec ChartSpec, &extended bool) String
```

### `WriteDrawingMlChart`

```foundation
fn WriteDrawingMlChart(spec ChartSpec) String
```

### `WriteDrawingMlChartEx`

```foundation
fn WriteDrawingMlChartEx(spec ChartSpec) String
```

### `WriteOdfContent`

```foundation
fn WriteOdfContent(spec ChartSpec, width f64, height f64) String
```

### `XmlElementParse`

Reads an XML text and returns its root, null when the text is broken.

```foundation
fn XmlElementParse(source String) XmlElement
```
