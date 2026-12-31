---
title: sinty.textrecognition
description: Public Foundation API of sinty.textrecognition, generated from the .fn sources.
sidebar:
  order: 56
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/textrecognition).

## Types

### `Config`

Chooses and sets up the text recognition engine.

```foundation
struct Config
```

#### Fields

##### `Engine`

Which engine to use: auto, tesseract, command or none.

```foundation
Engine String
```

##### `Tesseract`

The Tesseract program, by name or absolute path.

```foundation
Tesseract String
```

##### `DataDir`

Where Tesseract finds its language data; empty for its own default.

```foundation
DataDir String
```

##### `Command`

A command line that prints Tesseract TSV for %f in languages %l.

```foundation
Command String
```

##### `LanguagesCommand`

A command line that lists the languages, one per line.

```foundation
LanguagesCommand String
```

##### `InstallHint`

What to tell people when no engine is installed.

```foundation
InstallHint String
```

#### Methods

##### `Clone`

Copies every setting into an independent configuration.

```foundation
fn Clone(self) Config
```

##### `CreateEngine`

Returns the configured engine: none for "none" or a "command" engine
without a command; "auto" prefers an installed command over
Tesseract.

```foundation
fn CreateEngine(self) Option<Engine>
```

##### `Merge`

Takes the settings of one configuration file over the current ones;
a missing or unreadable file changes nothing.

```foundation
fn Merge(&self, path String) void
```

### `DetectedData`

A piece of data found in recognized text, with the words it spans.

```foundation
struct DetectedData
```

Implements: `col.Cloner<DetectedData>`.

#### Fields

##### `Kind`

What kind of data it is.

```foundation
Kind DataKind
```

##### `Text`

The data as written.

```foundation
Text String
```

##### `Uri`

The address that opens it; empty for dates.

```foundation
Uri String
```

##### `FirstWord`

Index of the first word it spans.

```foundation
FirstWord i32
```

##### `LastWord`

Index of the last word it spans.

```foundation
LastWord i32
```

##### `When`

For dates, the moment in Unix seconds.

```foundation
When i64
```

##### `Timed`

For dates, whether a time of day was written.

```foundation
Timed bool
```

#### Methods

##### `Clone`

Returns a copy.

```foundation
fn Clone(self) DetectedData
```

##### `Is`

Reports whether the data is of kind.

```foundation
fn Is(self, kind DataKind) bool
```

### `Engine`

A text recognition engine. Running it from a lowered background task
runs the engine at background priority too, since the child process
inherits the scheduling of the thread that starts it.

```foundation
struct Engine
```

#### Fields

##### `Kind`

Which program the engine runs.

```foundation
Kind EngineKind
```

##### `Program`

The Tesseract program, by name or absolute path.

```foundation
Program String
```

##### `DataDir`

Where Tesseract finds its language data; empty for its default.

```foundation
DataDir String
```

##### `CommandLine`

The command line of a command engine.

```foundation
CommandLine String
```

##### `LanguagesCommand`

The command line that lists the languages of a command engine.

```foundation
LanguagesCommand String
```

#### Methods

##### `Available`

Reports whether the engine's program is installed.

```foundation
fn Available(self) bool
```

##### `Clone`

Copies the engine into an independent value.

```foundation
fn Clone(self) Engine
```

##### `ListLanguages`

Lists the languages the engine can recognize.

```foundation
fn ListLanguages(self) Result<texts.List, RecognitionError>
```

##### `Name`

Names the engine for people.

```foundation
fn Name(self) String
```

##### `RecognizeTsv`

Recognizes the image at imagePath and returns Tesseract TSV.

```foundation
fn RecognizeTsv(self, imagePath String, languages texts.List) Result<String, RecognitionError>
```

### `LivePlace`

Tells where the image sits in the view, or false when it is not shown.

```foundation
struct LivePlace
```

#### Fields

##### `X`

```foundation
X f64
```

##### `Y`

```foundation
Y f64
```

##### `Scale`

```foundation
Scale f64
```

### `LiveTextBar`

Holds the Live Text button and the bar shown under an image while Live
Text is on: what is happening, a search field, Copy All and the first
pieces of data found.

The app runs the recognition and reports it with ShowBusy, ShowResult,
ShowUnavailable and ShowFailed.

```foundation
struct LiveTextBar
```

#### Fields

##### `Toggle`

The button that turns Live Text on and off.

```foundation
Toggle sit.ToggleButton
```

##### `Root`

The bar to place under the image.

```foundation
Root sit.Box
```

#### Methods

##### `Active`

Tells whether Live Text is on.

```foundation
fn Active(self) bool
```

##### `Copy`

Refers to the same button and bar from another handler.

```foundation
fn Copy(self) LiveTextBar
```

##### `OnToggled`

Calls a handler whenever Live Text is turned on or off.

```foundation
fn OnToggled(self, $handler fn(bool) void) void
```

##### `SetActive`

Turns Live Text on or off.

```foundation
fn SetActive(self, active bool) void
```

##### `ShowBusy`

Says that text is being recognized.

```foundation
fn ShowBusy(self) void
```

##### `ShowEmpty`

Says that there is no text.

```foundation
fn ShowEmpty(self) void
```

##### `ShowFailed`

Says that recognition failed and why.

```foundation
fn ShowFailed(self, problem String) void
```

##### `ShowResult`

Shows what the view found: the word count, the actions and the
first pieces of data.

```foundation
fn ShowResult(self, shown LiveTextView) void
```

##### `ShowUnavailable`

Says that no recognition engine is installed, and how to get one.

```foundation
fn ShowUnavailable(self, hint String) void
```

### `LiveTextSession`

Holds a live text view with its button and bar, and recognizes the text of
the shown image in the background while Live Text is on.

```foundation
struct LiveTextSession
```

#### Fields

##### `View`

The view to lay over the image.

```foundation
View sit.CustomWidget
```

##### `Bar`

The button and the bar.

```foundation
Bar LiveTextBar
```

#### Methods

##### `Active`

Tells whether Live Text is on.

```foundation
fn Active(self) bool
```

##### `OnCopied`

Calls a handler with the text whenever text is copied.

```foundation
fn OnCopied(self, $handler fn(String) void) void
```

##### `SetActive`

Turns Live Text on or off.

```foundation
fn SetActive(self, active bool) void
```

##### `SetGeometry`

Says where the image sits in the view.

```foundation
fn SetGeometry(self, x f64, y f64, scale f64) void
```

##### `SetTexture`

Changes the image, or takes it away.

```foundation
fn SetTexture(self, texture Option<sit.Texture>) void
```

### `LiveTextView`

Shows recognized text over an image, so people can select it, copy it
and open the links, addresses, numbers and dates found in it.

Put the widget over the image, give it the recognized text and, when
the image is not shown centred and fitted, where the image sits.

```foundation
struct LiveTextView
```

#### Fields

##### `Widget`

The widget to put over the image.

```foundation
Widget sit.CustomWidget
```

##### `Recognized`

The recognized text shown, if any.

```foundation
Recognized Option<RecognizedText>
```

##### `Detected`

The data found in the text that can be opened.

```foundation
Detected col.Vec<DetectedData>
```

#### Methods

##### `ClearSelection`

Clears the selection.

```foundation
fn ClearSelection(self) void
```

##### `CopyAll`

Copies all the recognized text.

```foundation
fn CopyAll(self) void
```

##### `CopySelection`

Copies the selected words; returns whether there were any.

```foundation
fn CopySelection(self) bool
```

##### `FitGeometry`

Goes back to an image centred and fitted in the widget.

```foundation
fn FitGeometry(self) void
```

##### `HasSelection`

Tells whether some words are selected.

```foundation
fn HasSelection(self) bool
```

##### `OnCopied`

Calls a handler with the text whenever text is copied.

```foundation
fn OnCopied(self, $handler fn(String) void) void
```

##### `OnSelectionChanged`

Calls a handler whenever the selection changes.

```foundation
fn OnSelectionChanged(self, $handler fn() void) void
```

##### `Search`

Highlights the words matching a query, selects the first match and
returns how many matched.

```foundation
fn Search(self, query String) i32
```

##### `SelectAll`

Selects every word.

```foundation
fn SelectAll(self) void
```

##### `SelectRange`

Selects words from first to last.

```foundation
fn SelectRange(self, first i32, last i32) void
```

##### `SelectedText`

Returns the selected words, or an empty text.

```foundation
fn SelectedText(self) String
```

##### `SetGeometry`

Says where the image sits in the widget: its top left corner and the
scale from image pixels to widget pixels.

```foundation
fn SetGeometry(self, x f64, y f64, scale f64) void
```

##### `SetResult`

Shows recognized text, or nothing; the selection is cleared.

```foundation
fn SetResult(&self, $result Option<RecognizedText>) void
```

### `RecognitionError`

A text recognition failure, with a message for people.

```foundation
struct RecognitionError
```

#### Fields

##### `Kind`

Why it failed.

```foundation
Kind RecognitionErrorKind
```

##### `Message`

What to tell people.

```foundation
Message String
```

### `RecognizedText`

The text recognized on an image: its lines and words with their
positions in image pixels.

```foundation
struct RecognizedText
```

#### Fields

##### `Lines`

The recognized lines, top to bottom.

```foundation
Lines col.Vec<TextLine>
```

##### `Words`

Every recognized word, in reading order.

```foundation
Words col.Vec<TextWord>
```

##### `ImageWidth`

Width of the recognized image, in pixels.

```foundation
ImageWidth i32
```

##### `ImageHeight`

Height of the recognized image, in pixels.

```foundation
ImageHeight i32
```

##### `Languages`

The languages used, joined with +.

```foundation
Languages String
```

#### Methods

##### `Clone`

Returns a copy.

```foundation
fn Clone(self) RecognizedText
```

##### `DetectData`

Finds links, email addresses, dates and phone numbers, ordered by
the word they start on.

```foundation
fn DetectData(self) col.Vec<DetectedData>
```

##### `Find`

Finds a phrase in every line, ignoring case.

```foundation
fn Find(self, query String) col.Vec<TextRange>
```

##### `IsEmpty`

Reports whether no word was recognized.

```foundation
fn IsEmpty(self) bool
```

##### `LineWord`

Returns word number index of line.

```foundation
fn LineWord(self, line i32, index i32) TextWord
```

##### `NearestWord`

Returns the index of the word closest to a point, preferring the
lines at its height, or -1 when there are no words.

```foundation
fn NearestWord(self, x f64, y f64) i32
```

##### `Text`

Returns all the text, lines separated by line feeds.

```foundation
fn Text(self) String
```

##### `TextBetween`

Returns the words from first to last, in either order, joined with
spaces inside a line and line feeds between lines.

```foundation
fn TextBetween(self, first i32, last i32) String
```

##### `WordAt`

Returns the index of the word under a point, or -1.

```foundation
fn WordAt(self, x f64, y f64, slack f64) i32
```

### `Recognizer`

Recognizes text in images with the configured engine.

```foundation
struct Recognizer
```

#### Fields

##### `Config`

The configuration the engine came from.

```foundation
Config Config
```

##### `Engine`

The engine, or nothing when recognition is turned off.

```foundation
Engine Option<Engine>
```

##### `Settings`

The desktop settings holding the chosen languages, when installed.

```foundation
Settings Option<gio.Settings>
```

##### `Installed`

The installed languages, once they have been asked for.

```foundation
Installed Option<texts.List>
```

#### Methods

##### `ActiveLanguages`

The languages to recognize: the chosen ones that are installed, or
the ones that fit the user's locale.

```foundation
fn ActiveLanguages(&self) texts.List
```

##### `Available`

Tells whether an engine is configured and installed.

```foundation
fn Available(self) bool
```

##### `CanChooseLanguages`

Tells whether the chosen languages can be changed.

```foundation
fn CanChooseLanguages(self) bool
```

##### `ChosenLanguages`

The languages chosen in the desktop settings.

```foundation
fn ChosenLanguages(self) texts.List
```

##### `Clone`

Copies the recognizer into an independent value.

```foundation
fn Clone(self) Recognizer
```

##### `EngineName`

Names the configured engine, or the empty text when recognition is off.

```foundation
fn EngineName(self) String
```

##### `InstallHint`

What to tell people when no engine is installed.

```foundation
fn InstallHint(self) String
```

##### `InstalledLanguages`

The languages the engine knows, asked once and then remembered.

```foundation
fn InstalledLanguages(&self) texts.List
```

##### `RecognizeFile`

Recognizes the text of an image file.

```foundation
fn RecognizeFile(&self, path String) Result<RecognizedText, RecognitionError>
```

##### `RecognizeFileAsync`

Recognizes the text of an image file on a worker thread, at idle priority for work nobody waits for, and hands the result to the UI loop. Returns false when no worker could start.

```foundation
fn RecognizeFileAsync(self, path String, background bool, $done fn(Result<RecognizedText, RecognitionError>) void) bool
```

##### `RecognizeTexture`

Recognizes the text of a texture.

```foundation
fn RecognizeTexture(&self, texture sit.Texture) Result<RecognizedText, RecognitionError>
```

##### `RecognizeTextureAsync`

Recognizes the text of a texture on a worker thread and hands the
result to the UI loop. Returns false when no worker could start.

```foundation
fn RecognizeTextureAsync(self, texture sit.Texture, $done fn(Result<RecognizedText, RecognitionError>) void) bool
```

##### `SetChosenLanguages`

Stores the chosen languages in the desktop settings.

```foundation
fn SetChosenLanguages(self, languages texts.List) void
```

##### `WatchLanguages`

Calls a handler whenever the chosen languages change.

```foundation
fn WatchLanguages(self, $changed fn() void) u64
```

### `SharedLiveText`

A live text session for several owners.

```foundation
struct SharedLiveText
```

Implements: `cells.Handle<SharedLiveText>`.

#### Methods

##### `Active`

Tells whether Live Text is on.

```foundation
fn Active(self) bool
```

##### `Bar`

Returns the bar to place under the image.

```foundation
fn Bar(self) sit.Box
```

##### `Clone`

```foundation
fn Clone(self) SharedLiveText
```

##### `CopySelection`

Copies the selected words; returns whether there were any.

```foundation
fn CopySelection(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Same`

```foundation
fn Same(self, other SharedLiveText) bool
```

##### `SetActive`

Turns Live Text on or off.

```foundation
fn SetActive(self, active bool) void
```

##### `SetPlace`

Asks a function where the image sits every time the view needs it.

```foundation
fn SetPlace(self, $find fn() Option<LivePlace>) void
```

##### `SetTexture`

Changes the image, or takes it away.

```foundation
fn SetTexture(self, texture Option<sit.Texture>) void
```

##### `Shown`

Returns the view to lay over the image.

```foundation
fn Shown(self) sit.CustomWidget
```

##### `Toggle`

Returns the button that turns Live Text on and off.

```foundation
fn Toggle(self) sit.ToggleButton
```

### `TextLine`

One recognized line: its words are the WordCount words of the text
starting at FirstWord.

```foundation
struct TextLine
```

Implements: `col.Cloner<TextLine>`.

#### Fields

##### `FirstWord`

Index of the first word of the line.

```foundation
FirstWord i32
```

##### `WordCount`

How many words the line has.

```foundation
WordCount i32
```

##### `Text`

The words of the line joined with spaces.

```foundation
Text String
```

##### `Block`

The block the line belongs to.

```foundation
Block i32
```

##### `Paragraph`

The paragraph the line belongs to, within its block.

```foundation
Paragraph i32
```

##### `X`

Left edge of the line, in image pixels.

```foundation
X f64
```

##### `Y`

Top edge of the line, in image pixels.

```foundation
Y f64
```

##### `Width`

Width of the line, in image pixels.

```foundation
Width f64
```

##### `Height`

Height of the line, in image pixels.

```foundation
Height f64
```

#### Methods

##### `Clone`

Returns a copy.

```foundation
fn Clone(self) TextLine
```

### `TextRange`

A run of words, from First to Last.

```foundation
struct TextRange
```

Implements: `col.Cloner<TextRange>`.

#### Fields

##### `First`

Index of the first word.

```foundation
First i32
```

##### `Last`

Index of the last word.

```foundation
Last i32
```

#### Methods

##### `Clone`

Returns a copy.

```foundation
fn Clone(self) TextRange
```

### `TextWord`

One recognized word and where it sits on the image.

```foundation
struct TextWord
```

Implements: `col.Cloner<TextWord>`.

#### Fields

##### `Text`

The word as recognized.

```foundation
Text String
```

##### `X`

Left edge, in image pixels.

```foundation
X f64
```

##### `Y`

Top edge, in image pixels.

```foundation
Y f64
```

##### `Width`

Width, in image pixels.

```foundation
Width f64
```

##### `Height`

Height, in image pixels.

```foundation
Height f64
```

##### `Confidence`

How sure the engine is, from 0 to 100.

```foundation
Confidence f64
```

##### `Index`

Position among all the words of the text.

```foundation
Index i32
```

##### `Line`

Index of the line the word is on.

```foundation
Line i32
```

##### `Offset`

Byte offset of the word in the text of its line.

```foundation
Offset i32
```

#### Methods

##### `Clone`

Returns a copy.

```foundation
fn Clone(self) TextWord
```

##### `Contains`

Reports whether a point falls on the word, within slack pixels.

```foundation
fn Contains(self, px f64, py f64, slack f64) bool
```

##### `DistanceTo`

Returns how far a point is from the word, 0 on it.

```foundation
fn DistanceTo(self, px f64, py f64) f64
```

## Enums

### `DataKind`

What kind of data was found in recognized text.

```foundation
enum DataKind
```

#### Variants

##### `Link`

A web address.

```foundation
Link
```

##### `Email`

An email address.

```foundation
Email
```

##### `Phone`

A phone number.

```foundation
Phone
```

##### `Date`

A date, with or without a time.

```foundation
Date
```

### `EngineKind`

Which program an engine runs.

```foundation
enum EngineKind
```

#### Variants

##### `Tesseract`

Tesseract, run directly.

```foundation
Tesseract
```

##### `Command`

A configured command line that prints Tesseract TSV.

```foundation
Command
```

### `RecognitionErrorKind`

Why text recognition did not run.

```foundation
enum RecognitionErrorKind
```

#### Variants

##### `Unavailable`

No engine is installed.

```foundation
Unavailable
```

##### `Failed`

The engine ran and failed.

```foundation
Failed
```

## Functions

### `AutomaticLanguages`

Chooses the languages to recognize from the languages the person reads,
among the installed ones when any are known, with English added.

```foundation
fn AutomaticLanguages(installed texts.List) texts.List
```

### `ConfigFileName`

Returns the name of the text recognition configuration file.

```foundation
fn ConfigFileName() String
```

### `ConfigGroup`

Returns the key file group of the text recognition configuration.

```foundation
fn ConfigGroup() String
```

### `CopyAllLiveText`

Copies all the text a live text view shows.

```foundation
fn CopyAllLiveText(shown sit.Widget) void
```

### `CopyLiveSelection`

Copies the selected words of a live text view; returns whether there were any.

```foundation
fn CopyLiveSelection(shown sit.Widget) bool
```

### `DataKindIconName`

Returns the icon of a kind of data.

```foundation
fn DataKindIconName(kind DataKind) String
```

### `DataKindLabel`

Names a kind of data for people.

```foundation
fn DataKindLabel(kind DataKind) String
```

### `DefaultRecognizer`

Makes a recognizer from the system and user configuration files.

```foundation
fn DefaultRecognizer() Recognizer
```

### `LanguageCodeForLocale`

Returns the Tesseract language of a locale such as it_IT.UTF-8, or
nothing when there is none.

```foundation
fn LanguageCodeForLocale(locale String) Option<String>
```

### `LanguageDisplayName`

Names a Tesseract language code for people, or returns the code when
it is not known.

```foundation
fn LanguageDisplayName(code String) String
```

### `LanguagesKey`

The desktop settings key that holds the chosen recognition languages.

```foundation
fn LanguagesKey() String
```

### `LiveTextWords`

Returns how many words a live text view shows.

```foundation
fn LiveTextWords(shown sit.Widget) i32
```

### `LoadConfig`

Loads singularity/text-recognition.conf from the system configuration
directories, the least important first, then from the user's.

```foundation
fn LoadConfig() Config
```

### `NewCommandEngine`

Returns an engine that runs a command line printing Tesseract TSV, with
%f standing for the image and %l for the languages joined with +.

```foundation
fn NewCommandEngine(command String, languagesCommand String) Engine
```

### `NewConfig`

Returns the configuration with every default.

```foundation
fn NewConfig() Config
```

### `NewLiveTextBar`

Makes the Live Text button and bar for a view.

```foundation
fn NewLiveTextBar(shown LiveTextView) LiveTextBar
```

### `NewLiveTextSession`

Makes a session with no image.

```foundation
fn NewLiveTextSession() LiveTextSession
```

### `NewLiveTextView`

Makes an empty live text view.

```foundation
fn NewLiveTextView() LiveTextView
```

### `NewRecognizedText`

Returns empty recognized text.

```foundation
fn NewRecognizedText() RecognizedText
```

### `NewRecognizer`

Makes a recognizer for a configuration, with the desktop settings when
their schema has the languages key.

```foundation
fn NewRecognizer($config Config) Recognizer
```

### `NewRecognizerWithEngine`

Makes a recognizer that always uses one engine.

```foundation
fn NewRecognizerWithEngine($engine Option<Engine>) Recognizer
```

### `NewSharedLiveText`

Makes a session with no image.

```foundation
fn NewSharedLiveText() SharedLiveText
```

### `NewTesseractEngine`

Returns a Tesseract engine for program, a name or an absolute path,
with language data in dataDir or, when empty, Tesseract's own.

```foundation
fn NewTesseractEngine(program String, dataDir String) Engine
```

### `NoSharedLiveText`

Returns a missing session.

```foundation
fn NoSharedLiveText() SharedLiveText
```

### `RecognizedTextFromTsv`

Reads the TSV output of Tesseract for an image scaled by scale,
skipping words below minConfidence.

```foundation
fn RecognizedTextFromTsv(tsv String, scale f64, minConfidence f64) RecognizedText
```

### `SearchLiveText`

Highlights the words matching a query in the text a live text view
shows, selects the first match and returns how many matched.

```foundation
fn SearchLiveText(shown sit.Widget, query String) i32
```

### `SetLivePlace`

Asks the app where the image sits every time the view needs it.

```foundation
fn SetLivePlace(shown sit.Widget, $find fn() Option<LivePlace>) void
```

### `TesseractLanguages`

Reads the output of tesseract --list-langs, leaving out the header and
the orientation and equation models.

```foundation
fn TesseractLanguages(output String) texts.List
```

### `UriFor`

Returns the address that opens a piece of data: a mailto:, tel: or web
link.

```foundation
fn UriFor(kind DataKind, value String) String
```
