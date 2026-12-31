---
title: sinty.webview
description: Public Foundation API of sinty.webview, generated from the .fn sources.
sidebar:
  order: 62
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/webview).

## Types

### `WebAutomation`

A program that drives the pages.

```foundation
struct WebAutomation
```

#### Fields

##### `Id`

```foundation
Id String
```

#### Methods

##### `OnClose`

```foundation
fn OnClose(self, $handler fn() void) u64
```

##### `OnCreateView`

The program wants a page: the handler returns the Page of a view created with Automation set.

```foundation
fn OnCreateView(self, $handler fn() u64) u64
```

##### `SetApplication`

Names the application to the program.

```foundation
fn SetApplication(self, name String, major u32, minor u32, micro u32) void
```

### `WebCertificate`

The certificate of a page and the flags of what is wrong with it.

```foundation
struct WebCertificate
```

#### Fields

##### `Pem`

```foundation
Pem String
```

##### `Errors`

```foundation
Errors i32
```

### `WebContent`

The scripts, styles, filters and message channels of some pages.

```foundation
struct WebContent
```

#### Methods

##### `AddFilter`

```foundation
fn AddFilter(self, filter WebFilter) void
```

##### `AddScript`

```foundation
fn AddScript(self, source String, time WebScriptTime, target WebContentTarget) WebUserContent
```

##### `AddStyle`

Adds a style sheet; author makes it as strong as those of the page.

```foundation
fn AddStyle(self, source String, author bool, target WebContentTarget) WebUserContent
```

##### `CloseChannel`

```foundation
fn CloseChannel(self, name String, world String) void
```

##### `OnMessage`

Opens a channel scripts post messages to, in the world of the page or in one of its own.

```foundation
fn OnMessage(self, name String, world String, $handler fn(WebMessage) void) bool
```

##### `OnRequest`

Opens a channel whose scripts wait for an answer.

```foundation
fn OnRequest(self, name String, world String, $handler fn(WebMessage, WebReply) void) bool
```

##### `Remove`

Takes away a script or a style sheet; it can be removed once.

```foundation
fn Remove(self, content WebUserContent) void
```

##### `RemoveAllFilters`

```foundation
fn RemoveAllFilters(self) void
```

##### `RemoveAllScripts`

```foundation
fn RemoveAllScripts(self) void
```

##### `RemoveAllStyles`

```foundation
fn RemoveAllStyles(self) void
```

##### `RemoveFilter`

```foundation
fn RemoveFilter(self, filter WebFilter) void
```

##### `RemoveFilterNamed`

Takes away the filter kept under a name.

```foundation
fn RemoveFilterNamed(self, name String) void
```

### `WebContentTarget`

Where a script or a style sheet goes: the world it runs in, empty for the one of the page, and the address patterns.

```foundation
struct WebContentTarget
```

#### Fields

##### `AllFrames`

```foundation
AllFrames bool
```

##### `World`

```foundation
World String
```

##### `Allowed`

```foundation
Allowed col.Vec<String>
```

##### `Blocked`

```foundation
Blocked col.Vec<String>
```

### `WebContext`

The process side of some pages: cache, spelling, schemes and automation.

```foundation
struct WebContext
```

#### Methods

##### `AutomationSession`

The session the pages of a driving program share; a new one without traces when the context has none.

```foundation
fn AutomationSession(self) WebSession
```

##### `OnAutomation`

A program starts to drive the pages.

```foundation
fn OnAutomation(self, $handler fn(WebAutomation) void) u64
```

##### `OnNotificationOrigins`

Called when the engine wants the sites that may show notifications: the handler answers with SetNotificationOrigins.

```foundation
fn OnNotificationOrigins(self, $handler fn() void) u64
```

##### `RegisterScheme`

Answers the addresses of a scheme; the first handler that returns true has to finish or fail the request.

```foundation
fn RegisterScheme(self, scheme String, $handler fn(WebSchemeRequest) bool) void
```

##### `SetAutomationAllowed`

Lets a program drive the pages of this context.

```foundation
fn SetAutomationAllowed(self, allowed bool) void
```

##### `SetCacheModel`

```foundation
fn SetCacheModel(self, model WebCacheModel) void
```

##### `SetNotificationOrigins`

```foundation
fn SetNotificationOrigins(self, allowed col.Vec<String>, denied col.Vec<String>) void
```

##### `SetPreferredLanguages`

The languages asked of the sites, from the most wanted.

```foundation
fn SetPreferredLanguages(self, languages col.Vec<String>) void
```

##### `SetSpellChecking`

Marks the misspelled words of editable text in the given languages.

```foundation
fn SetSpellChecking(self, enabled bool, languages col.Vec<String>) void
```

### `WebContextMenu`

The menu a page is about to show. Entries are counted inside their own menu; menu zero is the outer one.

```foundation
struct WebContextMenu
```

#### Fields

##### `Hit`

What the menu was opened on.

```foundation
Hit WebHit
```

##### `X`

Where, in the coordinates of the page.

```foundation
X i32
```

##### `Y`

```foundation
Y i32
```

#### Methods

##### `Action`

```foundation
fn Action(self, menu i32, position i32) WebMenuAction
```

##### `Append`

```foundation
fn Append(&self, menu i32, title String, $command fn() void) void
```

##### `AppendSeparator`

```foundation
fn AppendSeparator(&self, menu i32) void
```

##### `AppendSubmenu`

```foundation
fn AppendSubmenu(&self, menu i32, title String) i32
```

##### `Insert`

Adds an entry of the application at position, or at the end when position is negative.

```foundation
fn Insert(&self, menu i32, position i32, title String, $command fn() void) void
```

##### `InsertSeparator`

```foundation
fn InsertSeparator(&self, menu i32, position i32) void
```

##### `InsertSubmenu`

Adds a menu inside menu and returns its number.

```foundation
fn InsertSubmenu(&self, menu i32, position i32, title String) i32
```

##### `Len`

```foundation
fn Len(self, menu i32) i32
```

##### `Remove`

```foundation
fn Remove(&self, menu i32, position i32) void
```

##### `RemoveAll`

```foundation
fn RemoveAll(&self) void
```

##### `Title`

```foundation
fn Title(self, menu i32, position i32) String
```

### `WebDocument`

The bytes of a document and its type.

```foundation
struct WebDocument
```

#### Fields

##### `Data`

```foundation
Data own bytes.Bytes
```

##### `MimeType`

```foundation
MimeType String
```

##### `Uri`

```foundation
Uri String
```

### `WebDownload`

A file being downloaded; its handlers go away when it ends.

```foundation
struct WebDownload
```

#### Methods

##### `Cancel`

```foundation
fn Cancel(self) void
```

##### `Id`

Tells two downloads apart.

```foundation
fn Id(self) u64
```

##### `OnCreated`

The file was created at the path handed over.

```foundation
fn OnCreated(self, $handler fn(String) void) u64
```

##### `OnDestination`

The server named the file: the handler sets the destination, now or later, and returns true.

```foundation
fn OnDestination(self, $handler fn(String, String, f64) bool) u64
```

##### `OnFailed`

Why it failed and whether the user cancelled it.

```foundation
fn OnFailed(self, $handler fn(String, bool) void) u64
```

##### `OnFinished`

The download ended; a failed one ends too, after its failure.

```foundation
fn OnFinished(self, $handler fn(String, f64) void) u64
```

##### `OnProgress`

```foundation
fn OnProgress(self, $handler fn(WebDownloadProgress) void) u64
```

##### `SetDestination`

Saves into path; overwrite replaces a file already there.

```foundation
fn SetDestination(self, path String, overwrite bool) void
```

### `WebDownloadProgress`

How far a download is. Total is zero when the server does not say it.

```foundation
struct WebDownloadProgress
```

#### Fields

##### `Fraction`

```foundation
Fraction f64
```

##### `Received`

```foundation
Received f64
```

##### `Seconds`

```foundation
Seconds f64
```

##### `Total`

```foundation
Total f64
```

### `WebFilter`

Compiled rules that block or change requests.

```foundation
struct WebFilter
```

#### Methods

##### `Release`

Lets the filter go; contents it was added to keep it.

```foundation
fn Release(self) void
```

### `WebFilterStore`

Compiles rules and keeps them in a folder.

```foundation
struct WebFilterStore
```

#### Methods

##### `List`

```foundation
fn List(self, $done fn(col.Vec<String>) void) void
```

##### `Load`

Hands over a filter compiled before, or why it cannot be read.

```foundation
fn Load(self, name String, $done fn(Result<WebFilter, String>) void) void
```

##### `Remove`

```foundation
fn Remove(self, name String, $done fn(Option<String>) void) void
```

##### `Save`

Compiles rules in JSON and keeps them under a name.

```foundation
fn Save(self, name String, rules String, $done fn(Result<WebFilter, String>) void) void
```

### `WebFindResult`

The outcome of a search.

```foundation
struct WebFindResult
```

#### Fields

##### `Counted`

```foundation
Counted bool
```

##### `Found`

```foundation
Found bool
```

##### `Matches`

```foundation
Matches u32
```

### `WebHit`

What is under the pointer.

```foundation
struct WebHit
```

#### Fields

##### `LinkUri`

```foundation
LinkUri String
```

##### `LinkLabel`

```foundation
LinkLabel String
```

##### `ImageUri`

```foundation
ImageUri String
```

##### `MediaUri`

```foundation
MediaUri String
```

##### `IsLink`

```foundation
IsLink bool
```

##### `IsImage`

```foundation
IsImage bool
```

##### `IsMedia`

```foundation
IsMedia bool
```

##### `IsEditable`

```foundation
IsEditable bool
```

##### `IsScrollbar`

```foundation
IsScrollbar bool
```

##### `IsSelection`

```foundation
IsSelection bool
```

##### `Modifiers`

```foundation
Modifiers u32
```

### `WebLoadError`

Why a load failed: the address, the message, the error domain and its code.

```foundation
struct WebLoadError
```

#### Fields

##### `Uri`

```foundation
Uri String
```

##### `Message`

```foundation
Message String
```

##### `Domain`

```foundation
Domain String
```

##### `Code`

```foundation
Code i32
```

#### Methods

##### `IsCancelled`

The load was stopped or replaced by another one.

```foundation
fn IsCancelled(self) bool
```

##### `IsInterrupted`

The policy turned the load into something else, such as a download.

```foundation
fn IsInterrupted(self) bool
```

##### `IsUnknownProtocol`

Nothing handles the scheme of the address.

```foundation
fn IsUnknownProtocol(self) bool
```

##### `IsUnshowable`

```foundation
fn IsUnshowable(self) bool
```

### `WebMemoryLimits`

How much memory a process may use, in mebibytes, and the shares of it where the engine starts to save, saves hard and
ends the process; a share of zero keeps the process. The use is measured every PollSeconds.

```foundation
struct WebMemoryLimits
```

#### Fields

##### `Limit`

```foundation
Limit u32
```

##### `Conservative`

```foundation
Conservative f64
```

##### `Strict`

```foundation
Strict f64
```

##### `Kill`

```foundation
Kill f64
```

##### `PollSeconds`

```foundation
PollSeconds f64
```

### `WebMessage`

A message a script posted.

```foundation
struct WebMessage
```

#### Fields

##### `Name`

```foundation
Name String
```

##### `World`

```foundation
World String
```

##### `Value`

```foundation
Value WebValue
```

### `WebNavigation`

A navigation and what set it off.

```foundation
struct WebNavigation
```

#### Fields

##### `Uri`

```foundation
Uri String
```

##### `Method`

```foundation
Method String
```

##### `Frame`

The name of the frame it goes to, empty for the frame it started in.

```foundation
Frame String
```

##### `Type`

```foundation
Type WebNavigationType
```

##### `Modifiers`

The keys held, as the modifier mask of the toolkit.

```foundation
Modifiers u32
```

##### `Button`

The mouse button pressed, zero for none.

```foundation
Button u32
```

##### `IsRedirect`

```foundation
IsRedirect bool
```

##### `IsUserGesture`

```foundation
IsUserGesture bool
```

### `WebPaper`

A sheet of paper and its margins, in points.

```foundation
struct WebPaper
```

#### Fields

##### `Width`

```foundation
Width f64
```

##### `Height`

```foundation
Height f64
```

##### `Top`

```foundation
Top f64
```

##### `Right`

```foundation
Right f64
```

##### `Bottom`

```foundation
Bottom f64
```

##### `Left`

```foundation
Left f64
```

### `WebPermission`

A request of the page; it is answered once, now or later.

```foundation
struct WebPermission
```

#### Fields

##### `Kind`

```foundation
Kind WebPermissionKind
```

##### `Uri`

The address of the page that asks.

```foundation
Uri String
```

##### `WantsAudio`

```foundation
WantsAudio bool
```

##### `WantsVideo`

```foundation
WantsVideo bool
```

##### `WantsDisplay`

```foundation
WantsDisplay bool
```

##### `RequestingDomain`

For site data: the domain that asks and the one of the page.

```foundation
RequestingDomain String
```

##### `CurrentDomain`

```foundation
CurrentDomain String
```

#### Methods

##### `Answer`

```foundation
fn Answer(self, allow bool) void
```

##### `Clone`

The same request, to answer it later.

```foundation
fn Clone(self) WebPermission
```

### `WebPolicyRequest`

A question on what to do with a navigation, a new window or a response.

```foundation
struct WebPolicyRequest
```

#### Fields

##### `Kind`

```foundation
Kind WebPolicyKind
```

##### `Navigation`

```foundation
Navigation WebNavigation
```

##### `MimeType`

For a response: its type, the name it suggests, whether it can be shown, its status and its length.

```foundation
MimeType String
```

##### `SuggestedName`

```foundation
SuggestedName String
```

##### `IsSupported`

```foundation
IsSupported bool
```

##### `IsMainFrame`

```foundation
IsMainFrame bool
```

##### `Status`

```foundation
Status i32
```

##### `Length`

```foundation
Length f64
```

### `WebReply`

The answer a script waits for; it is given once.

```foundation
struct WebReply
```

#### Methods

##### `Fail`

```foundation
fn Fail(self, message String) void
```

##### `Return`

Answers with a value in JSON; an empty text answers undefined.

```foundation
fn Return(self, json String) void
```

### `WebResult`

The value a script returned, or why it failed.

```foundation
struct WebResult
```

#### Fields

##### `Value`

```foundation
Value WebValue
```

##### `Error`

```foundation
Error Option<String>
```

### `WebSchemeRequest`

A request for an address of a scheme of the application.

```foundation
struct WebSchemeRequest
```

#### Fields

##### `Page`

```foundation
Page u64
```

##### `Uri`

```foundation
Uri String
```

##### `Path`

```foundation
Path String
```

##### `Method`

```foundation
Method String
```

#### Methods

##### `Fail`

```foundation
fn Fail(self, message String) void
```

##### `Finish`

Answers with a document; policy, when it is not empty, is its Content-Security-Policy.

```foundation
fn Finish(self, content bytes.Bytes, mimeType String, policy String, status i32) void
```

### `WebSession`

The network side of some pages: cookies, cache, stored data and downloads.

```foundation
struct WebSession
```

#### Methods

##### `ClearData`

Removes the data stored in the last microseconds, or all of it when span is zero; hands over why it failed.

```foundation
fn ClearData(self, types i32, span i64, $done fn(Option<String>) void) void
```

##### `Download`

```foundation
fn Download(self, uri String) Option<WebDownload>
```

##### `FetchData`

Lists the sites that stored data.

```foundation
fn FetchData(self, types i32, $done fn(col.Vec<WebSiteData>) void) void
```

##### `Icon`

The icon kept for an address.

```foundation
fn Icon(self, uri String, $done fn(Option<sit.Texture>) void) void
```

##### `IsEphemeral`

```foundation
fn IsEphemeral(self) bool
```

##### `OnDownload`

Follows the downloads of the session; the page is zero for one no page started.

```foundation
fn OnDownload(self, $handler fn(WebDownload, String, u64) void) u64
```

##### `RemoveData`

Removes the data of one site.

```foundation
fn RemoveData(self, name String, types i32, $done fn(Option<String>) void) void
```

##### `SetCookieFile`

Keeps the cookies in a file, an SQLite database or a text.

```foundation
fn SetCookieFile(self, path String, database bool) void
```

##### `SetCookiePolicy`

```foundation
fn SetCookiePolicy(self, policy WebCookiePolicy) void
```

##### `SetIconsEnabled`

```foundation
fn SetIconsEnabled(self, enabled bool) void
```

##### `SetPersistentCredentials`

Keeps names and passwords of servers in the keyring.

```foundation
fn SetPersistentCredentials(self, enabled bool) void
```

##### `SetRefusesWrongCertificates`

Whether a page with a wrong certificate fails, as it does unless told otherwise.

```foundation
fn SetRefusesWrongCertificates(self, refuses bool) void
```

##### `SetTrackingPrevention`

Keeps sites from following the user across other sites.

```foundation
fn SetTrackingPrevention(self, enabled bool) void
```

##### `UseNoProxy`

```foundation
fn UseNoProxy(self) void
```

##### `UseProxy`

```foundation
fn UseProxy(self, address String, ignored col.Vec<String>) void
```

##### `UseSystemProxy`

Follows the proxy of the system.

```foundation
fn UseSystemProxy(self) void
```

### `WebSettings`

The settings of one or more pages.

```foundation
struct WebSettings
```

#### Methods

##### `Flag`

```foundation
fn Flag(self, name String) bool
```

##### `SetFeature`

Turns a feature of the engine on or off by its identifier; false when the engine does not know it.

```foundation
fn SetFeature(self, identifier String, enabled bool) bool
```

##### `SetFlag`

Sets a yes or no setting by its name, such as enable-javascript or enable-developer-extras.

```foundation
fn SetFlag(self, name String, value bool) void
```

##### `SetNumber`

Sets a number setting, such as default-font-size or hardware-acceleration-policy.

```foundation
fn SetNumber(self, name String, value i32) void
```

##### `SetText`

Sets a text setting, such as default-font-family or user-agent.

```foundation
fn SetText(self, name String, value String) void
```

##### `SetUserAgent`

Adds an application to the user agent of the engine.

```foundation
fn SetUserAgent(self, application String, version String) void
```

##### `Text`

```foundation
fn Text(self, name String) String
```

### `WebSiteData`

What a website stored: its name, the kinds of data and their size in bytes.

```foundation
struct WebSiteData
```

#### Fields

##### `Name`

```foundation
Name String
```

##### `Types`

```foundation
Types i32
```

##### `Size`

```foundation
Size f64
```

### `WebUserContent`

A script or a style sheet put into pages.

```foundation
struct WebUserContent
```

### `WebValue`

A value of a page.

```foundation
struct WebValue
```

#### Fields

##### `Kind`

```foundation
Kind WebValueKind
```

##### `Text`

The value as text.

```foundation
Text String
```

##### `Json`

The value as JSON, empty for undefined and functions.

```foundation
Json String
```

##### `Number`

```foundation
Number f64
```

#### Methods

##### `IsNothing`

```foundation
fn IsNothing(self) bool
```

##### `IsTrue`

```foundation
fn IsTrue(self) bool
```

### `WebView`

A web page shown as a widget.

```foundation
struct WebView
```

Implements: `sit.Widget`.

#### Methods

##### `AllowCertificate`

Accepts for host the certificate that failed the last load.

```foundation
fn AllowCertificate(self, host String) void
```

##### `Call`

Runs the body of an asynchronous function; names and values are its text arguments.

```foundation
fn Call(self, body String, names col.Vec<String>, values col.Vec<String>, world Option<String>, $done fn(WebResult) void) void
```

##### `CanExecute`

```foundation
fn CanExecute(self, command String, $done fn(bool) void) void
```

##### `CanGoBack`

```foundation
fn CanGoBack(self) bool
```

##### `CanGoForward`

```foundation
fn CanGoForward(self) bool
```

##### `Certificate`

The certificate of the page in PEM form with the flags of what is wrong with it; none on a plain connection.

```foundation
fn Certificate(self) Option<WebCertificate>
```

##### `Close`

Ends the page and frees its memory; the widget stays empty.

```foundation
fn Close(self) void
```

##### `Content`

```foundation
fn Content(self) WebContent
```

##### `Context`

```foundation
fn Context(self) WebContext
```

##### `CountMatches`

```foundation
fn CountMatches(self, wanted String, options u32, limit u32) void
```

##### `CurrentVisit`

The entry of the history the page shows.

```foundation
fn CurrentVisit(self) Option<WebVisit>
```

##### `Disconnect`

Stops the handler connected with id.

```foundation
fn Disconnect(self, id u64) void
```

##### `Document`

The bytes and the type of the document shown.

```foundation
fn Document(self, $done fn(Option<WebDocument>) void) void
```

##### `Download`

Downloads an address with the session of the page.

```foundation
fn Download(self, uri String) Option<WebDownload>
```

##### `Evaluate`

Runs a script in the world of the page, or in a world of its own, and hands over what it returns.

```foundation
fn Evaluate(self, script String, world Option<String>, $done fn(WebResult) void) void
```

##### `Execute`

Runs an editing command such as Copy, SelectAll or InsertHTML.

```foundation
fn Execute(self, command String) void
```

##### `ExecuteWith`

```foundation
fn ExecuteWith(self, command String, argument String) void
```

##### `Find`

Searches the page; the options are the WebFind values.

```foundation
fn Find(self, wanted String, options u32, limit u32) void
```

##### `FindFinish`

```foundation
fn FindFinish(self) void
```

##### `FindNext`

```foundation
fn FindNext(self) void
```

##### `FindPrevious`

```foundation
fn FindPrevious(self) void
```

##### `GoBack`

```foundation
fn GoBack(self) void
```

##### `GoForward`

```foundation
fn GoForward(self) void
```

##### `GoTo`

```foundation
fn GoTo(self, offset i32) void
```

##### `History`

The visited pages behind, from the nearest, or ahead.

```foundation
fn History(self, forward bool, limit i32) col.Vec<WebVisit>
```

##### `Icon`

The largest icon of the page.

```foundation
fn Icon(self, $done fn(Option<sit.Texture>) void) void
```

##### `Id`

```foundation
fn Id(self) sit.WidgetId
```

##### `IsAutomated`

```foundation
fn IsAutomated(self) bool
```

##### `IsCapturing`

Whether the page is using the camera, the microphone or the screen.

```foundation
fn IsCapturing(self) bool
```

##### `IsEditable`

```foundation
fn IsEditable(self) bool
```

##### `IsLive`

Whether the engine is there; without it the widget stays empty.

```foundation
fn IsLive(self) bool
```

##### `IsLoading`

```foundation
fn IsLoading(self) bool
```

##### `IsMuted`

```foundation
fn IsMuted(self) bool
```

##### `IsPlayingAudio`

```foundation
fn IsPlayingAudio(self) bool
```

##### `IsResponsive`

```foundation
fn IsResponsive(self) bool
```

##### `IsTransparent`

```foundation
fn IsTransparent(self) bool
```

##### `KeepsPasswords`

Whether the page offers to keep passwords and fills the saved ones.

```foundation
fn KeepsPasswords(self) bool
```

##### `Load`

```foundation
fn Load(self, uri String) void
```

##### `LoadAlternateHtml`

Shows a document in place of the page at uri, such as an error page.

```foundation
fn LoadAlternateHtml(self, html String, uri String, base Option<String>) void
```

##### `LoadHtml`

Shows a document held in memory; its relative links start from base.

```foundation
fn LoadHtml(self, html String, base Option<String>) void
```

##### `MimeType`

The type of the document shown.

```foundation
fn MimeType(self) String
```

##### `OnCertificateFailed`

The address and the flags of what is wrong with the certificate; true when the handler showed the failure.

```foundation
fn OnCertificateFailed(self, $handler fn(String, i32) bool) u64
```

##### `OnChanged`

Follows the properties uri, title, estimated-load-progress, is-loading, is-playing-audio, is-muted, page-icons,
zoom-level, theme-color, camera-capture-state, microphone-capture-state and display-capture-state.

```foundation
fn OnChanged(self, property String, $handler fn() void) u64
```

##### `OnClose`

```foundation
fn OnClose(self, $handler fn() void) u64
```

##### `OnContextMenu`

Changes the menu before it is shown; false shows none.

```foundation
fn OnContextMenu(self, $handler fn(&WebContextMenu) bool) u64
```

##### `OnCreate`

The page wants another page: the handler returns the Page of a view created with this one as Related, or zero.

```foundation
fn OnCreate(self, $handler fn(WebNavigation) u64) u64
```

##### `OnFind`

The engine counted or found the text searched for: the number of matches, none when it is missing.

```foundation
fn OnFind(self, $handler fn(WebFindResult) void) u64
```

##### `OnFullscreen`

The page enters or leaves full screen; true keeps the engine from showing it.

```foundation
fn OnFullscreen(self, $handler fn(bool) bool) u64
```

##### `OnHistoryChanged`

```foundation
fn OnHistoryChanged(self, $handler fn() void) u64
```

##### `OnLoad`

```foundation
fn OnLoad(self, $handler fn(WebLoadEvent) void) u64
```

##### `OnLoadFailed`

The handler returns true when it showed the failure itself.

```foundation
fn OnLoadFailed(self, $handler fn(WebLoadError) bool) u64
```

##### `OnMouseTarget`

```foundation
fn OnMouseTarget(self, $handler fn(WebHit) void) u64
```

##### `OnPermission`

```foundation
fn OnPermission(self, $handler fn(WebPermission) bool) u64
```

##### `OnPolicy`

Decides what happens to a navigation, a new window or a response.

```foundation
fn OnPolicy(self, $handler fn(WebPolicyRequest) WebPolicy) u64
```

##### `OnTerminated`

```foundation
fn OnTerminated(self, $handler fn(WebTermination) void) u64
```

##### `Page`

Identifies the page while it is open, as WebViewOptions.Related and the create handler want it.

```foundation
fn Page(self) u64
```

##### `PrintTo`

Prints the whole document into a PDF file and tells whether it was written.

```foundation
fn PrintTo(self, path String, paper WebPaper, $done fn(bool) void) void
```

##### `Progress`

How far the load is, from zero to one.

```foundation
fn Progress(self) f64
```

##### `Reload`

```foundation
fn Reload(self) void
```

##### `ReloadBypassCache`

```foundation
fn ReloadBypassCache(self) void
```

##### `RestoreSessionState`

```foundation
fn RestoreSessionState(self, state bytes.Bytes) bool
```

##### `Run`

Runs a script whose result nobody waits for.

```foundation
fn Run(self, script String) void
```

##### `SaveTo`

Saves the page with everything it shows as one MHTML file.

```foundation
fn SaveTo(self, path String, $done fn(Option<String>) void) void
```

##### `Session`

```foundation
fn Session(self) WebSession
```

##### `SessionState`

The session state of the page, to open it again as it is.

```foundation
fn SessionState(self) Option<own bytes.Bytes>
```

##### `SetApplicationId`

Runs the page for an application: it is never put to sleep, and the desktop keeps its permissions.

```foundation
fn SetApplicationId(self, application String) void
```

##### `SetEditable`

```foundation
fn SetEditable(self, editable bool) void
```

##### `SetKeepsPasswords`

```foundation
fn SetKeepsPasswords(self, wanted bool) void
```

##### `SetKeepsRunning`

Keeps the page running while it is hidden: it is never frozen nor put to sleep.

```foundation
fn SetKeepsRunning(self, keeps bool) void
```

##### `SetMuted`

```foundation
fn SetMuted(self, muted bool) void
```

##### `SetTab`

Tells the extensions whether the page is a tab of a window.

```foundation
fn SetTab(self, tab bool) void
```

##### `SetTransparent`

Lets the window show through the page where it paints nothing.

```foundation
fn SetTransparent(self, transparent bool) void
```

##### `SetZoom`

```foundation
fn SetZoom(self, level f64) void
```

##### `Settings`

```foundation
fn Settings(self) WebSettings
```

##### `ShowInspector`

Opens the developer tools of the page; false when they are not installed or not asked for.

```foundation
fn ShowInspector(self) bool
```

##### `Snapshot`

Draws the visible part of the page, or the whole document, into a texture.

```foundation
fn Snapshot(self, whole bool, transparent bool, $done fn(Option<sit.Texture>) void) void
```

##### `Stop`

```foundation
fn Stop(self) void
```

##### `TerminateProcess`

```foundation
fn TerminateProcess(self) void
```

##### `ThemeColor`

The theme colour the page asks for: red, green, blue and alpha from zero to one.

```foundation
fn ThemeColor(self) Option<[4]f64>
```

##### `Title`

```foundation
fn Title(self) String
```

##### `TryClose`

Asks the page whether it may close; it answers with the close handler.

```foundation
fn TryClose(self) void
```

##### `Uri`

```foundation
fn Uri(self) String
```

##### `Zoom`

```foundation
fn Zoom(self) f64
```

### `WebViewOptions`

What a page is created with; parts left at zero use the defaults of the engine.

```foundation
struct WebViewOptions
```

#### Fields

##### `Session`

```foundation
Session WebSession
```

##### `Context`

```foundation
Context WebContext
```

##### `Content`

```foundation
Content WebContent
```

##### `Settings`

```foundation
Settings WebSettings
```

##### `Related`

The page this one opens from; they share the session and the process.

```foundation
Related u64
```

##### `Autoplay`

```foundation
Autoplay WebAutoplay
```

##### `Automation`

```foundation
Automation bool
```

### `WebVisit`

An entry of the history of a page and how far it is from the one shown.

```foundation
struct WebVisit
```

#### Fields

##### `Uri`

```foundation
Uri String
```

##### `Title`

```foundation
Title String
```

##### `Offset`

```foundation
Offset i32
```

## Enums

### `WebAutoplay`

Whether media may play before the user asks for it.

```foundation
enum WebAutoplay
```

#### Variants

##### `Default`

```foundation
Default
```

##### `Allow`

```foundation
Allow
```

##### `AllowWithoutSound`

```foundation
AllowWithoutSound
```

##### `Deny`

```foundation
Deny
```

### `WebCacheModel`

How much the engine keeps in memory to go back and forth.

```foundation
enum WebCacheModel
```

#### Variants

##### `DocumentViewer`

```foundation
DocumentViewer
```

##### `WebBrowser`

```foundation
WebBrowser
```

##### `DocumentBrowser`

```foundation
DocumentBrowser
```

### `WebCookiePolicy`

Which cookies a session keeps.

```foundation
enum WebCookiePolicy
```

#### Variants

##### `Always`

```foundation
Always
```

##### `Never`

```foundation
Never
```

##### `NoThirdParty`

```foundation
NoThirdParty
```

### `WebLoadEvent`

The steps of a page load.

```foundation
enum WebLoadEvent
```

#### Variants

##### `Started`

```foundation
Started
```

##### `Redirected`

```foundation
Redirected
```

##### `Committed`

```foundation
Committed
```

##### `Finished`

```foundation
Finished
```

### `WebMenuAction`

The stock entries of the menu of a page.

```foundation
enum WebMenuAction
```

#### Variants

##### `Custom`

```foundation
Custom
```

##### `Separator`

```foundation
Separator
```

##### `OpenLink`

```foundation
OpenLink
```

##### `OpenLinkInNewWindow`

```foundation
OpenLinkInNewWindow
```

##### `DownloadLink`

```foundation
DownloadLink
```

##### `CopyLink`

```foundation
CopyLink
```

##### `OpenImageInNewWindow`

```foundation
OpenImageInNewWindow
```

##### `DownloadImage`

```foundation
DownloadImage
```

##### `CopyImage`

```foundation
CopyImage
```

##### `OpenFrameInNewWindow`

```foundation
OpenFrameInNewWindow
```

##### `GoBack`

```foundation
GoBack
```

##### `GoForward`

```foundation
GoForward
```

##### `Stop`

```foundation
Stop
```

##### `Reload`

```foundation
Reload
```

##### `Copy`

```foundation
Copy
```

##### `Cut`

```foundation
Cut
```

##### `Paste`

```foundation
Paste
```

##### `SpellingGuess`

```foundation
SpellingGuess
```

##### `NoGuesses`

```foundation
NoGuesses
```

##### `IgnoreSpelling`

```foundation
IgnoreSpelling
```

##### `LearnSpelling`

```foundation
LearnSpelling
```

##### `IgnoreGrammar`

```foundation
IgnoreGrammar
```

##### `FontMenu`

```foundation
FontMenu
```

##### `Bold`

```foundation
Bold
```

##### `Italic`

```foundation
Italic
```

##### `Underline`

```foundation
Underline
```

##### `Outline`

```foundation
Outline
```

##### `InspectElement`

```foundation
InspectElement
```

##### `OpenVideoInNewWindow`

```foundation
OpenVideoInNewWindow
```

##### `OpenAudioInNewWindow`

```foundation
OpenAudioInNewWindow
```

##### `CopyVideoLink`

```foundation
CopyVideoLink
```

##### `CopyAudioLink`

```foundation
CopyAudioLink
```

##### `ToggleMediaControls`

```foundation
ToggleMediaControls
```

##### `ToggleMediaLoop`

```foundation
ToggleMediaLoop
```

##### `EnterVideoFullscreen`

```foundation
EnterVideoFullscreen
```

##### `MediaPlay`

```foundation
MediaPlay
```

##### `MediaPause`

```foundation
MediaPause
```

##### `MediaMute`

```foundation
MediaMute
```

##### `DownloadVideo`

```foundation
DownloadVideo
```

##### `DownloadAudio`

```foundation
DownloadAudio
```

### `WebNavigationType`

How a navigation started.

```foundation
enum WebNavigationType
```

#### Variants

##### `LinkClicked`

```foundation
LinkClicked
```

##### `FormSubmitted`

```foundation
FormSubmitted
```

##### `BackForward`

```foundation
BackForward
```

##### `Reload`

```foundation
Reload
```

##### `FormResubmitted`

```foundation
FormResubmitted
```

##### `Other`

```foundation
Other
```

### `WebPermissionKind`

What a page asks to use.

```foundation
enum WebPermissionKind
```

#### Variants

##### `MediaKeys`

```foundation
MediaKeys
```

##### `UserMedia`

```foundation
UserMedia
```

##### `Location`

```foundation
Location
```

##### `Notifications`

```foundation
Notifications
```

##### `PointerLock`

```foundation
PointerLock
```

##### `DeviceList`

```foundation
DeviceList
```

##### `SiteData`

```foundation
SiteData
```

##### `Other`

```foundation
Other
```

### `WebPolicy`

The answer to a policy request.

```foundation
enum WebPolicy
```

#### Variants

##### `Undecided`

Leaves the choice to the engine.

```foundation
Undecided
```

##### `Use`

```foundation
Use
```

##### `Ignore`

```foundation
Ignore
```

##### `Download`

```foundation
Download
```

##### `UseWithAutoplay`

Goes on with the given autoplay policy for the new page.

```foundation
UseWithAutoplay(WebAutoplay)
```

### `WebPolicyKind`

What a policy request is about.

```foundation
enum WebPolicyKind
```

#### Variants

##### `Navigation`

```foundation
Navigation
```

##### `NewWindow`

```foundation
NewWindow
```

##### `Response`

```foundation
Response
```

### `WebScriptTime`

When a script runs.

```foundation
enum WebScriptTime
```

#### Variants

##### `DocumentStart`

```foundation
DocumentStart
```

##### `DocumentEnd`

```foundation
DocumentEnd
```

### `WebTermination`

Why the process of a page ended.

```foundation
enum WebTermination
```

#### Variants

##### `Crashed`

```foundation
Crashed
```

##### `ExceededMemory`

```foundation
ExceededMemory
```

##### `Requested`

```foundation
Requested
```

### `WebValueKind`

What a script returned.

```foundation
enum WebValueKind
```

#### Variants

##### `Undefined`

```foundation
Undefined
```

##### `Null`

```foundation
Null
```

##### `Boolean`

```foundation
Boolean
```

##### `Number`

```foundation
Number
```

##### `Text`

```foundation
Text
```

##### `List`

```foundation
List
```

##### `Object`

```foundation
Object
```

##### `Function`

```foundation
Function
```

## Functions

### `ClickWebExtension`

Presses the button of an extension that has no popup.

```foundation
fn ClickWebExtension(id String) void
```

### `DefaultWebContext`

The context pages use when none is given.

```foundation
fn DefaultWebContext() WebContext
```

### `DefaultWebSession`

The session pages use when none is given; its data stays on disk.

```foundation
fn DefaultWebSession() WebSession
```

### `EngineAvailable`

Whether web pages can be shown on this system.

```foundation
fn EngineAvailable() bool
```

### `EngineError`

Why the engine did not start, empty when it did.

```foundation
fn EngineError() String
```

### `HostOf`

The host of an address in lower case, empty when it has none.

```foundation
fn HostOf(uri String) String
```

### `InspectorAvailable`

```foundation
fn InspectorAvailable() bool
```

### `InstallWebExtension`

Installs the extension unpacked in a folder on every page; returns its identifier or the name of what is wrong with it.

```foundation
fn InstallWebExtension(path String) Result<String, String>
```

### `InstallWebRuleSet`

Puts request rules on every page, written like those of an extension: a JSON array of block, allow, redirect and header
rules. They take the place of the set with the same id. False when the text is no such array; done tells why the engine
refused them.

```foundation
fn InstallWebRuleSet(id String, rules String, $done fn(Option<String>) void) bool
```

### `NewEphemeralWebSession`

A session that forgets everything when the program ends.

```foundation
fn NewEphemeralWebSession() WebSession
```

### `NewWebContent`

```foundation
fn NewWebContent() WebContent
```

### `NewWebContentTarget`

```foundation
fn NewWebContentTarget() WebContentTarget
```

### `NewWebContext`

A context with its own limits; TimeZone, when it is not empty, takes the place of the one of the system.

```foundation
fn NewWebContext(limits Option<WebMemoryLimits>, timeZone String) WebContext
```

### `NewWebFilterStore`

```foundation
fn NewWebFilterStore(directory String) WebFilterStore
```

### `NewWebSession`

A session with its own folders.

```foundation
fn NewWebSession(dataDirectory String, cacheDirectory String) WebSession
```

### `NewWebSettings`

```foundation
fn NewWebSettings() WebSettings
```

### `NewWebView`

Creates a page with the default session.

```foundation
fn NewWebView() WebView
```

### `NewWebViewOptions`

```foundation
fn NewWebViewOptions() WebViewOptions
```

### `NewWebViewWith`

Creates a page.

```foundation
fn NewWebViewWith(options WebViewOptions) WebView
```

### `OnWebExtensionActionChanged`

An extension changed the title, the popup or the badge of its button.

```foundation
fn OnWebExtensionActionChanged($handler fn(String) void) u64
```

### `OnWebExtensionActivateTab`

The application brings the tab of a page to the front.

```foundation
fn OnWebExtensionActivateTab($handler fn(u64) void) u64
```

### `OnWebExtensionCloseTab`

The application closes the tab of a page.

```foundation
fn OnWebExtensionCloseTab($handler fn(u64) void) u64
```

### `OnWebExtensionOpenPopup`

An extension wants its popup shown.

```foundation
fn OnWebExtensionOpenPopup($handler fn(String) void) u64
```

### `OnWebExtensionOpenTab`

The application opens a tab with an address, in front when the flag is true, and returns the Page of its view or zero.

```foundation
fn OnWebExtensionOpenTab($handler fn(String, bool) u64) u64
```

### `RemoveWebExtension`

Takes an extension away from every page.

```foundation
fn RemoveWebExtension(id String) void
```

### `RemoveWebRuleSet`

Takes a set of request rules away from every page and from the disk.

```foundation
fn RemoveWebRuleSet(id String) void
```

### `SetNetworkMemoryLimits`

Limits the memory of the network process; it counts for sessions made later.

```foundation
fn SetNetworkMemoryLimits(limits WebMemoryLimits) void
```

### `WebDataAll`

```foundation
fn WebDataAll() i32
```

### `WebDataCookies`

```foundation
fn WebDataCookies() i32
```

### `WebDataDeviceSalt`

```foundation
fn WebDataDeviceSalt() i32
```

### `WebDataDiskCache`

```foundation
fn WebDataDiskCache() i32
```

### `WebDataDocumentCache`

```foundation
fn WebDataDocumentCache() i32
```

### `WebDataIndexedDatabases`

```foundation
fn WebDataIndexedDatabases() i32
```

### `WebDataLocalStorage`

```foundation
fn WebDataLocalStorage() i32
```

### `WebDataMemoryCache`

The kinds of website data, combined by adding them.

```foundation
fn WebDataMemoryCache() i32
```

### `WebDataOfflineCache`

```foundation
fn WebDataOfflineCache() i32
```

### `WebDataSecurityPolicy`

```foundation
fn WebDataSecurityPolicy() i32
```

### `WebDataServiceWorkers`

```foundation
fn WebDataServiceWorkers() i32
```

### `WebDataSessionStorage`

```foundation
fn WebDataSessionStorage() i32
```

### `WebDataTracking`

```foundation
fn WebDataTracking() i32
```

### `WebExtensionAction`

Describes the button of an extension in JSON: id, name, title, popup, badge and icon.

```foundation
fn WebExtensionAction(id String) Option<String>
```

### `WebExtensions`

The identifiers of the installed extensions, in the order they came.

```foundation
fn WebExtensions() col.Vec<String>
```

### `WebFindAtWordStarts`

```foundation
fn WebFindAtWordStarts() u32
```

### `WebFindBackwards`

```foundation
fn WebFindBackwards() u32
```

### `WebFindCaseInsensitive`

The search options, combined by adding them.

```foundation
fn WebFindCaseInsensitive() u32
```

### `WebFindMedialCapital`

```foundation
fn WebFindMedialCapital() u32
```

### `WebFindWrapAround`

```foundation
fn WebFindWrapAround() u32
```

### `WebPaperA4`

The A4 sheet with margins of a quarter of an inch.

```foundation
fn WebPaperA4() WebPaper
```
