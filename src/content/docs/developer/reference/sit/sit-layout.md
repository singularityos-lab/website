---
title: sit.layout
description: Public Foundation API of sit.layout, generated from the .fn sources.
sidebar:
  order: 4
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/layout).

## Types

### `CenterSlots`

The three slots of a center box, start, center and end, as the layout
sees them once each present child has been measured.

```foundation
struct CenterSlots
```

#### Fields

##### `Present`

Nonzero for each slot that holds a child.

```foundation
Present [3]u8
```

##### `Expand`

Nonzero for each slot whose child expands.

```foundation
Expand [3]u8
```

##### `ShrinkCenterLast`

Nonzero when the center keeps its natural size longest.

```foundation
ShrinkCenterLast u8
```

### `GridLine`

One row or column of a grid during a size request, laid out as the
GridLine of the grid layout.

```foundation
struct GridLine
```

#### Fields

##### `Minimum`

The smallest size the line accepts.

```foundation
Minimum i32
```

##### `Natural`

The size the line would like.

```foundation
Natural i32
```

##### `MinimumAbove`

The minimum height above the baseline, or -1 without one.

```foundation
MinimumAbove i32
```

##### `MinimumBelow`

The minimum height below the baseline.

```foundation
MinimumBelow i32
```

##### `NaturalAbove`

The natural height above the baseline.

```foundation
NaturalAbove i32
```

##### `NaturalBelow`

The natural height below the baseline.

```foundation
NaturalBelow i32
```

##### `Position`

Where the line starts once placed.

```foundation
Position i32
```

##### `Allocation`

The size the line receives.

```foundation
Allocation i32
```

##### `AllocatedBaseline`

The baseline within the line, or -1 without one.

```foundation
AllocatedBaseline i32
```

##### `NeedExpand`

Nonzero when a child spanning the line asks to expand.

```foundation
NeedExpand u8
```

##### `Expand`

Nonzero when the line expands.

```foundation
Expand u8
```

##### `Empty`

Nonzero when no child occupies the line.

```foundation
Empty u8
```

### `GridTotals`

What a grid asks for along one orientation.

```foundation
struct GridTotals
```

#### Fields

##### `Minimum`

The summed minimum size.

```foundation
Minimum i32
```

##### `Natural`

The summed natural size.

```foundation
Natural i32
```

##### `MinimumBaseline`

The minimum baseline, when HasBaseline is set.

```foundation
MinimumBaseline i32
```

##### `NaturalBaseline`

The natural baseline, when HasBaseline is set.

```foundation
NaturalBaseline i32
```

##### `HasBaseline`

Nonzero when the baseline line carries a baseline.

```foundation
HasBaseline u8
```

### `RequestedSize`

What a child asks for in one orientation, laid out as `SitRequestedSize`.

```foundation
struct RequestedSize
```

#### Fields

##### `Data`

The caller's own pointer, carried along untouched.

```foundation
Data usize
```

##### `Minimum`

The smallest size the child accepts; distribution grows it.

```foundation
Minimum i32
```

##### `Natural`

The size the child would like.

```foundation
Natural i32
```

## Functions

### `CenterPlace`

Places the three slots of a center box `size` long, given the sizes that
`CenterShare` chose in display order, and writes each start to
`offsets`. The center is pushed in when an outer slot would overlap it.

SAFETY: lengths and offsets point to three live values each.

```foundation
extern c fn CenterPlace(size i32, spacing i32, centered u8, lengths *i32, offsets *i32) void as sit_layout_center_place
```

### `CenterShare`

Picks the final sizes of the three slots of a center box `size` long and
writes them to each request's `Minimum`. Requests of empty slots must be
zero.

SAFETY: sizes points to three live requests and slots to one value.

```foundation
extern c fn CenterShare(size i32, spacing i32, sizes *RequestedSize, slots *CenterSlots) void as sit_layout_center_share
```

### `Distribute`

Shares `extra` among `count` requests at `sizes`, growing each one from
its minimum toward its natural size, and returns what is left once every
request is natural. `order` and `scratch` hold `count` slots each for the
work.

Requests with the smallest gap between minimum and natural are served
first, so as many as possible reach their natural size, every request
left short gets at least as much as any request that was served, and one
more unit of space never moves more than one unit between requests.

SAFETY: sizes, order and scratch point to count live slots each, which
the caller does not touch during the call.

```foundation
extern c fn Distribute(extra i32, count u32, sizes *RequestedSize, order *u32, scratch *u32) i32 as sit_layout_distribute
```

### `GridPosition`

Places the occupied lines one after another with `spacing` between
them. When `allocated` is not -1, the line at `baseline` moves so its
baseline lands there, earlier lines follow it, and it records that
baseline.

SAFETY: lines points to count live lines.

```foundation
extern c fn GridPosition(lines *GridLine, count u32, spacing i32, baseline i32, allocated i32) void as sit_layout_grid_position
```

### `GridShare`

Shares `size` among the occupied lines from `from` up to `to`, first
toward each natural size, then evenly among the `expand` expanding
lines. `nonempty` counts the occupied lines in that range; sizes, order
and scratch hold that many slots each for the work.

SAFETY: lines points past `to` live lines, the work pointers to nonempty
slots each.

```foundation
extern c fn GridShare(lines *GridLine, from u32, to u32, nonempty u32, expand i32, size i32, sizes *RequestedSize, order *u32, scratch *u32) void as sit_layout_grid_share
```

### `GridSpread`

Gives every occupied line the same share of a homogeneous grid. The
lines on each side of a baseline split share `size` and `after`; the
smaller share wins.

SAFETY: lines points to count live lines.

```foundation
extern c fn GridSpread(lines *GridLine, count u32, nonempty u32, size i32, following u32, after i32) void as sit_layout_grid_spread
```

### `GridSum`

Sums the lines of a grid with `spacing` between occupied lines. The line
at `baseline`, when it has a baseline, gives the grid its baseline.
`nonempty` counts the occupied lines.

SAFETY: lines points to count live lines and totals to one value.

```foundation
extern c fn GridSum(lines *GridLine, count u32, spacing i32, nonempty u32, baseline i32, totals *GridTotals) void as sit_layout_grid_sum
```

### `OverlayPlace`

Places an overlay child along one axis of an overlay `size` long. The
child keeps its natural length within the overlay but never less than its
minimum; `align` is a SitAlign value already resolved for the text
direction. Writes the offset and length, and returns zero for an
alignment an overlay does not place.

SAFETY: offset and length point to live values.

```foundation
extern c fn OverlayPlace(size i32, minimum i32, natural i32, align i32, offset *i32, length *i32) u8 as sit_layout_overlay_place
```

### `Place`

Lays the sized requests end to end with `spacing` between them and
writes each start to `offsets`. A reversed box mirrors the starts inside
`length`, as right-to-left text does.

SAFETY: sizes and offsets point to count live slots each.

```foundation
extern c fn Place(count u32, sizes *RequestedSize, spacing i32, length i32, reversed u8, offsets *i32) void as sit_layout_box_place
```

### `Share`

Turns the measured requests of a box into final child sizes, written to
each request's `Natural`. `space` is the length left once spacing is
taken out, `minimum` the sum of the minimum sizes, and `expand` holds one
flag per request, nonzero when that child takes a share of what remains.
A homogeneous box splits `space` evenly and ignores the requests.
The first children of a share absorb the remainder, one unit each.

SAFETY: sizes, expand, order and scratch point to count live slots each,
which the caller does not touch during the call.

```foundation
extern c fn Share(space i32, minimum i32, count u32, sizes *RequestedSize, expand *u8, homogeneous u8, order *u32, scratch *u32) void as sit_layout_box_share
```
