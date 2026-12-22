import Foundation
import GameController

// This helper is a child of the local game server, not the foreground browser.
// The server starts it only for the focused game page and stops it on blur.
guard #available(macOS 11.3, *) else { exit(1) }
GCController.shouldMonitorBackgroundEvents = true
let parent = getppid()
var previous = ""
var last = 0.0
func sample() -> String {
    guard let pad = GCController.controllers().compactMap({ $0.extendedGamepad as? GCDualSenseGamepad }).first else { return "null" }
    let left = pad.leftThumbstick, right = pad.rightThumbstick
    let axes = [left.xAxis.value, -left.yAxis.value, right.xAxis.value, -right.yAxis.value]
    // W3C standard button order followed by touchpad click.
    let buttons: [GCControllerButtonInput?] = [
        pad.buttonA, pad.buttonB, pad.buttonX, pad.buttonY,
        pad.leftShoulder, pad.rightShoulder, pad.leftTrigger, pad.rightTrigger,
        pad.buttonOptions, pad.buttonMenu, pad.leftThumbstickButton, pad.rightThumbstickButton,
        pad.dpad.up, pad.dpad.down, pad.dpad.left, pad.dpad.right,
        pad.buttonHome, pad.touchpadButton
    ]
    let values = axes + buttons.map { $0?.value ?? 0 }
    return "[" + values.map { String($0) }.joined(separator: ",") + "]"
}
Timer.scheduledTimer(withTimeInterval: 1.0/120, repeats: true) { _ in
    if getppid() != parent { exit(0) }
    let line = sample()
    let now = ProcessInfo.processInfo.systemUptime
    if line != previous || now - last > 0.2 {
        print(line)
        fflush(stdout)
        previous = line
        last = now
    }
}
RunLoop.main.run()
