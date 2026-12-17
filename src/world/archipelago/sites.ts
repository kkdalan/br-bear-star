import { roadAt, coastAt } from "../geography/field";
import { regions, tracks, type Point, type Region } from "./regions";
export const structures = regions.flatMap((region) =>
  (region.structures ?? []).map((o) => ({ ...o, region })),
);
export const structuresBounds = regions.flatMap((region) =>
  [
    ...(region.structures ?? []),
    ...(region.blockers ?? []),
    ...(region.crags ?? []).map(([x, z]) => ({ x, z, r: 1.29 })),
  ].map(({ x, z, r }) => ({ x: region.x + x, z: region.z + z, r })),
);
export function sequence(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
export function besidePath(
  region: Region,
  x: number,
  z: number,
  margin: number,
) {
  return (
    roadAt(x + region.x, z + region.z) < margin ||
    tracks[region.id].some((path) =>
      path.slice(1).some(([a, b], i) => {
        const [u, v] = path[i],
          dx = a - u,
          dz = b - v;
        const t = Math.max(
          0,
          Math.min(1, ((x - u) * dx + (z - v) * dz) / (dx * dx + dz * dz || 1)),
        );
        return (u + dx * t - x) ** 2 + (v + dz * t - z) ** 2 < margin * margin;
      }),
    )
  );
}
export const woodland = regions.flatMap((region) => {
  const result: Point[] = [];
  const { count, seed, exclude } = region.forest;
  const rand = sequence(seed);
  for (let k = 0; result.length < count && k < 1100; k++) {
    const x = (rand() * 2 - 1) * (region.r - 3),
      z = (rand() * 2 - 1) * (region.r - 3);
    const d = Math.hypot(x, z);
    if (
      d > region.r - 4 ||
      coastAt(x + region.x, z + region.z) < 3 ||
      exclude?.(x, z, d) ||
      besidePath(region, x, z, 2.65) ||
      structuresBounds.some(
        (o) => Math.hypot(o.x - region.x - x, o.z - region.z - z) < o.r + 2,
      ) ||
      result.some(([a, b]) => Math.hypot(a - x, b - z) < 3.45)
    )
      continue;
    result.push([x, z]);
  }
  return result.map(([x, z]) => ({
    region,
    x: region.x + x,
    z: region.z + z,
    r: 0.43,
  }));
});
