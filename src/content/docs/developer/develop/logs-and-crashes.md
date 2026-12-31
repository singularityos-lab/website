---
title: Logs and crashes
description: How a Foundation app writes log entries, how to read the system journal back through libsinty, and how to debug a crash with the debug information of the SDK.
sidebar:
  order: 20
---

## Writing log entries

A Foundation program writes to its standard streams, as on any system:

- `print(value)` writes the string and one newline to standard output.
- `panic(message)` writes `foundation panic: `, the message and a newline to
  standard error, then exits with status 1.
- `std.io` writes without adding a terminator: `WriteStdoutText` and
  `WriteStderrText` write UTF-8 text, `WriteStdoutBytes` and
  `WriteStderrBytes` write arbitrary bytes, and `ReadStdinLine`,
  `ReadStdinText` and `ReadStdinBytes` read standard input.

For structured entries, the SDK ships the `foundation.logger` application
package. A `Logger` writes deterministic text to standard output at the levels
`Debug`, `Info`, `Warn` and `Error`, with typed fields and trace identity.
`ConsoleSink` writes compact JSON and `CLEFSink` writes CLEF, and
`NewPipeline` joins a sink to the logger policy. See
[Foundation reference](/developer/develop/foundation-reference/) for the
package and the
[logger documentation](https://github.com/mirkobrombin/foundation-lang/blob/main/docs/framework/logger.md)
for the full API.

Run the app from a terminal to see its standard output and standard error
directly.

## Reading the system journal

The `sinty.system` package of libsinty reads the system journal. In
[journal.fn](https://github.com/singularityos-lab/libsinty/blob/main/system/src/journal.fn):

- `JournalQuery(directory, boot, maxPriority, unit, limit)` reads a journal
  directory, or the system journal for an empty one. It keeps entries up to a
  priority, of a boot and of a unit when those are not empty, at most `limit`
  of them, newest last.
- `KernelLog()` reads the kernel log, `JournalBoots()` lists the boots recorded
  in the journal, and `SealedLog()` reads the sealed log.
- `JournalAvailable(directory)` tells whether a journal is there.

Each `JournalEntry` carries the wall clock time in microseconds since 1970, the
syslog priority from 0 for emergencies to 7 for debug, the process id, the
syslog identifier, the unit, the boot id and the message. Entries of earlier
boots stay readable, so a crash that took the whole computer down can be read
at the next start. Failures come back as `JournalError`, `NotAvailable` when no
journal was found and `Failed` with a message otherwise.

## Debugging a crash

The LLVM backend of `foundationc build` always emits debug information: DWARF 5
on Linux and macOS, CodeView on Windows. It describes source files and lines,
functions under their Foundation names, parameters and local variables, and
Foundation types, so a debugger shows Foundation names, types and lines. The
portable C backend, selected with `--backend c`, emits no debug information of
its own.

Compiler diagnostics include their FDN or FCS code and a source location, and
`foundationc check <source-or-project> --max-errors <count>` limits the errors
of each pass, 100 by default.

The developer service accepts opt-in crash and usage counts and shows only
aggregated groups. See [Crashes and statistics](/developer/account/crashes/).
