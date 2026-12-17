import { Vector3 } from "three";
import type { Actor } from "./controller";
import { onLand } from "../world/archipelago/regions";
import { obstacles } from "../world/layout";

// Approach beside the leader, avoiding trunks on the direct route.
export function follow(
  hero: Actor,
  pal: Actor,
  yaw: number,
  sitting: boolean,
  walking: boolean,
) {
  const delta = hero.pos.clone().sub(pal.pos);
  delta.y = 0;
  const side = new Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  if (side.dot(delta) > 0) side.negate();
  if (sitting || walking) {
    const goal = hero.pos.clone().addScaledVector(side, 2);
    if (!onLand(goal.x, goal.z)) side.negate();
    delta.addScaledVector(side, 2);
  } else delta.setLength(Math.max(0, delta.length() - 2));
  if (delta.length() > 0.1) {
    for (const o of obstacles) {
      const rel = new Vector3(o.x - pal.pos.x, 0, o.z - pal.pos.z);
      const direction = delta.clone().normalize(),
        along = rel.dot(direction);
      if (along <= 0 || along > Math.min(1.7, delta.length())) continue;
      const perp = new Vector3(-direction.z, 0, direction.x);
      const across = rel.dot(perp);
      if (Math.abs(across) < 0.99)
        delta.addScaledVector(perp, (across > 0 ? -1 : 1) * 1.45);
    }
  }
  return delta.multiplyScalar(4).clampLength(0, 8);
}
