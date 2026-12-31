---
title: sinty.terminal
description: Public Foundation API of sinty.terminal, generated from the .fn sources.
sidebar:
  order: 55
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/terminal).

## Types

### `Events`

What happened in a terminal since the last call to TerminalView.TakeEvents.

```foundation
struct Events
```

#### Fields

##### `TitleChanged`

The window title changed.

```foundation
TitleChanged bool
```

##### `DirectoryChanged`

The working directory changed.

```foundation
DirectoryChanged bool
```

##### `Bell`

The program rang the bell.

```foundation
Bell bool
```

##### `SelectionChanged`

The selection changed.

```foundation
SelectionChanged bool
```

##### `Exited`

The program ended.

```foundation
Exited bool
```

##### `ContentsChanged`

The text on screen changed.

```foundation
ContentsChanged bool
```

##### `Resized`

The size in cells changed.

```foundation
Resized bool
```

##### `LinkClicked`

A link was clicked with Control held; read it with TerminalView.ClickedLink.

```foundation
LinkClicked bool
```

### `TerminalView`

A terminal on screen running a program on a pseudo-terminal. Copies of the handle name the same terminal.

```foundation
struct TerminalView
```

#### Methods

##### `AlternateScreen`

Tells whether the program uses the alternate screen, as full-screen programs do.

```foundation
fn AlternateScreen(self) bool
```

##### `ClickedLink`

Returns the address of the last link clicked.

```foundation
fn ClickedLink(self) String
```

##### `Clone`

Returns another handle of the same terminal.

```foundation
fn Clone(self) TerminalView
```

##### `Close`

Ends the terminal: its sources stop and the pseudo-terminal closes.

```foundation
fn Close(self) void
```

##### `Columns`

Returns how many columns the screen has.

```foundation
fn Columns(self) u32
```

##### `Contents`

Returns the text of the screen and the scrollback, as plain text.

```foundation
fn Contents(self) String
```

##### `Copy`

Puts the selection on the clipboard.

```foundation
fn Copy(self) void
```

##### `CurrentDirectory`

Returns the directory the shell announced, as a file URI.

```foundation
fn CurrentDirectory(self) String
```

##### `CursorColumn`

Returns the column of the cursor.

```foundation
fn CursorColumn(self) u32
```

##### `CursorRow`

Returns the row of the cursor on the screen.

```foundation
fn CursorRow(self) u32
```

##### `Descriptor`

Returns the descriptor of the pseudo-terminal.

```foundation
fn Descriptor(self) i32
```

##### `ExitStatus`

Returns the exit status of the program once it ended.

```foundation
fn ExitStatus(self) i32
```

##### `Feed`

Shows text as if the program wrote it.

```foundation
fn Feed(self, value String) void
```

##### `FirstLine`

Returns the oldest line kept, as a negative number when the scrollback holds lines; screen rows count from 0.

```foundation
fn FirstLine(self) i64
```

##### `ForegroundGroup`

Returns the process group in the foreground, such as an editor the shell started.

```foundation
fn ForegroundGroup(self) Result<i32, linux.Error>
```

##### `FormattedContents`

Returns the screen and the scrollback with their colours, as escape sequences.

```foundation
fn FormattedContents(self) String
```

##### `GrabFocus`

Moves the keyboard focus to the terminal.

```foundation
fn GrabFocus(self) bool
```

##### `HasFocus`

Tells whether the view has the keyboard focus.

```foundation
fn HasFocus(self) bool
```

##### `HasSelection`

Tells whether some text is selected.

```foundation
fn HasSelection(self) bool
```

##### `OnEvents`

Runs a callback after anything happens; read what with TakeEvents.

```foundation
fn OnEvents(self, $callback fn() void) void
```

##### `Paste`

Sends the clipboard to the program.

```foundation
fn Paste(self) void
```

##### `ProcessId`

Returns the process id of the program.

```foundation
fn ProcessId(self) i32
```

##### `Reset`

Brings the terminal back to its first state, and also empties the scrollback when asked.

```foundation
fn Reset(self, clearHistory bool) void
```

##### `Rows`

Returns how many rows the screen has.

```foundation
fn Rows(self) u32
```

##### `Same`

Tells whether another handle names this terminal.

```foundation
fn Same(self, other TerminalView) bool
```

##### `ScrollOffset`

Returns how many lines the view is scrolled back.

```foundation
fn ScrollOffset(self) u64
```

##### `Search`

Looks for text from the selection, or the bottom, and selects it.

```foundation
fn Search(self, needle String, backward bool) bool
```

##### `SelectAll`

Selects all text, scrollback included.

```foundation
fn SelectAll(self) void
```

##### `SelectedText`

Returns the selected text.

```foundation
fn SelectedText(self) String
```

##### `SetBackgroundAlpha`

Changes how opaque the default background is, from 0 to 1, for windows that show what is behind them.

```foundation
fn SetBackgroundAlpha(self, alpha f64) void
```

##### `SetColors`

Changes the default colours and the palette, as 0xRRGGBB values.

```foundation
fn SetColors(self, foreground u32, background u32, cursor u32, palette [u32]) void
```

##### `SetFont`

Changes the font, as a description such as "Monospace 11".

```foundation
fn SetFont(self, description String) void
```

##### `SetInputEnabled`

Tells whether keys and pastes reach the program; a paused view keeps showing output.

```foundation
fn SetInputEnabled(self, enabled bool) void
```

##### `SetPadding`

Changes the space between the edges of the view and the text.

```foundation
fn SetPadding(self, top i64, right i64, bottom i64, left i64) void
```

##### `SetScrollOffset`

Scrolls the view back by a number of lines; zero follows the output.

```foundation
fn SetScrollOffset(self, lines u64) void
```

##### `SetScrollbackLines`

Changes how many lines the scrollback keeps.

```foundation
fn SetScrollbackLines(self, lines u32) void
```

##### `Start`

Runs a program in a terminal made by NewWaiting; the arguments are those of New.

```foundation
fn Start(self, arguments String, environment String, directory String) Result<void, String>
```

##### `TakeEvents`

Returns what happened since the last call, and forgets it.

```foundation
fn TakeEvents(self) Events
```

##### `TakeInput`

Returns what was typed while no program runs, and forgets it.

```foundation
fn TakeInput(self) String
```

##### `TextRange`

Returns the text between two positions, both included, as plain text or with escape sequences for its colours
and styles.

```foundation
fn TextRange(self, from vt.Position, to vt.Position, formatted bool) String
```

##### `Title`

Returns the title the program set.

```foundation
fn Title(self) String
```

##### `Widget`

Returns the widget to put in a window.

```foundation
fn Widget(self) sit.WidgetRef
```

##### `Write`

Sends text to the program as if typed.

```foundation
fn Write(self, value String) void
```

## Functions

### `New`

Creates a terminal running a program in directory.

arguments holds the program followed by its arguments, each ended by a NUL byte; when empty, the shell of the user
runs. environment holds NAME=value entries, each ended by a NUL byte; when empty, the program gets the environment
of this process. TERM, COLORTERM and TERM_PROGRAM are always set for the terminal.

```foundation
fn New(arguments String, environment String, directory String) Result<TerminalView, String>
```

### `NewWaiting`

Creates a terminal without a program. What is typed goes to TerminalView.TakeInput until Start runs one.

```foundation
fn NewWaiting() TerminalView
```
