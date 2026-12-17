import { Vector3 } from "three";
import { obstacles, walkRadius } from "../world/layout";

export const bodyRadius = 0.46;
export const plushSpacing = 1.73;

export function move(p: Vector3, delta: Vector3, other?: Vector3) {
  p.add(delta);
  p.y = 0;
  p.clampLength(0, walkRadius);
  function push(x: number, z: number, r: number) {
    const dx = p.x - x,
      dz = p.z - z,
      d = Math.hypot(dx, dz);
    if (d < r) {
      p.x = x + (d ? dx / d : 1) * r;
      p.z = z + (d ? dz / d : 0) * r;
    }
  }
  for (const o of obstacles) push(o.x, o.z, o.r + bodyRadius);
  if (!other) return;
  // Resolve contact on the moving plush only. At the shore or next to a
  // trunk, find the nearest free point on the stationary plush's perimeter.
  push(other.x, other.z, plushSpacing);
  const free = (x: number, z: number) =>
    Math.hypot(x, z) <= walkRadius + 1e-7 &&
    obstacles.every(
      (o) => Math.hypot(x - o.x, z - o.z) >= o.r + bodyRadius - 1e-7,
    );
  if (free(p.x, p.z)) return;
  const angle = Math.atan2(p.z - other.z, p.x - other.x);
  for (let i = 1; i <= 90; i++) {
    for (const sign of [-1, 1]) {
      const a = angle + (sign * i * Math.PI) / 90;
      const x = other.x + Math.cos(a) * plushSpacing,
        z = other.z + Math.sin(a) * plushSpacing;
      if (free(x, z)) {
        p.set(x, 0, z);
        return;
      }
    }
  }
}
