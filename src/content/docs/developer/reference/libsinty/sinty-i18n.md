---
title: sinty.i18n
description: Public Foundation API of sinty.i18n, generated from the .fn sources.
sidebar:
  order: 16
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

In these comments, Vala and libsingularity refer to the previous stack. The .plugin metadata format and libpeas-2 through sit.peas are current; new apps use Foundation, SIT and libsinty.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/i18n).

## Enums

### `LocaleCategory`

A part of the locale that can be set on its own.

```foundation
enum LocaleCategory
```

#### Variants

##### `All`

Every category at once.

```foundation
All
```

##### `Characters`

Character classes and case.

```foundation
Characters
```

##### `Numeric`

Number formatting.

```foundation
Numeric
```

##### `Time`

Dates and times.

```foundation
Time
```

##### `Collation`

Sorting of texts.

```foundation
Collation
```

##### `Monetary`

Money amounts.

```foundation
Monetary
```

##### `Messages`

Translated messages.

```foundation
Messages
```

## Functions

### `BindDomain`

Reads the catalogues of a domain from a directory, in UTF-8, for TrIn,
leaving the default domain of the program as it is; for code loaded
into another program, such as a plugin.

```foundation
fn BindDomain(domain String, localeDirectory String) void
```

### `CurrentLocale`

Returns the locale in force for one category, as setlocale reports it
when asked without a name, or nothing when it cannot tell.

```foundation
fn CurrentLocale(category LocaleCategory) Option<String>
```

### `Fill`

Puts values in place of the printf conversions of a template, such as
%s, %d, %04x, %'d or %.1f, in order or by position as in %2$s, and
turns %% into %. The values are already formatted; conversions without
a value stay as written.

```foundation
fn Fill(template String, values texts.List) String
```

### `Fill1`

Fills a template with one value.

```foundation
fn Fill1(template String, a String) String
```

### `Fill2`

Fills a template with two values.

```foundation
fn Fill2(template String, a String, b String) String
```

### `Fill3`

Fills a template with three values.

```foundation
fn Fill3(template String, a String, b String, c String) String
```

### `FormatExponent`

Writes a number like the %.*e format of C, with the decimal mark of the current numeric locale.

```foundation
fn FormatExponent(value f64, decimals u32) String
```

### `FormatFixed`

Writes a number with a fixed count of decimals and the decimal mark of the current numeric locale.

```foundation
fn FormatFixed(value f64, decimals u32) String
```

### `FormatGeneral`

Writes a number like the %.*g format of C, with the decimal separator
of the current numeric locale.

```foundation
fn FormatGeneral(value f64, digits u32) String
```

### `FormatHex`

Writes a number in lowercase hexadecimal, padded with zeros to width
digits, like the %0*x format of C.

```foundation
fn FormatHex(value u64, width u32) String
```

### `ProgramLocaleDirectory`

Returns the locale folder installed with the running program, the
share/locale folder beside the bin folder that holds it.

```foundation
fn ProgramLocaleDirectory() String
```

### `SetLocale`

Takes the locale from the environment and makes a domain, read from a
directory of compiled catalogues, the one Tr-style calls of the program
default to, in UTF-8.

```foundation
fn SetLocale(domain String, localeDirectory String) void
```

### `SetLocaleCategory`

Sets one category of the locale, an empty name taking it from the
environment, and returns the locale now in force, or nothing when the
name is refused.

```foundation
fn SetLocaleCategory(category LocaleCategory, name String) Option<String>
```

### `Tr`

Translates a message in the libsingularity domain.

```foundation
fn Tr(message String) String
```

### `TrIn`

Translates a message in a translation domain.

```foundation
fn TrIn(domain String, message String) String
```

### `TrN`

Translates a message whose form depends on a count.

```foundation
fn TrN(singular String, plural String, count i32) String
```

### `TrNIn`

Translates a message whose form depends on a count, in a translation
domain.

```foundation
fn TrNIn(domain String, singular String, plural String, count i32) String
```
