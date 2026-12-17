import { Vector3 } from "three";
import { constrain, onLand } from "../world/archipelago/regions";
import { activeObstacles } from "../world/layout";

// Include the cheeks and ears in the footprint. Pathfinding and manual
// steering must agree, or automatic movement can wedge a head in a door.
export const bodyRadius = 0.94;
export const plushSpacing = 1.94;

export function free(x: number, z: number, others: readonly Vector3[]) {
  return (
    onLand(x, z) &&
    activeObstacles().every(
      (o) => Math.hypot(x - o.x, z - o.z) >= o.r + bodyRadius - 1e-7,
    ) &&
    others.every((o) => Math.hypot(x - o.x, z - o.z) >= plushSpacing - 1e-7)
  );
}

// Project a blocked target onto the nearest available part of its perimeter.
// For movement, only the active plush may slide. Its neighbours never move.
export function move(
  p: Vector3,
  delta: Vector3,
  others: readonly Vector3[] = [],
) {
  const oldX = p.x,
    oldZ = p.z;
  p.add(delta);
  p.y = 0;
  // Avoid rounding in-bounds coordinates when restoring a stationary plush.
  constrain(p);
  function push(x: number, z: number, r: number) {
    const dx = p.x - x,
      dz = p.z - z,
      d = Math.hypot(dx, dz);
    if (d >= r) return;
    p.x = x + (d ? dx / d : 1) * r;
    p.z = z + (d ? dz / d : 0) * r;
  }
  for (const o of activeObstacles()) push(o.x, o.z, o.r + bodyRadius);
  for (const o of others) push(o.x, o.z, plushSpacing);
  if (free(p.x, p.z, others)) return;

  let best = Infinity,
    bestX = oldX,
    bestZ = oldZ;
  const moving = delta.lengthSq() > 0;
  for (const o of others) {
    if (Math.hypot(p.x - o.x, p.z - o.z) > plushSpacing * 2) continue;
    const angle = Math.atan2(p.z - o.z, p.x - o.x);
    for (let i = 0; i < 180; i++) {
      const a = angle + (Math.PI * i) / 90;
      const x = o.x + Math.cos(a) * plushSpacing,
        z = o.z + Math.sin(a) * plushSpacing;
      const err = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (
        err >= best ||
        (moving && Math.hypot(oldX - x, oldZ - z) > delta.length() + 0.07)
      )
        continue;
      if (free(x, z, others)) {
        best = err;
        bestX = x;
        bestZ = z;
      }
    }
  }
  p.set(bestX, 0, bestZ);
}
