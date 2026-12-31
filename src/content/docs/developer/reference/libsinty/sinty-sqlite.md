---
title: sinty.sqlite
description: Public Foundation API of sinty.sqlite, generated from the .fn sources.
sidebar:
  order: 52
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sqlite).

## Types

### `Context`

The call of a function, which takes its result.

```foundation
struct Context
```

#### Methods

##### `Aggregate`

Returns a number that is the same for every call of one aggregation, making it when asked; 0 when there is
none.

```foundation
fn Aggregate(self, create bool) i64
```

##### `DbHandle`

Returns the connection that makes the call, which is not kept open.

```foundation
fn DbHandle(self) Database
```

##### `ResultBlob`

Gives bytes.

```foundation
fn ResultBlob(self, value bytes.Bytes) void
```

##### `ResultDouble`

Gives a real number.

```foundation
fn ResultDouble(self, value f64) void
```

##### `ResultError`

Fails with a message and a code.

```foundation
fn ResultError(self, message String, code i32) void
```

##### `ResultInt`

Gives a whole number.

```foundation
fn ResultInt(self, value i32) void
```

##### `ResultInt64`

Gives a long whole number.

```foundation
fn ResultInt64(self, value i64) void
```

##### `ResultNull`

Gives no value.

```foundation
fn ResultNull(self) void
```

##### `ResultOf`

Gives one of the values back as the result.

```foundation
fn ResultOf(self, value Value) void
```

##### `ResultText`

Gives a text.

```foundation
fn ResultText(self, value String) void
```

##### `ResultValue`

Gives one of the values of the call.

```foundation
fn ResultValue(self, values Values, index i32) void
```

### `Database`

A connection to a database. Copies share it, on any thread; it closes with the last of them.

```foundation
struct Database
```

#### Methods

##### `BusyTimeout`

Waits up to a count of milliseconds for another connection.

```foundation
fn BusyTimeout(self, milliseconds i32) i32
```

##### `Changes`

Counts the rows changed by the last statement.

```foundation
fn Changes(self) i32
```

##### `Clone`

Returns another reference to the same connection.

```foundation
fn Clone(self) Database
```

##### `CreateAggregate`

Adds a function that gives one result for many rows.

```foundation
fn CreateAggregate(self, name String, arguments i32, flags i32, $step fn(Context, Values) void, $final fn(Context) void) i32
```

##### `CreateFunction`

Adds a function that gives one result for each call. A negative count takes any number of values.

```foundation
fn CreateFunction(self, name String, arguments i32, flags i32, $call fn(Context, Values) void) i32
```

##### `Errcode`

Returns the code of the last operation.

```foundation
fn Errcode(self) i32
```

##### `Errmsg`

Returns the message of the last failure.

```foundation
fn Errmsg(self) String
```

##### `Exec`

Runs every statement of a text.

```foundation
fn Exec(self, sql String) i32
```

##### `ExecMessage`

Runs every statement of a text and reports what went wrong; the message stays empty when all went well.

```foundation
fn ExecMessage(self, sql String, &message String) i32
```

##### `ExtendedErrcode`

Returns the detailed code of the last operation.

```foundation
fn ExtendedErrcode(self) i32
```

##### `ExtendedResultCodes`

Turns detailed result codes on or off.

```foundation
fn ExtendedResultCodes(self, on i32) i32
```

##### `GetAutocommit`

Returns 0 inside a transaction.

```foundation
fn GetAutocommit(self) i32
```

##### `Interrupt`

Stops what the connection is doing; any thread may ask.

```foundation
fn Interrupt(self) void
```

##### `Is`

Reports whether both use the same connection.

```foundation
fn Is(self, other Database) bool
```

##### `IsNil`

Reports whether there is no connection.

```foundation
fn IsNil(self) bool
```

##### `IsNull`

Reports whether there is no connection.

```foundation
fn IsNull(self) bool
```

##### `LastInsertRowid`

Returns the number of the last row added.

```foundation
fn LastInsertRowid(self) i64
```

##### `Pointer`

Returns the address of the native connection, for C code.

```foundation
fn Pointer(self) u64
```

##### `PrepareNext`

Prepares the first statement of a text and tells how many bytes it took.

```foundation
fn PrepareNext(self, sql String, &made Statement, &used u64) i32
```

##### `PrepareV2`

Prepares the first statement of a text.

```foundation
fn PrepareV2(self, sql String, &made Statement) i32
```

##### `Same`

Reports whether both use the same connection.

```foundation
fn Same(self, other Database) bool
```

##### `TotalChanges`

Counts the rows changed since the connection opened.

```foundation
fn TotalChanges(self) i32
```

### `Statement`

A prepared statement. Copies share it; it is freed with the last of them.

```foundation
struct Statement
```

#### Methods

##### `BindBlob`

Gives bytes to a parameter.

```foundation
fn BindBlob(self, index i32, value bytes.Bytes) i32
```

##### `BindDouble`

Gives a real number to a parameter.

```foundation
fn BindDouble(self, index i32, value f64) i32
```

##### `BindInt`

Gives a whole number to a parameter.

```foundation
fn BindInt(self, index i32, value i32) i32
```

##### `BindInt64`

Gives a long whole number to a parameter.

```foundation
fn BindInt64(self, index i32, value i64) i32
```

##### `BindNull`

Gives no value to a parameter.

```foundation
fn BindNull(self, index i32) i32
```

##### `BindOptionalText`

Gives a text, or no value, to a parameter.

```foundation
fn BindOptionalText(self, index i32, value Option<String>) i32
```

##### `BindParameterCount`

Returns the highest parameter.

```foundation
fn BindParameterCount(self) i32
```

##### `BindParameterIndex`

Returns the place of a named parameter, or 0.

```foundation
fn BindParameterIndex(self, name String) i32
```

##### `BindParameterName`

Returns the name of a parameter.

```foundation
fn BindParameterName(self, index i32) Option<String>
```

##### `BindText`

Gives a text to a parameter.

```foundation
fn BindText(self, index i32, value String) i32
```

##### `BindZeroblob`

Gives a run of zero bytes to a parameter.

```foundation
fn BindZeroblob(self, index i32, length i32) i32
```

##### `ClearBindings`

Forgets the values given to the parameters.

```foundation
fn ClearBindings(self) i32
```

##### `Clone`

Returns another reference to the same statement.

```foundation
fn Clone(self) Statement
```

##### `ColumnBlob`

Returns the bytes of a value.

```foundation
fn ColumnBlob(self, column i32) own bytes.Bytes
```

##### `ColumnBytes`

Counts the bytes of a value.

```foundation
fn ColumnBytes(self, column i32) i32
```

##### `ColumnCount`

Counts the columns.

```foundation
fn ColumnCount(self) i32
```

##### `ColumnDatabaseName`

Returns the database a column comes from.

```foundation
fn ColumnDatabaseName(self, column i32) Option<String>
```

##### `ColumnDecltype`

Returns the type a column was declared with.

```foundation
fn ColumnDecltype(self, column i32) Option<String>
```

##### `ColumnDouble`

Returns a value as a real number.

```foundation
fn ColumnDouble(self, column i32) f64
```

##### `ColumnInt`

Returns a value as a whole number.

```foundation
fn ColumnInt(self, column i32) i32
```

##### `ColumnInt64`

Returns a value as a long whole number.

```foundation
fn ColumnInt64(self, column i32) i64
```

##### `ColumnName`

Returns the name of a column.

```foundation
fn ColumnName(self, column i32) String
```

##### `ColumnOriginName`

Returns the name a column has in its table.

```foundation
fn ColumnOriginName(self, column i32) Option<String>
```

##### `ColumnTableName`

Returns the table a column comes from.

```foundation
fn ColumnTableName(self, column i32) Option<String>
```

##### `ColumnText`

Returns a value as a text, or nothing when it is missing.

```foundation
fn ColumnText(self, column i32) Option<String>
```

##### `ColumnTextOrEmpty`

Returns a value as a text, empty when it is missing.

```foundation
fn ColumnTextOrEmpty(self, column i32) String
```

##### `ColumnType`

Returns the type of a value.

```foundation
fn ColumnType(self, column i32) i32
```

##### `DataCount`

Counts the values of the current row.

```foundation
fn DataCount(self) i32
```

##### `DbHandle`

Returns the connection of the statement, which it does not keep open.

```foundation
fn DbHandle(self) Database
```

##### `ExpandedSql`

Returns the text of the statement with its values in place.

```foundation
fn ExpandedSql(self) Option<String>
```

##### `IsNil`

Reports whether there is no statement, as for an empty text.

```foundation
fn IsNil(self) bool
```

##### `IsNull`

Reports whether there is no statement.

```foundation
fn IsNull(self) bool
```

##### `ReadsOnly`

Reports whether the statement leaves the file as it is.

```foundation
fn ReadsOnly(self) bool
```

##### `Reset`

Goes back to the start.

```foundation
fn Reset(self) i32
```

##### `Same`

Reports whether both are the same statement.

```foundation
fn Same(self, other Statement) bool
```

##### `Sql`

Returns the text of the statement.

```foundation
fn Sql(self) String
```

##### `Step`

Moves to the next row.

```foundation
fn Step(self) i32
```

### `Value`

One of the values given to a function; it lives as long as the call.

```foundation
struct Value
```

#### Methods

##### `ToBlob`

Returns the bytes of the value.

```foundation
fn ToBlob(self) own bytes.Bytes
```

##### `ToDouble`

Returns the value as a real number.

```foundation
fn ToDouble(self) f64
```

##### `ToInt`

Returns the value as a whole number.

```foundation
fn ToInt(self) i32
```

##### `ToInt64`

Returns the value as a long whole number.

```foundation
fn ToInt64(self) i64
```

##### `ToText`

Returns the value as a text, or nothing when it is missing.

```foundation
fn ToText(self) Option<String>
```

##### `ToType`

Returns the type of the value.

```foundation
fn ToType(self) i32
```

### `Values`

The values given to a function; they live as long as the call.

```foundation
struct Values
```

#### Methods

##### `All`

Returns the values as a list.

```foundation
fn All(self) cells.List<Value>
```

##### `At`

Returns one of the values.

```foundation
fn At(self, index i32) Value
```

##### `Len`

Counts the values.

```foundation
fn Len(self) i32
```

##### `ToBlob`

Returns the bytes of a value.

```foundation
fn ToBlob(self, index i32) own bytes.Bytes
```

##### `ToDouble`

Returns a value as a real number.

```foundation
fn ToDouble(self, index i32) f64
```

##### `ToInt64`

Returns a value as a long whole number.

```foundation
fn ToInt64(self, index i32) i64
```

##### `ToText`

Returns a value as a text, or nothing when it is missing.

```foundation
fn ToText(self, index i32) Option<String>
```

##### `ToTextOrEmpty`

Returns a value as a text, empty when it is missing.

```foundation
fn ToTextOrEmpty(self, index i32) String
```

##### `ToType`

Returns the type of a value.

```foundation
fn ToType(self, index i32) i32
```

## Functions

### `Abort`

A callback asked to stop.

```foundation
fn Abort() i32
```

### `Auth`

The access was refused.

```foundation
fn Auth() i32
```

### `Blob`

The value is a run of bytes.

```foundation
fn Blob() i32
```

### `Busy`

Another connection holds the file.

```foundation
fn Busy() i32
```

### `CantOpen`

The file cannot be opened.

```foundation
fn CantOpen() i32
```

### `Complete`

Reports whether a text ends with a whole statement.

```foundation
fn Complete(sql String) bool
```

### `Constraint`

A constraint refused the change.

```foundation
fn Constraint() i32
```

### `Corrupt`

The file is damaged.

```foundation
fn Corrupt() i32
```

### `Deterministic`

A function always gives the same result for the same values.

```foundation
fn Deterministic() i32
```

### `Done`

There are no more rows.

```foundation
fn Done() i32
```

### `Empty`

The file holds nothing.

```foundation
fn Empty() i32
```

### `Error`

The statement is wrong.

```foundation
fn Error() i32
```

### `Errstr`

Returns the description of a result code.

```foundation
fn Errstr(code i32) String
```

### `Float`

The value is a real number.

```foundation
fn Float() i32
```

### `Format`

The format is wrong.

```foundation
fn Format() i32
```

### `Full`

The disk is full.

```foundation
fn Full() i32
```

### `Integer`

The value is a whole number.

```foundation
fn Integer() i32
```

### `Internal`

Something inside SQLite went wrong.

```foundation
fn Internal() i32
```

### `Interrupted`

The operation was interrupted.

```foundation
fn Interrupted() i32
```

### `IoErr`

The disk failed.

```foundation
fn IoErr() i32
```

### `Libversion`

Returns the version of the library.

```foundation
fn Libversion() String
```

### `Locked`

A table is locked.

```foundation
fn Locked() i32
```

### `Mismatch`

The value has the wrong type.

```foundation
fn Mismatch() i32
```

### `Misuse`

The library was used wrongly.

```foundation
fn Misuse() i32
```

### `NilDatabase`

Returns the missing connection.

```foundation
fn NilDatabase() Database
```

### `NilStatement`

Returns the missing statement.

```foundation
fn NilStatement() Statement
```

### `NoDatabase`

Returns the missing connection.

```foundation
fn NoDatabase() Database
```

### `NoLfs`

The system has no large files.

```foundation
fn NoLfs() i32
```

### `NoMem`

There is no memory left.

```foundation
fn NoMem() i32
```

### `NoStatement`

Returns the missing statement.

```foundation
fn NoStatement() Statement
```

### `NotADb`

The file is not a database.

```foundation
fn NotADb() i32
```

### `NotFound`

The thing asked for does not exist.

```foundation
fn NotFound() i32
```

### `Null`

The value is missing.

```foundation
fn Null() i32
```

### `Ok`

The operation worked.

```foundation
fn Ok() i32
```

### `Open`

Opens a database to change it, making it when it is missing.

```foundation
fn Open(path String, &made Database) i32
```

### `OpenCreate`

Makes the file when it is missing.

```foundation
fn OpenCreate() i32
```

### `OpenFullMutex`

Lets several threads use the connection.

```foundation
fn OpenFullMutex() i32
```

### `OpenMemory`

Keeps the database in memory.

```foundation
fn OpenMemory() i32
```

### `OpenNoMutex`

Lets one thread at a time use the connection, without locks.

```foundation
fn OpenNoMutex() i32
```

### `OpenPrivateCache`

Keeps the cache private.

```foundation
fn OpenPrivateCache() i32
```

### `OpenReadOnly`

Opens a file to read it.

```foundation
fn OpenReadOnly() i32
```

### `OpenReadWrite`

Opens a file to change it.

```foundation
fn OpenReadWrite() i32
```

### `OpenSharedCache`

Shares the cache with other connections.

```foundation
fn OpenSharedCache() i32
```

### `OpenUri`

Reads the name as an address.

```foundation
fn OpenUri() i32
```

### `OpenV2`

Opens a database with flags and the name of a file system, empty for the usual one. The connection is made
even when the file cannot be opened, so that its message can be read.

```foundation
fn OpenV2(path String, &made Database, flags i32, vfs String) i32
```

### `Perm`

The access is not allowed.

```foundation
fn Perm() i32
```

### `Protocol`

The locks of the file went wrong.

```foundation
fn Protocol() i32
```

### `Range`

The place of a value does not exist.

```foundation
fn Range() i32
```

### `ReadOnly`

The file can only be read.

```foundation
fn ReadOnly() i32
```

### `Row`

A row is ready.

```foundation
fn Row() i32
```

### `Schema`

The tables changed.

```foundation
fn Schema() i32
```

### `Text`

The value is a text.

```foundation
fn Text() i32
```

### `TooBig`

A text or blob is too long.

```foundation
fn TooBig() i32
```

### `Utf8`

A function takes its texts in UTF-8.

```foundation
fn Utf8() i32
```
