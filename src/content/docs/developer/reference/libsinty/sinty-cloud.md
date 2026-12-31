---
title: sinty.cloud
description: Public Foundation API of sinty.cloud, generated from the .fn sources.
sidebar:
  order: 8
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/cloud).

## Types

### `CloudDrive`

The files of an online account: WebDAV, Google Drive, OneDrive, Sinty Cloud or a mounted folder. Clones are the
same drive. Its operations pause the running work while a worker talks to the server.

```foundation
struct CloudDrive
```

Implements: `cells.Handle<CloudDrive>`.

#### Methods

##### `Account`

Returns the account, or nothing when it was removed.

```foundation
fn Account(self) Option<sinty.Account>
```

##### `AccountId`

Returns the identifier of the account.

```foundation
fn AccountId(self) String
```

##### `Clone`

```foundation
fn Clone(self) CloudDrive
```

##### `CreateFolder`

Creates a folder.

```foundation
fn CreateFolder(self, parent String, name String, cancellable streams.Cancellable) Result<CloudEntry, values.Fault>
```

##### `Delete`

Deletes a file or folder.

```foundation
fn Delete(self, entry CloudEntry, cancellable streams.Cancellable) Result<bool, values.Fault>
```

##### `Download`

Downloads a file to a local place; a file already there is only replaced once the download is complete.

```foundation
fn Download(self, entry CloudEntry, destination platform.File, cancellable streams.Cancellable) Result<bool, values.Fault>
```

##### `DownloadShowing`

Does what Download does and tells how far it is.

```foundation
fn DownloadShowing(self, entry CloudEntry, destination platform.File, cancellable streams.Cancellable, $show fn(i64, i64) void) Result<bool, values.Fault>
```

##### `DownloadTo`

Writes the content of a file to a stream, without keeping it in memory.

```foundation
fn DownloadTo(self, entry CloudEntry, output streams.OutputStream, cancellable streams.Cancellable) Result<bool, values.Fault>
```

##### `DownloadToShowing`

Does what DownloadTo does and tells how far it is.

```foundation
fn DownloadToShowing(self, entry CloudEntry, output streams.OutputStream, cancellable streams.Cancellable, $show fn(i64, i64) void) Result<bool, values.Fault>
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsMounted`

Tells whether the drive is a folder where the account is mounted.

```foundation
fn IsMounted(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `List`

Lists a folder.

```foundation
fn List(self, folder String, cancellable streams.Cancellable) Result<cells.List<CloudEntry>, values.Fault>
```

##### `Move`

Moves a file or folder into another folder; without a name it keeps its own.

```foundation
fn Move(self, entry CloudEntry, folder String, name Option<String>, cancellable streams.Cancellable) Result<CloudEntry, values.Fault>
```

##### `Quota`

Returns the storage used, or nothing when the server does not tell.

```foundation
fn Quota(self, cancellable streams.Cancellable) Result<Option<services.CloudQuota>, values.Fault>
```

##### `Rename`

Renames a file or folder.

```foundation
fn Rename(self, entry CloudEntry, name String, cancellable streams.Cancellable) Result<CloudEntry, values.Fault>
```

##### `Replace`

Replaces the content of a file.

```foundation
fn Replace(self, entry CloudEntry, source platform.File, cancellable streams.Cancellable) Result<CloudEntry, values.Fault>
```

##### `ReplaceIfMatch`

Replaces the content of a file only while the server still has the version tag expected.

```foundation
fn ReplaceIfMatch(self, entry CloudEntry, source platform.File, expected String, cancellable streams.Cancellable) Result<CloudEntry, values.Fault>
```

##### `ReplaceIfMatchShowing`

Does what ReplaceIfMatch does and tells how far it is.

```foundation
fn ReplaceIfMatchShowing(self, entry CloudEntry, source platform.File, expected String, cancellable streams.Cancellable, $show fn(i64, i64) void) Result<CloudEntry, values.Fault>
```

##### `ReplaceShowing`

Does what Replace does and tells how far it is.

```foundation
fn ReplaceShowing(self, entry CloudEntry, source platform.File, cancellable streams.Cancellable, $show fn(i64, i64) void) Result<CloudEntry, values.Fault>
```

##### `RootId`

Returns the identifier of the top folder.

```foundation
fn RootId(self) String
```

##### `Same`

```foundation
fn Same(self, other CloudDrive) bool
```

##### `Stat`

Reads one entry.

```foundation
fn Stat(self, id String, cancellable streams.Cancellable) Result<CloudEntry, values.Fault>
```

##### `Upload`

Uploads a local file into a folder, replacing a file with the same name.

```foundation
fn Upload(self, folder String, name String, source platform.File, cancellable streams.Cancellable) Result<CloudEntry, values.Fault>
```

##### `UploadShowing`

Does what Upload does and tells how far it is.

```foundation
fn UploadShowing(self, folder String, name String, source platform.File, cancellable streams.Cancellable, $show fn(i64, i64) void) Result<CloudEntry, values.Fault>
```

### `CloudEntry`

A file or folder in the storage of an online account. Clones are the same entry.

```foundation
struct CloudEntry
```

Implements: `cells.Handle<CloudEntry>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) CloudEntry
```

##### `ContentType`

Returns the media type, or an empty text.

```foundation
fn ContentType(self) String
```

##### `Etag`

Returns the version tag, or an empty text.

```foundation
fn Etag(self) String
```

##### `ExportType`

Returns the media type a document of the provider's own format is exported to, or an empty text.

```foundation
fn ExportType(self) String
```

##### `Gicon`

Returns the icon of the content type.

```foundation
fn Gicon(self) gio.Icon
```

##### `Held`

Returns a copy of the plain entry, for work on another thread.

```foundation
fn Held(self) services.CloudEntry
```

##### `IconName`

Returns the themed icon name of the content type.

```foundation
fn IconName(self) String
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IdValue`

Returns the identifier inside the drive: a path for WebDAV, an opaque id otherwise.

```foundation
fn IdValue(self) String
```

##### `IsFolder`

```foundation
fn IsFolder(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Modified`

Returns the last modification, or nothing when unknown.

```foundation
fn Modified(self) platform.DateTime
```

##### `Name`

```foundation
fn Name(self) String
```

##### `ParentId`

Returns the identifier of the parent folder, or an empty text when unknown.

```foundation
fn ParentId(self) String
```

##### `Same`

```foundation
fn Same(self, other CloudEntry) bool
```

##### `SetContentType`

```foundation
fn SetContentType(self, value String) void
```

##### `SetEtag`

```foundation
fn SetEtag(self, value String) void
```

##### `SetExportType`

```foundation
fn SetExportType(self, value String) void
```

##### `SetIdValue`

```foundation
fn SetIdValue(self, value String) void
```

##### `SetIsFolder`

```foundation
fn SetIsFolder(self, value bool) void
```

##### `SetModified`

```foundation
fn SetModified(self, value platform.DateTime) void
```

##### `SetName`

```foundation
fn SetName(self, value String) void
```

##### `SetParentId`

```foundation
fn SetParentId(self, value String) void
```

##### `SetSize`

```foundation
fn SetSize(self, value i64) void
```

##### `Size`

Returns the size in bytes, or -1 when unknown.

```foundation
fn Size(self) i64
```

### `CloudFile`

A file of an online account and its local working copy. Clones are the same file.

```foundation
struct CloudFile
```

Implements: `cells.Handle<CloudFile>`.

#### Methods

##### `AccountId`

Returns the identifier of the account.

```foundation
fn AccountId(self) String
```

##### `Clone`

```foundation
fn Clone(self) CloudFile
```

##### `Entry`

Returns the entry on the server.

```foundation
fn Entry(self) CloudEntry
```

##### `GetDrive`

Returns the drive the file came from, or none when the account is gone.

```foundation
fn GetDrive(self) CloudDrive
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Local`

Returns the local working copy.

```foundation
fn Local(self) platform.File
```

##### `Same`

```foundation
fn Same(self, other CloudFile) bool
```

##### `SaveBack`

Uploads the working copy over the file on the server.

```foundation
fn SaveBack(self, cancellable streams.Cancellable) Result<bool, values.Fault>
```

##### `SetEntry`

```foundation
fn SetEntry(self, entry CloudEntry) void
```

### `DriveAnswer`

The answer to a request: the entry that was read or made, or the entries of a folder.

```foundation
struct DriveAnswer
```

#### Fields

##### `Entry`

```foundation
Entry CloudEntry
```

##### `Entries`

```foundation
Entries cells.List<CloudEntry>
```

### `DriveRequest`

One request to a drive made by the application. Only the values that the task needs are set.

```foundation
struct DriveRequest
```

#### Fields

##### `Task`

```foundation
Task DriveTask
```

##### `Entry`

The entry the task is about; Stat, List, Upload and CreateFolder give its identifier only.

```foundation
Entry CloudEntry
```

##### `Name`

The new name, or the name of the uploaded file.

```foundation
Name String
```

##### `Folder`

The folder an entry moves to.

```foundation
Folder String
```

##### `Expected`

The version tag that ReplaceIfMatch expects.

```foundation
Expected String
```

##### `Local`

The local file that is read or written.

```foundation
Local platform.File
```

##### `Output`

Where DownloadTo writes.

```foundation
Output streams.OutputStream
```

##### `Cancellable`

```foundation
Cancellable streams.Cancellable
```

## Enums

### `DriveTask`

What a drive made by the application is asked to do.

```foundation
enum DriveTask
```

#### Variants

##### `List`

```foundation
List
```

##### `Stat`

```foundation
Stat
```

##### `DownloadTo`

```foundation
DownloadTo
```

##### `Download`

```foundation
Download
```

##### `Upload`

```foundation
Upload
```

##### `Replace`

```foundation
Replace
```

##### `ReplaceIfMatch`

```foundation
ReplaceIfMatch
```

##### `Rename`

```foundation
Rename
```

##### `Move`

```foundation
Move
```

##### `Delete`

```foundation
Delete
```

##### `CreateFolder`

```foundation
CreateFolder
```

## Functions

### `CloudDriveForAccount`

Returns the drive of an account, or none when it keeps no files.

```foundation
fn CloudDriveForAccount(account String) CloudDrive
```

### `CloudDriveForAppData`

Returns the private storage of applications in an account, or none when it has none.

```foundation
fn CloudDriveForAppData(account String, cancellable streams.Cancellable) Result<CloudDrive, values.Fault>
```

### `CloudDriveOf`

Keeps a plain drive as a shared one.

```foundation
fn CloudDriveOf(drive services.CloudDrive) CloudDrive
```

### `CloudEntryOf`

Keeps a plain entry as a shared one.

```foundation
fn CloudEntryOf(entry services.CloudEntry) CloudEntry
```

### `CloudFileCacheDirectory`

Returns the directory of the working copies of an account.

```foundation
fn CloudFileCacheDirectory(account String) String
```

### `CloudFileDialogOpen`

Asks for a file in an online account and returns its working copy, or none when the person cancels.

```foundation
fn CloudFileDialogOpen(parent sit.Window, kinds cells.List<String>) CloudFile
```

### `CloudFileDialogSave`

Asks where in an online account a local file goes, uploads it and returns it, or none when the person cancels.

```foundation
fn CloudFileDialogSave(parent sit.Window, source platform.File, suggested String) CloudFile
```

### `CloudFileDownload`

Downloads an entry into a fresh working copy.

```foundation
fn CloudFileDownload(drive CloudDrive, entry CloudEntry, cancellable streams.Cancellable) Result<CloudFile, values.Fault>
```

### `CloudFileForLocal`

Returns the file a working copy came from, or none for an ordinary local file.

```foundation
fn CloudFileForLocal(local platform.File) CloudFile
```

### `CloudFileOf`

Keeps a plain file as a shared one.

```foundation
fn CloudFileOf(file services.CloudFile) CloudFile
```

### `CloudFileSyncBack`

Uploads a working copy again when the file has an online origin; gives false for an ordinary file.

```foundation
fn CloudFileSyncBack(local platform.File, cancellable streams.Cancellable) Result<bool, values.Fault>
```

### `DriveAnswerOf`

Returns an answer that holds one entry.

```foundation
fn DriveAnswerOf(entry CloudEntry) DriveAnswer
```

### `FaultOfCloud`

Turns the failure of a service into the fault an application expects.

```foundation
fn FaultOfCloud(problem services.CloudError) values.Fault
```

### `NewCloudEntry`

Creates an entry with nothing known about it.

```foundation
fn NewCloudEntry() CloudEntry
```

### `NewCloudFile`

Ties an entry of an account to its local working copy.

```foundation
fn NewCloudFile(account String, entry CloudEntry, local platform.File) CloudFile
```

### `NewCustomDrive`

Makes a drive whose files the application keeps itself.

```foundation
fn NewCustomDrive(account String, root String, $answer fn(DriveRequest) Result<DriveAnswer, values.Fault>) CloudDrive
```

### `NoCloudDrive`

Returns the absence of a drive.

```foundation
fn NoCloudDrive() CloudDrive
```

### `NoCloudEntry`

Returns the absence of an entry.

```foundation
fn NoCloudEntry() CloudEntry
```

### `NoCloudFile`

Returns the absence of a file.

```foundation
fn NoCloudFile() CloudFile
```
