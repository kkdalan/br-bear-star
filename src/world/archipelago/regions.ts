import { coastAt } from "../geography/field";
import { localHeight, pushAshore, shoreWidth } from "../geography/relief";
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
    return coastAt(x, z) >= -shoreWidth - slack || !!bridgeAt(x, z, slack);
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
// Project a step onto the nearest bank or deck. This also lets the player
// slide along a rail and step around the post onto the beach at either end.
export function constrain(p: Vector3) {
  const ground = grounds[activeLayer];
  if (activeLayer === "surface") resolveRailContact(p);
  if (onLand(p.x, p.z)) return;
  if (activeLayer === "surface") {
    pushAshore(p);
    resolveRailContact(p);
    return;
  }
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

// Intersect the segment with each circular shore and oriented bridge rectangle.
// A shortcut is safe only if their intervals cover the entire segment. Fixed
// sampling can miss narrow wedges of water next to a bridge landing.
export function continuousGround(a: Vector3, b: Vector3) {
  const ground = grounds[activeLayer];
  if (activeLayer === "surface") {
    if (crossesRail(a, b)) return false;
    const dx = b.x - a.x,
      dz = b.z - a.z;
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.36));
    for (let i = 0; i <= n; i++)
      if (!onLand(a.x + (dx * i) / n, a.z + (dz * i) / n)) return false;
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
