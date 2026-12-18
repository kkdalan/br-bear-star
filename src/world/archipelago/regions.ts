import { shoreAt } from "../geography/seaMarks";
import {
  above,
  bedBounds,
  seaBounds,
  inReef,
} from "../geography/waterCoordinates";
import { seaLevel } from "../regions/lagoon/basin";
import { localHeight, surfaceHeight, shoreWidth } from "../geography/relief";
export { shoreWidth } from "../geography/relief";
import type { Layer, Footprint } from "../regions/types";
import { MathUtils, type Vector3 } from "three";
import {
  realms,
  worldRegions,
  regions,
  surface,
  type Region,
  type Point,
} from "../regions";
import {
  bridges,
  bridgeAt,
  bridgeShape,
  railLimit,
  type Bridge,
} from "./bridges";
import { crossesRail, resolveRailContact } from "./rails";
export {
  bridges,
  bridgeAt,
  railLimit,
  deckHeight,
  type Bridge,
} from "./bridges";
export {
  regions,
  regionAt,
  home,
  cape,
  pines,
  farm,
  maple,
  crown,
  type Region,
  type Point,
} from "../regions";
export const landInset = 0.65;
// Reuse the steering tolerance at the very edge, where a projected step
// can land a few floating-point units beyond the nominal shelf.
const edgeTolerance = 1e-7;
export function walkerRegion(layer: Layer, x: number, z: number) {
  if (layer === "surface" && !onLand(x, z, edgeTolerance, layer)) return;
  const region = realms[layer].regionAt(x, z);
  if (region || layer !== "surface" || bridgeAt(x, z)) return region;
  return surface.regionAt(x, z, shoreWidth + edgeTolerance);
}
// The active camera, click targets and navigation all share one layer.
// Group the walkable discs and connectors once, including the floating islands.
export let activeLayer: Layer = "surface";
export function useLayer(layer: Layer) {
  activeLayer = layer;
}
type Deck = Pick<Bridge, "u" | "v" | "x" | "z" | "length">;
type Ground = {
  discs: readonly Footprint[];
  inset: number;
  decks: readonly Deck[];
  width: number;
};
function network(layer: Layer): Ground {
  if (layer === "surface")
    return {
      discs: regions,
      inset: -shoreWidth,
      decks: bridges,
      width: railLimit,
    };
  const discs: Footprint[] = [],
    decks: Deck[] = [];
  let width = 0;
  for (const r of realms[layer].regions) {
    const plan = r.platforms;
    if (!plan) {
      discs.push(r);
      continue;
    }
    width = plan.halfWidth;
    for (const disc of plan.islands)
      discs.push({ ...disc, x: r.x + disc.x, z: r.z + disc.z });
    for (const [a, b, bends = []] of plan.lanes) {
      let from = plan.islands[a];
      // Round joints cover the small wedge between successive deck rectangles.
      const joints = bends.map(([x, z]) => ({ x, z, r: width + landInset }));
      for (const joint of joints)
        discs.push({ ...joint, x: r.x + joint.x, z: r.z + joint.z });
      for (const to of [...joints, plan.islands[b]]) {
        const dx = to.x - from.x,
          dz = to.z - from.z,
          length = Math.hypot(dx, dz);
        if (length > 0)
          decks.push({
            x: r.x + from.x,
            z: r.z + from.z,
            u: dx / length,
            v: dz / length,
            length,
          });
        from = to;
      }
    }
  }
  return { discs, inset: landInset, decks, width };
}
const grounds = {
  surface: network("surface"),
  underwater: network("underwater"),
  sky: network("sky"),
  stars: network("stars"),
};
function discAt(g: Ground, x: number, z: number, slack = 0) {
  return g.discs.find(
    (r) => (x - r.x) ** 2 + (z - r.z) ** 2 <= (r.r - g.inset + slack) ** 2,
  );
}
export function onLand(
  x: number,
  z: number,
  slack = edgeTolerance,
  layer = activeLayer,
) {
  if (layer === "surface")
    return shoreAt(x, z) >= -shoreWidth - slack || !!bridgeAt(x, z, slack);
  const g = grounds[layer];
  if (discAt(g, x, z, slack)) return true;
  for (const b of g.decks) {
    const dx = x - b.x,
      dz = z - b.z,
      t = dx * b.u + dz * b.v;
    if (
      t >= -slack &&
      t <= b.length + slack &&
      Math.abs(dx * b.v - dz * b.u) <= g.width + slack
    )
      return true;
  }
  return false;
}
// A swimmer can cross the entire chart, including the gaps between islands.
export function navigable(
  x: number,
  z: number,
  layer = activeLayer,
  slack = edgeTolerance,
) {
  if (layer !== "surface" && layer !== "underwater")
    return onLand(x, z, slack, layer);
  const bounds = layer === "surface" ? seaBounds : bedBounds;
  // The original cavern also runs below the rocky banks of the shoals.
  if (
    layer === "underwater" &&
    !inReef(x, z) &&
    surfaceHeight(...above(x, z)) >= seaLevel - 0.4
  )
    return false;
  return (
    x >= bounds.west &&
    x <= bounds.east &&
    z >= bounds.north &&
    z <= bounds.south
  );
}
export function constrain(p: Vector3) {
  const ground = grounds[activeLayer];
  if (activeLayer === "surface" || activeLayer === "underwater") {
    const bounds = activeLayer === "surface" ? seaBounds : bedBounds;
    p.x = MathUtils.clamp(p.x, bounds.west, bounds.east);
    p.z = MathUtils.clamp(p.z, bounds.north, bounds.south);
    if (activeLayer === "surface") resolveRailContact(p);
    return;
  }
  if (onLand(p.x, p.z)) return;
  let dist = Infinity,
    x = 0,
    z = 0;
  function offer(a: number, b: number) {
    const d = (p.x - a) ** 2 + (p.z - b) ** 2;
    if (d < dist) {
      dist = d;
      x = a;
      z = b;
    }
  }
  for (const r of ground.discs) {
    const dx = p.x - r.x,
      dz = p.z - r.z;
    const k = (r.r - ground.inset) / Math.hypot(dx, dz);
    offer(r.x + k * dx, r.z + k * dz);
  }
  for (const b of ground.decks) {
    const dx = p.x - b.x,
      dz = p.z - b.z;
    const along = MathUtils.clamp(dx * b.u + dz * b.v, 0, b.length);
    const side = MathUtils.clamp(
      -dx * b.v + dz * b.u,
      -ground.width,
      ground.width,
    );
    offer(b.x + b.u * along - b.v * side, b.z + b.v * along + b.u * side);
  }
  p.set(x, 0, z);
}
export function elevation(r: Region, x: number, z: number) {
  return r.layer === "surface"
    ? localHeight(r, x, z)
    : (r.elevation?.(x, z) ?? 0);
}
// Local control points define routes on both the 3D terrain and the notebook.
export const tracks: Record<string, Point[][]> = Object.fromEntries(
  [...regions, ...worldRegions.filter((r) => r.layer !== "surface")].map(
    (r) => [r.id, [...r.tracks]],
  ),
);
export function pathData(r: Region) {
  return tracks[r.id]
    .map((points) => {
      let path = "M" + points[0];
      for (let i = 1; i < points.length - 1; i++) {
        const [x, z] = points[i],
          [a, b] = points[i + 1];
        path += " Q" + x + " " + z + " " + (x + a) / 2 + " " + (z + b) / 2;
      }
      return path + " L" + points.at(-1);
    })
    .join(" ");
}

// Only railings interrupt a surface crossing. Other worlds use the union
// of their circular platforms and the rectangles connecting them.
export function continuousGround(a: Vector3, b: Vector3) {
  const ground = grounds[activeLayer];
  if (activeLayer === "surface")
    return navigable(a.x, a.z) && navigable(b.x, b.z) && !crossesRail(a, b);
  if (activeLayer === "underwater") {
    const steps = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.35);
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      if (!navigable(MathUtils.lerp(a.x, b.x, t), MathUtils.lerp(a.z, b.z, t)))
        return false;
    }
    return true;
  }
  const first = discAt(ground, a.x, a.z);
  if (first && first === discAt(ground, b.x, b.z)) return true;
  const dx = b.x - a.x,
    dz = b.z - a.z,
    length2 = dx * dx + dz * dz;
  if (length2 < 1e-12) return onLand(a.x, a.z);
  const spans: Point[] = [];
  for (const r of ground.discs) {
    const x = r.x - a.x,
      z = r.z - a.z;
    const dot = x * dx + z * dz;
    const det = (r.r - ground.inset) ** 2 * length2 - (dx * z - dz * x) ** 2;
    if (det < 0) continue;
    const root = Math.sqrt(det);
    spans.push([(dot - root) / length2, (dot + root) / length2]);
  }
  for (const deck of ground.decks) {
    const x = a.x - deck.x,
      z = a.z - deck.z;
    let enter = 0,
      exit = 1;
    const clip = (p: number, v: number, lo: number, hi: number) => {
      if (Math.abs(v) < 1e-10) return p >= lo - 1e-7 && p <= hi + 1e-7;
      const l = (lo - p) / v,
        h = (hi - p) / v;
      enter = Math.max(enter, Math.min(l, h));
      exit = Math.min(exit, Math.max(l, h));
      return enter <= exit;
    };
    const { u, v, length } = deck;
    if (
      clip(x * u + z * v, dx * u + dz * v, 0, length) &&
      clip(x * v - z * u, dx * v - dz * u, -ground.width, ground.width)
    )
      spans.push([enter, exit]);
  }
  let reached = 0;
  for (const [lo, hi] of spans.sort((p, q) => p[0] - q[0])) {
    if (lo > reached + 1e-7) break;
    reached = Math.max(hi, reached);
    if (reached >= 1 - 1e-7) return true;
  }
  return false;
}
