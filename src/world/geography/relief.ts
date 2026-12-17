import { MathUtils } from "three";
import { regions, type Region } from "../regions";
import { bridges } from "../archipelago/bridges";
import { coastAt, roadAt, coastGrid, index, sample } from "./field";
import { bounds, landmass, peaks, clearings } from "./plan";
import { seaLevel } from "../regions/lagoon/basin";
const { smoothstep: fade, lerp } = MathUtils;
export const shoreWidth = 2.4;
const levels: Record<string, number> = {
  pines: 18,
  forest: 3,
  crown: 17,
  summit: 21,
  maple: 5,
  glacier: 13,
  farm: 2,
};
const height = new Float32Array(coastGrid.length).fill(seaLevel - 0.34);
const { west, east, north, south } = bounds;
function relief(x: number, z: number, d: number) {
  if (d <= 0) return seaLevel - 0.34 * fade(-d, 0, shoreWidth);
  const land = landmass(x, z);
  const shelf =
    land === "frost"
      ? 12
      : land === "ember"
        ? 1.4
        : 1.1 + 13 * fade(-z, 82, 276);
  const ripple =
    Math.sin(x * 0.041 + Math.cos(0.07 * z)) * Math.cos(z * 0.067) +
    0.54 * Math.sin(x * 0.131 + 0.068 * z) +
    0.31 * Math.cos(z * 0.23 - 0.073 * x);
  let h = shelf + (1.35 + ripple) * 1.55;
  let ridge = 0;
  for (const [a, b, peak, r] of peaks) {
    if (Math.abs(a - x) > r || Math.abs(b - z) > r) continue;
    const t = Math.hypot(x - a, z - b) / r;
    ridge = Math.max(ridge, peak * Math.max(0, 1 - t) ** 1.4);
  }
  h += ridge * (1 + ripple * 0.07);
  const path = roadAt(x, z);
  h -= 0.44 * ripple * (1 - fade(path, 2, 10));
  for (const r of regions) {
    const u = x - r.x,
      v = z - r.z;
    if (Math.abs(u) > r.r + 22 || Math.abs(v) > r.r + 22) continue;
    const delta = Math.hypot(u, v);
    if (delta > r.r + 22) continue;
    let local = levels[r.id] ?? 0;
    for (const [a, b, peak, top, base] of r.mounds ?? [])
      local += peak * (1 - fade(Math.hypot(u - a, v - b), top, base));
    if (r.elevation) local += r.elevation(u, v);
    h = lerp(local, h, fade(delta, r.r - 1, r.r + 22));
  }
  for (const c of clearings) {
    if (Math.abs(x - c.at[0]) > c.r + 4 || Math.abs(z - c.at[1]) > c.r + 4)
      continue;
    if (c.r === 8)
      h *= fade(Math.hypot(x - c.at[0], z - c.at[1]), c.r, c.r + 4);
  }
  const shelfWidth = land === "frost" ? 29 : land === "ember" ? 13 : 23;
  // Grade the banks and keep both ends of every deck flush with the road.
  for (const bridge of bridges) {
    const along = (x - bridge.x) * bridge.u + (z - bridge.z) * bridge.v;
    const across = (x - bridge.x) * bridge.v - (z - bridge.z) * bridge.u;
    h *= fade(
      Math.hypot(across, along - MathUtils.clamp(along, 0, bridge.length)),
      4.5,
      25,
    );
  }
  const water = seaLevel * (1 - fade(d, 0, 2.65));
  return Math.min(0, h) + Math.max(0, h) * fade(d, 2, shelfWidth) + water;
}
for (let z = north; z <= south; z++)
  for (let x = west, k = index(west, z); x <= east; x++, k++)
    if (coastGrid[k] > -3) height[k] = relief(x, z, coastGrid[k]);

// Grade the approaches to the passes, while leaving the natural relief off
// the paths. Two bidirectional sweeps propagate the low end of each slope.
for (const sign of [1, -1, 1, -1]) {
  for (
    let z = sign === 1 ? north + 1 : south - 1;
    z > north && z < south;
    z += sign
  )
    for (
      let x = sign === 1 ? west + 1 : east - 1;
      x > west && x < east;
      x += sign
    ) {
      const i = index(x, z);
      if (height[i] < 0.1 || roadAt(x, z) > 10) continue;
      const rise = 0.43 + 0.88 * fade(roadAt(x, z), 3, 10);
      height[i] = Math.min(
        height[i],
        height[i - sign] + rise,
        height[i - sign * (east - west + 1)] + rise,
      );
    }
}
// Sample the same diagonal as the tiled PlaneGeometry, so shoes and terrain
// coincide even at a sharp crest. Water outside the wading shelf is not land.
export function surfaceHeight(x: number, z: number) {
  const a = Math.floor(x),
    b = Math.floor(z);
  if (a < west || a >= east || b < north || b >= south) return seaLevel - 0.34;
  const i = index(a, b),
    n = east - west + 1,
    u = x - a,
    v = z - b;
  return u + v <= 1
    ? height[i] * (1 - u - v) + height[i + 1] * u + height[i + n] * v
    : height[i + n + 1] * (u + v - 1) +
        height[i + 1] * (1 - v) +
        height[i + n] * (1 - u);
}
export function localHeight(r: Region, x: number, z: number) {
  return surfaceHeight(r.x + x, r.z + z);
}
export function pushAshore(p: { x: number; z: number }) {
  for (let k = 0; k < 6; k++) {
    const d = coastAt(p.x, p.z);
    if (d >= -shoreWidth) return;
    const dx = coastAt(p.x + 0.25, p.z) - coastAt(p.x - 0.25, p.z),
      dz = coastAt(p.x, p.z + 0.25) - coastAt(p.x, p.z - 0.25);
    const correction = (0.00001 - d - shoreWidth) / (Math.hypot(dx, dz) || 1);
    p.x += dx * correction;
    p.z += dz * correction;
  }
}
export function snowCover(x: number, z: number, h: number) {
  return landmass(x, z) === "frost"
    ? fade(-z + h * 0.42 + Math.sin(x * 0.091) * 4, 466, 513)
    : fade(h, 34, 49) * fade(-z, 234, 296);
}
