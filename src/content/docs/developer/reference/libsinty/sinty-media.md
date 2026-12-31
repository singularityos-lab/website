---
title: sinty.media
description: Public Foundation API of sinty.media, generated from the .fn sources.
sidebar:
  order: 27
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/media).

## Types

### `AudioGate`

Sits on the input of an element, drops what arrives while it is paused and closes the gaps left in the timestamps.

```foundation
struct AudioGate
```

#### Methods

##### `Close`

Moves all later buffers earlier by a gap in nanoseconds.

```foundation
fn Close(self, gap i64) void
```

##### `SendEnd`

Ends the stream at the input, so what follows can finish its file.

```foundation
fn SendEnd(self) bool
```

##### `SetPaused`

```foundation
fn SetPaused(self, paused bool) void
```

### `AudioLevel`

The loudness a level element measured.

```foundation
struct AudioLevel
```

#### Fields

##### `End`

The running time in nanoseconds the measure ends at.

```foundation
End i64
```

##### `PeakDb`

The loudest channel in decibels.

```foundation
PeakDb f64
```

##### `RmsDb`

The average level of the loudest channel in decibels.

```foundation
RmsDb f64
```

### `AudioStreamInfo`

One audio stream of a file.

```foundation
struct AudioStreamInfo
```

#### Fields

##### `Channels`

```foundation
Channels i32
```

##### `Rate`

```foundation
Rate i32
```

##### `Bitrate`

```foundation
Bitrate i64
```

##### `Depth`

```foundation
Depth i32
```

##### `Language`

```foundation
Language String
```

##### `Caps`

```foundation
Caps String
```

##### `Codec`

```foundation
Codec String
```

### `Bus`

The queue a pipeline posts its messages to.

```foundation
struct Bus
```

#### Methods

##### `Pop`

The next message, waiting up to wait nanoseconds.

```foundation
fn Pop(self, wait i64) Option<Message>
```

##### `PopEnd`

The end of the stream or an error within wait nanoseconds; other messages are let go.

```foundation
fn PopEnd(self, wait i64) Option<Message>
```

##### `PopError`

The first error waiting on the bus; other messages are let go.

```foundation
fn PopError(self) Option<Message>
```

##### `PopOutcome`

The first error, end or async-done message within wait nanoseconds; the others are let go.

```foundation
fn PopOutcome(self, wait i64) Option<Message>
```

### `BusWatch`

Runs a handler on the UI loop for every message of a bus, until it is dropped or stopped.

```foundation
struct BusWatch
```

#### Methods

##### `Stop`

```foundation
fn Stop(&self) void
```

### `ByteMeter`

Counts the bytes that pass an identity element.

```foundation
struct ByteMeter
```

#### Methods

##### `Bytes`

```foundation
fn Bytes(self) u64
```

### `DeviceMonitor`

Lists the capture devices and tells when they come and go.

```foundation
struct DeviceMonitor
```

#### Methods

##### `AddFilter`

Lists devices of classes, such as "Video/Source", whose formats fit caps; empty caps take all.

```foundation
fn AddFilter(self, classes String, caps String) void
```

##### `Bus`

```foundation
fn Bus(self) Option<Bus>
```

##### `Devices`

```foundation
fn Devices(self) col.Vec<MediaDevice>
```

##### `Start`

Begins posting device-added and device-removed messages to the bus.

```foundation
fn Start(&self) bool
```

##### `Stop`

```foundation
fn Stop(&self) void
```

### `Element`

One element, bin or pipeline. Copies made with Share refer to the same element.

Elements are safe to use from any thread, so decoding and encoding can run in a worker.

```foundation
struct Element
```

#### Methods

##### `Add`

Puts element into this bin.

```foundation
fn Add(self, element Element) bool
```

##### `AddTag`

Adds a tag to a muxer or tagger that takes tags; false when it does not, or value does not fit the tag.

```foundation
fn AddTag(self, tag String, value String, append bool) bool
```

##### `Buffered`

The part of the stream buffered from the start, 0 to 1, or -1 when it is not reported.

```foundation
fn Buffered(self) f64
```

##### `Bus`

The message bus of a pipeline.

```foundation
fn Bus(self) Option<Bus>
```

##### `Children`

The elements directly inside this bin, at most 32; none for an element that is no bin.

```foundation
fn Children(self) col.Vec<Element>
```

##### `Duration`

The duration in nanoseconds, when known.

```foundation
fn Duration(self) Option<i64>
```

##### `ElementOf`

A property that holds an element.

```foundation
fn ElementOf(self, name String) Option<Element>
```

##### `Emit`

Emits an action signal without arguments.

```foundation
fn Emit(self, signal String) void
```

##### `Ended`

Whether an appsink reached the end or stopped.

```foundation
fn Ended(self) bool
```

##### `FactoryName`

The name of the factory the element came from, such as x264enc.

```foundation
fn FactoryName(self) String
```

##### `Find`

The element called name anywhere inside this bin.

```foundation
fn Find(self, name String) Option<Element>
```

##### `Flag`

```foundation
fn Flag(self, name String) bool
```

##### `HasProperty`

```foundation
fn HasProperty(self, name String) bool
```

##### `IsBin`

Tells whether other elements can sit inside this one.

```foundation
fn IsBin(self) bool
```

##### `IsWhole`

Tells whether a property holds a whole number of 32 bits, with or without sign.

```foundation
fn IsWhole(self, property String) bool
```

##### `Latency`

The least latency of the pipeline in nanoseconds, or -1.

```foundation
fn Latency(self) i64
```

##### `Link`

Links this element's output to target's input.

```foundation
fn Link(self, target Element) bool
```

##### `LinkPads`

Links the named pads; an empty name picks any compatible pad.

```foundation
fn LinkPads(self, pad String, target Element, targetPad String) bool
```

##### `Metadata`

The factory metadata named key, such as "long-name" or "klass".

```foundation
fn Metadata(self, key String) String
```

##### `Name`

The element's name inside its bin.

```foundation
fn Name(self) String
```

##### `PadLinked`

Tells whether the pad this element always has under that name is linked.

```foundation
fn PadLinked(self, pad String) bool
```

##### `Position`

The position in nanoseconds, when known.

```foundation
fn Position(self) Option<i64>
```

##### `Pull`

The next sample of an appsink, waiting up to wait nanoseconds.

```foundation
fn Pull(self, wait i64) Option<Sample>
```

##### `PullPreroll`

The sample an appsink prerolled with, waiting up to wait nanoseconds.

```foundation
fn PullPreroll(self, wait i64) Option<Sample>
```

##### `Push`

Queues data in an appsrc; false once the pipeline takes no more.

```foundation
fn Push(self, data bytes.Bytes, pts u64, duration u64) bool
```

##### `PushEnd`

Tells an appsrc that no more data comes.

```foundation
fn PushEnd(self) bool
```

##### `PushMemory`

Queues size bytes at address in an appsrc. The memory is copied before the call returns.

```foundation
fn PushMemory(self, address u64, size u64, pts u64, duration u64) bool
```

##### `PushSample`

Queues the data of sample in an appsrc under new times, without copying it.

```foundation
fn PushSample(self, sample Sample, pts u64, duration u64) bool
```

##### `PushSamplePart`

The same for size bytes of the sample from offset on.

```foundation
fn PushSamplePart(self, sample Sample, offset u64, size u64, pts u64, duration u64) bool
```

##### `PushSilence`

Queues size zero bytes in an appsrc.

```foundation
fn PushSilence(self, size u64, pts u64, duration u64) bool
```

##### `Real`

```foundation
fn Real(self, name String, fallback f64) f64
```

##### `Remove`

Takes element out of this bin.

```foundation
fn Remove(self, element Element) bool
```

##### `Rename`

Renames the element; false once it sits in a bin.

```foundation
fn Rename(self, name String) bool
```

##### `RoutePads`

Sends the first video and the first audio pad decoder opens to the given branches, and drops the others.
This element is the pipeline that holds them all.

```foundation
fn RoutePads(self, decoder Element, video Option<Element>, audio Option<Element>) bool
```

##### `SampleOf`

A property that holds a sample, such as playbin's current frame in "sample".

```foundation
fn SampleOf(self, name String) Option<Sample>
```

##### `Seek`

Seeks to start, playing at rate until stop, or to the end when stop is negative.

```foundation
fn Seek(self, rate f64, flags i32, start i64, stop i64) bool
```

##### `SeekPad`

Seeks like Seek, from one pad of the element towards the source, so the elements after it need not take seeks.

```foundation
fn SeekPad(self, pad String, rate f64, flags i32, start i64, stop i64) bool
```

##### `SendEnd`

Ends the stream the way a source running dry does.

```foundation
fn SendEnd(self) bool
```

##### `Set`

Sets a property of any type from its text: numbers, booleans, enum nicks, flags and caps.

```foundation
fn Set(self, name String, value String) bool
```

##### `SetChapters`

Writes the chapters of a recording into a muxer; false when it takes none.

```foundation
fn SetChapters(self, chapters col.Vec<MediaChapter>) bool
```

##### `SetElement`

Sets a property that holds an element, such as playbin's video-sink.

```foundation
fn SetElement(self, name String, value Element) bool
```

##### `SetFlag`

```foundation
fn SetFlag(self, name String, value bool) bool
```

##### `SetInner`

Sets a property on every element of one factory this bin adds at any depth from now on.

```foundation
fn SetInner(self, factory String, property String, value String) bool
```

##### `SetReal`

```foundation
fn SetReal(self, name String, value f64) bool
```

##### `SetState`

Asks for a state; false when the change failed at once.

```foundation
fn SetState(self, state ElementState) bool
```

##### `SetText`

Sets a text property as it is, without reading escapes.

```foundation
fn SetText(self, name String, value String) bool
```

##### `SetWhole`

```foundation
fn SetWhole(self, name String, value i64) bool
```

##### `Share`

Another handle on the same element.

```foundation
fn Share(self) Element
```

##### `State`

The state the element is in now.

```foundation
fn State(self) ElementState
```

##### `SyncState`

Brings an element added to a running bin to the state of the bin.

```foundation
fn SyncState(self) bool
```

##### `TakesTags`

Tells whether AddTag can work on this element.

```foundation
fn TakesTags(self) bool
```

##### `Text`

```foundation
fn Text(self, name String) Option<String>
```

##### `TrackTags`

The tags playbin gives for a track through "get-audio-tags", "get-video-tags" or "get-text-tags".

```foundation
fn TrackTags(self, signal String, index i32) Option<TagList>
```

##### `WaitState`

Waits up to wait nanoseconds for the last change; false when it failed. A change still under way
when the time is over counts as good, as gst_element_get_state reports it.

```foundation
fn WaitState(self, wait i64) bool
```

##### `WatchPads`

Watches the pads this element opens while it runs.

```foundation
fn WatchPads(self) PadsWatch
```

##### `Whole`

A whole number, boolean, enum or flags property.

```foundation
fn Whole(self, name String, fallback i64) i64
```

### `ElementFactory`

An element GStreamer can make, with its readable title and its class.

```foundation
struct ElementFactory
```

Implements: `col.Cloner<ElementFactory>`.

#### Fields

##### `Name`

```foundation
Name String
```

##### `Title`

```foundation
Title String
```

##### `Class`

```foundation
Class String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) ElementFactory
```

### `FrameWatch`

Runs a handler on the UI loop with the newest sample of an appsink whenever one arrives; dropping it stops it.

```foundation
struct FrameWatch
```

#### Methods

##### `Stop`

```foundation
fn Stop(&self) void
```

### `HostedView`

A media view with its own message queue, for several owners.

```foundation
struct HostedView
```

Implements: `cells.Handle<HostedView>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) HostedView
```

##### `Duration`

Returns the length of the stream in nanoseconds.

```foundation
fn Duration(self) i64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `OnChanged`

Calls a handler whenever the playback reports a change.

```foundation
fn OnChanged(self, $handler fn() void) u64
```

##### `OnDuration`

Calls a handler whenever the length of the stream changes.

```foundation
fn OnDuration(self, $handler fn(i64) void) u64
```

##### `Open`

Opens a file or stream.

```foundation
fn Open(self, uri String, autoplay bool) void
```

##### `Pause`

Pauses the playback.

```foundation
fn Pause(self) void
```

##### `Play`

Starts or resumes the playback.

```foundation
fn Play(self) void
```

##### `Playing`

Tells whether the stream plays.

```foundation
fn Playing(self) bool
```

##### `Position`

Returns the position in nanoseconds.

```foundation
fn Position(self) i64
```

##### `Root`

Returns the root widget.

```foundation
fn Root(self) sit.Box
```

##### `Same`

```foundation
fn Same(self, other HostedView) bool
```

##### `Seek`

Moves to a time in nanoseconds.

```foundation
fn Seek(self, target i64, accurate bool) void
```

##### `SetLoop`

Plays the stream again when it ends.

```foundation
fn SetLoop(self, loop bool) void
```

##### `SetMuted`

Turns the sound off or on.

```foundation
fn SetMuted(self, muted bool) void
```

##### `Stop`

Stops the playback and forgets the stream.

```foundation
fn Stop(self) void
```

### `InputTracker`

Follows the position in the file of what enters an element, before it drops or stretches anything.

```foundation
struct InputTracker
```

#### Methods

##### `Position`

The position in nanoseconds, or -1 before the first buffer.

```foundation
fn Position(self) i64
```

##### `Reset`

```foundation
fn Reset(self) void
```

### `MediaChapter`

One chapter of a recording: its times in nanoseconds and its title.

```foundation
struct MediaChapter
```

Implements: `col.Cloner<MediaChapter>`.

#### Fields

##### `Start`

```foundation
Start i64
```

##### `Stop`

```foundation
Stop i64
```

##### `Title`

```foundation
Title String
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) MediaChapter
```

### `MediaDevice`

A camera, microphone or speaker.

```foundation
struct MediaDevice
```

Implements: `col.Cloner<MediaDevice>`.

#### Methods

##### `Caps`

The formats the device offers, in caps notation.

```foundation
fn Caps(self) String
```

##### `Class`

The device class, such as "Video/Source".

```foundation
fn Class(self) String
```

##### `Clone`

```foundation
fn Clone(self) MediaDevice
```

##### `CreateElement`

The element that captures from the device.

```foundation
fn CreateElement(self, name String) Option<Element>
```

##### `Name`

```foundation
fn Name(self) String
```

##### `Property`

One property the device provider reports, as text.

```foundation
fn Property(self, name String) Option<String>
```

### `MediaInfo`

What a file or stream holds.

```foundation
struct MediaInfo
```

#### Methods

##### `Audio`

```foundation
fn Audio(self, index i32) AudioStreamInfo
```

##### `AudioCount`

```foundation
fn AudioCount(self) i32
```

##### `AudioTags`

The tags of one audio stream.

```foundation
fn AudioTags(self, index i32) Option<TagList>
```

##### `Container`

The container format as caps text.

```foundation
fn Container(self) String
```

##### `ContainerName`

The readable name of the container format.

```foundation
fn ContainerName(self) String
```

##### `Duration`

The duration in nanoseconds; 0 when unknown.

```foundation
fn Duration(self) i64
```

##### `MissingPlugins`

Whether a decoder for one of the streams is not installed.

```foundation
fn MissingPlugins(self) bool
```

##### `Ok`

Whether every stream could be read.

```foundation
fn Ok(self) bool
```

##### `Seekable`

```foundation
fn Seekable(self) bool
```

##### `SubtitleCount`

```foundation
fn SubtitleCount(self) i32
```

##### `Tags`

The tags of the whole file.

```foundation
fn Tags(self) Option<TagList>
```

##### `Video`

```foundation
fn Video(self, index i32) VideoStreamInfo
```

##### `VideoCount`

```foundation
fn VideoCount(self) i32
```

##### `VideoTags`

The tags of one video stream.

```foundation
fn VideoTags(self, index i32) Option<TagList>
```

### `MediaPlayback`

Plays one audio or video file through a GStreamer playbin.

The playback tracks position, duration, mute state and the tags of the
stream, including embedded cover art, and updates the position a few
times per second while it plays. Messages it posts go through the
application emitter; pass each event to Handle. Call Stop when the
playback is no longer shown.

```foundation
struct MediaPlayback
```

#### Fields

##### `Video`

The video frames of the stream.

```foundation
Video VideoFrames
```

##### `Uri`

The URI being played, or empty.

```foundation
Uri String
```

##### `Playing`

Whether the stream is playing.

```foundation
Playing bool
```

##### `HasVideo`

Whether the stream has a video track, known once it is ready.

```foundation
HasVideo bool
```

##### `Ready`

Whether tracks, duration and tags are known.

```foundation
Ready bool
```

##### `Duration`

The duration in nanoseconds, or 0 when unknown.

```foundation
Duration i64
```

##### `Position`

The position in nanoseconds.

```foundation
Position i64
```

##### `Cover`

The cover art embedded in the tags, if any.

```foundation
Cover Option<sit.Texture>
```

##### `Title`

The title from the tags, or empty.

```foundation
Title String
```

##### `Artist`

The artist from the tags, or empty.

```foundation
Artist String
```

##### `Album`

The album from the tags, or empty.

```foundation
Album String
```

##### `Loop`

Restarts from the beginning when the end is reached.

```foundation
Loop bool
```

##### `Muted`

Whether the audio is muted.

```foundation
Muted bool
```

##### `Volume`

The linear volume between 0 and 1.

```foundation
Volume f64
```

#### Methods

##### `Available`

Tells whether the pipeline could be created.

```foundation
fn Available(self) bool
```

##### `Handle`

Handles a message the playback posted; reports what changed, or
nothing when the message belongs to someone else.

```foundation
fn Handle(&self, event sinty.Event) Option<PlaybackChange>
```

##### `Open`

Opens a file or stream; without autoplay the first frame is shown and
playback waits for Play.

```foundation
fn Open(&self, uri String, autoplay bool) void
```

##### `Pause`

Pauses playback.

```foundation
fn Pause(&self) void
```

##### `Play`

Starts or resumes playback.

```foundation
fn Play(&self) void
```

##### `Seek`

Seeks to a position in nanoseconds; accurate lands on the exact frame
instead of the nearest key frame.

```foundation
fn Seek(&self, target i64, accurate bool) void
```

##### `SeekFraction`

Seeks to a fraction between 0 and 1 of the duration.

```foundation
fn SeekFraction(&self, fraction f64, accurate bool) void
```

##### `SetMuted`

Mutes or unmutes the audio.

```foundation
fn SetMuted(&self, muted bool) void
```

##### `SetVolume`

Sets the linear volume, kept between 0 and 1.

```foundation
fn SetVolume(&self, volume f64) void
```

##### `Stop`

Stops playback and releases the stream.

```foundation
fn Stop(&self) void
```

##### `Toggle`

Toggles between playing and paused.

```foundation
fn Toggle(&self) void
```

### `MediaView`

Shows a playback with compact bubble controls.

Video streams fill the view. Audio streams show the embedded cover art,
or the fallback icon when there is none, with the title and the artist
below it. The control row holds play and pause, the elapsed time, a
scrubber, the duration and a mute toggle.

```foundation
struct MediaView
```

#### Fields

##### `Root`

The root widget.

```foundation
Root sit.Box
```

##### `Playback`

The playback shown by the view.

```foundation
Playback MediaPlayback
```

#### Methods

##### `Handle`

Handles a message for the view or its playback; reports what changed,
or nothing when the message belongs to someone else.

```foundation
fn Handle(&self, event sinty.Event) Option<PlaybackChange>
```

##### `Open`

Opens a file or stream.

```foundation
fn Open(&self, uri String, autoplay bool) void
```

##### `SetFallbackIcon`

Sets the icon drawn for audio without cover art.

```foundation
fn SetFallbackIcon(&self, $icon Option<gio.Icon>) void
```

### `Message`

A message a pipeline or a device monitor posted.

```foundation
struct Message
```

#### Methods

##### `Field`

One field of an element message as text, or the name of its structure for an empty name.

```foundation
fn Field(self, name String) Option<String>
```

##### `From`

Whether element, or an element inside it, posted the message.

```foundation
fn From(self, element Element) bool
```

##### `Kind`

```foundation
fn Kind(self) MessageKind
```

##### `Name`

```foundation
fn Name(self) String
```

##### `NewState`

The state a state-changed message arrived at.

```foundation
fn NewState(self) ElementState
```

##### `Percent`

The fill level of a buffering message, 0 to 100.

```foundation
fn Percent(self) i32
```

##### `Problem`

The problem an error or warning message reports.

```foundation
fn Problem(self) MessageProblem
```

##### `Source`

The name of the element that posted the message.

```foundation
fn Source(self) String
```

##### `Tags`

The tags of a tag message.

```foundation
fn Tags(self) Option<TagList>
```

### `MessageProblem`

The text of an error or warning message, its debug details and its code in the GStreamer domain.

```foundation
struct MessageProblem
```

#### Fields

##### `Text`

```foundation
Text String
```

##### `Debug`

```foundation
Debug String
```

##### `Code`

```foundation
Code i32
```

### `MprisIdentity`

Describes the application behind a media player on the session bus.

```foundation
struct MprisIdentity
```

#### Fields

##### `Identity`

The name shown to people.

```foundation
Identity String
```

##### `DesktopEntry`

The desktop entry without its suffix.

```foundation
DesktopEntry String
```

##### `CanRaise`

Whether the player can be brought to the front.

```foundation
CanRaise bool
```

##### `UriSchemes`

The URI schemes the player opens.

```foundation
UriSchemes texts.List
```

##### `MimeTypes`

The media types the player opens.

```foundation
MimeTypes texts.List
```

##### `Modes`

Whether the player publishes LoopStatus and Shuffle.

```foundation
Modes bool
```

##### `Fullscreen`

Whether the player publishes Fullscreen and CanSetFullscreen; both read false and changes are ignored.

```foundation
Fullscreen bool = false
```

### `MprisPosition`

Holds a position in microseconds inside a track.

```foundation
struct MprisPosition
```

#### Fields

##### `Track`

```foundation
Track String
```

##### `Position`

```foundation
Position i64
```

### `MprisService`

Keeps a media player published on the session bus until it is stopped.

```foundation
struct MprisService
```

#### Methods

##### `Stop`

Withdraws the player and gives its bus name back.

```foundation
fn Stop(&self) void
```

### `Node`

A shared place for an element, or for none. Copies refer to the same place.

```foundation
struct Node
```

Implements: `cells.Handle<Node>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) Node
```

##### `Element`

Another handle on the element; ask only a node that is not null.

```foundation
fn Element(self) Element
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
fn Same(self, other Node) bool
```

### `PadsWatch`

Tells when a decoder has opened its last pad. Watch before the pipeline starts.

```foundation
struct PadsWatch
```

#### Methods

##### `Done`

```foundation
fn Done(self) bool
```

### `PlaybackChange`

Tells what a handled message changed.

```foundation
struct PlaybackChange
```

#### Fields

##### `State`

Playing, paused or mute state changed.

```foundation
State bool
```

##### `Progress`

The position or the duration changed.

```foundation
Progress bool
```

##### `Stage`

The stream became ready or its kind is now known.

```foundation
Stage bool
```

##### `Details`

The title, artist, album or cover changed.

```foundation
Details bool
```

##### `Finished`

The end of the stream was reached.

```foundation
Finished bool
```

##### `Failure`

Holds a readable message when the stream cannot be played.

```foundation
Failure String
```

### `Player`

A playback several owners share, whose events arrive as handlers on the UI loop.

```foundation
struct Player
```

Implements: `cells.Handle<Player>`.

#### Methods

##### `Available`

Tells whether the pipeline could be created.

```foundation
fn Available(self) bool
```

##### `Clone`

Returns another owner of the same playback.

```foundation
fn Clone(self) Player
```

##### `Duration`

Returns the duration in nanoseconds, or 0 when unknown.

```foundation
fn Duration(self) i64
```

##### `Frames`

Returns what draws the frames of the video.

```foundation
fn Frames(self) sit.LivePaintable
```

##### `HasFrame`

Tells whether the video shows a frame.

```foundation
fn HasFrame(self) bool
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `OnFailed`

The stream cannot be played; the handler gets a readable message.

```foundation
fn OnFailed(self, $handler fn(String) void) u64
```

##### `OnFinished`

The end of the stream was reached and it does not start again.

```foundation
fn OnFinished(self, $handler fn() void) u64
```

##### `OnFrame`

A new frame is shown, or the frame went away.

```foundation
fn OnFrame(self, $handler fn() void) sit.Subscription
```

##### `Open`

Opens a file or stream; without autoplay the first frame is shown and playback waits for Play.

```foundation
fn Open(self, uri String, autoplay bool) void
```

##### `Pause`

```foundation
fn Pause(self) void
```

##### `Play`

```foundation
fn Play(self) void
```

##### `Playing`

```foundation
fn Playing(self) bool
```

##### `Position`

Returns the position in nanoseconds.

```foundation
fn Position(self) i64
```

##### `Same`

Tells whether both are the same playback.

```foundation
fn Same(self, other Player) bool
```

##### `Seek`

Seeks to a position in nanoseconds, on the exact frame.

```foundation
fn Seek(self, target i64) void
```

##### `SetLoop`

```foundation
fn SetLoop(self, loop bool) void
```

##### `SetMuted`

```foundation
fn SetMuted(self, muted bool) void
```

##### `SetVolume`

Sets the linear volume, kept between 0 and 1.

```foundation
fn SetVolume(self, volume f64) void
```

##### `Stop`

Stops playback and releases the stream.

```foundation
fn Stop(self) void
```

##### `Toggle`

```foundation
fn Toggle(self) void
```

##### `Weak`

Returns a reference that does not keep the playback.

```foundation
fn Weak(self) WeakPlayer
```

### `Sample`

One decoded or encoded buffer with its format and times. Clones share the data.

```foundation
struct Sample
```

#### Methods

##### `Caps`

The format of the sample as caps text.

```foundation
fn Caps(self) String
```

##### `Clip`

The part of start to stop the sample's segment plays, or nothing outside of it.

```foundation
fn Clip(self, start u64, stop u64) Option<[2]u64>
```

##### `Clone`

```foundation
fn Clone(self) Sample
```

##### `Data`

A copy of the data of the sample.

```foundation
fn Data(self) own bytes.Bytes
```

##### `Duration`

The duration of the buffer, NoTime when unset.

```foundation
fn Duration(self) u64
```

##### `Field`

One field of the format, or the media type for an empty name.

```foundation
fn Field(self, name String) Option<String>
```

##### `KeyFrame`

Tells whether the buffer can be decoded without the ones before it.

```foundation
fn KeyFrame(self) bool
```

##### `Picture`

The size and rate of a video sample.

```foundation
fn Picture(self) Option<SamplePicture>
```

##### `Pts`

The presentation time of the buffer, NoTime when unset.

```foundation
fn Pts(self) u64
```

##### `RunningTime`

A buffer time as time since playback began.

```foundation
fn RunningTime(self, time u64) u64
```

##### `Size`

The number of bytes the sample holds.

```foundation
fn Size(self) u64
```

##### `StreamTime`

A buffer time as time in the file.

```foundation
fn StreamTime(self, time u64) u64
```

##### `WithData`

Lends the data of the sample as memory: its address and its size in bytes. False when it cannot be
read, else what use returns.

```foundation
fn WithData(self, use fn(u64, u64) bool) bool
```

### `SamplePicture`

The size and frame rate a video sample carries.

```foundation
struct SamplePicture
```

#### Fields

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

##### `RateNum`

```foundation
RateNum i32
```

##### `RateDen`

```foundation
RateDen i32
```

### `SourceHeaders`

Request headers for the network sources a playbin opens. Drop it to stop sending them.

```foundation
struct SourceHeaders
```

#### Methods

##### `Set`

Sends the given headers, names and values alternating, from the next source on.

```foundation
fn Set(&self, pairs texts.List) void
```

### `TagList`

The tags of a stream or a file, by GStreamer tag name such as "title" or "image".

```foundation
struct TagList
```

#### Methods

##### `Clone`

```foundation
fn Clone(self) TagList
```

##### `Count`

How many values tag has.

```foundation
fn Count(self, tag String) i32
```

##### `Names`

The names of the tags in the list.

```foundation
fn Names(self) texts.List
```

##### `Sample`

A picture or attachment of the list.

```foundation
fn Sample(self, tag String, index i32) Option<Sample>
```

##### `Text`

The first value of tag as text; numbers and dates are spelled out.

```foundation
fn Text(self, tag String) Option<String>
```

##### `TextAt`

```foundation
fn TextAt(self, tag String, index i32) Option<String>
```

### `VideoFrames`

Shows the video frames of a pipeline in a picture.

Frames reach an app sink as RGBA and are taken on the main loop, about
once per display refresh while playing, so no frame is handled on a
GStreamer thread.

```foundation
struct VideoFrames
```

#### Fields

##### `Picture`

The picture showing the frames.

```foundation
Picture sit.Picture
```

#### Methods

##### `Available`

Tells whether the video sink could be created; without GStreamer,
videoconvert or appsink it cannot.

```foundation
fn Available(self) bool
```

##### `Clear`

Removes the shown frame.

```foundation
fn Clear(&self) void
```

##### `HasFrame`

Tells whether a frame was shown since the last clear.

```foundation
fn HasFrame(self) bool
```

##### `ShowPreroll`

Shows the frame a paused pipeline prepared, such as after a seek.

```foundation
fn ShowPreroll(self) void
```

##### `Start`

Starts taking frames as they arrive.

```foundation
fn Start(&self) void
```

##### `Stop`

Stops taking frames; the last one stays shown.

```foundation
fn Stop(&self) void
```

### `VideoOutput`

Shows the frames of a pipeline in any number of widgets.

Use Sink as the video-sink of a playbin, or link it at the end of a pipeline, and show Paintable in a picture.
Frames arrive on the UI loop as soon as the sink receives them, and replace each other in place.

```foundation
struct VideoOutput
```

#### Fields

##### `Sink`

The bin that receives the video.

```foundation
Sink Element
```

##### `Frames`

The appsink inside the bin.

```foundation
Frames Element
```

##### `Paintable`

Draws the current frame.

```foundation
Paintable sit.LivePaintable
```

#### Methods

##### `Clear`

Removes the frame on screen, for example before another file opens.

```foundation
fn Clear(self) void
```

##### `HasFrame`

Whether a frame arrived since the last Clear.

```foundation
fn HasFrame(self) bool
```

### `VideoStreamInfo`

One video stream of a file.

```foundation
struct VideoStreamInfo
```

#### Fields

##### `Width`

```foundation
Width i32
```

##### `Height`

```foundation
Height i32
```

##### `RateNum`

```foundation
RateNum i32
```

##### `RateDen`

```foundation
RateDen i32
```

##### `PixelNum`

```foundation
PixelNum i32
```

##### `PixelDen`

```foundation
PixelDen i32
```

##### `Bitrate`

```foundation
Bitrate i64
```

##### `Depth`

```foundation
Depth i32
```

##### `IsImage`

```foundation
IsImage bool
```

##### `Interlaced`

```foundation
Interlaced bool
```

##### `Caps`

The format as caps text.

```foundation
Caps String
```

##### `Codec`

The readable codec name.

```foundation
Codec String
```

### `Waveform`

The loudest value of every short stretch of a sound, for drawing it.

Fill it in a worker with Add and read it with Peak.

```foundation
struct Waveform
```

#### Methods

##### `Add`

Takes in a sample of a mono F32LE stream with the given rate, at the place its time says.

```foundation
fn Add(self, sample Sample, rate i64) void
```

##### `Clone`

Another handle on the same values.

```foundation
fn Clone(self) Waveform
```

##### `Len`

How many stretches it holds.

```foundation
fn Len(self) i64
```

##### `Peak`

The loudest value from one stretch up to another, that one left out.

```foundation
fn Peak(self, from i64, to i64) f64
```

### `WeakPlayer`

Reaches a playback without keeping it.

```foundation
struct WeakPlayer
```

#### Methods

##### `Get`

Returns an owner of the playback, or none when it is gone.

```foundation
fn Get(self) Player
```

## Enums

### `ElementState`

GstState.

```foundation
enum ElementState
```

#### Variants

##### `Null`

```foundation
Null
```

##### `Ready`

```foundation
Ready
```

##### `Paused`

```foundation
Paused
```

##### `Playing`

```foundation
Playing
```

### `ErrorDomain`

The part of GStreamer an error comes from; it says what the code of the error means.

```foundation
enum ErrorDomain
```

#### Variants

##### `Other`

```foundation
Other
```

##### `Core`

```foundation
Core
```

##### `Library`

```foundation
Library
```

##### `Resource`

```foundation
Resource
```

##### `Stream`

```foundation
Stream
```

### `FileIconKind`

Which program makes the icon of a file.

```foundation
enum FileIconKind
```

#### Variants

##### `Nothing`

```foundation
Nothing
```

##### `Program`

```foundation
Program
```

##### `Font`

```foundation
Font
```

### `MessageKind`

The kinds of bus message, by their GStreamer name.

```foundation
enum MessageKind
```

#### Variants

##### `End`

```foundation
End
```

##### `Error`

```foundation
Error
```

##### `Warning`

```foundation
Warning
```

##### `AsyncDone`

```foundation
AsyncDone
```

##### `DurationChanged`

```foundation
DurationChanged
```

##### `Buffering`

```foundation
Buffering
```

##### `StateChanged`

```foundation
StateChanged
```

##### `Tag`

```foundation
Tag
```

##### `Element`

```foundation
Element
```

##### `DeviceAdded`

```foundation
DeviceAdded
```

##### `DeviceRemoved`

```foundation
DeviceRemoved
```

##### `Other`

```foundation
Other(name String)
```

### `MprisCommand`

Carries what a media controller asked for.

```foundation
enum MprisCommand
```

#### Variants

##### `Raise`

```foundation
Raise
```

##### `Quit`

```foundation
Quit
```

##### `Next`

```foundation
Next
```

##### `Previous`

```foundation
Previous
```

##### `Pause`

```foundation
Pause
```

##### `PlayPause`

```foundation
PlayPause
```

##### `Stop`

```foundation
Stop
```

##### `Play`

```foundation
Play
```

##### `Seek`

Moves by an offset in microseconds.

```foundation
Seek(i64)
```

##### `SetPosition`

Moves to a position of a track.

```foundation
SetPosition(MprisPosition)
```

##### `OpenUri`

```foundation
OpenUri(String)
```

## Functions

### `CancelThumbnail`

Gives up a request; the work stops when nobody else waits for it.

```foundation
fn CancelThumbnail(id u64) void
```

### `DecodeIconImage`

Decodes one image of an icon file: PNG data, or a bitmap without its file header.

```foundation
fn DecodeIconImage(data bytes.Bytes) Option<sinty.ScaledImage>
```

### `DecodeThumbnail`

Turns encoded image data into pixels, scaled down so the longer side is at most pixels; 0 keeps the size.

```foundation
fn DecodeThumbnail(data bytes.Bytes, pixels i32) Option<sinty.ScaledImage>
```

### `DiscoverMedia`

Reads what uri holds, waiting up to wait nanoseconds. It blocks: call it from a worker.

```foundation
fn DiscoverMedia(uri String, wait i64) Result<MediaInfo, String>
```

### `ElementFactories`

Every element the installed plugins offer.

```foundation
fn ElementFactories() col.Vec<ElementFactory>
```

### `ElementFeeds`

Tells whether both elements are installed and the second takes what the first gives.

```foundation
fn ElementFeeds(source String, sink String) bool
```

### `ElementRank`

How eagerly automatic plugging picks an element; -1 when it is not installed.

```foundation
fn ElementRank(factory String) i32
```

### `EmitMprisChanged`

Announces changed properties of the player interface, given as an a{sv} dictionary.

```foundation
fn EmitMprisChanged(properties sinty.Variant) void
```

### `EmitMprisProperties`

Announces the named properties with the values read gives them.

```foundation
fn EmitMprisProperties(names texts.List, read fn(String) Option<sinty.Variant>) void
```

### `EmitMprisSeeked`

Announces a jump to a position in microseconds.

```foundation
fn EmitMprisSeeked(position i64) void
```

### `ErrorDomainOf`

Reads where the error of a message comes from.

```foundation
fn ErrorDomainOf(message Message) ErrorDomain
```

### `FactoryTakes`

Tells whether an element takes some format, such as video/x-raw.

```foundation
fn FactoryTakes(factory String, format String) bool
```

### `FileIconKindOf`

The icon a file gets from its content: the icon inside a Windows program, or a sample of a font.

```foundation
fn FileIconKindOf(path String, contentType String) FileIconKind
```

### `ForgetThumbnail`

Drops the thumbnails of a file from memory, for example after it changed.

```foundation
fn ForgetThumbnail(path String) void
```

### `FormatTime`

Formats a time in nanoseconds as m:ss, or h:mm:ss from one hour.

```foundation
fn FormatTime(nanoseconds i64) String
```

### `Fraction`

Returns how far a position is into a duration, from 0 to 1.

```foundation
fn Fraction(position i64, duration i64) f64
```

### `GrabVideoFrame`

Decodes one frame of a video, at a tenth of its length or at 3 seconds; it blocks, so call it from a worker thread.

```foundation
fn GrabVideoFrame(uri String, maxSize i32) Option<sinty.ScaledImage>
```

### `GstAvailable`

Tells whether GStreamer is installed and running.

```foundation
fn GstAvailable() bool
```

### `HasElement`

Tells whether an element factory is installed.

```foundation
fn HasElement(factory String) bool
```

### `HasThumbnailFailed`

Tells whether an application recorded a failure for an address that is still valid.

```foundation
fn HasThumbnailFailed(app String, uri String, mtime i64) bool
```

### `IsFilePluginOn`

Tells whether the descriptor of a plugin is installed and the person keeps it on. A plugin that an application ships is on until it is
turned off; any other plugin is off until it is turned on.

```foundation
fn IsFilePluginOn(module String) bool
```

### `LevelOf`

Reads the message of a level element.

```foundation
fn LevelOf(message Message) Option<AudioLevel>
```

### `LoadCachedThumbnail`

The thumbnail of an address that is valid for a modification time in seconds: the smallest one holding pixels, else the largest.

```foundation
fn LoadCachedThumbnail(uri String, mtime i64, pixels i32) Option<sinty.ScaledImage>
```

### `LoadFileIcon`

Makes the icon of a file away from the interface and gives it to done, or .None when the file has none.

```foundation
fn LoadFileIcon(kind FileIconKind, path String, size i32, $done fn(Option<sit.Texture>) void) void
```

### `LoadThumbnail`

Finds or makes the thumbnail of a file off the main thread. The picture is none for files without one; it belongs to the store,
so show it or draw it at once and ask again later rather than keep it.
Returns a number for CancelThumbnail, or 0 when done was called at once.

```foundation
fn LoadThumbnail(path String, pixels i32, $done fn(Option<sit.Texture>) void) u64
```

### `MakeNode`

A node with a new element, or none when its factory is not installed.

```foundation
fn MakeNode(factory String) Node
```

### `MediaSecond`

Nanoseconds in a second.

```foundation
fn MediaSecond() i64
```

### `MediaViewCodeCount`

Counts the messages a media view posts from its base code, its playback
included.

```foundation
fn MediaViewCodeCount() u64
```

### `MprisNoTrack`

Names the object path of a player that has no track.

```foundation
fn MprisNoTrack() String
```

### `NewAppSinkOutput`

Shows what an RGBA appsink of a pipeline receives.

```foundation
fn NewAppSinkOutput(sink Element, $arrived fn(bool) void) VideoOutput
```

### `NewAudioGate`

Puts a gate on the input pad of an element, or gives nothing when it has none.

```foundation
fn NewAudioGate(element Element) Option<AudioGate>
```

### `NewBin`

An empty bin.

```foundation
fn NewBin(name String) Option<Element>
```

### `NewByteMeter`

```foundation
fn NewByteMeter(identity Element) Option<ByteMeter>
```

### `NewDeviceMonitor`

```foundation
fn NewDeviceMonitor() DeviceMonitor
```

### `NewElement`

A new element, or nothing when its factory is not installed.

```foundation
fn NewElement(factory String) Option<Element>
```

### `NewHostedView`

Makes a view that handles its own messages until its widget goes away.

```foundation
fn NewHostedView() HostedView
```

### `NewInputTracker`

Follows the input pad of an element, or gives nothing when it has none.

```foundation
fn NewInputTracker(element Element) Option<InputTracker>
```

### `NewMediaPlayback`

Creates a playback; its messages are posted from base through base plus
PlaybackCodeCount.

```foundation
fn NewMediaPlayback(emitter sinty.Emitter, base u64) MediaPlayback
```

### `NewMediaView`

Creates a media view and its playback; its messages are posted from base
through base plus MediaViewCodeCount.

```foundation
fn NewMediaView(emitter sinty.Emitter, base u64) MediaView
```

### `NewMprisService`

Publishes a media player as org.mpris.MediaPlayer2.NAME. Reads of the player interface go to read, which
answers nothing for a property the player lacks, writes to write and method calls to command.

```foundation
fn NewMprisService(name String, $identity MprisIdentity, $read fn(String) Option<sinty.Variant>, $write fn(String, sinty.Variant) void, $command fn(MprisCommand) void, $rootCommand fn(MprisCommand) void) Result<MprisService, String>
```

### `NewNamedElement`

```foundation
fn NewNamedElement(factory String, name String) Option<Element>
```

### `NewPipeline`

An empty pipeline.

```foundation
fn NewPipeline(name String) Option<Element>
```

### `NewPlayer`

Creates a playback that calls its handlers on the UI loop.

```foundation
fn NewPlayer() Player
```

### `NewSourceHeaders`

```foundation
fn NewSourceHeaders(element Element) SourceHeaders
```

### `NewVideoFrames`

Creates a picture and the video sink that feeds it.

```foundation
fn NewVideoFrames() VideoFrames
```

### `NewVideoOutput`

Creates a video output, or nothing when the videoconvert and appsink elements are missing.

arrived runs on the UI loop after each frame, with true for the first one since the output was cleared.

```foundation
fn NewVideoOutput($arrived fn(bool) void) Option<VideoOutput>
```

### `NewWaveform`

Creates a silent waveform of count stretches, each holding group samples.

```foundation
fn NewWaveform(count i64, group i64) Waveform
```

### `NoHostedView`

Returns a missing view.

```foundation
fn NoHostedView() HostedView
```

### `NoNode`

A node without an element.

```foundation
fn NoNode() Node
```

### `NoPlayer`

```foundation
fn NoPlayer() Player
```

### `NoTime`

The time an unset timestamp carries.

```foundation
fn NoTime() u64
```

### `NodeOf`

A node that holds an element.

```foundation
fn NodeOf($element Element) Node
```

### `ParseBin`

Builds a bin from a gst-launch description, with its open pads exposed.

```foundation
fn ParseBin(description String) Result<Element, String>
```

### `ParsePipeline`

Builds the pipeline a gst-launch description spells.

```foundation
fn ParsePipeline(description String) Result<Element, String>
```

### `PeekThumbnail`

The thumbnail already in memory, without starting any work.

```foundation
fn PeekThumbnail(path String, pixels i32) Option<sit.Texture>
```

### `PlaybackCodeCount`

Counts the messages a playback posts from its base code.

```foundation
fn PlaybackCodeCount() u64
```

### `PluginFolders`

The folders that hold plugins, in the order they are searched.

```foundation
fn PluginFolders() texts.List
```

### `PngText`

Reads a text entry of a PNG file.

```foundation
fn PngText(png bytes.Bytes, key String) Option<String>
```

### `PngWithText`

Returns a PNG file with text entries added after its header; keys and values go in pairs.

```foundation
fn PngWithText(png bytes.Bytes, entries texts.List) Result<own bytes.Bytes, bytes.Error>
```

### `ProgramIcon`

The largest icon inside a Windows program, kept in the cache folder until the program changes; it blocks, so call it from a worker.

```foundation
fn ProgramIcon(path String) Option<sinty.ScaledImage>
```

### `RunningTime`

Gives the nanoseconds a graph has been running, by its clock.

```foundation
fn RunningTime(graph Element) i64
```

### `SampleTexture`

The picture of an RGBA video sample as a texture of its own; give it back with sit.ReleasePaintable.

```foundation
fn SampleTexture(sample Sample) Option<sit.Texture>
```

### `SaveThumbnail`

Stores an image as the thumbnail of an address at each size up to largest, and always at 128 and 256 pixels.

```foundation
fn SaveThumbnail(image sinty.ScaledImage, uri String, mtime i64, mime Option<String>, largest system.ThumbnailSize) bool
```

### `SaveThumbnailFailure`

Records that an application can make no thumbnail for an address at a modification time.

```foundation
fn SaveThumbnailFailure(app String, uri String, mtime i64) bool
```

### `ScaleThumbnail`

Scales an image down so its longer side is at most pixels.

```foundation
fn ScaleThumbnail(image sinty.ScaledImage, pixels i32) Option<sinty.ScaledImage>
```

### `SeekAccurate`

```foundation
fn SeekAccurate() i32
```

### `SeekFlush`

GstSeekFlags, combined with |.

```foundation
fn SeekFlush() i32
```

### `SeekKeyUnit`

```foundation
fn SeekKeyUnit() i32
```

### `SeekSegment`

```foundation
fn SeekSegment() i32
```

### `SeekSnapBefore`

```foundation
fn SeekSnapBefore() i32
```

### `SeekSnapNearest`

```foundation
fn SeekSnapNearest() i32
```

### `SetElementRank`

Sets how eagerly automatic plugging picks an element; 0 keeps it out.

```foundation
fn SetElementRank(factory String, rank u32) bool
```

### `SetThumbnailLimit`

Sets how many thumbnails stay in memory; 512 at first.

```foundation
fn SetThumbnailLimit(most i32) void
```

### `ShowSample`

Shows an RGBA video sample in paintable; false when the sample holds no picture.

```foundation
fn ShowSample(sample Sample, paintable sit.LivePaintable) bool
```

### `SilencePlugin`

Keeps every element of a plugin out of automatic plugging, for the whole program.

```foundation
fn SilencePlugin(plugin String) void
```

### `VideoEncodersFor`

The installed video encoders of some rank that give a format such as video/x-h264, in the order GStreamer lists them.

```foundation
fn VideoEncodersFor(format String) texts.List
```

### `VideoThumbnail`

The thumbnail of a video from the cache, or a new one that is stored there; it blocks like GrabVideoFrame.

```foundation
fn VideoThumbnail(uri String, mtime i64, pixels i32, mime Option<String>) Option<sinty.ScaledImage>
```

### `WatchBus`

```foundation
fn WatchBus($bus Bus, $handler fn(Message) void) BusWatch
```

### `WatchFrames`

Watches an appsink. Samples that arrive while the loop is busy are skipped; only the newest is handed over.

```foundation
fn WatchFrames(sink Element, $handler fn(Sample) void) FrameWatch
```
