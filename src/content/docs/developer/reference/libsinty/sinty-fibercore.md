---
title: sinty.fibercore
description: Public Foundation API of sinty.fibercore, generated from the .fn sources.
sidebar:
  order: 14
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/fibercore).

## Functions

### `CanPause`

Tells whether Pause can stop the running work. It cannot outside Start, nor inside a task that the work waits for,
because the scheduler of that task lies on the same stack.

```foundation
fn CanPause() bool
```

### `Current`

Returns the handle of the work that is running, or of the thread itself outside Start. It is valid while the work
lives; Retain keeps it longer.

```foundation
fn Current() u64
```

### `FramesInside`

Returns how many calls a panic would report now, all on the stack of the running work, or -1 when one lies outside
of it or no work is running.

```foundation
fn FramesInside() i32
```

### `LastAnswer`

Returns what the last wait was answered with.

```foundation
fn LastAnswer() u32
```

### `Live`

Returns how many works have started and not ended on this thread.

```foundation
fn Live() u64
```

### `OpenTicket`

Opens a wait of the running work that only Resume with the same number ends.

```foundation
fn OpenTicket() u64
```

### `Pause`

Stops the running work until the wait with this number ends. Returns false at once when CanPause is false.

```foundation
fn Pause(ticket u64) bool
```

### `Release`

Gives back a handle kept with Retain. Any thread may call it.

```foundation
fn Release(handle u64) void
```

### `Resume`

Ends a wait. Work that is paused in it goes on before this returns, until it pauses again or ends; a wait that has
not begun yet ends at once later. Only the thread of the work may call it, and never inside a closure that borrows
shared state.

```foundation
fn Resume(handle u64, ticket u64, answer u32) void
```

### `Retain`

Keeps a handle until Release. Any thread may call it.

```foundation
fn Retain(handle u64) u64
```

### `Start`

Runs work on a stack of its own and returns when it pauses or ends. What the work holds is dropped when it ends.

```foundation
fn Start($work fn() void) void
```

### `TakeArrival`

Tells whether the wait with this number is over, and closes it; 0 stands for a plain resume.

```foundation
fn TakeArrival(ticket u64) bool
```
