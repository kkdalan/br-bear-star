import { chart, links, nodes } from "../world/regions/stars/chart";
import { trail, foot, skyX } from "../world/regions/heaven/route";
import type { Point, Layer } from "../world/regions/types";
import type { OtherPages } from "../world/journal";
import { realms } from "../world/regions";

// Old save positions are in metres. Keep each platform's local offsets and
// move the lengthwise coordinate of each lane, preserving the lateral one.
function remap(layer: Layer, x: number, z: number): Point {
  if (layer === "sky") {
    if (z <= 1) return [x, z];
    return [x, z >= 17 ? foot + z - 17 : 1 + ((z - 1) * trail.run) / 16];
  }
  if (layer !== "stars") return [x, z];
  const i = chart.findIndex((p) => Math.hypot(x - p.x, z - p.z) < p.r);
  if (i >= 0) return [nodes[i].x + x - chart[i].x, nodes[i].z + z - chart[i].z];
  let nearest = Infinity;
  let result: Point = [x, z];
  for (const [a, b] of links) {
    const p = chart[a],
      q = chart[b],
      dx = q.x - p.x,
      dz = q.z - p.z;
    const t = Math.max(
      0,
      Math.min(1, ((x - p.x) * dx + (z - p.z) * dz) / (dx * dx + dz * dz)),
    );
    const acrossX = x - p.x - dx * t,
      acrossZ = z - p.z - dz * t;
    const d = Math.hypot(acrossX, acrossZ);
    if (d >= nearest) continue;
    nearest = d;
    result = [
      nodes[a].x * (1 - t) + nodes[b].x * t + acrossX,
      nodes[a].z * (1 - t) + nodes[b].z * t + acrossZ,
    ];
  }
  return result;
}
export function migrateTrails(
  points: Record<string, [number, number, number]>,
  layers?: Record<string, Layer>,
  pages?: OtherPages,
  alreadyLong = false,
) {
  // Saves from the straight climb retain their height and distance from
  // the middle of the path. Move the corresponding pencil marks with them.
  function update(layer: Layer, x: number, z: number): Point {
    const [u, v] = alreadyLong ? [x, z] : remap(layer, x, z);
    return [layer === "sky" ? u + skyX(v) : u, v];
  }
  for (const layer of ["sky", "stars"] as const) {
    if (alreadyLong && layer !== "sky") continue;
    for (const [id, p] of Object.entries(points)) {
      if (
        layers?.[id] !== layer ||
        !Array.isArray(p) ||
        p.length !== 3 ||
        !p.every(Number.isFinite)
      )
        continue;
      [p[0], p[1]] = update(layer, p[0], p[1]);
    }
    const page = pages?.[layer];
    if (
      !page ||
      !Array.isArray(page.progress) ||
      !Number.isSafeInteger(page.radius)
    )
      continue;
    const r = page.radius,
      span = 2 * r + 1;
    const radius = realms[layer].regions[0].r;
    page.progress = page.progress
      .filter((k) => Number.isInteger(k) && k >= 0 && k < span * span)
      .map((k) => {
        const [x, z] = update(layer, (k % span) - r, Math.floor(k / span) - r);
        return (
          (Math.round(z) + radius) * (2 * radius + 1) + Math.round(x) + radius
        );
      });
    page.radius = radius;
  }
}
