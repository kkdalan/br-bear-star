import type { Layer, Footprint } from "../regions/types";
import { realms, worldRegions } from "../regions";
import { MathUtils, type Vector3 } from "three";

import {
  regions,
  regionAt,
  surface,
  type Region,
  type Point,
} from "../regions";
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
export const landInset = 0.65,
  railLimit = 2.02;
export const bridges = surface.connections.map(([from, to]) => {
  const dx = to.x - from.x,
    dz = to.z - from.z;
  const span = Math.hypot(dx, dz);
  const u = dx / span,
    v = dz / span,
    entry = from.r - 3.25;
  return {
    from,
    to,
    u,
    v,
    x: from.x + u * entry,
    z: from.z + v * entry,
    length: span - entry - to.r + 3.25,
  };
});
export type Bridge = (typeof bridges)[number];
export function bridgeAt(x: number, z: number, extra = 0) {
  for (const b of bridges) {
    const dx = x - b.x,
      dz = z - b.z;
    const along = dx * b.u + dz * b.v;
    if (
      along >= -extra &&
      along <= b.length + extra &&
      Math.abs(dx * b.v - dz * b.u) <= railLimit + extra
    )
      return b;
  }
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
  decks: readonly Deck[];
  width: number;
};
function network(layer: Layer): Ground {
  if (layer === "surface")
    return { discs: regions, decks: bridges, width: railLimit };
  const discs: Footprint[] = [],
    decks: Deck[] = [];
  let width = railLimit;
  for (const r of realms[layer].regions) {
    const plan = r.platforms;
    if (!plan) {
      discs.push(r);
      continue;
    }
    width = plan.halfWidth;
    for (const disc of plan.islands)
      discs.push({ ...disc, x: r.x + disc.x, z: r.z + disc.z });
    for (const [a, b] of plan.lanes) {
      const from = plan.islands[a],
        to = plan.islands[b];
      const dx = to.x - from.x,
        dz = to.z - from.z,
        length = Math.hypot(dx, dz);
      decks.push({
        x: r.x + from.x,
        z: r.z + from.z,
        u: dx / length,
        v: dz / length,
        length,
      });
    }
  }
  return { discs, decks, width };
}
const grounds = {
  surface: network("surface"),
  underwater: network("underwater"),
  sky: network("sky"),
  stars: network("stars"),
};
function discAt(g: Ground, x: number, z: number, slack = 0) {
  return g.discs.find(
    (r) => (x - r.x) ** 2 + (z - r.z) ** 2 <= (r.r - landInset + slack) ** 2,
  );
}
export function onLand(
  x: number,
  z: number,
  slack = 1e-7,
  layer = activeLayer,
) {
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
// slide along a rail and step sideways onto the beach at either end.
export function constrain(p: Vector3) {
  const ground = grounds[activeLayer];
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
    const k = (r.r - landInset) / Math.hypot(dx, dz);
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
export function deckHeight(b: Bridge, x: number, z: number) {
  const t = MathUtils.clamp(
    ((x - b.x) * b.u + (z - b.z) * b.v) / b.length,
    0,
    1,
  );
  return 0.04 + Math.sin(Math.PI * t) * Math.min(0.85, b.length * 0.043);
}
const fade = MathUtils.smoothstep;
export function elevation(r: Region, x: number, z: number) {
  if (r.elevation) return r.elevation(x, z);
  const d = Math.hypot(x, z);
  const shore = -0.72 * fade(d, r.r - 2.55, r.r);
  const mound = (u: number, v: number, top: number, base: number) =>
    1 - fade(Math.hypot(x - u, z - v), top, base);
  let ground = 0;
  for (const [u, v, height, top, base] of r.mounds ?? [])
    ground += height * mound(u, v, top, base);
  return ground * (1 - fade(d, r.r - 6, r.r - 3.25)) + shore;
}
// Local control points define routes on both the 3D terrain and the notebook.
export const tracks: Record<string, Point[][]> = Object.fromEntries(
  [...regions, ...worldRegions.filter((r) => r.layer !== "surface")].map(
    (r) => [r.id, [...r.tracks]],
  ),
);
// Join each landing to the closest bend, never through the middle of a landmark.
for (const b of bridges)
  for (const [r, sign] of [
    [b.from, 1],
    [b.to, -1],
  ] as const) {
    if (!r.tracks.length || r.autoJoin === false) continue;
    const end: Point = [b.u * sign * (r.r - 2.7), b.v * sign * (r.r - 2.7)];
    const distance = ([x, z]: Point) => Math.hypot(end[0] - x, end[1] - z);
    const near = tracks[r.id][0].reduce((a, c) =>
      distance(a) < distance(c) ? a : c,
    );
    tracks[r.id].push([end, near]);
  }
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
    const det = (r.r - landInset) ** 2 * length2 - (dx * z - dz * x) ** 2;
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
