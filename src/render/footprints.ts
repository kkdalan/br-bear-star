import { MathUtils, Vector4 } from "three";
import type { Actor } from "../characters/controller";
import { surfaceAt, wading } from "../audio/habitat";
import { coastAt } from "../world/geography/field";
import { rockCoast } from "../world/geography/bathymetry";
import { snowCover, surfaceHeight } from "../world/geography/relief";
import { foot } from "../characters/feet";

import { limit, printUniforms } from "./pawRelief";
const {
  printCount: count,
  printBounds: { value: bounds },
  prints: { value: marks },
  printWeight: { value: strength },
} = printUniforms;
export function footprints() {
  let last: Actor | undefined;
  let x = 0,
    z = 0,
    step = 0;
  const trail: { mark: Vector4; born: number }[] = [];
  return (a: Actor, time: number, dt: number, busy: boolean) => {
    const beat = Math.floor(a.pose.phase / Math.PI + 0.5);
    const distance = Math.hypot(a.pos.x - x, a.pos.z - z);
    const land =
      last === a &&
      step !== beat &&
      distance > 0.3 * dt &&
      distance < dt * a.abilities.run * 1.5;
    last = a;
    step = beat;
    x = a.pos.x;
    z = a.pos.z;
    if (
      land &&
      !busy &&
      a.layer === "surface" &&
      !a.onCloud &&
      !a.airborne &&
      !a.sitting &&
      !a.afloat
    ) {
      const yaw = a.model.root.rotation.y,
        c = Math.cos(yaw),
        s = Math.sin(yaw);
      const scale = a.model.root.scale.x;
      const side = (beat % 2 ? 1 : -1) * foot.halfStance * scale;
      const u = x + c * side + s * foot.forward,
        v = z - s * side + c * foot.forward;
      const kind = surfaceAt(a.layer, u, v);
      const coast = coastAt(u, v);
      const snow = snowCover(u, v, surfaceHeight(u, v)) > 0.5;
      const sand =
        (kind === "sand" || coast < 2.5) &&
        (coast > 14 || rockCoast(u, v) < 0.45);
      if (
        (sand || snow) &&
        !wading(u, v) &&
        kind !== "wood" &&
        kind !== "stone" &&
        kind !== "dirt"
      ) {
        if (trail.length === limit) trail.shift();
        trail.push({
          born: time,
          mark: new Vector4(u, v, c / scale, s / scale),
        });
      }
    }
    while (trail.length && time - trail[0].born >= 5) trail.shift();
    count.value = a.layer === "surface" ? trail.length : 0;
    if (!count.value) return;
    bounds.set(Infinity, Infinity, -Infinity, -Infinity);
    trail.forEach(({ mark, born }, i) => {
      marks[i].copy(mark);
      strength[i] = 1 - MathUtils.smoothstep(time - born, 0.65, 5);
      bounds.x = Math.min(bounds.x, mark.x - 0.4);
      bounds.y = Math.min(bounds.y, mark.y - 0.4);
      bounds.z = Math.max(bounds.z, mark.x + 0.4);
      bounds.w = Math.max(bounds.w, mark.y + 0.4);
    });
  };
}
