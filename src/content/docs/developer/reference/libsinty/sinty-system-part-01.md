---
title: sinty.system part 1 of 2
description: Public Foundation API of sinty.system, part 1 of 2, generated from the .fn sources.
sidebar:
  order: 54.333333333333336
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/system).

Part 1 of 2 of the sinty.system reference (250 declarations).

- [Package overview](/developer/reference/libsinty/sinty-system/)
- [Next part](/developer/reference/libsinty/sinty-system-part-02/)

## Types

### `Autostart`

Reads and changes the autostart entries of the user, over the entries
of the system.

```foundation
struct Autostart
```

#### Fields

##### `Directory`

Holds the user autostart directory.

```foundation
Directory String
```

#### Methods

##### `AddApp`

Makes an app start at login from its desktop file; tells whether the
entry was written.

```foundation
fn AddApp(self, desktopId String, sourcePath String, name String, command String, icon String) bool
```

##### `AddCommand`

Makes a command start at login; tells whether the entry was written.

```foundation
fn AddCommand(self, command String) bool
```

##### `Clone`

Copies the directories into an independent autostart reader.

```foundation
fn Clone(self) Autostart
```

##### `Contains`

Tells whether an app id starts at login.

```foundation
fn Contains(self, desktopId String) bool
```

##### `Entries`

Lists the desktop files of the user directory in name order.

```foundation
fn Entries(self) texts.List
```

##### `IsSystemEntry`

Tells whether a path lies outside the user directory.

```foundation
fn IsSystemEntry(self, path String) bool
```

##### `LaunchableEntries`

Lists the entries that launch at login on a desktop.

```foundation
fn LaunchableEntries(self, desktop String) texts.List
```

##### `Remove`

Stops an entry from starting at login, hiding a system entry behind
a user one; tells whether it worked.

```foundation
fn Remove(self, path String) bool
```

##### `VisibleEntries`

Lists the entries Settings shows.

```foundation
fn VisibleEntries(self) texts.List
```

### `AutostartEntry`

Holds an autostart entry file and where it comes from.

```foundation
struct AutostartEntry
```

#### Fields

##### `Path`

Holds the path of the file.

```foundation
Path String
```

##### `Kind`

Holds where it comes from.

```foundation
Kind AutostartKind
```

### `BatteryHealth`

Holds the health of one battery as the kernel reports it.

```foundation
struct BatteryHealth
```

#### Fields

##### `Name`

Holds the power supply name, such as BAT0.

```foundation
Name String
```

##### `Path`

Holds the sysfs directory.

```foundation
Path String
```

##### `Model`

Holds the model name.

```foundation
Model String
```

##### `Status`

Holds the charging status.

```foundation
Status String
```

##### `Level`

Holds the charge in percent, or -1.

```foundation
Level i32
```

##### `Full`

Holds the full energy or charge now.

```foundation
Full f64
```

##### `Design`

Holds the full energy or charge when new.

```foundation
Design f64
```

##### `Cycles`

Holds the charge cycles, or -1.

```foundation
Cycles i32
```

##### `ChargeLimit`

Holds the charge end threshold in percent, or -1.

```foundation
ChargeLimit i32
```

#### Methods

##### `Health`

Returns the full capacity left in percent of the design, or -1.

```foundation
fn Health(self) i32
```

##### `LimitSupported`

Tells whether the battery takes a charge end threshold.

```foundation
fn LimitSupported(self) bool
```

##### `Refresh`

Reads the battery again.

```foundation
fn Refresh(&self) void
```

### `BusyProcess`

Names the process that used the most processor time between two
snapshots and its share of one core in percent over some seconds.

```foundation
struct BusyProcess
```

#### Fields

##### `Name`

Holds the process name, or an empty text.

```foundation
Name String
```

##### `Share`

Holds the share of one core in percent.

```foundation
Share f64
```

### `CameraClient`

An app that is receiving pictures from a camera.

```foundation
struct CameraClient
```

Implements: `col.Cloner<CameraClient>`.

#### Fields

##### `Name`

Holds the name the app gave to its stream, such as "Firefox".

```foundation
Name String
```

##### `AppId`

Holds the portal app id when the app came through a portal, or "".

```foundation
AppId String
```

##### `Pid`

Holds the process id of the app, or 0 when unknown.

```foundation
Pid i32
```

##### `Binary`

Holds the executable name of the app, or "".

```foundation
Binary String
```

#### Methods

##### `Clone`

Returns a separate copy.

```foundation
fn Clone(self) CameraClient
```

### `CapacityReading`

Holds how full a file system is.

```foundation
struct CapacityReading
```

#### Fields

##### `Label`

Holds the mount point.

```foundation
Label String
```

##### `UsedBytes`

Holds the used bytes.

```foundation
UsedBytes u64
```

##### `TotalBytes`

Holds the size in bytes.

```foundation
TotalBytes u64
```

#### Methods

##### `Fraction`

Returns the used share from 0 to 1, or -1 for an empty size.

```foundation
fn Fraction(self) f64
```

### `ClipboardHolder`

Holds clipboard content the process offers to other programs.

The offer ends when the holder is dropped.

```foundation
struct ClipboardHolder
```

#### Methods

##### `Active`

Tells whether the offer still owns the clipboard.

```foundation
fn Active(self) bool
```

### `ClockReading`

Holds the clock of one CPU policy.

```foundation
struct ClockReading
```

#### Fields

##### `Label`

Holds the policy name.

```foundation
Label String
```

##### `Khz`

Holds the clock in kHz.

```foundation
Khz i32
```

##### `MaxKhz`

Holds the top clock in kHz, 0 when unknown.

```foundation
MaxKhz i32
```

#### Methods

##### `Fraction`

Returns the clock as a fraction of the top, or -1 when unknown.

```foundation
fn Fraction(self) f64
```

### `ColorProfile`

Describes a display color profile on disk.

```foundation
struct ColorProfile
```

Implements: `col.Cloner<ColorProfile>`.

#### Fields

##### `Path`

Holds the path of the ICC file.

```foundation
Path String
```

##### `Title`

Holds the description the profile carries, or its file name.

```foundation
Title String
```

##### `User`

Tells whether the profile belongs to the user.

```foundation
User bool
```

#### Methods

##### `Clone`

Returns an owned copy for collections.

```foundation
fn Clone(self) ColorProfile
```

##### `Copy`

Returns an owned copy.

```foundation
fn Copy(self) ColorProfile
```

### `Coordinates`

Holds a place on Earth in degrees.

```foundation
struct Coordinates
```

#### Fields

##### `Latitude`

Holds the latitude, north positive.

```foundation
Latitude f64
```

##### `Longitude`

Holds the longitude, east positive.

```foundation
Longitude f64
```

### `Ddc`

Talks DDC/CI to a monitor over an i2c-dev bus such as /dev/i2c-4.

```foundation
struct Ddc
```

#### Fields

##### `DevicePath`

Holds the i2c-dev device path.

```foundation
DevicePath String
```

#### Methods

##### `GetVcp`

Reads a VCP feature such as brightness.

```foundation
fn GetVcp(self, code u8) Option<VcpValue>
```

##### `SetVcp`

Sets a VCP feature such as brightness.

```foundation
fn SetVcp(self, code u8, value u16) bool
```

### `DeviceSecurity`

Holds what the computer offers to protect itself: the TPM, Secure Boot
and disk encryption.

```foundation
struct DeviceSecurity
```

#### Fields

##### `Root`

Holds a directory standing for /, empty for the real system.

```foundation
Root String
```

##### `TpmPresent`

Tells whether a TPM is present.

```foundation
TpmPresent bool
```

##### `TpmVersion`

Holds the TPM version, 2.0 or 1.2, or an empty text.

```foundation
TpmVersion String
```

##### `SecureBoot`

Holds the Secure Boot state.

```foundation
SecureBoot SecureBootState
```

##### `Encryption`

Holds the encryption state.

```foundation
Encryption EncryptionState
```

##### `EncryptionMethod`

Names the encryption, such as LUKS or fscrypt.

```foundation
EncryptionMethod String
```

##### `EncryptionScope`

Tells what is encrypted: system, home or an empty text.

```foundation
EncryptionScope String
```

#### Methods

##### `ReadAll`

Reads the TPM, Secure Boot and encryption; home is the home
directory of the user.

```foundation
fn ReadAll(&self, home String) void
```

##### `ReadEncryption`

Reads whether the system or the home directory is encrypted.

```foundation
fn ReadEncryption(&self, home String) void
```

##### `ReadSecureBoot`

Reads the Secure Boot state from the UEFI variables.

```foundation
fn ReadSecureBoot(&self) void
```

##### `ReadTpm`

Reads whether a TPM is present and its version.

```foundation
fn ReadTpm(&self) void
```

### `DrmFdIndex`

Remembers which file descriptors of each process are DRM devices, so a
sampler reads only those fdinfo files and rescans a process rarely.

```foundation
struct DrmFdIndex
```

#### Methods

##### `Begin`

Starts a pass over the processes.

```foundation
fn Begin(&self) void
```

##### `Finish`

Ends a pass and forgets the processes that did not show up.

```foundation
fn Finish(&self) void
```

##### `Lookup`

Returns the DRM descriptors of a process fd directory, or nothing
when it cannot be read; key names the process.

```foundation
fn Lookup(&self, fdPath String, key String) Option<texts.List>
```

### `DurableFile`

Saves a file away from the calling thread: each write replaces the
contents still waiting, and the file is replaced in one step so a crash
leaves either the old or the new contents.

```foundation
struct DurableFile
```

#### Methods

##### `Flush`

Waits until every queued write has reached the disk.

```foundation
fn Flush(self) void
```

##### `Mode`

Returns the permissions given to the file.

```foundation
fn Mode(self) i32
```

##### `Path`

Returns the file written.

```foundation
fn Path(self) String
```

##### `Write`

Queues contents to be written; only the latest queued contents are
kept.

```foundation
fn Write(self, contents String) void
```

### `EdidFacts`

Holds what a display's EDID tells about it.

```foundation
struct EdidFacts
```

#### Fields

##### `Id`

Holds a stable id of the panel, empty when the EDID is too short.

```foundation
Id String
```

##### `Emissive`

Tells whether the panel makes its own light, such as OLED.

```foundation
Emissive bool
```

### `FanReading`

Holds one fan and its PWM control.

```foundation
struct FanReading
```

#### Fields

##### `Label`

Holds the chip and label.

```foundation
Label String
```

##### `Rpm`

Holds the speed.

```foundation
Rpm i32
```

##### `Chip`

Holds the hwmon chip name.

```foundation
Chip String
```

##### `HwmonPath`

Holds the hwmon directory.

```foundation
HwmonPath String
```

##### `Channel`

Holds the fan channel number.

```foundation
Channel i32
```

##### `PwmChannel`

Holds the PWM channel number, 0 without one.

```foundation
PwmChannel i32
```

##### `Pwm`

Holds the PWM duty 0 to 255, -1 when unknown.

```foundation
Pwm i32
```

##### `PwmEnable`

Holds the PWM enable value, -1 when unknown.

```foundation
PwmEnable i32
```

#### Methods

##### `AutoPoints`

Reads the firmware curve points into temperatures and duties.

```foundation
fn AutoPoints(self, &temps texts.List, &pwms texts.List) void
```

##### `Copy`

Returns a copy of the reading.

```foundation
fn Copy(self) FanReading
```

##### `Mode`

Returns who drives the fan.

```foundation
fn Mode(self) FanMode
```

##### `PwmFraction`

Returns the duty from 0 to 1, or -1 when unknown.

```foundation
fn PwmFraction(self) f64
```

### `FirewallRule`

Describes ports opened for an app or a service.

```foundation
struct FirewallRule
```

#### Fields

##### `Id`

Holds the rule id.

```foundation
Id String
```

##### `Label`

Holds the name shown for the rule.

```foundation
Label String
```

##### `Ports`

Holds the ports, such as 22/tcp or 6000-6010/udp.

```foundation
Ports texts.List
```

##### `PublicToo`

Tells whether the ports open on public networks too.

```foundation
PublicToo bool
```

##### `Removable`

Tells whether the desktop made the rule and may remove it.

```foundation
Removable bool
```

#### Methods

##### `PortsText`

Returns the ports as people read them, such as 22 TCP, 53 UDP.

```foundation
fn PortsText(self) String
```

### `GridCell`

Holds a grid cell position.

```foundation
struct GridCell
```

#### Fields

##### `X`

Holds the column coordinate.

```foundation
X i32
```

##### `Y`

Holds the row coordinate.

```foundation
Y i32
```

### `HotCornerHit`

Tells which hot corner the pointer hints and whether it arms.

```foundation
struct HotCornerHit
```

#### Fields

##### `HintCorner`

Holds the hinted corner index, or -1.

```foundation
HintCorner i32
```

##### `Arm`

Tells whether the action of the hinted corner should arm.

```foundation
Arm bool
```

### `HotCornerSetup`

Holds the setup of the two hot corners of an edge.

```foundation
struct HotCornerSetup
```

#### Fields

##### `Width`

Holds the width of the edge.

```foundation
Width i32
```

##### `CornerSize`

Holds the size of the hint area of a corner.

```foundation
CornerSize i32
```

##### `EdgeTrigger`

Holds the distance from the edge that arms a corner.

```foundation
EdgeTrigger i32
```

##### `LeftEnabled`

Tells whether the left corner works.

```foundation
LeftEnabled bool
```

##### `RightEnabled`

Tells whether the right corner works.

```foundation
RightEnabled bool
```

##### `LeftCorner`

Holds the index of the left corner.

```foundation
LeftCorner i32
```

##### `RightCorner`

Holds the index of the right corner.

```foundation
RightCorner i32
```

### `Hsv`

Holds a color as hue, saturation and value.

```foundation
struct Hsv
```

#### Fields

##### `Hue`

Holds the hue in degrees, from 0 up to 360.

```foundation
Hue f64
```

##### `Saturation`

Holds the saturation, from 0 to 1.

```foundation
Saturation f64
```

##### `Value`

Holds the value, from 0 to 1.

```foundation
Value f64
```

### `InputSource`

Describes one keyboard layout or layout variant.

```foundation
struct InputSource
```

#### Fields

##### `Id`

Holds the XKB id, layout or layout+variant.

```foundation
Id String
```

##### `Name`

Holds the readable name.

```foundation
Name String
```

##### `Description`

Holds the description, the XKB id.

```foundation
Description String
```

### `JournalBoot`

Holds one boot recorded in the journal.

```foundation
struct JournalBoot
```

#### Fields

##### `Id`

Holds the boot id.

```foundation
Id String
```

##### `FirstTime`

Holds the time of the first entry, in microseconds since 1970.

```foundation
FirstTime u64
```

##### `LastTime`

Holds the time of the last entry, in microseconds since 1970.

```foundation
LastTime u64
```

##### `Entries`

Counts the entries of the boot.

```foundation
Entries u64
```

### `JournalEntry`

Holds one entry of the system journal.

```foundation
struct JournalEntry
```

#### Fields

##### `Time`

Holds the wall clock time in microseconds since 1970.

```foundation
Time i64
```

##### `Priority`

Holds the syslog priority, 0 for emergencies up to 7 for debug.

```foundation
Priority i32
```

##### `Pid`

Holds the process id.

```foundation
Pid i32
```

##### `Identifier`

Holds the syslog identifier.

```foundation
Identifier String
```

##### `Unit`

Holds the systemd unit.

```foundation
Unit String
```

##### `Boot`

Holds the boot id.

```foundation
Boot String
```

##### `Message`

Holds the message.

```foundation
Message String
```

### `KeyboardBacklight`

Describes the keyboard backlight LED of the machine.

```foundation
struct KeyboardBacklight
```

#### Fields

##### `Name`

Holds the LED name under /sys/class/leds.

```foundation
Name String
```

##### `Path`

Holds the LED directory.

```foundation
Path String
```

##### `MaxBrightness`

Holds the top raw level, at least 1.

```foundation
MaxBrightness i32
```

##### `RawLevel`

Holds the raw level last read or set.

```foundation
RawLevel i32
```

#### Methods

##### `HardwareChangePath`

Returns the file the kernel marks when the firmware changes the
level, for a caller to watch.

```foundation
fn HardwareChangePath(self) String
```

##### `Levels`

Counts the steps, off included.

```foundation
fn Levels(self) i32
```

##### `NextLevel`

Returns the percent of the next level, wrapping from full to off.

```foundation
fn NextLevel(self) f64
```

##### `Percent`

Returns the brightness in percent.

```foundation
fn Percent(self) f64
```

##### `RawFor`

Returns the raw level of a brightness in percent.

```foundation
fn RawFor(self, percent f64) i32
```

##### `Read`

Reads the level again; tells whether it moved.

```foundation
fn Read(&self) bool
```

##### `Step`

Returns the percent one step up or down from now.

```foundation
fn Step(self, up bool) f64
```

### `LineChange`

Describes one change between two versions of a text.

```foundation
struct LineChange
```

#### Fields

##### `Kind`

Tells what happened.

```foundation
Kind LineChangeKind
```

##### `Start`

Holds the first line in the new text, counted from 0.

```foundation
Start i32
```

##### `Count`

Counts the new lines; 0 for a deletion.

```foundation
Count i32
```

##### `OldStart`

Holds the first line in the old text, counted from 0.

```foundation
OldStart i32
```

##### `OldLines`

Holds the removed lines.

```foundation
OldLines texts.List
```

### `LocalSunTimes`

Holds sunrise and sunset as local HH:MM clock texts.

```foundation
struct LocalSunTimes
```

#### Fields

##### `Day`

Tells whether the day has a sunrise and a sunset.

```foundation
Day SunDay
```

##### `Sunrise`

Holds the local sunrise, empty without one.

```foundation
Sunrise String
```

##### `Sunset`

Holds the local sunset, empty without one.

```foundation
Sunset String
```

### `NvidiaSample`

Holds one sample of an NVIDIA GPU.

```foundation
struct NvidiaSample
```

#### Fields

##### `Name`

Holds the name of the board.

```foundation
Name String
```

##### `Celsius`

Holds the temperature in degrees.

```foundation
Celsius i32
```

##### `Watts`

Holds the board power in watts.

```foundation
Watts f64
```

##### `Utilization`

Holds the utilization from 0 to 1, or -1.

```foundation
Utilization f64
```

##### `VramUsed`

Holds the used memory in bytes, or -1.

```foundation
VramUsed i64
```

##### `VramTotal`

Holds the total memory in bytes, or -1.

```foundation
VramTotal i64
```

### `PixelSize`

Holds a width and a height in pixels.

```foundation
struct PixelSize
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

### `PortRange`

Holds a parsed port range.

```foundation
struct PortRange
```

#### Fields

##### `First`

Holds the first port.

```foundation
First i64
```

##### `Last`

Holds the last port.

```foundation
Last i64
```

##### `Protocol`

Holds tcp or udp.

```foundation
Protocol String
```

### `PowerReading`

Holds one power rail.

```foundation
struct PowerReading
```

#### Fields

##### `Label`

Holds the chip and label.

```foundation
Label String
```

##### `Milliwatts`

Holds the power in milliwatts.

```foundation
Milliwatts i32
```

### `ProcessGpuUsage`

Measures how busy each process keeps the GPU and how much GPU memory it
holds, from the DRM fdinfo files under a proc directory.

```foundation
struct ProcessGpuUsage
```

#### Fields

##### `ProcRoot`

Holds the proc directory, /proc on the real machine.

```foundation
ProcRoot String
```

#### Methods

##### `Busy`

Returns the share of a GPU engine a process kept busy, in percent.

```foundation
fn Busy(self, pid i32) f64
```

##### `HasClients`

Tells whether any process uses the GPU.

```foundation
fn HasClients(self) bool
```

##### `Memory`

Returns the GPU memory a process holds, in bytes.

```foundation
fn Memory(self, pid i32) i64
```

##### `Sample`

Reads every process again; call it on a timer.

```foundation
fn Sample(&self) void
```

##### `SampleAt`

Reads every process at a monotonic time in nanoseconds.

```foundation
fn SampleAt(&self, now i64) void
```

### `ProcessNetworkUsage`

Measures the network rate of each process between samples.

```foundation
struct ProcessNetworkUsage
```

#### Methods

##### `Apply`

Updates the rates from connection counters read at a monotonic time
in microseconds.

```foundation
fn Apply(&self, &sockets collections.Queue<SocketCounters>, now i64) void
```

##### `ReceivedRate`

Returns the bytes per second a process received.

```foundation
fn ReceivedRate(self, pid i32) f64
```

##### `Sample`

Reads the connections again and updates the rates.

```foundation
fn Sample(&self) void
```

##### `SentRate`

Returns the bytes per second a process sent.

```foundation
fn SentRate(self, pid i32) f64
```

### `ResourceMonitor`

Watches memory and processor use and tells when to warn.

```foundation
struct ResourceMonitor
```

#### Methods

##### `Check`

Checks the readings of a meminfo and a stat text at a monotonic time
in microseconds; call it every ResourceCheckSeconds.

```foundation
fn Check(&self, meminfo String, stat String, now i64) ResourceAlert
```

##### `CheckNow`

Checks the live /proc files.

```foundation
fn CheckNow(&self, now i64) ResourceAlert
```

##### `StillBusy`

Tells whether the processor is still busy, as a spike alert needs
before it names the process.

```foundation
fn StillBusy(self) bool
```

### `Rgb`

Holds a color as red, green and blue, each from 0 to 1.

```foundation
struct Rgb
```

#### Fields

##### `Red`

Holds the red channel.

```foundation
Red f64
```

##### `Green`

Holds the green channel.

```foundation
Green f64
```

##### `Blue`

Holds the blue channel.

```foundation
Blue f64
```

### `SealedLogWriter`

Writes the events of one component to the sealed log.

```foundation
struct SealedLogWriter
```

#### Fields

##### `Component`

Holds the component name.

```foundation
Component String
```

#### Methods

##### `Log`

Sends one event with up to three numbers; false when the event is
unknown to the component's family or the daemon cannot be reached.

```foundation
fn Log(self, event String, numbers [u64]) bool
```

### `SensorMonitor`

Reads the temperatures, fans, power rails, clocks and GPU load of the
machine from sysfs and procfs.

Refresh reads everything once; a caller runs it on a timer, off the UI
thread when it likes, and reads the results between refreshes.

```foundation
struct SensorMonitor
```

#### Fields

##### `SysfsRoot`

Holds a directory that stands in for / in tests, or an empty text.

```foundation
SysfsRoot String
```

##### `CpuHint`

Holds a chip or label part that marks CPU sensors on this machine.

```foundation
CpuHint String
```

##### `GpuHint`

Holds a chip or label part that marks GPU sensors on this machine.

```foundation
GpuHint String
```

##### `GpuSampling`

Tells whether GPU load and memory are sampled.

```foundation
GpuSampling bool
```

##### `CpuMillidegrees`

Holds the hottest CPU sensor in millidegrees, or -1.

```foundation
CpuMillidegrees i32
```

##### `GpuMillidegrees`

Holds the hottest GPU sensor in millidegrees, or -1.

```foundation
GpuMillidegrees i32
```

##### `SystemMillidegrees`

Holds the hottest other sensor in millidegrees, or -1.

```foundation
SystemMillidegrees i32
```

##### `CpuKhz`

Holds the fastest CPU clock in kHz, or -1.

```foundation
CpuKhz i32
```

##### `Available`

Tells whether anything could be read.

```foundation
Available bool
```

##### `GpuPowerMilliwatts`

Holds the NVIDIA board power in milliwatts, or -1.

```foundation
GpuPowerMilliwatts i32
```

##### `GpuUtilization`

Holds the GPU utilization from 0 to 1, or -1.

```foundation
GpuUtilization f64
```

##### `VramUsedBytes`

Holds the used GPU memory in bytes, or -1.

```foundation
VramUsedBytes i64
```

##### `VramTotalBytes`

Holds the total GPU memory in bytes, or -1.

```foundation
VramTotalBytes i64
```

#### Methods

##### `ApplyNvidia`

Applies NVIDIA samples, or clears them when there are none.

```foundation
fn ApplyNvidia(&self, $samples Option<own collections.Queue<NvidiaSample>>) void
```

##### `Clocks`

Returns copies of the clocks, fastest first.

```foundation
fn Clocks(&self) own collections.Queue<ClockReading>
```

##### `FanChannels`

Returns the fans that spin now and those of chips known to stop
their fans when idle, for fan control.

```foundation
fn FanChannels(&self) own collections.Queue<FanReading>
```

##### `Fans`

Returns the fans that spin now.

```foundation
fn Fans(&self) own collections.Queue<FanReading>
```

##### `PowerRails`

Returns copies of the power rails.

```foundation
fn PowerRails(&self) own collections.Queue<PowerReading>
```

##### `Readings`

Returns copies of the temperature readings.

```foundation
fn Readings(&self) own collections.Queue<SensorReading>
```

##### `Refresh`

Reads every sensor once and updates the published values.

```foundation
fn Refresh(&self) void
```

### `SensorReading`

Holds one temperature sensor as the kernel reports it.

```foundation
struct SensorReading
```

#### Fields

##### `Label`

Holds the chip and label.

```foundation
Label String
```

##### `Millidegrees`

Holds the temperature in millidegrees.

```foundation
Millidegrees i32
```

##### `Kind`

Holds what the sensor measures.

```foundation
Kind SensorKind
```

##### `LimitMillidegrees`

Holds the limit in millidegrees, reported or assumed.

```foundation
LimitMillidegrees i32
```

##### `LimitIsReported`

Tells whether the hardware reported the limit.

```foundation
LimitIsReported bool
```

##### `Level`

Holds how close the sensor is to the limit.

```foundation
Level Severity
```

##### `IsLabelled`

Tells whether the driver named the sensor.

```foundation
IsLabelled bool
```

#### Methods

##### `Copy`

Returns a copy of the reading.

```foundation
fn Copy(self) SensorReading
```

##### `HeatFraction`

Returns how full a heat bar from room temperature to the limit is.

```foundation
fn HeatFraction(self) f64
```

##### `MarginMillidegrees`

Returns the degrees left before the limit, in millidegrees.

```foundation
fn MarginMillidegrees(self) i32
```

### `SocketCounters`

Describes the traffic counters of one TCP connection.

```foundation
struct SocketCounters
```

#### Fields

##### `Key`

Holds the local and remote endpoints.

```foundation
Key String
```

##### `Pid`

Holds the owning process.

```foundation
Pid i32
```

##### `Sent`

Holds the bytes sent.

```foundation
Sent u64
```

##### `Received`

Holds the bytes received.

```foundation
Received u64
```

### `SunTimes`

Holds sunrise and sunset in minutes after midnight UTC.

```foundation
struct SunTimes
```

#### Fields

##### `Day`

Tells whether the day has a sunrise and a sunset.

```foundation
Day SunDay
```

##### `SunriseUtc`

Holds the sunrise in minutes after midnight UTC.

```foundation
SunriseUtc f64
```

##### `SunsetUtc`

Holds the sunset in minutes after midnight UTC.

```foundation
SunsetUtc f64
```

### `SwipeKey`

Holds one key of an on-screen keyboard for swipe typing.

```foundation
struct SwipeKey
```

#### Fields

##### `Codepoint`

Holds the Unicode code point of the key.

```foundation
Codepoint u32
```

##### `X`

Holds the key centre across.

```foundation
X f64
```

##### `Y`

Holds the key centre down.

```foundation
Y f64
```

### `TextMap`

Maps texts to texts, keeping the order keys were first set.

```foundation
struct TextMap
```

#### Methods

##### `Copy`

Returns a copy of the map.

```foundation
fn Copy(self) TextMap
```

##### `Get`

Returns the value of a key, or an empty text.

```foundation
fn Get(self, key String) String
```

##### `Has`

Tells whether a key is set.

```foundation
fn Has(self, key String) bool
```

##### `KeyAt`

Returns the key at a position, in insertion order.

```foundation
fn KeyAt(self, index i32) String
```

##### `Keys`

Returns the keys in insertion order.

```foundation
fn Keys(self) texts.List
```

##### `Len`

Counts the keys.

```foundation
fn Len(self) i32
```

##### `Remove`

Removes a key; tells whether it was set.

```foundation
fn Remove(&self, key String) bool
```

##### `Set`

Sets the value of a key.

```foundation
fn Set(&self, key String, value String) void
```

##### `ValueAt`

Returns the value at a position, in insertion order.

```foundation
fn ValueAt(self, index i32) String
```

### `TileNode`

Holds one node of a tile layout: a tile, or a split of two nodes.

```foundation
struct TileNode
```

#### Fields

##### `Tile`

Names the tile of a leaf; empty for a split.

```foundation
Tile String
```

##### `Horizontal`

Tells whether a split places its children side by side.

```foundation
Horizontal bool
```

##### `Ratio`

Holds the share of the first child, from 0.05 to 0.95.

```foundation
Ratio f64
```

##### `Start`

Holds the first child of a split.

```foundation
Start Option<own TileNode>
```

##### `End`

Holds the second child of a split.

```foundation
End Option<own TileNode>
```

#### Methods

##### `Copy`

Returns a deep copy of the node.

```foundation
fn Copy(&self) own TileNode
```

##### `Count`

Counts the tiles under the node.

```foundation
fn Count(&self) i32
```

##### `IsLeaf`

Tells whether the node is a tile.

```foundation
fn IsLeaf(self) bool
```

### `TileRect`

Holds a tile area as fractions of the whole layout.

```foundation
struct TileRect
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

### `TileTree`

Holds a tiling layout as a binary tree of splits.

Every change reports whether it happened, so the owner can redraw.

```foundation
struct TileTree
```

#### Methods

##### `Add`

Adds a tile next to the last one, alternating the split direction.

```foundation
fn Add(&self, id String) bool
```

##### `Contains`

Tells whether the layout holds a tile.

```foundation
fn Contains(&self, id String) bool
```

##### `Geometry`

Returns the area of a tile as fractions of the layout.

```foundation
fn Geometry(&self, id String) Option<TileRect>
```

##### `IsEmpty`

Tells whether the layout holds no tile.

```foundation
fn IsEmpty(&self) bool
```

##### `Move`

Moves a tile into a zone of another tile.

```foundation
fn Move(&self, id String, target String, zone TileZone) bool
```

##### `Neighbor`

Returns the closest tile in a direction, or an empty text.

```foundation
fn Neighbor(&self, id String, direction TileDirection) String
```

##### `Remove`

Removes a tile; its sibling takes the freed space.

```foundation
fn Remove(&self, id String) bool
```

##### `ReplaceRoot`

Replaces the whole layout.

```foundation
fn ReplaceRoot(&self, $node Option<own TileNode>) void
```

##### `Root`

Returns a copy of the root node, if any.

```foundation
fn Root(&self) Option<own TileNode>
```

##### `Size`

Counts the tiles.

```foundation
fn Size(&self) i32
```

##### `Split`

Splits a tile to place a new one in a zone of it.

An empty or unknown target splits the whole layout.

```foundation
fn Split(&self, target String, id String, zone TileZone) bool
```

##### `Swap`

Exchanges the places of two tiles.

```foundation
fn Swap(&self, first String, second String) bool
```

##### `Tiles`

Returns the tile ids in layout order.

```foundation
fn Tiles(&self) texts.List
```

##### `ToJson`

Writes the layout as JSON; an empty layout is null.

```foundation
fn ToJson(&self) String
```

### `UeventWatch`

A watch on kernel device events; it lasts until Stop.

```foundation
struct UeventWatch
```

#### Methods

##### `Stop`

Removes the watch and releases the udev monitor.

```foundation
fn Stop(self) void
```

### `UpdateConfig`

Holds the update settings of singularity/updates.conf.

```foundation
struct UpdateConfig
```

#### Fields

##### `Backend`

Holds the chosen backend.

```foundation
Backend UpdateBackend
```

##### `AtomicName`

Holds the name shown for the atomic provider.

```foundation
AtomicName String
```

##### `AtomicOnSession`

Tells whether the atomic provider is on the session bus.

```foundation
AtomicOnSession bool
```

##### `AtomicBusName`

Holds the bus name of the atomic provider.

```foundation
AtomicBusName String
```

##### `AtomicObjectPath`

Holds the object path of the atomic provider.

```foundation
AtomicObjectPath String
```

##### `SourcePath`

Holds the file read, or an empty text.

```foundation
SourcePath String
```

### `UtilizationMonitor`

Measures processor, memory, swap, disk and file system use.

```foundation
struct UtilizationMonitor
```

#### Fields

##### `ProcRoot`

Holds a fake root for tests, or an empty text for the machine.

```foundation
ProcRoot String
```

##### `CpuFraction`

Holds the busy share of all cores, or -1.

```foundation
CpuFraction f64
```

##### `MemoryFraction`

Holds the used memory share, or -1.

```foundation
MemoryFraction f64
```

##### `MemoryUsedBytes`

Holds the used memory in bytes.

```foundation
MemoryUsedBytes u64
```

##### `MemoryTotalBytes`

Holds the memory size in bytes.

```foundation
MemoryTotalBytes u64
```

##### `SwapFraction`

Holds the used swap share, or -1 without swap.

```foundation
SwapFraction f64
```

#### Methods

##### `Filesystems`

Reads the size and use of the real file systems in the mount table.
It blocks while each file system answers, so run it seldom, such as
once a minute.

```foundation
fn Filesystems(self) own collections.Queue<CapacityReading>
```

##### `Memory`

Returns what the monitor keeps between polls, so a later poll can
resume from it with ResumeUtilizationMonitor.

```foundation
fn Memory(self) String
```

##### `Poll`

Reads processor, memory and disks; call it every two seconds.
Returns the per core and per disk readings.

```foundation
fn Poll(&self) own UtilizationRows
```

##### `PollAt`

Reads processor, memory and disks at a monotonic time in
microseconds.

```foundation
fn PollAt(&self, now i64) own UtilizationRows
```

##### `RealFilesystem`

Tells whether a mount table entry is a file system worth measuring.

```foundation
fn RealFilesystem(self, kind String, device String, mountPoint String) bool
```

### `UtilizationReading`

Holds how busy one processor core or disk is.

```foundation
struct UtilizationReading
```

#### Fields

##### `Label`

Holds the core or disk name.

```foundation
Label String
```

##### `Kind`

Holds what was measured.

```foundation
Kind SensorKind
```

##### `Fraction`

Holds the busy share from 0 to 1, or -1 before two samples.

```foundation
Fraction f64
```

### `UtilizationRows`

Holds the per core and per disk readings of one poll.

```foundation
struct UtilizationRows
```

#### Fields

##### `PerCpu`

Holds the processor cores.

```foundation
PerCpu own collections.Queue<UtilizationReading>
```

##### `Disks`

Holds the disks.

```foundation
Disks own collections.Queue<UtilizationReading>
```

### `VcpValue`

Holds the current and the largest value of a VCP feature.

```foundation
struct VcpValue
```

#### Fields

##### `Current`

Holds the current value.

```foundation
Current u16
```

##### `Maximum`

Holds the largest value.

```foundation
Maximum u16
```

### `WordList`

Holds an open word list for completion, correction and swipe typing.

```foundation
struct WordList
```

#### Fields

##### `Language`

Holds the language of the list, such as it_IT.

```foundation
Language String
```

#### Methods

##### `Complete`

Returns up to max completions of a prefix, most likely first.

```foundation
fn Complete(self, prefix String, max i32) texts.List
```

##### `Contains`

Tells whether a word is in the list.

```foundation
fn Contains(self, word String) bool
```

##### `Correct`

Returns up to max corrections of a word, most likely first.

```foundation
fn Correct(self, word String, max i32) texts.List
```

##### `Swipe`

Returns up to max words a swipe across the keys may mean.

Points holds x and y pairs of the swipe path.

```foundation
fn Swipe(self, keys [SwipeKey], points [f64], max i32) texts.List
```

##### `SwipePath`

Decodes a variable-length gesture recorded as consecutive x and y values.

```foundation
fn SwipePath(self, $layout own collections.Queue<SwipeKey>, $path own collections.Queue<f64>, max i32) texts.List
```

## Enums

### `AutostartKind`

Names where an autostart entry comes from.

```foundation
enum AutostartKind
```

#### Variants

##### `User`

Lives in the user autostart directory.

```foundation
User
```

##### `Prefix`

Lives in the /opt/local prefix.

```foundation
Prefix
```

##### `System`

Lives in a system directory.

```foundation
System
```

### `EncryptionState`

Names whether the disk holding the system or home is encrypted.

```foundation
enum EncryptionState
```

#### Variants

##### `Unknown`

Not known.

```foundation
Unknown
```

##### `Encrypted`

Encrypted.

```foundation
Encrypted
```

##### `NotEncrypted`

Not encrypted.

```foundation
NotEncrypted
```

### `FanMode`

Tells who drives a fan.

```foundation
enum FanMode
```

#### Variants

##### `Unknown`

Is not known.

```foundation
Unknown
```

##### `FullSpeed`

Spins at full speed.

```foundation
FullSpeed
```

##### `Manual`

Follows a manual duty.

```foundation
Manual
```

##### `Automatic`

Follows the firmware.

```foundation
Automatic
```

### `FirewallProfile`

Names where the firewall puts this machine.

```foundation
enum FirewallProfile
```

#### Methods

##### `Id`

Returns the profile id.

```foundation
fn Id(self) String
```

#### Variants

##### `Home`

Trusts the network.

```foundation
Home
```

##### `Public`

Distrusts the network.

```foundation
Public
```

##### `Other`

Uses a zone the desktop does not name.

```foundation
Other
```

### `JournalError`

Tells why the journal could not be read.

```foundation
enum JournalError
```

#### Variants

##### `NotAvailable`

Found no journal.

```foundation
NotAvailable
```

##### `Failed`

Failed with a message.

```foundation
Failed(String)
```

### `LineChangeKind`

Names what happened to a run of lines.

```foundation
enum LineChangeKind
```

#### Variants

##### `Added`

New lines.

```foundation
Added
```

##### `Modified`

Lines replaced by others.

```foundation
Modified
```

##### `Deleted`

Lines removed.

```foundation
Deleted
```

### `QuickUnlockKind`

Names the quick unlock in use.

```foundation
enum QuickUnlockKind
```

#### Variants

##### `None`

Uses only the full passphrase.

```foundation
None
```

##### `Pin`

Unlocks with a short PIN.

```foundation
Pin
```

##### `Pattern`

Unlocks with a drawn pattern.

```foundation
Pattern
```

### `QuickUnlockResult`

Tells how a quick unlock request ended.

```foundation
enum QuickUnlockResult
```

#### Variants

##### `Ok`

Accepted the request.

```foundation
Ok
```

##### `Fail`

Refused the secret.

```foundation
Fail
```

##### `Locked`

Locked quick unlock after too many tries.

```foundation
Locked
```

##### `Blocked`

Blocked quick unlock until the passphrase is used.

```foundation
Blocked
```

##### `Invalid`

Refused an invalid secret.

```foundation
Invalid
```

##### `Unavailable`

Found no quick unlock support.

```foundation
Unavailable
```

### `ResourceAlert`

Names what a resource check found.

```foundation
enum ResourceAlert
```

#### Variants

##### `Quiet`

Nothing to report.

```foundation
Quiet
```

##### `MemoryHigh`

Memory use passed 85 percent.

```foundation
MemoryHigh
```

##### `MemoryCritical`

Memory use passed 95 percent.

```foundation
MemoryCritical
```

##### `ProcessorBusy`

The processor stayed above 90 percent for a minute; compare two
ProcessTimes snapshots taken two seconds apart to name the cause.

```foundation
ProcessorBusy
```

### `SecureBootState`

Names whether Secure Boot guards the start of the system.

```foundation
enum SecureBootState
```

#### Variants

##### `Unknown`

Not known.

```foundation
Unknown
```

##### `Enabled`

On.

```foundation
Enabled
```

##### `Disabled`

Off.

```foundation
Disabled
```

##### `SetupMode`

The firmware waits for keys to be enrolled.

```foundation
SetupMode
```

##### `Unsupported`

The computer does not start through UEFI.

```foundation
Unsupported
```

### `SensorKind`

Names what a sensor measures.

```foundation
enum SensorKind
```

#### Methods

##### `Same`

Tells whether two kinds are the same.

```foundation
fn Same(self, other SensorKind) bool
```

#### Variants

##### `Cpu`

Measures a processor die.

```foundation
Cpu
```

##### `Gpu`

Measures a graphics die.

```foundation
Gpu
```

##### `System`

Measures something not recognised.

```foundation
System
```

##### `Npu`

Measures a neural accelerator.

```foundation
Npu
```

##### `Vpu`

Measures a video engine.

```foundation
Vpu
```

##### `Memory`

Measures memory.

```foundation
Memory
```

##### `Storage`

Measures a drive.

```foundation
Storage
```

##### `Network`

Measures a network adapter.

```foundation
Network
```

##### `Board`

Measures the board.

```foundation
Board
```

### `Severity`

Tells how close a sensor is to the temperature the hardware acts on.

```foundation
enum Severity
```

#### Variants

##### `Normal`

Has plenty of margin.

```foundation
Normal
```

##### `Warm`

Is warm but not yet notable.

```foundation
Warm
```

##### `Hot`

Is close to the limit.

```foundation
Hot
```

##### `Critical`

Is at or past the limit.

```foundation
Critical
```

### `Snap`

Names where a tiled window snaps.

```foundation
enum Snap
```

#### Methods

##### `Code`

Returns the numeric code of the snap, as the compositor reads it.

```foundation
fn Code(self) u32
```

#### Variants

##### `None`

Leaves the window where it is.

```foundation
None
```

##### `Left`

Fills the left half.

```foundation
Left
```

##### `Right`

Fills the right half.

```foundation
Right
```

##### `Top`

Fills the top half.

```foundation
Top
```

##### `Bottom`

Fills the bottom half.

```foundation
Bottom
```

##### `TopLeft`

Fills the top left quarter.

```foundation
TopLeft
```

##### `TopRight`

Fills the top right quarter.

```foundation
TopRight
```

##### `BottomLeft`

Fills the bottom left quarter.

```foundation
BottomLeft
```

##### `BottomRight`

Fills the bottom right quarter.

```foundation
BottomRight
```

##### `Maximize`

Fills the whole area.

```foundation
Maximize
```

### `SunDay`

Tells whether the sun rises and sets on a day.

```foundation
enum SunDay
```

#### Variants

##### `Normal`

Holds a sunrise and a sunset.

```foundation
Normal
```

##### `PolarDay`

Keeps the sun up all day.

```foundation
PolarDay
```

##### `PolarNight`

Keeps the sun down all day.

```foundation
PolarNight
```

### `ThumbnailSize`

Names the thumbnail sizes of the freedesktop cache.

```foundation
enum ThumbnailSize
```

#### Methods

##### `Folder`

Returns the cache folder name.

```foundation
fn Folder(self) String
```

##### `Pixels`

Returns the longest side in pixels.

```foundation
fn Pixels(self) i32
```

#### Variants

##### `Normal`

Up to 128 pixels.

```foundation
Normal
```

##### `Large`

Up to 256 pixels.

```foundation
Large
```

##### `ExtraLarge`

Up to 512 pixels.

```foundation
ExtraLarge
```

##### `Huge`

Up to 1024 pixels.

```foundation
Huge
```

### `TileDirection`

Names a direction to move between tiles.

```foundation
enum TileDirection
```

#### Variants

##### `Left`

Moves to the tile on the left.

```foundation
Left
```

##### `Right`

Moves to the tile on the right.

```foundation
Right
```

##### `Up`

Moves to the tile above.

```foundation
Up
```

##### `Down`

Moves to the tile below.

```foundation
Down
```

### `TileZone`

Names the part of a tile a drop lands on.

```foundation
enum TileZone
```

#### Methods

##### `IsBefore`

Tells whether the new tile goes before the old one.

```foundation
fn IsBefore(self) bool
```

##### `IsHorizontal`

Tells whether the zone splits side by side.

```foundation
fn IsHorizontal(self) bool
```

#### Variants

##### `Left`

Places the new tile on the left.

```foundation
Left
```

##### `Right`

Places the new tile on the right.

```foundation
Right
```

##### `Top`

Places the new tile above.

```foundation
Top
```

##### `Bottom`

Places the new tile below.

```foundation
Bottom
```

##### `Center`

Replaces the tile.

```foundation
Center
```

### `UpdateBackend`

Names the update service the desktop drives.

```foundation
enum UpdateBackend
```

#### Variants

##### `Automatic`

Picks the first service that answers.

```foundation
Automatic
```

##### `PackageKit`

PackageKit.

```foundation
PackageKit
```

##### `Atomic`

An atomic image provider such as the Sinty Desktop one.

```foundation
Atomic
```

##### `Updated`

The updated daemon.

```foundation
Updated
```

##### `Disabled`

No updates.

```foundation
Disabled
```

## Functions

### `AmbientMillidegrees`

Returns room temperature, the floor a heat bar is drawn from.

```foundation
fn AmbientMillidegrees() i32
```

### `ArmCoreName`

Returns the name of an Arm core part, or an empty text.

```foundation
fn ArmCoreName(implementer String, part String) String
```

### `ArmCores`

Sums the Arm cores of a cpuinfo text, such as 4 × Cortex-A53; an empty
text when it lists no core parts.

```foundation
fn ArmCores(cpuinfo String) String
```

### `AudioGraphDump`

Reads PipeWire nodes, clients and links synchronously in pw-dump format.

```foundation
fn AudioGraphDump() Option<String>
```

### `AudioGraphReachable`

Tells whether the PipeWire graph answers.

```foundation
fn AudioGraphReachable() bool
```

### `AudioSetControls`

Sets controls of a PipeWire node by name; returns 0 or a negative errno.

```foundation
fn AudioSetControls(node String, names texts.List, values [f32]) i32
```

### `AutostartConditionMet`

Tells whether an X-GNOME-AutostartCondition holds: if-exists,
unless-exists or a boolean gsettings key.

```foundation
fn AutostartConditionMet(condition String) bool
```

### `AutostartDesktopName`

Returns the desktop name autostart entries are matched against.

```foundation
fn AutostartDesktopName() String
```

### `AutostartEntryLaunches`

Tells whether an autostart entry should launch on a desktop.

System entries must name Singularity in OnlyShowIn; an empty desktop
means XDG_CURRENT_DESKTOP.

```foundation
fn AutostartEntryLaunches(path String, requireOnlyShowIn bool, desktop String) bool
```

### `AutostartHidden`

Tells whether a desktop entry file sets Hidden.

```foundation
fn AutostartHidden(path String) bool
```

### `AutostartWith`

Returns autostart over chosen directories, as tests use.

```foundation
fn AutostartWith(userDirectory String, prefixDirectories texts.List, systemDirectories texts.List) Autostart
```

### `AvailableLocales`

Lists the locales the system can use.

Reads /usr/share/i18n/SUPPORTED, else the locales installed now.

```foundation
fn AvailableLocales() texts.List
```

### `BalancedTileTree`

Builds a layout that splits the tiles in halves, alternating direction.

```foundation
fn BalancedTileTree(ids texts.List, horizontalFirst bool) TileTree
```

### `BaseName`

Returns the last part of a path.

```foundation
fn BaseName(path String) String
```

### `BatteryLevelIcon`

Returns the battery icon of a charge level when the service names none.

```foundation
fn BatteryLevelIcon(percentage f64) String
```

### `BuildFilename`

Joins path elements with single slashes as `g_build_filename` does:
empty elements are skipped, separators where two elements meet collapse
into one, and the leading separators of the first element and the
trailing ones of the last are kept.

```foundation
fn BuildFilename(elements texts.List) String
```

### `BuildFilename2`

Joins two path elements as `g_build_filename` does.

```foundation
fn BuildFilename2(first String, second String) String
```

### `BuildFilename3`

Joins three path elements as `g_build_filename` does.

```foundation
fn BuildFilename3(first String, second String, third String) String
```

### `CameraClientsNow`

Finds the apps whose video streams a link connects to a camera source:
a Video/Source node of the v4l2 or libcamera backend. Names and ids
come from the stream node, completed by its client. Apps that reach a
camera through the camera portal go through PipeWire, which holds the
device itself. Blocks on the PipeWire graph; run it off the UI thread.

```foundation
fn CameraClientsNow() col.Vec<CameraClient>
```

### `CanPreviewImage`

Tells whether a file of a MIME type can be shown as an image preview.

```foundation
fn CanPreviewImage(mime String) bool
```

### `ChargeLimitActive`

Tells whether a battery stops charging at or below the limit.

```foundation
fn ChargeLimitActive(battery BatteryHealth) bool
```

### `ChargeLimitPercent`

Holds the charge end threshold the desktop sets when limiting charge.

```foundation
fn ChargeLimitPercent() i32
```

### `ClampNightLightTemperature`

Keeps a colour temperature inside the night light range.

```foundation
fn ClampNightLightTemperature(kelvin i32) i32
```

### `ClassifySensor`

Names a sensor kind from the chip name and the label of a sensor.

```foundation
fn ClassifySensor(chip String, label String, cpuHint String, gpuHint String) SensorKind
```

### `ClassifyTemperature`

Bands a temperature by the margin left before a limit.

```foundation
fn ClassifyTemperature(millidegrees i32, limitMillidegrees i32) Severity
```

### `CleanFirewallLabel`

Cleans a rule name: no control characters, quotes or backslashes, at
most 64 characters, App when nothing is left.

```foundation
fn CleanFirewallLabel(label String) String
```

### `Collate`

Compares two texts in the order of the current locale.

```foundation
fn Collate(left String, right String) i32
```

### `CollectSockets`

Reads the TCP connections of every process the user may see.

```foundation
fn CollectSockets() own collections.Queue<SocketCounters>
```

### `ColorConfigValue`

Reads singularity/color.conf from the user, system and /etc config
directories; the first readable one wins.

```foundation
fn ColorConfigValue(group String, key String, fallback String) String
```

### `CompareLines`

Compares two texts line by line and returns the changed runs in order.
Large or very different texts come back as one replacement.

```foundation
fn CompareLines(oldText String, newText String) own collections.Queue<LineChange>
```

### `ComputeSunTimes`

Computes sunrise and sunset for a place and a calendar date.

```foundation
fn ComputeSunTimes(latitude f64, longitude f64, year i32, month i32, day i32) SunTimes
```

### `CopyTexts`

Returns a copy of a list of texts.

```foundation
fn CopyTexts(list texts.List) texts.List
```

### `DayOfYear`

Returns the day of the year, from 1, of a calendar date.

```foundation
fn DayOfYear(year i32, month i32, day i32) i32
```

### `DecodeVcpReply`

Decodes a DDC/CI reply to a VCP read; nothing for an invalid reply.

```foundation
fn DecodeVcpReply(reply [11]u8, code u8) Option<VcpValue>
```

### `DefaultAutostartSystemDirectories`

Lists the autostart directories of the system configuration, leaving out
the prefix one.

```foundation
fn DefaultAutostartSystemDirectories() texts.List
```

### `DefaultUpdateConfig`

Returns the update settings with nothing read.

```foundation
fn DefaultUpdateConfig() UpdateConfig
```

### `DirectoryNames`

Lists the names in a directory, unsorted; empty when it cannot be read.

```foundation
fn DirectoryNames(directory String) texts.List
```

### `Disk`

Returns the disk size, such as 512.1 GB, or Unknown.

```foundation
fn Disk() String
```

### `DisksFromSys`

Sums the size in bytes of the fixed disks under a /sys/block directory.

```foundation
fn DisksFromSys(block String) i64
```

### `DisplayKey`

Returns the key a display is remembered by: vendor, model and serial,
else the connector.

```foundation
fn DisplayKey(vendor String, model String, serial String, connector String) String
```

### `EdidFactsForConnector`

Reads the facts of the display on a DRM connector such as card1-eDP-1.

```foundation
fn EdidFactsForConnector(drmName String) EdidFacts
```

### `EffectiveKeyboardLayout`

Returns the keyboard layout in use and its variant, as Before and After.

Takes the layout the user chose in settings when not empty, then
XKB_DEFAULT_LAYOUT, then the vconsole configuration, then the first
layout that suits LANG.

```foundation
fn EffectiveKeyboardLayout(chosenLayout String, chosenVariant String) texts.Halves
```

### `EncodeGetVcp`

Encodes the DDC/CI request that reads a VCP feature.

```foundation
fn EncodeGetVcp(code u8) [11]u8
```

### `EncodeSetVcp`

Encodes the DDC/CI request that sets a VCP feature.

```foundation
fn EncodeSetVcp(code u8, value u16) [11]u8
```

### `EnsureDirectory`

Creates a directory and its parents; tells whether it exists after.

```foundation
fn EnsureDirectory(path String) bool
```

### `ErrnoText`

Describes a negative errno result of a system call.

```foundation
fn ErrnoText(code i32) String
```

### `EvaluateHotCorner`

Evaluates the pointer position against the hot corners of an edge.

A negative last position means the pointer was not seen before.

```foundation
fn EvaluateHotCorner(setup HotCornerSetup, x f64, lastX f64) HotCornerHit
```

### `FallbackLimit`

Returns the limit assumed for a kind of sensor that reports none.

```foundation
fn FallbackLimit(kind SensorKind) i32
```

### `FindFreeCell`

Walks down the grid, then to the next column, until a free cell.

The walk gives up after 4096 steps and returns the cell it reached.

```foundation
fn FindFreeCell(start GridCell, originY i32, grid i32, bottomLimit i32, taken fn(i32, i32) bool) GridCell
```

### `FindKeyboardBacklight`

Finds the keyboard backlight of a leds directory such as
/sys/class/leds.

```foundation
fn FindKeyboardBacklight(directory String) Option<KeyboardBacklight>
```

### `FindProgram`

Finds a program on PATH, or returns an empty text.

```foundation
fn FindProgram(program String) String
```

### `FindSingularityProgram`

Finds a Singularity program: on PATH, beside this program, then in the
places Singularity installs to; returns an empty text when missing.

```foundation
fn FindSingularityProgram(name String) String
```

### `FirewallConfigValue`

Returns a value of [Firewall] in singularity/firewall.conf from the
system config directories and /etc, or a fallback.

```foundation
fn FirewallConfigValue(key String, fallback String) String
```

### `FirewallPortNumber`

Returns a port range as firewalld writes it, such as 22 or 6000-6010.

```foundation
fn FirewallPortNumber(range PortRange) String
```

### `FirewallPortSpec`

Returns the ports in the form the Sinty Desktop firewall takes, comma separated
and normalized; invalid ports are left out.

```foundation
fn FirewallPortSpec(ports texts.List) String
```

### `Firmware`

Returns the firmware version.

```foundation
fn Firmware() String
```

### `FormatsValue`

Returns the LC_TIME value of locale settings, else LANG.

```foundation
fn FormatsValue(settings texts.List) String
```

### `GpuFromCompatible`

Names a SoC GPU from its device tree compatible strings, or an empty
text.

```foundation
fn GpuFromCompatible(compatible texts.List) String
```

### `Graphics`

Names the graphics of the machine.

```foundation
fn Graphics() String
```

### `GraphicsFromDrm`

Names the graphics a /sys/class/drm directory shows.

```foundation
fn GraphicsFromDrm(drm String) String
```

### `GridSnap`

Snaps a coordinate to the nearest grid cell at or after the origin.

```foundation
fn GridSnap(value f64, origin i32, grid i32) i32
```

### `HapticKey`

Gives the short tap of a key press when the motor exists and taps are on.

```foundation
fn HapticKey(enabled bool) void
```

### `HapticPulse`

Vibrates for a time in milliseconds with a strength from 0 to 65535.

```foundation
fn HapticPulse(milliseconds u32, strength u16) void
```

### `HapticsAvailable`

Tells whether the device has a vibration motor.

```foundation
fn HapticsAvailable() bool
```

### `HardwareModel`

Returns the machine model from DMI or the device tree.

```foundation
fn HardwareModel() String
```

### `HardwareModelFrom`

Returns the machine model from a DMI file, else a device tree file.

```foundation
fn HardwareModelFrom(dmiPath String, treePath String) String
```

### `HsvToHex`

Formats hue, saturation and value as a #rrggbb color.

```foundation
fn HsvToHex(hue f64, saturation f64, value f64) String
```

### `HsvToRgb`

Converts hue, saturation and value to red, green and blue.

```foundation
fn HsvToRgb(hue f64, saturation f64, value f64) Rgb
```

### `ImportColorProfile`

Copies ICC data into the user profile directory under a file name
ending in .icc or .icm; returns the new path, or nothing when the data is
not a display profile or cannot be written.

```foundation
fn ImportColorProfile(source String) Option<ColorProfile>
```

### `InputSources`

Lists the keyboard layouts of the installed XKB rules, by name.

The list is empty when no evdev.lst is installed.

```foundation
fn InputSources() own collections.List<InputSource>
```

### `IsDisplayProfile`

Tells whether ICC data is a display profile: an acsp file of class mntr.

```foundation
fn IsDisplayProfile(data bytes.Bytes) bool
```

### `IsNightAt`

Tells whether a minute of the day falls in a night from one minute to
another, which may wrap past midnight.

```foundation
fn IsNightAt(from i32, to i32, now i32) bool
```

### `IsObjectPath`

Tells whether a text is a valid D-Bus object path.

```foundation
fn IsObjectPath(path String) bool
```

### `IsSintyOs`

Tells whether this machine runs Sinty OS, as /etc/os-release says.

```foundation
fn IsSintyOs() bool
```

### `IsSintyOsRelease`

Tells whether an os-release text names Sinty OS.

```foundation
fn IsSintyOsRelease(contents String) bool
```

### `JournalAvailable`

Tells whether a journal directory, or the system journal, is readable.

```foundation
fn JournalAvailable(directory String) bool
```

### `JournalBoots`

Lists the boots of a journal directory, or of the system journal.

```foundation
fn JournalBoots(directory String) Result<own collections.Queue<JournalBoot>, JournalError>
```

### `JournalQuery`

Reads a journal directory, or the system journal for an empty one.

Keeps entries up to a priority, of a boot and a unit when not empty,
and at most limit of them, newest last.

```foundation
fn JournalQuery(directory String, boot String, maxPriority i32, unit String, limit usize) Result<own collections.Queue<JournalEntry>, JournalError>
```

### `Kernel`

Returns the kernel version, as SIX reports it when it runs.

```foundation
fn Kernel() String
```

### `KernelBase`

Returns the base kernel SIX runs on, or an empty text.

```foundation
fn KernelBase() String
```

### `KernelLog`

Reads the kernel log ring.

```foundation
fn KernelLog() Result<own collections.Queue<JournalEntry>, JournalError>
```

### `KeyboardLayoutsFor`

Returns the keyboard layouts that suit a locale such as it_IT.UTF-8.

The list ends with us, the layout every keyboard can fall back to.

```foundation
fn KeyboardLayoutsFor(locale String) texts.List
```

### `LangValue`

Returns the LANG value of locale settings, or an empty text.

```foundation
fn LangValue(settings texts.List) String
```

### `LayoutShortNames`

Reads the short layout names of the installed XKB rules.

```foundation
fn LayoutShortNames() TextMap
```

### `LinuxCompatibility`

Returns the Linux version SIX is compatible with, or an empty text.

```foundation
fn LinuxCompatibility() String
```

### `LoadUpdateConfig`

Reads singularity/updates.conf from the system config directories and
/etc, the first one found winning.

```foundation
fn LoadUpdateConfig() UpdateConfig
```

### `LocalSunTimesFor`

Returns the local sunrise and sunset of a calendar date.

```foundation
fn LocalSunTimesFor(latitude f64, longitude f64, year i32, month i32, day i32) LocalSunTimes
```

### `LocalTimezoneId`

Returns the identifier of the local time zone, such as Europe/Rome.

Reads TZ, then the /etc/localtime link, then /etc/timezone; returns an
empty text when none names a zone.

```foundation
fn LocalTimezoneId() String
```

### `Memory`

Returns the installed memory, such as 15.5 GiB.

```foundation
fn Memory() String
```

### `MemoryFrom`

Returns the installed memory a meminfo file reports.

```foundation
fn MemoryFrom(path String) String
```

### `MemoryKilobytes`

Reads the total and available memory of a meminfo text in kilobytes.

```foundation
fn MemoryKilobytes(meminfo String) [2]i64
```

### `MergeLocale`

Merges locale settings such as LANG=it_IT.UTF-8 into the current ones.

A new setting replaces the current one of the same variable.

```foundation
fn MergeLocale(settings texts.List, current texts.List) texts.List
```

### `MicrophoneClientsFromGraph`

Finds the apps whose audio streams a link connects to a microphone: an
Audio/Source node read by a stream that is not a monitor. Names and ids
come from the stream node, completed by its client. Blocks on the
PipeWire graph; run it off the UI thread.

```foundation
fn MicrophoneClientsFromGraph() col.Vec<CameraClient>
```

### `MicrophoneClientsMerge`

Adds the graph clients that the local list does not already name.

```foundation
fn MicrophoneClientsMerge(local col.Vec<CameraClient>, localIds texts.List, graph col.Vec<CameraClient>) col.Vec<CameraClient>
```

### `MonotonicMicroseconds`

Returns the monotonic clock in microseconds.

```foundation
fn MonotonicMicroseconds() i64
```

### `NewAutostart`

Returns autostart over the user directory and the system ones.

```foundation
fn NewAutostart() Autostart
```

### `NewDrmFdIndex`

Returns an empty DRM descriptor index.

```foundation
fn NewDrmFdIndex() DrmFdIndex
```

### `NewDurableFile`

Returns a file written in the background with the given permissions.

```foundation
fn NewDurableFile(path String, mode i32) DurableFile
```

### `NewPrivateDurableFile`

Returns a file written in the background, readable only by its owner.

```foundation
fn NewPrivateDurableFile(path String) DurableFile
```

### `NewProcessGpuUsage`

Starts measuring processes under a proc directory.

```foundation
fn NewProcessGpuUsage(procRoot String) own ProcessGpuUsage
```

### `NewProcessNetworkUsage`

Starts measuring process network rates.

```foundation
fn NewProcessNetworkUsage() ProcessNetworkUsage
```

### `NewResourceMonitor`

Starts a resource monitor.

```foundation
fn NewResourceMonitor() ResourceMonitor
```

### `NewSensorMonitor`

Returns a sensor monitor that reads the real machine.

```foundation
fn NewSensorMonitor() own SensorMonitor
```

### `NewSensorReading`

Makes a reading; a limit of 0 means the hardware reported none.

```foundation
fn NewSensorReading(label String, millidegrees i32, kind SensorKind, limitMillidegrees i32, isLabelled bool) SensorReading
```

### `NewTextMap`

Returns an empty map.

```foundation
fn NewTextMap() TextMap
```

### `NewTileTree`

Returns an empty layout.

```foundation
fn NewTileTree() TileTree
```

### `NewUtilizationMonitor`

Starts measuring the machine, or a fake root for tests.

```foundation
fn NewUtilizationMonitor(procRoot String) own UtilizationMonitor
```

### `NextLayout`

Returns the layout after the active one in a list of layout ids.

```foundation
fn NextLayout(configured texts.List, active String) String
```

### `NightLightStep`

Returns the temperature shown a fraction of the way between two, as a
transition draws it.

```foundation
fn NightLightStep(start i32, target i32, progress f64) i32
```

### `NightLightTemperatureDefault`

Returns the colour temperature night light starts with.

```foundation
fn NightLightTemperatureDefault() i32
```

### `NightLightTemperatureMax`

Returns the neutral colour temperature, where night light is off.

```foundation
fn NightLightTemperatureMax() i32
```

### `NightLightTemperatureMin`

Returns the warmest colour temperature night light goes to, in kelvin.

```foundation
fn NightLightTemperatureMin() i32
```

### `NormalMarginMillidegrees`

Returns the margin at or above which a sensor is unremarkable.

```foundation
fn NormalMarginMillidegrees() i32
```

### `NormalizeInstalledLocales`

Names installed locales the way locale settings spell them.

```foundation
fn NormalizeInstalledLocales(names texts.List) texts.List
```

### `OfferClipboard`

Offers data on the clipboard for the whole process, replacing the
offer made before, until another program takes the clipboard.

```foundation
fn OfferClipboard(data bytes.Bytes, mimeTypes texts.List, primary bool) Result<bool, String>
```

### `OpenSealedLog`

Opens the writer of a component, or nothing when the component is
neither built in nor listed in the dictionary.

```foundation
fn OpenSealedLog(component String) Option<SealedLogWriter>
```

### `OpenSealedLogAt`

Opens the writer of a component against a given dictionary and socket.

```foundation
fn OpenSealedLogAt(component String, dictionary String, socket String) Option<SealedLogWriter>
```

### `OpenWordList`

Opens the word list of a locale tag, if one is installed.

```foundation
fn OpenWordList(tag String) Option<WordList>
```

### `OsName`

Returns the name of the operating system.

```foundation
fn OsName() String
```

### `OsReleaseValue`

Returns a value of /etc/os-release, or an empty text.

```foundation
fn OsReleaseValue(key String) String
```

### `OsReleaseValueIn`

Returns a value of an os-release text without quotes, or an empty text.

```foundation
fn OsReleaseValueIn(contents String, key String) String
```

### `OwnsClipboardOffer`

Tells whether the process offer still owns the clipboard.

```foundation
fn OwnsClipboardOffer() bool
```

### `ParentPath`

Returns the directory part of a path, or an empty text.

```foundation
fn ParentPath(path String) String
```

### `ParseClockMinutes`

Parses an HH:MM time into minutes after midnight, or a fallback.

```foundation
fn ParseClockMinutes(clock String, fallback i32) i32
```

### `ParseEdid`

Reads the facts out of an EDID block.

```foundation
fn ParseEdid(data bytes.Bytes) EdidFacts
```

### `ParseFdinfoBytes`

Parses an fdinfo memory value such as "1024 KiB" into bytes.

```foundation
fn ParseFdinfoBytes(value String) i64
```

### `ParseFirewallPort`

Parses a port such as 22/tcp or 6000-6010/udp.

```foundation
fn ParseFirewallPort(port String) Option<PortRange>
```

### `ParseInputSources`

Reads the layouts and variants of an evdev.lst rules list.

```foundation
fn ParseInputSources(contents String) own collections.List<InputSource>
```

### `ParseIso6709`

Reads ISO 6709 coordinates such as +4154+01229, as zone.tab writes them.

```foundation
fn ParseIso6709(value String) Option<Coordinates>
```

### `ParseLayoutShortNames`

Reads the short names of the layouts in an evdev.xml rules file.

```foundation
fn ParseLayoutShortNames(contents String) TextMap
```

### `ParseNvidiaCsv`

Parses nvidia-smi CSV lines of name, temperature, fan, power, load,
used and total memory in MiB.

```foundation
fn ParseNvidiaCsv(csv String) own collections.Queue<NvidiaSample>
```

### `ParseSupportedLocales`

Reads the locales of a SUPPORTED list, one per line before a space.

```foundation
fn ParseSupportedLocales(contents String) texts.List
```

### `PrefixAutostartDirectory`

Returns the autostart directory of software installed under /opt/local.

```foundation
fn PrefixAutostartDirectory() String
```

### `ProcessCommandLine`

Returns the command line of a process with its arguments joined by
spaces, or empty when the process is gone.

```foundation
fn ProcessCommandLine(pid i32) String
```

### `ProcessTimes`

Reads the processor ticks of every process under a proc directory,
keyed by pid, a tab and the process name.

```foundation
fn ProcessTimes(proc String) TextMap
```

### `Processor`

Returns the processor name.

```foundation
fn Processor() String
```

### `ProcessorFrom`

Returns the processor name from a cpuinfo file, else the SoC name and
the Arm cores it lists.

```foundation
fn ProcessorFrom(cpuinfoPath String, socPath String) String
```

### `ProcessorTicks`

Reads the busy and idle ticks of the first line of /proc/stat.

```foundation
fn ProcessorTicks(stat String) [2]i64
```

### `ProfileDirectories`

Lists the places color profiles are searched, the user one first.

```foundation
fn ProfileDirectories() texts.List
```

### `ProfileTitle`

Returns the description of an ICC profile, or the fallback.

```foundation
fn ProfileTitle(data bytes.Bytes, fallback String) String
```

### `PseudoFilesystem`

Tells whether a file system type holds no files of the user.

```foundation
fn PseudoFilesystem(kind String) bool
```

### `QueryNvidia`

Samples the NVIDIA boards through NVML, or nothing when it cannot.

```foundation
fn QueryNvidia() Option<own collections.Queue<NvidiaSample>>
```

### `QuickUnlockAvailable`

Tells whether the device supports quick unlock.

```foundation
fn QuickUnlockAvailable() bool
```

### `QuickUnlockClear`

Removes the quick unlock secret; the full PIN proves the owner.

```foundation
fn QuickUnlockClear(pin String) QuickUnlockResult
```

### `QuickUnlockKindNow`

Returns the quick unlock kind set up.

```foundation
fn QuickUnlockKindNow() QuickUnlockKind
```

### `QuickUnlockLockdown`

Turns quick unlock off until the passphrase is used.

```foundation
fn QuickUnlockLockdown() bool
```

### `QuickUnlockSet`

Sets a quick unlock secret; the full PIN proves the owner.

The call blocks while the device checks the PIN.

```foundation
fn QuickUnlockSet(pin String, kind QuickUnlockKind, secret String) QuickUnlockResult
```

### `QuickUnlockVerify`

Checks a quick unlock secret.

```foundation
fn QuickUnlockVerify(secret String) QuickUnlockResult
```

### `ReadBattery`

Reads one battery from its sysfs directory.

```foundation
fn ReadBattery(name String, path String) BatteryHealth
```

### `ReadColorProfile`

Reads a display profile file; nothing when it is not one.

```foundation
fn ReadColorProfile(path String, user bool) Option<ColorProfile>
```

### `ReadDeviceSecurity`

Returns the security of the computer, as seen from root, an empty text
for the real system; home is the home directory of the user.

```foundation
fn ReadDeviceSecurity(root String, home String) DeviceSecurity
```

### `ReadUpdateConfig`

Reads update settings from a file; none when it cannot be read.

```foundation
fn ReadUpdateConfig(path String) Option<UpdateConfig>
```

### `ReleaseClipboardOffer`

Ends the process offer.

```foundation
fn ReleaseClipboardOffer() void
```

### `ResolveWordList`

Finds the word list file for a locale tag such as it-IT or it_IT.UTF-8.

```foundation
fn ResolveWordList(tag String) String
```

### `ResourceCheckSeconds`

Returns the seconds between resource checks.

```foundation
fn ResourceCheckSeconds() u32
```

### `ResourceCooldownMicroseconds`

Returns how long an alert stays quiet before it may show again.

```foundation
fn ResourceCooldownMicroseconds() i64
```

### `ResumeUtilizationMonitor`

Returns a monitor that continues from what Memory returned, so the next
poll measures against the previous one.

```foundation
fn ResumeUtilizationMonitor(procRoot String, memory String) own UtilizationMonitor
```

### `RgbToHsv`

Converts red, green and blue to hue, saturation and value.

```foundation
fn RgbToHsv(red f64, green f64, blue f64) Hsv
```

### `SameSensor`

Tells whether two sensor names differ only in case and separators.

```foundation
fn SameSensor(left String, right String) bool
```

### `ScanBatteries`

Lists the system batteries of a power_supply directory in name order,
leaving out device batteries such as those of a mouse.

```foundation
fn ScanBatteries(root String) own collections.Queue<BatteryHealth>
```

### `ScanColorProfiles`

Lists the display profiles in some directories, the first one being the
user's, sorted by title.

```foundation
fn ScanColorProfiles(directories texts.List) own collections.Queue<ColorProfile>
```

### `SealedEventCode`

Returns the code of an event for a family, or -1 when it has none.

```foundation
fn SealedEventCode(family String, event String) i32
```

### `SealedLog`

Reads the sealed log of an Atom Loops machine for a number of boots.

```foundation
fn SealedLog(key String, ring String, cold String, dictionary String, boots u32) Result<own collections.Queue<JournalEntry>, JournalError>
```

### `SealedLogDictionary`

Returns the dictionary that maps component names to numbers.

```foundation
fn SealedLogDictionary() String
```

### `SealedLogSocket`

Returns the socket the sealed log daemon reads records from.

```foundation
fn SealedLogSocket() String
```

### `SecondsUntilNightBoundary`

Returns the seconds until night light must look again: the next start
or end of the night, or midnight, plus two seconds of slack.

```foundation
fn SecondsUntilNightBoundary(from i32, to i32, now i32, second i32) i32
```

### `SensorIntervalSeconds`

Returns how often a sensor monitor is meant to refresh, in seconds.

```foundation
fn SensorIntervalSeconds() i32
```

### `SetClipboard`

Offers data on the clipboard, or the primary selection, as some types.

```foundation
fn SetClipboard(data bytes.Bytes, mimeTypes texts.List, primary bool) Result<ClipboardHolder, String>
```

### `ShellParseArgv`

Splits a command line into arguments the way g_shell_parse_argv does,
with its quoting, escapes and comments; nothing when the line does not
parse or holds no argument.

```foundation
fn ShellParseArgv(command String) Option<texts.List>
```

### `ShortLayoutLabel`

Returns the upper-case short label of a layout id such as us+intl.

```foundation
fn ShortLayoutLabel(id String, names TextMap) String
```

### `SignalProcess`

Sends a signal to a process; returns whether it was delivered.

```foundation
fn SignalProcess(pid i32, signal i32) bool
```

### `SignalTerminate`

The signal that asks a process to end.

```foundation
fn SignalTerminate() i32
```

### `SnapFor`

Returns where a window snaps when count windows tile the area.

```foundation
fn SnapFor(count i32, index i32) Snap
```

### `SocGpu`

Names the GPU of a SoC from the platform drivers bound under a
directory, or an empty text.

```foundation
fn SocGpu(drivers String) String
```

### `SortColorProfiles`

Sorts profiles by title as people read them.

```foundation
fn SortColorProfiles(&profiles collections.Queue<ColorProfile>) own collections.Queue<ColorProfile>
```

### `SortTexts`

Sorts texts in the order of the current locale.

```foundation
fn SortTexts(list texts.List) texts.List
```

### `SplitLayoutId`

Splits a layout id such as de+nodeadkeys into layout and variant.

```foundation
fn SplitLayoutId(id String) texts.Halves
```

### `SplitLines`

Splits a text in lines, without a last empty line after a final newline.

```foundation
fn SplitLines(value String) texts.List
```

### `SrgbLuminance`

Returns the relative luminance of linear red, green and blue.

```foundation
fn SrgbLuminance(red f64, green f64, blue f64) f64
```

### `ThumbnailFailurePath`

Returns where an app marks that it failed to thumbnail an address.

```foundation
fn ThumbnailFailurePath(app String, uri String) String
```

