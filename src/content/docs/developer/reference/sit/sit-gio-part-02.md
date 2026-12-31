---
title: sit.gio part 2 of 2
description: Public Foundation API of sit.gio, part 2 of 2, generated from the .fn sources.
sidebar:
  order: 2.6666666666666665
---

Generated from the public .fn sources of [sit](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339) at commit [`ddcdf14`](https://github.com/singularityos-lab/sit/commit/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/sit/tree/ddcdf148e37d1d8d5ac8cd81c9ae2bdb54bc4339/foundation/gio).

Part 2 of 2 of the sit.gio reference (233 declarations).

- [Package overview](/developer/reference/sit/sit-gio/)
- [Previous part](/developer/reference/sit/sit-gio-part-01/)

## Functions

### `MarkupTreatCdataAsText`

G_MARKUP_TREAT_CDATA_AS_TEXT.

```foundation
fn MarkupTreatCdataAsText() u32
```

### `Message`

g_message in a caller's log domain.

```foundation
fn Message(domain String, message String) void
```

### `MimeGlobAppend`

_xdg_glob_hash_append_glob.

```foundation
fn MimeGlobAppend(&hash MimeGlobHash, glob String, mime String, weight i32, cs bool) void
```

### `MimeGlobLookupNames`

_xdg_glob_hash_lookup_file_name.

```foundation
fn MimeGlobLookupNames(&hash MimeGlobHash, fileName String, limit i32) collections.Vec<String>
```

### `MimeGlobReadFromFile`

_xdg_mime_glob_read_from_file over a 254-byte fgets chunking.

```foundation
fn MimeGlobReadFromFile(&hash MimeGlobHash, path String, versionTwo bool) void
```

### `MimeMagicLookupData`

_xdg_mime_magic_lookup_data over the magic database alone.

```foundation
fn MimeMagicLookupData(&magic MimeMagic, data bytes.Bytes, len u64) Option<String>
```

### `MimeMagicReadFromFile`

_xdg_mime_magic_read_from_file.

```foundation
fn MimeMagicReadFromFile(&magic MimeMagic, path String) void
```

### `Mkdir`

g_mkdir: 0, or -1 with errno set.

```foundation
fn Mkdir(filename String, mode i32) i32
```

### `MkdirWithParents`

g_mkdir_with_parents: 0 once the directory and its parents exist, -1 with errno set otherwise.

```foundation
fn MkdirWithParents(pathname String, mode i32) i32
```

### `MonitorPath`

g_file_monitor_directory or g_file_monitor_file with G_FILE_MONITOR_WATCH_MOVES: callback gets the basenames of
the child and of the other file, empty when there is none, and the event, on the thread that runs
ContextDispatch. A path that does not exist yet is watched for from the moment it appears.

```foundation
fn MonitorPath(path String, directory bool, $callback fn(String, String, FileEvent) void) Option<FileMonitor>
```

### `NewAppLaunchContext`

g_app_launch_context_new.

```foundation
fn NewAppLaunchContext() AppLaunchContext
```

### `NewCancellable`

```foundation
fn NewCancellable() Cancellable
```

### `NewChecksum`

g_checksum_new.

```foundation
fn NewChecksum(kind ChecksumType) Checksum
```

### `NewDBusNodeInfoForXml`

g_dbus_node_info_new_for_xml: parses D-Bus introspection XML into its single top-level node.

```foundation
fn NewDBusNodeInfoForXml(xmlData String) Result<DBusNodeInfo, GioError>
```

### `NewDateTime`

g_date_time_new: a local time in tz; a time a daylight change skipped moves forward. None outside
0001-01-01 to 9999-12-31 or for an invalid field.

```foundation
fn NewDateTime(tz TimeZone, year i32, month i32, day i32, hour i32, minute i32, seconds f64) Option<DateTime>
```

### `NewDateTimeFromIso8601`

g_date_time_new_from_iso8601: a date, a T, t or space, a time and an optional zone; defaultTz when the
text has no zone, and None when it has none and defaultTz is None.

```foundation
fn NewDateTimeFromIso8601(value String, defaultTz Option<TimeZone>) Option<DateTime>
```

### `NewDateTimeFromUnixLocal`

g_date_time_new_from_unix_local.

```foundation
fn NewDateTimeFromUnixLocal(seconds i64) Option<DateTime>
```

### `NewDateTimeFromUnixLocalUsec`

g_date_time_new_from_unix_local_usec.

```foundation
fn NewDateTimeFromUnixLocalUsec(usecs i64) Option<DateTime>
```

### `NewDateTimeFromUnixUtc`

g_date_time_new_from_unix_utc.

```foundation
fn NewDateTimeFromUnixUtc(seconds i64) Option<DateTime>
```

### `NewDateTimeFromUnixUtcUsec`

g_date_time_new_from_unix_utc_usec.

```foundation
fn NewDateTimeFromUnixUtcUsec(usecs i64) Option<DateTime>
```

### `NewDateTimeLocal`

g_date_time_new_local.

```foundation
fn NewDateTimeLocal(year i32, month i32, day i32, hour i32, minute i32, seconds f64) Option<DateTime>
```

### `NewDateTimeNow`

g_date_time_new_now.

```foundation
fn NewDateTimeNow(tz TimeZone) Option<DateTime>
```

### `NewDateTimeNowLocal`

g_date_time_new_now_local.

```foundation
fn NewDateTimeNowLocal() Option<DateTime>
```

### `NewDateTimeNowUtc`

g_date_time_new_now_utc.

```foundation
fn NewDateTimeNowUtc() Option<DateTime>
```

### `NewDateTimeUtc`

g_date_time_new_utc.

```foundation
fn NewDateTimeUtc(year i32, month i32, day i32, hour i32, minute i32, seconds f64) Option<DateTime>
```

### `NewDesktopAppInfo`

g_desktop_app_info_new.

```foundation
fn NewDesktopAppInfo(id String) Option<AppInfo>
```

### `NewDesktopAppInfoFromFilename`

g_desktop_app_info_new_from_filename.

```foundation
fn NewDesktopAppInfoFromFilename(path String) Option<AppInfo>
```

### `NewListStore`

```foundation
fn NewListStore(itemType usize) ListStore
```

### `NewMappedFile`

g_mapped_file_new (read-only): an empty file maps to no memory.

```foundation
fn NewMappedFile(filename String) Result<own MappedFile, GioError>
```

### `NewMarkupParseContext`

g_markup_parse_context_new.

```foundation
fn NewMarkupParseContext<T>($parser MarkupParser<T>, flags u32, $data T) MarkupParseContext<T>
```

### `NewMimeGlobHash`

An empty glob hash.

```foundation
fn NewMimeGlobHash() MimeGlobHash
```

### `NewMimeMagic`

An empty magic database.

```foundation
fn NewMimeMagic() MimeMagic
```

### `NewRand`

g_rand_new: seeded from the system random source, as GLib reads /dev/urandom.

```foundation
fn NewRand() Rand
```

### `NewRandWithSeed`

g_rand_new_with_seed.

```foundation
fn NewRandWithSeed(seed u32) Rand
```

### `NewRandWithSeedArray`

g_rand_new_with_seed_array.

```foundation
fn NewRandWithSeedArray(seeds collections.Vec<u32>) Rand
```

### `NewRegex`

g_regex_new with the compile options GLib maps onto inline options; other options are
rejected as GLib rejects unknown bits.

```foundation
fn NewRegex(pattern String, compileOptions u32, matchOptions u32) Result<Regex, GioError>
```

### `NewRegexSubject`

```foundation
fn NewRegexSubject(value String) RegexSubject
```

### `NewSettings`

g_settings_new.

```foundation
fn NewSettings(schemaId String) Settings
```

### `NewSettingsFromDirectory`

g_settings_schema_source_new_from_directory with the default schema source as parent and
trusted TRUE, g_settings_schema_source_lookup recursive and g_settings_new_full with the
default backend and the path of the schema: nothing when the directory has no valid compiled
schemas, the schema is in neither source or it has no path of its own.

```foundation
fn NewSettingsFromDirectory(schemaId String, directory String) Option<Settings>
```

### `NewSettingsWithPath`

g_settings_new_with_path, for relocatable schemas.

```foundation
fn NewSettingsWithPath(schemaId String, path String) Settings
```

### `NewStrHashTable`

g_hash_table_new (g_str_hash, g_str_equal).

```foundation
fn NewStrHashTable<V>() StrHashTable<V>
```

### `NewThemedIcon`

g_themed_icon_new.

```foundation
fn NewThemedIcon(name String) ThemedIcon
```

### `NewThemedIconFromNames`

g_themed_icon_new_from_names.

```foundation
fn NewThemedIconFromNames(names collections.Vec<String>) ThemedIcon
```

### `NewThemedIconWithDefaultFallbacks`

g_themed_icon_new_with_default_fallbacks.

```foundation
fn NewThemedIconWithDefaultFallbacks(name String) ThemedIcon
```

### `NewTimeZone`

g_time_zone_new: NewTimeZoneIdentifier with UTC when the identifier cannot be loaded.

```foundation
fn NewTimeZone(identifier Option<String>) TimeZone
```

### `NewTimeZoneIdentifier`

g_time_zone_new_identifier: a constant offset, a POSIX TZ rule, or a TZif file under TZDIR; the
system zone for None. Zones are cached by identifier, and the system zone while /etc/localtime
still resolves to the same name.

```foundation
fn NewTimeZoneIdentifier(identifier Option<String>) Option<TimeZone>
```

### `NewTimeZoneLocal`

g_time_zone_new_local: the zone named by TZ, or the system zone, or UTC.

```foundation
fn NewTimeZoneLocal() TimeZone
```

### `NewTimeZoneOffset`

g_time_zone_new_offset: a constant zone named +hh:mm:ss.

```foundation
fn NewTimeZoneOffset(seconds i32) TimeZone
```

### `NewTimeZoneUtc`

g_time_zone_new_utc.

```foundation
fn NewTimeZoneUtc() TimeZone
```

### `Ngettext`

ngettext of glib/gi18n.h: the singular or plural message for count, translated.

```foundation
fn Ngettext(singular String, plural String, count u64) String
```

### `NoLaunchContext`

A null launch context: launching treats it as no context at all.

```foundation
fn NoLaunchContext() AppLaunchContext
```

### `Open`

g_open: open(2), retried while it fails with EINTR.

```foundation
fn Open(filename String, flags i32, mode i32) i32
```

### `OpenSchemaSource`

g_settings_schema_source_get_default: built once per thread from the schema directories.
Returns the default schema source.

```foundation
fn OpenSchemaSource() SettingsSchemaSource
```

### `OsInfoKeyBugReportUrl`

G_OS_INFO_KEY_BUG_REPORT_URL.

```foundation
fn OsInfoKeyBugReportUrl() String
```

### `OsInfoKeyDocumentationUrl`

G_OS_INFO_KEY_DOCUMENTATION_URL.

```foundation
fn OsInfoKeyDocumentationUrl() String
```

### `OsInfoKeyHomeUrl`

G_OS_INFO_KEY_HOME_URL.

```foundation
fn OsInfoKeyHomeUrl() String
```

### `OsInfoKeyId`

G_OS_INFO_KEY_ID.

```foundation
fn OsInfoKeyId() String
```

### `OsInfoKeyName`

G_OS_INFO_KEY_NAME.

```foundation
fn OsInfoKeyName() String
```

### `OsInfoKeyPrettyName`

G_OS_INFO_KEY_PRETTY_NAME.

```foundation
fn OsInfoKeyPrettyName() String
```

### `OsInfoKeyPrivacyPolicyUrl`

G_OS_INFO_KEY_PRIVACY_POLICY_URL.

```foundation
fn OsInfoKeyPrivacyPolicyUrl() String
```

### `OsInfoKeySupportUrl`

G_OS_INFO_KEY_SUPPORT_URL.

```foundation
fn OsInfoKeySupportUrl() String
```

### `OsInfoKeyVersion`

G_OS_INFO_KEY_VERSION.

```foundation
fn OsInfoKeyVersion() String
```

### `OsInfoKeyVersionCodename`

G_OS_INFO_KEY_VERSION_CODENAME.

```foundation
fn OsInfoKeyVersionCodename() String
```

### `OsInfoKeyVersionId`

G_OS_INFO_KEY_VERSION_ID.

```foundation
fn OsInfoKeyVersionId() String
```

### `ParseUri`

g_uri_parse with G_URI_FLAGS_NONE.

```foundation
fn ParseUri(uri String) Result<UriParts, GioError>
```

### `ParseUriEncoded`

g_uri_parse with G_URI_FLAGS_ENCODED: the components keep their %-escapes, except those of
unreserved characters; the host is decoded as with G_URI_FLAGS_NONE.

```foundation
fn ParseUriEncoded(uri String) Result<UriParts, GioError>
```

### `PathBasename`

g_path_get_basename.

```foundation
fn PathBasename(path String) String
```

### `PathDirname`

g_path_get_dirname.

```foundation
fn PathDirname(fileName String) String
```

### `PathErrno`

Calls access(path, F_OK) and returns errno when it fails, or 0 when the path is visible.

```foundation
fn PathErrno(path String) i32
```

### `PathIsAbsolute`

g_path_is_absolute.

```foundation
fn PathIsAbsolute(path String) bool
```

### `PatternMatchSimple`

g_pattern_match_simple: '*' matches any run of characters and '?' exactly one, over UTF-8.

```foundation
fn PatternMatchSimple(pattern String, value String) bool
```

### `Pgettext`

C_() of glib/gi18n.h: g_dpgettext2 in the current domain.

```foundation
fn Pgettext(context String, message String) String
```

### `PollFds`

poll(2) over count struct pollfd entries for callers outside the task executor.

```foundation
fn PollFds(entries *u8, count u64, milliseconds i32) i32
```

### `PollFdsAsync`

poll(2) over count struct pollfd entries on the blocking worker pool; a negative wait blocks
until an entry is ready, as poll does.

```foundation
task PollFdsAsync(entries *u8, count u64, milliseconds i32) i32
```

### `PrintfD`

A %d, %i or %c argument.

```foundation
fn PrintfD(value i64) PrintfArg
```

### `PrintfF`

A %f, %e or %g argument.

```foundation
fn PrintfF(value f64) PrintfArg
```

### `PrintfP`

A %p argument.

```foundation
fn PrintfP(address u64) PrintfArg
```

### `PrintfS`

A %s argument.

```foundation
fn PrintfS(value String) PrintfArg
```

### `PrintfU`

A %u, %x, %X or %o argument.

```foundation
fn PrintfU(value u64) PrintfArg
```

### `ProcessEnvironment`

g_get_environ: a copy of the process environment as NAME=value entries.

```foundation
fn ProcessEnvironment() collections.Vec<String>
```

### `QueryDefaultHandler`

g_file_query_default_handler: the default application for a URI.

```foundation
fn QueryDefaultHandler(uri String) Result<AppInfo, GioError>
```

### `QueryFilesystemInfo`

g_file_query_filesystem_info on a local path, from statfs as GIO reads it on Linux: no size for NCP
and FUSE file systems that report no free blocks. None when statfs fails.

```foundation
fn QueryFilesystemInfo(path String) Option<FilesystemInfo>
```

### `RandomDouble`

g_random_double.

```foundation
fn RandomDouble() f64
```

### `RandomDoubleRange`

g_random_double_range.

```foundation
fn RandomDoubleRange(begin f64, end f64) f64
```

### `RandomInt`

g_random_int.

```foundation
fn RandomInt() u32
```

### `RandomIntRange`

g_random_int_range.

```foundation
fn RandomIntRange(begin i32, end i32) i32
```

### `RandomSetSeed`

g_random_set_seed.

```foundation
fn RandomSetSeed(seed u32) void
```

### `ReadBytesFile`

g_file_get_contents for bytes: at most limit bytes of the file at path, following symbolic links.

```foundation
fn ReadBytesFile(path String, limit u64) Result<own bytes.Bytes, fs.HostError>
```

### `ReadTextFile`

g_file_get_contents for text: at most limit bytes of the file at path, following symbolic links.

```foundation
fn ReadTextFile(path String, limit u64) Result<String, fs.HostError>
```

### `RegexCompileFlagsCaseless`

G_REGEX_CASELESS.

```foundation
fn RegexCompileFlagsCaseless() u32
```

### `RegexCompileFlagsDotall`

G_REGEX_DOTALL.

```foundation
fn RegexCompileFlagsDotall() u32
```

### `RegexCompileFlagsExtended`

G_REGEX_EXTENDED.

```foundation
fn RegexCompileFlagsExtended() u32
```

### `RegexCompileFlagsMultiline`

G_REGEX_MULTILINE.

```foundation
fn RegexCompileFlagsMultiline() u32
```

### `RegexCompileFlagsOptimize`

G_REGEX_OPTIMIZE: accepted and without effect, as in GLib since 2.74.

```foundation
fn RegexCompileFlagsOptimize() u32
```

### `RegexEscapeString`

g_regex_escape_string.

```foundation
fn RegexEscapeString(value String) String
```

### `RegexMatchFlagsDefault`

G_REGEX_MATCH_DEFAULT.

```foundation
fn RegexMatchFlagsDefault() u32
```

### `RegexReplace`

g_regex_replace with compile and match flags 0: replaces every match of pattern in value with replacement.

```foundation
fn RegexReplace(pattern String, value String, replacement String) Result<String, GioError>
```

### `Remove`

g_remove: deletes a file or an empty directory; 0 on success, -1 with errno set otherwise.

```foundation
fn Remove(filename String) i32
```

### `Rename`

g_rename.

```foundation
fn Rename(oldfilename String, newfilename String) i32
```

### `ResetTypeAssociations`

g_app_info_reset_type_associations.

```foundation
fn ResetTypeAssociations(contentType String) Result<void, GioError>
```

### `Rmdir`

g_rmdir: 0, or -1 with errno set.

```foundation
fn Rmdir(filename String) i32
```

### `SchemaHasKey`

Whether a schema called id is installed and has a key called key.

```foundation
fn SchemaHasKey(id String, key String) bool
```

### `SchemaInstalled`

Whether a schema called id is installed, remembered per id like the lookups of a
GSettingsSchemaSource that stays open.

```foundation
fn SchemaInstalled(id String) bool
```

### `SchemaKeyType`

The GVariant type string of a key of an installed schema, or an empty string when the schema or the key is missing.

```foundation
fn SchemaKeyType(id String, key String) String
```

### `SetLogWriter`

g_log_set_writer_func: hands every message of the calling thread to a listener as well (domain, level, message).

```foundation
fn SetLogWriter($writer fn(String, String, String) void) void
```

### `Setenv`

```foundation
fn Setenv(variable String, valueValue String, overwrite bool) bool
```

### `SettingsDispatch`

Reads what the watch descriptor holds or retries a watch that could not start, then announces
every key whose value another process changed.

```foundation
fn SettingsDispatch() void
```

### `SettingsHasKey`

```foundation
fn SettingsHasKey(settings Settings, key String) bool
```

### `SettingsSchemaLookup`

g_settings_schema_source_lookup on the default source: the schema called id, if it is installed.

```foundation
fn SettingsSchemaLookup(id String) Option<SettingsSchema>
```

### `SettingsSetStrvList`

```foundation
fn SettingsSetStrvList(settings Settings, key String, $values own collections.List<String>) bool
```

### `SettingsSync`

g_settings_sync: flushes every pending write of the backend.

```foundation
fn SettingsSync() void
```

### `SettingsWatchDeadline`

How many milliseconds a main loop may wait before calling SettingsDispatch, -1 for no limit.

```foundation
fn SettingsWatchDeadline() i64
```

### `SettingsWatchDescriptor`

The descriptor a main loop waits on for changes other processes make to the settings, -1 while
there is none; read it again after every SettingsDispatch.

```foundation
fn SettingsWatchDescriptor() i32
```

### `ShellErrorBadQuoting`

GShellError_BAD_QUOTING.

```foundation
fn ShellErrorBadQuoting() i32
```

### `ShellErrorEmptyString`

GShellError_EMPTY_STRING.

```foundation
fn ShellErrorEmptyString() i32
```

### `ShellErrorFailed`

GShellError_FAILED.

```foundation
fn ShellErrorFailed() i32
```

### `ShellParseArgv`

g_shell_parse_argv: parses a command line into an argument vector.

```foundation
fn ShellParseArgv(commandLine String) Result<collections.Vec<String>, GioError>
```

### `ShellQuote`

g_shell_quote: wraps the string in single quotes, closing and reopening around each literal quote.

```foundation
fn ShellQuote(value String) String
```

### `ShellUnquote`

g_shell_unquote: removes shell quoting and backslash escapes from a string.

```foundation
fn ShellUnquote(value String) Result<String, GioError>
```

### `SpawnCommandLineAsync`

g_spawn_command_line_async: runs the parsed command line, found through PATH, with the inherited environment;
the child is not reaped by the caller.

```foundation
fn SpawnCommandLineAsync(commandLine String) Result<void, GioError>
```

### `SpawnCommandLineIn`

SpawnCommandLineAsync with the child started in directory, or in the current one when it is "".

```foundation
fn SpawnCommandLineIn(directory String, commandLine String) Result<void, GioError>
```

### `SpawnDoNotReapChild`

G_SPAWN_DO_NOT_REAP_CHILD.

```foundation
fn SpawnDoNotReapChild() u32
```

### `SpawnErrorAcces`

G_SPAWN_ERROR_ACCES.

```foundation
fn SpawnErrorAcces() i32
```

### `SpawnErrorChdir`

G_SPAWN_ERROR_CHDIR.

```foundation
fn SpawnErrorChdir() i32
```

### `SpawnErrorFailed`

G_SPAWN_ERROR_FAILED.

```foundation
fn SpawnErrorFailed() i32
```

### `SpawnErrorFork`

G_SPAWN_ERROR_FORK.

```foundation
fn SpawnErrorFork() i32
```

### `SpawnErrorInval`

G_SPAWN_ERROR_INVAL.

```foundation
fn SpawnErrorInval() i32
```

### `SpawnErrorIo`

G_SPAWN_ERROR_IO.

```foundation
fn SpawnErrorIo() i32
```

### `SpawnErrorIsdir`

G_SPAWN_ERROR_ISDIR.

```foundation
fn SpawnErrorIsdir() i32
```

### `SpawnErrorLibbad`

G_SPAWN_ERROR_LIBBAD.

```foundation
fn SpawnErrorLibbad() i32
```

### `SpawnErrorLoop`

G_SPAWN_ERROR_LOOP.

```foundation
fn SpawnErrorLoop() i32
```

### `SpawnErrorMfile`

G_SPAWN_ERROR_MFILE.

```foundation
fn SpawnErrorMfile() i32
```

### `SpawnErrorNameTooLong`

G_SPAWN_ERROR_NAMETOOLONG.

```foundation
fn SpawnErrorNameTooLong() i32
```

### `SpawnErrorNfile`

G_SPAWN_ERROR_NFILE.

```foundation
fn SpawnErrorNfile() i32
```

### `SpawnErrorNoent`

G_SPAWN_ERROR_NOENT.

```foundation
fn SpawnErrorNoent() i32
```

### `SpawnErrorNoexec`

G_SPAWN_ERROR_NOEXEC.

```foundation
fn SpawnErrorNoexec() i32
```

### `SpawnErrorNomem`

G_SPAWN_ERROR_NOMEM.

```foundation
fn SpawnErrorNomem() i32
```

### `SpawnErrorNotdir`

G_SPAWN_ERROR_NOTDIR.

```foundation
fn SpawnErrorNotdir() i32
```

### `SpawnErrorPerm`

G_SPAWN_ERROR_PERM.

```foundation
fn SpawnErrorPerm() i32
```

### `SpawnErrorRead`

G_SPAWN_ERROR_READ.

```foundation
fn SpawnErrorRead() i32
```

### `SpawnErrorTooBig`

G_SPAWN_ERROR_TOO_BIG.

```foundation
fn SpawnErrorTooBig() i32
```

### `SpawnErrorTxtbusy`

G_SPAWN_ERROR_TXTBUSY.

```foundation
fn SpawnErrorTxtbusy() i32
```

### `SpawnSearchPath`

G_SPAWN_SEARCH_PATH.

```foundation
fn SpawnSearchPath() u32
```

### `SplitRegexReplacement`

```foundation
fn SplitRegexReplacement(replacement String) Result<collections.Vec<regexReplToken>, GioError>
```

### `SplitSearchPath`

Splits a search path list at colons, keeping empty entries as g_strsplit does.

```foundation
fn SplitSearchPath(value String) collections.Vec<String>
```

### `Stat`

g_stat: the status of the file a path leads to, following symbolic links, or the errno stat sets.

```foundation
fn Stat(filename String) Result<StatBuf, i32>
```

### `StrChomp`

g_strchomp: the string without its trailing ASCII whitespace.

```foundation
fn StrChomp(value String) String
```

### `StrChug`

g_strchug: the string without its leading ASCII whitespace.

```foundation
fn StrChug(value String) String
```

### `StrHash`

g_str_hash: djb2 over the bytes of value, each added as a signed char.

```foundation
fn StrHash(value String) u32
```

### `StrJoinv`

g_strjoinv: the pieces with separator between each pair.

```foundation
fn StrJoinv(separator String, pieces collections.Vec<String>) String
```

### `StrReplace`

g_string_replace with no limit: every non-overlapping find, left to right, becomes the replacement.

```foundation
fn StrReplace(value String, find String, replacement String) String
```

### `StrSplit`

g_strsplit with max_tokens below one: every piece between delimiters, none for an empty string.

```foundation
fn StrSplit(value String, delimiter String) collections.Vec<String>
```

### `StrSplitSet`

g_strsplit_set with max_tokens below one: every piece between any of the delimiter bytes, empty pieces
included, none for an empty string.

```foundation
fn StrSplitSet(value String, delimiters String) collections.Vec<String>
```

### `StrStrip`

g_strstrip: g_strchomp (g_strchug (string)).

```foundation
fn StrStrip(value String) String
```

### `StrToAscii`

g_str_to_ascii: value transliterated to ASCII with the rules of fromLocale, or of the LC_CTYPE locale when none is
given; characters without a transliteration become "?".

```foundation
fn StrToAscii(value String, fromLocale Option<String>) String
```

### `StrTokenizeAndFold`

g_str_tokenize_and_fold: the words of a text, folded for a search.

```foundation
fn StrTokenizeAndFold(value String) collections.Vec<String>
```

### `StrdupPrintf`

g_strdup_printf: the format with each conversion filled from args in order, as glibc's printf writes them
in the current locale (radix and grouping of LC_NUMERIC).

```foundation
fn StrdupPrintf(format String, args [PrintfArg]) String
```

### `Uname`

uname(2), as Posix.utsname () reads it.

```foundation
fn Uname() Option<Utsname>
```

### `UnicharCategory`

The general category of codepoint as the HarfBuzz enumeration.

```foundation
fn UnicharCategory(codepoint u32) u32
```

### `UnicharCombiningClass`

g_unichar_combining_class.

```foundation
fn UnicharCombiningClass(codepoint u32) u32
```

### `UnicharFullyDecompose`

g_unichar_fully_decompose: the full canonical decomposition of codepoint, or the full compatibility
decomposition when compat is set; a code point without one decomposes to itself.

```foundation
fn UnicharFullyDecompose(codepoint u32, compat bool) collections.Vec<u32>
```

### `UnicharIsAlnum`

g_unichar_isalnum: a letter or a decimal, letter or other number.

```foundation
fn UnicharIsAlnum(codepoint u32) bool
```

### `UnicharIsAlpha`

g_unichar_isalpha: an uppercase, lowercase, titlecase, modifier or other letter.

```foundation
fn UnicharIsAlpha(codepoint u32) bool
```

### `UnicharIsGraph`

g_unichar_isgraph over the HarfBuzz general category: not control, format, unassigned, surrogate or space separator.

```foundation
fn UnicharIsGraph(codepoint u32) bool
```

### `UnicharIsMark`

g_unichar_ismark: a spacing, enclosing or non-spacing mark.

```foundation
fn UnicharIsMark(codepoint u32) bool
```

### `UnicharIsdefined`

g_unichar_isdefined: a code point that is neither unassigned nor a surrogate.

```foundation
fn UnicharIsdefined(codepoint u32) bool
```

### `UnicharIslower`

g_unichar_islower: a lowercase letter.

```foundation
fn UnicharIslower(codepoint u32) bool
```

### `UnicharIsspace`

g_unichar_isspace: tab, newline, carriage return and form feed, and the space, line and paragraph separators.

```foundation
fn UnicharIsspace(codepoint u32) bool
```

### `UnicharIstitle`

g_unichar_istitle: a titlecase letter.

```foundation
fn UnicharIstitle(codepoint u32) bool
```

### `UnicharIsupper`

g_unichar_isupper: an uppercase letter.

```foundation
fn UnicharIsupper(codepoint u32) bool
```

### `UnicharScript`

g_unichar_get_script as the ISO 15924 tag.

```foundation
fn UnicharScript(codepoint u32) u32
```

### `UnicharToUtf8`

g_unichar_to_utf8: the UTF-8 text of one code point, empty when it is not a scalar value.

```foundation
fn UnicharToUtf8(codepoint u32) String
```

### `UnicharTolower`

g_unichar_tolower.

```foundation
fn UnicharTolower(codepoint u32) u32
```

### `UnicharTotitle`

g_unichar_totitle: the title case of a character, its upper case for a lowercase letter, else the character.

```foundation
fn UnicharTotitle(codepoint u32) u32
```

### `UnicharToupper`

g_unichar_toupper.

```foundation
fn UnicharToupper(codepoint u32) u32
```

### `UnicodeScriptGreek`

HB_SCRIPT_GREEK, the tag Grek.

```foundation
fn UnicodeScriptGreek() u32
```

### `UnixGuessSystemInternal`

guess_system_internal: a mount GIO hides from the user; root is the mount's root path inside its file
system, None when unknown.

```foundation
fn UnixGuessSystemInternal(mountPoint String, fsType String, device String, root Option<String>) bool
```

### `UnixIsMountPathSystemInternal`

g_unix_is_mount_path_system_internal: FHS top-level directories, the kernel trees and gvfs mounts.

```foundation
fn UnixIsMountPathSystemInternal(mountPath String) bool
```

### `UnixIsSystemDevicePath`

g_unix_is_system_device_path: pseudo devices; false for an empty path.

```foundation
fn UnixIsSystemDevicePath(devicePath String) bool
```

### `UnixIsSystemFsType`

g_unix_is_system_fs_type: virtual and kernel file system types; false for an empty type.

```foundation
fn UnixIsSystemFsType(fsType String) bool
```

### `UnixMountEntryAt`

g_unix_mount_entry_at: the mount whose mount path is mountPath; the last match wins as later mounts shadow earlier ones.

```foundation
fn UnixMountEntryAt(mountPath String) Option<UnixMountEntry>
```

### `UnixMountPointOptionsAt`

g_unix_mount_point_at: the fstab options for mountPath, if fstab lists it.

```foundation
fn UnixMountPointOptionsAt(mountPath String) Option<String>
```

### `UnixMounts`

g_unix_mounts_get: every line of the mount table of this process.

```foundation
fn UnixMounts() col.Vec<UnixMountEntry>
```

### `UnixSocketConnect`

connect(2) of fd to a Unix socket address built as GUnixSocketAddress does: G_UNIX_SOCKET_ADDRESS_ABSTRACT when
abstract, sized to its name, otherwise G_UNIX_SOCKET_ADDRESS_PATH, a full sockaddr_un. 0 on success, -1 with
errno set otherwise; a name that does not fit sun_path fails with ENAMETOOLONG.

```foundation
fn UnixSocketConnect(fd i32, name String, abstract bool) i32
```

### `Unlink`

g_unlink.

```foundation
fn Unlink(filename String) i32
```

### `Unsetenv`

g_setenv: false when the variable exists and overwrite is false is still success, as in GLib.
g_unsetenv: removes variable from the environment of this process.

```foundation
fn Unsetenv(variable String) void
```

### `UriErrorBadAuthParams`

G_URI_ERROR_BAD_AUTH_PARAMS.

```foundation
fn UriErrorBadAuthParams() i32
```

### `UriErrorBadFragment`

G_URI_ERROR_BAD_FRAGMENT.

```foundation
fn UriErrorBadFragment() i32
```

### `UriErrorBadHost`

G_URI_ERROR_BAD_HOST.

```foundation
fn UriErrorBadHost() i32
```

### `UriErrorBadPassword`

G_URI_ERROR_BAD_PASSWORD.

```foundation
fn UriErrorBadPassword() i32
```

### `UriErrorBadPath`

G_URI_ERROR_BAD_PATH.

```foundation
fn UriErrorBadPath() i32
```

### `UriErrorBadPort`

G_URI_ERROR_BAD_PORT.

```foundation
fn UriErrorBadPort() i32
```

### `UriErrorBadQuery`

G_URI_ERROR_BAD_QUERY.

```foundation
fn UriErrorBadQuery() i32
```

### `UriErrorBadScheme`

G_URI_ERROR_BAD_SCHEME.

```foundation
fn UriErrorBadScheme() i32
```

### `UriErrorBadUser`

G_URI_ERROR_BAD_USER.

```foundation
fn UriErrorBadUser() i32
```

### `UriErrorFailed`

G_URI_ERROR_FAILED.

```foundation
fn UriErrorFailed() i32
```

### `UriEscapeString`

g_uri_escape_string: percent-encodes every byte outside the unreserved set and
reservedCharsAllowed, leaving UTF-8 sequences alone when allowUtf8 is set.

```foundation
fn UriEscapeString(unescaped String, reservedCharsAllowed String, allowUtf8 bool) String
```

### `UriFileScheme`

The scheme g_file_get_uri_scheme reports for a URI: file for local files, else the parsed scheme.

```foundation
fn UriFileScheme(uri String) String
```

### `UriIsValid`

g_uri_is_valid with G_URI_FLAGS_NONE.

```foundation
fn UriIsValid(uri String) Option<GioError>
```

### `UriPeekScheme`

g_uri_peek_scheme: the lowercase scheme of a URI, or none when it has none.

```foundation
fn UriPeekScheme(uri String) Option<String>
```

### `UriResolveRelativeEncoded`

g_uri_resolve_relative with G_URI_FLAGS_ENCODED: uriRef resolved against baseUri as RFC 3986
section 5.2.2 describes, its escapes kept.

```foundation
fn UriResolveRelativeEncoded(baseUri String, uriRef String) Result<String, GioError>
```

### `UriUnescape`

g_unescape_uri_string: decodes %-escapes, refusing bad sequences and illegal decoded bytes.

```foundation
fn UriUnescape(value String, illegal String, asciiMustNotBeEscaped bool) Option<String>
```

### `UserIdOf`

The user id of an account name, as getpwnam gives it.

```foundation
fn UserIdOf(name String) Option<u32>
```

### `UserNameOf`

The account name of a user id, as getpwuid gives it.

```foundation
fn UserNameOf(uid u32) Option<String>
```

### `Usleep`

g_usleep: sleeps again for the time left after a signal.

```foundation
fn Usleep(microseconds u64) void
```

### `Utf8Casefold`

g_utf8_casefold.

```foundation
fn Utf8Casefold(value String) String
```

### `Utf8Collate`

g_utf8_collate: both strings normalized with G_NORMALIZE_ALL_COMPOSE, then compared by wcscoll in the collation
locale of the environment; by code point when that locale cannot be opened.

```foundation
fn Utf8Collate(left String, right String) i32
```

### `Utf8CollateFilename`

Orders file names as people expect: a dot goes before everything and numbers compare by value.

```foundation
fn Utf8CollateFilename(left String, right String) i32
```

### `Utf8GetChar`

g_utf8_get_char: the code point that starts at byte offset of a valid UTF-8 text, zero past its end.

```foundation
fn Utf8GetChar(value String, offset u64) u32
```

### `Utf8MakeValidBytes`

g_utf8_make_valid over the bytes in [from, to): every invalid byte becomes U+FFFD.

```foundation
fn Utf8MakeValidBytes(data bytes.Bytes, from u64, to u64) String
```

### `Utf8NormalizeNfc`

g_utf8_normalize with G_NORMALIZE_NFC: canonical decomposition, canonical ordering of the
combining marks, then canonical composition.

```foundation
fn Utf8NormalizeNfc(value String) String
```

### `Utf8NormalizeNfd`

g_utf8_normalize with G_NORMALIZE_NFD.

```foundation
fn Utf8NormalizeNfd(value String) String
```

### `Utf8NormalizeNfkc`

g_utf8_normalize with G_NORMALIZE_ALL_COMPOSE.

```foundation
fn Utf8NormalizeNfkc(value String) String
```

### `Utf8NormalizeNfkd`

g_utf8_normalize with G_NORMALIZE_ALL.

```foundation
fn Utf8NormalizeNfkd(value String) String
```

### `Utf8OffsetToPointer`

g_utf8_offset_to_pointer: the byte position offset characters away from the start of value, as
string.index_of_nth_char gives it; negative offsets step back from the start with GLib's stutter stepping.

```foundation
fn Utf8OffsetToPointer(value String, offset i64) i64
```

### `Utf8PointerToOffset`

g_utf8_pointer_to_offset: the characters between two byte positions of value.

```foundation
fn Utf8PointerToOffset(value String, from u64, to u64) i64
```

### `Utf8Strchr`

g_utf8_strchr as a byte offset: the first occurrence of the character, -1 when absent.

```foundation
fn Utf8Strchr(value String, character u64) i64
```

### `Utf8Strdown`

g_utf8_strdown: uppercase and titlecase letters to their full lowercase, with the final sigma and the Turkic and
Lithuanian rules of the current locale.

```foundation
fn Utf8Strdown(value String) String
```

### `Utf8Strrchr`

g_utf8_strrchr as a byte offset: the last occurrence of the character, -1 when absent.

```foundation
fn Utf8Strrchr(value String, character u64) i64
```

### `Utf8Strup`

g_utf8_strup: lowercase and titlecase letters to their full uppercase, with the Greek iota subscript, Turkic and
Lithuanian rules of the current locale.

```foundation
fn Utf8Strup(value String) String
```

### `Utf8Validate`

g_utf8_validate on a whole string.

```foundation
fn Utf8Validate(value String) bool
```

### `Utf8ValidateBytes`

g_utf8_validate over the bytes in [from, to): complete sequences only, no NUL.

```foundation
fn Utf8ValidateBytes(data bytes.Bytes, from u64, to u64) bool
```

### `Utf8ValidateRange`

g_utf8_validate_len over a byte range: complete sequences only, no NUL.

```foundation
fn Utf8ValidateRange(value String, from u64, to u64) bool
```

### `UuidStringIsValid`

g_uuid_string_is_valid: the 36-character form, such as f81d4fae-7dec-11d0-a765-00a0c91e6bf6.

```foundation
fn UuidStringIsValid(value String) bool
```

### `UuidStringRandom`

g_uuid_string_random: a version 4 UUID from the system random source.

```foundation
fn UuidStringRandom() String
```

### `Warning`

g_warning in a caller's log domain.

```foundation
fn Warning(domain String, message String) void
```

### `XdgSystemConfigDirs`

g_get_system_config_dirs: XDG_CONFIG_DIRS split at colons, else /etc/xdg.

```foundation
fn XdgSystemConfigDirs() collections.Vec<String>
```

### `XdgSystemDataDirs`

g_get_system_data_dirs: XDG_DATA_DIRS split at colons, else /usr/local/share/:/usr/share/.

```foundation
fn XdgSystemDataDirs() collections.Vec<String>
```

### `XdgUserCacheDir`

g_get_user_cache_dir: XDG_CACHE_HOME when set and non-empty, else $HOME/.cache.

```foundation
fn XdgUserCacheDir() String
```

### `XdgUserConfigDir`

g_get_user_config_dir: XDG_CONFIG_HOME when set and non-empty, else $HOME/.config.

```foundation
fn XdgUserConfigDir() String
```

### `XdgUserDataDir`

g_get_user_data_dir: XDG_DATA_HOME when set and non-empty, else $HOME/.local/share.

```foundation
fn XdgUserDataDir() String
```

### `XdgUserRuntimeDir`

g_get_user_runtime_dir: XDG_RUNTIME_DIR when set and non-empty, else the user cache directory.

```foundation
fn XdgUserRuntimeDir() String
```

### `XdgUserStateDir`

g_get_user_state_dir: XDG_STATE_HOME when set and non-empty, else $HOME/.local/state.

```foundation
fn XdgUserStateDir() String
```
