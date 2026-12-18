import { Vector2 } from "three";
import { landmass, seaRoutes } from "../../world/geography/plan";
import type { Point } from "../../world/regions/types";

// The large central survey and the two marginal charts share north but not a
// scale. Compress only the open straits, never distances within a landmass.
export const plates = {
  main: { scale: 1.47, cx: 785, cy: 705 },
  frost: { scale: 0.65, cx: 814, cy: 441 },
  ember: { scale: 0.803, cx: 622, cy: 635 },
};
function project(x: number, z: number) {
  const { cx, cy, scale } = plates[landmass(x, z)];
  return new Vector2(cx + x * scale, cy + z * scale);
}
const straitWidth = 18;
const sails = seaRoutes.map(({ from, to }) => {
  const a = project(...from.sea),
    b = project(...to.sea);
  const [x, z] = from.sea,
    dx = to.sea[0] - x,
    dz = to.sea[1] - z;
  const horizontal = !!dx;
  return { x, z, dx, dz, a, b, horizontal };
});
export function paper(x: number, z: number) {
  for (const r of sails) {
    const t = r.horizontal ? (x - r.x) / r.dx : (z - r.z) / r.dz;
    const offset = r.horizontal ? z - r.z : x - r.x;
    if (t > 0 && t < 1 && Math.abs(offset) < straitWidth) {
      const p = r.a.clone().lerp(r.b, t);
      if (r.horizontal) p.y += offset;
      else p.x += offset;
      return p;
    }
  }
  return project(x, z);
}
export function world(u: number, v: number): Point {
  for (const { a, b, x, z, dx, dz, horizontal } of sails) {
    const t = horizontal ? (u - a.x) / (b.x - a.x) : (v - a.y) / (b.y - a.y);
    if (t <= 0 || t >= 1) continue;
    const offset = horizontal
      ? v - a.y - (b.y - a.y) * t
      : u - a.x - (b.x - a.x) * t;
    if (Math.abs(offset) < straitWidth)
      return [
        x + dx * t + (horizontal ? 0 : offset),
        z + dz * t + (horizontal ? offset : 0),
      ];
  }
  const p = plates[plateAt(u, v)];
  return [(u - p.cx) / p.scale, (v - p.cy) / p.scale];
}
export function plateAt(u: number, v: number) {
  return v < 150 ? "frost" : u < 221 ? "ember" : "main";
}
export const survey = { scale: plates.main.scale, paper, world };
