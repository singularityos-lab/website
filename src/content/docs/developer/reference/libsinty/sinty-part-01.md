---
title: sinty part 1 of 10
description: Public Foundation API of sinty, part 1 of 10, generated from the .fn sources.
sidebar:
  order: 1.0909090909090908
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sinty).

Part 1 of 10 of the sinty reference (94 declarations).

- [Package overview](/developer/reference/libsinty/sinty/)
- [Next part](/developer/reference/libsinty/sinty-part-02/)

## Types

### `AboutInfo`

Holds what the About dialog shows. Empty fields are left out.

```foundation
struct AboutInfo
```

#### Fields

##### `Name`

Holds the human-readable application name.

```foundation
Name String
```

##### `Icon`

Holds the icon name of the application.

```foundation
Icon String
```

##### `Version`

Holds the version, such as "1.0.0".

```foundation
Version String
```

##### `Description`

Holds a one-line description of the application.

```foundation
Description String
```

##### `Website`

Holds the project website URI.

```foundation
Website String
```

##### `License`

Holds the human-readable license name.

```foundation
License String
```

##### `Credits`

Holds a credits line, such as data providers.

```foundation
Credits String
```

### `Account`

Singularity.Accounts.Account.

```foundation
struct Account
```

Implements: `col.Cloner<Account>`.

#### Methods

##### `Attention`

Account.attention.

```foundation
fn Attention(self) String
```

##### `Auth`

Account.auth.

```foundation
fn Auth(self) String
```

##### `Clone`

```foundation
fn Clone(self) Account
```

##### `DisconnectChanged`

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `DisplayName`

Account.display_name.

```foundation
fn DisplayName(self) String
```

##### `ForgetTokens`

```foundation
fn ForgetTokens(self) void
```

##### `GetCredentials`

Account.get_credentials.

```foundation
fn GetCredentials(self, capability AccountsCapability, refresh bool, $done fn(Result<AccountsCredentials, String>) void) void
```

##### `GetEndpoint`

Account.get_endpoint.

```foundation
fn GetEndpoint(self, key String) Option<String>
```

##### `GetEndpointKeys`

Account.get_endpoint_keys.

```foundation
fn GetEndpointKeys(self) col.Vec<String>
```

##### `GetGraphMailCredentials`

Account.get_graph_mail_credentials.

```foundation
fn GetGraphMailCredentials(self, refresh bool, $done fn(Result<AccountsCredentials, String>) void) void
```

##### `GetSupported`

Account.get_supported.

```foundation
fn GetSupported(self) col.Vec<AccountsCapability>
```

##### `HasCapability`

Account.has_capability.

```foundation
fn HasCapability(self, capability AccountsCapability) bool
```

##### `Healthy`

Account.healthy.

```foundation
fn Healthy(self) bool
```

##### `IconName`

Account.icon_name.

```foundation
fn IconName(self) String
```

##### `Id`

Account.id.

```foundation
fn Id(self) String
```

##### `Identity`

Account.identity.

```foundation
fn Identity(self) String
```

##### `OnChanged`

Account.changed.

```foundation
fn OnChanged(self, $handler fn() void) i32
```

##### `Provider`

Account.provider.

```foundation
fn Provider(self) String
```

##### `ProviderName`

Account.provider_name.

```foundation
fn ProviderName(self) String
```

##### `ReportProblem`

Account.report_problem.

```foundation
fn ReportProblem(self, capability AccountsCapability, reason String, $done fn() void) void
```

##### `Server`

Account.server.

```foundation
fn Server(self) String
```

##### `StepUp`

Account.step_up.

```foundation
fn StepUp(self, acr String, $done fn(Result<void, String>) void) void
```

##### `Supports`

Account.supports.

```foundation
fn Supports(self, capability AccountsCapability) bool
```

##### `SymbolicIconName`

Account.symbolic_icon_name.

```foundation
fn SymbolicIconName(self) String
```

### `AccountAnswer`

The answer to an account request, whatever its status.

```foundation
struct AccountAnswer
```

#### Fields

##### `Answer`

```foundation
Answer HttpAnswer
```

##### `Url`

Address that answered, after redirects.

```foundation
Url String
```

#### Methods

##### `StepUpAcr`

Returns the assurance level the server asks a new confirmation for: none when it asks nothing, empty when it names no level.

```foundation
fn StepUpAcr(self) Option<String>
```

### `AccountClient`

Sends requests on behalf of one capability of an account: adds its credentials, retries once with a
fresh token, follows redirects for every method and keeps credentials on the original host only.

```foundation
struct AccountClient
```

Implements: `col.Cloner<AccountClient>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) AccountClient
```

##### `Send`

Sends a request and hands over the answer whatever its status; rejected credentials are a problem.

```foundation
fn Send(self, $call HttpCall, $done fn(Result<AccountAnswer, AccountProblem>) void) void
```

### `AccountProblem`

The failure of an account request.

```foundation
struct AccountProblem
```

#### Fields

##### `Kind`

```foundation
Kind AccountProblemKind
```

##### `Message`

```foundation
Message String
```

### `AccountsCredentials`

Singularity.Accounts.AccountCredentials.

```foundation
struct AccountsCredentials
```

#### Fields

##### `Username`

```foundation
Username String
```

##### `Secret`

```foundation
Secret String
```

##### `Mechanism`

```foundation
Mechanism String
```

#### Methods

##### `AuthorizationHeader`

AccountCredentials.authorization_header.

```foundation
fn AuthorizationHeader(self) Option<String>
```

##### `IsToken`

AccountCredentials.is_token.

```foundation
fn IsToken(self) bool
```

##### `Xoauth2Response`

AccountCredentials.xoauth2_response.

```foundation
fn Xoauth2Response(self) String
```

### `AccountsManager`

Singularity.Accounts.Manager.

```foundation
struct AccountsManager
```

#### Methods

##### `AddAccount`

Manager.add_account.

```foundation
fn AddAccount(self, provider String, settings col.Map<String>, secret String, $done fn(Result<String, String>) void) void
```

##### `Available`

Manager.available.

```foundation
fn Available(self) bool
```

##### `BeginSignIn`

Manager.begin_sign_in.

```foundation
fn BeginSignIn(self, provider String, settings col.Map<String>, $done fn(String, String, String) void) void
```

##### `CancelSignIn`

Manager.cancel_sign_in.

```foundation
fn CancelSignIn(self, flowId String) void
```

##### `CompleteSignIn`

Manager.complete_sign_in.

```foundation
fn CompleteSignIn(self, flowId String, address String, $done fn(String) void) void
```

##### `DisconnectAccountAdded`

```foundation
fn DisconnectAccountAdded(self, id i32) void
```

##### `DisconnectAccountChanged`

```foundation
fn DisconnectAccountChanged(self, id i32) void
```

##### `DisconnectAccountRemoved`

```foundation
fn DisconnectAccountRemoved(self, id i32) void
```

##### `DisconnectNeedsAttention`

```foundation
fn DisconnectNeedsAttention(self, id i32) void
```

##### `DisconnectReloaded`

```foundation
fn DisconnectReloaded(self, id i32) void
```

##### `DisconnectSignInFinished`

```foundation
fn DisconnectSignInFinished(self, id i32) void
```

##### `DisconnectSignInWindowClosed`

```foundation
fn DisconnectSignInWindowClosed(self, id i32) void
```

##### `GetAccount`

Manager.get_account.

```foundation
fn GetAccount(self, id String) Option<Account>
```

##### `GetAccounts`

Manager.get_accounts.

```foundation
fn GetAccounts(self) col.Vec<Account>
```

##### `GetAccountsFor`

Manager.get_accounts_for.

```foundation
fn GetAccountsFor(self, capability AccountsCapability) col.Vec<Account>
```

##### `LastError`

Manager.last_error.

```foundation
fn LastError(self) String
```

##### `ListProviders`

Manager.list_providers.

```foundation
fn ListProviders(self, $done fn(Result<col.Vec<AccountsProviderInfo>, String>) void) void
```

##### `Load`

Manager.load.

```foundation
fn Load(self, $done fn() void) void
```

##### `OnAccountAdded`

Manager.account_added.

```foundation
fn OnAccountAdded(self, $handler fn(Account) void) i32
```

##### `OnAccountChanged`

Manager.account_changed.

```foundation
fn OnAccountChanged(self, $handler fn(Account) void) i32
```

##### `OnAccountRemoved`

Manager.account_removed.

```foundation
fn OnAccountRemoved(self, $handler fn(Account) void) i32
```

##### `OnNeedsAttention`

Manager.needs_attention.

```foundation
fn OnNeedsAttention(self, $handler fn(Account, String) void) i32
```

##### `OnReloaded`

Manager.reloaded.

```foundation
fn OnReloaded(self, $handler fn() void) i32
```

##### `OnSignInFinished`

Manager.sign_in_finished.

```foundation
fn OnSignInFinished(self, $handler fn(String, String, String) void) i32
```

##### `OnSignInWindowClosed`

Manager.sign_in_window_closed.

```foundation
fn OnSignInWindowClosed(self, $handler fn(String, bool) void) i32
```

##### `OpenSignInWindow`

Manager.open_sign_in_window.

```foundation
fn OpenSignInWindow(self, flowId String, url String, providerName String, providerIcon String, $done fn(bool) void) void
```

##### `Reload`

Manager.reload.

```foundation
fn Reload(self, $done fn() void) void
```

##### `RemoveAccount`

Manager.remove_account.

```foundation
fn RemoveAccount(self, account Account, $done fn(String) void) void
```

##### `SetCapabilityEnabled`

Manager.set_capability_enabled.

```foundation
fn SetCapabilityEnabled(self, account Account, capability AccountsCapability, enabled bool, $done fn(String) void) void
```

##### `SetDisplayName`

Manager.set_display_name.

```foundation
fn SetDisplayName(self, account Account, name String, $done fn(String) void) void
```

##### `SetMailImapFallback`

Manager.set_mail_imap_fallback.

```foundation
fn SetMailImapFallback(self, account Account, enabled bool, $done fn(String) void) void
```

##### `SetOauthClient`

Manager.set_oauth_client.

```foundation
fn SetOauthClient(self, provider String, clientId String, clientSecret String, $done fn(String) void) void
```

##### `UpdatePassword`

Manager.update_password.

```foundation
fn UpdatePassword(self, account Account, secret String, $done fn(String) void) void
```

### `AccountsProviderInfo`

Singularity.Accounts.ProviderInfo.

```foundation
struct AccountsProviderInfo
```

Implements: `col.Cloner<AccountsProviderInfo>`.

#### Fields

##### `Id`

```foundation
Id String
```

##### `Name`

```foundation
Name String
```

##### `Description`

```foundation
Description String
```

##### `IconName`

```foundation
IconName String
```

##### `Auth`

```foundation
Auth String
```

##### `Capabilities`

```foundation
Capabilities col.Vec<String>
```

##### `Configured`

```foundation
Configured bool
```

##### `ClientSource`

```foundation
ClientSource String
```

##### `ClientPath`

```foundation
ClientPath String
```

##### `ClientId`

```foundation
ClientId String
```

##### `ClientHasSecret`

```foundation
ClientHasSecret bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) AccountsProviderInfo
```

### `Action`

Callback for a step that reports nothing.

```foundation
struct Action
```

#### Methods

##### `Call`

```foundation
fn Call(self) void
```

##### `Clone`

```foundation
fn Clone(self) Action
```

### `ActionRow`

Holds a row with a title, an optional subtitle and suffix widgets.

```foundation
struct ActionRow
```

#### Fields

##### `Row`

Holds the list row.

```foundation
Row sit.ListBoxRow
```

#### Methods

##### `Activate`

```foundation
fn Activate(self) void
```

##### `AddPrefix`

Adds a widget before the icon and the labels.

```foundation
fn AddPrefix(self, widget sit.Widget) void
```

##### `AddSuffix`

Adds a widget at the end of the row.

```foundation
fn AddSuffix(self, widget sit.Widget) void
```

##### `AsWidget`

```foundation
fn AsWidget(self) sit.WidgetRef
```

##### `OnActivated`

```foundation
fn OnActivated(self, $handler fn() void) void
```

##### `PrependSuffix`

Adds a widget before the other suffix widgets.

```foundation
fn PrependSuffix(self, widget sit.Widget) void
```

##### `SetIconName`

```foundation
fn SetIconName(self, iconName String) void
```

##### `SetSubtitle`

```foundation
fn SetSubtitle(self, subtitle String) void
```

##### `SetTitle`

Changes the title. An entry that still shows the title as its placeholder follows it.

```foundation
fn SetTitle(self, title String) void
```

##### `Subtitle`

```foundation
fn Subtitle(self) String
```

##### `Title`

```foundation
fn Title(self) String
```

### `AdaptiveBin`

Holds a child built for the form factor of its window, and builds it
again when the window moves to a form factor of another kind.

```foundation
struct AdaptiveBin
```

#### Fields

##### `Widget`

Holds the bin.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `Kind`

Returns the form factor the child was built for.

```foundation
fn Kind(self) FormFactorKind
```

##### `Rebuild`

Builds the child again for the current form factor.

```foundation
fn Rebuild(self) void
```

### `AgentAct`

An intent the system agent runs here, with its arguments as a JSON object.

```foundation
struct AgentAct
```

#### Fields

##### `Intent`

```foundation
Intent String
```

##### `Arguments`

```foundation
Arguments String
```

### `AgentCall`

Holds one call from the system agent, read with AgentCallOf.

```foundation
struct AgentCall
```

#### Fields

##### `Call`

Holds the call to answer.

```foundation
Call Call
```

##### `Method`

Names the method: ListIntents, Context or Invoke.

```foundation
Method String
```

##### `Intent`

Names the intent invoked.

```foundation
Intent String
```

##### `Arguments`

Holds the arguments of the intent as a JSON object.

```foundation
Arguments String
```

### `AgentPresence`

Sinty AI as a collaborator of this application. It joins when the system agent runs an intent here.

```foundation
struct AgentPresence
```

#### Methods

##### `Active`

Tells whether the agent is working here.

```foundation
fn Active(self) bool
```

##### `Claim`

Tells the presence that a session shows the agent among its people.

```foundation
fn Claim(self) void
```

##### `ConnectActing`

Adds a handler for every intent the agent runs.

```foundation
fn ConnectActing(self, $handler fn(AgentAct) void) i32
```

##### `ConnectJoined`

Adds a handler that runs when the agent starts working here.

```foundation
fn ConnectJoined(self, $handler fn() void) i32
```

##### `ConnectLeft`

Adds a handler that runs when the agent stops working here.

```foundation
fn ConnectLeft(self, $handler fn() void) i32
```

##### `DisconnectActing`

Removes a handler added with ConnectActing.

```foundation
fn DisconnectActing(self, id i32) void
```

##### `DisconnectJoined`

Removes a handler added with ConnectJoined.

```foundation
fn DisconnectJoined(self, id i32) void
```

##### `DisconnectLeft`

Removes a handler added with ConnectLeft.

```foundation
fn DisconnectLeft(self, id i32) void
```

##### `Intent`

Returns the intent the agent runs, or empty.

```foundation
fn Intent(self) String
```

##### `Name`

Returns the name shown for the agent.

```foundation
fn Name(self) String
```

##### `OwnedName`

Returns the name other people see for the agent of an owner.

```foundation
fn OwnedName(self, owner String) String
```

##### `Release`

Ends a Claim.

```foundation
fn Release(self) void
```

##### `Touch`

Notes that the agent runs an intent, and lets it leave after a while without one.

```foundation
fn Touch(self, intent String, arguments String) void
```

### `AnchoredDrag`

Measures drag travel in surface coordinates as the dragged widget moves.

```foundation
struct AnchoredDrag
```

#### Fields

##### `Gesture`

```foundation
Gesture sit.GestureDrag
```

#### Methods

##### `TravelX`

```foundation
fn TravelX(self) f64
```

##### `TravelY`

```foundation
fn TravelY(self) f64
```

### `Animation`

Owns a reference to an animation driven by a widget's frame clock or by
the manual clock of Motion.

Progress comes from elapsed time, never from a frame count, so an
animation lasts the same at any refresh rate. Elapsed time follows the
duration scale and the manual clock of Motion. A playing animation keeps
itself alive until it finishes.

```foundation
struct Animation
```

#### Methods

##### `AddFrame`

Adds a keyframe at an offset from 0 to 1, reached with a curve.

```foundation
fn AddFrame(self, offset f64, value f64, curve Curve) void
```

##### `Delay`

Returns the delay in milliseconds.

```foundation
fn Delay(self) u32
```

##### `Drive`

Drives the animation with the frame clock of a widget; without one
it advances only with the manual clock or a fallback timer. The
animation does not keep the widget alive: it resets when the widget
is disposed.

```foundation
fn Drive(self, widget sit.Widget) void
```

##### `Duration`

Returns the duration in milliseconds.

```foundation
fn Duration(self) u32
```

##### `Ease`

Returns the eased progress at a linear progress t.

```foundation
fn Ease(self, t f64) f64
```

##### `Elapsed`

Returns the milliseconds elapsed since the end of the delay.

```foundation
fn Elapsed(self) f64
```

##### `EstimatedDuration`

Returns the milliseconds a spring needs to settle.

```foundation
fn EstimatedDuration(self) f64
```

##### `From`

Returns the start value.

```foundation
fn From(self) f64
```

##### `IsPlaying`

Tells whether the animation is playing.

```foundation
fn IsPlaying(self) bool
```

##### `OnDone`

Runs a handler each time the animation reaches its final value.

```foundation
fn OnDone(self, $handler fn() void) void
```

##### `OnTick`

Runs a handler on every frame while playing.

```foundation
fn OnTick(self, $handler fn() void) void
```

##### `OnValue`

Sends the value to a receiver on every frame and once more at the
end. The receiver is dropped when the animation finishes or resets.

```foundation
fn OnValue(self, $sink fn(f64) void) void
```

##### `OverrideVelocity`

Replaces the velocity of a running spring, keeping its target.

```foundation
fn OverrideVelocity(self, velocity f64) void
```

##### `Pause`

Pauses at the current frame; Play resumes.

```foundation
fn Pause(self) void
```

##### `Play`

Starts or resumes playback; it does nothing while playing.

```foundation
fn Play(self) void
```

##### `Release`

Lets a tracked spring go towards a value with the measured velocity.

```foundation
fn Release(self, to f64) void
```

##### `ReleaseWith`

Lets a tracked spring go towards a value with a given velocity.

```foundation
fn ReleaseWith(self, to f64, velocity f64) void
```

##### `Reset`

Stops without reaching the end, forgetting the value receiver.

```foundation
fn Reset(self) void
```

##### `Retarget`

Sends a spring towards a new value from where it is, keeping its
velocity; it starts the spring if it is not playing.

```foundation
fn Retarget(self, to f64) void
```

##### `SetBezier`

Follows a CSS-style cubic bezier.

```foundation
fn SetBezier(self, x1 f64, y1 f64, x2 f64, y2 f64) void
```

##### `SetClamp`

Stops a spring the first time it crosses the final value.

```foundation
fn SetClamp(self, clamp bool) void
```

##### `SetCurrent`

Moves a spring to a value, keeping its velocity.

```foundation
fn SetCurrent(self, value f64) void
```

##### `SetCurve`

Follows one of the Motion curves.

```foundation
fn SetCurve(self, curve Curve) void
```

##### `SetDamping`

Sets the damping of a spring.

```foundation
fn SetDamping(self, value f64) void
```

##### `SetDelay`

Sets the delay in milliseconds before the first moving frame.

```foundation
fn SetDelay(self, milliseconds u32) void
```

##### `SetDuration`

Sets the duration in milliseconds of a timed or keyframe animation.

```foundation
fn SetDuration(self, milliseconds u32) void
```

##### `SetEasing`

Sets the easing of a timed animation.

```foundation
fn SetEasing(self, easing Easing) void
```

##### `SetEpsilon`

Sets how close to rest a spring must be to stop.

```foundation
fn SetEpsilon(self, value f64) void
```

##### `SetFrom`

Sets the start value.

```foundation
fn SetFrom(self, value f64) void
```

##### `SetInitialVelocity`

Sets the velocity a spring starts with.

```foundation
fn SetInitialVelocity(self, velocity f64) void
```

##### `SetMass`

Sets the mass of a spring.

```foundation
fn SetMass(self, value f64) void
```

##### `SetReducedMode`

Sets what the animation does while Reduced Motion is on.

```foundation
fn SetReducedMode(self, mode ReducedMode) void
```

##### `SetStiffness`

Sets the stiffness of a spring.

```foundation
fn SetStiffness(self, value f64) void
```

##### `SetTo`

Sets the final value.

```foundation
fn SetTo(self, value f64) void
```

##### `Share`

Returns another owner of the same animation.

```foundation
fn Share(self) Animation
```

##### `Skip`

Jumps to the final value and finishes.

```foundation
fn Skip(self) void
```

##### `State`

Returns the playback state.

```foundation
fn State(self) AnimationState
```

##### `To`

Returns the final value.

```foundation
fn To(self) f64
```

##### `Track`

Follows a value the user drives, such as a finger, measuring its
velocity for Release.

```foundation
fn Track(self, value f64) void
```

##### `TrackAt`

Follows a driven value sampled at a time in microseconds.

```foundation
fn TrackAt(self, time f64, value f64) void
```

##### `Tracking`

Tells whether Track is following a driven value.

```foundation
fn Tracking(self) bool
```

##### `UseSpring`

Uses the physics of a Motion spring.

```foundation
fn UseSpring(self, spring Spring) void
```

##### `Value`

Returns the current value.

```foundation
fn Value(self) f64
```

##### `ValueAt`

Returns the keyframe value at a progress t from 0 to 1.

```foundation
fn ValueAt(self, t f64) f64
```

##### `Velocity`

Returns the current velocity in units per second.

```foundation
fn Velocity(self) f64
```

### `AnimationGroup`

Plays animations and other groups together or one after the other.

```foundation
struct AnimationGroup
```

#### Methods

##### `Add`

Adds an animation; a running parallel group starts it at once.

```foundation
fn Add(self, $child Animation) void
```

##### `AddGroup`

Adds a group as a child.

```foundation
fn AddGroup(self, $child AnimationGroup) void
```

##### `Delay`

Returns the delay in milliseconds.

```foundation
fn Delay(self) u32
```

##### `IsRunning`

Tells whether the group is playing.

```foundation
fn IsRunning(self) bool
```

##### `Len`

Returns the number of children.

```foundation
fn Len(self) u32
```

##### `Mode`

Tells whether the children play one after the other.

```foundation
fn Mode(self) GroupMode
```

##### `OnDone`

Runs a handler each time the group finishes.

```foundation
fn OnDone(self, $handler fn() void) void
```

##### `Play`

Starts the group; it keeps itself alive until it finishes.

```foundation
fn Play(self) void
```

##### `Reset`

Stops every child without finishing.

```foundation
fn Reset(self) void
```

##### `SetDelay`

Sets the delay before the group moves.

```foundation
fn SetDelay(self, milliseconds u32) void
```

##### `Share`

Returns another owner of the same group.

```foundation
fn Share(self) AnimationGroup
```

##### `Skip`

Jumps every child to its end.

```foundation
fn Skip(self) void
```

### `AppAgent`

Describes what an application lets the system agent do in it.

```foundation
struct AppAgent
```

#### Methods

##### `AddIntent`

Adds an intent. The schema is a JSON schema of its arguments.

```foundation
fn AddIntent(&self, name String, description String, schema String, risk IntentRisk) void
```

##### `Admit`

Tells whether a call comes from the system agent; when it does
not, it is refused here and false comes back.

```foundation
fn Admit(self, call AgentCall) bool
```

##### `HandleBuiltin`

Runs the intents every app has: the document, the ribbon, batches
and actions. Returns false for any other intent.

```foundation
fn HandleBuiltin(self, call AgentCall) bool
```

##### `ReplyContext`

Answers Context; extra is a JSON value about the app, or empty.

```foundation
fn ReplyContext(self, call AgentCall, extra String) void
```

##### `ReplyList`

Answers ListIntents.

```foundation
fn ReplyList(self, call AgentCall) void
```

### `AppDialog`

Holds a dialog: a card with a centred title, a close button and
content, kept above its parent window.

```foundation
struct AppDialog
```

#### Fields

##### `Window`

Holds the window.

```foundation
Window sit.Window
```

##### `Content`

Holds the content of the card.

```foundation
Content sit.Box
```

#### Methods

##### `AddCancelButton`

Creates the button that dismisses the dialog, for its footer.

```foundation
fn AddCancelButton(self, label String) sit.Button
```

##### `CloseDialog`

Closes the dialog, shrinking its card away, or runs the handler of OverrideCloseDialog.

```foundation
fn CloseDialog(self) void
```

##### `CloseDialogBase`

Closes the dialog without asking the handler of OverrideCloseDialog.

```foundation
fn CloseDialogBase(self) void
```

##### `OpenDialog`

Shows the dialog and focuses its first button when nothing else is.

```foundation
fn OpenDialog(self) void
```

##### `OverrideCloseDialog`

Overrides close_dialog, as a subclass does: the close button, Escape, the cancel button and CloseDialog call the handler.

```foundation
fn OverrideCloseDialog(self, $handler fn() void) void
```

##### `SetCancelButton`

Tells which button dismisses the dialog: Escape presses it and the
close button of the title bar is hidden.

```foundation
fn SetCancelButton(self, button sit.Button) void
```

##### `SetShowCloseButton`

Shows or hides the close button of the title bar.

```foundation
fn SetShowCloseButton(self, shown bool) void
```

##### `ShowsCloseButton`

Tells whether the title bar shows the close button.

```foundation
fn ShowsCloseButton(self) bool
```

### `AppHost`

The running application as its state sees it: actions, intents, holds and quitting.

```foundation
struct AppHost
```

#### Fields

##### `Application`

```foundation
Application Application
```

#### Methods

##### `AddCommand`

Adds an "app." action that runs a handler.

```foundation
fn AddCommand(self, name String, $handler fn() void) sit.SimpleAction
```

##### `AddIcons`

Adds a directory of icons from the data directories, such as "singularity-example/icons".

```foundation
fn AddIcons(self, relative String) void
```

##### `AddIntent`

Adds an intent for the system agent; the handler answers with ReplyIntent or FailIntent. Adding a name again replaces it.

```foundation
fn AddIntent(self, name String, description String, schema String, risk IntentRisk, $handler fn(AgentCall) void) void
```

##### `AddValueCommand`

Adds an "app." action that takes a value of a variant type, such as "s".

```foundation
fn AddValueCommand(self, name String, kind String, $handler fn(Variant) void) sit.SimpleAction
```

##### `DescribeAction`

Names a shortcut for the desktop, which lists the accelerators of the application; group may be empty.

```foundation
fn DescribeAction(self, detailedAction String, label String, group String) void
```

##### `EmitIntentEvent`

Tells the system agent that something happened; data is JSON, or empty for null.

```foundation
fn EmitIntentEvent(self, name String, data String) void
```

##### `Emitter`

Posts application messages, which reach AppState.Message.

```foundation
fn Emitter(self) Emitter
```

##### `Hold`

Keeps the application running without windows.

```foundation
fn Hold(self) void
```

##### `NewWindow`

Creates a window of the application; closing it destroys it, unless a close request handler answers true.

```foundation
fn NewWindow(self, title String, width i32, height i32) AppWindow
```

##### `Quit`

Ends the application once the current message is handled.

```foundation
fn Quit(self) void
```

##### `Release`

Undoes one Hold.

```foundation
fn Release(self) void
```

##### `SetContextProvider`

Sets what Context answers beside the active window, as JSON.

```foundation
fn SetContextProvider(self, $provider fn() String) void
```

##### `SetInactivityTimeout`

Sets how long the application stays without windows and holds, in milliseconds; a new activation starts the time again.
Without a call an application started by the bus stays 10 seconds and any other ends with its last window.
Zero keeps an application started by the bus until it quits, and ends any other with its last window.

```foundation
fn SetInactivityTimeout(self, milliseconds u32) void
```

### `AppLink`

An application to open, with the URI to hand it, or the Store page
of an application that is not installed.

```foundation
struct AppLink
```

#### Fields

##### `App`

The application that opens the link.

```foundation
App gio.AppInfo
```

##### `Uri`

The URI to open, or empty to just start the application.

```foundation
Uri String
```

##### `InStore`

Tells that the application is the Store showing the page of a
missing application.

```foundation
InStore bool
```

#### Methods

##### `Launch`

Starts the application with the URI; tells whether it started.

```foundation
fn Launch(self) bool
```

### `AppMenu`

Follows whether the desktop top panel shows application menus.

```foundation
struct AppMenu
```

#### Methods

##### `GlobalMenuInUse`

```foundation
fn GlobalMenuInUse(self) bool
```

##### `OnChanged`

```foundation
fn OnChanged(self, $handler fn() void) void
```

### `AppNotification`

A notification an application sends, as GNotification.

```foundation
struct AppNotification
```

#### Fields

##### `Title`

```foundation
Title String
```

##### `Body`

```foundation
Body String
```

##### `Icon`

Names a themed icon, or holds the path of an image file.

```foundation
Icon String
```

##### `Category`

```foundation
Category String
```

##### `Priority`

```foundation
Priority NotificationPriority
```

#### Methods

##### `AddButton`

Adds a button that activates an action.

```foundation
fn AddButton(&self, label String, command String, $target Option<Variant>) void
```

##### `SetDefaultAction`

Sets the action a click activates, such as app.open-queue; without one the application is activated.

```foundation
fn SetDefaultAction(&self, command String, $target Option<Variant>) void
```

### `AppOptions`

The command line options of an application, as add_main_option declares them.

```foundation
struct AppOptions
```

#### Methods

##### `Add`

Declares an option; short is one letter or empty, argument names its value or is empty for a flag.

```foundation
fn Add(&self, long String, short String, description String, argument String) void
```

##### `AddHidden`

Declares a flag that --help leaves out.

```foundation
fn AddHidden(&self, long String) void
```

##### `Help`

Returns the text --help prints.

```foundation
fn Help(self) String
```

##### `HelpAll`

Returns the text --help-all prints.

```foundation
fn HelpAll(self) String
```

##### `HelpApplication`

Returns the text --help-gapplication prints.

```foundation
fn HelpApplication(self) String
```

##### `Parse`

Reads arguments, the first being the program; the error is the message to show.

```foundation
fn Parse(self, arguments texts.List) Result<ParsedOptions, String>
```

##### `Settle`

Answers --help and wrong options before the application starts: the exit status, or nothing to go on.

```foundation
fn Settle(self, args [String]) Option<i32>
```

##### `SettleWithoutFiles`

Settle for an application without HANDLES_OPEN: an argument that is not an option ends the program too.

```foundation
fn SettleWithoutFiles(self, args [String]) Option<i32>
```

### `AppPlugin`

A plugin of an app, as its .plugin file describes it.

```foundation
struct AppPlugin
```

Implements: `col.Cloner<AppPlugin>`.

#### Fields

##### `Module`

The name of its module, without lib and .so.

```foundation
Module String
```

##### `Name`

```foundation
Name String
```

##### `Description`

```foundation
Description String
```

##### `IconName`

```foundation
IconName String
```

##### `Version`

```foundation
Version String
```

##### `Website`

```foundation
Website String
```

##### `App`

The app that ships it, empty for none.

```foundation
App String
```

##### `GettextDomain`

```foundation
GettextDomain String
```

##### `Hosts`

```foundation
Hosts texts.List
```

##### `Folder`

The folder of the .plugin file and of the module.

```foundation
Folder String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) AppPlugin
```

##### `IsAppPlugin`

```foundation
fn IsAppPlugin(self) bool
```

##### `IsAppShipped`

Tells whether an app ships it, which turns it on by default.

```foundation
fn IsAppShipped(self) bool
```

##### `IsEnabled`

Tells whether settings turn it on.

```foundation
fn IsEnabled(self, settings gio.Settings) bool
```

##### `IsHostedBy`

```foundation
fn IsHostedBy(self, appId String) bool
```

##### `SetEnabled`

Records the choice of a person. A plugin shipped by an app that is turned off is listed as disabled, so it stays off.

```foundation
fn SetEnabled(self, settings gio.Settings, enabled bool) void
```

### `AppPluginHost`

Finds, loads and unloads the plugins of an app.

```foundation
struct AppPluginHost
```

Implements: `col.Cloner<AppPluginHost>`.

#### Methods

##### `AddLinked`

Gives the entry of a plugin that is linked in the program, used in place of its module file.

```foundation
fn AddLinked(self, module String, $entry fn() void) void
```

##### `Clone`

```foundation
fn Clone(self) AppPluginHost
```

##### `IsActive`

```foundation
fn IsActive(self, module String) bool
```

##### `IsEnabled`

```foundation
fn IsEnabled(self, plugin AppPlugin) bool
```

##### `Load`

Reads the .plugin files and loads the plugins that are on.

```foundation
fn Load(self) void
```

##### `OnPluginAdded`

Calls a handler after the entry of a plugin ran.

```foundation
fn OnPluginAdded(self, $handler fn(AppPlugin) void) void
```

##### `OnPluginRemoved`

```foundation
fn OnPluginRemoved(self, $handler fn(AppPlugin) void) void
```

##### `OnPluginsChanged`

```foundation
fn OnPluginsChanged(self, $handler fn() void) void
```

##### `Plugins`

Lists the plugins made for this app.

```foundation
fn Plugins(self) col.Vec<AppPlugin>
```

##### `Refresh`

Loads and unloads plugins after their settings changed.

```foundation
fn Refresh(self) void
```

##### `SetEnabled`

```foundation
fn SetEnabled(self, plugin AppPlugin, enabled bool) void
```

### `AppSettingField`

One input of the form that adds an item to a list setting.

```foundation
struct AppSettingField
```

Implements: `col.Cloner<AppSettingField>`.

#### Fields

##### `Key`

The key the value is passed under.

```foundation
Key String
```

##### `Label`

The label shown for it.

```foundation
Label String
```

##### `Placeholder`

The hint shown while it is empty.

```foundation
Placeholder String
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) AppSettingField
```

### `AppSettingItem`

One setting an app shows in the Settings panel.

```foundation
struct AppSettingItem
```

Implements: `col.Cloner<AppSettingItem>`.

#### Fields

##### `Key`

The settings key.

```foundation
Key String
```

##### `Label`

The label shown beside the control.

```foundation
Label String
```

##### `Subtitle`

The line shown under the label, or empty.

```foundation
Subtitle String
```

##### `SettingType`

The value type: boolean, int, double or string.

```foundation
SettingType String
```

##### `Widget`

The control: toggle, slider, combo, entry, list and others.

```foundation
Widget String
```

##### `ThemeSet`

The theme set of a color scheme selector, or empty.

```foundation
ThemeSet String
```

##### `Min`

The lowest value of a slider.

```foundation
Min f64
```

##### `Max`

The highest value of a slider.

```foundation
Max f64
```

##### `Options`

The values of a combo.

```foundation
Options col.Vec<AppSettingOption>
```

##### `SchemaId`

The schema when it is not the one of the descriptor, or empty.

```foundation
SchemaId String
```

##### `Path`

The settings path of a relocatable schema, or empty.

```foundation
Path String
```

##### `Profile`

Whether profiles can change the setting.

```foundation
Profile bool
```

##### `ListCommand`

The command that lists the items of a list setting.

```foundation
ListCommand texts.List
```

##### `AddCommand`

The command that adds an item to a list setting.

```foundation
AddCommand texts.List
```

##### `RemoveCommand`

The command that removes an item from a list setting.

```foundation
RemoveCommand texts.List
```

##### `AddLabel`

The label of the add button, or empty.

```foundation
AddLabel String
```

##### `AddDescription`

The text of the add form, or empty.

```foundation
AddDescription String
```

##### `RemoveDescription`

The question asked before removing, or empty.

```foundation
RemoveDescription String
```

##### `EmptyLabel`

The text shown when the list is empty, or empty.

```foundation
EmptyLabel String
```

##### `ItemIcon`

The icon of every list item, or empty.

```foundation
ItemIcon String
```

##### `ItemId`

The member holding the id of a listed item.

```foundation
ItemId String
```

##### `ItemTitle`

The member holding the title of a listed item.

```foundation
ItemTitle String
```

##### `ItemSubtitle`

The member holding the subtitle of a listed item.

```foundation
ItemSubtitle String
```

##### `ItemRemovable`

The member telling whether a listed item can be removed.

```foundation
ItemRemovable String
```

##### `Fields`

The inputs of the add form.

```foundation
Fields col.Vec<AppSettingField>
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) AppSettingItem
```

##### `IsList`

Tells whether the item is a list driven by commands.

```foundation
fn IsList(self) bool
```

### `AppSettingOption`

One value a combo setting can take.

```foundation
struct AppSettingOption
```

Implements: `col.Cloner<AppSettingOption>`.

#### Fields

##### `Id`

The value stored in the setting.

```foundation
Id String
```

##### `Label`

The label shown for it.

```foundation
Label String
```

##### `Subtitle`

The line shown under the label, or empty.

```foundation
Subtitle String
```

#### Methods

##### `Clone`

Returns an independent copy.

```foundation
fn Clone(self) AppSettingOption
```

### `AppSettingsDescriptor`

The settings panel an app describes in a JSON file under
singularity/app-settings in a data folder.

```foundation
struct AppSettingsDescriptor
```

#### Fields

##### `SchemaId`

The schema the items belong to unless they name another.

```foundation
SchemaId String
```

##### `Items`

The items, in the order they are shown.

```foundation
Items col.Vec<AppSettingItem>
```

### `AppSettingsListGroup`

Shows the entries described by an application settings list.

```foundation
struct AppSettingsListGroup
```

#### Fields

##### `Group`

Holds the list and its add button.

```foundation
Group PreferencesGroup
```

#### Methods

##### `OnChanged`

Calls the handler after an entry is added or removed.

```foundation
fn OnChanged(self, $handler fn() void) void
```

##### `Reload`

Fetches the entries again.

```foundation
fn Reload(self) void
```

### `AppSidebar`

Holds an application sidebar: a scrolled list of rows with an optional
row of bubbles on top that collapses into a more bubble when narrow.

```foundation
struct AppSidebar
```

#### Fields

##### `Root`

Holds the sidebar.

```foundation
Root sit.Box
```

##### `Content`

Holds the box the rows go in.

```foundation
Content sit.Box
```

#### Methods

##### `AddBubbleIcon`

Adds an icon bubble.

```foundation
fn AddBubbleIcon(self, icon String, tooltip String, $handler fn() void) sit.Button
```

##### `AddBubbleLabel`

Adds a label bubble; a dimmed one reads as a caption.

```foundation
fn AddBubbleLabel(self, label String, dimmed bool) sit.Label
```

##### `AddBubbleMenu`

Adds an icon bubble that opens a popover below it.

```foundation
fn AddBubbleMenu(self, icon String, tooltip String, popover sit.Popover) sit.Button
```

##### `AddBubbleSearch`

Adds a search bubble; the handler gets the text on every change.

```foundation
fn AddBubbleSearch(self, placeholder String, $handler fn(String) void) SearchBubble
```

##### `AddBubbleSuggested`

Adds the accent bubble of the main action.

```foundation
fn AddBubbleSuggested(self, label String, $handler fn() void) sit.Button
```

##### `AddBubbleText`

Adds a text bubble.

```foundation
fn AddBubbleText(self, label String, $handler fn() void) sit.Button
```

##### `AddBubbleWidget`

Adds any widget as a bubble.

```foundation
fn AddBubbleWidget(self, widget sit.Widget) void
```

##### `FocusSearch`

Puts the cursor in a search bubble, expanding it when collapsed.

```foundation
fn FocusSearch(self, search SearchBubble) void
```

##### `HasBubbles`

Tells whether the sidebar has bubbles.

```foundation
fn HasBubbles(self) bool
```

##### `SetBubblePriority`

Sets how long a bubble stays in a narrow row; lower moves first.

```foundation
fn SetBubblePriority(self, bubble sit.Widget, priority i32) void
```

##### `SetWidth`

Sets the sidebar width in pixels.

```foundation
fn SetWidth(self, width i32) void
```

##### `Width`

```foundation
fn Width(self) i32
```

### `AppWindow`

Holds a Singularity application window: a rounded frame with the
sidebar, the content and the bubble bar over the content, or the
classic titlebar when the desktop asks for it.

```foundation
struct AppWindow
```

#### Fields

##### `Window`

Holds the native window.

```foundation
Window sit.Window
```

#### Methods

##### `AddActionToast`

Shows a toast whose button runs a handler; zero seconds keeps it up until it is dismissed.

```foundation
fn AddActionToast(self, title String, label String, seconds u32, $pressed fn() void) void
```

##### `AddBubble`

Adds any widget as a bubble.

```foundation
fn AddBubble(self, widget sit.Widget) void
```

##### `AddBubbleAction`

Adds a text bubble that runs a handler when clicked.

```foundation
fn AddBubbleAction(self, label String, $handler fn() void) sit.Button
```

##### `AddBubbleIcon`

Adds an icon bubble.

```foundation
fn AddBubbleIcon(self, icon String, tooltip String, $handler fn() void) sit.Button
```

##### `AddBubbleLabel`

Adds a label bubble; a dimmed one reads as a small caption.

```foundation
fn AddBubbleLabel(self, label String, dimmed bool) sit.Label
```

##### `AddBubbleMenu`

Adds an icon bubble that opens a popover below it, and closes it
when clicked again.

```foundation
fn AddBubbleMenu(self, icon String, tooltip String, popover sit.Popover) sit.Button
```

##### `AddBubbleSearch`

Adds a search bubble; the handler gets the text on every change.

```foundation
fn AddBubbleSearch(self, placeholder String, $handler fn(String) void) SearchBubble
```

##### `AddBubbleSuggested`

Adds the accent bubble of the main action, posting code when
clicked.

```foundation
fn AddBubbleSuggested(self, label String, emitter Emitter, code u64) sit.Button
```

##### `AddBubbleSuggestedAction`

Adds the accent bubble of the main action, running a handler when clicked.

```foundation
fn AddBubbleSuggestedAction(self, label String, $handler fn() void) sit.Button
```

##### `AddBubbleText`

Adds a text bubble that posts code when clicked.

```foundation
fn AddBubbleText(self, label String, emitter Emitter, code u64) sit.Button
```

##### `AddBubbleWidget`

Adds any widget as a bubble.

```foundation
fn AddBubbleWidget(self, widget sit.Widget) void
```

##### `AddChoiceCommand`

Adds a "win." action that holds one choice of text, as SimpleAction.stateful does with a string.

```foundation
fn AddChoiceCommand(self, name String, initial String, $handler fn(String) void) void
```

##### `AddCommand`

Adds a "win." action that runs a handler.

```foundation
fn AddCommand(self, name String, $handler fn() void) void
```

##### `AddLiveToast`

Shows a toast that can still change.

```foundation
fn AddLiveToast(self, toast LiveToast) void
```

##### `AddToast`

Shows a toast over the window, one at a time; its action posts its
code through the emitter the window was made with.

```foundation
fn AddToast(self, toast Toast) void
```

##### `AddToggleCommand`

Adds a "win." action with an on or off state, shown by its menu items as a check mark.

```foundation
fn AddToggleCommand(self, name String, initial bool, $handler fn(bool) void) void
```

##### `AddTool`

Moves a widget to the start or end of the classic titlebar's tool row.

```foundation
fn AddTool(self, widget sit.Widget, trailing bool, first bool) void
```

##### `AddValueCommand`

Adds a "win." action that takes a value of a variant type, such as "s".

```foundation
fn AddValueCommand(self, name String, kind String, $handler fn(Variant) void) void
```

##### `ApplicationWindow`

Sets the window title; the toolbar shows it unless the desktop
draws the titlebar.
The window as the group of its "win." actions, when it belongs to an application.

```foundation
fn ApplicationWindow(self) Option<sit.ApplicationWindow>
```

##### `BubbleContextMenu`

Returns a context menu pointing at a bubble; it goes away after
it closes.

```foundation
fn BubbleContextMenu(self, bubble sit.Widget) ContextMenu
```

##### `BubblesHidden`

Tells whether the bubble row is hidden.

```foundation
fn BubblesHidden(self) bool
```

##### `ClaimStartEdge`

Counts a view claiming the start edge, so the drawer does not open
from that edge while the claim holds.

```foundation
fn ClaimStartEdge(self, claim bool) void
```

##### `Command`

Finds a "win." action by name.

```foundation
fn Command(self, name String) Option<sit.SimpleAction>
```

##### `ContentArea`

Returns the area that holds the content.

```foundation
fn ContentArea(self) sit.Box
```

##### `ContentSize`

Scales a content size for the form factor: twice as large on TV.

```foundation
fn ContentSize(self, size i32) i32
```

##### `ContentWindowControls`

Tells whether the content brings its own window controls.

```foundation
fn ContentWindowControls(self) bool
```

##### `Destroy`

Destroys the window.

```foundation
fn Destroy(self) void
```

##### `DismissToast`

Removes the toast on screen and shows the next one.

```foundation
fn DismissToast(self) void
```

##### `EnableCommand`

Enables or disables a "win." action.

```foundation
fn EnableCommand(self, name String, enabled bool) void
```

##### `Flat`

Tells whether the window hides its toolbar so the content reaches
the top edge.

```foundation
fn Flat(self) bool
```

##### `FloatingBubbles`

Tells whether the window controls float as bubbles over the
content.

```foundation
fn FloatingBubbles(self) bool
```

##### `ForceSsd`

Tells whether the desktop draws the window titlebar.

```foundation
fn ForceSsd(self) bool
```

##### `FormFactor`

Returns the form factor of the output the window is on.

```foundation
fn FormFactor(self) FormFactorKind
```

##### `FormFactorCompat`

Tells whether the window runs in the compatibility mode of a form
factor it was not made for.

```foundation
fn FormFactorCompat(self) bool
```

##### `FullscreenLocked`

Tells whether the form factor holds the window fullscreen.

```foundation
fn FullscreenLocked(self) bool
```

##### `GlobalMenuInUse`

Tells whether the desktop top panel shows the application menus.

```foundation
fn GlobalMenuInUse(self) bool
```

##### `HasAppMenu`

Tells whether the window offers the application menu itself.

```foundation
fn HasAppMenu(self) bool
```

##### `HasBubbles`

Tells whether the window has a bubble bar.

```foundation
fn HasBubbles(self) bool
```

##### `LeaveFullscreen`

Leaves fullscreen unless the form factor holds it; tells whether
it left.

```foundation
fn LeaveFullscreen(self) bool
```

##### `LegacyTitlebar`

Tells whether the window shows the classic titlebar in place of
the floating bubbles.

```foundation
fn LegacyTitlebar(self) bool
```

##### `MainContainer`

Returns the row that holds the sidebar and the content.

```foundation
fn MainContainer(self) sit.Box
```

##### `OnFormFactorChanged`

Runs a handler with the previous form factor when it changes.

```foundation
fn OnFormFactorChanged(self, $handler fn(FormFactorKind) void) void
```

##### `OnKey`

Posts a message for the keys a mapping recognises.

The mapping gets the key value and the modifier state and returns a
message, or 0 to let the key through.

```foundation
fn OnKey(self, emitter Emitter, $mapping fn(u32, u32) u64) void
```

##### `OnSidebarToggleShown`

Runs the handler each time the button that shows the sidebar comes or goes.

```foundation
fn OnSidebarToggleShown(self, $handler fn() void) void
```

##### `OnToastAction`

Runs a handler with the code of a toast action.

```foundation
fn OnToastAction(self, $handler fn(u64) void) void
```

##### `PopupAppMenu`

Opens the application menu the window offers.

```foundation
fn PopupAppMenu(self) bool
```

##### `Present`

Shows the window. On a touch-first form factor an editable field
that took the focus on its own gives it back, so no keyboard pops up
before the user asks.

```foundation
fn Present(self) void
```

##### `RestoreWidgetState`

Restores a sidebar state saved by SaveWidgetState.

```foundation
fn RestoreWidgetState(self, state Variant) void
```

##### `RetargetFocus`

Moves the TV focus to the widget a page registered under a key.

```foundation
fn RetargetFocus(self, key String) void
```

##### `RetitleToast`

Changes the message of the toast on screen.

```foundation
fn RetitleToast(self, title String) void
```

##### `RunCommand`

Runs a "win." action that takes no value.

```foundation
fn RunCommand(self, name String) void
```

##### `SaveWidgetState`

Returns the sidebar state to keep across a move: wanted, hidden by
the user, drawer open.

```foundation
fn SaveWidgetState(self) Variant
```

##### `SetBandColor`

Sets the colour painted behind the band under the bubbles, or
none when empty.

```foundation
fn SetBandColor(self, spec String) void
```

##### `SetBubblePriority`

Sets how long a bubble stays in a narrow row; lower moves first.

```foundation
fn SetBubblePriority(self, bubble sit.Widget, priority i32) void
```

##### `SetBubblesHidden`

Hides the bubble row or shows it again.

```foundation
fn SetBubblesHidden(self, hidden bool) void
```

##### `SetBubblesOnHover`

Shows the bubbles only while the pointer is over the content.

```foundation
fn SetBubblesOnHover(self, onHover bool) void
```

##### `SetChoice`

Sets the choice an action holds, which its menu items show as selected.

```foundation
fn SetChoice(self, name String, value String) void
```

##### `SetContent`

Places the main content, replacing the previous one.

```foundation
fn SetContent(self, widget sit.Widget) void
```

##### `SetContentWindowControls`

Lets the content bring its own window controls, so the window
makes no bubble bar of its own.

```foundation
fn SetContentWindowControls(self, enabled bool) void
```

##### `SetFlat`

Hides the toolbar so the content reaches the top edge, or shows it.

```foundation
fn SetFlat(self, flat bool) void
```

##### `SetShowClose`

Offers a close control or not.

```foundation
fn SetShowClose(self, shown bool) void
```

##### `SetSidebar`

Places a widget in the sidebar, replacing the previous one.

```foundation
fn SetSidebar(self, widget sit.Widget) void
```

##### `SetSidebarVisible`

Shows or hides the sidebar; on a narrow window it opens or closes
the drawer.

```foundation
fn SetSidebarVisible(self, visible bool) void
```

##### `SetSidebarWidth`

Sets the sidebar width in pixels.

```foundation
fn SetSidebarWidth(self, width i32) void
```

##### `SetTitle`

```foundation
fn SetTitle(self, title String) void
```

##### `SetToggle`

Sets the state of an action made by AddToggleCommand, without calling its handler.

```foundation
fn SetToggle(self, name String, on bool) void
```

##### `SetTvHeadHidden`

Hides the TV head row, for content that shows its own.

```foundation
fn SetTvHeadHidden(self, hidden bool) void
```

##### `SetTvScaleDisabled`

Turns the TV scaling off, for content laid out for the distance.

```foundation
fn SetTvScaleDisabled(self, disabled bool) void
```

##### `ShowClose`

Tells whether the window offers a close control.

```foundation
fn ShowClose(self) bool
```

##### `SidebarArea`

Returns the area that holds the sidebar.

```foundation
fn SidebarArea(self) sit.Box
```

##### `SidebarToggleShown`

Tells whether the window shows its own sidebar toggle bubble.

```foundation
fn SidebarToggleShown(self) bool
```

##### `SidebarVisible`

Tells whether the sidebar shows: the column, or the drawer on a
narrow window.

```foundation
fn SidebarVisible(self) bool
```

##### `ToggleFullscreen`

Enters or leaves fullscreen.

```foundation
fn ToggleFullscreen(self) void
```

##### `ToolBar`

Returns the toolbar: the classic titlebar, or the hidden bar of
a window with floating bubbles.

```foundation
fn ToolBar(self) ToolBar
```

##### `ToolRow`

Returns the row of tools under the classic titlebar, if the window
has one.

```foundation
fn ToolRow(self) Option<sit.WidgetRef>
```

##### `TvHeadHidden`

Tells whether the TV head row stays hidden.

```foundation
fn TvHeadHidden(self) bool
```

##### `TvScaleDisabled`

Tells whether the TV scaling stays off.

```foundation
fn TvScaleDisabled(self) bool
```

### `Application`

Holds the Sit application: one instance per user unless asked
otherwise, with its actions, accelerators and menu bar.

```foundation
struct Application
```

#### Fields

##### `Native`

Holds the native application.

```foundation
Native sit.Application
```

#### Methods

##### `AddAction`

Adds an application action that posts a message when activated.

```foundation
fn AddAction(self, name String, code u64) sit.SimpleAction
```

##### `Bus`

Returns the session bus connection of the application.

```foundation
fn Bus(self) Option<Bus>
```

##### `Hold`

Keeps the application alive without windows.

```foundation
fn Hold(self) void
```

##### `Id`

Returns the application id.

```foundation
fn Id(self) String
```

##### `ObjectPath`

Returns the object path of the application on the bus.

```foundation
fn ObjectPath(self) String
```

##### `Release`

Undoes one Hold.

```foundation
fn Release(self) void
```

##### `SendNotification`

Shows a notification; one sent before with the same id is replaced.

```foundation
fn SendNotification(self, id String, notification AppNotification) void
```

##### `SetAbout`

Sets what the automatic About dialog shows. Empty fields fall back
to the desktop entry and the application id.

```foundation
fn SetAbout(self, $info AboutInfo) void
```

##### `SetAboutIcon`

Sets the icon shown in the About dialog and on the TV header.

```foundation
fn SetAboutIcon(self, icon String) void
```

##### `SetAccels`

Sets the keyboard shortcuts of an action, such as "app.quit".

```foundation
fn SetAccels(self, detailed String, accels [String]) void
```

##### `SetFormFactors`

Declares the form factors the application is made for, as ids such
as desktop, tablet, phone and tv. On a TV an application without tv
runs in compatibility mode. Undeclared, the X-Sinty-FormFactors key
of the desktop entry is used.

```foundation
fn SetFormFactors(self, ids texts.List) void
```

##### `SetMenubar`

Sets the menu bar, shown in the top panel or the App Menu.

```foundation
fn SetMenubar(self, menu sit.Menu) void
```

##### `ShowAbout`

Opens the About dialog over the active window, filled from info
like the automatic app.about action.

```foundation
fn ShowAbout(self, info AboutInfo) void
```

##### `ShowShortcuts`

Opens the keyboard shortcuts dialog built from the menu bar and the
accelerators, as app.shortcuts and Ctrl+? do.

```foundation
fn ShowShortcuts(self) void
```

##### `WithdrawNotification`

Takes back a notification sent with this id.

```foundation
fn WithdrawNotification(self, id String) void
```

### `Asset`

```foundation
struct Asset
```

Implements: `col.Cloner<Asset>`.

#### Methods

##### `App`

```foundation
fn App(self) String
```

##### `Clone`

```foundation
fn Clone(self) Asset
```

##### `Copy`

Returns a separate asset with the same id and contents.

```foundation
fn Copy(self) Asset
```

##### `Field`

```foundation
fn Field(self, key String, fallback String) String
```

##### `FieldNames`

```foundation
fn FieldNames(self) texts.List
```

##### `HasField`

```foundation
fn HasField(self, key String) bool
```

##### `Id`

```foundation
fn Id(self) String
```

##### `Kind`

```foundation
fn Kind(self) String
```

##### `Modified`

```foundation
fn Modified(self) i64
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Number`

```foundation
fn Number(self, key String, fallback f64) f64
```

##### `SetApp`

```foundation
fn SetApp(self, value String) void
```

##### `SetField`

```foundation
fn SetField(self, key String, value String) void
```

##### `SetId`

```foundation
fn SetId(self, value String) void
```

##### `SetKind`

```foundation
fn SetKind(self, value String) void
```

##### `SetModified`

```foundation
fn SetModified(self, value i64) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetVersion`

```foundation
fn SetVersion(self, value i32) void
```

##### `ToJson`

Returns the asset as JSON text.

```foundation
fn ToJson(self) String
```

##### `Version`

```foundation
fn Version(self) i32
```

##### `WriteJson`

Writes the asset as a JSON object member of a writer, fields sorted
by name.

```foundation
fn WriteJson(self, &writer sjson.Writer) void
```

### `AssetLibrary`

The assets shared by the creative apps, kept in one JSON file.

```foundation
struct AssetLibrary
```

#### Methods

##### `Add`

```foundation
fn Add(self, asset Asset) bool
```

##### `ConnectChanged`

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `DisconnectChanged`

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Find`

```foundation
fn Find(self, id String) Option<Asset>
```

##### `FromDragText`

```foundation
fn FromDragText(self, value String) Option<Asset>
```

##### `List`

```foundation
fn List(self, kind String, query String) col.Vec<Asset>
```

##### `Load`

```foundation
fn Load(self) void
```

##### `Path`

```foundation
fn Path(self) String
```

##### `Remove`

```foundation
fn Remove(self, id String) bool
```

##### `Save`

```foundation
fn Save(self) bool
```

##### `Update`

```foundation
fn Update(self, asset Asset) bool
```

### `Async`

Runs work on worker threads and brings its results to the main loop.

Keep it in the application state and, whenever the loop receives
Code, apply what Next returns to that state. Work of one class of
service starts in the order it was dispatched.

```foundation
struct Async<A>
```

#### Methods

##### `Code`

Returns the message code that announces a finished job.

```foundation
fn Code(self) u64
```

##### `Dispatch`

Runs work on a worker thread, then applies the function it returns
on the main thread. When owner is a widget, the work is cancelled
and its function dropped once the widget is destroyed; pass nothing
for work that must finish anyway, such as writing files.

```foundation
fn Dispatch(&self, owner Option<sit.WidgetRef>, qos Qos, $work AsyncWork<A>) void
```

##### `Next`

Takes the next finished result. Call it once for every Code
message and apply the function, when there is one, to the state.

```foundation
fn Next(&self) Option<transferable fn(&A) void>
```

##### `Poster`

Returns a poster that work can capture to reach the main thread.

```foundation
fn Poster(self) AsyncPoster<A>
```

##### `Run`

Runs work as Dispatch does, cancelled through token instead of a
widget. The work sees the token and decides what a cancelled run
applies.

```foundation
fn Run(&self, qos Qos, $token concurrent.Cancellation, $work AsyncWork<A>) void
```

##### `Shutdown`

Drops the work that has not started and stops watching widgets.
Work already running finishes before the threads stop.

```foundation
fn Shutdown(&self) void
```

### `AsyncPoster`

Posts functions to the main thread from any thread.

Capture it in the work to report progress: Post calls arrive in the
order they were made, after the main loop takes them.

```foundation
struct AsyncPoster<A>
```

#### Methods

##### `Post`

Sends a function the main thread applies.

```foundation
fn Post(self, $apply transferable fn(&A) void) void
```

### `AsyncWork`

Runs on a worker thread and returns what to apply on the main thread.

The work must not touch widgets: it returns data, captured by the
function it returns, which the main loop applies once it is done.
Returning nothing applies nothing.

```foundation
struct AsyncWork<A>
```

### `AvatarPicture`

Singularity.Widgets.Avatar: a round picture picker item.

```foundation
struct AvatarPicture
```

#### Fields

##### `Widget`

```foundation
Widget sit.WidgetRef
```

##### `Key`

```foundation
Key String
```

#### Methods

##### `AddMode`

Avatar.add_mode.

```foundation
fn AddMode(self) bool
```

##### `AsWidget`

```foundation
fn AsWidget(self) sit.WidgetRef
```

##### `Selected`

Avatar.selected.

```foundation
fn Selected(self) bool
```

##### `SetAddMode`

```foundation
fn SetAddMode(self, addMode bool) void
```

##### `SetFromFile`

Avatar.set_from_file.

```foundation
fn SetFromFile(self, path String) void
```

##### `SetSelected`

```foundation
fn SetSelected(self, selected bool) void
```

### `BackgroundWork`

Runs long work at idle CPU and disk priority so the desktop stays
responsive, and back at normal priority while a progress bar of it is
on screen in the active window.

```foundation
struct BackgroundWork
```

#### Methods

##### `Enter`

Moves the calling thread under this work, for work made on the main
thread with NewBackgroundWork and handed to a worker.

```foundation
fn Enter(self) void
```

##### `Finish`

Restores normal priority for good; safe from any thread.

```foundation
fn Finish(self) void
```

##### `Follow`

Raises the priority while a progress bar is mapped in the active
window. Call on the main thread.

```foundation
fn Follow(self, bar sit.Widget) void
```

##### `FollowWatched`

Follows a bar as Follow does and says each time it comes into view or leaves it.

```foundation
fn FollowWatched(self, bar sit.Widget, $changed fn(bool) void) void
```

##### `Foreground`

Tells whether the work runs at normal priority because its bar is
in view.

```foundation
fn Foreground(self) bool
```

##### `Share`

Returns another handle on the same work, for a worker thread.

```foundation
fn Share(self) BackgroundWork
```

##### `Unfollow`

Stops following the bar and goes back to idle priority.

```foundation
fn Unfollow(self) void
```

### `Banner`

An inline bar at the top of a content area, with a message, an optional
icon and up to two buttons. Place it above the content it talks about
and toggle its visibility.

```foundation
struct Banner
```

#### Fields

##### `Root`

Holds the bar.

```foundation
Root sit.Box
```

#### Methods

##### `AsWidget`

Returns the underlying widget reference.

```foundation
fn AsWidget(self) sit.WidgetRef
```

##### `OnButtonClicked`

Adds a handler run when the main button is pressed.

```foundation
fn OnButtonClicked(self, $handler fn() void) void
```

##### `OnSecondaryClicked`

Adds a handler run when the secondary button is pressed.

```foundation
fn OnSecondaryClicked(self, $handler fn() void) void
```

##### `SetButtonLabel`

Shows the main button with a label, or hides it when empty.

```foundation
fn SetButtonLabel(self, label String) void
```

##### `SetIconName`

Shows an icon before the message, or none when empty.

```foundation
fn SetIconName(self, icon String) void
```

##### `SetSecondaryLabel`

Shows the secondary button with a label, or hides it when empty.

```foundation
fn SetSecondaryLabel(self, label String) void
```

##### `SetStyle`

Changes how the banner looks.

```foundation
fn SetStyle(self, style BannerStyle) void
```

##### `SetTitle`

Shows a message; screen readers hear it when the bar is shown.

```foundation
fn SetTitle(self, title String) void
```

##### `Title`

Returns the message.

```foundation
fn Title(self) String
```

### `BorderBox`

Holds the corners of the border box of a widget.

```foundation
struct BorderBox
```

#### Fields

##### `Box`

Holds the box in widget coordinates.

```foundation
Box Bounds
```

##### `TopLeft`

Holds the top left radius.

```foundation
TopLeft f64
```

##### `TopRight`

Holds the top right radius.

```foundation
TopRight f64
```

##### `BottomRight`

Holds the bottom right radius.

```foundation
BottomRight f64
```

##### `BottomLeft`

Holds the bottom left radius.

```foundation
BottomLeft f64
```

### `Bounds`

```foundation
struct Bounds
```

#### Fields

##### `X`

Holds the left edge.

```foundation
X f64
```

##### `Y`

Holds the top edge.

```foundation
Y f64
```

##### `Width`

Holds the width.

```foundation
Width f64
```

##### `Height`

Holds the height.

```foundation
Height f64
```

### `BranchInfo`

Holds a local or remote branch.

```foundation
struct BranchInfo
```

Implements: `col.Cloner<BranchInfo>`.

#### Fields

##### `Name`

```foundation
Name String
```

##### `IsRemote`

```foundation
IsRemote bool
```

##### `IsCurrent`

```foundation
IsCurrent bool
```

##### `Upstream`

```foundation
Upstream String
```

##### `Ahead`

```foundation
Ahead i32
```

##### `Behind`

```foundation
Behind i32
```

##### `Tip`

```foundation
Tip String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) BranchInfo
```

### `BrowserPill`

Holds the floating pill of a browser view: a padlock, the site's
domain and a reload button.

```foundation
struct BrowserPill
```

#### Fields

##### `Root`

Holds the pill.

```foundation
Root sit.Box
```

#### Methods

##### `OnReloadRequested`

Calls a handler when reload is pressed.

```foundation
fn OnReloadRequested(self, $handler fn() void) void
```

##### `UpdateFromUri`

Shows the domain and security of an address; an empty or internal
address shows New Tab.

```foundation
fn UpdateFromUri(self, uri String) void
```

### `BubbleBox`

Holds the bubbles of a bubble row. Bubbles sit at their natural width;
when the row is too narrow, search bubbles collapse to an icon, view
switchers to a bubble with the current option, then bubbles move into
an automatic more bubble: lowest priority first, and among equal
priorities the last added first. Suggested actions, search bubbles,
sidebar toggles and other widgets never move.

```foundation
struct BubbleBox
```

#### Fields

##### `Widget`

Holds the row.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `AddItem`

Adds a bubble at the end of the row.

```foundation
fn AddItem(self, widget sit.Widget) void
```

##### `Expanded`

Tells whether a search bubble is expanded across the row.

```foundation
fn Expanded(self) bool
```

##### `ExpandedSearch`

Returns the search bubble expanded across the row.

```foundation
fn ExpandedSearch(self) Option<SearchBubble>
```

##### `HasSidebarToggle`

Tells whether a bubble toggles the sidebar.

```foundation
fn HasSidebarToggle(self) bool
```

##### `MarkAppMenu`

Marks the bubble that opens the app menu, kept on welcome pages.

```foundation
fn MarkAppMenu(self, widget sit.Widget) void
```

##### `MarkTrailing`

Places a bubble after the more bubble, at the far end of the row.

```foundation
fn MarkTrailing(self, widget sit.Widget) void
```

##### `OnSearchActivated`

Runs a handler when a collapsed search bubble is clicked.

```foundation
fn OnSearchActivated(self, $handler fn(SearchBubble) void) void
```

##### `OnSearchCloseRequested`

Runs a handler when the close button of an expanded search is hit.

```foundation
fn OnSearchCloseRequested(self, $handler fn() void) void
```

##### `OnSearchFits`

Runs a handler when the row grows wide enough for the whole search.

```foundation
fn OnSearchFits(self, $handler fn() void) void
```

##### `PackStart`

Keeps the bubbles at the start of the row while some overflow.

```foundation
fn PackStart(self) bool
```

##### `SetExpanded`

Expands a search bubble across the row, or collapses it back.

```foundation
fn SetExpanded(self, search Option<SearchBubble>, overhead i32) void
```

##### `SetPackStart`

Keeps the bubbles at the start of the row while some overflow.

```foundation
fn SetPackStart(self, start bool) void
```

##### `SetPriority`

Changes how long a bubble stays in the row; higher stays longer.

```foundation
fn SetPriority(self, widget sit.Widget, priority i32) void
```

##### `SetWelcome`

Hides every bubble but the app menu, for a welcome page.

```foundation
fn SetWelcome(self, welcome bool) void
```

### `Bus`

A connection to a D-Bus message bus.

```foundation
struct Bus
```

#### Fields

##### `Connection`

```foundation
Connection BusConnection
```

#### Methods

##### `Call`

```foundation
fn Call(self, name String, path String, iface String, method String, parameters Variant, limit i32, $done fn(Option<Variant>, String) void) void
```

##### `CallPassingDescriptor`

Calls a method passing descriptor as handle 0, as g_dbus_connection_call_with_unix_fd_list with one
descriptor; the message carries its own duplicate, so the caller still owns and closes descriptor.

```foundation
fn CallPassingDescriptor(self, name String, path String, iface String, method String, parameters Variant, descriptor i32, flags u32, limit i32, $cancel Option<concurrent.Cancellation>, $done fn(Option<Variant>, String) void) void
```

##### `CallReadingFile`

Calls a method passing the file opened to read as handle 0, as g_dbus_connection_call_with_unix_fd_list.

```foundation
fn CallReadingFile(self, name String, path String, iface String, method String, parameters Variant, file String, flags u32, limit i32, $done fn(Option<Variant>, String) void) void
```

##### `CallSync`

```foundation
fn CallSync(self, name String, path String, iface String, method String, parameters Variant, limit i32) Result<Variant, String>
```

##### `CallSyncWith`

```foundation
fn CallSyncWith(self, name String, path String, iface String, method String, parameters Variant, flags u32, limit i32) Result<Variant, String>
```

##### `CallSyncWithFiles`

Calls a method and blocks for its reply, passing each file of files opened to read as a
handle; the parameters refer to them by their index, as g_dbus_connection_call_with_unix_fd_list_sync.

```foundation
fn CallSyncWithFiles(self, name String, path String, iface String, method String, parameters Variant, files [String], flags u32, limit i32) Result<Variant, String>
```

##### `CallTakingFile`

```foundation
fn CallTakingFile(self, name String, path String, iface String, method String, parameters Variant, limit i32, $done fn(Option<Variant>, i32, String) void) void
```

##### `CallWith`

```foundation
fn CallWith(self, name String, path String, iface String, method String, parameters Variant, flags u32, limit i32, $done fn(Option<Variant>, String) void) void
```

##### `CallWritingFile`

```foundation
fn CallWritingFile(self, name String, path String, iface String, method String, parameters Variant, file String, flags u32, limit i32, $done fn(Option<Variant>, String) void) void
```

##### `DisconnectClosed`

```foundation
fn DisconnectClosed(self, id u32) void
```

##### `Emit`

```foundation
fn Emit(self, path String, iface String, event String, parameters Variant) void
```

##### `EmitTo`

```foundation
fn EmitTo(self, peer String, path String, iface String, event String, parameters Variant) void
```

##### `Export`

```foundation
fn Export(self, path String, xml String, iface String, $handler fn(Invocation, Variant) void) Result<own Export, String>
```

##### `HasOwner`

```foundation
fn HasOwner(self, name String) bool
```

##### `NameOwner`

```foundation
fn NameOwner(self, name String) String
```

##### `OnClosed`

GDBusConnection::closed: handler runs once when the connection is lost.

```foundation
fn OnClosed(self, $handler fn() void) u32
```

##### `OwnName`

```foundation
fn OwnName(self, name String) u32
```

##### `OwnNameWith`

```foundation
fn OwnNameWith(self, name String, flags u32, $lost fn() void) u32
```

##### `Share`

Another handle to the same connection.

```foundation
fn Share(self) Bus
```

##### `Subscribe`

```foundation
fn Subscribe(self, sender String, iface String, member String, path String, first String, $handler fn(String, Variant) void) u32
```

##### `SubscribeSignal`

g_dbus_connection_signal_subscribe: the handler receives where the signal came from.

```foundation
fn SubscribeSignal(self, sender String, iface String, member String, path String, first String, flags u32, $handler fn(BusSignal, Variant) void) u32
```

##### `SubscribeWith`

```foundation
fn SubscribeWith(self, sender String, iface String, member String, path String, first String, flags u32, $handler fn(String, Variant) void) u32
```

##### `UniqueName`

```foundation
fn UniqueName(self) String
```

##### `Unsubscribe`

```foundation
fn Unsubscribe(self, id u32) void
```

##### `WatchName`

```foundation
fn WatchName(self, name String, $changed fn(bool) void) u32
```

##### `WatchNameWith`

g_bus_watch_name_on_connection with G_BUS_NAME_WATCHER_FLAGS_NONE: appeared gets the name and its owner when
the name gains one, vanished the name when it has none, each only on a change of state and the first once
GetNameOwner has answered.

```foundation
fn WatchNameWith(self, name String, $appeared fn(String, String) void, $vanished fn(String) void) u32
```

### `BusConnection`

Identifies a D-Bus connection owned by this UI loop.

```foundation
struct BusConnection
```

#### Methods

##### `Close`

```foundation
fn Close(self) void
```

##### `UniqueName`

```foundation
fn UniqueName(self) String
```

### `BusProxy`

GDBusProxy: a client of one interface of one object, with the cached properties and the owner of its name.

```foundation
struct BusProxy
```

#### Methods

##### `Call`

g_dbus_proxy_call.

```foundation
fn Call(self, method String, parameters Variant, flags u32, limit i32, $done fn(Option<Variant>, String) void) void
```

##### `CallSync`

g_dbus_proxy_call_sync.

```foundation
fn CallSync(self, method String, parameters Variant, flags u32, limit i32) Result<Variant, String>
```

##### `Dispose`

The last reference of a GDBusProxy: stops following its signals and drops the cache.

```foundation
fn Dispose(self) void
```

##### `GetCachedProperty`

g_dbus_proxy_get_cached_property.

```foundation
fn GetCachedProperty(self, name String) Option<Variant>
```

##### `GetCachedPropertyNames`

g_dbus_proxy_get_cached_property_names.

```foundation
fn GetCachedPropertyNames(self) texts.List
```

##### `GetNameOwner`

g_dbus_proxy_get_name_owner.

```foundation
fn GetNameOwner(self) Option<String>
```

##### `OnNameOwnerChanged`

notify::g-name-owner.

```foundation
fn OnNameOwnerChanged(self, $handler fn() void) i32
```

##### `OnPropertiesChanged`

g-properties-changed.

```foundation
fn OnPropertiesChanged(self, $handler fn(BusProxyPropertiesChange) void) i32
```

##### `OnSignal`

g-signal.

```foundation
fn OnSignal(self, $handler fn(BusProxySignal) void) i32
```

##### `SetCachedProperty`

g_dbus_proxy_set_cached_property: None drops the cached value.

```foundation
fn SetCachedProperty(self, name String, value Option<Variant>) void
```

### `BusProxyPropertiesChange`

The g-properties-changed arguments.

```foundation
struct BusProxyPropertiesChange
```

#### Fields

##### `Changed`

```foundation
Changed Variant
```

##### `Invalidated`

```foundation
Invalidated texts.List
```

### `BusProxySignal`

The g-signal arguments.

```foundation
struct BusProxySignal
```

#### Fields

##### `Sender`

```foundation
Sender String
```

##### `Name`

```foundation
Name String
```

##### `Parameters`

```foundation
Parameters Variant
```

### `BusSignal`

The origin of a received D-Bus signal, as GDBus passes it to a subscriber.

```foundation
struct BusSignal
```

#### Fields

##### `Sender`

The unique name of the sender.

```foundation
Sender String
```

##### `Path`

The object path the signal was emitted on.

```foundation
Path String
```

##### `Interface`

The interface of the signal.

```foundation
Interface String
```

##### `Member`

The signal name.

```foundation
Member String
```

### `CalendarAgenda`

Singularity.Widgets.CalendarAgenda.

```foundation
struct CalendarAgenda
```

#### Fields

##### `Root`

```foundation
Root sit.Box
```

#### Methods

##### `Compact`

```foundation
fn Compact(self) bool
```

##### `DisconnectEventActivated`

```foundation
fn DisconnectEventActivated(self, id i32) void
```

##### `OnEventActivated`

Signal event_activated.

```foundation
fn OnEventActivated(self, $handler fn(CalendarEventActivation) void) i32
```

##### `SetCompact`

```foundation
fn SetCompact(self, value bool) void
```

##### `Share`

```foundation
fn Share(self) CalendarAgenda
```

##### `ShowEvents`

CalendarAgenda.show_events.

```foundation
fn ShowEvents(self, events col.Vec<CalendarEvent>) void
```

### `CalendarAttendee`

Singularity.Calendar.CalendarAttendee.

```foundation
struct CalendarAttendee
```

Implements: `col.Cloner<CalendarAttendee>`.

#### Fields

##### `Name`

```foundation
Name String
```

##### `Email`

```foundation
Email String
```

##### `Role`

```foundation
Role String
```

##### `Status`

```foundation
Status String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CalendarAttendee
```

##### `DisplayName`

```foundation
fn DisplayName(self) String
```

### `CalendarCreateRequest`

Payload of create_requested.

```foundation
struct CalendarCreateRequest
```

#### Fields

##### `Start`

```foundation
Start gio.DateTime
```

##### `End`

```foundation
End gio.DateTime
```

##### `AllDay`

```foundation
AllDay bool
```

### `CalendarDate`

A calendar date.

```foundation
struct CalendarDate
```

#### Fields

##### `Year`

Holds the year.

```foundation
Year i32
```

##### `Month`

Holds the month, 1 to 12.

```foundation
Month i32
```

##### `Day`

Holds the day of the month, 1 to 31.

```foundation
Day i32
```

### `CalendarEvent`

Singularity.Calendar.CalendarEvent.

```foundation
struct CalendarEvent
```

Implements: `col.Cloner<CalendarEvent>`.

#### Fields

##### `Id`

```foundation
Id String
```

##### `Title`

```foundation
Title String
```

##### `Description`

```foundation
Description String
```

##### `StartTime`

```foundation
StartTime gio.DateTime
```

##### `EndTime`

```foundation
EndTime gio.DateTime
```

##### `Color`

```foundation
Color String
```

##### `AllDay`

```foundation
AllDay bool
```

##### `Location`

```foundation
Location String
```

##### `Recurrence`

```foundation
Recurrence String
```

##### `Exdates`

```foundation
Exdates texts.List
```

##### `Organizer`

```foundation
Organizer String
```

##### `OrganizerName`

```foundation
OrganizerName String
```

##### `Attendees`

```foundation
Attendees col.Vec<CalendarAttendee>
```

##### `Alarms`

```foundation
Alarms col.Vec<i32>
```

##### `CalendarId`

```foundation
CalendarId String
```

##### `OccurrenceStart`

```foundation
OccurrenceStart Option<gio.DateTime>
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CalendarEvent
```

##### `IsRecurring`

```foundation
fn IsRecurring(self) bool
```

##### `SeriesKey`

```foundation
fn SeriesKey(self) String
```

### `CalendarEventActivation`

Payload of event_activated: the event and the widget that shows it.

```foundation
struct CalendarEventActivation
```

#### Fields

##### `Event`

```foundation
Event CalendarEvent
```

##### `Source`

```foundation
Source sit.WidgetRef
```

### `CalendarEventChip`

Singularity.Widgets.CalendarEventChip.

```foundation
struct CalendarEventChip
```

#### Fields

##### `Root`

```foundation
Root sit.Button
```

##### `EventData`

```foundation
EventData CalendarEvent
```

### `CalendarEventShift`

Payload of event_moved and event_copied.

```foundation
struct CalendarEventShift
```

#### Fields

##### `Event`

```foundation
Event CalendarEvent
```

##### `NewStart`

```foundation
NewStart gio.DateTime
```

### `CalendarManager`

Singularity.Calendar.CalendarManager.

```foundation
struct CalendarManager
```

#### Methods

##### `AddLocalEvent`

CalendarManager.add_local_event.

```foundation
fn AddLocalEvent(self, evt CalendarEvent) void
```

##### `DeleteLocalEvent`

CalendarManager.delete_local_event.

```foundation
fn DeleteLocalEvent(self, id String) void
```

##### `DisconnectEventsChanged`

```foundation
fn DisconnectEventsChanged(self, id i32) void
```

##### `DisconnectProvidersChanged`

```foundation
fn DisconnectProvidersChanged(self, id i32) void
```

##### `GetEvents`

CalendarManager.get_events: gathers the visible providers one after another.

```foundation
fn GetEvents(self, start gio.DateTime, end gio.DateTime, $done fn($col.Vec<CalendarEvent>) void) void
```

##### `GetProvider`

CalendarManager.get_provider.

```foundation
fn GetProvider(self, id String) Option<CalendarProvider>
```

##### `GetProviders`

CalendarManager.get_providers.

```foundation
fn GetProviders(self) col.Vec<CalendarProvider>
```

##### `GetWritableProviders`

CalendarManager.get_writable_providers.

```foundation
fn GetWritableProviders(self) col.Vec<WritableCalendarProvider>
```

##### `OnEventsChanged`

Signal events_changed.

```foundation
fn OnEventsChanged(self, $handler fn() void) i32
```

##### `OnProvidersChanged`

Signal providers_changed.

```foundation
fn OnProvidersChanged(self, $handler fn() void) i32
```

##### `RegisterProvider`

CalendarManager.register_provider.

```foundation
fn RegisterProvider(self, provider CalendarProvider) void
```

##### `Search`

CalendarManager.search.

```foundation
fn Search(self, query String, start gio.DateTime, end gio.DateTime, $done fn($col.Vec<CalendarEvent>) void) void
```

##### `UnregisterProvider`

CalendarManager.unregister_provider.

```foundation
fn UnregisterProvider(self, id String) void
```

##### `UpdateLocalEvent`

CalendarManager.update_local_event.

```foundation
fn UpdateLocalEvent(self, evt CalendarEvent) void
```

### `CalendarMonthView`

Singularity.Widgets.CalendarMonthView.

```foundation
struct CalendarMonthView
```

#### Fields

##### `Root`

```foundation
Root sit.Box
```

#### Methods

##### `DisconnectCreateRequested`

```foundation
fn DisconnectCreateRequested(self, id i32) void
```

##### `DisconnectDaySelected`

```foundation
fn DisconnectDaySelected(self, id i32) void
```

##### `DisconnectEventActivated`

```foundation
fn DisconnectEventActivated(self, id i32) void
```

##### `OnCreateRequested`

Signal create_requested.

```foundation
fn OnCreateRequested(self, $handler fn(CalendarCreateRequest) void) i32
```

##### `OnDaySelected`

Signal day_selected.

```foundation
fn OnDaySelected(self, $handler fn(gio.DateTime) void) i32
```

##### `OnEventActivated`

Signal event_activated.

```foundation
fn OnEventActivated(self, $handler fn(CalendarEventActivation) void) i32
```

##### `Refresh`

CalendarMonthView.refresh.

```foundation
fn Refresh(self) void
```

##### `SetDate`

CalendarMonthView.set_date.

```foundation
fn SetDate(self, date gio.DateTime) void
```

##### `SetShowWeekends`

show_weekends setter.

```foundation
fn SetShowWeekends(self, value bool) void
```

##### `Share`

```foundation
fn Share(self) CalendarMonthView
```

##### `ShowWeekends`

show_weekends.

```foundation
fn ShowWeekends(self) bool
```

### `CalendarNavPicker`

A small month grid with previous and next buttons and a Today button,
for picking one day.

```foundation
struct CalendarNavPicker
```

#### Fields

##### `Root`

Holds the picker.

```foundation
Root sit.Box
```

#### Methods

##### `DisplayedMonth`

Returns the month shown, 1 to 12.

```foundation
fn DisplayedMonth(self) i32
```

##### `DisplayedYear`

Returns the year of the month shown.

```foundation
fn DisplayedYear(self) i32
```

##### `OnDateSelected`

Adds a handler run with the year, month and day picked.

```foundation
fn OnDateSelected(self, $handler fn(i32, i32, i32) void) void
```

##### `OnMonthChanged`

Adds a handler run with the year and month shown when it changes.

```foundation
fn OnMonthChanged(self, $handler fn(i32, i32) void) void
```

##### `OnTodayClicked`

Adds a handler run when Today is clicked.

```foundation
fn OnTodayClicked(self, $handler fn() void) void
```

##### `SetBusyDays`

Marks days, written as YYYY-MM-DD, as busy.

```foundation
fn SetBusyDays(self, days texts.List) void
```

##### `SetDate`

Shows the month of a day and selects the day.

```foundation
fn SetDate(self, year i32, month i32, day i32) void
```

### `CalendarProvider`

Singularity.Calendar.CalendarProvider: a registered calendar source.

```foundation
struct CalendarProvider
```

#### Methods

##### `Color`

```foundation
fn Color(self) String
```

##### `DisconnectEventsChanged`

```foundation
fn DisconnectEventsChanged(self, id i32) void
```

##### `EmitEventsChanged`

```foundation
fn EmitEventsChanged(self) void
```

##### `GetEvents`

CalendarProvider.get_events.

```foundation
fn GetEvents(self, start gio.DateTime, end gio.DateTime, $done fn($Result<col.Vec<CalendarEvent>, String>) void) void
```

##### `Id`

```foundation
fn Id(self) String
```

##### `ImportFile`

CalendarProvider.import_file.

```foundation
fn ImportFile(self, path String, $done fn($Result<void, String>) void) void
```

##### `IsVisible`

```foundation
fn IsVisible(self) bool
```

##### `Kind`

```foundation
fn Kind(self) CalendarProviderKind
```

##### `Name`

```foundation
fn Name(self) String
```

##### `OnEventsChanged`

Signal events_changed.

```foundation
fn OnEventsChanged(self, $handler fn() void) i32
```

##### `SetIsVisible`

is_visible setter: emits events-changed when the value changes.

```foundation
fn SetIsVisible(self, value bool) void
```

##### `Share`

```foundation
fn Share(self) CalendarProvider
```

##### `StoreColor`

Updates the colour kept for the provider.

```foundation
fn StoreColor(self, value String) void
```

##### `StoreName`

Updates the display name kept for the provider.

```foundation
fn StoreName(self, value String) void
```

##### `Writable`

provider as WritableCalendarProvider.

```foundation
fn Writable(self) Option<WritableCalendarProvider>
```

### `CalendarProviderOps`

The operations a calendar source implements; the writable ones are None on read-only sources.

```foundation
struct CalendarProviderOps
```

#### Fields

##### `GetEvents`

```foundation
GetEvents fn(gio.DateTime, gio.DateTime, $fn($Result<col.Vec<CalendarEvent>, String>) void) void
```

##### `ImportFile`

```foundation
ImportFile fn(String, $fn($Result<void, String>) void) void
```

##### `VisibilityChanged`

```foundation
VisibilityChanged Option<fn(bool) void>
```

##### `AddEvent`

```foundation
AddEvent Option<fn(CalendarEvent) void>
```

##### `DeleteEvent`

```foundation
DeleteEvent Option<fn(String) void>
```

##### `UpdateEvent`

```foundation
UpdateEvent Option<fn(CalendarEvent) void>
```

##### `FindEvent`

```foundation
FindEvent Option<fn(String) Option<CalendarEvent>>
```

##### `ExportFile`

```foundation
ExportFile Option<fn(String, $fn($Result<void, String>) void) void>
```

### `CalendarTimeGrid`

Singularity.Widgets.CalendarTimeGrid: the hour grid of the week and day views.

```foundation
struct CalendarTimeGrid
```

#### Fields

##### `Root`

```foundation
Root sit.Box
```

#### Methods

##### `DisconnectCreateRequested`

```foundation
fn DisconnectCreateRequested(self, id i32) void
```

##### `DisconnectDaySelected`

```foundation
fn DisconnectDaySelected(self, id i32) void
```

##### `DisconnectEventActivated`

```foundation
fn DisconnectEventActivated(self, id i32) void
```

##### `DisconnectEventCopied`

```foundation
fn DisconnectEventCopied(self, id i32) void
```

##### `DisconnectEventMoved`

```foundation
fn DisconnectEventMoved(self, id i32) void
```

##### `OnCreateRequested`

Signal create_requested.

```foundation
fn OnCreateRequested(self, $handler fn(CalendarCreateRequest) void) i32
```

##### `OnDaySelected`

Signal day_selected.

```foundation
fn OnDaySelected(self, $handler fn(gio.DateTime) void) i32
```

##### `OnEventActivated`

Signal event_activated.

```foundation
fn OnEventActivated(self, $handler fn(CalendarEventActivation) void) i32
```

##### `OnEventCopied`

Signal event_copied.

```foundation
fn OnEventCopied(self, $handler fn(CalendarEventShift) void) i32
```

##### `OnEventMoved`

Signal event_moved.

```foundation
fn OnEventMoved(self, $handler fn(CalendarEventShift) void) i32
```

##### `RangeStart`

range_start.

```foundation
fn RangeStart(self) Option<gio.DateTime>
```

##### `Refresh`

CalendarTimeGrid.refresh.

```foundation
fn Refresh(self) void
```

##### `ScrollToTime`

CalendarTimeGrid.scroll_to_time: shows `time` near the top with an hour of context above it; before the view
is shown the position is kept and applied when it appears.

```foundation
fn ScrollToTime(self, time gio.DateTime) void
```

##### `ScrollToWorkingHours`

CalendarTimeGrid.scroll_to_working_hours.

```foundation
fn ScrollToWorkingHours(self) void
```

##### `SetDate`

CalendarTimeGrid.set_date.

```foundation
fn SetDate(self, date gio.DateTime) void
```

##### `SetShowWeekends`

show_weekends setter.

```foundation
fn SetShowWeekends(self, value bool) void
```

##### `Share`

```foundation
fn Share(self) CalendarTimeGrid
```

##### `ShowWeekends`

show_weekends.

```foundation
fn ShowWeekends(self) bool
```

### `Call`

Carries one D-Bus method call that arrived as an application message.

```foundation
struct Call
```

#### Fields

##### `Invocation`

Replies to the caller, once.

```foundation
Invocation Invocation
```

##### `Parameters`

Holds the parameters of the call.

```foundation
Parameters Variant
```

### `Callback`

A callback that every step of an asynchronous chain can hold and call: copies share one function, so a
closure can pass it on without consuming what it captured.

```foundation
struct Callback<T>
```

#### Methods

##### `Call`

```foundation
fn Call(self, value T) void
```

##### `Clone`

```foundation
fn Clone(self) Callback<T>
```

### `Carousel`

Holds pages shown one at a time with sliding transitions and a row of
dots, moved by horizontal scrolling or a swipe.

```foundation
struct Carousel
```

#### Fields

##### `Root`

Holds the outer box.

```foundation
Root sit.Box
```

#### Methods

##### `AppendPage`

Adds a page at the end; the first page added is shown.

```foundation
fn AppendPage(self, page sit.Widget) void
```

##### `Clear`

Removes every page.

```foundation
fn Clear(self) void
```

##### `Interactive`

Tells whether scrolling and swiping move between pages.

```foundation
fn Interactive(self) bool
```

##### `NthPage`

Returns the page at an index.

```foundation
fn NthPage(self, index i32) Option<sit.WidgetRef>
```

##### `OnPageChanged`

Calls a handler with the index of each page shown.

```foundation
fn OnPageChanged(self, $handler fn(i32) void) void
```

##### `PageCount`

Returns the number of pages.

```foundation
fn PageCount(self) i32
```

##### `Position`

Returns the index of the page shown.

```foundation
fn Position(self) i32
```

##### `ScrollToIndex`

Shows the page at an index, sliding when animate is set.

```foundation
fn ScrollToIndex(self, index i32, animate bool) void
```

##### `ScrollToPage`

Shows a page that was added before.

```foundation
fn ScrollToPage(self, page sit.Widget, animate bool) void
```

##### `SetInteractive`

Lets scrolling and swiping move between pages, or not.

```foundation
fn SetInteractive(self, interactive bool) void
```

##### `SetShowIndicator`

Shows or hides the dots.

```foundation
fn SetShowIndicator(self, shown bool) void
```

##### `SetTransitionDuration`

Changes the length of a page change in milliseconds.

```foundation
fn SetTransitionDuration(self, milliseconds u32) void
```

##### `ShowIndicator`

Tells whether the dots are shown.

```foundation
fn ShowIndicator(self) bool
```

##### `TransitionDuration`

Returns the length of a page change in milliseconds.

```foundation
fn TransitionDuration(self) u32
```

### `ChildPlacement`

Holds the size and place a transformed child is laid out at.

```foundation
struct ChildPlacement
```

#### Fields

##### `Width`

Holds the width.

```foundation
Width i32
```

##### `Height`

Holds the height.

```foundation
Height i32
```

##### `X`

Holds the horizontal offset.

```foundation
X f64
```

##### `Y`

Holds the vertical offset.

```foundation
Y f64
```

### `ChildTransform`

Moves and scales a child at layout time without its parent knowing,
for motion that must not change the layout around it.

```foundation
struct ChildTransform
```

Implements: `Animatable`.

#### Fields

##### `Child`

Holds the child.

```foundation
Child sit.WidgetRef
```

#### Methods

##### `ClockWidget`

```foundation
fn ClockWidget(self) Option<sit.WidgetRef>
```

##### `Hold`

Tells whether the child stays laid out by the transform even at
rest.

```foundation
fn Hold(self) bool
```

##### `IsIdentity`

Tells whether the transform leaves the child untouched.

```foundation
fn IsIdentity(self) bool
```

##### `MotionKey`

Returns the child the motion is remembered on.

```foundation
fn MotionKey(self) String
```

##### `OriginX`

Returns the horizontal origin of the scale, from 0 to 1.

```foundation
fn OriginX(self) f64
```

##### `OriginY`

Returns the vertical origin of the scale, from 0 to 1.

```foundation
fn OriginY(self) f64
```

##### `ReadNumber`

```foundation
fn ReadNumber(self, property String) f64
```

##### `ResetTransform`

Puts the child back where its parent places it.

```foundation
fn ResetTransform(self) void
```

##### `ScaleX`

Returns the horizontal scale.

```foundation
fn ScaleX(self) f64
```

##### `ScaleY`

Returns the vertical scale.

```foundation
fn ScaleY(self) f64
```

##### `SetHold`

Keeps the child laid out by the transform even at rest.

```foundation
fn SetHold(self, hold bool) void
```

##### `SetOriginX`

Changes the horizontal origin of the scale.

```foundation
fn SetOriginX(self, value f64) void
```

##### `SetOriginY`

Changes the vertical origin of the scale.

```foundation
fn SetOriginY(self, value f64) void
```

##### `SetPlacement`

Lays the child out at the size and place a closure returns, instead
of filling its parent.

```foundation
fn SetPlacement(self, $placement fn() ChildPlacement) void
```

##### `SetScaleX`

Changes the horizontal scale.

```foundation
fn SetScaleX(self, value f64) void
```

##### `SetScaleY`

Changes the vertical scale.

```foundation
fn SetScaleY(self, value f64) void
```

##### `SetTranslateX`

Changes the horizontal shift.

```foundation
fn SetTranslateX(self, value f64) void
```

##### `SetTranslateY`

Changes the vertical shift.

```foundation
fn SetTranslateY(self, value f64) void
```

##### `TranslateX`

Returns the horizontal shift.

```foundation
fn TranslateX(self) f64
```

##### `TranslateY`

Returns the vertical shift.

```foundation
fn TranslateY(self) f64
```

##### `WriteNumber`

Writes one of the numbers ReadNumber reads and lays the child out
again.

```foundation
fn WriteNumber(self, property String, value f64) void
```

### `Chip`

A single tab chip: a pill with a label and a close button.

```foundation
struct Chip
```

#### Fields

##### `Root`

```foundation
Root sit.Box
```

#### Methods

##### `Active`

```foundation
fn Active(self) bool
```

##### `AsWidget`

```foundation
fn AsWidget(self) sit.WidgetRef
```

##### `BeginRename`

Turns the label into an inline field; Enter or leaving it commits, Escape cancels.

```foundation
fn BeginRename(self) void
```

##### `Closable`

```foundation
fn Closable(self) bool
```

##### `CloseTooltip`

```foundation
fn CloseTooltip(self) String
```

##### `Id`

```foundation
fn Id(self) String
```

##### `Label`

```foundation
fn Label(self) String
```

##### `OnActivated`

```foundation
fn OnActivated(self, $handler fn() void) void
```

##### `OnCloseRequested`

```foundation
fn OnCloseRequested(self, $handler fn() void) void
```

##### `OnContextRequested`

Runs handler on secondary click or long press, with the position in chip coordinates.

```foundation
fn OnContextRequested(self, $handler fn(f64, f64) void) void
```

##### `OnDoubleActivated`

```foundation
fn OnDoubleActivated(self, $handler fn() void) void
```

##### `OnRenameCancelled`

```foundation
fn OnRenameCancelled(self, $handler fn() void) void
```

##### `OnRenamed`

Runs handler with the new label when an inline rename changed it.

```foundation
fn OnRenamed(self, $handler fn(String) void) void
```

##### `Renaming`

```foundation
fn Renaming(self) bool
```

##### `SetActive`

```foundation
fn SetActive(self, active bool) void
```

##### `SetClosable`

```foundation
fn SetClosable(self, closable bool) void
```

##### `SetCloseTooltip`

The tooltip of the close button; an empty text for none.

```foundation
fn SetCloseTooltip(self, tooltip String) void
```

##### `SetColor`

Shows a small colour dot before the label, or takes it away.

```foundation
fn SetColor(self, color Option<Color>) void
```

##### `SetEllipsize`

Turns the ellipsis of the label on or off; without it the full label always shows.

```foundation
fn SetEllipsize(self, ellipsize bool) void
```

##### `SetLabel`

```foundation
fn SetLabel(self, label String) void
```

##### `SetLabelChars`

The visible character bounds when the ellipsis is on.

```foundation
fn SetLabelChars(self, minimum i32, maximum i32) void
```

##### `SetMenuModel`

The menu shown on secondary click or long press, or none.

```foundation
fn SetMenuModel(self, menu Option<sit.MenuModel>) void
```

##### `SetPrefix`

Shows a widget before the label, such as an icon or a status dot, replacing the previous one.

```foundation
fn SetPrefix(self, widget Option<sit.WidgetRef>) void
```

### `ChipBar`

Holds a bar of chips, one per item, such as the tabs of a pane.

Each chip carries its id as its widget name. Choosing a chip posts
activateCode and its close button posts closeCode, both with the chip
as the event item; read the id with ChipId. Reordering by dragging
posts reorderCode; read the new order with Ids.

```foundation
struct ChipBar
```

#### Fields

##### `Root`

Holds the bar.

```foundation
Root sit.Box
```

#### Methods

##### `Add`

Adds a chip at the end.

```foundation
fn Add(self, id String, label String) void
```

##### `AddChip`

Adds a chip built apart, wired and styled as the others.

```foundation
fn AddChip(self, chip Chip) void
```

##### `BeginRename`

Turns the label of a chip into an inline field.

```foundation
fn BeginRename(self, id String) void
```

##### `Chip`

The chip with an id, for anchoring popovers or changing it.

```foundation
fn Chip(self, id String) Option<Chip>
```

##### `Clone`

Another handle on the same bar.

```foundation
fn Clone(self) ChipBar
```

##### `Count`

```foundation
fn Count(self) i32
```

##### `EllipsizeLabels`

```foundation
fn EllipsizeLabels(self) bool
```

##### `Ids`

Lists the chip ids in order.

```foundation
fn Ids(self) texts.List
```

##### `OnActivated`

Runs handler with the id of a chip that was clicked.

```foundation
fn OnActivated(self, $handler fn(String) void) void
```

##### `OnClosed`

Runs handler with the id of a chip whose close button was clicked.

```foundation
fn OnClosed(self, $handler fn(String) void) void
```

##### `OnContextRequested`

Runs handler with the id of a chip on secondary click or long press.

```foundation
fn OnContextRequested(self, $handler fn(String) void) void
```

##### `OnDetached`

Runs handler with the id of a chip dropped outside its window.

```foundation
fn OnDetached(self, $handler fn(String) void) void
```

##### `OnDoubleActivated`

Runs handler with the id of a chip clicked twice.

```foundation
fn OnDoubleActivated(self, $handler fn(String) void) void
```

##### `OnRenameCancelled`

```foundation
fn OnRenameCancelled(self, $handler fn(String) void) void
```

##### `OnRenamed`

Runs handler with the id and the new label when an inline rename changed it.

```foundation
fn OnRenamed(self, $handler fn(String, String) void) void
```

##### `OnReordered`

Runs handler with the ids in their new order after the user dragged a chip.

```foundation
fn OnReordered(self, $handler fn(texts.List) void) void
```

##### `Owns`

```foundation
fn Owns(self, item sit.Widget) bool
```

##### `Remove`

Takes a chip away.

```foundation
fn Remove(self, id String) void
```

##### `Reorderable`

```foundation
fn Reorderable(self) bool
```

##### `SetActive`

Marks one chip as the active one; an empty id marks none.

```foundation
fn SetActive(self, id String) void
```

##### `SetBarStyle`

```foundation
fn SetBarStyle(self, style ChipBarStyle) void
```

##### `SetChipClosable`

```foundation
fn SetChipClosable(self, id String, closable bool) void
```

##### `SetChipColor`

```foundation
fn SetChipColor(self, id String, color Option<Color>) void
```

##### `SetChipMenu`

```foundation
fn SetChipMenu(self, id String, menu Option<sit.MenuModel>) void
```

##### `SetChipPrefix`

```foundation
fn SetChipPrefix(self, id String, widget Option<sit.WidgetRef>) void
```

##### `SetCloseTooltip`

The tooltip of every close button; an empty text for none.

```foundation
fn SetCloseTooltip(self, tooltip String) void
```

##### `SetDetachable`

Lets a chip dropped outside its window ask to be detached.

```foundation
fn SetDetachable(self, detachable bool) void
```

##### `SetEllipsizeLabels`

```foundation
fn SetEllipsizeLabels(self, ellipsize bool) void
```

##### `SetLabel`

Changes the label of a chip.

```foundation
fn SetLabel(self, id String, label String) void
```

##### `SetLabelChars`

The visible label width in characters when the ellipsis is on.

```foundation
fn SetLabelChars(self, minimum i32, maximum i32) void
```

##### `SetReorderable`

Lets the user drag chips to another place; on at first.

```foundation
fn SetReorderable(self, reorderable bool) void
```

### `ChoiceAction`

Holds an action whose state is one of several named choices.

```foundation
struct ChoiceAction
```

#### Fields

##### `Native`

```foundation
Native sit.SimpleAction
```

#### Methods

##### `SetChoice`

```foundation
fn SetChoice(self, choice String) void
```

##### `SetEnabled`

```foundation
fn SetEnabled(self, enabled bool) void
```

### `ChoiceButton`

Shows the chosen item of a list and opens the list as a menu with a
check on the chosen one, scrolling when long and filtered by a search
field when asked.

```foundation
struct ChoiceButton
```

#### Fields

##### `Button`

Holds the button.

```foundation
Button sit.Button
```

#### Methods

##### `AsWidget`

Returns the underlying widget reference.

```foundation
fn AsWidget(self) sit.WidgetRef
```

##### `Labels`

Returns the texts of the choices in their order.

```foundation
fn Labels(self) texts.List
```

##### `Model`

Returns the list the button chooses from.

```foundation
fn Model(self) Option<sit.ListModel>
```

##### `OnSelected`

Runs a handler when the choice changes.

```foundation
fn OnSelected(self, $handler fn(u32) void) void
```

##### `RestoreWidgetState`

Restores a choice saved by SaveWidgetState.

```foundation
fn RestoreWidgetState(self, state Variant) void
```

##### `SaveWidgetState`

Returns the choice to keep across a move.

```foundation
fn SaveWidgetState(self) Variant
```

##### `Selected`

Returns the index of the chosen item, or 4294967295 for none.

```foundation
fn Selected(self) u32
```

##### `SelectedItem`

Returns the chosen item.

```foundation
fn SelectedItem(self) Option<sit.ModelItem>
```

##### `SetDescriptions`

Sets a description per item, shown under the label in the menu.

```foundation
fn SetDescriptions(self, descriptions texts.List) void
```

##### `SetEnableSearch`

Shows a search field over the menu.

```foundation
fn SetEnableSearch(self, enabled bool) void
```

##### `SetIconNames`

Sets an icon per item, by index.

```foundation
fn SetIconNames(self, icons texts.List) void
```

##### `SetIconOnly`

Shows only the icon of the chosen item, when it has one.

```foundation
fn SetIconOnly(self, iconOnly bool) void
```

##### `SetLabelFunc`

Names items with a function instead of their string.

```foundation
fn SetLabelFunc(self, $label fn(sit.ModelItem) String) void
```

##### `SetModel`

Replaces the list; the first item gets chosen.

```foundation
fn SetModel(self, model Option<sit.ListModel>) void
```

##### `SetSelected`

Chooses an item by index.

```foundation
fn SetSelected(self, value u32) void
```

##### `SetStrings`

Replaces the list with plain strings.

```foundation
fn SetStrings(self, strings texts.List) void
```

### `CircularProgress`

Holds a ring that fills clockwise from the top to show a fraction, with
an optional label in its middle, drawn in the foreground colour unless a
colour is set.

```foundation
struct CircularProgress
```

#### Fields

##### `Widget`

Holds the drawing area.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `Fraction`

Returns the filled part, from 0 to 1.

```foundation
fn Fraction(self) f64
```

##### `SetColor`

Changes the ring colour, such as "#3584e4"; an empty colour follows
the foreground colour.

```foundation
fn SetColor(self, color String) void
```

##### `SetFraction`

Changes the filled part, from 0 to 1.

```foundation
fn SetFraction(self, fraction f64) void
```

##### `SetLabel`

Changes the text in the middle; an empty text shows none.

```foundation
fn SetLabel(self, label String) void
```

### `ClockTime`

A local time of day.

```foundation
struct ClockTime
```

#### Fields

##### `Minutes`

Minutes since local midnight.

```foundation
Minutes i32
```

##### `Seconds`

Seconds into the current minute.

```foundation
Seconds i32
```

### `Color`

```foundation
struct Color
```

#### Fields

##### `Red`

Holds the red component.

```foundation
Red f64
```

##### `Green`

Holds the green component.

```foundation
Green f64
```

##### `Blue`

Holds the blue component.

```foundation
Blue f64
```

##### `Alpha`

Holds the opacity.

```foundation
Alpha f64
```

### `ColorPick`

Holds how a colour pick ended and the colour when one was picked.

```foundation
struct ColorPick
```

#### Fields

##### `Outcome`

Tells how the pick ended.

```foundation
Outcome ColorPickOutcome
```

##### `Color`

Holds the colour, opaque, when one was picked.

```foundation
Color Color
```

##### `Detail`

Holds the error text of a failed call.

```foundation
Detail String
```

### `ColorPickerButton`

Shows a colour as a rounded swatch and opens the colour chooser and the
recent picks to change it.

```foundation
struct ColorPickerButton
```

#### Fields

##### `Button`

Holds the button.

```foundation
Button sit.Button
```

#### Methods

##### `Color`

Returns the colour.

```foundation
fn Color(self) Color
```

##### `OnColorChanged`

Runs a handler with each colour the user picks.

```foundation
fn OnColorChanged(self, $handler fn(Color) void) void
```

##### `Pick`

Shows another colour and reports it as chosen.

```foundation
fn Pick(self, color Color) void
```

##### `SetColor`

Shows another colour.

```foundation
fn SetColor(self, color Color) void
```

### `ColorSchemePreview`

Holds a 140x80 preview swatch for a TerminalTheme.

```foundation
struct ColorSchemePreview
```

#### Fields

##### `Widget`

Holds the drawing area widget.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `Selected`

Tells whether this swatch is selected.

```foundation
fn Selected(self) bool
```

##### `SetSelected`

Marks this swatch selected or unselected and redraws it.

```foundation
fn SetSelected(self, selected bool) void
```

### `ColorSchemeRow`

Holds a PreferencesRow displaying a FlowBox of colour-scheme swatches.

```foundation
struct ColorSchemeRow
```

#### Fields

##### `Row`

Holds the underlying PreferencesRow.

```foundation
Row PreferencesRow
```

#### Methods

##### `CurrentScheme`

Returns the currently selected scheme id.

```foundation
fn CurrentScheme(self) String
```

##### `OnSchemeSelected`

Registers a callback invoked with the chosen scheme id when clicked.

```foundation
fn OnSchemeSelected(self, $handler fn(String) void) void
```

##### `SetCurrentScheme`

Updates the selected scheme id and refreshes swatch selection state.

```foundation
fn SetCurrentScheme(self, schemeId String) void
```

### `ColorStop`

Holds a colour and its position along a gradient.

```foundation
struct ColorStop
```

Implements: `col.Cloner<ColorStop>`.

#### Fields

##### `Offset`

```foundation
Offset f64
```

##### `Color`

```foundation
Color Color
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) ColorStop
```

### `ColorSwatch`

Holds a rounded swatch of a colour, drawn over a checkerboard when the
colour is translucent.

```foundation
struct ColorSwatch
```

#### Fields

##### `Widget`

Holds the drawing area.

```foundation
Widget sit.WidgetRef
```

#### Methods

##### `Color`

Returns the colour shown.

```foundation
fn Color(self) Color
```

##### `SetColor`

Shows another colour.

```foundation
fn SetColor(self, color Color) void
```

### `ColumnBrowser`

Holds columns side by side in a horizontal scroller.

```foundation
struct ColumnBrowser
```

#### Fields

##### `Root`

```foundation
Root sit.Box
```

#### Methods

##### `Clear`

```foundation
fn Clear(self) void
```

##### `Hadjustment`

```foundation
fn Hadjustment(self) sit.Adjustment
```

##### `OnPaneAdded`

```foundation
fn OnPaneAdded(self, $handler fn(i32, ColumnBrowserPane) void) void
```

##### `OnPaneRemoved`

```foundation
fn OnPaneRemoved(self, $handler fn(i32) void) void
```

##### `Pane`

```foundation
fn Pane(self, index i32) Option<ColumnBrowserPane>
```

##### `PaneCount`

```foundation
fn PaneCount(self) i32
```

##### `PopTo`

```foundation
fn PopTo(self, index i32) void
```

##### `PushPane`

```foundation
fn PushPane(self, width i32) ColumnBrowserPane
```

##### `SetViewport`

```foundation
fn SetViewport(self, start i32, size i32) void
```

### `ColumnBrowserPane`

Holds a scrolling column or a status page while it is empty.

```foundation
struct ColumnBrowserPane
```

#### Fields

##### `Root`

```foundation
Root sit.Box
```

#### Methods

##### `ListBox`

```foundation
fn ListBox(self) sit.ListBox
```

##### `Scroll`

```foundation
fn Scroll(self) sit.ScrolledWindow
```

##### `SetEmpty`

```foundation
fn SetEmpty(self, iconName String, title String, description String) void
```

##### `SetFilled`

```foundation
fn SetFilled(self) void
```

### `CommandCapture`

Owns the current output capture of a UI action.

```foundation
struct CommandCapture
```

### `CommandPalette`

Holds a command palette: an overlay search over a set of commands that
runs the one picked.

```foundation
struct CommandPalette
```

#### Fields

##### `Root`

Holds the outer box.

```foundation
Root sit.Box
```

#### Methods

##### `Close`

Hides the palette.

```foundation
fn Close(self) void
```

##### `Fill`

Replaces the commands with count of them, each made by item from its
index; run is called with the index of the command picked.

```foundation
fn Fill(self, count i32, item fn(i32) CommandPaletteItem, $run fn(i32) void) void
```

##### `OnCloseRequested`

Calls a handler when the palette asks to be closed.

```foundation
fn OnCloseRequested(self, $handler fn() void) void
```

##### `Open`

Shows the palette and focuses its field.

```foundation
fn Open(self) void
```

##### `SetItems`

Replaces the commands; run is called with the index of the command
picked.

```foundation
fn SetItems(self, items [CommandPaletteItem], $run fn(i32) void) void
```

### `CommandPaletteItem`

Holds one command of a command palette.

```foundation
struct CommandPaletteItem
```

#### Fields

##### `IconName`

Holds the icon name.

```foundation
IconName String
```

##### `Title`

Holds the title.

```foundation
Title String
```

##### `Subtitle`

Holds an optional line under the title, empty for none.

```foundation
Subtitle String
```

##### `Hotkey`

Holds an optional shortcut label, empty for none.

```foundation
Hotkey String
```

##### `Category`

Holds the category.

```foundation
Category String
```

### `CommandProcess`

A child process with optional standard input and output pipes.

```foundation
struct CommandProcess
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CommandProcess
```

##### `Collect`

```foundation
fn Collect(self, $input Option<own bytes.Bytes>, limit u64, $done fn(bool, String) void) void
```

##### `ForceExit`

```foundation
fn ForceExit(self) void
```

##### `Identifier`

```foundation
fn Identifier(self) String
```

##### `ReadBytes`

g_input_stream_read_bytes_async on the output pipe: up to count bytes, empty at the end of the stream, None on a
read error.

```foundation
fn ReadBytes(self, count u64, $done fn(Option<own bytes.Bytes>) void) void
```

##### `ReadLine`

```foundation
fn ReadLine(self, $done fn(Option<String>) void) void
```

##### `ReadOutput`

```foundation
fn ReadOutput(self, $done fn(bool, bool, String) void) void
```

##### `Reload`

```foundation
fn Reload(self) void
```

##### `Terminate`

```foundation
fn Terminate(self) void
```

##### `Wait`

```foundation
fn Wait(self, $done fn(bool) void) void
```

##### `WaitStatus`

```foundation
fn WaitStatus(self, $done fn(i32, String) void) void
```

##### `WriteInput`

g_output_stream_write_all_async on the input pipe: done gets whether every byte was written.

```foundation
fn WriteInput(self, $data own bytes.Bytes, $done fn(bool) void) void
```

##### `WriteText`

Writes text to the input pipe before returning, so that several writes keep their order.

```foundation
fn WriteText(self, value String) bool
```

### `CommandResult`

The exit status and captured streams of a command.

```foundation
struct CommandResult
```

#### Fields

##### `Succeeded`

```foundation
Succeeded bool
```

##### `ExitCode`

```foundation
ExitCode i32
```

##### `Output`

```foundation
Output String
```

##### `ErrorOutput`

```foundation
ErrorOutput String
```

### `CommitInfo`

Holds one commit of a log.

```foundation
struct CommitInfo
```

Implements: `col.Cloner<CommitInfo>`.

#### Fields

##### `Hash`

```foundation
Hash String
```

##### `ShortHash`

```foundation
ShortHash String
```

##### `Subject`

```foundation
Subject String
```

##### `AuthorName`

```foundation
AuthorName String
```

##### `AuthorEmail`

```foundation
AuthorEmail String
```

##### `DateIso`

```foundation
DateIso String
```

##### `RelativeDate`

```foundation
RelativeDate String
```

##### `Parents`

```foundation
Parents texts.List
```

##### `Refs`

```foundation
Refs texts.List
```

##### `Lane`

Holds the column of the commit in the history graph.

```foundation
Lane i32
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) CommitInfo
```

### `Compute`

Shares computed results between Sinty apps through sinty-compute.

A Compute is a plain value: work on worker threads may capture it.
Without sinty-compute every call simply runs its producer.

```foundation
struct Compute
```

#### Methods

##### `Call`

Returns the bytes stored under key in region, running produce
only when no app has computed them yet.

```foundation
fn Call(self, region u32, key bytes.Bytes, $produce fn() own bytes.Bytes) own bytes.Bytes
```

