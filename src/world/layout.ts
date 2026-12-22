import { palaceFloor } from "./regions/crown/upperFloor";
import { stairHeight } from "./regions/crown/stairs";
import { king } from "./royalRoad";
import { briars } from "./thicket";
import { chapter, guardian, passageBlocked, targetSite } from "./chapter";
import { neighbourhood } from "../physics/neighbourhood";
import { trees as wildTrees, stones, fixtures } from "./geography/groves";
import { inlet, seafloor } from "./regions/reef/profile";
import { surfaceHeight } from "./geography/relief";
import { bankHeight } from "./regions/heaven/route";
import { facing } from "./buildings/dimensions";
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
  parasols,
  windmill,
  homeElevation,
} from "./regions/honey-bay/plan";
export * from "./regions/honey-bay/plan";
export const walkRadius = radius + shoreWidth;
export const guardianBody = { ...guardian, r: 2.18 };
export const obstacles = [
  { ...king, r: 1.12 },
  { x: 171, z: -111.14, r: 0.86 },
  ...[-2.42, -0.8, 0.8, 2.42].flatMap((dx) =>
    [-1.56, 0, 1.56].map((dz) => ({ x: 183 + dx, z: -100 + dz, r: 1.12 })),
  ),
  ...[-1, 1].flatMap((s) => [
    ...Array.from({ length: 10 }, (_, i) => ({
      x: guardian.x + s * (3.89 + i * 1.46),
      z: -222.18,
      r: 1.63,
    })),
    { x: guardian.x + 3.55 * s, z: -219.2, r: 1.36 },
  ]),
  ...[-18, -16.5, -15].flatMap((z) =>
    Array.from({ length: 5 }, (_, i) => ({ x: 1.5 + i * 1.75, z, r: 1.27 })),
  ),
  // A single footprint prevents sliding sideways on overlapping colliders.
  // Offset slightly behind the bullseye so old saves at its centre resolve in front.
  { x: targetSite.x, z: targetSite.z - 0.1, r: 0.81 },
  { x: 2, z: -11.6, r: 0.88 },
  { x: 8, z: -11.6, r: 0.88 },
  { x: -21, z: -153, r: 1.54 },
  { x: -21, z: -149.25, r: 0.64 },
  ...[-1, 1].flatMap((s) =>
    Array.from({ length: 17 }, (_, i) => ({
      x: -8 - i * 0.05 + s * 2.42,
      z: -224 - i * 0.75,
      r: 0.22,
    })),
  ),
  ...trees.map(([x, z]) => ({ x, z, r: 0.47 })),
  ...shops.flatMap(shopWalls),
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
const thicket = neighbourhood(briars);
const vineBounds = [...obstacles, ...briars];
const sealedBounds = [...vineBounds, guardianBody];
export function nearObstacles(x: number, z: number) {
  if (activeLayer !== "surface") return activeObstacles();
  const local = neighbours(x, z);
  if (chapter.crossed) return local;
  const vines = thicket(x, z);
  const nearby = vines.length ? local.concat(vines) : local;
  return passageBlocked() &&
    Math.abs(z - guardian.z) < 6 &&
    Math.abs(x - guardian.x) < 6
    ? nearby.concat(guardianBody)
    : nearby;
}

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
  if (activeLayer !== "surface") return localBounds[activeLayer];
  return chapter.crossed
    ? obstacles
    : passageBlocked()
      ? sealedBounds
      : vineBounds;
}
export function inPalace(x: number, z: number) {
  return x > 76.6 && x < 96 && Math.abs(z + 255) < 10;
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
  if (inPalace(x, z)) return palaceFloor(x, z);
  const bridge = bridgeAt(x, z);
  return bridge
    ? deckHeight(bridge, x, z)
    : (stairHeight(x, z) ?? surfaceHeight(x, z));
}
export function groundNormal(x: number, z: number, onCloud = false) {
  const d = 0.12;
  return new Vector3(
    heightAt(x - d, z, onCloud) - heightAt(x + d, z, onCloud),
    2 * d,
    heightAt(x, z - d, onCloud) - heightAt(x, z + d, onCloud),
  ).normalize();
}
