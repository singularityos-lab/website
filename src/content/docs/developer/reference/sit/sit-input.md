---
title: sit.input
description: Public Foundation API of sit.input, generated from the .fn sources.
sidebar:
  order: 3
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/input).

## Types

### `KineticScrolling`

The motion of a kinetic scroll along one axis, laid out as the state of
SitKineticScrolling.

```foundation
struct KineticScrolling
```

#### Fields

##### `Phase`

Zero while decelerating, one while overshooting, two once finished.

```foundation
Phase i32
```

##### `Lower`

The lowest position the content rests at.

```foundation
Lower f64
```

##### `Upper`

The highest position the content rests at.

```foundation
Upper f64
```

##### `OvershootWidth`

How far the content may travel past either edge.

```foundation
OvershootWidth f64
```

##### `DecelFriction`

The friction slowing the content inside the edges.

```foundation
DecelFriction f64
```

##### `OvershootFriction`

The spring friction pulling the content back past an edge.

```foundation
OvershootFriction f64
```

##### `First`

The first constant of the current motion.

```foundation
First f64
```

##### `Second`

The second constant of the current motion.

```foundation
Second f64
```

##### `Equilibrium`

The edge an overshoot settles on.

```foundation
Equilibrium f64
```

##### `Start`

The frame time, in microseconds, the current motion started at.

```foundation
Start i64
```

##### `Position`

The position at the last tick.

```foundation
Position f64
```

##### `Velocity`

The velocity at the last tick, in units per second.

```foundation
Velocity f64
```

### `SwipeEvent`

One pointer position a swipe recorded, laid out as the EventData of
SitGestureSwipe.

```foundation
struct SwipeEvent
```

#### Fields

##### `Time`

The event time in milliseconds, wrapping like the server clock.

```foundation
Time u32
```

##### `X`

The horizontal position.

```foundation
X i32
```

##### `Y`

The vertical position.

```foundation
Y i32
```

## Functions

### `KineticBegin`

Starts a scroll at `position` moving at `velocity` within the bounds,
bouncing back first when it starts past an edge.

SAFETY: scroll points to one live value.

```foundation
extern c fn KineticBegin(scroll *KineticScrolling, time i64, position f64, velocity f64) void as sit_input_kinetic_begin
```

### `KineticResize`

Moves the bounds to `lower` and `upper`. Returns the SitKineticScrolling
change flags: one when the content rested on the old lower edge, two
when it rested on the old upper edge, four while overshooting.

SAFETY: scroll points to one live value.

```foundation
extern c fn KineticResize(scroll *KineticScrolling, lower f64, upper f64) u32 as sit_input_kinetic_resize
```

### `KineticStop`

Stops a decelerating scroll on the nearest whole position.

SAFETY: scroll points to one live value.

```foundation
extern c fn KineticStop(scroll *KineticScrolling) void as sit_input_kinetic_stop
```

### `KineticTick`

Advances the scroll to the frame at `time`. Writes the position and the
velocity, and returns zero once the content has come to rest.

SAFETY: scroll, position and velocity point to live values.

```foundation
extern c fn KineticTick(scroll *KineticScrolling, time i64, position *f64, velocity *f64) u8 as sit_input_kinetic_tick
```

### `SwipeBacklog`

Counts the oldest of `count` recorded events a swipe drops at `time`,
keeping the events of the last 150 milliseconds and the one before them.

SAFETY: events points to count live values.

```foundation
extern c fn SwipeBacklog(events *SwipeEvent, count u32, time u32) u32 as sit_input_swipe_backlog
```

### `SwipeVelocity`

Writes the velocity, in pixels per second, between the first and the
last of `count` recorded events, or zero when they share a time.

SAFETY: events points to count live values, the velocities to two.

```foundation
extern c fn SwipeVelocity(events *SwipeEvent, count u32, horizontal *f64, vertical *f64) void as sit_input_swipe_velocity
```
