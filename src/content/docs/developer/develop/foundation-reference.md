---
title: Foundation reference
description: The standard library and application packages of the Foundation SDK, and every package of the Foundation Registry with its latest version, platforms and licence.
sidebar:
  order: 41
---

Generated from the documentation of Foundation SDK 1.7.2 and from the catalog of the [Foundation Registry](https://github.com/mirkobrombin/foundation-registry) on 26 December 2026. Each module links to its full page in the SDK documentation; each registry package links to its public catalog record.

The language itself is described in the [language reference](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/language.md) and the compiler in the [compiler guide](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/compiler.md). The same reference ships inside the SDK, and `foundation-mcp` searches it for coding agents.

## Standard library

| Module | What it is |
| --- | --- |
| [`std.align`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/align.md) | `std.align` rounds unsigned integers to power-of-two boundaries while preserving their machine width. |
| [`std.bytes`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/bytes.md) | `std.bytes.Bytes` owns arbitrary binary data without weakening the UTF-8 invariant of `String`. |
| [`std.collections`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/collections.md) | `std.collections` contains dynamic collections implemented in Foundation source. |
| [`std.concurrent`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/concurrent.md) | `std.concurrent` defines the shared cancellation values used by tasks, IO, channels, and native adapters. |
| [`std.cpio`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/cpio.md) | `std.cpio` reads, writes, packs, and extracts the portable CPIO `newc` format. |
| [`std.desktop`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/desktop.md) | `std.desktop` captures the primary desktop as RGBA pixels and applies remote input where the host platform permits it. |
| [`std.env`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/env.md) | `std.env` reads the process environment through the portable runtime boundary. |
| [`std.errors`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/errors.md) | `std.errors` aggregates recoverable errors without erasing their payload type. |
| [`std.format`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/format.md) | `std.format` converts primitive values to owned Strings. |
| [`std.fs`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/fs.md) | `std.fs` is the bounded filesystem surface. |
| [`std.io`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/io.md) | `std.io` reads and writes process standard streams. |
| [`std.json`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/json.md) | `std.json` parses RFC 8259 values into mutable trees or read-only documents. |
| [`std.memory`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/memory.md) | `std.memory` gives unsafe code raw storage. |
| [`std.net`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/net.md) | `std.net` provides portable TCP streams, UDP datagrams, and local interface discovery. |
| [`std.parse`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/parse.md) | `std.parse` converts validated text to primitive values without locale-dependent behavior. |
| [`std.path`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/path.md) | `std.path` manipulates platform paths without exposing C macros or native path encodings. |
| [`std.pattern`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/pattern.md) | `std.pattern` provides a portable bounded matcher implemented in Foundation source. |
| [`std.platform`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/platform.md) | `std.platform` exposes the selected application platform without leaking compiler or C preprocessor conditions into application source. |
| [`std.process`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/process.md) | `std.process` starts child processes without passing arguments through a shell. |
| [`std.ring`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/ring.md) | `std.ring.Buffer<T>` is a bounded, non-thread-safe FIFO. |
| [`std.safemap`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/safemap.md) | `std.safemap` owns its storage in one Foundation task. |
| [`std.system`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/system.md) | `std.system` reports stable information about the current process host without exposing native platform APIs. |
| [`std.terminal`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/terminal.md) | `std.terminal` opens the process terminal in raw mode for interactive applications. |
| [`std.text`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/text.md) | `std.text` provides allocation-aware operations for immutable UTF-8 `String` values. |
| [`std.time`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/stdlib/time.md) | `std.time` separates wall-clock instants from monotonic elapsed-time measurement. |

## Application packages

These packages ship with the SDK.

| Package | What it is |
| --- | --- |
| [`foundation.adapters`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/adapters.md) | `foundation.adapters` provides a typed registry for named application adapters. |
| [`foundation.auth`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/auth.md) | `foundation.auth` signs explicit claims with HMAC-SHA256 and returns every recoverable failure as `Result`. |
| [`foundation.bind`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/bind.md) | `foundation.bind` converts named string values into concrete struct fields through generated Foundation source. |
| [`foundation.binding`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/binding.md) | `foundation.binding` is the shared part of a binding generator. |
| [`foundation.caching`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/caching.md) | `foundation.caching` provides typed local caches and byte-oriented distributed backends behind owner tasks. |
| [State machines](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/fsm.md) | Foundation state machines are closed value types declared with `state_machine`. |
| [`foundation.guard`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/guard.md) | `foundation.guard` derives authorization from typed resource metadata. |
| [`foundation.hooks`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/hooks.md) | `foundation.hooks` coordinates typed lifecycle work around a named action. |
| [`foundation.httpx`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/httpx.md) | `foundation.httpx` separates one-request transports from client policy. |
| [`foundation.lock`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/lock.md) | `foundation.lock` coordinates keyed in-process leases through one owner task. |
| [`foundation.logger`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/logger.md) | `foundation.logger` keeps severity, fields, trace identity, delivery, and shutdown policy visible. |
| [`foundation.metrics`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/metrics.md) | `foundation.metrics` supplies local counter, gauge, histogram, and timer values. |
| [`foundation.openapi`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/openapi.md) | `foundation.openapi` describes the public HTTP contract already accepted by the Foundation compiler. |
| [Runtime pipelines](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/pipeline.md) | Use a language `pipeline` declaration for a fixed transform chain. |
| [`foundation.pooling`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/pooling.md) | `foundation.pooling` reuses transferable owned values without global state or GC-defined retention. |
| [`foundation.resiliency`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/resiliency.md) | `foundation.resiliency.RateLimiter` is a token bucket driven by the monotonic clock. |
| [`foundation.scheduler`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/scheduler.md) | `foundation.scheduler` owns recurring and ad hoc tasks behind one actor. |
| [`foundation.secrets`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/secrets.md) | `foundation.secrets` keeps stored values as owned bytes across its storage and encryption boundaries. |
| [`foundation.serializer`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/serializer.md) | `foundation.serializer` derives typed JSON codecs from concrete structs. |
| [`foundation.tracing`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/tracing.md) | `foundation.tracing` keeps trace propagation visible in ordinary function signatures. |
| [`foundation.ui`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/ui.md) | `foundation.ui` defines the first-party interface for native application windows. |
| [`foundation.validation`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/validation.md) | `foundation.validation` replaces runtime struct tags and reflection with typed field attributes and a generated method on each concrete model. |
| [`foundation.web`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/web.md) | `foundation.web` is the typed HTTP boundary for Foundation applications. |
| [`foundation.worker`](https://github.com/mirkobrombin/foundation-lang/blob/v1.7.2/docs/framework/worker.md) | `foundation.worker` owns application work whose lifetime extends beyond the lexical scope that created it. |

## Registry packages

298 packages, each at its latest release that is not yanked. A project pins a release in `foundation.lock`, verified by its digest.

Registry records include deprecated and compatibility packages. They are not a recommendation for new apps. New Sinty apps use Foundation, SIT and libsinty.

| Package | Version | What it is | Platforms | Licence |
| --- | --- | --- | --- | --- |
| [`acme`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/acme/0.1.1.json) | 0.1.1 | Certificates from Let's Encrypt and other ACME authorities | linux, macos, windows | MIT OR Apache-2.0 |
| [`age`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/age/0.1.0.json) | 0.1.0 | Encrypted files in the format of age | linux, macos, windows | MIT OR Apache-2.0 |
| [`ahocorasick`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/ahocorasick/0.1.0.json) | 0.1.0 | Many words found in one pass over a text | linux, macos, windows | MIT OR Apache-2.0 |
| [`amqp`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/amqp/0.1.0.json) | 0.1.0 | A client for AMQP 0-9-1 and RabbitMQ for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`androidlog`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/androidlog/0.1.0.json) | 0.1.0 | Android log for Foundation programs | linux | MIT OR Apache-2.0 |
| [`asn1`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/asn1/0.1.0.json) | 0.1.0 | Read and write ASN.1 in DER and read BER | linux, macos, windows | MIT OR Apache-2.0 |
| [`avro`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/avro/0.1.0.json) | 0.1.0 | Avro values and files, read and written with schemas | linux, macos, windows | MIT OR Apache-2.0 |
| [`basex`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/basex/0.1.0.json) | 0.1.0 | Base64, Base32, Base58, Ascii85 and their relatives | linux, macos, windows | MIT OR Apache-2.0 |
| [`bech32`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/bech32/0.1.0.json) | 0.1.0 | Bech32 and Bech32m texts, as addresses and keys use them | linux, macos, windows | MIT OR Apache-2.0 |
| [`bigint`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/bigint/0.1.0.json) | 0.1.0 | Whole numbers of any size | linux, macos, windows | MIT OR Apache-2.0 |
| [`binder`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/binder/0.1.5.json) | 0.1.5 | Android binder IPC for Foundation programs on Linux. | linux | MIT OR Apache-2.0 |
| [`bitio`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/bitio/0.1.0.json) | 0.1.0 | Reads and writes single bits in both orders | linux, macos, windows | MIT OR Apache-2.0 |
| [`bitops`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/bitops/0.1.2.json) | 0.1.2 | Wrapping and wide arithmetic, rotations and bit counts for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`bitset`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/bitset/0.1.0.json) | 0.1.0 | Sets of numbers, plain and as Roaring bitmaps | linux, macos, windows | MIT OR Apache-2.0 |
| [`blake2`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/blake2/0.1.0.json) | 0.1.0 | BLAKE2b and BLAKE2s digests, with keys, salts and marks | linux, macos, windows | MIT OR Apache-2.0 |
| [`blake3`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/blake3/0.1.1.json) | 0.1.1 | The BLAKE3 hash, with keys and any size | linux, macos, windows | MIT OR Apache-2.0 |
| [`bootkit`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/bootkit/0.1.0.json) | 0.1.0 | What a Sinty OS machine needs to boot: signed release manifests, verity, slots, partitions and the loader | linux | GPL-3.0-only |
| [`brotli`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/brotli/0.1.0.json) | 0.1.0 | Brotli compression, as browsers read it | linux, macos, windows | MIT OR Apache-2.0 |
| [`busservice`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/busservice/0.1.19.json) | 0.1.19 | Writable descriptors in the bus loop | linux | MIT OR Apache-2.0 |
| [`cast`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/cast/0.1.0.json) | 0.1.0 | Cast channel messages and Cast Streaming video: framing, OFFER and ANSWER, encrypted RTP, RTCP feedback | linux, macos, windows | MIT OR Apache-2.0 |
| [`cbor`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/cbor/0.1.1.json) | 0.1.1 | Read and write CBOR in its deterministic form | linux, macos, windows | MIT OR Apache-2.0 |
| [`charset`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/charset/0.1.0.json) | 0.1.0 | Reads and writes the character sets of the Encoding Standard for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`cli`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/cli/0.1.0.json) | 0.1.0 | Command lines with commands, help and completion | linux, macos, windows | MIT OR Apache-2.0 |
| [`clickhouse`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/clickhouse/0.1.0.json) | 0.1.0 | A client for ClickHouse over HTTP | linux, macos, windows | MIT OR Apache-2.0 |
| [`compress`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/compress/0.1.1.json) | 0.1.1 | Decompression of xz, Zstandard and bzip2 streams | linux, macos, windows | MIT OR Apache-2.0 |
| [`cookies`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/cookies/0.1.0.json) | 0.1.0 | Cookies for servers and clients | linux, macos, windows | MIT OR Apache-2.0 |
| [`crc`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/crc/0.1.0.json) | 0.1.0 | Redundancy checks from 8 to 64 bits and Adler-32 | linux, macos, windows | MIT OR Apache-2.0 |
| [`crew`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/crew/0.1.2.json) | 0.1.2 | Workers that share their jobs for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`crypto`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/crypto/0.1.6.json) | 0.1.6 | MD5 for protocols and devices that require it | linux, macos, windows | MIT OR Apache-2.0 |
| [`csrf`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/csrf/0.1.0.json) | 0.1.0 | Protection from requests that other sites forge | linux, macos, windows | MIT OR Apache-2.0 |
| [`csv`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/csv/0.1.1.json) | 0.1.1 | Comma-separated values, read as they arrive | linux, macos, windows | MIT OR Apache-2.0 |
| [`datetime`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/datetime/0.1.0.json) | 0.1.0 | Dates, times and their usual written forms | linux, macos, windows | MIT OR Apache-2.0 |
| [`dbus`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/dbus/0.1.9.json) | 0.1.9 | D-Bus protocol and Unix file descriptor passing for Foundation | linux, macos, windows | MIT OR Apache-2.0 |
| [`decimal`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/decimal/0.1.0.json) | 0.1.0 | Exact decimal numbers with rounding | linux, macos, windows | MIT OR Apache-2.0 |
| [`diff`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/diff/0.1.1.json) | 0.1.1 | Compare, patch and merge texts | linux, macos, windows | MIT OR Apache-2.0 |
| [`dirwatch`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/dirwatch/0.1.1.json) | 0.1.1 | A directory watcher for Foundation programs that wait on many things. | linux | MIT OR Apache-2.0 |
| [`dkim`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/dkim/0.1.0.json) | 0.1.0 | Signs mail for a domain and checks who signed it | linux, macos, windows | MIT OR Apache-2.0 |
| [`dns`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/dns/0.1.0.json) | 0.1.0 | DNS messages and a resolver over UDP, TCP and TLS | linux, macos, windows | MIT OR Apache-2.0 |
| [`docker`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/docker/0.1.0.json) | 0.1.0 | A client for Docker and Podman | linux, macos, windows | MIT OR Apache-2.0 |
| [`dotenv`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/dotenv/0.1.0.json) | 0.1.0 | Read and write .env files as the shell does | linux, macos, windows | MIT OR Apache-2.0 |
| [`download`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/download/0.1.5.json) | 0.1.5 | Resumable HTTPS downloads for Foundation programs on Linux. | linux | MIT OR Apache-2.0 |
| [`drm`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/drm/0.2.1.json) | 0.2.1 | Linux DRM/KMS display access for Foundation programs | linux | MIT OR Apache-2.0 |
| [`dtls`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/dtls/0.1.0.json) | 0.1.0 | DTLS 1.2 server for DTLS-SRTP | linux | MIT OR Apache-2.0 |
| [`ed25519`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/ed25519/0.1.0.json) | 0.1.0 | Ed25519 signature verification and SHA-512 for Foundation. | linux, macos, windows | MIT OR Apache-2.0 |
| [`entities`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/entities/0.1.0.json) | 0.1.0 | Character references of web pages such as &eacute;, read and written as browsers do | linux, macos, windows | MIT OR Apache-2.0 |
| [`fakeserver`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/fakeserver/0.1.1.json) | 0.1.1 | Servers for tests that follow a script for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`fetch`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/fetch/0.1.2.json) | 0.1.2 | HTTP client that keeps connections and streams bodies | linux, macos, windows | MIT OR Apache-2.0 |
| [`fido2`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/fido2/0.1.1.json) | 0.1.1 | FIDO2 security keys over hidraw: CTAP2 client with hmac-secret and PIN protocols 1 and 2. | linux | MIT OR Apache-2.0 |
| [`filetype`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/filetype/0.1.0.json) | 0.1.0 | The type of a file by its name and its first bytes | linux, macos, windows | MIT OR Apache-2.0 |
| [`flags`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/flags/0.1.0.json) | 0.1.0 | Command line flags read as Go's flag package reads them. | linux, macos, windows | MIT OR Apache-2.0 |
| [`flate`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/flate/0.1.1.json) | 0.1.1 | Deflate compression and CRC-32 through zlib | linux, macos, windows | MIT OR Apache-2.0 |
| [`foundation.build`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/foundation.build/0.1.1.json) | 0.1.1 | Build, test, install, and publish Foundation projects. | linux, macos, windows | MIT OR Apache-2.0 |
| [`foundation.registry`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/foundation.registry/0.1.0.json) | 0.1.0 | Run a verified package registry on your own infrastructure. | linux, macos, windows | MIT OR Apache-2.0 |
| [`git`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/git/0.1.0.json) | 0.1.0 | Git repositories, read and written without the program | linux, macos, windows | MIT OR Apache-2.0 |
| [`glob`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/glob/0.1.0.json) | 0.1.0 | Patterns such as src/**/*.fn for paths and files | linux, macos, windows | MIT OR Apache-2.0 |
| [`gofiles`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/gofiles/0.1.3.json) | 0.1.3 | Go os file semantics for Foundation programs | linux | MIT OR Apache-2.0 |
| [`gojson`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/gojson/0.1.0.json) | 0.1.0 | JSON read and written as Go's encoding/json does: same bytes, same decoding rules, same errors | linux, macos, windows | MIT OR Apache-2.0 |
| [`grpc`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/grpc/0.1.0.json) | 0.1.0 | A gRPC client and server with streams, deadlines and metadata | linux, macos, windows | MIT OR Apache-2.0 |
| [`gvariant`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/gvariant/0.1.0.json) | 0.1.0 | GVariant values for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`gvdb`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/gvdb/0.1.0.json) | 0.1.0 | Read GVDB files from Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`heap`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/heap/0.1.0.json) | 0.1.0 | A priority queue whose values can move or leave early | linux, macos, windows | MIT OR Apache-2.0 |
| [`hpack`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/hpack/0.1.0.json) | 0.1.0 | HPACK, the small headers of HTTP/2 | linux, macos, windows | MIT OR Apache-2.0 |
| [`html`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/html/0.1.0.json) | 0.1.0 | HTML for Foundation programs: browser-grade reading, CSS selectors and safe cleaning | linux, macos, windows | MIT OR Apache-2.0 |
| [`http2`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/http2/0.1.2.json) | 0.1.2 | An HTTP/2 client and server with streams in both directions | linux, macos, windows | MIT OR Apache-2.0 |
| [`huffman`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/huffman/0.1.1.json) | 0.1.1 | Best prefix codes with a limit, and fast decoders | linux, macos, windows | MIT OR Apache-2.0 |
| [`human`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/human/0.1.0.json) | 0.1.0 | Durations, sizes and numbers as people write them | linux, macos, windows | MIT OR Apache-2.0 |
| [`i18n`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/i18n/0.1.0.json) | 0.1.0 | Numbers, money, dates and messages in 115 languages | linux, macos, windows | MIT OR Apache-2.0 |
| [`ical`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/ical/0.1.0.json) | 0.1.0 | Calendars and address cards: iCalendar, vCard and recurring events | linux, macos, windows | MIT OR Apache-2.0 |
| [`idna`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/idna/0.1.0.json) | 0.1.0 | Domain names in all scripts, after UTS 46 | linux, macos, windows | MIT OR Apache-2.0 |
| [`ids`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/ids/0.1.0.json) | 0.1.0 | ULID, KSUID, TypeID, Snowflake and NanoID identifiers | linux, macos, windows | MIT OR Apache-2.0 |
| [`image`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/image/0.1.0.json) | 0.1.0 | Reads, changes and writes PNG, JPEG, GIF and BMP images | linux, macos, windows | MIT OR Apache-2.0 |
| [`imap`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/imap/0.1.0.json) | 0.1.0 | Reads and sorts mail on an IMAP server for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`ip`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/ip/0.1.0.json) | 0.1.0 | IPv4 and IPv6 addresses and networks | linux, macos, windows | MIT OR Apache-2.0 |
| [`jose`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/jose/0.1.0.json) | 0.1.0 | Tokens and keys in JSON: JWT, JWS, JWE and JWK | linux, macos, windows | MIT OR Apache-2.0 |
| [`jsonpatch`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/jsonpatch/0.1.0.json) | 0.1.0 | JSON Patch and JSON Merge Patch, with differences | linux, macos, windows | MIT OR Apache-2.0 |
| [`jsonpath`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/jsonpath/0.1.0.json) | 0.1.0 | JSONPath queries after RFC 9535 | linux, macos, windows | MIT OR Apache-2.0 |
| [`jsonschema`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/jsonschema/0.1.0.json) | 0.1.0 | JSON Schema 2020-12 for checking documents | linux, macos, windows | MIT OR Apache-2.0 |
| [`jsontree`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/jsontree/0.1.2.json) | 0.1.2 | JSON documents that are searched by path | linux, macos, windows | MIT OR Apache-2.0 |
| [`kafka`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/kafka/0.1.0.json) | 0.1.0 | A client for Apache Kafka with groups and compression | linux, macos, windows | MIT OR Apache-2.0 |
| [`kdf`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/kdf/0.1.0.json) | 0.1.0 | Keys from passwords and shared secrets with PBKDF2 and HKDF for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`keeper`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/keeper/0.1.2.json) | 0.1.2 | Keeps one connection alive that many tasks share, for Foundation protocols for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`keyfile`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/keyfile/0.1.1.json) | 0.1.1 | Key files for Foundation programs, read and written as GLib does | linux, macos, windows | MIT OR Apache-2.0 |
| [`ldap`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/ldap/0.1.0.json) | 0.1.0 | A client for directories such as OpenLDAP and Active Directory | linux, macos, windows | MIT OR Apache-2.0 |
| [`linux`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/linux/0.2.20.json) | 0.2.20 | Linux system interfaces for Foundation | linux | MIT OR Apache-2.0 |
| [`lz4`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/lz4/0.1.0.json) | 0.1.0 | LZ4 frames and blocks | linux, macos, windows | MIT OR Apache-2.0 |
| [`lz77`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/lz77/0.1.0.json) | 0.1.0 | Finds what repeats in data, for packing it | linux, macos, windows | MIT OR Apache-2.0 |
| [`markdown`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/markdown/0.1.0.json) | 0.1.0 | Markdown to HTML as CommonMark and GitHub have it, with a tree to read and change, safe for texts of strangers | linux, macos, windows | MIT OR Apache-2.0 |
| [`math`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/math/0.1.0.json) | 0.1.0 | Trigonometry, powers and special functions of real numbers | linux, macos, windows | MIT OR Apache-2.0 |
| [`matrix`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/matrix/0.1.0.json) | 0.1.0 | Matrices, linear equations and least squares | linux, macos, windows | MIT OR Apache-2.0 |
| [`md5`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/md5/0.1.0.json) | 0.1.0 | The MD5 digest for Foundation programs that speak older protocols | linux, macos, windows | MIT OR Apache-2.0 |
| [`mdns`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/mdns/0.1.1.json) | 0.1.1 | Queries ask for a unicast answer | linux, macos, windows | MIT OR Apache-2.0 |
| [`mime`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/mime/0.1.0.json) | 0.1.0 | Reads and writes mail messages for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`minisign`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/minisign/0.1.0.json) | 0.1.0 | Signatures of files in the format of minisign | linux, macos, windows | MIT OR Apache-2.0 |
| [`mpegts`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/mpegts/0.1.0.json) | 0.1.0 | MPEG transport stream writer for H.264 video | linux, macos, windows | MIT OR Apache-2.0 |
| [`mqtt`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/mqtt/0.1.2.json) | 0.1.2 | A client for MQTT 5 and 3.1.1 that keeps its connection for Foundation programs for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`msgpack`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/msgpack/0.1.0.json) | 0.1.0 | Read and write MessagePack | linux, macos, windows | MIT OR Apache-2.0 |
| [`multipart`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/multipart/0.1.0.json) | 0.1.0 | Forms with files for requests | linux, macos, windows | MIT OR Apache-2.0 |
| [`mysql`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/mysql/0.1.0.json) | 0.1.0 | A client for MySQL and MariaDB with transactions and prepared statements for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`nats`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/nats/0.1.0.json) | 0.1.0 | A client for NATS and JetStream for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`netkind`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/netkind/0.1.0.json) | 0.1.0 | Kind of network of a Sinty device | linux, macos, windows | MIT OR Apache-2.0 |
| [`ntp`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/ntp/0.1.0.json) | 0.1.0 | The right time from time servers | linux, macos, windows | MIT OR Apache-2.0 |
| [`oauth2`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/oauth2/0.1.0.json) | 0.1.0 | An OAuth 2 client for logins, devices and services | linux, macos, windows | MIT OR Apache-2.0 |
| [`octets`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/octets/0.1.5.json) | 0.1.5 | Growing bytes, numbers in either order and a safe reader for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`oidc`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/oidc/0.1.0.json) | 0.1.0 | Logins with OpenID Connect, with all proofs checked | linux, macos, windows | MIT OR Apache-2.0 |
| [`ordmap`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/ordmap/0.1.0.json) | 0.1.0 | Maps whose keys stay in order | linux, macos, windows | MIT OR Apache-2.0 |
| [`orm`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/orm/0.1.0.json) | 0.1.0 | An ORM for Foundation with typed queries, change tracking, and code-first migrations | linux, macos, windows | MIT |
| [`orm.cmemory`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/orm.cmemory/0.1.0.json) | 0.1.0 | Buffers passed between the ORM adapters and C libraries | linux, macos, windows | MIT |
| [`orm.mongodb`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/orm.mongodb/0.1.0.json) | 0.1.0 | MongoDB provider for orm | linux, macos, windows | MIT |
| [`orm.odbc`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/orm.odbc/0.1.0.json) | 0.1.0 | ODBC provider for orm, with SQL Server and MariaDB | linux, macos, windows | MIT |
| [`orm.postgresql`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/orm.postgresql/0.1.0.json) | 0.1.0 | PostgreSQL provider for orm | linux, macos, windows | MIT |
| [`orm.sqlite`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/orm.sqlite/0.1.0.json) | 0.1.0 | SQLite provider for orm | linux, macos, windows | MIT |
| [`orm.tooling`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/orm.tooling/0.1.0.json) | 0.1.0 | Migration, update and seed commands for orm models | linux, macos, windows | MIT |
| [`otp`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/otp/0.1.1.json) | 0.1.1 | Codes of one use for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`pam`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/pam/0.2.0.json) | 0.2.0 | PAM modules and login transactions for Foundation programs on Linux. | linux | MIT OR Apache-2.0 |
| [`password`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/password/0.1.0.json) | 0.1.0 | Passwords hashed with Argon2id | linux, macos, windows | MIT OR Apache-2.0 |
| [`pem`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/pem/0.1.0.json) | 0.1.0 | Keys and certificates as PEM texts | linux, macos, windows | MIT OR Apache-2.0 |
| [`pixels`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/pixels/0.1.2.json) | 0.1.2 | Pixel surfaces, tile diffs, red and blue swap and cropping for screen sharing | linux, macos, windows | MIT OR Apache-2.0 |
| [`postgres`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/postgres/0.1.0.json) | 0.1.0 | A client for PostgreSQL with transactions, COPY and notifications for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`protobuf`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/protobuf/0.1.1.json) | 0.1.1 | Protocol Buffers wire format: write and read messages field by field | linux, macos, windows | MIT OR Apache-2.0 |
| [`pubkey`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/pubkey/0.1.1.json) | 0.1.1 | RSA, ECDSA and Ed25519 keys | linux, macos, windows | MIT OR Apache-2.0 |
| [`publicsuffix`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/publicsuffix/0.1.0.json) | 0.1.0 | The public suffix list: where a site starts in a name | linux, macos, windows | MIT OR Apache-2.0 |
| [`pulse`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/pulse/0.1.1.json) | 0.1.1 | PulseAudio native protocol client for Foundation programs | linux | MIT OR Apache-2.0 |
| [`qrcode`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/qrcode/0.1.0.json) | 0.1.0 | QR codes as images or in a terminal | linux, macos, windows | MIT OR Apache-2.0 |
| [`rand`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/rand/0.1.0.json) | 0.1.0 | Random numbers from a seed, with distributions | linux, macos, windows | MIT OR Apache-2.0 |
| [`reals`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/reals/0.1.5.json) | 0.1.5 | Arithmetic and text for real numbers | linux, macos, windows | MIT OR Apache-2.0 |
| [`recoverycode`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/recoverycode/0.1.0.json) | 0.1.0 | Sinty Desktop recovery codes | linux, macos, windows | MIT OR Apache-2.0 |
| [`redis`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/redis/0.1.2.json) | 0.1.2 | A client for Redis servers with pipelines, transactions and subscriptions for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`regex`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/regex/0.1.2.json) | 0.1.2 | Regular expressions that always take linear time | linux, macos, windows | MIT OR Apache-2.0 |
| [`rows`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/rows/0.1.1.json) | 0.1.1 | Values, rows and tables of databases for Foundation programs for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`rtp`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/rtp/0.1.1.json) | 0.1.1 | RTP packets for H.264 and MPEG transport streams, and RTCP sender reports and feedback | linux, macos, windows | MIT OR Apache-2.0 |
| [`s3`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/s3/0.1.0.json) | 0.1.0 | Client for S3 object storage such as R2, Garage and Amazon S3 | linux, macos, windows | MIT OR Apache-2.0 |
| [`sandbox`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sandbox/0.1.2.json) | 0.1.2 | Set PWD to the starting directory as bubblewrap does | linux | MIT OR Apache-2.0 |
| [`sasl`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sasl/0.1.0.json) | 0.1.0 | Logs in with SASL for Foundation programs that speak mail, directory and broker protocols | linux, macos, windows | MIT OR Apache-2.0 |
| [`scram`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/scram/0.1.1.json) | 0.1.1 | Logins that never send the password: SCRAM for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`scrypt`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/scrypt/0.1.0.json) | 0.1.0 | The scrypt function: keys made of passwords | linux, macos, windows | MIT OR Apache-2.0 |
| [`seal`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/seal/0.1.0.json) | 0.1.0 | Signed and encrypted texts that expire | linux, macos, windows | MIT OR Apache-2.0 |
| [`sealedlog`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sealedlog/0.1.2.json) | 0.1.2 | Writes events into the sealed log of an Atom Loops machine, for Foundation programs. | linux | MIT OR Apache-2.0 |
| [`search`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/search/0.1.0.json) | 0.1.0 | Full text search in memory | linux, macos, windows | MIT OR Apache-2.0 |
| [`semver`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/semver/0.1.0.json) | 0.1.0 | Semantic versions and the ranges npm uses | linux, macos, windows | MIT OR Apache-2.0 |
| [`sessions`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sessions/0.1.0.json) | 0.1.0 | Sessions of the people who use a server | linux, macos, windows | MIT OR Apache-2.0 |
| [`sftp`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sftp/0.1.0.json) | 0.1.0 | An SFTP client for files on servers | linux, macos, windows | MIT OR Apache-2.0 |
| [`sha1`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sha1/0.1.0.json) | 0.1.0 | The SHA-1 digest for Foundation programs that speak older protocols | linux, macos, windows | MIT OR Apache-2.0 |
| [`sha2`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sha2/0.1.1.json) | 0.1.1 | SHA-2 digests and HMAC | linux, macos, windows | MIT OR Apache-2.0 |
| [`sha3`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sha3/0.1.0.json) | 0.1.0 | SHA-3, SHAKE and Keccak-256 digests | linux, macos, windows | MIT OR Apache-2.0 |
| [`sinty`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty/0.2.6.json) | 0.2.6 | Runtime, windows, dialogs, widgets, motion, theme, D-Bus and settings | linux | LGPL-2.1-or-later |
| [`sinty.accounts`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.accounts/0.1.3.json) | 0.1.3 | The accounts service of Sinty Desktop: the org.freedesktop.Accounts objects over the user database | linux | MIT OR Apache-2.0 |
| [`sinty.accountweb`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.accountweb/0.1.0.json) | 0.1.0 | Web requests signed with an online account, WebDAV and uploads | linux | LGPL-2.1-or-later |
| [`sinty.appcore`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.appcore/0.1.1.json) | 0.1.1 | Settings, variants, addresses, HTTP sessions and local servers, bus calls, clipboard and file choices for applications | linux | LGPL-2.1-or-later |
| [`sinty.assets`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.assets/0.1.0.json) | 0.1.0 | The shared library of brand colors, styles and pictures used by the creative apps | linux | LGPL-2.1-or-later |
| [`sinty.cells`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.cells/0.1.0.json) | 0.1.0 | Shared mutable values, lists, maps, signals and texts | linux, macos, windows | LGPL-2.1-or-later |
| [`sinty.chartdoc`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.chartdoc/0.1.0.json) | 0.1.0 | Charts as document elements, with their files and painter | linux | LGPL-2.1-or-later |
| [`sinty.charts`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.charts/0.2.0.json) | 0.2.0 | Trend lines and statistics for charts | linux | LGPL-2.1-or-later |
| [`sinty.cloud`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.cloud/0.1.0.json) | 0.1.0 | Cloud drives for apps: provider drives and drives made by the program | linux | LGPL-2.1-or-later |
| [`sinty.collab`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.collab/0.1.1.json) | 0.1.1 | Shared documents, texts, records and sessions with other people as shared handles | linux | LGPL-2.1-or-later |
| [`sinty.collections`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.collections/0.1.3.json) | 0.1.3 | Native-backed numeric and byte vectors | linux, macos, windows | LGPL-2.1-or-later |
| [`sinty.disks`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.disks/0.1.0.json) | 0.1.0 | Drives, partitions and volumes of UDisks2 as shared handles, with their properties and calls | linux | LGPL-2.1-or-later |
| [`sinty.draw`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.draw/0.1.0.json) | 0.1.0 | Diagram and vector drawing engine: shapes, routes, SVG, Visio and PDF documents | linux | GPL-3.0-only |
| [`sinty.drawing`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.drawing/0.1.0.json) | 0.1.0 | Pictures, patterns, fonts and text layouts shared by the creative apps | linux | LGPL-2.1-or-later |
| [`sinty.equations`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.equations/0.2.0.json) | 0.2.0 | Equation parsing, numbering and speech | linux | LGPL-2.1-or-later |
| [`sinty.fibercore`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.fibercore/0.1.1.json) | 0.1.1 | Work with a stack of its own that pauses and goes on, without a main loop | linux | LGPL-2.1-or-later |
| [`sinty.fibers`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.fibers/0.1.1.json) | 0.1.1 | Pausable work on the interface thread: waits, sleeps, answers and worker jobs | linux | LGPL-2.1-or-later |
| [`sinty.i18n`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.i18n/0.1.7.json) | 0.1.7 | Translated strings and placeholders | linux | LGPL-2.1-or-later |
| [`sinty.identity`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.identity/0.1.0.json) | 0.1.0 | Sinty Desktop identity sign-in messages | linux, macos, windows | GPL-3.0-only |
| [`sinty.imaging`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.imaging/0.2.3.json) | 0.2.3 | Image processing, one thread per processor | linux | LGPL-2.1-or-later |
| [`sinty.iride`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.iride/0.1.0.json) | 0.1.0 | Iride icon format: reader, motion compositor and writer over caller-owned buffers | linux, macos, windows | GPL-3.0-only |
| [`sinty.iride.data`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.iride.data/0.1.0.json) | 0.1.0 | Iride icon format over owned bytes: looks, motion frames and tinting for hosted programs | linux, macos, windows | GPL-3.0-only |
| [`sinty.iride.native`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.iride.native/0.1.0.json) | 0.1.0 | Native Iride icon animation bindings | linux | LGPL-2.1-or-later |
| [`sinty.json`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.json/0.1.5.json) | 0.1.5 | JSON values read and written the way json-glib reads and writes them | linux | LGPL-2.1-or-later |
| [`sinty.jsondoc`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.jsondoc/0.1.1.json) | 0.1.1 | JSON documents, objects and arrays as shared handles | linux | LGPL-2.1-or-later |
| [`sinty.keychain`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.keychain/0.2.0.json) | 0.2.0 | Secrets through the Secret Service | linux | LGPL-2.1-or-later |
| [`sinty.keyframes`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.keyframes/0.1.0.json) | 0.1.0 | Values animated by keyframes | linux | LGPL-2.1-or-later |
| [`sinty.led`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.led/0.2.0.json) | 0.2.0 | LED matrices: devices, fonts and scenes | linux | LGPL-2.1-or-later |
| [`sinty.live`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.live/0.1.2.json) | 0.1.2 | Live editing sessions between people on a network, through a cloud folder or nearby | linux | LGPL-2.1-or-later |
| [`sinty.markup`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.markup/0.2.0.json) | 0.2.0 | Image markup editor: shapes, text, redaction and crop | linux | LGPL-2.1-or-later |
| [`sinty.mathobjects`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.mathobjects/0.1.0.json) | 0.1.0 | Equations as document objects, with autocorrection and a gallery | linux | LGPL-2.1-or-later |
| [`sinty.media`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.media/0.2.1.json) | 0.2.1 | Audio and video playback through GStreamer, with a player view | linux | LGPL-2.1-or-later |
| [`sinty.mediasources`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.mediasources/0.1.0.json) | 0.1.0 | Media sources, linked accounts and lyrics | linux | LGPL-2.1-or-later |
| [`sinty.messaging`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.messaging/0.1.0.json) | 0.1.0 | Conversations, channels and the providers behind them | linux | LGPL-2.1-or-later |
| [`sinty.network`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.network/0.2.0.json) | 0.2.0 | Network connections, their profiles and Wi-Fi credentials | linux | LGPL-2.1-or-later |
| [`sinty.numeric`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.numeric/0.1.5.json) | 0.1.5 | Numeric helpers and processor count | linux, macos, windows | LGPL-2.1-or-later |
| [`sinty.parental`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.parental/0.2.0.json) | 0.2.0 | Screen time limits, usage and their storage | linux | LGPL-2.1-or-later |
| [`sinty.pdf`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.pdf/0.2.4.json) | 0.2.4 | PDF reading, writing, signing, redaction and archival conversion | linux | LGPL-2.1-or-later |
| [`sinty.pdfengine`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.pdfengine/0.1.1.json) | 0.1.1 | PDF documents, pages, forms, annotations and signatures as shared handles over `sinty.pdf` | linux | LGPL-2.1-or-later |
| [`sinty.pdfpreview`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.pdfpreview/0.1.0.json) | 0.1.0 | The first page of a PDF document as an icon | linux | LGPL-2.1-or-later |
| [`sinty.platform`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.platform/0.1.0.json) | 0.1.0 | Files, folders, dates, checksums and environment | linux | LGPL-2.1-or-later |
| [`sinty.plugins`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.plugins/0.3.0.json) | 0.3.0 | The signed plugin catalog and per-app plugin folders | linux | LGPL-2.1-or-later |
| [`sinty.poppler`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.poppler/0.1.0.json) | 0.1.0 | PDF pages drawn, searched and selected with poppler-glib | linux | LGPL-2.1-or-later |
| [`sinty.print`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.print/0.2.0.json) | 0.2.0 | Printing over IPP: printers, options, media sizes and jobs | linux | LGPL-2.1-or-later |
| [`sinty.printing`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.printing/0.1.2.json) | 0.1.2 | Print dialog and jobs that a program draws page by page | linux | LGPL-2.1-or-later |
| [`sinty.qr`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.qr/0.2.0.json) | 0.2.0 | QR code encoding and drawing | linux | LGPL-2.1-or-later |
| [`sinty.rasters`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.rasters/0.1.1.json) | 0.1.1 | Raster pictures: buffers, blending, filters and color profiles | linux | LGPL-2.1-or-later |
| [`sinty.remote`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.remote/0.2.0.json) | 0.2.0 | Windows of guest machines: display, input and packages | linux | LGPL-2.1-or-later |
| [`sinty.remotedesktop`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.remotedesktop/0.1.0.json) | 0.1.0 | Remote desktop sessions over RFB | linux | LGPL-2.1-or-later |
| [`sinty.samples`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.samples/0.1.0.json) | 0.1.0 | Native-backed vectors of samples | linux, macos, windows | LGPL-2.1-or-later |
| [`sinty.scan`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.scan/0.1.0.json) | 0.1.0 | Text read by position, for parsers | linux | LGPL-2.1-or-later |
| [`sinty.scene`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.scene/0.1.0.json) | 0.1.0 | 3D scenes and the view that draws them | linux | LGPL-2.1-or-later |
| [`sinty.services`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.services/0.2.6.json) | 0.2.6 | Clients for system services: power, audio, network, time, colour profiles | linux | LGPL-2.1-or-later |
| [`sinty.shapes`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.shapes/0.1.2.json) | 0.1.2 | Vector paths, boolean operations and offsets | linux | LGPL-2.1-or-later |
| [`sinty.sharinghost`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.sharinghost/0.1.0.json) | 0.1.0 | Screen and media sharing over HTTP | linux | LGPL-2.1-or-later |
| [`sinty.shellplugins`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.shellplugins/0.1.1.json) | 0.1.1 | Plugins of the shell: dock, quick settings and settings pages | linux | LGPL-2.1-or-later |
| [`sinty.sounds`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.sounds/0.1.0.json) | 0.1.0 | Audio signal processing and loudness | linux, macos, windows | LGPL-2.1-or-later |
| [`sinty.sqlite`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.sqlite/0.1.0.json) | 0.1.0 | SQLite connections, statements and functions | linux | LGPL-2.1-or-later |
| [`sinty.streams`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.streams/0.1.1.json) | 0.1.1 | Files, sockets, TLS, compression and processes that pause a fiber while they wait | linux | LGPL-2.1-or-later |
| [`sinty.style`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.style/0.1.2.json) | 0.1.2 | Singularity style sheets for Foundation apps on the Singularity Desktop and Sinty OS | linux, macos, windows | LGPL-2.1-or-later |
| [`sinty.system`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.system/0.2.1.json) | 0.2.1 | System facts, configuration files, firewall, updates, thumbnails | linux | LGPL-2.1-or-later |
| [`sinty.terminal`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.terminal/0.1.2.json) | 0.1.2 | A terminal view with its session | linux | LGPL-2.1-or-later |
| [`sinty.textrecognition`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.textrecognition/0.2.0.json) | 0.2.0 | Text recognition in images and a view with selectable text | linux | LGPL-2.1-or-later |
| [`sinty.typeset`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.typeset/0.1.0.json) | 0.1.0 | Text layout in lines and paragraphs | linux | LGPL-2.1-or-later |
| [`sinty.values`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.values/0.1.1.json) | 0.1.1 | Byte buffers, value lists and conversions | linux, macos, windows | LGPL-2.1-or-later |
| [`sinty.vector`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.vector/0.2.0.json) | 0.2.0 | Vector shapes and drawing | linux | LGPL-2.1-or-later |
| [`sinty.wayland`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.wayland/0.2.2.json) | 0.2.2 | Wayland protocols of the desktop: layers, blur, clipboard, input methods and outputs | linux | LGPL-2.1-or-later |
| [`sinty.websocket`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.websocket/0.1.0.json) | 0.1.0 | WebSocket client and server connections that pause a fiber while they wait | linux | LGPL-2.1-or-later |
| [`sinty.webview`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.webview/0.1.2.json) | 0.1.2 | A web page view with its extensions, dialogs and developer tools | linux | LGPL-2.1-or-later |
| [`sinty.xml`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.xml/0.1.1.json) | 0.1.1 | XML trees read the way GLib's markup parser reads them | linux, macos, windows | LGPL-2.1-or-later |
| [`sinty.xmldoc`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.xmldoc/0.1.0.json) | 0.1.0 | XML documents as shared handles, with editing and XPath | linux | LGPL-2.1-or-later |
| [`sinty.zip`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sinty.zip/0.1.0.json) | 0.1.0 | ZIP archives, read and written | linux | LGPL-2.1-or-later |
| [`sintysystem`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sintysystem/0.3.0.json) | 0.3.0 | The Sinty Desktop system library: clock, services, network kind, TPM, recovery codes and TLS to devices of other makers | linux | MIT OR Apache-2.0 |
| [`sintytpm`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sintytpm/0.1.1.json) | 0.1.1 | The TPM of a Sinty device for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`siphash`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/siphash/0.1.0.json) | 0.1.0 | SipHash: a fast hash of short data with a secret key | linux, macos, windows | MIT OR Apache-2.0 |
| [`sit`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit/1.0.6.json) | 1.0.6 | The SIT toolkit: widgets, text, input and a Vulkan renderer | linux | LGPL-2.1-or-later |
| [`sit.atspi`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.atspi/0.1.0.json) | 0.1.0 | Accessibility tree, actions and events over AT-SPI | linux, macos, windows | LGPL-2.1-or-later |
| [`sit.cairo`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.cairo/0.1.4.json) | 0.1.4 | Cairo bindings for Foundation programs on SIT | linux, macos, windows | LGPL-2.1-or-later |
| [`sit.display`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.display/0.1.10.json) | 0.1.10 | Display, Wayland surfaces and dma-buf texture import for SIT | linux, macos, windows | LGPL-2.1-or-later |
| [`sit.gdk`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.gdk/0.1.2.json) | 0.1.2 | Deprecated: use sit / sit.display | linux, macos, windows | LGPL-2.1-or-later |
| [`sit.gio`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.gio/1.0.3.json) | 1.0.3 | Files, settings, D-Bus, actions and the main loop used by SIT | linux | LGPL-2.1-or-later |
| [`sit.glib`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.glib/0.1.18.json) | 0.1.18 | GLib bindings for Foundation programs on SIT | linux, macos, windows | LGPL-2.1-or-later |
| [`sit.gobject`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.gobject/0.1.10.json) | 0.1.10 | GObject bindings for SIT | linux, macos, windows | MIT OR Apache-2.0 |
| [`sit.gst`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.gst/0.1.1.json) | 0.1.1 | GStreamer pipelines, messages and recording probes for SIT | linux, macos, windows | LGPL-2.1-or-later |
| [`sit.gstapp`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.gstapp/0.1.0.json) | 0.1.0 | GStreamer app sink bindings for Foundation programs on SIT | linux, macos, windows | LGPL-2.1-or-later |
| [`sit.gtk`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.gtk/0.1.3.json) | 0.1.3 | Deprecated: use sit / sit.display | linux, macos, windows | LGPL-2.1-or-later |
| [`sit.input`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.input/0.1.0.json) | 0.1.0 | Kinetic scrolling and swipe velocity for SIT | linux, macos, windows | LGPL-2.1-or-later |
| [`sit.layout`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.layout/0.1.0.json) | 0.1.0 | Box, center, overlay and grid layout for SIT | linux, macos, windows | LGPL-2.1-or-later |
| [`sit.pango`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.pango/0.1.4.json) | 0.1.4 | Pango bindings for Foundation programs on SIT | linux, macos, windows | LGPL-2.1-or-later |
| [`sit.peas`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.peas/0.2.0.json) | 0.2.0 | Plugin loading for SIT applications | linux | LGPL-2.1-or-later |
| [`sit.poppler`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.poppler/0.1.0.json) | 0.1.0 | PDF pages and rendering with Poppler | linux, macos, windows | LGPL-2.1-or-later |
| [`sit.render`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sit.render/0.1.3.json) | 0.1.3 | Sit render layer: render nodes, renderers, paths and strokes | linux, macos, windows | LGPL-2.1-or-later |
| [`six`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/six/0.1.0.json) | 0.1.0 |  | linux | MIT OR Apache-2.0 |
| [`smtp`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/smtp/0.1.0.json) | 0.1.0 | Sends mail through a server for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`snappy`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/snappy/0.1.0.json) | 0.1.0 | Snappy compression: blocks, streams and the form of Kafka | linux, macos, windows | MIT OR Apache-2.0 |
| [`socks`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/socks/0.1.0.json) | 0.1.0 | SOCKS 5 proxies: connect through one, or be one | linux, macos, windows | MIT OR Apache-2.0 |
| [`sqlite`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sqlite/0.1.0.json) | 0.1.0 | SQLite databases for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`srtp`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/srtp/0.1.0.json) | 0.1.0 | SRTP and SRTCP with AEAD_AES_128_GCM | linux | MIT OR Apache-2.0 |
| [`ssh`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/ssh/0.1.0.json) | 0.1.0 | An SSH client for commands, shells and tunnels | linux, macos, windows | MIT OR Apache-2.0 |
| [`sshkey`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sshkey/0.1.0.json) | 0.1.0 | SSH keys, fingerprints, known hosts and signatures | linux, macos, windows | MIT OR Apache-2.0 |
| [`stats`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/stats/0.1.0.json) | 0.1.0 | Statistics, tests and distributions | linux, macos, windows | MIT OR Apache-2.0 |
| [`strata.catalog`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/strata.catalog/0.3.0.json) | 0.3.0 | Content addressed asset records for Strata | linux, macos, windows | MIT OR Apache-2.0 |
| [`strata.game`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/strata.game/0.3.0.json) | 0.3.0 | Game SDK with a world, cars, races, sound and a chase camera | linux, macos, windows | MIT OR Apache-2.0 |
| [`strata.gpu`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/strata.gpu/0.3.0.json) | 0.3.0 | Vulkan, window, input and sound output for games | linux, macos, windows | MIT OR Apache-2.0 |
| [`strata.graph`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/strata.graph/0.3.0.json) | 0.3.0 | Typed gameplay graphs with a compiler and a debugger | linux, macos, windows | MIT OR Apache-2.0 |
| [`strata.math`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/strata.math/0.3.0.json) | 0.3.0 | Vectors, angles, matrices and views for Strata games | linux, macos, windows | MIT OR Apache-2.0 |
| [`strata.play`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/strata.play/0.3.0.json) | 0.3.0 | Projects, gameplay graphs and an editor for Strata games | linux, macos, windows | MIT OR Apache-2.0 |
| [`strata.render`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/strata.render/0.3.0.json) | 0.3.0 | Vulkan renderer for terrain, cars, plants and night lighting | linux, macos, windows | MIT OR Apache-2.0 |
| [`strata.runtime`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/strata.runtime/0.3.0.json) | 0.3.0 | Vehicle, terrain and physics simulation for Strata games | linux, macos, windows | MIT OR Apache-2.0 |
| [`strata.screen`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/strata.screen/0.3.0.json) | 0.3.0 | Text, shapes and pictures drawn over a Vulkan image | linux, macos, windows | MIT OR Apache-2.0 |
| [`strata.web`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/strata.web/0.3.0.json) | 0.3.0 | WebGL 2 renderer for browsers with computed light, sculpted shapes and collisions | linux, macos, windows | MIT OR Apache-2.0 |
| [`stream`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/stream/0.1.7.json) | 0.1.7 | TCP and TLS connections for network protocols for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`strsim`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/strsim/0.1.0.json) | 0.1.0 | How similar two texts are | linux, macos, windows | MIT OR Apache-2.0 |
| [`stun`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/stun/0.1.0.json) | 0.1.0 | STUN messages and ICE-lite connectivity checks | linux | MIT OR Apache-2.0 |
| [`sysfiles`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/sysfiles/0.1.5.json) | 0.1.5 | The small files a system service reads and writes, for Foundation programs. | linux | MIT OR Apache-2.0 |
| [`tar`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/tar/0.1.0.json) | 0.1.0 | Tar archives read and written as Go's archive/tar does | linux, macos, windows | MIT OR Apache-2.0 |
| [`template`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/template/0.1.1.json) | 0.1.1 | Templates for HTML and text, with automatic escapes for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`textcase`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/textcase/0.1.0.json) | 0.1.0 | Names in every way of writing them | linux, macos, windows | MIT OR Apache-2.0 |
| [`texts`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/texts/0.1.15.json) | 0.1.15 | Text helpers for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`textwrap`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/textwrap/0.1.0.json) | 0.1.0 | Texts broken into lines | linux, macos, windows | MIT OR Apache-2.0 |
| [`tls`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/tls/0.1.0.json) | 0.1.0 | TLS sessions for clients and servers, without sockets | linux, macos, windows | MIT OR Apache-2.0 |
| [`toml`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/toml/0.1.1.json) | 0.1.1 | Read TOML and change it without losing comments | linux, macos, windows | MIT OR Apache-2.0 |
| [`tpm2`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/tpm2/0.1.1.json) | 0.1.1 | TPM 2.0 commands for Foundation programs | linux | MIT OR Apache-2.0 |
| [`tree`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/tree/0.1.0.json) | 0.1.0 | The links of a tree whose nodes are numbers, all in one block of memory | linux, macos, windows | MIT OR Apache-2.0 |
| [`tzdata`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/tzdata/0.1.0.json) | 0.1.0 | The IANA time zones, built in | linux, macos, windows | MIT OR Apache-2.0 |
| [`unicode`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/unicode/0.1.3.json) | 0.1.3 | Unicode normal forms, case, graphemes and widths | linux, macos, windows | MIT OR Apache-2.0 |
| [`upnp`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/upnp/0.1.0.json) | 0.1.0 | UPnP pieces for sending video to a media renderer | linux, macos, windows | MIT OR Apache-2.0 |
| [`uri`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/uri/0.1.2.json) | 0.1.2 | Addresses of pages, files and names after RFC 3986 | linux, macos, windows | MIT OR Apache-2.0 |
| [`users`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/users/0.1.2.json) | 0.1.2 | User and group lookups as Go's os/user does | linux | MIT OR Apache-2.0 |
| [`v4l2`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/v4l2/0.1.6.json) | 0.1.6 | Video4Linux memory-to-memory codecs | linux | MIT OR Apache-2.0 |
| [`vaapi`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/vaapi/0.2.1.json) | 0.2.1 | H.264 encoding on the GPU through VA-API | linux | MIT OR Apache-2.0 |
| [`valve`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/valve/0.1.0.json) | 0.1.0 | A channel that tells its sender when values were taken, for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`vec`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/vec/0.1.3.json) | 0.1.3 | Vectors, number tables and ordered maps for one thread for Foundation programs | linux, macos, windows | MIT OR Apache-2.0 |
| [`virglrenderer`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/virglrenderer/0.1.0.json) | 0.1.0 | The host side of virtio-gpu style devices, on libvirglrenderer | linux | MIT OR Apache-2.0 |
| [`virtualization`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/virtualization/0.3.0.json) | 0.3.0 | Linux microVMs on KVM with Sinty devices: boot, display heads, input, sound, block and the guest link | linux | GPL-3.0-only |
| [`vt`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/vt/0.1.1.json) | 0.1.1 | A terminal emulator in Foundation, with a GTK 4 widget | linux, macos, windows | MIT OR Apache-2.0 |
| [`vt.sit`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/vt.sit/0.1.1.json) | 0.1.1 | Terminal widget for SIT with an embeddable C interface | linux | MIT OR Apache-2.0 |
| [`wayland`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/wayland/0.1.3.json) | 0.1.3 | The Wayland wire protocol without libwayland | linux | MIT OR Apache-2.0 |
| [`webauthn`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/webauthn/0.1.0.json) | 0.1.0 | Sign in with passkeys and security keys | linux, macos, windows | MIT OR Apache-2.0 |
| [`webhooks`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/webhooks/0.1.0.json) | 0.1.0 | Signatures of webhooks, sent and received | linux, macos, windows | MIT OR Apache-2.0 |
| [`webrtc`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/webrtc/0.1.0.json) | 0.1.0 | H.264 to a browser on the local network over WebRTC | linux | MIT OR Apache-2.0 |
| [`websocket`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/websocket/0.1.0.json) | 0.1.0 | Server-side WebSocket | linux | MIT OR Apache-2.0 |
| [`wfd`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/wfd/0.1.0.json) | 0.1.0 | Wi-Fi Display (Miracast) source sessions: the RTSP exchange and the choice of video format | linux, macos, windows | MIT OR Apache-2.0 |
| [`wpactl`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/wpactl/0.1.2.json) | 0.1.2 | Send for event loops | linux | MIT OR Apache-2.0 |
| [`x509`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/x509/0.1.0.json) | 0.1.0 | Certificates: read, check chains, make and request | linux, macos, windows | MIT OR Apache-2.0 |
| [`xdg`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/xdg/0.1.1.json) | 0.1.1 | The XDG base directories for Foundation programs | linux | MIT OR Apache-2.0 |
| [`xlsx`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/xlsx/0.1.0.json) | 0.1.0 | Excel workbooks, read and written | linux, macos, windows | MIT OR Apache-2.0 |
| [`xml`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/xml/0.1.0.json) | 0.1.0 | An XML token reader for Foundation programs. | linux, macos, windows | MIT OR Apache-2.0 |
| [`xmlstream`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/xmlstream/0.1.0.json) | 0.1.0 | A fast XML reader and writer that needs no tree | linux, macos, windows | MIT OR Apache-2.0 |
| [`xxhash`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/xxhash/0.1.0.json) | 0.1.0 | XXH64 and XXH32 checksums | linux, macos, windows | MIT OR Apache-2.0 |
| [`yaml`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/yaml/0.1.0.json) | 0.1.0 | Read and write YAML 1.2 | linux, macos, windows | MIT OR Apache-2.0 |
| [`zip`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/zip/0.1.0.json) | 0.1.0 | Zip archives read in memory: central directory, ZIP64, store and deflate with CRC-32 checks | linux, macos, windows | MIT OR Apache-2.0 |
| [`zipwriter`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/zipwriter/0.1.0.json) | 0.1.0 | Zip archives, written in memory or piece by piece | linux, macos, windows | MIT OR Apache-2.0 |
| [`zstd`](https://github.com/mirkobrombin/foundation-registry/blob/main/index/zstd/0.1.1.json) | 0.1.1 | Zstandard compression with dictionaries | linux, macos, windows | MIT OR Apache-2.0 |
