---
title: sinty.keychain
description: Public Foundation API of sinty.keychain, generated from the .fn sources.
sidebar:
  order: 21
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/keychain).

## Types

### `SealedSecret`

A secret as it travels: its parameters, empty in a plain session, and its value.

```foundation
struct SealedSecret
```

#### Fields

##### `Parameters`

```foundation
Parameters own bytes.Bytes
```

##### `Value`

```foundation
Value own bytes.Bytes
```

### `SecretCollection`

A collection of the keychain, such as the login one.

```foundation
struct SecretCollection
```

Implements: `col.Cloner<SecretCollection>`.

#### Fields

##### `Path`

```foundation
Path String
```

##### `Label`

```foundation
Label String
```

##### `Locked`

```foundation
Locked bool
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) SecretCollection
```

### `SecretItem`

A stored item with what it is saved under; the secret itself is read apart.

```foundation
struct SecretItem
```

Implements: `col.Cloner<SecretItem>`.

#### Fields

##### `Path`

```foundation
Path String
```

##### `Label`

```foundation
Label String
```

##### `Attributes`

```foundation
Attributes texts.List
```

#### Methods

##### `Attribute`

The value of an attribute, or an empty text.

```foundation
fn Attribute(self, name String) String
```

##### `Clone`

```foundation
fn Clone(self) SecretItem
```

### `SecretKey`

Names a secret in the system keychain: the schema of the application, such as
"dev.sinty.leafs.Ssh", and the attributes that tell its secrets apart, as name and value pairs.

```foundation
struct SecretKey
```

#### Fields

##### `Schema`

Holds the schema name.

```foundation
Schema String
```

##### `Attributes`

Holds the attributes as name, value, name, value.

```foundation
Attributes texts.List
```

### `SecretTransfer`

One side of the exchange that makes the key of an encrypted session; clones are the same side.

```foundation
struct SecretTransfer
```

#### Methods

##### `Agree`

Derives the key from the public key of the keyring; false when that key is not valid.

```foundation
fn Agree(self, peer bytes.Bytes) bool
```

##### `Clone`

```foundation
fn Clone(self) SecretTransfer
```

##### `Open`

Decrypts a secret; None when it was not made with the key of this session.

```foundation
fn Open(self, parameters bytes.Bytes, value bytes.Bytes) Option<own bytes.Bytes>
```

##### `PublicKey`

The public key to send to the keyring.

```foundation
fn PublicKey(self) Option<own bytes.Bytes>
```

##### `Seal`

Encrypts a secret; None before a key is agreed.

```foundation
fn Seal(self, plain bytes.Bytes) Option<SealedSecret>
```

### `StoredItem`

What an item of a collection carries before its secret is read.

```foundation
struct StoredItem
```

#### Fields

##### `Path`

```foundation
Path String
```

##### `Attributes`

```foundation
Attributes texts.List
```

##### `Locked`

```foundation
Locked bool
```

## Enums

### `KeychainFailure`

Why the last call to the keychain failed.

```foundation
enum KeychainFailure
```

#### Variants

##### `Other`

Something else, told by the message.

```foundation
Other
```

##### `Absent`

No keychain runs and none could be started.

```foundation
Absent
```

##### `Locked`

The keychain is locked.

```foundation
Locked
```

## Functions

### `ChangeItem`

Gives an item another secret.

```foundation
fn ChangeItem(path String, secret String, $done fn(Result<bool, String>) void) void
```

### `ClearSecret`

Removes the secrets stored under a key. done tells whether any was removed.

```foundation
fn ClearSecret(key SecretKey, $done fn(bool) void) void
```

### `CollectionLocked`

Tells whether a collection is locked now.

```foundation
fn CollectionLocked(path String, $done fn(Result<bool, String>) void) void
```

### `CreateItem`

Saves a secret in a collection in place of the one with the same attributes and tells the path of the item.

```foundation
fn CreateItem(collection String, key SecretKey, label String, secret String, $done fn(Result<Option<String>, String>) void) void
```

### `DeleteItem`

Removes an item; false when the user dismissed the prompt.

```foundation
fn DeleteItem(path String, $done fn(Result<bool, String>) void) void
```

### `DescribeItem`

Reads the attributes and the lock of an item.

```foundation
fn DescribeItem(path String, $done fn(Result<StoredItem, String>) void) void
```

### `FetchSecret`

Reads a secret. done gets the secret, none when the keychain holds none, or the reason it cannot be read.

```foundation
fn FetchSecret(key SecretKey, $done fn(Result<Option<String>, String>) void) void
```

### `FindCollection`

Finds the collection behind an alias such as "default"; none when there is none.

```foundation
fn FindCollection(alias String, $done fn(Result<Option<String>, String>) void) void
```

### `ForgetSession`

Forgets the key of a session that ended.

```foundation
fn ForgetSession(path String) void
```

### `ForgetSessions`

Forgets the keys of all sessions; the last reference to a key wipes it.

```foundation
fn ForgetSessions() void
```

### `ItemLocked`

Tells whether an item is locked now.

```foundation
fn ItemLocked(path String, $done fn(Result<bool, String>) void) void
```

### `KeepSession`

Keeps the key of the session an answer to OpenSession opened and returns its path; None when the key is not valid.

```foundation
fn KeepSession(transfer Option<SecretTransfer>, answer sinty.Variant) Option<String>
```

### `LastFailure`

Tells why a call failed; ask inside the function that gets the error.

```foundation
fn LastFailure() KeychainFailure
```

### `ListSecretCollections`

Lists the collections of the keychain.

```foundation
fn ListSecretCollections($done fn(Result<col.Vec<SecretCollection>, String>) void) void
```

### `ListSecretItems`

Lists the items stored under a key, unlocking them first; the key may leave attributes out.

```foundation
fn ListSecretItems(key SecretKey, $done fn(Result<col.Vec<SecretItem>, String>) void) void
```

### `LockObject`

Locks a collection or an item.

```foundation
fn LockObject(path String, $done fn(Result<void, String>) void) void
```

### `LookupSecret`

Reads a secret from the keychain. done gets the secret, or nothing when the keychain holds none
or cannot be reached.

```foundation
fn LookupSecret(key SecretKey, $done fn(Option<String>) void) void
```

### `MakeCollection`

Makes a collection under an alias, asking the user for its password.

```foundation
fn MakeCollection(label String, alias String, $done fn(Result<Option<String>, String>) void) void
```

### `NewSecretKey`

Creates a key for a schema with one attribute.

```foundation
fn NewSecretKey(schema String, name String, value String) SecretKey
```

### `NewSecretTransfer`

Starts an exchange with a fresh private key.

```foundation
fn NewSecretTransfer() Option<SecretTransfer>
```

### `OpenSecret`

Reads a secret that came on the session at a path; None when it cannot be decrypted.

```foundation
fn OpenSecret(session String, secret sinty.Variant) Option<own bytes.Bytes>
```

### `ReachKeychain`

Reaches the keychain, starting it when needed, and opens a session with it.

```foundation
fn ReachKeychain($done fn(Result<void, String>) void) void
```

### `ReadItem`

Reads the secret of an item.

```foundation
fn ReadItem(path String, $done fn(Result<Option<String>, String>) void) void
```

### `RefusedTransfer`

Tells whether the keyring refused an encrypted session because it knows only plain ones.

```foundation
fn RefusedTransfer(problem String) bool
```

### `RemoveSecret`

Removes secrets like ClearSecret and tells why they were not removed.

```foundation
fn RemoveSecret(key SecretKey, $done fn(Result<bool, String>) void) void
```

### `SaveSecret`

Saves a secret like StoreSecret and tells why it was not saved.

```foundation
fn SaveSecret(key SecretKey, label String, secret String, $done fn(Result<void, String>) void) void
```

### `SaveSessionSecret`

Stores a secret until the person logs out.

```foundation
fn SaveSessionSecret(key SecretKey, label String, secret String, $done fn(Result<void, String>) void) void
```

### `SealSecret`

Packs a secret for the session at a path; None when it cannot be encrypted.

```foundation
fn SealSecret(session String, content bytes.Bytes, contentType String) Option<sinty.Variant>
```

### `SearchCollection`

Lists the paths of the items of a collection that carry the attributes of a key, locked ones too.

```foundation
fn SearchCollection(collection String, key SecretKey, $done fn(Result<texts.List, String>) void) void
```

### `SessionRequest`

The arguments of OpenSession that ask for an encrypted session, or for a plain one without an exchange.

```foundation
fn SessionRequest(transfer Option<SecretTransfer>) sinty.Variant
```

### `StoreSecret`

Saves a secret in the default keychain collection, replacing the one stored under the same key.
label is what keychain managers show. done tells whether it was saved.

```foundation
fn StoreSecret(key SecretKey, label String, secret String, $done fn(bool) void) void
```

### `TransferAlgorithm`

The algorithm that encrypts secrets on the bus.

```foundation
fn TransferAlgorithm() String
```

### `UnlockObject`

Unlocks a collection or an item, asking the user when needed; false when the prompt was dismissed.

```foundation
fn UnlockObject(path String, $done fn(Result<bool, String>) void) void
```
