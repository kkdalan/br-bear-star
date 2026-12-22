import Foundation
import IOKit.hid

// Observe only USB DualSense gamepads. Never seize the device or write reports.
let manager = IOHIDManagerCreate(kCFAllocatorDefault, 0)
let filter = [kIOHIDVendorIDKey: 0x054c, kIOHIDProductIDKey: 0x0ce6,
              kIOHIDTransportKey: "USB", kIOHIDPrimaryUsagePageKey: 1,
              kIOHIDPrimaryUsageKey: 5] as CFDictionary
IOHIDManagerSetDeviceMatching(manager, filter)
let parent = getppid()
var owner: UnsafeMutableRawPointer?
var lastReport = 0.0
var lastSent = 0.0
var previous: [UInt8] = []
var consecutive = 0

func send(_ line: String) {
    print(line)
    fflush(stdout)
}
func reset() {
    if consecutive >= 3 { send("null") }
    owner = nil
    previous = []
    consecutive = 0
    lastSent = 0
}
IOHIDManagerRegisterInputReportCallback(manager, { _, result, sender, _, id, bytes, length in
    guard result == kIOReturnSuccess, id == 1, length == 64, bytes[0] == 1,
          bytes[8] & 15 <= 8 else { return }
    let now = ProcessInfo.processInfo.systemUptime
    if now - lastReport > 0.25 { reset() }
    if let owner = owner, owner != sender { return }
    owner = sender
    // Strip the report ID. Offset 6 is a wrapping sequence number, not a button.
    let packet = Array(UnsafeBufferPointer(start: bytes.advanced(by: 1), count: 10))
    if !previous.isEmpty && packet[6] == previous[6] { return }
    lastReport = now
    consecutive = min(3, consecutive + 1)
    let changed = packet.indices.contains { $0 != 6 && (previous.isEmpty || previous[$0] != packet[$0]) }
    previous = packet
    if consecutive == 3 && (changed || now - lastSent >= 0.1) {
        send(packet.description)
        lastSent = now
    }
}, nil)
IOHIDManagerScheduleWithRunLoop(manager, CFRunLoopGetCurrent(), CFRunLoopMode.defaultMode.rawValue)
guard IOHIDManagerOpen(manager, 0) == kIOReturnSuccess else { exit(1) }
Timer.scheduledTimer(withTimeInterval: 0.1, repeats: true) { _ in
    if getppid() != parent { exit(0) }
    if owner != nil && ProcessInfo.processInfo.systemUptime - lastReport > 0.25 { reset() }
}
RunLoop.main.run()
