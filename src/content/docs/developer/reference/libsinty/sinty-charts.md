---
title: sinty.charts
description: Public Foundation API of sinty.charts, generated from the .fn sources.
sidebar:
  order: 7
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/charts).

## Types

### `Axis`

One axis of a chart; limits that are not a number are automatic.

```foundation
struct Axis
```

Implements: `col.Cloner<Axis>`.

#### Fields

##### `Title`

The title shown along the axis.

```foundation
Title String
```

##### `Min`

The lowest value shown.

```foundation
Min f64
```

##### `Max`

The highest value shown.

```foundation
Max f64
```

##### `MajorUnit`

The distance between major ticks.

```foundation
MajorUnit f64
```

##### `LogBase`

The base of a logarithmic scale, or zero.

```foundation
LogBase f64
```

##### `NumberFormat`

The format of the tick labels.

```foundation
NumberFormat String
```

##### `Visible`

Whether the axis is drawn.

```foundation
Visible bool
```

##### `Gridlines`

Whether gridlines are drawn.

```foundation
Gridlines bool
```

##### `Reverse`

Whether the axis runs backwards.

```foundation
Reverse bool
```

#### Methods

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) Axis
```

### `ChartPainter`

Draws charts with cairo and pango in the look of the Singularity
Desktop. The formatter writes numbers whose format is set.

```foundation
struct ChartPainter<F NumberFormatter>
```

#### Fields

##### `Dark`

Draws for a dark surface.

```foundation
Dark bool
```

##### `Selected`

Draws the frame in the accent colour, as for a selected chart.

```foundation
Selected bool
```

##### `Frame`

Draws the rounded surface and border around the chart.

```foundation
Frame bool
```

##### `FontScale`

Multiplies every text size.

```foundation
FontScale f64
```

##### `FontFamily`

The font family, as pango parses it.

```foundation
FontFamily String
```

##### `Formatter`

Writes numbers that have a format.

```foundation
Formatter F
```

#### Methods

##### `Draw`

Draws a chart into a box of a width and height at the origin.

```foundation
fn Draw(self, cr sit.Canvas, spec ChartSpec, w f64, h f64) void
```

##### `FormatValue`

Writes a value in a format; empty and General use GeneralNumber.

```foundation
fn FormatValue(self, value f64, numberFormat String) String
```

##### `RenderImage`

Draws a chart into a new image of a size in pixels times a scale.

```foundation
fn RenderImage(self, spec ChartSpec, width i32, height i32, scale f64) own sit.ImageSurface
```

##### `SeriesColor`

Returns the colour of a series: its own when set, else the palette.

```foundation
fn SeriesColor(self, spec ChartSpec, index i32) String
```

### `ChartSpec`

Everything that describes a chart apart from where it is drawn.

```foundation
struct ChartSpec
```

Implements: `col.Cloner<ChartSpec>`.

#### Fields

##### `Kind`

The kind of chart.

```foundation
Kind ChartType
```

##### `Grouping`

How series share a category.

```foundation
Grouping Grouping
```

##### `Title`

The title.

```foundation
Title String
```

##### `Legend`

Where the legend sits.

```foundation
Legend LegendPosition
```

##### `XAxis`

The category axis.

```foundation
XAxis Axis
```

##### `YAxis`

The value axis.

```foundation
YAxis Axis
```

##### `Y2Axis`

The secondary value axis.

```foundation
Y2Axis Axis
```

##### `Series`

The series in order.

```foundation
Series col.Vec<Series>
```

##### `Categories`

The category labels of the chart.

```foundation
Categories texts.List
```

##### `GapWidth`

The gap between bar groups, in percent of a bar.

```foundation
GapWidth i32
```

##### `Overlap`

How much bars of a group overlap, in percent.

```foundation
Overlap i32
```

##### `HoleSize`

The hole of a doughnut, in percent.

```foundation
HoleSize i32
```

##### `Markers`

Whether lines have markers.

```foundation
Markers bool
```

##### `Smooth`

Whether lines are smoothed.

```foundation
Smooth bool
```

##### `DataLabels`

Whether values are labelled.

```foundation
DataLabels bool
```

##### `VaryColors`

Whether points of one series take different colours.

```foundation
VaryColors bool
```

##### `LinesOnScatter`

Whether scatter points are joined.

```foundation
LinesOnScatter bool
```

##### `FilledRadar`

Whether radar areas are filled.

```foundation
FilledRadar bool
```

##### `Bins`

The number of histogram bins, or zero for automatic.

```foundation
Bins i32
```

##### `BinWidth`

The width of histogram bins, or not a number for automatic.

```foundation
BinWidth f64
```

##### `FirstSliceAngle`

The angle of the first pie slice in degrees.

```foundation
FirstSliceAngle i32
```

##### `Style`

The style number.

```foundation
Style i32
```

##### `Palette`

The palette name.

```foundation
Palette String
```

#### Methods

##### `CategoryLabels`

Returns the category labels: the chart's own, else the first series
that has some, else the numbers from 1 up to the longest series.

```foundation
fn CategoryLabels(self) texts.List
```

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) ChartSpec
```

##### `HasSecondary`

Reports whether any series uses the secondary axis.

```foundation
fn HasSecondary(self) bool
```

##### `IsCombo`

Reports whether a series is drawn as another kind than the chart.

```foundation
fn IsCombo(self) bool
```

##### `TypeOf`

Returns the chart kind a series is drawn as.

```foundation
fn TypeOf(self, series Series) ChartType
```

### `DataTable`

A grid of texts that a chart can be built from or written into.

```foundation
struct DataTable
```

#### Fields

##### `Rows`

The number of rows.

```foundation
Rows i32
```

##### `Columns`

The number of columns.

```foundation
Columns i32
```

#### Methods

##### `Number`

Returns a cell read as a number, or not a number.

```foundation
fn Number(self, row i32, column i32) f64
```

##### `Resize`

Changes the size of the table, keeping the cells that still fit and
leaving new ones empty.

```foundation
fn Resize(&self, rows i32, columns i32) void
```

##### `SetNumber`

Sets a cell to a number written the way chart XML stores it.

```foundation
fn SetNumber(&self, row i32, column i32, value f64) void
```

##### `SetText`

Sets a cell, growing the table when it lies outside.

```foundation
fn SetText(&self, row i32, column i32, value String) void
```

##### `Text`

Returns a cell, or an empty text outside the table.

```foundation
fn Text(self, row i32, column i32) String
```

##### `ToSpec`

Builds a chart from the table on top of a style chart whose series
keep their looks in order.

```foundation
fn ToSpec(self, style ChartSpec, layout TableLayout) ChartSpec
```

### `DrawingMlPart`

A chart part written by WriteDrawingMlAny.

```foundation
struct DrawingMlPart
```

#### Fields

##### `Xml`

The part itself.

```foundation
Xml String
```

##### `Extended`

Tells that it is an extended chart part.

```foundation
Extended bool
```

### `ErrorBars`

Error bars drawn over a series.

```foundation
struct ErrorBars
```

Implements: `col.Cloner<ErrorBars>`.

#### Fields

##### `Kind`

How the bars are measured.

```foundation
Kind ErrorBarType
```

##### `Amount`

The amount the measure takes.

```foundation
Amount f64
```

#### Methods

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) ErrorBars
```

### `GeneralNumbers`

Writes every number in the general format: short, with K, M and B for
thousands, millions and billions, and whole percents for formats that
end in %.

```foundation
struct GeneralNumbers
```

Implements: `NumberFormatter`.

#### Methods

##### `FormatNumber`

Writes a value; formats other than percent are written as General.

```foundation
fn FormatNumber(self, value f64, numberFormat String) String
```

### `Series`

One series of values with where they come from and how they are drawn.

```foundation
struct Series
```

Implements: `col.Cloner<Series>`.

#### Fields

##### `Name`

The name shown in the legend.

```foundation
Name String
```

##### `NameRef`

The cell reference of the name.

```foundation
NameRef String
```

##### `ValuesRef`

The cell reference of the values.

```foundation
ValuesRef String
```

##### `CategoriesRef`

The cell reference of the categories.

```foundation
CategoriesRef String
```

##### `XRef`

The cell reference of the x values.

```foundation
XRef String
```

##### `SizesRef`

The cell reference of the bubble sizes.

```foundation
SizesRef String
```

##### `Values`

The values, not a number where a cell is empty.

```foundation
Values num.Numbers
```

##### `Categories`

The category labels the series brings.

```foundation
Categories texts.List
```

##### `XValues`

The x values of scatter and bubble charts.

```foundation
XValues num.Numbers
```

##### `Sizes`

The bubble sizes.

```foundation
Sizes num.Numbers
```

##### `HasType`

Whether the series has its own chart kind.

```foundation
HasType bool
```

##### `Kind`

The chart kind of the series when it has its own.

```foundation
Kind ChartType
```

##### `Secondary`

Whether the series uses the secondary axis.

```foundation
Secondary bool
```

##### `Smooth`

Whether lines are smoothed.

```foundation
Smooth bool
```

##### `Marker`

The marker drawn at each point.

```foundation
Marker MarkerStyle
```

##### `Color`

The colour, or empty for the palette.

```foundation
Color String
```

##### `LineWidth`

The width of lines.

```foundation
LineWidth f64
```

##### `Labels`

Whether values are labelled.

```foundation
Labels bool
```

##### `Trend`

The trend line, if any.

```foundation
Trend Option<Trendline>
```

##### `Errors`

The error bars, if any.

```foundation
Errors Option<ErrorBars>
```

#### Methods

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) Series
```

### `TableLayout`

Says how a table maps onto series.

```foundation
struct TableLayout
```

#### Fields

##### `SeriesInRows`

Each row is a series instead of each column.

```foundation
SeriesInRows bool
```

##### `FirstRowNames`

The first row holds names.

```foundation
FirstRowNames bool
```

##### `FirstColumnLabels`

The first column holds labels.

```foundation
FirstColumnLabels bool
```

### `TrendFit`

A fitted trend line: its kind, its coefficients from the constant term
up and how well it fits.

```foundation
struct TrendFit
```

#### Fields

##### `Kind`

The curve the line follows.

```foundation
Kind TrendType
```

##### `Coeffs`

The coefficients from the constant term up.

```foundation
Coeffs num.Numbers
```

##### `R2`

The coefficient of determination of the fit.

```foundation
R2 f64
```

##### `Valid`

Whether there were enough points to fit the line.

```foundation
Valid bool
```

#### Methods

##### `Equation`

Writes the trend line as an equation, or nothing when it is not valid.

```foundation
fn Equation(self) String
```

##### `Predict`

Returns the value of the trend line at x.

```foundation
fn Predict(self, x f64) f64
```

### `Trendline`

A trend line drawn over a series.

```foundation
struct Trendline
```

Implements: `col.Cloner<Trendline>`.

#### Fields

##### `Kind`

The curve the line follows.

```foundation
Kind TrendType
```

##### `Order`

The order of a polynomial line.

```foundation
Order i32
```

##### `Period`

The window of a moving average.

```foundation
Period i32
```

##### `ShowEquation`

Whether the equation is shown.

```foundation
ShowEquation bool
```

##### `ShowR2`

Whether the coefficient of determination is shown.

```foundation
ShowR2 bool
```

##### `Name`

The name shown in the legend.

```foundation
Name String
```

##### `Forward`

How far the line reaches past the last point.

```foundation
Forward f64
```

##### `Backward`

How far the line reaches before the first point.

```foundation
Backward f64
```

#### Methods

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) Trendline
```

## Contracts

### `NumberFormatter`

Writes a number in a chart format, such as 0.00 or a date code. The
painter calls it for every axis, data and total label whose format is
neither empty nor General.

```foundation
contract NumberFormatter
```

#### Methods

##### `FormatNumber`

Writes a value in a format.

```foundation
fn FormatNumber(self, value f64, numberFormat String) String
```

## Enums

### `ChartType`

Names the kind of chart.

```foundation
enum ChartType
```

#### Variants

##### `Column`

Vertical bars.

```foundation
Column
```

##### `Bar`

Horizontal bars.

```foundation
Bar
```

##### `Line`

Lines through the points.

```foundation
Line
```

##### `Area`

Filled areas under lines.

```foundation
Area
```

##### `Pie`

A pie.

```foundation
Pie
```

##### `Doughnut`

A ring.

```foundation
Doughnut
```

##### `Scatter`

Points at x and y.

```foundation
Scatter
```

##### `Bubble`

Points sized by a third value.

```foundation
Bubble
```

##### `Radar`

Values around a centre.

```foundation
Radar
```

##### `Stock`

Price ranges.

```foundation
Stock
```

##### `Histogram`

Counts in value bins.

```foundation
Histogram
```

##### `Pareto`

Sorted counts with their running share.

```foundation
Pareto
```

##### `BoxWhisker`

Quartiles as boxes and whiskers.

```foundation
BoxWhisker
```

##### `Waterfall`

Running totals of changes.

```foundation
Waterfall
```

##### `Funnel`

Narrowing stages.

```foundation
Funnel
```

##### `Treemap`

Nested rectangles.

```foundation
Treemap
```

##### `Sunburst`

Nested rings.

```foundation
Sunburst
```

### `ErrorBarType`

Names how error bars are measured.

```foundation
enum ErrorBarType
```

#### Variants

##### `None`

No error bars.

```foundation
None
```

##### `Fixed`

A fixed amount.

```foundation
Fixed
```

##### `Percentage`

A share of the value.

```foundation
Percentage
```

##### `StdDev`

Standard deviations.

```foundation
StdDev
```

##### `StdErr`

The standard error.

```foundation
StdErr
```

### `Grouping`

Names how series share a category.

```foundation
enum Grouping
```

#### Variants

##### `Clustered`

Series side by side.

```foundation
Clustered
```

##### `Stacked`

Series stacked.

```foundation
Stacked
```

##### `Percent`

Series stacked to a whole.

```foundation
Percent
```

### `LegendPosition`

Names where the legend sits.

```foundation
enum LegendPosition
```

#### Variants

##### `None`

No legend.

```foundation
None
```

##### `Top`

Above the plot.

```foundation
Top
```

##### `Bottom`

Below the plot.

```foundation
Bottom
```

##### `Left`

Left of the plot.

```foundation
Left
```

##### `Right`

Right of the plot.

```foundation
Right
```

### `MarkerStyle`

Names the marker drawn at each point.

```foundation
enum MarkerStyle
```

#### Variants

##### `Auto`

The marker the chart picks.

```foundation
Auto
```

##### `None`

No marker.

```foundation
None
```

##### `Circle`

A circle.

```foundation
Circle
```

##### `Square`

A square.

```foundation
Square
```

##### `Diamond`

A diamond.

```foundation
Diamond
```

##### `Triangle`

A triangle.

```foundation
Triangle
```

### `TrendType`

Names the curve a trend line follows.

```foundation
enum TrendType
```

#### Variants

##### `None`

No trend line.

```foundation
None
```

##### `Linear`

A straight line.

```foundation
Linear
```

##### `Exponential`

An exponential curve.

```foundation
Exponential
```

##### `Logarithmic`

A logarithmic curve.

```foundation
Logarithmic
```

##### `Polynomial`

A polynomial of a chosen order.

```foundation
Polynomial
```

##### `Power`

A power curve.

```foundation
Power
```

##### `MovingAverage`

The average over a sliding window.

```foundation
MovingAverage
```

## Functions

### `BinEdges`

Returns the edges of histogram bins over the values: a number of bins,
or a width, or a width from the spread of the values when both are unset.

```foundation
fn BinEdges(values num.Numbers, bins i32, width f64) num.Numbers
```

### `ChartTypeFromId`

Reads the value back from an identifier or one of its other names.

```foundation
fn ChartTypeFromId(id String) ChartType
```

### `ChartTypeId`

Returns the identifier a document stores for the value.

```foundation
fn ChartTypeId(value ChartType) String
```

### `DataTableFromSpec`

Writes a chart into a table: labels in the first column, series names
in the first row and their values below.

```foundation
fn DataTableFromSpec(spec ChartSpec) DataTable
```

### `DrawingMlChartContentType`

The content type of a DrawingML chart part.

```foundation
fn DrawingMlChartContentType() String
```

### `DrawingMlChartExContentType`

The content type of an extended chart part.

```foundation
fn DrawingMlChartExContentType() String
```

### `DrawingMlChartExNamespace`

The namespace of extended Office charts.

```foundation
fn DrawingMlChartExNamespace() String
```

### `DrawingMlChartExRelationType`

The relationship type that points at an extended chart part.

```foundation
fn DrawingMlChartExRelationType() String
```

### `DrawingMlChartNamespace`

The namespace of DrawingML charts.

```foundation
fn DrawingMlChartNamespace() String
```

### `DrawingMlChartRelationType`

The relationship type that points at a DrawingML chart part.

```foundation
fn DrawingMlChartRelationType() String
```

### `DrawingMlMainNamespace`

The namespace of DrawingML shapes and text.

```foundation
fn DrawingMlMainNamespace() String
```

### `DrawingMlRelationshipNamespace`

The namespace of package relationships in Office documents.

```foundation
fn DrawingMlRelationshipNamespace() String
```

### `ErrorBarTypeFromId`

Reads the value back from an identifier or one of its other names.

```foundation
fn ErrorBarTypeFromId(id String) ErrorBarType
```

### `ErrorBarTypeId`

Returns the identifier a document stores for the value.

```foundation
fn ErrorBarTypeId(value ErrorBarType) String
```

### `Finite`

Keeps the values that are finite numbers.

```foundation
fn Finite(values num.Numbers) num.Numbers
```

### `Fit`

Fits a trend line of a kind through the points; polynomials take the
order, kept between 2 and 6.

```foundation
fn Fit(kind TrendType, xs num.Numbers, ys num.Numbers, order i32) TrendFit
```

### `GeneralNumber`

Writes a number the way chart labels show it when no format is set.

```foundation
fn GeneralNumber(value f64) String
```

### `GroupingFromId`

Reads the value back from an identifier or one of its other names.

```foundation
fn GroupingFromId(id String) Grouping
```

### `GroupingId`

Returns the identifier a document stores for the value.

```foundation
fn GroupingId(value Grouping) String
```

### `HasAxes`

Reports whether a chart kind is drawn against axes.

```foundation
fn HasAxes(kind ChartType) bool
```

### `HexPair`

Reads the two hexadecimal digits of a colour such as #2a78d6 that start
at a byte offset.

```foundation
fn HexPair(hex String, at u64) i32
```

### `Histogram`

Counts the finite values in each bin between consecutive edges.

```foundation
fn Histogram(values num.Numbers, edges num.Numbers) num.Numbers
```

### `IsExtended`

Reports whether a chart kind is one of the extended chart kinds.

```foundation
fn IsExtended(kind ChartType) bool
```

### `IsRadial`

Reports whether a chart kind is drawn around a centre.

```foundation
fn IsRadial(kind ChartType) bool
```

### `LeastSquares`

Solves the least squares polynomial of a degree through the points and
returns its coefficients from the constant term up, or none when the
system is singular.

```foundation
fn LeastSquares(xs num.Numbers, ys num.Numbers, degree i32) num.Numbers
```

### `LegendPositionFromId`

Reads the value back from an identifier or one of its other names.

```foundation
fn LegendPositionFromId(id String) LegendPosition
```

### `LegendPositionId`

Returns the identifier a document stores for the value.

```foundation
fn LegendPositionId(value LegendPosition) String
```

### `MarkerStyleFromId`

Reads the value back from an identifier or one of its other names.

```foundation
fn MarkerStyleFromId(id String) MarkerStyle
```

### `MarkerStyleId`

Returns the identifier a document stores for the value.

```foundation
fn MarkerStyleId(value MarkerStyle) String
```

### `Mean`

Returns the mean of the values that are numbers.

```foundation
fn Mean(values num.Numbers) f64
```

### `MovingAverage`

Averages each value with the ones before it over a period; the first
values, and windows with no numbers, are not a number.

```foundation
fn MovingAverage(ys num.Numbers, period i32) num.Numbers
```

### `NewAxis`

Returns a visible automatic axis with gridlines.

```foundation
fn NewAxis() Axis
```

### `NewChartPainter`

Returns a painter for a light surface that writes every number in the
general format.

```foundation
fn NewChartPainter() ChartPainter<GeneralNumbers>
```

### `NewChartSpec`

Returns a clustered column chart with the defaults of a new one.

```foundation
fn NewChartSpec() ChartSpec
```

### `NewDataTable`

Returns an empty table of a size.

```foundation
fn NewDataTable(rows i32, columns i32) DataTable
```

### `NewErrorBars`

Returns fixed error bars of one unit.

```foundation
fn NewErrorBars() ErrorBars
```

### `NewSeries`

Returns an empty column series.

```foundation
fn NewSeries() Series
```

### `NewTableLayout`

Returns the usual layout: series in columns, names in the first row and
labels in the first column.

```foundation
fn NewTableLayout() TableLayout
```

### `NewTrendline`

Returns a linear trend line with the defaults of a new one.

```foundation
fn NewTrendline() Trendline
```

### `OdfMediaType`

The media type of an OpenDocument chart.

```foundation
fn OdfMediaType() String
```

### `PaletteColor`

Returns the eight colours of the chart palette for a light or a dark
surface.

```foundation
fn PaletteColor(index i32, dark bool) String
```

### `ParseXmlNumber`

Reads a number from chart XML; blank or unreadable text is not a number.

```foundation
fn ParseXmlNumber(value String) f64
```

### `QuartileExc`

Returns the exclusive quartile at p of values already sorted.

```foundation
fn QuartileExc(sorted num.Numbers, p f64) f64
```

### `ReadDrawingMlChart`

Reads a DrawingML chart part, plain or extended, or nothing when it is
not well formed or holds no chart.

```foundation
fn ReadDrawingMlChart(source String) Option<ChartSpec>
```

### `ReadOdfContent`

Reads the content part of an OpenDocument chart, or nothing when it is
not well formed or holds no chart.

```foundation
fn ReadOdfContent(source String) Option<ChartSpec>
```

### `Sorted`

Returns the finite values from the smallest.

```foundation
fn Sorted(values num.Numbers) num.Numbers
```

### `Stdev`

Returns the sample standard deviation of the values that are numbers.

```foundation
fn Stdev(values num.Numbers) f64
```

### `TrendNumber`

Formats a coefficient with four significant digits and an upper case
exponent, as trend line labels show it.

```foundation
fn TrendNumber(value f64) String
```

### `TrendTypeFromId`

Reads a trend type back from its identifier or its long name.

```foundation
fn TrendTypeFromId(id String) TrendType
```

### `TrendTypeId`

Returns the identifier a document stores for a trend type.

```foundation
fn TrendTypeId(kind TrendType) String
```

### `WriteDrawingMlAny`

Writes a chart as a plain or an extended chart part, whichever its kind
needs.

```foundation
fn WriteDrawingMlAny(spec ChartSpec) DrawingMlPart
```

### `WriteDrawingMlChart`

Writes a chart as a DrawingML chart part.

```foundation
fn WriteDrawingMlChart(spec ChartSpec) String
```

### `WriteDrawingMlChartEx`

Writes a chart as an extended Office chart part, for the kinds that
plain DrawingML has no element for.

```foundation
fn WriteDrawingMlChartEx(spec ChartSpec) String
```

### `WriteOdfContent`

Writes the content part of an OpenDocument chart, with its data in a
local table and its size in centimetres.

```foundation
fn WriteOdfContent(spec ChartSpec, width f64, height f64) String
```

### `WriteOdfStyles`

Writes the styles part of an OpenDocument chart.

```foundation
fn WriteOdfStyles() String
```

### `XmlEscape`

Escapes a text for chart XML, dropping control characters other than
tab, carriage return and line feed.

```foundation
fn XmlEscape(value String) String
```

### `XmlNumber`

Writes a number for chart XML with the fewest digits that read back
exactly, or nothing when it is not a number.

```foundation
fn XmlNumber(value f64) String
```
