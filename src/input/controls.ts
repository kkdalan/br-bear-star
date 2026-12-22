import { padAxis, padHeld, clearPad } from "./pad";
import type { Abilities } from "../characters/abilities";
import { commandFor, currentLayout } from "./layout";
import { guardSpeed } from "../combat/defense/guard";
import { arrowPace } from "../config/settings";
import { MathUtils, Vector3 } from "three";

const keys = new Set<string>();
export function firing() {
  return (
    keys.has("KeyX") ||
    padHeld(2) ||
    Array.from(pointers.values()).includes("attack")
  );
}
const axis = new Vector3();
const up = new Vector3(0, 1, 0);
const directions = [
  ["ArrowUp", "KeyW", "前進"],
  ["ArrowLeft", "KeyA", "向左"],
  ["ArrowDown", "KeyS", "後退"],
  ["ArrowRight", "KeyD", "向右"],
] as const;
const buttons = new Map<string, HTMLButtonElement>();
const pointers = new Map<number, string>();
const taps = new Map<string, number>();

let arrowSince: number | undefined;

const swimHolds = new Map<string | number, string>();
export function clearSwim() {
  swimHolds.clear();
}
export function swimAxis() {
  let up = padHeld(0),
    down = padHeld(1);
  for (const command of swimHolds.values()) {
    if (command === "jump") up = true;
    if (command === "sit") down = true;
  }
  return Number(up) - Number(down);
}

function held(code: string) {
  return (
    keys.has(code) ||
    (pointers.size > 0 && Array.from(pointers.values()).includes(code))
  );
}

// Count only a continuous, non-cancelling arrow hold. Buffered taps and
// WASD also light up the arrows, but must not start the acceleration timer.
function updateArrowHold() {
  const moving =
    held("ArrowUp") !== held("ArrowDown") ||
    held("ArrowLeft") !== held("ArrowRight");
  if (moving) arrowSince ??= performance.now();
  else arrowSince = undefined;
}

export function setup(
  action: (key: string) => void,
  paused: () => boolean,
  swimming: () => boolean,
) {
  // In water the first stroke starts on contact, even for a very short tap.
  for (const command of ["jump", "sit"]) {
    const button = document.querySelector<HTMLButtonElement>(
      `#actions button[data-action="${command}"]`,
    )!;
    let swam = false;
    button.onpointerdown = (event) => {
      swam = event.button === 0 && !paused() && swimming();
      if (!swam) return;
      button.setPointerCapture(event.pointerId);
      swimHolds.set(event.pointerId, command);
      action(command);
    };
    const release = (event: PointerEvent) => swimHolds.delete(event.pointerId);
    button.onpointerup =
      button.onpointercancel =
      button.onlostpointercapture =
        release;
    button.onclick = (event) => {
      if (!swam || event.detail === 0) action(command);
    };
  }

  window.onkeydown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      if (!e.repeat) action("Escape");
      return;
    }
    if (paused() || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === "Space" || e.code === "Tab" || buttons.has(e.code))
      e.preventDefault();
    if (e.repeat) return;
    const command = commandFor(e.code);
    if (command !== e.code) {
      if ((command === "jump" || command === "sit") && swimming())
        swimHolds.set(e.code, command);
      action(command);
      return;
    }
    keys.add(e.code);
    if (buttons.has(e.code)) updateArrowHold();
    // A short keystroke can start and end between two animation frames.
    const key = directions.find(
      ([arrow, letter]) =>
        e.code === arrow || (currentLayout.id === "wasd" && e.code === letter),
    );
    if (key) taps.set(key[0], performance.now() + 60);
    action(e.code);
  };
  window.onkeyup = (e) => {
    if (e.code === "KeyC") action("liftGuard");
    swimHolds.delete(e.code);
    if (keys.delete(e.code) && buttons.has(e.code)) updateArrowHold();
  };
  const clearInput = () => {
    action("releaseGuard");
    clearSwim();
    clearPad();
    keys.clear();
    taps.clear();
    releaseStick();
    buttons.forEach((b) => b.classList.remove("down"));
    document.querySelectorAll("button, #pad").forEach((el) => {
      for (const id of pointers.keys())
        if (el.hasPointerCapture(id)) el.releasePointerCapture(id);
    });
    pointers.clear();
    arrowSince = undefined;
  };
  window.onblur = clearInput;

  const attack = document.querySelector<HTMLButtonElement>("#attack")!;
  attack.onpointerdown = (e) => {
    if (e.button !== 0 || paused()) return;
    attack.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, "attack");
    action("KeyX");
  };
  attack.onlostpointercapture =
    attack.onpointerup =
    attack.onpointercancel =
      (e) => pointers.delete(e.pointerId);
  attack.onclick = (e) => {
    if (e.detail === 0) action("KeyX");
  };
  const arrows = document.querySelector("#arrows")!;
  for (const [code, , label] of directions) {
    const button = document.createElement("button");
    button.id = code;
    button.title = label;
    button.setAttribute("aria-label", label);
    button.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
    button.onpointerdown = (e) => {
      if (e.button !== 0) return;
      button.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, code);
      updateArrowHold();
      // Even a click shorter than a frame takes a small step.
      taps.set(code, performance.now() + 110);
    };
    button.onlostpointercapture = (e) => {
      pointers.delete(e.pointerId);
      updateArrowHold();
    };
    button.onclick = (e) => {
      if (e.detail === 0) taps.set(code, performance.now() + 110);
    };
    arrows.append(button);
    buttons.set(code, button);
  }

  const pad = document.querySelector<HTMLElement>("#pad")!;
  const stick = pad.firstElementChild as HTMLElement;
  pad.onpointerdown = (e) => {
    pointers.set(e.pointerId, "pad");
    pad.setPointerCapture(e.pointerId);
    drag(e);
  };
  function drag(e: PointerEvent) {
    if (!pad.hasPointerCapture(e.pointerId)) return;
    const rect = pad.getBoundingClientRect();
    axis
      .set(
        e.clientX - rect.x - rect.width / 2,
        0,
        e.clientY - rect.y - rect.height / 2,
      )
      .multiplyScalar(1 / 36)
      .clampLength(0, 1);
    stick.style.transform =
      "translate(" + axis.x * 31 + "px," + axis.z * 31 + "px)";
  }
  function releaseStick() {
    axis.setScalar(0);
    stick.style.transform = "";
  }
  pad.onpointermove = drag;
  pad.onlostpointercapture = (e) => {
    pointers.delete(e.pointerId);
    releaseStick();
  };
  return clearInput;
}

export function input(yaw: number, abilities: Abilities, guarding = false) {
  const now = performance.now();
  const [forward, left, backward, right] = directions.map(([arrow, letter]) => {
    const down =
      held(arrow) ||
      (taps.get(arrow) ?? 0) > now ||
      (currentLayout.id === "wasd" && keys.has(letter));
    const button = buttons.get(arrow)!;
    if (button.classList.contains("down") !== down)
      button.classList.toggle("down", down);
    return Number(down);
  });
  const dir = new Vector3(right - left, 0, backward - forward)
    .add(axis)
    .add(padAxis)
    .clampLength(0, 1)
    .applyAxisAngle(up, yaw);
  if (guarding) return dir.multiplyScalar(guardSpeed(abilities.walk));
  const running =
    keys.has("ShiftLeft") ||
    keys.has("ShiftRight") ||
    axis.length() > 0.9 ||
    padHeld(10) ||
    padAxis.length() > 0.9;
  const seconds = arrowSince === undefined ? 0 : (now - arrowSince) / 1000;
  const pace = running
    ? 1
    : MathUtils.smoothstep(seconds, arrowPace.walkUntil, arrowPace.runAt);
  return dir.multiplyScalar(MathUtils.lerp(abilities.walk, abilities.run, pace));
}
