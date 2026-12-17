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
import { seaLevel } from "./regions/lagoon/basin";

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
  ...shops.flatMap(({ x, z }) => shopWalls(x, z, z < town.z ? 1 : -1)),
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
];

// Paths use the same metre-based coordinates for Canvas and SVG.
export const trail =
  "M0 -21 C4 -15 -4 -11 -2 -5 Q-1 -3 0 0 C-2 4 -8 3 -13 8 M0 0 C4 4 -3 8 0 13 L19 13 M-13 8 Q-10 17 0 13 " +
  pathData(home);
export const street = "M0 13 H19";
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
  if (activeLayer !== "surface") {
    const region = realms[activeLayer].regionAt(x, z);
    return region ? elevation(region, x - region.x, z - region.z) : 0;
  }
  // Follow the same continuous cloud surface over land, bridges and sea.
  if (onCloud) {
    const localZ = z - pines.z;
    return bankHeight(localZ, elevation(pines, x - pines.x, localZ));
  }
  if (x * x + z * z >= (radius - 4) ** 2) {
    const bridge = bridgeAt(x, z);
    if (bridge) return deckHeight(bridge, x, z);
    const r = regionAt(x, z, shoreWidth + 0.2);
    // Extend the sloping beach to ankle depth. Use the same height just
    // outside the movement limit for the foot-normal samples at the edge.
    const shelf = seaLevel - 0.34;
    if (!r) return shelf;
    const dx = x - r.x,
      dz = z - r.z;
    const floor = elevation(r, dx, dz);
    if (floor < shelf) return floor; // Preserve the lagoon's swimming channel.
    return MathUtils.lerp(
      floor,
      shelf,
      MathUtils.smoothstep(Math.hypot(dx, dz), r.r, r.r + shoreWidth),
    );
  }
  return homeElevation(x, z);
}
export function groundNormal(x: number, z: number, onCloud = false) {
  const d = 0.12;
  return new Vector3(
    heightAt(x - d, z, onCloud) - heightAt(x + d, z, onCloud),
    2 * d,
    heightAt(x, z - d, onCloud) - heightAt(x, z + d, onCloud),
  ).normalize();
}
