import { trees as wildTrees } from "../world/geography/groves";
import { coastAt, roadAt } from "../world/geography/field";
import { landmass } from "../world/geography/plan";
import { MathUtils } from "three";
import { bridgeAt, regionAt } from "../world/archipelago/regions";
import { woodland, besidePath } from "../world/archipelago/sites";
import {
  grassRadius,
  heightAt,
  shops,
  trees,
  town,
  windmill,
  trail,
} from "../world/layout";
import { shopPlan } from "../world/buildings/plan";
import { glacier, lagoon } from "../world/regions";
import { snowPines } from "../world/regions/glacier";
import { palms } from "../world/regions/lagoon";
import { seaLevel } from "../world/regions/lagoon/basin";
import type { Layer } from "../world/regions/types";
import type { Surface } from "./foley";

const foliage = [
  ...trees.map(([x, z]) => ({ x, z })),
  ...woodland,
  ...wildTrees,
  ...palms.map(([x, z]) => ({ x: x + lagoon.x, z: z + lagoon.z })),
  ...snowPines.map(([x, z]) => ({ x: x + glacier.x, z: z + glacier.z })),
];
const path = new Path2D(trail);
const pen = document.createElement("canvas").getContext("2d")!;
pen.lineWidth = 1.68;
export const near = (d: number, start: number, end: number) =>
  1 - MathUtils.smoothstep(d, start, end);

export function shopAt(x: number, z: number) {
  return shops.find(
    (shop) =>
      Math.abs(shop.x - x) < shopPlan.halfWidth &&
      Math.abs(shop.z - z) < shopPlan.halfDepth,
  );
}

export function surfaceAt(layer: Layer, x: number, z: number): Surface {
  if (layer === "stars") return "star";
  if (layer === "sky") return "cloud";
  const bridge = bridgeAt(x, z);
  if (bridge) return bridge.to.paving ? "stone" : "wood";
  const r = regionAt(x, z);
  if (!r)
    return landmass(x, z) === "frost"
      ? "snow"
      : landmass(x, z) === "ember"
        ? "stone"
        : coastAt(x, z) < 2.5
          ? "sand"
          : roadAt(x, z) < 1.7
            ? "dirt"
            : "grass";
  const a = x - r.x,
    b = z - r.z;
  if (r.biome === "snow") return "snow";
  if (r.biome === "lava") return "stone";
  if (r.id === "shoals") return "sand";
  if (r.biome === "lagoon")
    return Math.abs(a) < 2.22 && b > 1.76 && b < 9.92 ? "wood" : "sand";
  const d = Math.hypot(a, b);
  if (r.id === "home") {
    if (shopAt(x, z)) return "wood";
    if (Math.abs(z - town.z) < 2.8 && x >= -2.6 && x <= 21.6) return "stone";
    if (d > grassRadius(Math.atan2(b, a))) return "sand";
    return d > 3.7 && pen.isPointInStroke(path, x, z) ? "dirt" : "grass";
  }
  if (besidePath(r, a, b, 1.44)) return r.paving ? "stone" : "dirt";
  return coastAt(x, z) < 2.5 ? "sand" : "grass";
}

export function wading(x: number, z: number) {
  return heightAt(x, z) < seaLevel;
}

// The listener follows the selected plush. A camera zoom or a friend on
// another layer must not bring a distant sea or forest into the mix.
export function habitat(layer: Layer, x: number, z: number) {
  const r = layer === "surface" ? regionAt(x, z) : undefined;
  const u = x - (r?.x ?? 0),
    v = z - (r?.z ?? 0);
  const inside = r?.id === "home" && !!shopAt(x, z);
  const snow = r?.biome === "snow",
    lava = r?.biome === "lava";
  const ground = layer === "surface";
  const coast = near(coastAt(x, z), 1.6, 16);
  const bay =
    r?.id === "shoals"
      ? 1
      : r === lagoon
        ? Math.max(
            near(Math.hypot(u, v + 7), 6, 19),
            near(Math.abs(v + 9), 1, 9),
          )
        : 0;
  const sea = ground ? Math.max(coast, bay) * (inside ? 0.17 : 1) : 0;
  let nearest = Infinity;
  if (ground && !lava && !inside)
    for (const t of foliage)
      nearest = Math.min(nearest, (x - t.x) ** 2 + (z - t.z) ** 2);
  const leaves = near(Math.sqrt(nearest), 2.8, 12);
  const meadow =
    ground && landmass(x, z) === "main" && !inside && !snow && !lava && !bay;
  const mill =
    r?.id === "home"
      ? near(Math.hypot(x - windmill.x, z - windmill.z), 3, 13)
      : 0;
  return {
    sea,
    inside,
    snow,
    lava,
    leaves,
    meadow,
    mill,
    layer,
    ground,
    heat: lava ? 0.34 + 0.66 * near(Math.hypot(u, v + 5), 14, 33) : 0,
  };
}
