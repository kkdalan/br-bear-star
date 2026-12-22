import { cottages, shops } from "../regions/honey-bay/plan";
import { containsShop } from "../buildings/dimensions";
import { regions } from "../regions";
import { woodlandPacks } from "../habitats";
import { coastAt, roadAt } from "./field";
import { onStairApproach } from "../regions/crown/approach";
import { centres, clearings, landmass, bounds } from "./plan";
import { surfaceHeight, snowCover } from "./relief";
import { sequence } from "../archipelago/sites";

export type Species = "broadleaf" | "maple" | "fir" | "snow";
export interface Tree {
  x: number;
  z: number;
  y: number;
  size: number;
  r: number;
  kind: Species;
}
export const trees: Tree[] = [];
export const stones: Tree[] = [];
// A short list of intersections where a clear sight line matters more than
// random planting. Signs use the same positions as their collision volumes.
export const waymarks: [number, number, string][] = [
  [-62, -7, "向陽牧場"],
  [-184, -89, "暮潮港"],
  [-118, -149, "松果高地"],
  [-38, -109, "白樺湖畔"],
  [9, -79, "紅楓神社"],
  [50, -125, "星冠王城"],
  [38, -296, "北風港"],
  [188, -148, "星見之丘"],
  [50, 59, "珍珠海域"],
  [58, -525, "冰雪王國"],
  [-588, -96, "火焰山"],
];
export const seats: [number, number, number][] = [
  [-21, -146, 1.12],
  [-130, -153, 0.1],
  [30, -299, 1.57],
  [53, 63, 0.9],
  [253, -212, Math.PI],
];
for (const mark of waymarks) {
  const [x, z] = mark;
  for (let a = 0; roadAt(mark[0], mark[1]) < 3.7 && a < 80; a++) {
    mark[0] = x + Math.cos(a * 2.4) * 5;
    mark[1] = z + Math.sin(a * 2.4) * 5;
  }
}
export const fixtures = [
  ...waymarks.map(([x, z]) => ({ x, z, r: 1.16 })),
  ...seats.map(([x, z]) => ({ x, z, r: 1.64 })),
];
const rand = sequence(41382);
for (let j = bounds.north; j < bounds.south; j += 6)
  for (let i = bounds.west; i < bounds.east; i += 6) {
    const x = i + 1.4 + rand() * 3.2,
      z = j + 1.4 + rand() * 3.2;
    const d = coastAt(x, z),
      land = landmass(x, z);
    if (
      (Math.abs(x) < 95 &&
        Math.abs(z) < 78 &&
        shops.some((s) => containsShop(s, x, z, 3.6))) ||
      fixtures.some((f) => Math.hypot(f.x - x, f.z - z) < 4) ||
      (Math.abs(x + 8) < 6 && z < -213 && z > -237) ||
      (Math.abs(x - 5) < 7 && Math.abs(z + 15) < 8) ||
      d < 1.5 ||
      roadAt(x, z) < 3.35 ||
      regions.some((r) => (r.x - x) ** 2 + (r.z - z) ** 2 < (r.r + 1) ** 2) ||
      clearings.some((c) => Math.hypot(x - c.at[0], z - c.at[1]) < c.r + 2)
    )
      continue;
    const y = surfaceHeight(x, z);
    const kind: Species =
      land === "frost" || snowCover(x, z, y) > 0.55
        ? "snow"
        : x > 98 && z > -160
          ? "maple"
          : z < -185 || y > 15
            ? "fir"
            : "broadleaf";
    const size = 0.74 + rand() * 0.51;
    const forest =
      0.48 +
      0.23 * Math.sin(x * 0.033 + 0.07 * z) +
      0.27 * Math.cos(z * 0.074 - 0.025 * x) +
      0.12 * Math.cos(x * 0.21);
    if ((d < 4.5 || land === "ember" || y > 33) && rand() < 0.41) {
      stones.push({ x, y, z, size, kind, r: 0.82 * size });
      continue;
    }
    if (
      land === "ember" ||
      d < 4.2 ||
      y > 37 ||
      Math.hypot(x - 260, z + 217) < 43
    )
      continue;
    if (rand() < (z > 10 ? 0.36 : land === "frost" ? 0.6 : 1) * forest)
      trees.push({ x, y, z, kind, r: 0.42 * size, size });
  }

// Keep the extra canopy in the shared map and collision catalogue. A separate
// seed leaves every other district and the original woodland unchanged.
const forestRand = sequence(6032);
const nearby = [...trees, ...stones, ...fixtures].filter(
  (t) => Math.abs(t.x + 12) < 40 && t.z < -100 && t.z > -225,
);
for (let i = 0; i < 1500; i++) {
  const x = -36 + forestRand() * 50,
    z = -112 - forestRand() * 104;
  if (
    coastAt(x, z) < 3 ||
    roadAt(x, z) < 3.45 ||
    woodlandPacks.some((pack) =>
      pack.sites.some(([a, b]) => Math.hypot(x - a, z - b) < 3),
    ) ||
    Math.hypot(x + 5, z + 153) < 24 ||
    Math.hypot(x + 16, z + 117) < 5 ||
    Math.hypot(x + 8, z + 220) < 13 ||
    Math.hypot(x + 21, z + 153) < 7 ||
    fixtures.some((f) => Math.hypot(f.x - x, f.z - z) < 4) ||
    nearby.some((t) => Math.hypot(t.x - x, t.z - z) < 3.95)
  )
    continue;
  const size = 1.24 + forestRand() * 0.74;
  const tree: Tree = {
    x,
    z,
    y: surfaceHeight(x, z),
    kind: forestRand() < (z < -181 ? 0.56 : 0.31) ? "fir" : "broadleaf",
    r: 0.42 * size,
    size,
  };
  trees.push(tree);
  nearby.push(tree);
}
// Leave a clear view of the cabin from the path in front of each porch and up the castle steps.
for (const group of [trees, stones]) {
  for (let i = group.length - 1; i >= 0; i--) {
    const { x, z } = group[i];
    if (
      onStairApproach(x - centres.crown[0], z - centres.crown[1]) ||
      cottages.some((c) => Math.abs(x - c.x) < 6 && z > c.z && z < c.z + 18)
    )
      group.splice(i, 1);
  }
}
