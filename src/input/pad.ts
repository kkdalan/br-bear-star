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
export function readPad() {
  try {
    const pads = Array.from(navigator.getGamepads()).filter(
      (p): p is Gamepad => !!p?.connected,
    );
    return (
      pads.find(
        (p) =>
          p.mapping === "standard" &&
          /dualsense|054c|wireless controller/i.test(p.id),
      ) ??
      pads.find((p) => p.mapping === "standard") ??
      pads[0]
    );
  } catch {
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
) {
  const swimming = actor.afloat || !!actor.magic;
  const focused =
    p?.mapping === "standard" && document.hasFocus() && !document.hidden;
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
  padNavigation(focused && blocked ? p : undefined, pressed);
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
    if (commands[n] && pressed(n)) action(commands[n]);
  }
}
