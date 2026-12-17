import { centres, bounds } from "../world/geography/plan";
import type { Layer, Point } from "../world/regions/types";
import { coastAt } from "../world/geography/field";

const old: Partial<Record<keyof typeof centres, Point>> = {
  home: [0, 0],
  cape: [0, -63],
  farm: [-49, 45],
  pines: [-64, -17],
  maple: [64, 0],
  crown: [140, 0],
  volcano: [-133, 16],
  glacier: [78, -77],
  lagoon: [18, 70],
};
const radii: { [id: string]: number } = {
  home: 28,
  cape: 21,
  pines: 26,
  farm: 24,
  maple: 26,
  crown: 35,
  volcano: 34,
  glacier: 34,
  lagoon: 22,
};
// A legacy bridge may no longer exist. Place the traveller on the nearer
// bank, facing as before. Keep cloud coordinates relative to their new ridge.
function relocate(x: number, z: number, onCloud = false): Point {
  let best = Infinity,
    target: Point = [0, 0];
  for (const id of Object.keys(old) as (keyof typeof centres)[]) {
    if (onCloud && id !== "pines") continue;
    const [u, v] = old[id]!,
      dx = x - u,
      dz = z - v,
      d = Math.hypot(dx, dz);
    const gap = d - radii[id];
    if (gap >= best) continue;
    best = gap;
    const fraction = gap <= 2.41 || onCloud ? 1 : (radii[id] - 3.5) / d;
    const [a, b] = centres[id];
    target = [a + dx * fraction, b + dz * fraction];
    if (!onCloud && coastAt(...target) < -2.4)
      target = [a + dx * fraction * 0.76, b + dz * fraction * 0.76];
  }
  return target;
}
export function migrateCoasts(data: {
  points: Record<string, [number, number, number]>;
  layers?: Record<string, Layer>;
  cloudWalkers?: string[];
  gridRadius?: number;
  explored?: number[];
}) {
  for (const [id, p] of Object.entries(data.points)) {
    if (
      (data.layers?.[id] ?? "surface") !== "surface" ||
      !Array.isArray(p) ||
      p.length !== 3 ||
      !p.every(Number.isFinite)
    )
      continue;
    [p[0], p[1]] = relocate(
      p[0],
      p[1],
      Array.isArray(data.cloudWalkers) && data.cloudWalkers.includes(id),
    );
  }
  const r = data.gridRadius ?? 28,
    span = 2 * r + 1;
  if (!Number.isSafeInteger(r) || r < 1 || !Array.isArray(data.explored))
    return;
  const radius = Math.max(...Object.values(bounds).map(Math.abs));
  data.explored = data.explored
    .filter((k) => Number.isInteger(k) && k >= 0 && k < span * span)
    .map((k) => {
      const [x, z] = relocate((k % span) - r, Math.floor(k / span) - r);
      return (
        (Math.round(z) + radius) * (radius * 2 + 1) + Math.round(x) + radius
      );
    });
  data.gridRadius = radius;
}
