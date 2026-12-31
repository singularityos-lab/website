---
title: sinty.accountweb
description: Public Foundation API of sinty.accountweb, generated from the .fn sources.
sidebar:
  order: 2
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/accountweb).

## Types

### `Credentials`

The credentials of an account for one of its capabilities.

```foundation
struct Credentials
```

Implements: `cells.Handle<Credentials>`.

#### Methods

##### `AuthorizationHeader`

```foundation
fn AuthorizationHeader(self) Option<String>
```

##### `Clone`

```foundation
fn Clone(self) Credentials
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `IsToken`

```foundation
fn IsToken(self) bool
```

##### `Same`

```foundation
fn Same(self, other Credentials) bool
```

##### `Secret`

```foundation
fn Secret(self) String
```

##### `Username`

```foundation
fn Username(self) String
```

### `DavClient`

```foundation
struct DavClient
```

Implements: `cells.Handle<DavClient>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) DavClient
```

##### `Delete`

```foundation
fn Delete(self, url String, ifMatch Option<String>, cancellable streams.Cancellable) Result<bool, values.Fault>
```

##### `Discover`

```foundation
fn Discover(self, start String, addressbooks bool, cancellable streams.Cancellable) Result<cells.List<DavCollectionInfo>, values.Fault>
```

##### `FetchEtag`

```foundation
fn FetchEtag(self, url String, cancellable streams.Cancellable) Result<String, values.Fault>
```

##### `GetResource`

```foundation
fn GetResource(self, url String, cancellable streams.Cancellable) Result<HttpResponse, values.Fault>
```

##### `Http`

```foundation
fn Http(self) HttpClient
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `ListCollections`

```foundation
fn ListCollections(self, url String, depth String, addressbooks bool, cancellable streams.Cancellable) Result<cells.List<DavCollectionInfo>, values.Fault>
```

##### `Mkcol`

```foundation
fn Mkcol(self, url String, cancellable streams.Cancellable) Result<bool, values.Fault>
```

##### `Move`

```foundation
fn Move(self, url String, destination String, overwrite bool, cancellable streams.Cancellable) Result<bool, values.Fault>
```

##### `Propfind`

```foundation
fn Propfind(self, url String, depth String, body String, cancellable streams.Cancellable) Result<Multistatus, values.Fault>
```

##### `Put`

```foundation
fn Put(self, url String, contentType String, data values.Octets, ifMatch Option<String>, createOnly bool, cancellable streams.Cancellable) Result<String, values.Fault>
```

##### `Report`

```foundation
fn Report(self, url String, depth String, body String, cancellable streams.Cancellable) Result<Multistatus, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other DavClient) bool
```

##### `SetHttp`

```foundation
fn SetHttp(self, value HttpClient) void
```

##### `XmlRequest`

```foundation
fn XmlRequest(self, method String, url String, depth String, body String, cancellable streams.Cancellable) Result<Multistatus, values.Fault>
```

### `DavCollectionInfo`

```foundation
struct DavCollectionInfo
```

Implements: `cells.Handle<DavCollectionInfo>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) DavCollectionInfo
```

##### `Color`

```foundation
fn Color(self) String
```

##### `Components`

```foundation
fn Components(self) cells.List<String>
```

##### `Ctag`

```foundation
fn Ctag(self) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsAddressbook`

```foundation
fn IsAddressbook(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Name`

```foundation
fn Name(self) String
```

##### `ReadOnly`

```foundation
fn ReadOnly(self) bool
```

##### `Same`

```foundation
fn Same(self, other DavCollectionInfo) bool
```

##### `SetColor`

```foundation
fn SetColor(self, value String) void
```

##### `SetComponents`

```foundation
fn SetComponents(self, value cells.List<String>) void
```

##### `SetCtag`

```foundation
fn SetCtag(self, value String) void
```

##### `SetIsAddressbook`

```foundation
fn SetIsAddressbook(self, value bool) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetReadOnly`

```foundation
fn SetReadOnly(self, value bool) void
```

##### `SetSyncToken`

```foundation
fn SetSyncToken(self, value String) void
```

##### `SetUrl`

```foundation
fn SetUrl(self, value String) void
```

##### `SyncToken`

```foundation
fn SyncToken(self) String
```

##### `Url`

```foundation
fn Url(self) String
```

### `DavProperty`

```foundation
struct DavProperty
```

Implements: `cells.Handle<DavProperty>`.

#### Methods

##### `ChildNames`

```foundation
fn ChildNames(self) cells.List<String>
```

##### `Children`

```foundation
fn Children(self) cells.List<String>
```

##### `Clone`

```foundation
fn Clone(self) DavProperty
```

##### `Descendants`

```foundation
fn Descendants(self) cells.List<String>
```

##### `HasChild`

```foundation
fn HasChild(self, childNs String, childName String) bool
```

##### `Hrefs`

```foundation
fn Hrefs(self) cells.List<String>
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Ns`

```foundation
fn Ns(self) String
```

##### `Same`

```foundation
fn Same(self, other DavProperty) bool
```

##### `SetChildNames`

```foundation
fn SetChildNames(self, value cells.List<String>) void
```

##### `SetChildren`

```foundation
fn SetChildren(self, value cells.List<String>) void
```

##### `SetDescendants`

```foundation
fn SetDescendants(self, value cells.List<String>) void
```

##### `SetHrefs`

```foundation
fn SetHrefs(self, value cells.List<String>) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetNs`

```foundation
fn SetNs(self, value String) void
```

##### `SetText`

```foundation
fn SetText(self, value String) void
```

##### `Text`

```foundation
fn Text(self) String
```

### `DavResponse`

```foundation
struct DavResponse
```

Implements: `cells.Handle<DavResponse>`.

#### Methods

##### `Add`

```foundation
fn Add(self, prop DavProperty, propStatus u32) void
```

##### `Clone`

```foundation
fn Clone(self) DavResponse
```

##### `Found`

```foundation
fn Found(self) cells.Map<String, DavProperty>
```

##### `Href`

```foundation
fn Href(self) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `IsType`

```foundation
fn IsType(self, ns String, name String) bool
```

##### `Missing`

```foundation
fn Missing(self) cells.Set<String>
```

##### `Prop`

```foundation
fn Prop(self, ns String, name String) DavProperty
```

##### `Removed`

```foundation
fn Removed(self) bool
```

##### `Same`

```foundation
fn Same(self, other DavResponse) bool
```

##### `SetFound`

```foundation
fn SetFound(self, value cells.Map<String, DavProperty>) void
```

##### `SetHref`

```foundation
fn SetHref(self, value String) void
```

##### `SetMissing`

```foundation
fn SetMissing(self, value cells.Set<String>) void
```

##### `SetStatus`

```foundation
fn SetStatus(self, value u32) void
```

##### `Status`

```foundation
fn Status(self) u32
```

##### `Text`

```foundation
fn Text(self, ns String, name String) String
```

### `HttpClient`

```foundation
struct HttpClient
```

Implements: `cells.Handle<HttpClient>`.

#### Methods

##### `AcceptInvalidTls`

```foundation
fn AcceptInvalidTls(self) bool
```

##### `Account`

```foundation
fn Account(self) sinty.Account
```

##### `Capability`

```foundation
fn Capability(self) sinty.AccountsCapability
```

##### `Clone`

```foundation
fn Clone(self) HttpClient
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other HttpClient) bool
```

##### `Send`

```foundation
fn Send(self, method String, url String, contentType Option<String>, body values.Octets, headers cells.Map<String, String>, cancellable streams.Cancellable) Result<HttpResponse, values.Fault>
```

##### `SendOk`

```foundation
fn SendOk(self, method String, url String, contentType Option<String>, body values.Octets, headers cells.Map<String, String>, cancellable streams.Cancellable) Result<HttpResponse, values.Fault>
```

##### `SendOnce`

```foundation
fn SendOnce(self, method String, url String, contentType Option<String>, body values.Octets, headers cells.Map<String, String>, creds Credentials, cancellable streams.Cancellable) Result<HttpResponse, values.Fault>
```

##### `Session`

```foundation
fn Session(self) appcore.HttpSession
```

##### `SetAccount`

```foundation
fn SetAccount(self, value sinty.Account) void
```

##### `SetCapability`

```foundation
fn SetCapability(self, value sinty.AccountsCapability) void
```

##### `SetSession`

```foundation
fn SetSession(self, value appcore.HttpSession) void
```

### `HttpResponse`

```foundation
struct HttpResponse
```

Implements: `cells.Handle<HttpResponse>`.

#### Methods

##### `Body`

```foundation
fn Body(self) values.Octets
```

##### `Clone`

```foundation
fn Clone(self) HttpResponse
```

##### `Header`

```foundation
fn Header(self, name String) Option<String>
```

##### `Headers`

```foundation
fn Headers(self) appcore.MessageHeaders
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `JsonObject`

```foundation
fn JsonObject(self) Result<jsondoc.Object, values.Fault>
```

##### `Ok`

```foundation
fn Ok(self) bool
```

##### `Same`

```foundation
fn Same(self, other HttpResponse) bool
```

##### `SetBody`

```foundation
fn SetBody(self, value values.Octets) void
```

##### `SetHeaders`

```foundation
fn SetHeaders(self, value appcore.MessageHeaders) void
```

##### `SetStatus`

```foundation
fn SetStatus(self, value u32) void
```

##### `SetUrl`

```foundation
fn SetUrl(self, value String) void
```

##### `Status`

```foundation
fn Status(self) u32
```

##### `StepUpAcr`

```foundation
fn StepUpAcr(self) Option<String>
```

##### `Text`

```foundation
fn Text(self) String
```

##### `Url`

```foundation
fn Url(self) String
```

### `Multistatus`

A multistatus answer of a WebDAV server.

```foundation
struct Multistatus
```

Implements: `cells.Handle<Multistatus>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) Multistatus
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Responses`

```foundation
fn Responses(self) cells.List<DavResponse>
```

##### `Same`

```foundation
fn Same(self, other Multistatus) bool
```

##### `SetSyncToken`

```foundation
fn SetSyncToken(self, value String) void
```

##### `SyncToken`

```foundation
fn SyncToken(self) String
```

### `UploadSource`

A range of a file that a request sends as its body, so an interrupted upload can start over from the same bytes.

```foundation
struct UploadSource
```

Implements: `cells.Handle<UploadSource>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) UploadSource
```

##### `File`

```foundation
fn File(self) platform.File
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Length`

```foundation
fn Length(self) i64
```

##### `Offset`

```foundation
fn Offset(self) i64
```

##### `Open`

Opens a stream at the first byte of the range.

```foundation
fn Open(self) Result<streams.InputStream, values.Fault>
```

##### `Read`

Reads the bytes of the range.

```foundation
fn Read(self, cancellable streams.Cancellable) Result<values.Octets, values.Fault>
```

##### `Same`

```foundation
fn Same(self, other UploadSource) bool
```

## Functions

### `CredentialsOf`

Asks the accounts service for the credentials of an account, pausing the running work meanwhile.

```foundation
fn CredentialsOf(account sinty.Account, capability sinty.AccountsCapability, refresh bool) Result<Credentials, values.Fault>
```

### `DavClientCollectionBody`

```foundation
fn DavClientCollectionBody() String
```

### `DavClientCollectionsFrom`

```foundation
fn DavClientCollectionsFrom(ms Multistatus, url String, addressbooks bool) cells.List<DavCollectionInfo>
```

### `DavClientLastSegment`

```foundation
fn DavClientLastSegment(href String) String
```

### `DavClientNormalizeColor`

```foundation
fn DavClientNormalizeColor(valueValue String) String
```

### `DavClientPrincipalBody`

```foundation
fn DavClientPrincipalBody() String
```

### `DavClientXmlEscape`

```foundation
fn DavClientXmlEscape(text String) String
```

### `HttpClientCheck`

```foundation
fn HttpClientCheck(response HttpResponse, what String) Result<bool, values.Fault>
```

### `HttpClientHostOf`

```foundation
fn HttpClientHostOf(url String) String
```

### `HttpClientOriginOf`

```foundation
fn HttpClientOriginOf(url String) String
```

### `HttpClientResolve`

```foundation
fn HttpClientResolve(baseUrl String, reference String) String
```

### `HttpResponseBytesToString`

```foundation
fn HttpResponseBytesToString(bytes values.Octets) String
```

### `MultistatusParse`

Reads the answer of a WebDAV server, whatever prefixes it gives the namespaces.

```foundation
fn MultistatusParse(xml String) Result<Multistatus, values.Fault>
```

### `MultistatusParseStatus`

```foundation
fn MultistatusParseStatus(line String) u32
```

### `NewDavClient`

```foundation
fn NewDavClient(http HttpClient) DavClient
```

### `NewDavCollectionInfo`

```foundation
fn NewDavCollectionInfo() DavCollectionInfo
```

### `NewDavProperty`

```foundation
fn NewDavProperty(ns String, name String) DavProperty
```

### `NewDavResponse`

```foundation
fn NewDavResponse() DavResponse
```

### `NewHttpClient`

```foundation
fn NewHttpClient(account sinty.Account, capability sinty.AccountsCapability) HttpClient
```

### `NewHttpResponse`

```foundation
fn NewHttpResponse(status u32, body values.Octets, headers appcore.MessageHeaders, url String) HttpResponse
```

### `NewMultistatus`

```foundation
fn NewMultistatus() Multistatus
```

### `NewUploadSource`

```foundation
fn NewUploadSource(file platform.File, offset i64, length i64) UploadSource
```

### `NoCredentials`

```foundation
fn NoCredentials() Credentials
```

### `NoDavClient`

```foundation
fn NoDavClient() DavClient
```

### `NoDavCollectionInfo`

```foundation
fn NoDavCollectionInfo() DavCollectionInfo
```

### `NoDavProperty`

```foundation
fn NoDavProperty() DavProperty
```

### `NoDavResponse`

```foundation
fn NoDavResponse() DavResponse
```

### `NoHttpClient`

```foundation
fn NoHttpClient() HttpClient
```

### `NoHttpResponse`

```foundation
fn NoHttpResponse() HttpResponse
```

### `NoMultistatus`

```foundation
fn NoMultistatus() Multistatus
```

### `NoUploadSource`

```foundation
fn NoUploadSource() UploadSource
```

### `NsApple`

```foundation
fn NsApple() String
```

### `NsCaldav`

```foundation
fn NsCaldav() String
```

### `NsCalserver`

```foundation
fn NsCalserver() String
```

### `NsCarddav`

```foundation
fn NsCarddav() String
```

### `NsDav`

```foundation
fn NsDav() String
```

### `NsOwncloud`

```foundation
fn NsOwncloud() String
```

### `ParseHttpDate`

Parses an RFC 1123 date as used by getlastmodified; a missing date when the text is not one.

```foundation
fn ParseHttpDate(value String) platform.DateTime
```

### `ReportProblem`

Tells the accounts service that an account does not work, pausing the running work until it knows.

```foundation
fn ReportProblem(account sinty.Account, capability sinty.AccountsCapability, reason String) void
```

### `SendFile`

Sends a range of a file and returns the answer whatever its status, like Send. Addresses that carry their own
permission must not get the credentials of the account: authorize is false for them. Progress hears the bytes sent
and the bytes of the range.

```foundation
fn SendFile(client HttpClient, method String, url String, contentType Option<String>, body UploadSource, headers cells.Map<String, String>, authorize bool, progress fn(i64, i64) void, cancellable streams.Cancellable) Result<HttpResponse, values.Fault>
```
