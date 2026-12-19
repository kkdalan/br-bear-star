import { MathUtils } from "three";
import type { Friend } from "../characters/friends";

// Applied to the relaxed pose after the character-specific ear and tail motion.
export function glide(
  f: Friend,
  time: number,
  height: number,
  verticalSpeed: number,
  drive: number,
  wave: number,
) {
  const lift = MathUtils.smoothstep(height, 0, 1.45);
  const climb = MathUtils.clamp(verticalSpeed / 5.5, -1, 1);
  const sway = Math.sin(time * 2.65);
  const lean =
    lift * (0.41 + 0.65 * drive - 0.11 * Math.max(0, climb) + 0.025 * sway);

  // Pitch around the chest so the feet trail without pushing the head
  // a whole body length away from the camera's tracking point.
  const pivot = f.head.position.y * 0.64;
  f.body.rotation.x += lean;
  f.body.position.z = -pivot * Math.sin(lean);
  f.body.position.y += pivot * (1 - Math.cos(lean)) + 0.052 * lift * sway;
  // Draw the chin back to the collar as the shoulders tip forward.
  const tuck = lift * drive * f.head.scale.x;
  f.head.position.y -= 0.17 * tuck;
  f.head.position.z -= 0.24 * tuck;
  f.head.rotation.x -= 0.95 * lean + lift * (0.05 + 0.21 * climb);
  f.head.rotation.y *= 1 - drive * lift;
  if (f.spec.id === "cat") f.tail.rotation.x -= lean * 0.96;

  const drift = Math.sin(time * 2.65 - 0.85);
  for (let i = 0; i < 2; i++) {
    const side = i * 2 - 1;
    f.legs[i].rotation.x +=
      lift * (0.22 + 0.12 * drive + side * (0.09 + 0.075 * drift));
    const free = i === 0 ? 1 - wave : f.wardrobe.current.hand ? 0 : 1;
    f.arms[i].rotation.x += free * lift * (0.12 + 0.34 * drive - 0.055 * drift);
    f.arms[i].rotation.z +=
      side * free * lift * (0.35 + 0.39 * drive + 0.07 * sway);
    if (f.spec.id === "dog") f.ears[i].rotation.x += lift * drive * 0.38;
  }
}
