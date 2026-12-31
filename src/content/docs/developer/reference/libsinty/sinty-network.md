---
title: sinty.network
description: Public Foundation API of sinty.network, generated from the .fn sources.
sidebar:
  order: 30
---

Generated from the public .fn sources of [libsinty](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30) at commit [`01da1da`](https://github.com/singularityos-lab/libsinty/commit/01da1da51b5cbdf8deb5c7e807a06468daaa4c30), parsed directly from the .fn sources on 2026-12-24. Only exported declarations and their attached // and /// documentation comments are included.

[Browse the package sources](https://github.com/singularityos-lab/libsinty/tree/01da1da51b5cbdf8deb5c7e807a06468daaa4c30/network).

## Types

### `DynamicInternetManager`

Automatic multi-uplink internet manager using DynamicInternetPolicy.

```foundation
struct DynamicInternetManager
```

#### Methods

##### `BackendName`

Returns the active backend name.

```foundation
fn BackendName(self) String
```

##### `Close`

Stops Dynamic Internet and releases the manager state.

```foundation
fn Close(&self) void
```

##### `ConnectChanged`

Connects a listener invoked when status or uplinks change.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `DisconnectChanged`

Disconnects a Changed listener.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Enabled`

Reports whether Dynamic Internet is enabled.

```foundation
fn Enabled(self) bool
```

##### `HasBackend`

Reports whether a backend is currently attached.

```foundation
fn HasBackend(self) bool
```

##### `LastError`

Returns the last error message, if any.

```foundation
fn LastError(self) String
```

##### `PreferredId`

Returns the currently preferred uplink id.

```foundation
fn PreferredId(self) String
```

##### `Refresh`

Triggers an immediate probe if enabled and a backend is attached.

```foundation
fn Refresh(&self) void
```

##### `SetActive`

Enables or disables Dynamic Internet monitoring and route switching.

```foundation
fn SetActive(&self, value bool) void
```

##### `SetBackend`

Attaches backend as the active Dynamic Internet backend.

```foundation
fn SetBackend(&self, backend NmDynamicInternetBackend) void
```

##### `SetFallbackBackend`

Attaches backend only if no backend is attached yet.

```foundation
fn SetFallbackBackend(&self, backend NmDynamicInternetBackend) void
```

##### `Status`

Returns the human-readable status label.

```foundation
fn Status(self) String
```

##### `Stop`

Stops polling timers and disconnects backend signals.

```foundation
fn Stop(&self) void
```

##### `Uplinks`

Returns the latest measured uplink snapshot.

```foundation
fn Uplinks(self) col.Vec<InternetUplink>
```

### `EthernetPortInfo`

Physical wired Ethernet port descriptor.

```foundation
struct EthernetPortInfo
```

Implements: `col.Cloner<EthernetPortInfo>`.

#### Fields

##### `Iface`

Kernel interface name.

```foundation
Iface String
```

##### `Connected`

Whether the port currently has an activated link.

```foundation
Connected bool
```

##### `Chipset`

PCI or hardware chipset description.

```foundation
Chipset String
```

##### `Capability`

Highest supported link capability (e.g. "2.5 GbE").

```foundation
Capability String
```

#### Methods

##### `Clone`

Returns a deep copy of this EthernetPortInfo.

```foundation
fn Clone(self) EthernetPortInfo
```

##### `MarkConnected`

Updates the link connected flag.

```foundation
fn MarkConnected(&self, value bool) void
```

##### `SetDetails`

Updates probed chipset and capability details.

```foundation
fn SetDetails(&self, chipset String, capability String) void
```

### `InternetUplink`

Measured internet uplink used by DynamicInternetManager.

```foundation
struct InternetUplink
```

Implements: `col.Cloner<InternetUplink>`.

#### Fields

##### `Id`

Stable uplink identifier.

```foundation
Id String
```

##### `InterfaceName`

Kernel interface name.

```foundation
InterfaceName String
```

##### `DisplayName`

Human-readable display label.

```foundation
DisplayName String
```

##### `Kind`

Uplink medium kind.

```foundation
Kind InternetUplinkKind
```

##### `Primary`

Whether this uplink currently holds the default route.

```foundation
Primary bool
```

##### `Reachable`

Whether the uplink passed reachability probing.

```foundation
Reachable bool
```

##### `Captive`

Whether a captive portal was detected.

```foundation
Captive bool
```

##### `Metered`

Whether the uplink is metered.

```foundation
Metered bool
```

##### `LatencyMs`

Smoothed latency in milliseconds (-1 when unreachable).

```foundation
LatencyMs i32
```

##### `LossPercent`

Estimated packet loss percentage (0..100).

```foundation
LossPercent i32
```

##### `Score`

Policy score for uplink selection.

```foundation
Score i32
```

##### `Successes`

Consecutive successful probe count.

```foundation
Successes i32
```

##### `Failures`

Consecutive failed probe count.

```foundation
Failures i32
```

#### Methods

##### `Clone`

Returns a deep copy of this uplink.

```foundation
fn Clone(self) InternetUplink
```

### `NetworkManagerWrapper`

High-level NetworkManager controller for Wi-Fi, Ethernet, VPN, hotspot,
sharing and Dynamic Internet.

```foundation
struct NetworkManagerWrapper
```

#### Fields

##### `DynamicInternet`

Dynamic Internet manager owned by this wrapper.

```foundation
DynamicInternet DynamicInternetManager
```

#### Methods

##### `AccessPoints`

Returns all discovered Wi-Fi access points across wireless devices.

```foundation
fn AccessPoints(self) col.Vec<NmAccessPoint>
```

##### `ActivateSavedWifi`

Activates a saved Wi-Fi connection for ssid on the best available device.

```foundation
fn ActivateSavedWifi(self, ssid String, ap Option<NmAccessPoint>) bool
```

##### `ActivateVpn`

Disables autoconnect on other active VPNs, disconnects them, then
activates conn.

```foundation
fn ActivateVpn(self, conn NmConnection, $done fn() void) void
```

##### `ActiveDevice`

Returns device info for the active device carrying conn, or None.

```foundation
fn ActiveDevice(self, conn NmConnection) Option<NmDeviceInfo>
```

##### `ActiveWifiSsid`

Returns the SSID active on the primary wireless device, or None.

```foundation
fn ActiveWifiSsid(self) Option<String>
```

##### `AddOpenvpn`

Adds a manually configured OpenVPN connection.

```foundation
fn AddOpenvpn(self, name String, gateway String, username String, password String, caPath String, $done fn(bool) void) void
```

##### `AddWireguard`

Adds a manually configured WireGuard connection.

```foundation
fn AddWireguard(self, name String, privateKey String, address String, dns String, peerPublicKey String, endpoint String, allowedIps String, presharedKey String, $done fn(bool) void) void
```

##### `Close`

Releases underlying NetworkManager client and Dynamic Internet timers.

```foundation
fn Close(&self) void
```

##### `ConnectAccessPointsChanged`

Connects a listener for AccessPointsChanged.

```foundation
fn ConnectAccessPointsChanged(self, $handler fn() void) i32
```

##### `ConnectEthernetPortsChanged`

Connects a listener for EthernetPortsChanged.

```foundation
fn ConnectEthernetPortsChanged(self, $handler fn() void) i32
```

##### `ConnectHotspotStateChanged`

Connects a listener for HotspotStateChanged.

```foundation
fn ConnectHotspotStateChanged(self, $handler fn() void) i32
```

##### `ConnectSharingActionResult`

Connects a listener for SharingActionResult(success, message).

```foundation
fn ConnectSharingActionResult(self, $handler fn(bool, String) void) i32
```

##### `ConnectStateChanged`

Connects a listener for StateChanged.

```foundation
fn ConnectStateChanged(self, $handler fn() void) i32
```

##### `ConnectToAp`

Connects to a Wi-Fi access point with an optional password.

```foundation
fn ConnectToAp(self, ap NmAccessPoint, password String) void
```

##### `ConnectVpnActionResult`

Connects a listener for VpnActionResult(success, message).

```foundation
fn ConnectVpnActionResult(self, $handler fn(bool, String) void) i32
```

##### `ConnectVpnConnectionsChanged`

Connects a listener for VpnConnectionsChanged.

```foundation
fn ConnectVpnConnectionsChanged(self, $handler fn() void) i32
```

##### `ConnectVpnStateChanged`

Connects a listener for VpnStateChanged.

```foundation
fn ConnectVpnStateChanged(self, $handler fn() void) i32
```

##### `ConnectWifiConnectionsChanged`

Connects a listener for WifiConnectionsChanged.

```foundation
fn ConnectWifiConnectionsChanged(self, $handler fn() void) i32
```

##### `DeactivateConnection`

Disables autoconnect and disconnects a VPN connection.

```foundation
fn DeactivateConnection(self, conn NmConnection, $done fn() void) void
```

##### `DeleteVpn`

Disconnects and deletes a VPN connection profile.

```foundation
fn DeleteVpn(self, conn NmConnection, $done fn() void) void
```

##### `DisconnectAccessPointsChanged`

Disconnects an AccessPointsChanged listener.

```foundation
fn DisconnectAccessPointsChanged(self, id i32) void
```

##### `DisconnectConnection`

Disconnects all active instances of conn; done gets true on success.

```foundation
fn DisconnectConnection(self, conn NmConnection, $done fn(bool) void) void
```

##### `DisconnectEthernetPortsChanged`

Disconnects an EthernetPortsChanged listener.

```foundation
fn DisconnectEthernetPortsChanged(self, id i32) void
```

##### `DisconnectHotspotStateChanged`

Disconnects a HotspotStateChanged listener.

```foundation
fn DisconnectHotspotStateChanged(self, id i32) void
```

##### `DisconnectSharingActionResult`

Disconnects a SharingActionResult listener.

```foundation
fn DisconnectSharingActionResult(self, id i32) void
```

##### `DisconnectStateChanged`

Disconnects a StateChanged listener.

```foundation
fn DisconnectStateChanged(self, id i32) void
```

##### `DisconnectVpnActionResult`

Disconnects a VpnActionResult listener.

```foundation
fn DisconnectVpnActionResult(self, id i32) void
```

##### `DisconnectVpnConnectionsChanged`

Disconnects a VpnConnectionsChanged listener.

```foundation
fn DisconnectVpnConnectionsChanged(self, id i32) void
```

##### `DisconnectVpnStateChanged`

Disconnects a VpnStateChanged listener.

```foundation
fn DisconnectVpnStateChanged(self, id i32) void
```

##### `DisconnectWifiConnectionsChanged`

Disconnects a WifiConnectionsChanged listener.

```foundation
fn DisconnectWifiConnectionsChanged(self, id i32) void
```

##### `EthernetPorts`

Lists all discovered wired Ethernet ports with probed chipset/capability.

```foundation
fn EthernetPorts(self) col.Vec<EthernetPortInfo>
```

##### `EthernetSharingActive`

Reports whether Ethernet internet sharing is currently active.

```foundation
fn EthernetSharingActive(self) bool
```

##### `ForgetConnection`

Disconnects and deletes conn; done gets true on success.

```foundation
fn ForgetConnection(self, conn NmConnection, $done fn(bool) void) void
```

##### `HasEthernet`

Reports whether at least one Ethernet device is present.

```foundation
fn HasEthernet(self) bool
```

##### `HasSavedWifi`

Reports whether a saved non-hotspot Wi-Fi profile exists for ssid.

```foundation
fn HasSavedWifi(self, ssid String) bool
```

##### `HasWifi`

Reports whether at least one Wi-Fi device is present.

```foundation
fn HasWifi(self) bool
```

##### `HotspotNeedsDisconnect`

Reports whether starting a hotspot will disconnect the upstream Wi-Fi.

```foundation
fn HotspotNeedsDisconnect(self) bool
```

##### `ImportVpn`

Imports a .nmconnection, WireGuard .conf or OpenVPN .ovpn file.

```foundation
fn ImportVpn(self, filePath String, $done fn(bool) void) void
```

##### `IsAirplaneMode`

Reports whether both Wi-Fi and WWAN radios are disabled.

```foundation
fn IsAirplaneMode(self) bool
```

##### `IsWifiConnected`

Reports whether any wireless device is currently connected to ssid.

```foundation
fn IsWifiConnected(self, ssid String) bool
```

##### `IsWiredConnected`

Reports whether a wired Ethernet device is activated.

```foundation
fn IsWiredConnected(self) bool
```

##### `RequestScan`

Requests a Wi-Fi scan on all discovered wireless devices.

```foundation
fn RequestScan(self) void
```

##### `SaveIpv4`

Commits IPv4 settings and reconnects if active; done gets "" or error.

```foundation
fn SaveIpv4(self, conn NmConnection, manual bool, address String, gateway String, dns texts.List, onlyDns bool, autoconnect bool, $done fn(String) void) void
```

##### `SaveNetworkKind`

Commits home/metered network classification; done gets "" or error.

```foundation
fn SaveNetworkKind(self, conn NmConnection, home bool, metered bool, $done fn(String) void) void
```

##### `SavedWifiConnection`

Finds a saved non-hotspot Wi-Fi connection matching ssid.

```foundation
fn SavedWifiConnection(self, ssid String) Option<NmConnection>
```

##### `SavedWifiConnections`

Returns all saved non-hotspot Wi-Fi connection profiles.

```foundation
fn SavedWifiConnections(self) col.Vec<NmConnection>
```

##### `SetDynamicInternetEnabled`

Enables or disables Dynamic Internet and persists the GSettings flag.

```foundation
fn SetDynamicInternetEnabled(self, enabled bool) void
```

##### `StartEthernetSharing`

Starts Ethernet internet sharing on a spare wired port.

```foundation
fn StartEthernetSharing(self) void
```

##### `StartWifiHotspot`

Starts a Wi-Fi AP hotspot on a free or primary wireless device.

```foundation
fn StartWifiHotspot(self, ssid String, password String, wpa3 bool) void
```

##### `StopEthernetSharing`

Stops active Ethernet internet sharing and removes its temporary profile.

```foundation
fn StopEthernetSharing(self) void
```

##### `StopWifiHotspot`

Stops any active Wi-Fi AP hotspot and removes its temporary profile.

```foundation
fn StopWifiHotspot(self) void
```

##### `ToggleAirplaneMode`

Toggles airplane mode by disabling or enabling both Wi-Fi and WWAN.

```foundation
fn ToggleAirplaneMode(self) void
```

##### `ToggleWifi`

Toggles Wi-Fi radio state, coalescing rapid requests in flight.

```foundation
fn ToggleWifi(self) void
```

##### `VpnActive`

Reports whether a VPN tunnel is currently connected.

```foundation
fn VpnActive(self) bool
```

##### `VpnConnections`

Returns all saved VPN and WireGuard connection profiles.

```foundation
fn VpnConnections(self) col.Vec<NmConnection>
```

##### `VpnIcon`

Returns the current VPN status icon name.

```foundation
fn VpnIcon(self) String
```

##### `VpnLinkStateOf`

Returns the current VpnLinkState for conn.

```foundation
fn VpnLinkStateOf(self, conn NmConnection) VpnLinkState
```

##### `VpnName`

Returns the active VPN connection name.

```foundation
fn VpnName(self) String
```

##### `WifiEnabled`

Reports whether Wi-Fi radio is currently enabled.

```foundation
fn WifiEnabled(self) bool
```

##### `WifiHotspotActive`

Reports whether a Wi-Fi AP hotspot is currently active.

```foundation
fn WifiHotspotActive(self) bool
```

##### `WifiIcon`

Returns the current Wi-Fi / network status icon name.

```foundation
fn WifiIcon(self) String
```

##### `WifiIsUpstream`

Reports whether the primary active connection is Wi-Fi.

```foundation
fn WifiIsUpstream(self) bool
```

##### `WifiSsid`

Returns the active Wi-Fi SSID or status text.

```foundation
fn WifiSsid(self) String
```

##### `WiredConnection`

Finds the active or matching saved Ethernet connection for iface.

```foundation
fn WiredConnection(self, iface String) Option<NmConnection>
```

### `NmAccessPoint`

Discovered Wi-Fi access point snapshot.

```foundation
struct NmAccessPoint
```

Implements: `col.Cloner<NmAccessPoint>`.

#### Fields

##### `Path`

D-Bus object path of the access point.

```foundation
Path String
```

##### `Device`

D-Bus object path of the owning wireless device.

```foundation
Device String
```

##### `Ssid`

Decoded SSID name.

```foundation
Ssid String
```

##### `Strength`

Signal strength percentage (0..100).

```foundation
Strength u8
```

##### `Secured`

Whether WPA or RSN security flags are set.

```foundation
Secured bool
```

##### `Frequency`

Channel frequency in MHz.

```foundation
Frequency u32
```

#### Methods

##### `Clone`

Returns a deep copy of this access point.

```foundation
fn Clone(self) NmAccessPoint
```

### `NmClient`

D-Bus NetworkManager client with a local ObjectManager property cache.
Copies share the client; Close ends the subscriptions for every copy.

```foundation
struct NmClient
```

#### Methods

##### `AccessPoint`

Builds an NmAccessPoint snapshot for ap on device, or None.

```foundation
fn AccessPoint(self, ap String, device String) Option<NmAccessPoint>
```

##### `Activate`

Activates a saved connection on optional device and specific object.

```foundation
fn Activate(self, connection String, device String, specific String, $done fn(String) void) void
```

##### `ActiveConnection`

Returns the settings connection object path of an active connection.

```foundation
fn ActiveConnection(self, active String) Option<String>
```

##### `ActiveConnections`

Returns all active connection object paths.

```foundation
fn ActiveConnections(self) texts.List
```

##### `ActiveDevices`

Returns the device object paths bound to an active connection.

```foundation
fn ActiveDevices(self, active String) texts.List
```

##### `ActiveId`

Returns the connection id of an active connection.

```foundation
fn ActiveId(self, active String) String
```

##### `ActiveState`

Returns the numeric NMActiveConnectionState of an active connection.

```foundation
fn ActiveState(self, active String) u32
```

##### `ActiveType`

Returns the connection type of an active connection.

```foundation
fn ActiveType(self, active String) String
```

##### `ActiveUuid`

Returns the connection UUID of an active connection.

```foundation
fn ActiveUuid(self, active String) String
```

##### `AddAndActivate`

Adds and activates a connection from settings; done gets "" or error.

```foundation
fn AddAndActivate(self, settings sinty.Variant, device String, specific String, $done fn(String) void) void
```

##### `AddConnection`

Adds a new saved connection; done gets (path, "") or ("", error).

```foundation
fn AddConnection(self, settings sinty.Variant, $done fn(String, String) void) void
```

##### `ApSsid`

Decodes the SSID of an access point object path.

```foundation
fn ApSsid(self, ap String) String
```

##### `Call`

Calls a D-Bus method on NetworkManager and delivers the reply to done.

```foundation
fn Call(self, path String, iface String, method String, parameters sinty.Variant, $done fn(Option<sinty.Variant>, String) void) void
```

##### `Clone`

Returns a handle referencing the same live NmClient state.

```foundation
fn Clone(self) NmClient
```

##### `Close`

Unsubscribes all D-Bus listeners and releases the cached state.

```foundation
fn Close(&self) void
```

##### `ConnectActiveStateChanged`

Connects a listener for ActiveStateChanged(path, state, reason).

```foundation
fn ConnectActiveStateChanged(self, $handler fn(String, u32, u32) void) i32
```

##### `ConnectConnectionAdded`

Connects a listener for ConnectionAdded(conn).

```foundation
fn ConnectConnectionAdded(self, $handler fn(NmConnection) void) i32
```

##### `ConnectConnectionRemoved`

Connects a listener for ConnectionRemoved(conn).

```foundation
fn ConnectConnectionRemoved(self, $handler fn(NmConnection) void) i32
```

##### `ConnectConnectionUpdated`

Connects a listener for ConnectionUpdated(conn).

```foundation
fn ConnectConnectionUpdated(self, $handler fn(NmConnection) void) i32
```

##### `ConnectObjectAdded`

Connects a listener for ObjectAdded(path).

```foundation
fn ConnectObjectAdded(self, $handler fn(String) void) i32
```

##### `ConnectObjectRemoved`

Connects a listener for ObjectRemoved(path).

```foundation
fn ConnectObjectRemoved(self, $handler fn(String) void) i32
```

##### `ConnectPropertiesChanged`

Connects a listener for PropertiesChanged(path, iface).

```foundation
fn ConnectPropertiesChanged(self, $handler fn(String, String) void) i32
```

##### `ConnectVpnStateChanged`

Connects a listener for VpnStateChanged(path, state, reason).

```foundation
fn ConnectVpnStateChanged(self, $handler fn(String, u32, u32) void) i32
```

##### `Connection`

Looks up a loaded saved connection by object path.

```foundation
fn Connection(self, path String) Option<NmConnection>
```

##### `ConnectionById`

Looks up a loaded saved connection by its human-readable id.

```foundation
fn ConnectionById(self, id String) Option<NmConnection>
```

##### `Connections`

Returns all loaded saved connections sorted by object path.

```foundation
fn Connections(self) col.Vec<NmConnection>
```

##### `Deactivate`

Deactivates an active connection; done gets "" or error.

```foundation
fn Deactivate(self, active String, $done fn(String) void) void
```

##### `DeviceActive`

Returns the active connection path for device, or None.

```foundation
fn DeviceActive(self, device String) Option<String>
```

##### `DeviceByIface`

Finds the device object path whose Interface matches iface.

```foundation
fn DeviceByIface(self, iface String) Option<String>
```

##### `DeviceIface`

Returns the kernel interface name of device.

```foundation
fn DeviceIface(self, device String) String
```

##### `DeviceInfo`

Builds an NmDeviceInfo snapshot for device.

```foundation
fn DeviceInfo(self, device String) NmDeviceInfo
```

##### `DeviceState`

Returns the numeric NMDeviceState of device.

```foundation
fn DeviceState(self, device String) u32
```

##### `DeviceType`

Returns the numeric NMDeviceType of device.

```foundation
fn DeviceType(self, device String) u32
```

##### `Devices`

Returns all NetworkManager device object paths.

```foundation
fn Devices(self) texts.List
```

##### `DisconnectActiveStateChanged`

Disconnects an ActiveStateChanged listener.

```foundation
fn DisconnectActiveStateChanged(self, id i32) void
```

##### `DisconnectConnectionAdded`

Disconnects a ConnectionAdded listener.

```foundation
fn DisconnectConnectionAdded(self, id i32) void
```

##### `DisconnectConnectionRemoved`

Disconnects a ConnectionRemoved listener.

```foundation
fn DisconnectConnectionRemoved(self, id i32) void
```

##### `DisconnectConnectionUpdated`

Disconnects a ConnectionUpdated listener.

```foundation
fn DisconnectConnectionUpdated(self, id i32) void
```

##### `DisconnectObjectAdded`

Disconnects an ObjectAdded listener.

```foundation
fn DisconnectObjectAdded(self, id i32) void
```

##### `DisconnectObjectRemoved`

Disconnects an ObjectRemoved listener.

```foundation
fn DisconnectObjectRemoved(self, id i32) void
```

##### `DisconnectPropertiesChanged`

Disconnects a PropertiesChanged listener.

```foundation
fn DisconnectPropertiesChanged(self, id i32) void
```

##### `DisconnectVpnStateChanged`

Disconnects a VpnStateChanged listener.

```foundation
fn DisconnectVpnStateChanged(self, id i32) void
```

##### `HasInterface`

Reports whether cached object path implements iface.

```foundation
fn HasInterface(self, path String, iface String) bool
```

##### `IpAddress`

Returns the primary IPv4 or IPv6 address of device, or empty string.

```foundation
fn IpAddress(self, device String, ipv6 bool) String
```

##### `PathsWith`

Lists all cached object paths implementing iface.

```foundation
fn PathsWith(self, iface String) texts.List
```

##### `PrimaryConnection`

Returns the active primary connection object path, or None.

```foundation
fn PrimaryConnection(self) Option<String>
```

##### `Prop`

Looks up a cached property Variant for (path, iface, name).

```foundation
fn Prop(self, path String, iface String, name String) Option<sinty.Variant>
```

##### `PropBool`

Reads a boolean cached property, returning fallback when absent.

```foundation
fn PropBool(self, path String, iface String, name String, fallback bool) bool
```

##### `PropPath`

Reads a non-root object-path cached property, or None.

```foundation
fn PropPath(self, path String, iface String, name String) Option<String>
```

##### `PropPaths`

Reads an "ao" object-path array cached property.

```foundation
fn PropPaths(self, path String, iface String, name String) texts.List
```

##### `PropString`

Reads a string or object-path cached property.

```foundation
fn PropString(self, path String, iface String, name String) String
```

##### `PropUint`

Reads an unsigned integer cached property (uint32 or byte).

```foundation
fn PropUint(self, path String, iface String, name String) u32
```

##### `Release`

Drops this handle; the last handle closes the client.

```foundation
fn Release(&self) void
```

##### `RequestScan`

Requests a Wi-Fi scan on wireless device; done gets "" or error.

```foundation
fn RequestScan(self, device String, $done fn(String) void) void
```

##### `SetProperty`

Sets a D-Bus property on NetworkManager; done gets "" or error.

```foundation
fn SetProperty(self, path String, iface String, name String, value sinty.Variant, $done fn(String) void) void
```

##### `WirelessEnabled`

Reports whether Wi-Fi radio is enabled.

```foundation
fn WirelessEnabled(self) bool
```

##### `WwanEnabled`

Reports whether WWAN radio is enabled.

```foundation
fn WwanEnabled(self) bool
```

### `NmConnection`

Saved or detached NetworkManager connection profile.

```foundation
struct NmConnection
```

Implements: `col.Cloner<NmConnection>`.

#### Fields

##### `Path`

D-Bus object path (empty when detached).

```foundation
Path String
```

##### `Settings`

Connection settings dictionary ("a{sa{sv}}").

```foundation
Settings sinty.Variant
```

#### Methods

##### `Autoconnect`

Reports whether autoconnect is enabled (defaults to true).

```foundation
fn Autoconnect(self) bool
```

##### `Changed`

Returns a new "a{sa{sv}}" Variant with changes merged into setting.

```foundation
fn Changed(self, setting String, changes col.Vec<NmSettingChange>) sinty.Variant
```

##### `Clone`

Returns a copy of this NmConnection handle.

```foundation
fn Clone(self) NmConnection
```

##### `Commit`

Saves updated settings back to NetworkManager; done gets "" or error.

```foundation
fn Commit(&self, newSettings sinty.Variant, $done fn(String) void) void
```

##### `ConnectionType`

Returns the connection type (e.g. "802-11-wireless", "vpn").

```foundation
fn ConnectionType(self) String
```

##### `Delete`

Deletes this connection profile from NetworkManager; done gets "" or err.

```foundation
fn Delete(self, $done fn(String) void) void
```

##### `HasSetting`

Reports whether setting group exists in this connection.

```foundation
fn HasSetting(self, setting String) bool
```

##### `HomeNetwork`

Reports whether the connection firewall zone is home or trusted.

```foundation
fn HomeNetwork(self) bool
```

##### `Id`

Returns the connection id.

```foundation
fn Id(self) String
```

##### `InterfaceName`

Returns the bound interface name, or None.

```foundation
fn InterfaceName(self) Option<String>
```

##### `Ipv4Addresses`

Returns configured IPv4 addresses in CIDR notation.

```foundation
fn Ipv4Addresses(self) texts.List
```

##### `Ipv4Dns`

Returns configured IPv4 DNS server addresses.

```foundation
fn Ipv4Dns(self) texts.List
```

##### `Ipv4Gateway`

Returns the IPv4 gateway address.

```foundation
fn Ipv4Gateway(self) String
```

##### `Ipv4IgnoreAutoDns`

Reports whether automatic DNS servers are ignored for IPv4.

```foundation
fn Ipv4IgnoreAutoDns(self) bool
```

##### `Ipv4Method`

Returns the IPv4 method (defaults to "auto").

```foundation
fn Ipv4Method(self) String
```

##### `IsHotspot`

Reports whether this profile is a Wi-Fi AP hotspot.

```foundation
fn IsHotspot(self) bool
```

##### `Metered`

Reports whether the connection is metered.

```foundation
fn Metered(self) bool
```

##### `Uuid`

Returns the connection UUID.

```foundation
fn Uuid(self) String
```

##### `Value`

Looks up a key within a setting group ("a{sv}").

```foundation
fn Value(self, setting String, key String) Option<sinty.Variant>
```

##### `WifiMode`

Returns the Wi-Fi mode (defaults to "infrastructure").

```foundation
fn WifiMode(self) String
```

##### `WifiSsid`

Returns the decoded Wi-Fi SSID, or None.

```foundation
fn WifiSsid(self) Option<String>
```

### `NmDeviceInfo`

Snapshot of active IP and hardware properties for a NetworkManager device.

```foundation
struct NmDeviceInfo
```

Implements: `col.Cloner<NmDeviceInfo>`.

#### Fields

##### `Path`

D-Bus object path of the device.

```foundation
Path String
```

##### `Iface`

Kernel network interface name (e.g. wlan0, eth0).

```foundation
Iface String
```

##### `HwAddress`

Hardware MAC address.

```foundation
HwAddress String
```

##### `SpeedMbps`

Link speed in Mbps.

```foundation
SpeedMbps u32
```

##### `Ip4Address`

Primary IPv4 address in CIDR notation.

```foundation
Ip4Address String
```

##### `Ip4Gateway`

IPv4 default gateway address.

```foundation
Ip4Gateway String
```

##### `Ip4Dns`

List of IPv4 DNS server addresses.

```foundation
Ip4Dns texts.List
```

##### `FrequencyMhz`

Active Wi-Fi frequency in MHz (0 for wired or disconnected).

```foundation
FrequencyMhz u32
```

#### Methods

##### `Clone`

Returns a deep copy of this device info.

```foundation
fn Clone(self) NmDeviceInfo
```

### `NmDynamicInternetBackend`

NetworkManager-backed Dynamic Internet probe and route-metric switcher.

```foundation
struct NmDynamicInternetBackend
```

#### Methods

##### `Clone`

Returns a handle referencing the same backend state.

```foundation
fn Clone(self) NmDynamicInternetBackend
```

##### `Close`

Disconnects NmClient listeners and drops this handle.

```foundation
fn Close(&self) void
```

##### `ConnectChanged`

Connects a listener invoked when devices or active connections change.

```foundation
fn ConnectChanged(self, $handler fn() void) i32
```

##### `DisconnectChanged`

Disconnects a Changed listener.

```foundation
fn DisconnectChanged(self, id i32) void
```

##### `Name`

Returns the backend name ("NetworkManager").

```foundation
fn Name(self) String
```

##### `Prefer`

Promotes uplinkId to preferred metric inside a NetworkManager checkpoint.

```foundation
fn Prefer(self, uplinkId String, $done fn(String) void) void
```

##### `Probe`

Probes all active non-VPN uplinks and delivers results to done.

```foundation
fn Probe(self, $done fn(col.Vec<InternetUplink>, String) void) void
```

##### `Release`

Drops this handle; the last one releases the client and the state.

```foundation
fn Release(&self) void
```

##### `Reset`

Restores original IPv4/IPv6 route metrics for modified uplinks.

```foundation
fn Reset(self, $done fn(String) void) void
```

### `NmSettingChange`

Single setting mutation entry (Remove=true deletes key from the setting).

```foundation
struct NmSettingChange
```

Implements: `col.Cloner<NmSettingChange>`.

#### Fields

##### `Key`

Setting key name.

```foundation
Key String
```

##### `Remove`

True to delete Key; false to set Value.

```foundation
Remove bool
```

##### `Value`

Variant value when Remove is false.

```foundation
Value sinty.Variant
```

#### Methods

##### `Clone`

Returns a copy of this change entry.

```foundation
fn Clone(self) NmSettingChange
```

### `NmSettings`

Builder for NetworkManager "a{sa{sv}}" connection settings dictionaries.

```foundation
struct NmSettings
```

#### Methods

##### `Build`

Builds the sorted "a{sa{sv}}" Variant dictionary.

```foundation
fn Build(self) sinty.Variant
```

##### `Group`

Ensures a setting group exists even if empty.

```foundation
fn Group(&self, name String) void
```

##### `HasKey`

Reports whether group contains key.

```foundation
fn HasKey(self, group String, key String) bool
```

##### `Set`

Sets a Variant value under group and key.

```foundation
fn Set(&self, group String, key String, value sinty.Variant) void
```

##### `SetBool`

Sets a boolean value under group and key.

```foundation
fn SetBool(&self, group String, key String, value bool) void
```

##### `SetInt32`

Sets an int32 value under group and key.

```foundation
fn SetInt32(&self, group String, key String, value i32) void
```

##### `SetInt64`

Sets an int64 value under group and key.

```foundation
fn SetInt64(&self, group String, key String, value i64) void
```

##### `SetText`

Sets a string value under group and key.

```foundation
fn SetText(&self, group String, key String, value String) void
```

##### `SetUint32`

Sets a uint32 value under group and key.

```foundation
fn SetUint32(&self, group String, key String, value u32) void
```

##### `SetUint64`

Sets a uint64 value under group and key.

```foundation
fn SetUint64(&self, group String, key String, value u64) void
```

### `WifiCredentials`

The name, security and password of a Wi-Fi network.

```foundation
struct WifiCredentials
```

#### Fields

##### `Ssid`

```foundation
Ssid String
```

##### `Security`

"WPA", "SAE", "WEP" or "nopass".

```foundation
Security String
```

##### `Password`

```foundation
Password String
```

##### `Hidden`

```foundation
Hidden bool
```

##### `SecretProblem`

```foundation
SecretProblem WifiSecretProblem
```

##### `SecretDetail`

```foundation
SecretDetail String
```

### `WifiCredentialsFailure`

A failed credentials read.

```foundation
struct WifiCredentialsFailure
```

#### Fields

##### `Kind`

```foundation
Kind WifiCredentialsError
```

##### `Detail`

```foundation
Detail String
```

## Enums

### `InternetUplinkKind`

Uplink medium kind for Dynamic Internet.

```foundation
enum InternetUplinkKind
```

#### Variants

##### `Ethernet`

Wired Ethernet uplink.

```foundation
Ethernet
```

##### `Wifi`

Wi-Fi wireless uplink.

```foundation
Wifi
```

##### `Mobile`

Cellular or Bluetooth tethering uplink.

```foundation
Mobile
```

##### `Other`

Other network uplink.

```foundation
Other
```

### `NmActiveReason`

Active connection state change reasons.

```foundation
enum NmActiveReason
```

#### Variants

##### `Unknown`

Unknown reason (0).

```foundation
Unknown
```

##### `None`

No reason (1).

```foundation
None
```

##### `UserDisconnected`

Disconnected by user (2).

```foundation
UserDisconnected
```

##### `DeviceDisconnected`

Device disconnected (3).

```foundation
DeviceDisconnected
```

##### `ServiceStopped`

VPN service stopped (4).

```foundation
ServiceStopped
```

##### `IpConfigInvalid`

Invalid IP configuration (5).

```foundation
IpConfigInvalid
```

##### `ConnectTimeout`

Connection attempt timed out (6).

```foundation
ConnectTimeout
```

##### `ServiceStartTimeout`

VPN service start timed out (7).

```foundation
ServiceStartTimeout
```

##### `ServiceStartFailed`

VPN service failed to start (8).

```foundation
ServiceStartFailed
```

##### `NoSecrets`

Missing secrets (9).

```foundation
NoSecrets
```

##### `LoginFailed`

Login or authentication failed (10).

```foundation
LoginFailed
```

##### `ConnectionRemoved`

Connection was removed (11).

```foundation
ConnectionRemoved
```

### `NmActiveState`

Active connection states matching NMActiveConnectionState.

```foundation
enum NmActiveState
```

#### Variants

##### `Unknown`

Unknown state (0).

```foundation
Unknown
```

##### `Activating`

Activating (1).

```foundation
Activating
```

##### `Activated`

Activated (2).

```foundation
Activated
```

##### `Deactivating`

Deactivating (3).

```foundation
Deactivating
```

##### `Deactivated`

Deactivated (4).

```foundation
Deactivated
```

### `NmDeviceState`

NetworkManager device states matching NMDeviceState.

```foundation
enum NmDeviceState
```

#### Variants

##### `Unknown`

Unknown state (0).

```foundation
Unknown
```

##### `Unmanaged`

Unmanaged device (10).

```foundation
Unmanaged
```

##### `Unavailable`

Unavailable device (20).

```foundation
Unavailable
```

##### `Disconnected`

Disconnected device (30).

```foundation
Disconnected
```

##### `Prepare`

Preparing connection (40).

```foundation
Prepare
```

##### `Config`

Configuring device (50).

```foundation
Config
```

##### `NeedAuth`

Waiting for authorization (60).

```foundation
NeedAuth
```

##### `IpConfig`

Requesting IP configuration (70).

```foundation
IpConfig
```

##### `IpCheck`

Checking IP connectivity (80).

```foundation
IpCheck
```

##### `Secondaries`

Waiting for secondary connections (90).

```foundation
Secondaries
```

##### `Activated`

Fully activated device (100).

```foundation
Activated
```

##### `Deactivating`

Deactivating connection (110).

```foundation
Deactivating
```

##### `Failed`

Activation failed (120).

```foundation
Failed
```

### `NmDeviceType`

NetworkManager device types matching NMDeviceType.

```foundation
enum NmDeviceType
```

#### Variants

##### `Unknown`

Unknown device type (0).

```foundation
Unknown
```

##### `Ethernet`

Wired Ethernet device (1).

```foundation
Ethernet
```

##### `Wifi`

Wi-Fi wireless device (2).

```foundation
Wifi
```

##### `Bt`

Bluetooth device (5).

```foundation
Bt
```

##### `Modem`

Cellular modem device (8).

```foundation
Modem
```

##### `Wireguard`

WireGuard interface (29).

```foundation
Wireguard
```

### `NmVpnState`

VPN connection states matching NMVpnConnectionState.

```foundation
enum NmVpnState
```

#### Variants

##### `Unknown`

Unknown state (0).

```foundation
Unknown
```

##### `Prepare`

Preparing VPN (1).

```foundation
Prepare
```

##### `NeedAuth`

Waiting for credentials (2).

```foundation
NeedAuth
```

##### `Connect`

Connecting to gateway (3).

```foundation
Connect
```

##### `IpConfigGet`

Obtaining IP config (4).

```foundation
IpConfigGet
```

##### `Activated`

VPN activated (5).

```foundation
Activated
```

##### `Failed`

VPN failed (6).

```foundation
Failed
```

##### `Disconnected`

VPN disconnected (7).

```foundation
Disconnected
```

### `VpnLinkState`

High-level VPN link state exposed by NetworkManagerWrapper.

```foundation
enum VpnLinkState
```

#### Variants

##### `Disconnected`

VPN is disconnected.

```foundation
Disconnected
```

##### `Connecting`

VPN is establishing a tunnel.

```foundation
Connecting
```

##### `Connected`

VPN tunnel is connected.

```foundation
Connected
```

### `WifiCredentialsError`

Why the credentials of a Wi-Fi network could not be read.

```foundation
enum WifiCredentialsError
```

#### Variants

##### `Unavailable`

NetworkManager is not running.

```foundation
Unavailable
```

##### `NotConnected`

No Wi-Fi network is active.

```foundation
NotConnected
```

##### `NotWireless`

The active connection is not a Wi-Fi network.

```foundation
NotWireless
```

##### `NotSaved`

No saved connection has the requested name.

```foundation
NotSaved
```

##### `Nameless`

The network has no name.

```foundation
Nameless
```

##### `Enterprise`

The network uses enterprise sign-in, which has no shareable password.

```foundation
Enterprise
```

##### `Denied`

The caller may not read connection settings.

```foundation
Denied
```

##### `Failed`

Any other failure; Detail carries the reason.

```foundation
Failed
```

### `WifiSecretProblem`

Why the password of a readable Wi-Fi network is missing.

```foundation
enum WifiSecretProblem
```

#### Variants

##### `None`

```foundation
None
```

##### `Cancelled`

The password request was dismissed.

```foundation
Cancelled
```

##### `NotSaved`

The password is not stored on this computer.

```foundation
NotSaved
```

##### `Denied`

The caller may not read the password.

```foundation
Denied
```

##### `Failed`

Any other failure; SecretDetail carries the reason.

```foundation
Failed
```

## Functions

### `BuildHotspotSettings`

Builds a Wi-Fi AP hotspot connection settings Variant.

```foundation
fn BuildHotspotSettings(id String, ssid String, password String, wpa3 bool) sinty.Variant
```

### `BuildIpv4Changes`

Produces updated IPv4 and autoconnect settings, or a localized error string.

```foundation
fn BuildIpv4Changes(conn NmConnection, manual bool, address String, gateway String, dns texts.List, onlyDns bool, autoconnect bool) Result<sinty.Variant, String>
```

### `BuildKindChanges`

Produces updated settings toggling home firewall zone and metered mode.

```foundation
fn BuildKindChanges(conn NmConnection, home bool, metered bool) sinty.Variant
```

### `BuildWifiSettings`

Builds a Wi-Fi infrastructure connection settings Variant.

```foundation
fn BuildWifiSettings(ssid String, password String) sinty.Variant
```

### `BuildWiredShareSettings`

Builds an Ethernet internet-sharing connection settings Variant.

```foundation
fn BuildWiredShareSettings(id String) sinty.Variant
```

### `CreateNmClient`

Connects to NetworkManager, populates the ObjectManager cache and loads
all saved connections before invoking done.

```foundation
fn CreateNmClient($done fn(Option<NmClient>, String) void) void
```

### `DynamicInternetScore`

Computes the Dynamic Internet selection score for uplink.

```foundation
fn DynamicInternetScore(uplink InternetUplink) i32
```

### `DynamicInternetShouldSwitch`

Reports whether Dynamic Internet should switch from current to candidate.

```foundation
fn DynamicInternetShouldSwitch(current InternetUplink, candidate InternetUplink, lastSwitchAt i64, now i64) bool
```

### `GenerateHotspotPassword`

Generates a random 8-character hotspot password without ambiguous letters.

```foundation
fn GenerateHotspotPassword() String
```

### `ImportKeyfile`

Converts a parsed .nmconnection KeyFile into a settings Variant.

```foundation
fn ImportKeyfile(kf keyfile.KeyFile) Result<sinty.Variant, String>
```

### `ImportOpenvpn`

Parses an OpenVPN .ovpn profile into a NetworkManager settings Variant.

```foundation
fn ImportOpenvpn(contents String, name String, certDir String) Result<sinty.Variant, String>
```

### `ImportOpenvpnManual`

Builds an OpenVPN password-mode settings Variant from manual form fields.

```foundation
fn ImportOpenvpnManual(name String, gateway String, username String, password String, caPath String) sinty.Variant
```

### `ImportWireguardConf`

Parses a wg-quick .conf text into a WireGuard connection settings Variant.

```foundation
fn ImportWireguardConf(contents String, name String) Result<sinty.Variant, String>
```

### `ImportWireguardManual`

Builds a WireGuard connection settings Variant from manual form fields.

```foundation
fn ImportWireguardManual(name String, privateKey String, address String, dns String, peerPublicKey String, endpoint String, allowedIps String, presharedKey String) Result<sinty.Variant, String>
```

### `NewDetachedConnection`

Creates a detached NmConnection not backed by a saved NetworkManager path.

```foundation
fn NewDetachedConnection(settings sinty.Variant) NmConnection
```

### `NewDynamicInternetManager`

Creates a DynamicInternetManager with no backend attached yet.

```foundation
fn NewDynamicInternetManager() DynamicInternetManager
```

### `NewEthernetPortInfo`

Creates an EthernetPortInfo for iface with initial connected state.

```foundation
fn NewEthernetPortInfo(iface String, connected bool) EthernetPortInfo
```

### `NewInternetUplink`

Creates an InternetUplink with default probe metrics.

```foundation
fn NewInternetUplink(id String, interfaceName String, displayName String, kind InternetUplinkKind) InternetUplink
```

### `NewNetworkManagerWrapper`

Creates a NetworkManagerWrapper and begins asynchronous NmClient discovery.

```foundation
fn NewNetworkManagerWrapper() NetworkManagerWrapper
```

### `NewNmDynamicInternetBackend`

Creates a Dynamic Internet backend backed by client.

```foundation
fn NewNmDynamicInternetBackend(client NmClient) NmDynamicInternetBackend
```

### `NewNmSettings`

Creates an empty NmSettings builder.

```foundation
fn NewNmSettings() NmSettings
```

### `NmActiveIface`

D-Bus interface name for a NetworkManager Active Connection.

```foundation
fn NmActiveIface() String
```

### `NmActiveReasonValue`

Converts an NmActiveReason to its numeric code.

```foundation
fn NmActiveReasonValue(reason NmActiveReason) u32
```

### `NmActiveStateValue`

Converts an NmActiveState to its numeric code.

```foundation
fn NmActiveStateValue(state NmActiveState) u32
```

### `NmApIface`

D-Bus interface name for a NetworkManager AccessPoint.

```foundation
fn NmApIface() String
```

### `NmBus`

D-Bus well-known bus name for NetworkManager.

```foundation
fn NmBus() String
```

### `NmChangeRemove`

Creates a change that removes key from a setting group.

```foundation
fn NmChangeRemove(key String) NmSettingChange
```

### `NmChangeSet`

Creates a change that sets key to value.

```foundation
fn NmChangeSet(key String, value sinty.Variant) NmSettingChange
```

### `NmConnectionIface`

D-Bus interface name for a NetworkManager Settings Connection.

```foundation
fn NmConnectionIface() String
```

### `NmConnectivityPortal`

Connectivity value indicating a captive portal.

```foundation
fn NmConnectivityPortal() u32
```

### `NmDeviceIface`

D-Bus interface name for a NetworkManager Device.

```foundation
fn NmDeviceIface() String
```

### `NmDeviceStateFrom`

Converts a numeric NetworkManager code to NmDeviceState.

```foundation
fn NmDeviceStateFrom(code u32) NmDeviceState
```

### `NmDeviceStateValue`

Converts an NmDeviceState to its numeric NetworkManager code.

```foundation
fn NmDeviceStateValue(state NmDeviceState) u32
```

### `NmDeviceTypeFrom`

Converts a numeric NetworkManager code to NmDeviceType.

```foundation
fn NmDeviceTypeFrom(code u32) NmDeviceType
```

### `NmDeviceTypeValue`

Converts an NmDeviceType to its numeric NetworkManager code.

```foundation
fn NmDeviceTypeValue(kind NmDeviceType) u32
```

### `NmIface`

D-Bus main interface name for NetworkManager.

```foundation
fn NmIface() String
```

### `NmIp4Iface`

D-Bus interface name for a NetworkManager IP4Config.

```foundation
fn NmIp4Iface() String
```

### `NmIp6Iface`

D-Bus interface name for a NetworkManager IP6Config.

```foundation
fn NmIp6Iface() String
```

### `NmIpv4Text`

Formats a network-order uint32 IPv4 address as dotted-quad text.

```foundation
fn NmIpv4Text(networkOrder u32) String
```

### `NmIpv4Valid`

Reports whether value is a valid dotted-quad IPv4 address.

```foundation
fn NmIpv4Valid(value String) bool
```

### `NmIpv4Value`

Parses a valid IPv4 address into network byte order uint32 (0 if invalid).

```foundation
fn NmIpv4Value(value String) u32
```

### `NmIpv6Bytes`

Parses an IPv6 address into 16 raw bytes, or None if invalid.

```foundation
fn NmIpv6Bytes(raw String) Option<col.Vec<nmByte>>
```

### `NmIpv6Valid`

Reports whether value is a valid IPv6 address.

```foundation
fn NmIpv6Valid(value String) bool
```

### `NmMerge`

Merges a list of changes into an optional "a{sv}" group Variant.

```foundation
fn NmMerge(group Option<sinty.Variant>, changes col.Vec<NmSettingChange>) sinty.Variant
```

### `NmMeteredGuessNo`

Metered value indicating guessed unmetered.

```foundation
fn NmMeteredGuessNo() u32
```

### `NmMeteredGuessYes`

Metered value indicating guessed metered.

```foundation
fn NmMeteredGuessYes() u32
```

### `NmMeteredNo`

Metered value indicating explicitly unmetered.

```foundation
fn NmMeteredNo() u32
```

### `NmMeteredYes`

Metered value indicating explicitly metered.

```foundation
fn NmMeteredYes() u32
```

### `NmNewUuid`

Generates a random UUID string.

```foundation
fn NmNewUuid() String
```

### `NmPath`

D-Bus root object path for NetworkManager.

```foundation
fn NmPath() String
```

### `NmSettingsIface`

D-Bus interface name for NetworkManager Settings.

```foundation
fn NmSettingsIface() String
```

### `NmSettingsPath`

D-Bus object path for NetworkManager Settings.

```foundation
fn NmSettingsPath() String
```

### `NmSsidBytes`

Encodes an SSID string into an "ay" Variant.

```foundation
fn NmSsidBytes(ssid String) sinty.Variant
```

### `NmSsidText`

Decodes an "ay" SSID Variant into text, writing U+FFFD for each byte that
does not belong to a UTF-8 sequence.

```foundation
fn NmSsidText(value sinty.Variant) String
```

### `NmVpnIface`

D-Bus interface name for a NetworkManager VPN Connection.

```foundation
fn NmVpnIface() String
```

### `NmVpnStateValue`

Converts an NmVpnState to its numeric code.

```foundation
fn NmVpnStateValue(state NmVpnState) u32
```

### `NmWiredIface`

D-Bus interface name for a NetworkManager Wired Device.

```foundation
fn NmWiredIface() String
```

### `NmWirelessIface`

D-Bus interface name for a NetworkManager Wireless Device.

```foundation
fn NmWirelessIface() String
```

### `ReadCurrentWifiCredentials`

Reads the name, security and password of the Wi-Fi network in use. Blocks
while NetworkManager asks for authorization, so call it off the main thread.

```foundation
fn ReadCurrentWifiCredentials() Result<WifiCredentials, WifiCredentialsFailure>
```

### `ReadSavedWifiCredentials`

Reads the name, security and password of the saved Wi-Fi network ssid.
Blocks while NetworkManager asks for authorization, so call it off the
main thread.

```foundation
fn ReadSavedWifiCredentials(ssid String) Result<WifiCredentials, WifiCredentialsFailure>
```

### `WifiBandChannel`

Converts a Wi-Fi frequency in MHz to its channel number, or 0 if unknown.

```foundation
fn WifiBandChannel(mhz u32) u32
```

### `WifiBandDescribe`

Describes a Wi-Fi frequency with band and channel (e.g. "5 GHz, channel 36").

```foundation
fn WifiBandDescribe(mhz u32) String
```

### `WifiBandName`

Returns the localized band label ("2.4 GHz", "5 GHz", "6 GHz") or empty.

```foundation
fn WifiBandName(mhz u32) String
```
