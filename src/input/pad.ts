import { macPad } from "./macPad";
import { usbPad } from "./dualSenseUsb";
import type { Actor } from "../characters/controller";
import type { rifleScope } from "../combat/ranged/aiming";
import type { spellWheel } from "../ui/spellBar";
import { padNavigation } from "./padNavigation";
import { Vector3, MathUtils } from "three";
export const padAxis = new Vector3();
let buttons = new Set<number>(),
  index = -1,
  enabled = false;
export const padHeld = (n: number) => enabled && buttons.has(n);
export let padError = "";
// Only the active window listens for controllers. Subscribe again when
// returning to a window, even when the USB cable has not been reconnected.
let connectedPad: Gamepad | undefined;
function onConnect(event: GamepadEvent) {
  connectedPad = event.gamepad;
}
function onDisconnect(event: GamepadEvent) {
  if (connectedPad?.index === event.gamepad.index) connectedPad = undefined;
}
export function padFocused() {
  return !document.hidden && document.hasFocus();
}
function syncPadWindow() {
  connectedPad = undefined;
  inputSource = "";
  inputConfirmed = false;
  if (padFocused()) {
    window.addEventListener("gamepadconnected", onConnect);
    window.addEventListener("gamepaddisconnected", onDisconnect);
    readPad();
  } else {
    window.removeEventListener("gamepadconnected", onConnect);
    window.removeEventListener("gamepaddisconnected", onDisconnect);
    clearPad();
  }
}
window.addEventListener("focus", syncPadWindow);
window.addEventListener("blur", syncPadWindow);
document.addEventListener("visibilitychange", syncPadWindow);
let inputSource = "";
export let inputConfirmed = false;
syncPadWindow();
export function readPad() {
  const p = samplePad();
  const source = p ? p.index + ":" + p.id : "";
  if (source !== inputSource) {
    inputConfirmed = false;
    inputSource = source;
  }
  if (p && !inputConfirmed)
    inputConfirmed =
      p.buttons.some((b) => b.pressed || b.value > 0.15) ||
      p.axes.some((v) => Math.abs(v) > 0.25);
  return p;
}
function samplePad() {
  padError = "";
  if (!padFocused()) return undefined;
  const wired = usbPad() ?? macPad();
  if (wired) return wired;
  if (!window.isSecureContext) {
    padError = "請改用 HTTPS，或在遊戲主機用 http://127.0.0.1:5173/ 開啟。";
    return null;
  }
  if (typeof navigator.getGamepads !== "function") {
    padError = "此視窗未提供 Gamepad API，請在一般瀏覽器視窗直接開啟遊戲。";
    return null;
  }
  try {
    const pads = Array.from(navigator.getGamepads()).filter(
      (p): p is Gamepad => !!p?.connected,
    );
    // The connection event can arrive before the first poll sees the device.
    const eventPad = connectedPad;
    connectedPad = undefined;
    if (!pads.length && eventPad?.connected) return eventPad;
    return (
      pads.find(
        (p) =>
          p.mapping === "standard" &&
          /dualsense|054c|wireless controller/i.test(p.id),
      ) ??
      pads.find((p) => p.mapping === "standard") ??
      pads[0]
    );
  } catch (error) {
    const name = error instanceof Error ? error.name : "UnknownError";
    padError =
      name === "SecurityError" || name === "NotAllowedError"
        ? "手把存取被封鎖，請直接開啟遊戲並檢查網站權限（" + name + "）。"
        : "讀取手把失敗（" + name + "），請重新整理此視窗。";
    return null;
  }
}
export function stick(p: Gamepad, i: number) {
  const x = p.axes[i] ?? 0,
    z = p.axes[i + 1] ?? 0,
    d = Math.hypot(x, z);
  const scale = d <= 0.15 ? 0 : Math.min(1, (d - 0.15) / 0.85) / d;
  return [x * scale, z * scale];
}
export function clearPad() {
  padAxis.setScalar(0);
  enabled = false;
}
export function pollPad(
  p: Gamepad | null | undefined,
  dt: number,
  blocked: boolean,
  actor: Actor,
  wheel: ReturnType<typeof spellWheel>,
  scope: ReturnType<typeof rifleScope>,
  orbit: { yaw: number; pitch: number },
  action: (key: string) => void,
  map?: {
    move(dt: number, x: number, y: number, zoom: number): void;
    select(): void;
  },
  eventPad?: (p: Gamepad, pressed: (i: number) => boolean, dt: number) => void,
) {
  const swimming = actor.afloat || !!actor.magic;
  const focused = p?.mapping === "standard" && padFocused();
  const valid = focused && !blocked;
  const current = new Set<number>();
  p?.buttons.forEach((b, i) => {
    if (b.pressed) current.add(i);
  });
  const previous = buttons;
  const same = index === p?.index;
  if (padHeld(4) && (!valid || !same || !current.has(4))) action("liftGuard");
  if (padHeld(6) && (!valid || !same || !current.has(6))) scope.close();
  if (wheel.open && (!valid || !same || !enabled)) wheel.close();
  buttons = current;
  index = p?.index ?? -1;
  const pressed = (i: number) => current.has(i) && (!same || !previous.has(i));
  const menuPad = focused && blocked ? p : undefined;
  if (menuPad && eventPad) {
    eventPad(menuPad, pressed, dt);
    clearPad();
    return;
  }
  if (menuPad && map) {
    const [x, y] = stick(menuPad, 0);
    const [, zoom] = stick(menuPad, 2);
    map.move(dt, x, y, zoom);
    if (pressed(0) && !pressed(1) && !pressed(9)) map.select();
  }
  padNavigation(menuPad, pressed, !!map);
  if (!valid || !p) {
    clearPad();
    return;
  }
  if (pressed(9) || pressed(17)) {
    wheel.close();
    clearPad();
    action(pressed(9) ? "Tab" : "Escape");
    return;
  }
  enabled = true;
  const [x, z] = stick(p, 0),
    [rx, ry] = stick(p, 2);
  padAxis.set(x, 0, z);
  const wand = actor.combat.wand;
  const hand = actor.model.wardrobe.current.hand;
  if (pressed(5) && !swimming && !actor.sleeping) {
    if (hand !== "wand") action("needWand");
    else if (!actor.guard.held && !actor.dodge.busy)
      wheel.show(wand.known, wand.selected, actor.vitals.mp);
  }
  if (wheel.open) {
    if (
      hand !== "wand" ||
      actor.sleeping ||
      swimming ||
      actor.dodge.busy ||
      pressed(1)
    ) {
      wheel.close();
      return;
    }
    if (current.has(5)) {
      wheel.point(rx, ry);
      return;
    }
    action(wheel.close());
  } else if (scope.active) {
    scope.steer(rx * dt, ry * dt);
  } else {
    orbit.yaw -= rx * dt * 2.55;
    orbit.pitch = MathUtils.clamp(orbit.pitch + ry * dt * 1.7, -1.32, 1.58);
  }
  const commands = [
    "jump",
    swimming ? "sit" : "padDodge",
    "KeyX",
    "KeyF",
    "KeyC",
    "",
    "padAim",
    "",
    "",
    "",
    "",
    "KeyV",
    "eat",
    "sit",
    "previousWeapon",
    "nextWeapon",
  ];
  for (const n of current) {
    if (!enabled) break;
    // Square is processed before L1. A simultaneous guard must not cancel the attack.
    if (n === 4 && pressed(2) && actor.combat.busy) continue;
    if (commands[n] && pressed(n)) action(commands[n]);
  }
}
