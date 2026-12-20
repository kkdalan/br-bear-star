import { neighbourhood } from "../physics/neighbourhood";
import { trees as wildTrees, stones, fixtures } from "./geography/groves";
import { inlet, seafloor } from "./regions/reef/profile";
import { surfaceHeight } from "./geography/relief";
import { bankHeight } from "./regions/heaven/route";
import { shopWalls } from "./buildings/plan";
import {
  home,
  pines,
  bridges,
  regions,
  activeLayer,
  shoreWidth,
  bridgeAt,
  deckHeight,
  regionAt,
  elevation,
  pathData,
} from "./archipelago/regions";
import { structuresBounds, woodland } from "./archipelago/sites";
import { realms } from "./regions";
import { MathUtils, Vector3 } from "three";
import { offshoreRocks } from "./geography/seaMarks";

// World coordinates in metres. North is -Z on both the chart and the island.
import {
  radius,
  trees,
  shops,
  town,
  parasols,
  windmill,
  homeElevation,
} from "./regions/honey-bay/plan";
export * from "./regions/honey-bay/plan";
export const walkRadius = radius + shoreWidth;
export const obstacles = [
  ...trees.map(([x, z]) => ({ x, z, r: 0.47 })),
  ...shops.flatMap(({ x, z, kind }) =>
    shopWalls(x, z, z < town.z ? 1 : -1, kind),
  ),
  ...parasols.map(({ x, z }) => ({ x, z, r: 0.21 })),
  { ...windmill, r: 2.26 },
  ...regions.flatMap((r) =>
    (r.signs ?? []).map(({ at: [x, z] }) => ({
      x: r.x + x,
      z: r.z + z,
      r: 1.11,
    })),
  ),
  ...bridges.flatMap((b) =>
    [-1, 1].map((s) => {
      const d = s === 1 ? 0 : b.length;
      return {
        x: b.x + d * b.u + b.v * 4.05 * s,
        z: b.z + d * b.v - b.u * 4.05 * s,
        r: 1.12,
      };
    }),
  ),
  ...structuresBounds,
  ...woodland,
  ...wildTrees,
  ...stones,
  ...fixtures,
  ...offshoreRocks,
];
const neighbours = neighbourhood(obstacles);
export const nearObstacles = (x: number, z: number) =>
  activeLayer === "surface" ? neighbours(x, z) : activeObstacles();

// Paths use the same metre-based coordinates for Canvas and SVG.
export const trail =
  "M0 -21 C4 -15 -4 -11 -2 -5 Q-1 -3 0 0 C-8 0 -11 0 -13 8 M0 0 C.1 4 -.1 8 0 13 L19 13 M-13 8 Q-12 13 -9 13 L0 13 " +
  pathData(home);
export const street = "M-10 13 H19";
const localBounds = Object.fromEntries(
  Object.values(realms).map((layer) => [
    layer.id,
    layer.regions.flatMap((r) =>
      (r.blockers ?? []).map((o) => ({ x: r.x + o.x, z: r.z + o.z, r: o.r })),
    ),
  ]),
);
export function activeObstacles() {
  return activeLayer === "surface" ? obstacles : localBounds[activeLayer];
}
export function heightAt(x: number, z: number, onCloud = false) {
  if (activeLayer === "underwater") return seafloor(x, z + inlet);
  if (activeLayer !== "surface") {
    const region = realms[activeLayer].regionAt(x, z);
    return region ? elevation(region, x - region.x, z - region.z) : 0;
  }
  // Follow the same continuous cloud surface over land, bridges and sea.
  if (onCloud) {
    const localZ = z - pines.z;
    return bankHeight(localZ, elevation(pines, x - pines.x, localZ));
  }
  const bridge = bridgeAt(x, z);
  return bridge ? deckHeight(bridge, x, z) : surfaceHeight(x, z);
}
export function groundNormal(x: number, z: number, onCloud = false) {
  const d = 0.12;
  return new Vector3(
    heightAt(x - d, z, onCloud) - heightAt(x + d, z, onCloud),
    2 * d,
    heightAt(x, z - d, onCloud) - heightAt(x, z + d, onCloud),
  ).normalize();
}
