---
title: sinty.streams
description: Public Foundation API of sinty.streams, generated from the .fn sources.
sidebar:
  order: 53
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/streams).

## Types

### `Address`

Where to connect: a host with a port, or the path of a socket of this computer.

```foundation
struct Address
```

#### Fields

##### `Host`

```foundation
Host String
```

##### `Port`

```foundation
Port u16
```

##### `Path`

```foundation
Path String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Address
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other Address) bool
```

### `Cancellable`

Lets one part of a program stop what another part waits for, from any thread. Clones are the same one.

```foundation
struct Cancellable
```

#### Methods

##### `Cancel`

Stops everything that waits with this, now and later.

```foundation
fn Cancel(self) void
```

##### `Check`

Fails when this was cancelled.

```foundation
fn Check(self) Result<bool, values.Fault>
```

##### `Clone`

```foundation
fn Clone(self) Cancellable
```

##### `Descriptor`

Returns the descriptor that becomes readable when this is cancelled, or -1.

```foundation
fn Descriptor(self) i32
```

##### `Disconnect`

Forgets the handler with this number.

```foundation
fn Disconnect(self, number u64) void
```

##### `IsCancelled`

```foundation
fn IsCancelled(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `OnCancelled`

Runs a handler on the interface thread once this is cancelled, until its number is given to Disconnect.

```foundation
fn OnCancelled(self, $handler fn() void) u64
```

##### `Reset`

```foundation
fn Reset(self) void
```

##### `Same`

```foundation
fn Same(self, other Cancellable) bool
```

### `Certificate`

A certificate with its chain, and its private key when the text it came from has one. Clones are the same one.

```foundation
struct Certificate
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Certificate
```

##### `Data`

Returns the certificate in DER form.

```foundation
fn Data(self) values.Octets
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `IsSame`

Tells whether another one is the same certificate.

```foundation
fn IsSame(self, other Certificate) bool
```

##### `IssuerName`

```foundation
fn IssuerName(self) String
```

##### `Pem`

```foundation
fn Pem(self) String
```

##### `PrivateKeyPem`

Returns the private key in PEM form, or nothing when it is not known.

```foundation
fn PrivateKeyPem(self) String
```

##### `Same`

```foundation
fn Same(self, other Certificate) bool
```

##### `SubjectName`

```foundation
fn SubjectName(self) String
```

##### `Verify`

Returns the flags of what is wrong with the certificate for a host, or 0. The authorities are those of the
system unless one is given.

```foundation
fn Verify(self, host String, authority Certificate) i32
```

### `IOStream`

A pair of streams, such as a connection. TLS turns the same connection into a safe one. Clones are the same one.

```foundation
struct IOStream
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) IOStream
```

##### `Close`

```foundation
fn Close(self, cancellable Cancellable) Result<bool, values.Fault>
```

##### `Descriptor`

Returns the socket of the connection, which stays owned by it.

```foundation
fn Descriptor(self) i32
```

##### `GetCertificate`

```foundation
fn GetCertificate(self) Certificate
```

##### `Handshake`

Agrees on the safe connection now; otherwise the first read or write does.

```foundation
fn Handshake(self, cancellable Cancellable) Result<bool, values.Fault>
```

##### `Input`

```foundation
fn Input(self) InputStream
```

##### `IsClosed`

```foundation
fn IsClosed(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `IsSecure`

```foundation
fn IsSecure(self) bool
```

##### `LocalAddress`

```foundation
fn LocalAddress(self) String
```

##### `LocalPort`

```foundation
fn LocalPort(self) i32
```

##### `OnAcceptCertificate`

Decides about a certificate that has something wrong, told by its flags. Without a rule it is refused.

```foundation
fn OnAcceptCertificate(self, $rule fn(Certificate, i32) bool) void
```

##### `Output`

```foundation
fn Output(self) OutputStream
```

##### `PeerCertificate`

Returns the certificate of the other side of a TLS connection.

```foundation
fn PeerCertificate(self) Certificate
```

##### `RemoteAddress`

```foundation
fn RemoteAddress(self) String
```

##### `RemotePort`

```foundation
fn RemotePort(self) i32
```

##### `RequirePeerCertificate`

Makes the server side of a safe connection ask for a certificate; the other side is judged like a server.

```foundation
fn RequirePeerCertificate(self) void
```

##### `Same`

```foundation
fn Same(self, other IOStream) bool
```

##### `SetAuthority`

Trusts this authority in place of those of the system.

```foundation
fn SetAuthority(self, authority Certificate) void
```

##### `SetCertificate`

Shows this certificate to the other side; it needs its private key.

```foundation
fn SetCertificate(self, certificate Certificate) void
```

##### `SetTimeout`

Limits how many seconds a read or a write may wait; 0 waits for ever.

```foundation
fn SetTimeout(self, seconds u32) void
```

### `InputStream`

Gives bytes. Reads pause a fiber and block elsewhere; lines can be read from every stream. Clones are the same
stream.

```foundation
struct InputStream
```

#### Methods

##### `Available`

Returns how many bytes can be read without waiting.

```foundation
fn Available(self) i64
```

##### `Clone`

```foundation
fn Clone(self) InputStream
```

##### `Close`

```foundation
fn Close(self, cancellable Cancellable) Result<bool, values.Fault>
```

##### `Descriptor`

Returns the descriptor under the stream, or -1.

```foundation
fn Descriptor(self) i32
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Read`

Fills the start of a buffer with what has arrived and returns the number of bytes, 0 at the end.

```foundation
fn Read(self, buffer values.Octets, cancellable Cancellable) Result<i64, values.Fault>
```

##### `ReadAll`

Fills a buffer unless the stream ends first, and tells how many bytes were read.

```foundation
fn ReadAll(self, buffer values.Octets, &count i64, cancellable Cancellable) Result<bool, values.Fault>
```

##### `ReadByte`

Returns one byte and fails at the end.

```foundation
fn ReadByte(self, cancellable Cancellable) Result<u8, values.Fault>
```

##### `ReadBytes`

Returns at most so many bytes, none at the end.

```foundation
fn ReadBytes(self, amount i32, cancellable Cancellable) Result<values.Octets, values.Fault>
```

##### `ReadExactly`

Returns so many bytes and fails when the stream ends first.

```foundation
fn ReadExactly(self, amount i32, cancellable Cancellable) Result<values.Octets, values.Fault>
```

##### `ReadLine`

Returns the next line without its end, or nothing at the end of the stream.

```foundation
fn ReadLine(self, cancellable Cancellable) Result<Option<String>, values.Fault>
```

##### `ReadPart`

Reads as Read does into a part of a buffer.

```foundation
fn ReadPart(self, buffer values.Octets, offset i32, amount i32, cancellable Cancellable) Result<i64, values.Fault>
```

##### `ReadToEnd`

Returns everything up to the end of the stream.

```foundation
fn ReadToEnd(self, cancellable Cancellable) Result<values.Octets, values.Fault>
```

##### `ReadUntil`

Returns the text up to one of the characters, which is taken from the stream too.

```foundation
fn ReadUntil(self, stops String, cancellable Cancellable) Result<Option<String>, values.Fault>
```

##### `ReadUpto`

Returns the text up to one of the characters, which stays in the stream.

```foundation
fn ReadUpto(self, stops String, cancellable Cancellable) Result<Option<String>, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other InputStream) bool
```

##### `Seek`

```foundation
fn Seek(self, offset i64, from SeekType) Result<i64, values.Fault>
```

##### `SetNewlineType`

```foundation
fn SetNewlineType(self, value Newline) void
```

##### `Skip`

```foundation
fn Skip(self, amount i64, cancellable Cancellable) Result<i64, values.Fault>
```

##### `Tell`

```foundation
fn Tell(self) i64
```

### `OutputStream`

Takes bytes. Writes pause a fiber and block elsewhere. Clones are the same stream.

```foundation
struct OutputStream
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) OutputStream
```

##### `Close`

```foundation
fn Close(self, cancellable Cancellable) Result<bool, values.Fault>
```

##### `DataSize`

Returns the number of bytes written to a stream in memory, also after they were taken.

```foundation
fn DataSize(self) i32
```

##### `Descriptor`

```foundation
fn Descriptor(self) i32
```

##### `Flush`

```foundation
fn Flush(self, cancellable Cancellable) Result<bool, values.Fault>
```

##### `IsClosed`

```foundation
fn IsClosed(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `PutByte`

```foundation
fn PutByte(self, value u8, cancellable Cancellable) Result<bool, values.Fault>
```

##### `PutString`

```foundation
fn PutString(self, value String, cancellable Cancellable) Result<bool, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other OutputStream) bool
```

##### `Seek`

```foundation
fn Seek(self, offset i64, from SeekType) Result<i64, values.Fault>
```

##### `Send`

Writes all the bytes.

```foundation
fn Send(self, data values.Octets, cancellable Cancellable) Result<bool, values.Fault>
```

##### `Splice`

Copies a stream to its end and returns the number of bytes.

```foundation
fn Splice(self, source InputStream, closeSource bool, closeTarget bool, cancellable Cancellable) Result<i64, values.Fault>
```

##### `StealData`

Takes the bytes written to a stream in memory.

```foundation
fn StealData(self) values.Octets
```

##### `Tell`

```foundation
fn Tell(self) i64
```

##### `Truncate`

```foundation
fn Truncate(self, size i64) Result<bool, values.Fault>
```

##### `Write`

Writes what the stream takes now and returns the number of bytes.

```foundation
fn Write(self, data values.Octets, cancellable Cancellable) Result<i64, values.Fault>
```

##### `WriteAll`

Writes all the bytes and tells how many went out.

```foundation
fn WriteAll(self, data values.Octets, &count i64, cancellable Cancellable) Result<bool, values.Fault>
```

##### `WritePart`

Writes as Write does from a part of the bytes.

```foundation
fn WritePart(self, data values.Octets, offset i32, amount i32, cancellable Cancellable) Result<i64, values.Fault>
```

### `Outputs`

What a finished program wrote.

```foundation
struct Outputs
```

#### Fields

##### `Output`

```foundation
Output values.Octets
```

##### `Errors`

```foundation
Errors values.Octets
```

### `SocketClient`

Opens connections, giving up after some seconds; 0 waits for ever.

```foundation
struct SocketClient
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) SocketClient
```

##### `Connect`

```foundation
fn Connect(self, address Address, cancellable Cancellable) Result<IOStream, values.Fault>
```

##### `ConnectToHost`

Connects to the first address of a host that answers.

```foundation
fn ConnectToHost(self, host String, port u16, cancellable Cancellable) Result<IOStream, values.Fault>
```

##### `ConnectUnix`

Connects to a socket of this computer by its path.

```foundation
fn ConnectUnix(self, path String, cancellable Cancellable) Result<IOStream, values.Fault>
```

##### `SetTimeout`

Sets after how many seconds a connection is given up; 0 waits for the system.

```foundation
fn SetTimeout(self, seconds u32) void
```

### `SocketListener`

Waits for connections. Clones are the same listener.

```foundation
struct SocketListener
```

#### Methods

##### `Accept`

Returns the next connection.

```foundation
fn Accept(self, cancellable Cancellable) Result<IOStream, values.Fault>
```

##### `Clone`

```foundation
fn Clone(self) SocketListener
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Port`

Returns the port it listens on.

```foundation
fn Port(self) i32
```

##### `Same`

```foundation
fn Same(self, other SocketListener) bool
```

##### `Serve`

Hands every connection to a function, each in work of its own, until the listener is stopped.

```foundation
fn Serve(self, $incoming fn(IOStream) void) void
```

##### `Stop`

Stops listening at once and frees the address.

```foundation
fn Stop(self) void
```

### `Subprocess`

A started program. It goes on when the last clone is dropped. Clones are the same program.

```foundation
struct Subprocess
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) Subprocess
```

##### `Communicate`

Writes the input, collects what the program writes and waits for its end.

```foundation
fn Communicate(self, input values.Octets, cancellable Cancellable) Result<Outputs, values.Fault>
```

##### `CommunicateUtf8`

Does what Communicate does with text; pipes that were not asked for give nothing.

```foundation
fn CommunicateUtf8(self, input Option<String>, &output Option<String>, &errors Option<String>, cancellable Cancellable) Result<bool, values.Fault>
```

##### `ExitStatus`

```foundation
fn ExitStatus(self) i32
```

##### `ForceExit`

```foundation
fn ForceExit(self) void
```

##### `Identifier`

Returns the process number as text, or nothing once the program ended.

```foundation
fn Identifier(self) Option<String>
```

##### `IfExited`

```foundation
fn IfExited(self) bool
```

##### `IfSignaled`

```foundation
fn IfSignaled(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other Subprocess) bool
```

##### `SendSignal`

```foundation
fn SendSignal(self, number i32) void
```

##### `StderrPipe`

```foundation
fn StderrPipe(self) InputStream
```

##### `StdinPipe`

```foundation
fn StdinPipe(self) OutputStream
```

##### `StdoutPipe`

```foundation
fn StdoutPipe(self) InputStream
```

##### `Successful`

Tells whether the program ended with code 0.

```foundation
fn Successful(self) bool
```

##### `TermSig`

```foundation
fn TermSig(self) i32
```

##### `Wait`

Waits until the program ended, pausing a fiber.

```foundation
fn Wait(self, cancellable Cancellable) Result<bool, values.Fault>
```

##### `WaitCheck`

Waits as Wait does and fails when the program did not end well.

```foundation
fn WaitCheck(self, cancellable Cancellable) Result<bool, values.Fault>
```

### `SubprocessLauncher`

Prepares how programs start. Clones are the same launcher.

```foundation
struct SubprocessLauncher
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) SubprocessLauncher
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other SubprocessLauncher) bool
```

##### `SetCwd`

```foundation
fn SetCwd(self, folder String) void
```

##### `SetDeathSignal`

Sends the started program a signal when this one ends.

```foundation
fn SetDeathSignal(self, number i32) void
```

##### `SetEnviron`

Replaces the whole environment by NAME=value entries.

```foundation
fn SetEnviron(self, entries cells.List<String>) void
```

##### `SetFlags`

```foundation
fn SetFlags(self, flags i32) void
```

##### `SetNice`

Starts the program with a lower priority.

```foundation
fn SetNice(self, amount i32) void
```

##### `SetOwnSession`

Starts the program in a session of its own.

```foundation
fn SetOwnSession(self) void
```

##### `SetStdoutFilePath`

```foundation
fn SetStdoutFilePath(self, path String) void
```

##### `Setenv`

```foundation
fn Setenv(self, name String, value String, overwrite bool) void
```

##### `Spawnv`

Starts a program given by its name and arguments.

```foundation
fn Spawnv(self, arguments cells.List<String>) Result<Subprocess, values.Fault>
```

##### `TakeFd`

Gives a descriptor of this program to the started one under another number.

```foundation
fn TakeFd(self, source i32, target i32) void
```

##### `Unsetenv`

```foundation
fn Unsetenv(self, name String) void
```

### `ZipSettings`

What a compressor needs: how the data is wrapped and how hard to press it, from 0 to 9 or -1.

```foundation
struct ZipSettings
```

#### Fields

##### `Format`

```foundation
Format ZipFormat
```

##### `Level`

```foundation
Level i32
```

## Enums

### `Newline`

How lines end: a line feed, a carriage return, both, or any of them.

```foundation
enum Newline
```

#### Variants

##### `Lf`

```foundation
Lf
```

##### `Cr`

```foundation
Cr
```

##### `CrLf`

```foundation
CrLf
```

##### `Any`

```foundation
Any
```

### `SeekType`

Where a position in a stream is counted from.

```foundation
enum SeekType
```

#### Variants

##### `Cur`

```foundation
Cur
```

##### `Set`

```foundation
Set
```

##### `End`

```foundation
End
```

### `ZipFormat`

How compressed data is wrapped.

```foundation
enum ZipFormat
```

#### Variants

##### `Zlib`

```foundation
Zlib
```

##### `Gzip`

```foundation
Gzip
```

##### `Raw`

```foundation
Raw
```

## Functions

### `AppendFile`

Opens a file to write at its end, making it when missing.

```foundation
fn AppendFile(path String) Result<OutputStream, values.Fault>
```

### `BadIdentity`

A flag of a certificate that belongs to another host.

```foundation
fn BadIdentity() i32
```

### `CertificateFromData`

Reads a certificate, with its chain and private key when they are there, from PEM text or DER bytes.

```foundation
fn CertificateFromData(data values.Octets) Result<Certificate, values.Fault>
```

### `CertificateFromFile`

```foundation
fn CertificateFromFile(path String) Result<Certificate, values.Fault>
```

### `CertificateFromPem`

```foundation
fn CertificateFromPem(pem String) Result<Certificate, values.Fault>
```

### `ConnectionFromDescriptor`

Makes a connection from an open socket, which is closed with it.

```foundation
fn ConnectionFromDescriptor(descriptor i32) IOStream
```

### `Crc32`

Returns the CRC-32 of the bytes, going on from the sum of those before them or from 0.

```foundation
fn Crc32(sum u32, data values.Octets) u32
```

### `CreateFile`

Makes a new file and fails when it exists.

```foundation
fn CreateFile(path String) Result<OutputStream, values.Fault>
```

### `DeflateOutput`

Compresses what is written into another stream, which is complete once this one is closed.

```foundation
fn DeflateOutput(target OutputStream, format ZipFormat, level i32) OutputStream
```

### `EditFile`

Opens a file to read and write it in place.

```foundation
fn EditFile(path String) Result<IOStream, values.Fault>
```

### `Expired`

```foundation
fn Expired() i32
```

### `FaultCode`

Returns the name of the error that stands for a system error number.

```foundation
fn FaultCode(code i32) String
```

### `FreePort`

Returns a port of this computer that nothing uses now.

```foundation
fn FreePort() Result<i32, values.Fault>
```

### `GenericError`

A flag of a certificate with any other fault.

```foundation
fn GenericError() i32
```

### `HostAddress`

```foundation
fn HostAddress(host String, port u16) Address
```

### `InflateInput`

Reads what a stream holds in compressed form.

```foundation
fn InflateInput(source InputStream, format ZipFormat) InputStream
```

### `InflateOutput`

Expands compressed bytes written into it and passes them to another stream; Close tells whether they were complete.

```foundation
fn InflateOutput(target OutputStream, format ZipFormat) OutputStream
```

### `InputFromDescriptor`

Reads from an open descriptor, which is closed with the stream when owned is set.

```foundation
fn InputFromDescriptor(descriptor i32, owned bool) InputStream
```

### `InputFromOctets`

Reads from bytes in memory.

```foundation
fn InputFromOctets(data values.Octets) InputStream
```

### `InputFromText`

```foundation
fn InputFromText(value String) InputStream
```

### `Insecure`

```foundation
fn Insecure() i32
```

### `ListenOn`

Listens on a port of one address, such as 127.0.0.1; port 0 takes a free one.

```foundation
fn ListenOn(address String, port u16) Result<SocketListener, values.Fault>
```

### `ListenOnPath`

Listens on a socket of this computer at a path.

```foundation
fn ListenOnPath(path String) Result<SocketListener, values.Fault>
```

### `ListenOnPort`

Listens on a port of every address; port 0 takes a free one.

```foundation
fn ListenOnPort(port u16) Result<SocketListener, values.Fault>
```

### `NewCancellable`

```foundation
fn NewCancellable() Cancellable
```

### `NewMemoryOutput`

Writes to memory; StealData gives the bytes.

```foundation
fn NewMemoryOutput() OutputStream
```

### `NewSelfSigned`

Makes a new key and a certificate for a name or address that it signs itself.

```foundation
fn NewSelfSigned(name String, days i32) Certificate
```

### `NewSocketClient`

```foundation
fn NewSocketClient() SocketClient
```

### `NewSubprocess`

Starts a program given by its name and arguments.

```foundation
fn NewSubprocess(arguments cells.List<String>, flags i32) Result<Subprocess, values.Fault>
```

### `NewSubprocessLauncher`

Makes a launcher with the environment of this program.

```foundation
fn NewSubprocessLauncher(flags i32) SubprocessLauncher
```

### `NoAddress`

```foundation
fn NoAddress() Address
```

### `NoCancellable`

Returns the missing cancellable, which never stops anything.

```foundation
fn NoCancellable() Cancellable
```

### `NoCertificate`

```foundation
fn NoCertificate() Certificate
```

### `NoIOStream`

```foundation
fn NoIOStream() IOStream
```

### `NoInputStream`

```foundation
fn NoInputStream() InputStream
```

### `NoOutputStream`

```foundation
fn NoOutputStream() OutputStream
```

### `NoSocketListener`

```foundation
fn NoSocketListener() SocketListener
```

### `NoSubprocess`

```foundation
fn NoSubprocess() Subprocess
```

### `NoSubprocessLauncher`

```foundation
fn NoSubprocessLauncher() SubprocessLauncher
```

### `NotActivated`

```foundation
fn NotActivated() i32
```

### `OpenFile`

Opens a file for reading.

```foundation
fn OpenFile(path String) Result<InputStream, values.Fault>
```

### `OutputToDescriptor`

Writes to an open descriptor, which is closed with the stream when owned is set.

```foundation
fn OutputToDescriptor(descriptor i32, owned bool) OutputStream
```

### `ReplaceFile`

Writes a file anew; the old one is there until the stream is closed.

```foundation
fn ReplaceFile(path String) Result<OutputStream, values.Fault>
```

### `ReplacePrivateFile`

Writes a file anew like ReplaceFile; a file that was not there is readable only to the person.

```foundation
fn ReplacePrivateFile(path String) Result<OutputStream, values.Fault>
```

### `Revoked`

```foundation
fn Revoked() i32
```

### `SecureClient`

Makes the client side of a safe connection on an open one, for the host whose certificate is expected.

```foundation
fn SecureClient(connection IOStream, host String) IOStream
```

### `SecureServer`

Makes the server side of a safe connection on an open one, with a certificate that has its private key.

```foundation
fn SecureServer(connection IOStream, certificate Certificate) IOStream
```

### `Settled`

Ends an operation as a task of GIO does: once its cancellable is cancelled the caller gets that error, also when the work was done or failed for another reason.

```foundation
fn Settled<T>(cancellable Cancellable, $result Result<T, values.Fault>) Result<T, values.Fault>
```

### `StderrMerge`

Sends the errors of the program where its output goes.

```foundation
fn StderrMerge() i32
```

### `StderrPipe`

```foundation
fn StderrPipe() i32
```

### `StderrSilence`

```foundation
fn StderrSilence() i32
```

### `StdinInherit`

```foundation
fn StdinInherit() i32
```

### `StdinPipe`

Gives the program a pipe to read from; without it or StdinInherit it reads nothing.

```foundation
fn StdinPipe() i32
```

### `StdoutPipe`

```foundation
fn StdoutPipe() i32
```

### `StdoutSilence`

```foundation
fn StdoutSilence() i32
```

### `UnixAddress`

```foundation
fn UnixAddress(path String) Address
```

### `UnknownCa`

A flag of a certificate that is not signed by a known authority.

```foundation
fn UnknownCa() i32
```
