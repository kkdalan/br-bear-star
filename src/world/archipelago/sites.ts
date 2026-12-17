import {
  regions,
  home,
  crown,
  cape,
  pines,
  maple,
  farm,
  tracks,
  type Point,
  type Region,
} from "./regions";

export const structures = [
  { region: cape, x: -5, z: -3, r: 1.75, kind: "light" },
  { region: farm, x: -6, z: -2, r: 3.35, kind: "barn" },
  { region: pines, x: -5, z: -5, r: 2.8, kind: "chalet" },
  { region: maple, x: 2, z: -10, r: 2.68, kind: "temple" },
  { region: crown, x: 0, z: 10.7, r: 1.2, kind: "telescope" },
] as const;
type Blocker = { x: number; z: number; r: number };
export const structuresBounds: Blocker[] = structures.map((s) => ({
  x: s.region.x + s.x,
  z: s.region.z + s.z,
  r: s.r,
}));
function block(region: Region, x: number, z: number, r: number) {
  structuresBounds.push({ x: region.x + x, z: region.z + z, r });
}
for (const side of [-1, 1]) {
  for (const z of [-6, -3]) block(maple, 2 + side * 2.2, z, 0.27);
  block(crown, -9, side * 4.35, 1.74);
  block(crown, 5.7, side * 7.2, 2.03);
  for (const x of [-6.8, -4.2, -1.6, 1, 3.6]) block(crown, x, side * 8.6, 1.42);
  for (const z of [2.2, 4.7]) block(crown, 5.4, side * z, 2.52);
  block(crown, -8.9, side * 6.8, 1.2);
}
block(crown, 5.8, 0, 2.9);
block(crown, -1, 0, 1.43);
block(farm, -9.8, -2.9, 1.35);
// Granite outcrops share their footprint with the path planner.
export const crags: Point[] = [
  [-17, -7],
  [-16, 7],
  [-20, -9],
  [-20, 9],
  [-12, -14],
  [2, -16],
  [14, -11],
  [18, 4],
  [11, 14],
  [-8, 14],
];
for (const [x, z] of crags) block(crown, x, z, 1.29);
export function sequence(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
export function besidePath(
  region: Region,
  x: number,
  z: number,
  margin: number,
) {
  return tracks[region.id].some((path) =>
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
  );
}
export const woodland = regions.flatMap((region, i) => {
  const result: Point[] = [];
  const rand = sequence(2831 + i);
  const count = [0, 13, 44, 17, 34, 31][i];
  for (let k = 0; result.length < count && k < 1100; k++) {
    const x = (rand() * 2 - 1) * (region.r - 3),
      z = (rand() * 2 - 1) * (region.r - 3);
    const d = Math.hypot(x, z);
    if (
      region === home ||
      d > region.r - 4 ||
      (region === crown && (d < 16 || (x < 0 && Math.abs(z) < 7))) ||
      (region === maple && Math.abs(z) < 3.8) ||
      (region === farm && Math.abs(z) < 10 && Math.abs(x) < 11) ||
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
