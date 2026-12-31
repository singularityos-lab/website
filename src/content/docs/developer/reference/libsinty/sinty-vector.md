---
title: sinty.vector
description: Public Foundation API of sinty.vector, generated from the .fn sources.
sidebar:
  order: 59
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/vector).

## Types

### `Along`

A point on a run of points and the direction of travel there.

```foundation
struct Along
```

#### Fields

##### `At`

Holds the point.

```foundation
At Point
```

##### `Angle`

Holds the direction in radians.

```foundation
Angle f64
```

### `AnchorLinks`

The segments that come into and go out of an anchor, -1 for none.

```foundation
struct AnchorLinks
```

#### Fields

##### `Incoming`

Holds the segment that ends at the anchor.

```foundation
Incoming i32
```

##### `Outgoing`

Holds the segment that leaves the anchor.

```foundation
Outgoing i32
```

### `Arrangement`

The planar arrangement of a list of paths: every edge cut where it
meets another, each piece knowing which shapes lie on its two sides.

```foundation
struct Arrangement
```

#### Fields

##### `Epsilon`

Holds the distance under which two points are the same.

```foundation
Epsilon f64
```

#### Methods

##### `Faces`

Returns every face of the arrangement that lies inside at least one
shape.

```foundation
fn Faces(self) col.Vec<ArrangementFace>
```

##### `Membership`

Returns, as zeros and ones, the shapes a point is inside.

```foundation
fn Membership(self, p Point) String
```

##### `OpenPieces`

Returns the pieces that came from one input, each as an open path.

```foundation
fn OpenPieces(self, source i32) Paths
```

##### `PieceAt`

Returns a copy of a piece.

```foundation
fn PieceAt(self, index i32) CurveEdge
```

##### `PieceCount`

Counts the pieces.

```foundation
fn PieceCount(self) i32
```

##### `Region`

Returns the outline of the region where a predicate holds; the
predicate reads the set of shapes, as zeros and ones, on each side of
every piece.

```foundation
fn Region(self, predicate fn(String) bool) Path
```

### `ArrangementFace`

One face of an arrangement: its outline, the shapes it lies inside and
a point well inside it.

```foundation
struct ArrangementFace
```

Implements: `col.Cloner<ArrangementFace>`.

#### Fields

##### `Path`

Holds the outline.

```foundation
Path Path
```

##### `Inside`

Holds a zero or one for each shape, one when the face is inside it.

```foundation
Inside String
```

##### `Sample`

Holds a point inside the face.

```foundation
Sample Point
```

#### Methods

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) ArrangementFace
```

##### `Signature`

Returns the zeros and ones of the shapes the face lies inside.

```foundation
fn Signature(self) String
```

##### `Topmost`

Returns the last shape the face lies inside, or -1.

```foundation
fn Topmost(self) i32
```

### `Bezier`

A cubic Bezier curve from P0 to P3 pulled by P1 and P2.

```foundation
struct Bezier
```

#### Fields

##### `P0`

Holds the start point.

```foundation
P0 Point
```

##### `P1`

Holds the first control point.

```foundation
P1 Point
```

##### `P2`

Holds the second control point.

```foundation
P2 Point
```

##### `P3`

Holds the end point.

```foundation
P3 Point
```

#### Methods

##### `AngleAt`

Returns the direction of travel at a parameter, in radians.

```foundation
fn AngleAt(self, t f64) f64
```

##### `At`

Returns the point at a parameter from 0 to 1.

```foundation
fn At(self, t f64) Point
```

##### `Derivative`

Returns the first derivative at a parameter.

```foundation
fn Derivative(self, t f64) Point
```

##### `Flatten`

Returns points along the curve, close enough for the tolerance.

```foundation
fn Flatten(self, tolerance f64) Points
```

##### `Left`

Returns the part before a parameter.

```foundation
fn Left(self, t f64) Bezier
```

##### `Length`

Returns the length of the curve.

```foundation
fn Length(self) f64
```

##### `LengthTo`

Returns the length of the curve up to a parameter.

```foundation
fn LengthTo(self, t f64) f64
```

##### `NearestT`

Returns the parameter of the point nearest to (px, py).

```foundation
fn NearestT(self, px f64, py f64) f64
```

##### `Reversed`

Returns the curve run backwards.

```foundation
fn Reversed(self) Bezier
```

##### `Right`

Returns the part after a parameter.

```foundation
fn Right(self, t f64) Bezier
```

##### `Sub`

Returns the part between two parameters.

```foundation
fn Sub(self, t0 f64, t1 f64) Bezier
```

##### `TAtLength`

Returns the parameter reached after a length along the curve.

```foundation
fn TAtLength(self, length f64) f64
```

### `Beziers`

A list of cubic curves.

```foundation
struct Beziers
```

#### Methods

##### `At`

Returns the curve at a position.

```foundation
fn At(self, index i32) Bezier
```

##### `IsEmpty`

Reports whether there is no curve.

```foundation
fn IsEmpty(self) bool
```

##### `Len`

Counts the curves.

```foundation
fn Len(self) i32
```

##### `Push`

Adds a curve at the end.

```foundation
fn Push(&self, curve Bezier) void
```

### `CornerOverrides`

Corner settings for single anchors, keyed by the index of the segment
that ends at the anchor.

```foundation
struct CornerOverrides
```

#### Methods

##### `KindAt`

Returns the kind set for an anchor, or a fallback.

```foundation
fn KindAt(self, anchor i32, fallback CornerKind) CornerKind
```

##### `RadiusAt`

Returns the radius set for an anchor, or a fallback.

```foundation
fn RadiusAt(self, anchor i32, fallback f64) f64
```

##### `SetKind`

Sets the kind of the corner at an anchor.

```foundation
fn SetKind(&self, anchor i32, kind CornerKind) void
```

##### `SetRadius`

Sets the radius of the corner at an anchor.

```foundation
fn SetRadius(&self, anchor i32, radius f64) void
```

### `Crossing`

Where two lines cross: the point and how far along each line it lies.

```foundation
struct Crossing
```

#### Fields

##### `Hit`

Holds the point.

```foundation
Hit Point
```

##### `T`

Holds the fraction along the first line.

```foundation
T f64
```

##### `U`

Holds the fraction along the second line.

```foundation
U f64
```

### `CurveEdge`

One segment of a path with the point it starts from, ready for cutting
at parameters and for counting how it winds around points.

```foundation
struct CurveEdge
```

Implements: `col.Cloner<CurveEdge>`.

#### Fields

##### `Start`

Holds where the segment starts.

```foundation
Start Point
```

##### `Segment`

Holds the segment.

```foundation
Segment Segment
```

##### `Source`

Holds the index of the path the edge came from, or -1.

```foundation
Source i32
```

##### `Cuts`

Holds the parameters where the edge is to be cut, 0 and 1 included.

```foundation
Cuts num.Numbers
```

##### `Used`

Tells that a walk has already used the edge.

```foundation
Used bool
```

#### Methods

##### `At`

Returns the point at a parameter from 0 to 1.

```foundation
fn At(self, t f64) Point
```

##### `Bezier`

Returns the edge as a cubic curve, a line becoming a straight one.

```foundation
fn Bezier(self) Bezier
```

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) CurveEdge
```

##### `Cut`

Marks a parameter where the edge is to be cut.

```foundation
fn Cut(&self, at f64) void
```

##### `End`

Returns where the edge ends.

```foundation
fn End(self) Point
```

##### `Hull`

Returns a box holding the edge and its control points.

```foundation
fn Hull(self) Rect
```

##### `IsCurve`

Reports whether the edge is a curve.

```foundation
fn IsCurve(self) bool
```

##### `Length`

Returns the length of the edge.

```foundation
fn Length(self) f64
```

##### `Part`

Returns the part of the edge between two parameters.

```foundation
fn Part(self, a f64, b f64) CurveEdge
```

##### `Reversed`

Returns the edge run backwards.

```foundation
fn Reversed(self) CurveEdge
```

##### `Second`

Returns the second derivative at a parameter.

```foundation
fn Second(self, t f64) Point
```

##### `Tangent`

Returns the direction of travel at a parameter.

```foundation
fn Tangent(self, t f64) Point
```

##### `Winding`

Counts how many times the edge winds around a point, crossing the
ray that leaves it toward the right.

```foundation
fn Winding(self, p Point) i32
```

### `Matrix`

An affine transform, as Cairo writes one.

A point (x, y) goes to (XX x + XY y + X0, YX x + YY y + Y0).

```foundation
struct Matrix
```

#### Fields

##### `XX`

Holds the horizontal scale.

```foundation
XX f64
```

##### `YX`

Holds the vertical shear.

```foundation
YX f64
```

##### `XY`

Holds the horizontal shear.

```foundation
XY f64
```

##### `YY`

Holds the vertical scale.

```foundation
YY f64
```

##### `X0`

Holds the horizontal offset.

```foundation
X0 f64
```

##### `Y0`

Holds the vertical offset.

```foundation
Y0 f64
```

#### Methods

##### `Apply`

Returns where the transform takes a point.

```foundation
fn Apply(self, point Point) Point
```

##### `Then`

Returns the transform that applies this one and then another.

```foundation
fn Then(self, other Matrix) Matrix
```

### `OffsetEdges`

The edges of a ring, each a run of points pushed out by its own width
and ending in its own kind of corner.

```foundation
struct OffsetEdges
```

#### Methods

##### `CornerAt`

Returns the corner that ends an edge.

```foundation
fn CornerAt(self, index i32) CornerStyle
```

##### `Len`

Counts the edges.

```foundation
fn Len(self) i32
```

##### `PointsAt`

Returns the points of an edge.

```foundation
fn PointsAt(self, index i32) Points
```

##### `Push`

Adds an edge.

```foundation
fn Push(&self, pts Points, width f64, corner CornerStyle) void
```

##### `WidthAt`

Returns the width of an edge.

```foundation
fn WidthAt(self, index i32) f64
```

### `Path`

A path of straight lines and cubic curves, in one or more subpaths.

```foundation
struct Path
```

#### Methods

##### `AddEllipse`

Adds an ellipse as a closed subpath.

```foundation
fn AddEllipse(&self, cx f64, cy f64, rx f64, ry f64) void
```

##### `AddPolygon`

Adds a run of corners as a subpath.

```foundation
fn AddPolygon(&self, pts Points, closed bool) void
```

##### `AddRoundRect`

Adds a rectangle with rounded corners as a closed subpath.

```foundation
fn AddRoundRect(&self, x f64, y f64, w f64, h f64, radius f64) void
```

##### `Append`

Adds the segments of another path.

```foundation
fn Append(&self, other Path) void
```

##### `AppendRange`

Adds the segments of another path from a position up to another
that is not included.

```foundation
fn AppendRange(&self, other Path, from i32, to i32) void
```

##### `ArcTo`

Adds an elliptic arc between two angles in radians, joined to the
path by a line when connect is set and the path is not empty.

```foundation
fn ArcTo(&self, cx f64, cy f64, rx f64, ry f64, a1 f64, a2 f64, connect bool) void
```

##### `At`

Returns the segment at a position.

```foundation
fn At(self, index i32) Segment
```

##### `Bounds`

Returns the rectangle holding the drawn outline.

```foundation
fn Bounds(self) Rect
```

##### `Clear`

Removes every segment.

```foundation
fn Clear(&self) void
```

##### `Close`

Closes the current subpath.

```foundation
fn Close(&self) void
```

##### `Contains`

Reports whether a point is inside the filled path, by the non-zero
rule or by the even-odd rule.

```foundation
fn Contains(self, px f64, py f64, evenOdd bool) bool
```

##### `ControlBounds`

Returns the rectangle holding every end and control point.

```foundation
fn ControlBounds(self) Rect
```

##### `Copy`

Returns a separate path with the same segments.

```foundation
fn Copy(self) Path
```

##### `CurveTo`

Draws a cubic Bezier curve.

```foundation
fn CurveTo(&self, x1 f64, y1 f64, x2 f64, y2 f64, x f64, y f64) void
```

##### `DistanceTo`

Returns the distance from a point to the nearest part of the
outline.

```foundation
fn DistanceTo(self, px f64, py f64) f64
```

##### `Flatten`

Turns the path into polygons, curves split finely enough that no
point strays further than the tolerance.

```foundation
fn Flatten(self, tolerance f64) Polygons
```

##### `HasClosedSubpath`

Reports whether any subpath is closed.

```foundation
fn HasClosedSubpath(self) bool
```

##### `IsEmpty`

Reports whether the path has no segment.

```foundation
fn IsEmpty(self) bool
```

##### `Last`

Returns the last segment.

```foundation
fn Last(self) Segment
```

##### `Len`

Counts the segments.

```foundation
fn Len(self) i32
```

##### `LineTo`

Draws a straight line.

```foundation
fn LineTo(&self, x f64, y f64) void
```

##### `MoveTo`

Starts a new subpath.

```foundation
fn MoveTo(&self, x f64, y f64) void
```

##### `NodeCount`

Counts the segments that have an end point.

```foundation
fn NodeCount(self) i32
```

##### `Push`

Adds a segment at the end.

```foundation
fn Push(&self, segment Segment) void
```

##### `RemoveAt`

Takes out the segment at a position.

```foundation
fn RemoveAt(&self, index i32) void
```

##### `Reverse`

Reverses the direction of every subpath.

```foundation
fn Reverse(&self) void
```

##### `Scale`

Scales every point around the origin.

```foundation
fn Scale(&self, sx f64, sy f64) void
```

##### `Set`

Replaces the segment at a position.

```foundation
fn Set(&self, index i32, segment Segment) void
```

##### `SetEnd`

Moves the end point of the segment at a position.

```foundation
fn SetEnd(&self, index i32, x f64, y f64) void
```

##### `SplitSubpaths`

Splits the path into its subpaths.

```foundation
fn SplitSubpaths(self) Paths
```

##### `SvgArc`

Adds an SVG elliptic arc from (x1, y1) to (x2, y2), the angle of the
ellipse in degrees.

```foundation
fn SvgArc(&self, x1 f64, y1 f64, radiusX f64, radiusY f64, angle f64, large bool, sweep bool, x2 f64, y2 f64) void
```

##### `ToSvg`

Writes the path as SVG path data with a number of decimals.

```foundation
fn ToSvg(self, decimals u32) String
```

##### `Transform`

Moves every point through a transform.

```foundation
fn Transform(&self, matrix Matrix) void
```

##### `Transformed`

Returns a transformed copy.

```foundation
fn Transformed(self, matrix Matrix) Path
```

##### `Translate`

Moves every point.

```foundation
fn Translate(&self, dx f64, dy f64) void
```

##### `Truncate`

Keeps only the first segments.

```foundation
fn Truncate(&self, length i32) void
```

### `PathHit`

A place on a path: the segment, the parameter on it, the point and its
distance from what was looked for.

```foundation
struct PathHit
```

#### Fields

##### `Segment`

Holds the index of the segment.

```foundation
Segment i32
```

##### `T`

Holds the parameter on the segment.

```foundation
T f64
```

##### `Point`

Holds the point.

```foundation
Point Point
```

##### `Distance`

Holds the distance, or for a line hit the fraction along the line.

```foundation
Distance f64
```

### `PathHits`

A list of places on a path, stored flat.

```foundation
struct PathHits
```

#### Methods

##### `At`

Returns the place at a position.

```foundation
fn At(self, index i32) PathHit
```

##### `IsEmpty`

Reports whether there are no places.

```foundation
fn IsEmpty(self) bool
```

##### `Len`

Counts the places.

```foundation
fn Len(self) i32
```

##### `Push`

Adds a place.

```foundation
fn Push(&self, hit PathHit) void
```

### `PathPoint`

A point a distance along a path, its direction, and whether the path
was long enough to reach it.

```foundation
struct PathPoint
```

#### Fields

##### `Point`

Holds the point.

```foundation
Point Point
```

##### `Angle`

Holds the direction in radians.

```foundation
Angle f64
```

##### `Found`

Tells that the distance fell on the path; otherwise the point is
its end.

```foundation
Found bool
```

### `PathSample`

A point sampled along a path with its direction and the distance
travelled to reach it.

```foundation
struct PathSample
```

#### Fields

##### `Point`

Holds the point.

```foundation
Point Point
```

##### `Angle`

Holds the direction in radians.

```foundation
Angle f64
```

##### `Distance`

Holds the distance from the start of the path.

```foundation
Distance f64
```

### `PathSamples`

A list of samples along a path, stored flat.

```foundation
struct PathSamples
```

#### Methods

##### `At`

Returns the sample at a position.

```foundation
fn At(self, index i32) PathSample
```

##### `IsEmpty`

Reports whether there are no samples.

```foundation
fn IsEmpty(self) bool
```

##### `Len`

Counts the samples.

```foundation
fn Len(self) i32
```

##### `Push`

Adds a sample.

```foundation
fn Push(&self, sample PathSample) void
```

### `Paths`

A list of paths kept in one run of segments.

```foundation
struct Paths
```

#### Methods

##### `Append`

Adds every path of another list.

```foundation
fn Append(&self, other Paths) void
```

##### `At`

Returns a separate copy of a path.

```foundation
fn At(self, index i32) Path
```

##### `Copy`

Returns a separate list with the same paths.

```foundation
fn Copy(self) Paths
```

##### `CountOf`

Counts the segments of a path.

```foundation
fn CountOf(self, index i32) i32
```

##### `IsEmpty`

Reports whether there is no path.

```foundation
fn IsEmpty(self) bool
```

##### `Joined`

Returns every path joined into one.

```foundation
fn Joined(self) Path
```

##### `Len`

Counts the paths.

```foundation
fn Len(self) i32
```

##### `Push`

Adds a copy of a path at the end.

```foundation
fn Push(&self, path Path) void
```

##### `PushRange`

Adds part of a path, from a segment up to another not included.

```foundation
fn PushRange(&self, path Path, from i32, to i32) void
```

##### `SegmentOf`

Returns a segment of a path.

```foundation
fn SegmentOf(self, index i32, segment i32) Segment
```

### `PlanarFace`

One bounded region of a set of paths laid flat, holes included.

```foundation
struct PlanarFace
```

Implements: `col.Cloner<PlanarFace>`.

#### Fields

##### `Path`

Holds the outline and the outlines of its holes.

```foundation
Path Path
```

##### `Sample`

Holds a point inside the region.

```foundation
Sample Point
```

##### `Area`

Holds the area of the outer outline.

```foundation
Area f64
```

#### Methods

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) PlanarFace
```

### `Point`

A point on the plane.

```foundation
struct Point
```

#### Fields

##### `X`

Holds the horizontal coordinate.

```foundation
X f64
```

##### `Y`

Holds the vertical coordinate.

```foundation
Y f64
```

#### Methods

##### `Distance`

Returns the distance to another point.

```foundation
fn Distance(self, other Point) f64
```

### `Points`

A run of points kept one after the other.

```foundation
struct Points
```

#### Methods

##### `Add`

Adds a point given by its coordinates at the end.

```foundation
fn Add(&self, x f64, y f64) void
```

##### `Append`

Adds all the points of another run.

```foundation
fn Append(&self, other Points) void
```

##### `AppendRange`

Adds the points of another run, from a position up to another that
is not included.

```foundation
fn AppendRange(&self, other Points, from i32, to i32) void
```

##### `At`

Returns the point at a position.

```foundation
fn At(self, index i32) Point
```

##### `Clear`

Empties the run.

```foundation
fn Clear(&self) void
```

##### `Copy`

Returns a separate run with the same points.

```foundation
fn Copy(self) Points
```

##### `Insert`

Puts a point before a position.

```foundation
fn Insert(&self, index i32, point Point) void
```

##### `IsEmpty`

Reports whether there is no point.

```foundation
fn IsEmpty(self) bool
```

##### `Last`

Returns the last point.

```foundation
fn Last(self) Point
```

##### `Len`

Counts the points.

```foundation
fn Len(self) i32
```

##### `Push`

Adds a point at the end.

```foundation
fn Push(&self, point Point) void
```

##### `RemoveAt`

Takes out the point at a position.

```foundation
fn RemoveAt(&self, index i32) void
```

##### `Reverse`

Reverses the order of the points.

```foundation
fn Reverse(&self) void
```

##### `Reversed`

Returns the points in reverse order.

```foundation
fn Reversed(self) Points
```

##### `Set`

Replaces the point at a position.

```foundation
fn Set(&self, index i32, point Point) void
```

##### `Truncate`

Keeps only the first points.

```foundation
fn Truncate(&self, length i32) void
```

##### `Wrap`

Returns the point at a position counted round the run, so that the
length is the first point again.

```foundation
fn Wrap(self, index i32) Point
```

### `Polygon`

A run of points that is open or closed into a ring.

```foundation
struct Polygon
```

#### Fields

##### `Pts`

Holds the corners in order.

```foundation
Pts Points
```

##### `Closed`

Tells that the last corner joins the first.

```foundation
Closed bool
```

#### Methods

##### `Add`

Adds a corner unless it repeats the last one.

```foundation
fn Add(&self, x f64, y f64) void
```

##### `Area`

Returns the signed area, positive when the corners turn clockwise on
a screen.

```foundation
fn Area(self) f64
```

##### `Copy`

Returns a separate polygon with the same corners.

```foundation
fn Copy(self) Polygon
```

##### `DropLast`

Takes out the last corner.

```foundation
fn DropLast(&self) void
```

##### `Length`

Returns the length of the outline.

```foundation
fn Length(self) f64
```

### `Polygons`

A list of polygons kept in one run of points.

```foundation
struct Polygons
```

#### Methods

##### `Append`

Adds every polygon of another list.

```foundation
fn Append(&self, other Polygons) void
```

##### `At`

Returns a separate copy of a polygon.

```foundation
fn At(self, index i32) Polygon
```

##### `ClosedAt`

Reports whether a polygon is closed.

```foundation
fn ClosedAt(self, index i32) bool
```

##### `CountOf`

Counts the corners of a polygon.

```foundation
fn CountOf(self, index i32) i32
```

##### `IsEmpty`

Reports whether there is no polygon.

```foundation
fn IsEmpty(self) bool
```

##### `Len`

Counts the polygons.

```foundation
fn Len(self) i32
```

##### `PointOf`

Returns a corner of a polygon.

```foundation
fn PointOf(self, index i32, corner i32) Point
```

##### `PointsAt`

Returns the corners of a polygon as a separate run.

```foundation
fn PointsAt(self, index i32) Points
```

##### `Push`

Adds a copy of a polygon at the end.

```foundation
fn Push(&self, polygon Polygon) void
```

##### `PushPoints`

Adds a polygon from a run of corners.

```foundation
fn PushPoints(&self, pts Points, closed bool) void
```

### `Rect`

An upright rectangle.

An empty rectangle has a negative size and grows to the first point it
includes.

```foundation
struct Rect
```

#### Fields

##### `X`

Holds the left edge.

```foundation
X f64
```

##### `Y`

Holds the top edge.

```foundation
Y f64
```

##### `W`

Holds the width.

```foundation
W f64
```

##### `H`

Holds the height.

```foundation
H f64
```

#### Methods

##### `Contains`

Reports whether a point lies inside or on the edge.

```foundation
fn Contains(self, px f64, py f64) bool
```

##### `ContainsRect`

Reports whether another rectangle lies wholly inside.

```foundation
fn ContainsRect(self, other Rect) bool
```

##### `Cx`

Returns the horizontal centre.

```foundation
fn Cx(self) f64
```

##### `Cy`

Returns the vertical centre.

```foundation
fn Cy(self) f64
```

##### `Include`

Returns the smallest rectangle holding this one and a point.

```foundation
fn Include(self, px f64, py f64) Rect
```

##### `Inflate`

Returns the rectangle grown by a distance on every side.

```foundation
fn Inflate(self, distance f64) Rect
```

##### `Intersects`

Reports whether the two rectangles touch or overlap.

```foundation
fn Intersects(self, other Rect) bool
```

##### `IsEmpty`

Reports whether the rectangle holds no point.

```foundation
fn IsEmpty(self) bool
```

##### `Union`

Returns the smallest rectangle holding both.

```foundation
fn Union(self, other Rect) Rect
```

##### `X2`

Returns the right edge.

```foundation
fn X2(self) f64
```

##### `Y2`

Returns the bottom edge.

```foundation
fn Y2(self) f64
```

### `ResponseCurve`

Maps pen pressure through a cubic curve from (0, 0) to (1, 1) pulled by
two points.

```foundation
struct ResponseCurve
```

#### Fields

##### `X1`

Holds the first pull point, horizontal.

```foundation
X1 f64
```

##### `Y1`

Holds the first pull point, vertical.

```foundation
Y1 f64
```

##### `X2`

Holds the second pull point, horizontal.

```foundation
X2 f64
```

##### `Y2`

Holds the second pull point, vertical.

```foundation
Y2 f64
```

#### Methods

##### `Map`

Returns the mapped value of an input from 0 to 1.

```foundation
fn Map(self, value f64) f64
```

##### `Text`

Writes the curve as four numbers.

```foundation
fn Text(self) String
```

### `Segment`

One segment of a path.

A curve uses both control points; other kinds leave them at zero.

```foundation
struct Segment
```

#### Fields

##### `Kind`

Tells what the segment draws.

```foundation
Kind SegKind
```

##### `X1`

Holds the first control point, horizontal.

```foundation
X1 f64
```

##### `Y1`

Holds the first control point, vertical.

```foundation
Y1 f64
```

##### `X2`

Holds the second control point, horizontal.

```foundation
X2 f64
```

##### `Y2`

Holds the second control point, vertical.

```foundation
Y2 f64
```

##### `X`

Holds the end point, horizontal.

```foundation
X f64
```

##### `Y`

Holds the end point, vertical.

```foundation
Y f64
```

#### Methods

##### `End`

Returns the end point.

```foundation
fn End(self) Point
```

##### `Is`

Reports whether the segment is of a kind.

```foundation
fn Is(self, kind SegKind) bool
```

### `Smoother`

Smooths pen samples by easing each toward the last, more strongly as
the strength nears 1.

```foundation
struct Smoother
```

#### Methods

##### `Push`

Returns the smoothed form of the next sample.

```foundation
fn Push(&self, sample StrokeSample) StrokeSample
```

### `StrokeSample`

One sample of a pen: where it was, how hard it pressed, how it leant
and when.

```foundation
struct StrokeSample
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

##### `Pressure`

Holds the pressure from 0 to 1.

```foundation
Pressure f64
```

##### `TiltX`

Holds the horizontal lean from -1 to 1.

```foundation
TiltX f64
```

##### `TiltY`

Holds the vertical lean from -1 to 1.

```foundation
TiltY f64
```

##### `Time`

Holds the time of the sample.

```foundation
Time f64
```

#### Methods

##### `Tilt`

Returns how far the pen leans, from 0 to 1.

```foundation
fn Tilt(self) f64
```

### `TraceLayer`

One colour of a traced bitmap and the shapes that carry it.

```foundation
struct TraceLayer
```

Implements: `col.Cloner<TraceLayer>`.

#### Fields

##### `R`

Holds the red component, 0 to 1.

```foundation
R f64
```

##### `G`

Holds the green component, 0 to 1.

```foundation
G f64
```

##### `B`

Holds the blue component, 0 to 1.

```foundation
B f64
```

##### `Path`

Holds the shapes.

```foundation
Path Path
```

##### `Pixels`

Holds the number of pixels of this colour.

```foundation
Pixels i32
```

#### Methods

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) TraceLayer
```

### `TraceOptions`

Settings for tracing a bitmap.

```foundation
struct TraceOptions
```

#### Fields

##### `Mode`

Holds how the image is split into layers.

```foundation
Mode TraceMode
```

##### `Colors`

Holds the number of grey levels or colours.

```foundation
Colors i32
```

##### `Threshold`

Holds the darkness threshold for black and white, 0 to 255.

```foundation
Threshold i32
```

##### `Noise`

Holds the smallest area in pixels a shape keeps.

```foundation
Noise f64
```

##### `Accuracy`

Holds how closely curves follow the pixels; higher is tighter.

```foundation
Accuracy f64
```

##### `Corner`

Holds the turn in degrees from which a corner stays sharp.

```foundation
Corner f64
```

##### `IgnoreWhite`

Tells whether near-white areas are left out.

```foundation
IgnoreWhite bool
```

##### `Straight`

Tells whether shapes use straight lines only.

```foundation
Straight bool
```

### `WarpAmount`

How strongly a preset bends and skews.

```foundation
struct WarpAmount
```

#### Fields

##### `Bend`

Holds the bend, from -1 to 1.

```foundation
Bend f64
```

##### `Horizontal`

Holds the horizontal perspective skew.

```foundation
Horizontal f64
```

##### `Vertical`

Holds the vertical perspective skew.

```foundation
Vertical f64
```

##### `Upright`

Tells whether the preset runs top to bottom instead.

```foundation
Upright bool
```

### `WidthPoint`

How wide a variable stroke is at a fraction of its length, on each
side.

```foundation
struct WidthPoint
```

Implements: `col.Cloner<WidthPoint>`.

#### Fields

##### `T`

Holds the fraction of the length, from 0 to 1.

```foundation
T f64
```

##### `Left`

Holds the scale of the left half width.

```foundation
Left f64
```

##### `Right`

Holds the scale of the right half width.

```foundation
Right f64
```

#### Methods

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) WidthPoint
```

## Enums

### `BoolOp`

How two filled shapes are combined.

```foundation
enum BoolOp
```

#### Variants

##### `Union`

Keeps what is inside either.

```foundation
Union
```

##### `Subtract`

Keeps what is inside the first and not the second.

```foundation
Subtract
```

##### `Intersect`

Keeps what is inside both.

```foundation
Intersect
```

##### `Exclude`

Keeps what is inside exactly one.

```foundation
Exclude
```

### `CapKind`

How the ends of an open stroke are drawn.

```foundation
enum CapKind
```

#### Variants

##### `Butt`

Stops flat at the end point.

```foundation
Butt
```

##### `Round`

Ends in a half circle.

```foundation
Round
```

##### `Square`

Ends in a square half a width past the end point.

```foundation
Square
```

### `CornerKind`

How a live corner is cut.

```foundation
enum CornerKind
```

#### Variants

##### `Round`

Rounds the corner with an arc.

```foundation
Round
```

##### `Inverted`

Scoops the corner inwards.

```foundation
Inverted
```

##### `Chamfer`

Cuts the corner with a straight line.

```foundation
Chamfer
```

### `CornerStyle`

How an offset outline turns a corner.

```foundation
enum CornerStyle
```

#### Variants

##### `Intersect`

Meets where the offset edges cross.

```foundation
Intersect
```

##### `Square`

Squares the corner off past the edge.

```foundation
Square
```

##### `Bevel`

Cuts the corner straight.

```foundation
Bevel
```

##### `Round`

Rounds the corner.

```foundation
Round
```

### `JoinKind`

How the outline of a stroke turns a corner.

```foundation
enum JoinKind
```

#### Variants

##### `Miter`

Meets in a sharp point up to the miter limit.

```foundation
Miter
```

##### `Round`

Rounds the corner.

```foundation
Round
```

##### `Bevel`

Cuts the corner straight.

```foundation
Bevel
```

### `PathfinderOp`

What a pathfinder does with overlapping shapes.

```foundation
enum PathfinderOp
```

#### Variants

##### `Union`

Joins the shapes.

```foundation
Union
```

##### `Subtract`

Takes the front shapes out of the back one.

```foundation
Subtract
```

##### `Intersect`

Keeps where every shape overlaps.

```foundation
Intersect
```

##### `Exclude`

Keeps where an odd number of shapes overlap.

```foundation
Exclude
```

##### `Divide`

Splits the shapes into every face they make.

```foundation
Divide
```

##### `Trim`

Takes hidden parts out of every shape.

```foundation
Trim
```

##### `Merge`

Trims and joins touching shapes of the same fill.

```foundation
Merge
```

##### `Crop`

Keeps the parts of the shapes inside the front one.

```foundation
Crop
```

##### `Outline`

Splits the shapes into their outline pieces.

```foundation
Outline
```

##### `MinusBack`

Takes the back shapes out of the front one.

```foundation
MinusBack
```

### `SegKind`

The kind of a path segment.

```foundation
enum SegKind
```

#### Variants

##### `Move`

Starts a new subpath at a point.

```foundation
Move
```

##### `Line`

Draws a straight line to a point.

```foundation
Line
```

##### `Curve`

Draws a cubic Bezier curve to a point.

```foundation
Curve
```

##### `Close`

Closes the subpath back to its start.

```foundation
Close
```

### `StrokeAlign`

Where a stroke lies on its path.

```foundation
enum StrokeAlign
```

#### Variants

##### `Center`

Straddles the path.

```foundation
Center
```

##### `Inside`

Lies inside a closed path.

```foundation
Inside
```

##### `Outside`

Lies outside a closed path.

```foundation
Outside
```

### `TraceMode`

How a bitmap is split into colour layers before tracing.

```foundation
enum TraceMode
```

#### Variants

##### `Bw`

Splits dark from light at a threshold.

```foundation
Bw
```

##### `Gray`

Splits into even grey levels.

```foundation
Gray
```

##### `Color`

Splits into the main colours of the image.

```foundation
Color
```

### `WarpStyle`

A preset envelope that bends shapes inside their box.

```foundation
enum WarpStyle
```

#### Variants

##### `Arc`

Bends the whole box into an arc.

```foundation
Arc
```

##### `ArcLower`

Bends only the bottom edge.

```foundation
ArcLower
```

##### `ArcUpper`

Bends only the top edge.

```foundation
ArcUpper
```

##### `Arch`

Lifts the middle like an arch.

```foundation
Arch
```

##### `Bulge`

Swells the middle outwards.

```foundation
Bulge
```

##### `ShellLower`

Curves the bottom like a shell.

```foundation
ShellLower
```

##### `ShellUpper`

Curves the top like a shell.

```foundation
ShellUpper
```

##### `Flag`

Waves like a flag.

```foundation
Flag
```

##### `Wave`

Waves and narrows towards the edges.

```foundation
Wave
```

##### `Fish`

Swells into a fish shape.

```foundation
Fish
```

##### `Rise`

Rises towards the right.

```foundation
Rise
```

##### `Fisheye`

Magnifies the middle.

```foundation
Fisheye
```

##### `Inflate`

Inflates every side.

```foundation
Inflate
```

##### `Squeeze`

Pinches the sides in.

```foundation
Squeeze
```

##### `Twist`

Spins the middle more than the edges.

```foundation
Twist
```

## Functions

### `AllClosed`

Reports whether a path has contours and every one is closed.

```foundation
fn AllClosed(path Path) bool
```

### `AnchorCount`

Counts the anchors of a path.

```foundation
fn AnchorCount(path Path) i32
```

### `Anchors`

Returns the segments of a path that carry an anchor a person can
move; the closing point of a contour that comes back to its start is
left out.

```foundation
fn Anchors(path Path) col.Vec<i32>
```

### `Arc`

Draws a circular arc around a centre from a point through an angle,
ending exactly at a point.

```foundation
fn Arc(&path Path, center Point, from Point, to Point, angle f64) void
```

### `BezierPoint`

Returns the point of a cubic Bezier curve at a parameter from 0 to 1.

```foundation
fn BezierPoint(x0 f64, y0 f64, x1 f64, y1 f64, x2 f64, y2 f64, x3 f64, y3 f64, t f64) Point
```

### `BitmapTrace`

Traces an RGBA bitmap into filled shapes, one layer per colour, the
largest colour first.

```foundation
fn BitmapTrace(rgba bytes.Bytes, width i32, height i32, stride i32, options TraceOptions) col.Vec<TraceLayer>
```

### `CatmullPath`

Draws a Catmull-Rom spline through points as Bezier curves; tension 1
is the classic curve.

```foundation
fn CatmullPath(pts Points, closed bool, tension f64) Path
```

### `Clean`

Rebuilds a path as the outline of the area it fills, removing overlaps.

```foundation
fn Clean(path Path) Path
```

### `Cleanup`

Drops the contours of a path that draw nothing.

```foundation
fn Cleanup(path Path) Path
```

### `Cm`

Writes a pixel length as centimetres, such as 2.54cm.

```foundation
fn Cm(px f64) String
```

### `Combine`

Combines a list of paths: union, intersection of all, the first minus
the rest, or where an odd number overlap.

```foundation
fn Combine(paths Paths, op BoolOp) Path
```

### `Components`

Splits a filled path into its separate pieces, each outer contour with
the holes that fall inside it.

```foundation
fn Components(path Path) Paths
```

### `ContourClosed`

Reports whether a contour ends closed.

```foundation
fn ContourClosed(contour Path) bool
```

### `Contours`

Splits a path into contours, each starting with a move and ending at a
close or before the next move; points that are not finite are dropped.

```foundation
fn Contours(path Path) Paths
```

### `CornerKindCode`

Returns the number a corner kind is stored under.

```foundation
fn CornerKindCode(kind CornerKind) i32
```

### `CornerKindOf`

Reads a corner kind from its stored number; anything else rounds.

```foundation
fn CornerKindOf(code i32) CornerKind
```

### `CornerStyleFromId`

Reads a corner style from its stored name; anything else meets at the
crossing.

```foundation
fn CornerStyleFromId(id String) CornerStyle
```

### `CornerStyleId`

Returns the name a corner style is stored under.

```foundation
fn CornerStyleId(style CornerStyle) String
```

### `CurveBoolean`

Combines two filled paths along their exact curves.

```foundation
fn CurveBoolean(first Path, second Path, op BoolOp, firstEvenOdd bool, secondEvenOdd bool) Path
```

### `CurveOffset`

Pushes the outline of a path out by a distance, or in when it is
negative; a closed path grows or shrinks as a filled shape.

```foundation
fn CurveOffset(source Path, amount f64, kind JoinKind, limit f64) Path
```

### `CurveSeg`

Makes a curve segment.

```foundation
fn CurveSeg(x1 f64, y1 f64, x2 f64, y2 f64, x f64, y f64) Segment
```

### `Dash`

Cuts a path into dashes from a pattern of on and off lengths, starting
a phase into the pattern.

```foundation
fn Dash(source Path, pattern num.Numbers, phase f64) Path
```

### `DefaultTraceOptions`

Returns the default trace settings: black and white at the middle
threshold.

```foundation
fn DefaultTraceOptions() TraceOptions
```

### `Edges`

Returns the drawn edges of a path; a closing line is added to open
contours when asked.

```foundation
fn Edges(path Path, includeOpenClosing bool) col.Vec<CurveEdge>
```

### `EllipsePath`

Makes a closed ellipse.

```foundation
fn EllipsePath(cx f64, cy f64, rx f64, ry f64) Path
```

### `EmptyRect`

Makes the empty rectangle.

```foundation
fn EmptyRect() Rect
```

### `FaceAt`

Returns the smallest face that holds a point, if any does.

```foundation
fn FaceAt(faces col.Vec<PlanarFace>, p Point) Option<PlanarFace>
```

### `FitCurves`

Fits cubic curves through a run of points, no point further than an
error from them (Schneider).

```foundation
fn FitCurves(pts Points, error f64) Beziers
```

### `Fmt`

Writes a number rounded to a number of decimals, without trailing
zeros and never as minus zero.

```foundation
fn Fmt(value f64, decimals u32) String
```

### `FromBeziers`

Makes a path from a run of joined curves.

```foundation
fn FromBeziers(curves Beziers, closed bool) Path
```

### `Homography`

Solves the perspective map that takes four points onto four others and
returns its nine coefficients row by row.

```foundation
fn Homography(src Points, dst Points) num.Numbers
```

### `Identity`

Makes the transform that changes nothing.

```foundation
fn Identity() Matrix
```

### `InSet`

Reports whether a set written as zeros and ones marks a shape as
inside.

```foundation
fn InSet(set String, index i32) bool
```

### `Inches`

Writes a pixel length as inches without a unit.

```foundation
fn Inches(px f64) String
```

### `InsertPoint`

Splits a segment of a path at a parameter, adding an anchor there.

```foundation
fn InsertPoint(path Path, segment i32, t f64) Path
```

### `InteriorPoint`

Returns a point well inside a filled path: the middle of the widest
filled run on one of a few rows across it, or the centre of its box.

```foundation
fn InteriorPoint(path Path) Point
```

### `Join`

Joins two open single-contour paths at their nearest ends, with a line
when the ends are further apart than snap; other paths are only put
side by side.

```foundation
fn Join(a Path, b Path, snap f64) Path
```

### `Kappa`

Returns the control distance, as a share of the radius, that makes a
cubic curve follow a quarter circle.

```foundation
fn Kappa() f64
```

### `Lerp`

Returns the point a fraction of the way from a to b.

```foundation
fn Lerp(a Point, b Point, t f64) Point
```

### `LineBezier`

Makes a curve that is a straight line.

```foundation
fn LineBezier(a Point, b Point) Bezier
```

### `LineHits`

Returns where a straight line from a to b crosses a path, in order
along the path; the distance of each hit is its fraction along the
line.

```foundation
fn LineHits(path Path, a Point, b Point) PathHits
```

### `LinearResponse`

Makes the straight response.

```foundation
fn LinearResponse() ResponseCurve
```

### `LiveCorners`

Rounds, scoops or cuts the corners of a path.

Each anchor takes its radius and kind from the overrides, keyed by the
index of the segment ending there, or else the uniform ones; anchors on
a straight run stay sharp.

```foundation
fn LiveCorners(source Path, overrides CornerOverrides, uniform f64, uniformKind CornerKind) Path
```

### `MapPoints`

Sends every point of a path through a mapping, refitting curves so no
point strays further than the tolerance.

```foundation
fn MapPoints(source Path, mapping fn(Point) Point, tolerance f64) Path
```

### `Mix`

Returns the point a fraction of the way from a to b.

```foundation
fn Mix(a Point, b Point, t f64) Point
```

### `MmPer`

Returns how many millimetres a unit is; unknown units count as one.

```foundation
fn MmPer(unit String) f64
```

### `Nearest`

Returns the place on a path nearest a point, if one is within a radius.

```foundation
fn Nearest(path Path, p Point, radius f64) Option<PathHit>
```

### `NewArrangement`

Builds the arrangement of a list of paths. A path whose rule is not
zero fills by the even-odd rule; open contours are closed when asked.

```foundation
fn NewArrangement(paths Paths, rules num.Numbers, closeOpen bool) Arrangement
```

### `NewBezier`

Makes a curve.

```foundation
fn NewBezier(p0 Point, p1 Point, p2 Point, p3 Point) Bezier
```

### `NewBeziers`

Makes an empty list of curves.

```foundation
fn NewBeziers() Beziers
```

### `NewCornerOverrides`

Makes an empty set of corner settings.

```foundation
fn NewCornerOverrides() CornerOverrides
```

### `NewCurveEdge`

Makes an edge from a start point and a segment, finding where a curve
turns up or down.

```foundation
fn NewCurveEdge(start Point, segment Segment) CurveEdge
```

### `NewOffsetEdges`

Makes an empty list of edges.

```foundation
fn NewOffsetEdges() OffsetEdges
```

### `NewPath`

Makes an empty path.

```foundation
fn NewPath() Path
```

### `NewPathHits`

Makes an empty list of places.

```foundation
fn NewPathHits() PathHits
```

### `NewPathSamples`

Makes an empty list of samples.

```foundation
fn NewPathSamples() PathSamples
```

### `NewPaths`

Makes an empty list of paths.

```foundation
fn NewPaths() Paths
```

### `NewPoints`

Makes an empty run of points.

```foundation
fn NewPoints() Points
```

### `NewPolygon`

Makes an empty polygon.

```foundation
fn NewPolygon(closed bool) Polygon
```

### `NewPolygons`

Makes an empty list of polygons.

```foundation
fn NewPolygons() Polygons
```

### `NewRect`

Makes a rectangle.

```foundation
fn NewRect(x f64, y f64, w f64, h f64) Rect
```

### `NewSmoother`

Makes a smoother of a strength from 0 to 0.98.

```foundation
fn NewSmoother(strength f64) Smoother
```

### `OffsetClosed`

Returns the outline of a ring of edges, each pushed outward by its own
width and joined by its own corner.

```foundation
fn OffsetClosed(edges OffsetEdges) Points
```

### `OffsetPolyline`

Returns a run of points pushed sideways by a distance, corners mitred.

```foundation
fn OffsetPolyline(pts Points, distance f64) Points
```

### `OutlinePath`

Returns a closed path around an outline.

```foundation
fn OutlinePath(outline Points) Path
```

### `ParseLength`

Reads a CSS length such as 12mm or 3in into pixels; text without a
length gives the fallback.

```foundation
fn ParseLength(value String, fallback f64) f64
```

### `ParseResponse`

Reads a response written by Text; anything else gives the straight one.

```foundation
fn ParseResponse(value String) ResponseCurve
```

### `ParseSvg`

Reads SVG path data, the d attribute, into a path; reading stops at the
first command it cannot follow.

```foundation
fn ParseSvg(d String) Path
```

### `PathArea`

Returns the filled area of a path, from a flattening.

```foundation
fn PathArea(p Path) f64
```

### `PathContains`

Reports whether a point is inside a filled path, by the non-zero rule
or by the even-odd rule.

```foundation
fn PathContains(path Path, p Point, evenOdd bool) bool
```

### `PathFromPolygons`

Makes a path with one subpath for each polygon.

```foundation
fn PathFromPolygons(polys Polygons) Path
```

### `PathLength`

Returns the length of every drawn edge of a path.

```foundation
fn PathLength(path Path) f64
```

### `PathSignedArea`

Returns the signed area of a path from a fine flattening.

```foundation
fn PathSignedArea(path Path) f64
```

### `PlanarFaces`

Splits a set of paths at every crossing and returns each bounded region
they enclose, the way a paint bucket sees them.

```foundation
fn PlanarFaces(paths Paths) col.Vec<PlanarFace>
```

### `PointAt`

Returns the point a distance along a path.

```foundation
fn PointAt(path Path, distance f64) PathPoint
```

### `PointsOf`

Makes a run of points from coordinates given in pairs.

```foundation
fn PointsOf(coordinates [f64]) Points
```

### `PolygonBoolean`

Combines two filled paths after flattening them into polygons; the
result is made of straight lines.

```foundation
fn PolygonBoolean(pa Path, pb Path, op BoolOp) Path
```

### `PolygonPath`

Makes a path from a run of corners.

```foundation
fn PolygonPath(pts Points, closed bool) Path
```

### `PolylineAt`

Returns the point a length along a run of points.

```foundation
fn PolylineAt(pts Points, length f64) Along
```

### `PolylineLength`

Returns the length of a run of points, joined back to the start when
closed.

```foundation
fn PolylineLength(pts Points, closed bool) f64
```

### `Portion`

Returns the part of a segment between two parameters as a segment.

```foundation
fn Portion(start Point, edge Segment, a f64, b f64) Segment
```

### `PrevNext`

Returns the segments on either side of an anchor, going round the
start of a closed contour.

```foundation
fn PrevNext(path Path, anchor i32) AnchorLinks
```

### `ProfileAt`

Returns the width scale of a profile at a fraction of the length,
easing smoothly between its points.

```foundation
fn ProfileAt(profile col.Vec<WidthPoint>, t f64, left bool) f64
```

### `Project`

Maps a point through a perspective map from Homography.

```foundation
fn Project(h num.Numbers, p Point) Point
```

### `Pt`

Makes a point.

```foundation
fn Pt(x f64, y f64) Point
```

### `PuckerBloat`

Pulls the middle of every edge towards the centre of the shape for a
positive amount, or pushes it out for a negative one.

```foundation
fn PuckerBloat(source Path, amount f64) Path
```

### `PxPerCm`

Returns the pixels in a centimetre.

```foundation
fn PxPerCm() f64
```

### `PxPerIn`

Returns the pixels in an inch at 96 dots per inch.

```foundation
fn PxPerIn() f64
```

### `PxPerMm`

Returns the pixels in a millimetre.

```foundation
fn PxPerMm() f64
```

### `PxPerPt`

Returns the pixels in a point.

```foundation
fn PxPerPt() f64
```

### `Quantize`

Picks up to k main colours of unpacked RGBA pixels with seeded k-means,
writes each pixel's colour number into labels and returns the colours as
red, green and blue triples from 0 to 1.

```foundation
fn Quantize(px num.Numbers, width i32, height i32, k i32, &labels num.Numbers) num.Numbers
```

### `RectFromPoints`

Makes the rectangle with two opposite corners.

```foundation
fn RectFromPoints(x1 f64, y1 f64, x2 f64, y2 f64) Rect
```

### `RectPath`

Makes a closed rectangle.

```foundation
fn RectPath(x f64, y f64, w f64, h f64) Path
```

### `RemoveAnchor`

Takes an anchor out of a path, keeping the shape of the curve around
it as far as it can.

```foundation
fn RemoveAnchor(path Path, index i32) Path
```

### `Resample`

Returns points spread evenly along a run, about a spacing apart.

```foundation
fn Resample(pts Points, spacing f64) Points
```

### `ReversedPath`

Returns the path with every contour run backwards.

```foundation
fn ReversedPath(path Path) Path
```

### `Rotation`

Makes a transform that turns around the origin, in radians.

```foundation
fn Rotation(angle f64) Matrix
```

### `Roughen`

Redraws a path through jittered points spaced by detail per hundred
units, moving each up to size; the seed makes it repeatable.

```foundation
fn Roughen(source Path, size f64, detail i32, smooth bool, seed u32) Path
```

### `RoundRectPath`

Makes a closed rectangle with rounded corners.

```foundation
fn RoundRectPath(x f64, y f64, w f64, h f64, radius f64) Path
```

### `Sample`

Makes a sample at a point with full pressure and no lean.

```foundation
fn Sample(x f64, y f64, pressure f64) StrokeSample
```

### `SamplePath`

Returns points spread along a path about a step apart, with their
direction and the distance travelled.

```foundation
fn SamplePath(path Path, step f64) PathSamples
```

### `Scaling`

Makes a transform that scales.

```foundation
fn Scaling(sx f64, sy f64) Matrix
```

### `Seg`

Makes a segment that only has an end point.

```foundation
fn Seg(kind SegKind, x f64, y f64) Segment
```

### `SegPoint`

Returns the point of a segment at a parameter.

```foundation
fn SegPoint(start Point, edge Segment, t f64) Point
```

### `SegTangent`

Returns the direction of a segment at a parameter.

```foundation
fn SegTangent(start Point, s Segment, t f64) Point
```

### `SegmentDistance`

Returns the distance from a point to a line segment.

```foundation
fn SegmentDistance(a Point, b Point, px f64, py f64) f64
```

### `SegmentIntersection`

Returns where the line through a and b crosses the line through c and
d, or nothing when they are parallel.

```foundation
fn SegmentIntersection(a Point, b Point, c Point, d Point) Option<Crossing>
```

### `SetCount`

Counts the shapes a set marks as inside.

```foundation
fn SetCount(set String) i32
```

### `SignedArea`

Returns the signed area of a ring of points.

```foundation
fn SignedArea(pts Points) f64
```

### `Simplify`

Drops the points of a run that stray less than a tolerance from the
line through their neighbours (Ramer, Douglas and Peucker).

```foundation
fn Simplify(pts Points, tolerance f64) Points
```

### `SimplifyPath`

Redraws a path with fewer anchors, keeping corners sharper than an angle
in degrees; straight output uses lines instead of fitted curves.

```foundation
fn SimplifyPath(source Path, tolerance f64, cornerAngle f64, straight bool) Path
```

### `SmoothCatmullRom`

Returns a smooth curve through a run of points, sampled in steps
between each pair (Catmull and Rom).

```foundation
fn SmoothCatmullRom(pts Points, steps i32) Points
```

### `Split`

Cuts a path at places on its segments; contours that are not cut come
back joined into the first piece. Closed contours that were cut close
their pieces when asked.

```foundation
fn Split(path Path, cuts PathHits, closeRegions bool) Paths
```

### `Stroke`

Returns the filled outline of a stroke along a path.

```foundation
fn Stroke(source Path, width f64, kind JoinKind, ends CapKind, limit f64, align StrokeAlign) Path
```

### `StrokeOutline`

Returns the outline of a stroke through centres of varying width, with
round ends when asked.

```foundation
fn StrokeOutline(centers Points, widths num.Numbers, roundCaps bool) Points
```

### `SubPath`

Returns the part of a contour between two distances along it.

```foundation
fn SubPath(contour Path, from f64, to f64) Path
```

### `TightBounds`

Returns the box that holds the drawn path closely.

```foundation
fn TightBounds(path Path) Rect
```

### `ToCairo`

Adds a path to the current path of a cairo context.

```foundation
fn ToCairo(path Path, cr sit.Canvas) void
```

### `TraceMask`

Traces the outlines of the set cells of a mask, one number per pixel
row by row, into smoothed shapes.

```foundation
fn TraceMask(mask num.Numbers, width i32, height i32, options TraceOptions) Path
```

### `TraceModeFromId`

Reads a trace mode from its stored name; anything unknown is colour.

```foundation
fn TraceModeFromId(id String) TraceMode
```

### `TraceModeId`

Returns the name a trace mode is stored under.

```foundation
fn TraceModeId(mode TraceMode) String
```

### `Translation`

Makes a transform that moves.

```foundation
fn Translation(dx f64, dy f64) Matrix
```

### `Twist`

Spins a path around its centre, the middle by degrees and the rim not
at all.

```foundation
fn Twist(source Path, degrees f64) Path
```

### `UniteAll`

Joins every path of a list.

```foundation
fn UniteAll(paths Paths) Path
```

### `VariableWidth`

Returns the outline of a stroke whose width follows a profile along
the path.

```foundation
fn VariableWidth(source Path, width f64, profile col.Vec<WidthPoint>, ends CapKind) Path
```

### `WarpMesh`

Moves a point by a grid of rows by columns cells laid over a box; the
grid holds the moved corners row by row.

```foundation
fn WarpMesh(grid Points, rows i32, cols i32, box Rect, p Point) Point
```

### `WarpPreset`

Moves a point by a preset envelope fitted to a box.

```foundation
fn WarpPreset(style WarpStyle, box Rect, p Point, amount WarpAmount) Point
```

### `WarpStyleAt`

Returns a warp style by its position in the list.

```foundation
fn WarpStyleAt(index i32) WarpStyle
```

### `WarpStyleCount`

Counts the warp styles.

```foundation
fn WarpStyleCount() i32
```

### `WarpStyleFromId`

Reads a warp style from its stored name; anything else is an arc.

```foundation
fn WarpStyleFromId(id String) WarpStyle
```

### `WarpStyleId`

Returns the name a warp style is stored under.

```foundation
fn WarpStyleId(style WarpStyle) String
```

### `Winding`

Counts how many times a list of edges winds around a point.

```foundation
fn Winding(edges col.Vec<CurveEdge>, p Point) i32
```

### `Zigzag`

Redraws a path as a zigzag with a number of ridges per edge, each
reaching size away from the line.

```foundation
fn Zigzag(source Path, size f64, ridges i32, smooth bool) Path
```
