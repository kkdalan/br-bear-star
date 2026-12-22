import { MathUtils } from "three";
import { shops } from "../regions/honey-bay/plan";
import { facing, front, lot } from "../buildings/dimensions";
import { regions, type Region } from "../regions";
import { bridges } from "../archipelago/bridges";
import { roadAt, coastGrid, index } from "./field";
import { shoreGrid } from "./seaMarks";
import { gradeApproaches } from "../regions/crown/approach";
import { bounds, centres, landmass, peaks, clearings } from "./plan";
import { seaLevel } from "../regions/lagoon/basin";
import { shoreWidth, waterDepth, ledgeRise } from "./bathymetry";
export { shoreWidth };
const { smoothstep: fade, lerp } = MathUtils;
const levels: Record<string, number> = {
  pines: 18,
  forest: 3,
  crown: 17,
  summit: 21,
  maple: 5,
  glacier: 13,
  farm: 2,
};
const height = new Float32Array(coastGrid.length);
const { west, east, north, south } = bounds;
function relief(x: number, z: number, d: number) {
  if (d <= 0) return seaLevel - waterDepth(x, z);
  if (d > coastGrid[index(x, z)]) {
    // Low wind-shaped crests, with a gentle grade right through the surf.
    const ridge = Math.sin(0.57 * x + 0.28 * z + Math.sin(0.44 * z));
    const rise = d * (0.19 + 0.035 * ridge);
    return seaLevel + rise / (1 + 0.055 * d);
  }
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
  return (
    Math.min(0, h) +
    Math.max(0, h) * fade(d, 2, shelfWidth) +
    water +
    ledgeRise(x, z, d)
  );
}
for (let z = north; z <= south; z++)
  for (let x = west, k = index(west, z); x <= east; x++, k++)
    height[k] = relief(x, z, shoreGrid[k]);

// Blend the outlying home sites into the rolling meadow beyond the town.
for (const site of shops) {
  if (Math.hypot(site.x, site.z) < 30) continue;
  for (let z = site.z - 19; z <= site.z + 19; z++)
    for (let x = site.x - 19; x <= site.x + 19; x++) {
      const distance = Math.hypot(
        Math.max(0, Math.abs(x - site.x) - 6),
        Math.max(0, Math.abs(z - site.z) - 10),
      );
      const i = index(x, z);
      if (height[i] > 0) height[i] *= fade(distance, 0, 11);
    }
}
// Level the complete shop foundations, including the grid vertices
// interpolated under the back corners beyond the village's flat centre.
for (const shop of shops) {
  const { w, back } = lot(shop.kind),
    side = facing(shop);
  const rearZ = shop.z - side * back,
    frontZ = shop.z + side * (shop.kind === "home" ? 5 : front);
  for (
    let z = Math.floor(Math.min(rearZ, frontZ));
    z <= Math.ceil(Math.max(rearZ, frontZ));
    z++
  ) {
    height.fill(
      0,
      index(Math.floor(shop.x - w), z),
      index(Math.ceil(shop.x + w), z) + 1,
    );
  }
}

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
// The broad terrain pass can leave a steep lip where it meets a road.
// Grade the three approaches last so the ground mesh and stonework agree.
const [castleX, castleZ] = centres.crown;
for (let dz = -56; dz <= 56; dz++)
  for (let dx = -56; dx <= 56; dx++) {
    const i = index(castleX + dx, castleZ + dz);
    height[i] = gradeApproaches(dx, dz, height[i]);
  }

// Sample the same diagonal as the tiled PlaneGeometry, so shoes and terrain
// coincide even at a sharp crest or on the sloping bed of a river.
export function surfaceHeight(x: number, z: number) {
  const a = Math.floor(x),
    b = Math.floor(z);
  if (a < west || a >= east || b < north || b >= south)
    return seaLevel - waterDepth(x, z);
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
export function snowCover(x: number, z: number, h: number) {
  return landmass(x, z) === "frost"
    ? fade(-z + h * 0.42 + Math.sin(x * 0.091) * 4, 466, 513)
    : fade(h, 34, 49) * fade(-z, 234, 296);
}
