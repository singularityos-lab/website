---
title: sinty.sounds
description: Public Foundation API of sinty.sounds, generated from the .fn sources.
sidebar:
  order: 51
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/sounds).

## Types

### `Biquad`

```foundation
struct Biquad
```

Implements: `cells.Handle<Biquad>`.

#### Methods

##### `A1`

```foundation
fn A1(self) f64
```

##### `A2`

```foundation
fn A2(self) f64
```

##### `B0`

```foundation
fn B0(self) f64
```

##### `B1`

```foundation
fn B1(self) f64
```

##### `B2`

```foundation
fn B2(self) f64
```

##### `Clone`

```foundation
fn Clone(self) Biquad
```

##### `Design`

```foundation
fn Design(self, typeValue FilterType, rate f64, freq f64, gainDb f64, q f64) void
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Process`

```foundation
fn Process(self, data samples.Singles, frames i32, channels i32) void
```

##### `Reset`

```foundation
fn Reset(self) void
```

##### `ResponseDb`

```foundation
fn ResponseDb(self, rate f64, freq f64) f64
```

##### `Same`

```foundation
fn Same(self, other Biquad) bool
```

##### `SetA1`

```foundation
fn SetA1(self, value f64) void
```

##### `SetA2`

```foundation
fn SetA2(self, value f64) void
```

##### `SetB0`

```foundation
fn SetB0(self, value f64) void
```

##### `SetB1`

```foundation
fn SetB1(self, value f64) void
```

##### `SetB2`

```foundation
fn SetB2(self, value f64) void
```

##### `SetZ1`

```foundation
fn SetZ1(self, value samples.Doubles) void
```

##### `SetZ2`

```foundation
fn SetZ2(self, value samples.Doubles) void
```

##### `Z1`

```foundation
fn Z1(self) samples.Doubles
```

##### `Z2`

```foundation
fn Z2(self) samples.Doubles
```

### `Compressor`

```foundation
struct Compressor
```

Implements: `cells.Handle<Compressor>`.

#### Methods

##### `AttackMs`

```foundation
fn AttackMs(self) f64
```

##### `Channels`

```foundation
fn Channels(self) i32
```

##### `Clone`

```foundation
fn Clone(self) Compressor
```

##### `EnvDb`

```foundation
fn EnvDb(self) f64
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `KneeDb`

```foundation
fn KneeDb(self) f64
```

##### `MakeupDb`

```foundation
fn MakeupDb(self) f64
```

##### `Process`

```foundation
fn Process(self, data samples.Singles, frames i32) void
```

##### `Rate`

```foundation
fn Rate(self) f64
```

##### `Ratio`

```foundation
fn Ratio(self) f64
```

##### `ReductionDb`

```foundation
fn ReductionDb(self) f64
```

##### `ReleaseMs`

```foundation
fn ReleaseMs(self) f64
```

##### `Reset`

```foundation
fn Reset(self) void
```

##### `Same`

```foundation
fn Same(self, other Compressor) bool
```

##### `SetAttackMs`

```foundation
fn SetAttackMs(self, value f64) void
```

##### `SetChannels`

```foundation
fn SetChannels(self, value i32) void
```

##### `SetEnvDb`

```foundation
fn SetEnvDb(self, value f64) void
```

##### `SetKneeDb`

```foundation
fn SetKneeDb(self, value f64) void
```

##### `SetMakeupDb`

```foundation
fn SetMakeupDb(self, value f64) void
```

##### `SetRate`

```foundation
fn SetRate(self, value f64) void
```

##### `SetRatio`

```foundation
fn SetRatio(self, value f64) void
```

##### `SetReductionDb`

```foundation
fn SetReductionDb(self, value f64) void
```

##### `SetReleaseMs`

```foundation
fn SetReleaseMs(self, value f64) void
```

##### `SetThresholdDb`

```foundation
fn SetThresholdDb(self, value f64) void
```

##### `StaticGainDb`

```foundation
fn StaticGainDb(self, levelDb f64) f64
```

##### `ThresholdDb`

```foundation
fn ThresholdDb(self) f64
```

### `Ducker`

```foundation
struct Ducker
```

Implements: `cells.Handle<Ducker>`.

#### Methods

##### `AmountDb`

```foundation
fn AmountDb(self) f64
```

##### `AttackMs`

```foundation
fn AttackMs(self) f64
```

##### `Clone`

```foundation
fn Clone(self) Ducker
```

##### `Envelope`

```foundation
fn Envelope(self, voice samples.Singles, frames i32, channels i32, rate f64, stepNs i64, &times cells.List<i64>) cells.List<f64>
```

##### `HoldMs`

```foundation
fn HoldMs(self) f64
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `ReleaseMs`

```foundation
fn ReleaseMs(self) f64
```

##### `Same`

```foundation
fn Same(self, other Ducker) bool
```

##### `SetAmountDb`

```foundation
fn SetAmountDb(self, value f64) void
```

##### `SetAttackMs`

```foundation
fn SetAttackMs(self, value f64) void
```

##### `SetHoldMs`

```foundation
fn SetHoldMs(self, value f64) void
```

##### `SetReleaseMs`

```foundation
fn SetReleaseMs(self, value f64) void
```

##### `SetThresholdDb`

```foundation
fn SetThresholdDb(self, value f64) void
```

##### `ThresholdDb`

```foundation
fn ThresholdDb(self) f64
```

### `EqBand`

```foundation
struct EqBand
```

Implements: `cells.Handle<EqBand>`.

#### Methods

##### `Clone`

```foundation
fn Clone(self) EqBand
```

##### `Enabled`

```foundation
fn Enabled(self) bool
```

##### `Frequency`

```foundation
fn Frequency(self) f64
```

##### `GainDb`

```foundation
fn GainDb(self) f64
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Q`

```foundation
fn Q(self) f64
```

##### `Same`

```foundation
fn Same(self, other EqBand) bool
```

##### `SetEnabled`

```foundation
fn SetEnabled(self, value bool) void
```

##### `SetFrequency`

```foundation
fn SetFrequency(self, value f64) void
```

##### `SetGainDb`

```foundation
fn SetGainDb(self, value f64) void
```

##### `SetQ`

```foundation
fn SetQ(self, value f64) void
```

##### `SetType`

```foundation
fn SetType(self, value FilterType) void
```

##### `Type`

```foundation
fn Type(self) FilterType
```

### `Equalizer`

```foundation
struct Equalizer
```

Implements: `cells.Handle<Equalizer>`.

#### Methods

##### `Bands`

```foundation
fn Bands(self) cells.List<EqBand>
```

##### `Channels`

```foundation
fn Channels(self) i32
```

##### `Clone`

```foundation
fn Clone(self) Equalizer
```

##### `Filters`

```foundation
fn Filters(self) cells.List<Biquad>
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Process`

```foundation
fn Process(self, data samples.Singles, frames i32) void
```

##### `Rate`

```foundation
fn Rate(self) f64
```

##### `ResponseDb`

```foundation
fn ResponseDb(self, freq f64) f64
```

##### `Same`

```foundation
fn Same(self, other Equalizer) bool
```

##### `SetBands`

```foundation
fn SetBands(self, value cells.List<EqBand>) void
```

##### `SetChannels`

```foundation
fn SetChannels(self, value i32) void
```

##### `SetFilters`

```foundation
fn SetFilters(self, value cells.List<Biquad>) void
```

##### `SetRate`

```foundation
fn SetRate(self, value f64) void
```

##### `Update`

```foundation
fn Update(self) void
```

### `Limiter`

```foundation
struct Limiter
```

Implements: `cells.Handle<Limiter>`.

#### Methods

##### `CeilingDb`

```foundation
fn CeilingDb(self) f64
```

##### `Channels`

```foundation
fn Channels(self) i32
```

##### `Clone`

```foundation
fn Clone(self) Limiter
```

##### `Delay`

```foundation
fn Delay(self) samples.Singles
```

##### `Gain`

```foundation
fn Gain(self) f64
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Latency`

```foundation
fn Latency(self) i32
```

##### `Lookahead`

```foundation
fn Lookahead(self) i32
```

##### `Peaks`

```foundation
fn Peaks(self) samples.Doubles
```

##### `Pos`

```foundation
fn Pos(self) i32
```

##### `Process`

```foundation
fn Process(self, data samples.Singles, frames i32) void
```

##### `Rate`

```foundation
fn Rate(self) f64
```

##### `ReleaseMs`

```foundation
fn ReleaseMs(self) f64
```

##### `Same`

```foundation
fn Same(self, other Limiter) bool
```

##### `SetCeilingDb`

```foundation
fn SetCeilingDb(self, value f64) void
```

##### `SetChannels`

```foundation
fn SetChannels(self, value i32) void
```

##### `SetDelay`

```foundation
fn SetDelay(self, value samples.Singles) void
```

##### `SetGain`

```foundation
fn SetGain(self, value f64) void
```

##### `SetLookahead`

```foundation
fn SetLookahead(self, value i32) void
```

##### `SetPeaks`

```foundation
fn SetPeaks(self, value samples.Doubles) void
```

##### `SetPos`

```foundation
fn SetPos(self, value i32) void
```

##### `SetRate`

```foundation
fn SetRate(self, value f64) void
```

##### `SetReleaseMs`

```foundation
fn SetReleaseMs(self, value f64) void
```

### `LoudnessMeter`

```foundation
struct LoudnessMeter
```

Implements: `cells.Handle<LoudnessMeter>`.

#### Methods

##### `Add`

```foundation
fn Add(self, data samples.Singles, frames i32) void
```

##### `Block`

```foundation
fn Block(self) i32
```

##### `Blocks`

```foundation
fn Blocks(self) cells.List<f64>
```

##### `Channels`

```foundation
fn Channels(self) i32
```

##### `Clone`

```foundation
fn Clone(self) LoudnessMeter
```

##### `DesignKWeighting`

```foundation
fn DesignKWeighting(self) void
```

##### `Highpass`

```foundation
fn Highpass(self) Biquad
```

##### `History`

```foundation
fn History(self) samples.Singles
```

##### `HistoryPos`

```foundation
fn HistoryPos(self) i32
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `Integrated`

```foundation
fn Integrated(self) f64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Momentary`

```foundation
fn Momentary(self) f64
```

##### `Peak`

```foundation
fn Peak(self) f64
```

##### `Range`

```foundation
fn Range(self) f64
```

##### `Rate`

```foundation
fn Rate(self) f64
```

##### `Ring`

```foundation
fn Ring(self) samples.Doubles
```

##### `RingFill`

```foundation
fn RingFill(self) i32
```

##### `RingPos`

```foundation
fn RingPos(self) i32
```

##### `Running`

```foundation
fn Running(self) f64
```

##### `Same`

```foundation
fn Same(self, other LoudnessMeter) bool
```

##### `SetBlock`

```foundation
fn SetBlock(self, value i32) void
```

##### `SetBlocks`

```foundation
fn SetBlocks(self, value cells.List<f64>) void
```

##### `SetChannels`

```foundation
fn SetChannels(self, value i32) void
```

##### `SetHighpass`

```foundation
fn SetHighpass(self, value Biquad) void
```

##### `SetHistory`

```foundation
fn SetHistory(self, value samples.Singles) void
```

##### `SetHistoryPos`

```foundation
fn SetHistoryPos(self, value i32) void
```

##### `SetMomentary`

```foundation
fn SetMomentary(self, value f64) void
```

##### `SetPeak`

```foundation
fn SetPeak(self, value f64) void
```

##### `SetRate`

```foundation
fn SetRate(self, value f64) void
```

##### `SetRing`

```foundation
fn SetRing(self, value samples.Doubles) void
```

##### `SetRingFill`

```foundation
fn SetRingFill(self, value i32) void
```

##### `SetRingPos`

```foundation
fn SetRingPos(self, value i32) void
```

##### `SetRunning`

```foundation
fn SetRunning(self, value f64) void
```

##### `SetShelf`

```foundation
fn SetShelf(self, value Biquad) void
```

##### `SetShortBlocks`

```foundation
fn SetShortBlocks(self, value cells.List<f64>) void
```

##### `SetShortFill`

```foundation
fn SetShortFill(self, value i32) void
```

##### `SetShortLen`

```foundation
fn SetShortLen(self, value i32) void
```

##### `SetShortPos`

```foundation
fn SetShortPos(self, value i32) void
```

##### `SetShortRing`

```foundation
fn SetShortRing(self, value samples.Doubles) void
```

##### `SetShortRunning`

```foundation
fn SetShortRunning(self, value f64) void
```

##### `SetShortTerm`

```foundation
fn SetShortTerm(self, value f64) void
```

##### `SetSinceStep`

```foundation
fn SetSinceStep(self, value i32) void
```

##### `SetStep`

```foundation
fn SetStep(self, value i32) void
```

##### `Shelf`

```foundation
fn Shelf(self) Biquad
```

##### `ShortBlocks`

```foundation
fn ShortBlocks(self) cells.List<f64>
```

##### `ShortFill`

```foundation
fn ShortFill(self) i32
```

##### `ShortLen`

```foundation
fn ShortLen(self) i32
```

##### `ShortPos`

```foundation
fn ShortPos(self) i32
```

##### `ShortRing`

```foundation
fn ShortRing(self) samples.Doubles
```

##### `ShortRunning`

```foundation
fn ShortRunning(self) f64
```

##### `ShortTerm`

```foundation
fn ShortTerm(self) f64
```

##### `SinceStep`

```foundation
fn SinceStep(self) i32
```

##### `Step`

```foundation
fn Step(self) i32
```

##### `TruePeakDb`

```foundation
fn TruePeakDb(self) f64
```

##### `TruePeakScan`

```foundation
fn TruePeakScan(self, data samples.Singles, frames i32) void
```

### `NoiseGate`

```foundation
struct NoiseGate
```

Implements: `cells.Handle<NoiseGate>`.

#### Methods

##### `AttackMs`

```foundation
fn AttackMs(self) f64
```

##### `Channels`

```foundation
fn Channels(self) i32
```

##### `Clone`

```foundation
fn Clone(self) NoiseGate
```

##### `Gain`

```foundation
fn Gain(self) f64
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Process`

```foundation
fn Process(self, data samples.Singles, frames i32) void
```

##### `RangeDb`

```foundation
fn RangeDb(self) f64
```

##### `Rate`

```foundation
fn Rate(self) f64
```

##### `ReleaseMs`

```foundation
fn ReleaseMs(self) f64
```

##### `Same`

```foundation
fn Same(self, other NoiseGate) bool
```

##### `SetAttackMs`

```foundation
fn SetAttackMs(self, value f64) void
```

##### `SetChannels`

```foundation
fn SetChannels(self, value i32) void
```

##### `SetGain`

```foundation
fn SetGain(self, value f64) void
```

##### `SetRangeDb`

```foundation
fn SetRangeDb(self, value f64) void
```

##### `SetRate`

```foundation
fn SetRate(self, value f64) void
```

##### `SetReleaseMs`

```foundation
fn SetReleaseMs(self, value f64) void
```

##### `SetThresholdDb`

```foundation
fn SetThresholdDb(self, value f64) void
```

##### `ThresholdDb`

```foundation
fn ThresholdDb(self) f64
```

### `NoiseReduction`

```foundation
struct NoiseReduction
```

Implements: `cells.Handle<NoiseReduction>`.

#### Methods

##### `ApplyProfile`

```foundation
fn ApplyProfile(self, levels samples.Doubles) void
```

##### `Channels`

```foundation
fn Channels(self) i32
```

##### `Clone`

```foundation
fn Clone(self) NoiseReduction
```

##### `FloorEstimate`

```foundation
fn FloorEstimate(self) samples.Doubles
```

##### `FramesSeen`

```foundation
fn FramesSeen(self) i32
```

##### `GetProfile`

```foundation
fn GetProfile(self) samples.Doubles
```

##### `HasProfile`

```foundation
fn HasProfile(self) bool
```

##### `Hop`

```foundation
fn Hop(self) void
```

##### `Id`

```foundation
fn Id(self) u64
```

##### `Input`

```foundation
fn Input(self) samples.Doubles
```

##### `IsNull`

```foundation
fn IsNull(self) bool
```

##### `Latency`

```foundation
fn Latency(self) i32
```

##### `Learn`

```foundation
fn Learn(self, data samples.Singles, frames i32) void
```

##### `Learned`

```foundation
fn Learned(self) bool
```

##### `Overlap`

```foundation
fn Overlap(self) samples.Doubles
```

##### `Pending`

```foundation
fn Pending(self) samples.Singles
```

##### `PendingFrames`

```foundation
fn PendingFrames(self) i32
```

##### `Process`

```foundation
fn Process(self, data samples.Singles, frames i32) void
```

##### `Profile`

```foundation
fn Profile(self) samples.Doubles
```

##### `PushReady`

```foundation
fn PushReady(self, src samples.Doubles) void
```

##### `Ready`

```foundation
fn Ready(self) samples.Singles
```

##### `ReadyFrames`

```foundation
fn ReadyFrames(self) i32
```

##### `ReadyStart`

```foundation
fn ReadyStart(self) i32
```

##### `ReductionDb`

```foundation
fn ReductionDb(self) f64
```

##### `Same`

```foundation
fn Same(self, other NoiseReduction) bool
```

##### `Sensitivity`

```foundation
fn Sensitivity(self) f64
```

##### `SetChannels`

```foundation
fn SetChannels(self, value i32) void
```

##### `SetFloorEstimate`

```foundation
fn SetFloorEstimate(self, value samples.Doubles) void
```

##### `SetFramesSeen`

```foundation
fn SetFramesSeen(self, value i32) void
```

##### `SetInput`

```foundation
fn SetInput(self, value samples.Doubles) void
```

##### `SetLearned`

```foundation
fn SetLearned(self, value bool) void
```

##### `SetOverlap`

```foundation
fn SetOverlap(self, value samples.Doubles) void
```

##### `SetPending`

```foundation
fn SetPending(self, value samples.Singles) void
```

##### `SetPendingFrames`

```foundation
fn SetPendingFrames(self, value i32) void
```

##### `SetProfile`

```foundation
fn SetProfile(self, value samples.Doubles) void
```

##### `SetReady`

```foundation
fn SetReady(self, value samples.Singles) void
```

##### `SetReadyFrames`

```foundation
fn SetReadyFrames(self, value i32) void
```

##### `SetReadyStart`

```foundation
fn SetReadyStart(self, value i32) void
```

##### `SetReductionDb`

```foundation
fn SetReductionDb(self, value f64) void
```

##### `SetSensitivity`

```foundation
fn SetSensitivity(self, value f64) void
```

##### `SetWindow`

```foundation
fn SetWindow(self, value samples.Doubles) void
```

##### `Window`

```foundation
fn Window(self) samples.Doubles
```

## Enums

### `FilterType`

```foundation
enum FilterType
```

#### Methods

##### `Key`

```foundation
fn Key(self) String
```

##### `Value`

```foundation
fn Value(self) i32
```

#### Variants

##### `Peak`

```foundation
Peak
```

##### `LowShelf`

```foundation
LowShelf
```

##### `HighShelf`

```foundation
HighShelf
```

##### `LowPass`

```foundation
LowPass
```

##### `HighPass`

```foundation
HighPass
```

##### `BandPass`

```foundation
BandPass
```

##### `Notch`

```foundation
Notch
```

## Functions

### `DbToGain`

```foundation
fn DbToGain(db f64) f64
```

### `FilterTypeFromKey`

```foundation
fn FilterTypeFromKey(key String) FilterType
```

### `FilterTypeOf`

Returns the value with a number, or the first one.

```foundation
fn FilterTypeOf(value i32) FilterType
```

### `GainToDb`

```foundation
fn GainToDb(gain f64) f64
```

### `LoudnessMeterToLufs`

```foundation
fn LoudnessMeterToLufs(meanSquare f64) f64
```

### `NewBiquad`

```foundation
fn NewBiquad(channels i32) Biquad
```

### `NewCompressor`

```foundation
fn NewCompressor(rate f64, channels i32) Compressor
```

### `NewDucker`

```foundation
fn NewDucker() Ducker
```

### `NewEqBand`

```foundation
fn NewEqBand(typeValue FilterType, frequency f64, gainDb f64, q f64) EqBand
```

### `NewEqualizer`

```foundation
fn NewEqualizer(rate f64, channels i32) Equalizer
```

### `NewLimiter`

```foundation
fn NewLimiter(rate f64, channels i32, lookaheadMs f64) Limiter
```

### `NewLoudnessMeter`

```foundation
fn NewLoudnessMeter(rate f64, channels i32) LoudnessMeter
```

### `NewNoiseGate`

```foundation
fn NewNoiseGate(rate f64, channels i32) NoiseGate
```

### `NewNoiseReduction`

```foundation
fn NewNoiseReduction(channels i32) NoiseReduction
```

### `NoBiquad`

```foundation
fn NoBiquad() Biquad
```

### `NoCompressor`

```foundation
fn NoCompressor() Compressor
```

### `NoDucker`

```foundation
fn NoDucker() Ducker
```

### `NoEqBand`

```foundation
fn NoEqBand() EqBand
```

### `NoEqualizer`

```foundation
fn NoEqualizer() Equalizer
```

### `NoLimiter`

```foundation
fn NoLimiter() Limiter
```

### `NoLoudnessMeter`

```foundation
fn NoLoudnessMeter() LoudnessMeter
```

### `NoNoiseGate`

```foundation
fn NoNoiseGate() NoiseGate
```

### `NoNoiseReduction`

```foundation
fn NoNoiseReduction() NoiseReduction
```

### `NoiseReductionHop`

```foundation
fn NoiseReductionHop() i32
```

### `NoiseReductionSize`

```foundation
fn NoiseReductionSize() i32
```

### `PanGains`

```foundation
fn PanGains(pan f64, &left f64, &right f64) void
```

### `Transform`

```foundation
fn Transform(re samples.Doubles, im samples.Doubles, inverse bool) void
```
