---
title: sinty.fibers
description: Public Foundation API of sinty.fibers, generated from the .fn sources.
sidebar:
  order: 15
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/fibers).

## Types

### `Answer`

Takes the result that paused work waits for.

```foundation
struct Answer<T>
```

#### Methods

##### `Clone`

Returns another way to give the same answer.

```foundation
fn Clone(self) Answer<T>
```

##### `Give`

Hands the result over and lets the work go on; only the first result counts.

```foundation
fn Give(self, $value T) void
```

### `Fiber`

Work that can pause and go on later, on the interface thread. The raw marker keeps handles off other threads.

```foundation
struct Fiber
```

#### Methods

##### `Clone`

Returns another handle of the same work.

```foundation
fn Clone(self) Fiber
```

##### `Remote`

Returns a handle that other threads can use.

```foundation
fn Remote(self) RemoteFiber
```

##### `Resume`

Lets paused work go on at the next turn of the main loop, so it never runs inside a closure that borrows shared
state. Work that is not paused yet goes past its next pause; work that ended is left alone.

```foundation
fn Resume(self) void
```

##### `ResumeNow`

Lets paused work go on before this returns, until it pauses again or ends. Must not be called inside a closure
that borrows shared state.

```foundation
fn ResumeNow(self) void
```

### `MainLoop`

A loop inside running work: Run returns when Quit is called, and the display goes on meanwhile.

```foundation
struct MainLoop
```

Implements: `cells.Handle<MainLoop>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) MainLoop
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `IsRunning`

```foundation
fn IsRunning(self) bool
```

##### `Quit`

```foundation
fn Quit(self) void
```

##### `Run`

Pauses the work until Quit. Outside of paused work it turns the main loop itself, as a service or a test does.

```foundation
fn Run(self) void
```

##### `Same`

```foundation
fn Same(self, other MainLoop) bool
```

### `RemoteFiber`

Reaches work of the interface thread from any thread.

```foundation
struct RemoteFiber
```

#### Methods

##### `Resume`

Lets the work go on, on the interface thread, as Fiber.Resume does.

```foundation
fn Resume(self) void
```

## Functions

### `Await`

Turns a call that reports through a function into one that returns: begins it with the answer to give, pauses the
running work until the answer is there and returns it.

```foundation
fn Await<T>(begin fn(Answer<T>) void) T
```

### `CanPause`

Tells whether the running work can pause here without running the main loop inside itself.

```foundation
fn CanPause() bool
```

### `Current`

Returns the work that is running. Outside Start it is the program itself.

```foundation
fn Current() Fiber
```

### `InWorker`

Runs blocking work on another thread, pausing the running work meanwhile, and returns what it gives.

```foundation
fn InWorker<T transferable>($work transferable fn() T) T
```

### `NewMainLoop`

```foundation
fn NewMainLoop() MainLoop
```

### `NoMainLoop`

```foundation
fn NoMainLoop() MainLoop
```

### `Pause`

Stops the running work until its handle is resumed; the caller of Start goes on, or the main loop does. Outside Start
the main loop runs meanwhile. Must not be called inside a closure that borrows shared state.

```foundation
fn Pause() void
```

### `Sleep`

Pauses the running work for some milliseconds.

```foundation
fn Sleep(milliseconds u32) void
```

### `Start`

Starts work that can pause. It runs at once and this returns when it pauses or ends. What the work holds is dropped
when it ends; work that is never resumed keeps it until the program ends.

```foundation
fn Start($work fn() void) void
```

### `Stopped`

Returns what WaitForEither gives when the second descriptor ended the wait.

```foundation
fn Stopped() u32
```

### `WaitFor`

Pauses the running work until a descriptor is ready for one of the poll events and returns those that are.

```foundation
fn WaitFor(descriptor i32, events u32) u32
```

### `WaitForEither`

Pauses as WaitForUntil does, and returns Stopped() as soon as a second descriptor can be read. The second one can
be -1 for none.

```foundation
fn WaitForEither(descriptor i32, events u32, stopper i32, milliseconds u32) u32
```

### `WaitForUntil`

Pauses as WaitFor does, at most some milliseconds when they are not 0, and returns 0 when they have passed.

```foundation
fn WaitForUntil(descriptor i32, events u32, milliseconds u32) u32
```

### `Yield`

Lets the main loop handle what is ready before going on.

```foundation
fn Yield() void
```
