import type { Vector3 } from "three";
import { nearObstacles,guardianBody } from "../../world/layout";
export function blocked(x: number, z: number) {
  return nearObstacles(x, z).some(
    (o) => o!==guardianBody && Math.hypot(x - o.x, z - o.z) < o.r + 0.08,
  );
}
export function clearLane(a: Vector3, b: Vector3) {
  const steps = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.15);
  for (let i = 1; i <= steps; i++) {
    if (
      blocked(a.x + ((b.x - a.x) * i) / steps, a.z + ((b.z - a.z) * i) / steps)
    )
      return false;
  }
  return true;
}
