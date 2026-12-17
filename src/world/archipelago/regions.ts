import { MathUtils, type Vector3 } from "three";

export const regions = [
  { id: "home", name: "蜜灣島", x: 0, z: 0, r: 28 },
  { id: "cape", name: "白帆燈塔", x: 0, z: -63, r: 21 },
  { id: "pines", name: "松果高地", x: -64, z: -17, r: 26 },
  { id: "farm", name: "向陽牧場", x: -49, z: 45, r: 24 },
  { id: "maple", name: "紅楓神社", x: 64, z: 0, r: 26 },
  { id: "crown", name: "星冠王城", x: 140, z: 0, r: 35 },
] as const;
export type Region = (typeof regions)[number];
export const [home, cape, pines, farm, maple, crown] = regions;
export const landInset = 0.65,
  railLimit = 2.02;
export const bridges = [
  [home, cape],
  [home, pines],
  [home, farm],
  [home, maple],
  [pines, cape],
  [pines, farm],
  [cape, maple],
  [maple, crown],
].map(([from, to]) => {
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
export function regionAt(x: number, z: number, margin = 0) {
  for (const r of regions) {
    if ((x - r.x) ** 2 + (z - r.z) ** 2 <= (r.r + margin) ** 2) return r;
  }
}
export function onLand(x: number, z: number, slack = 1e-7) {
  return !!(regionAt(x, z, slack - landInset) || bridgeAt(x, z, slack));
}
// Project a step onto the nearest bank or deck. This also lets the player
// slide along a rail and step sideways onto the beach at either end.
export function constrain(p: Vector3) {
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
  for (const r of regions) {
    const dx = p.x - r.x,
      dz = p.z - r.z;
    const k = (r.r - landInset) / Math.hypot(dx, dz);
    offer(r.x + k * dx, r.z + k * dz);
  }
  for (const b of bridges) {
    const dx = p.x - b.x,
      dz = p.z - b.z;
    const along = MathUtils.clamp(dx * b.u + dz * b.v, 0, b.length);
    const side = MathUtils.clamp(-dx * b.v + dz * b.u, -railLimit, railLimit);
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
  const d = Math.hypot(x, z);
  const shore = -0.72 * fade(d, r.r - 2.55, r.r);
  const mound = (u: number, v: number, top: number, base: number) =>
    1 - fade(Math.hypot(x - u, z - v), top, base);
  let ground = 0;
  switch (r.id) {
    case "crown":
      ground = 14 * (1 - fade(d, 13, 31.5));
      break;
    case "pines":
      ground = 7.4 * mound(-5, -4, 4, 19) + 2.6 * mound(10, 6, 2, 11);
      break;
    case "farm":
      ground = 1.7 * mound(-6, 1, 5, 18) + 0.7 * mound(9, 6, 2, 9);
      break;
    case "cape":
      ground = 3.5 * mound(-5, -3, 4, 15);
      break;
    case "maple":
      ground = 4.5 * mound(2, -7, 5, 16) + 2.2 * mound(-9, 8, 1, 10);
      break;
  }
  return ground * (1 - fade(d, r.r - 6, r.r - 3.25)) + shore;
}
// Local control points define routes on both the 3D terrain and the notebook.
export type Point = [number, number];
export const tracks: Record<Region["id"], Point[][]> = {
  home: [
    [
      [0, 0],
      [6, 0],
      [11, -1],
      [17, -2.5],
      [22, 0],
      [26, 0],
    ],
    [
      [-2, -5],
      [-8, -8],
      [-17, -8],
      [-22, -7.8],
      [-25, -6.6],
    ],
    [
      [-13, 8],
      [-15, 12],
      [-16, 15],
      [-19, 17.45],
    ],
    [
      [0, -17],
      [0, -21],
      [0, -26],
    ],
  ],
  cape: [
    [
      [0, 18],
      [0, 10],
      [4, 4],
      [3, -5],
      [-2, -10],
      [-10, -8],
      [-12, 1],
      [-7, 6],
      [0, 10],
    ],
    [
      [3, -5],
      [-1, -4],
      [-4, -1],
      [-7, 6],
    ],
  ],
  pines: [
    [
      [-15, 0],
      [-13, -10],
      [-4, -14],
      [8, -11],
      [15, -2],
      [11, 10],
      [1, 15],
      [-11, 12],
      [-15, 0],
    ],
    [
      [1, 15],
      [4, 8],
      [0, 2],
      [-4, 0],
      [-9, -2],
      [-13, -10],
    ],
  ],
  farm: [
    [
      [-15, 2],
      [-12, -9],
      [0, -13],
      [12, -10],
      [15, 1],
      [10, 11],
      [-3, 14],
      [-13, 10],
      [-15, 2],
    ],
    [
      [-15, 2],
      [-7, 3],
      [2, 2],
      [7, -3],
      [12, -10],
    ],
    [
      [2, 2],
      [5, 6],
      [10, 11],
    ],
  ],
  maple: [
    [
      [-23, 0],
      [-15, 0],
      [-9, 1.4],
      [0, 0],
      [8, 2],
      [15, 0],
      [23, 0],
    ],
    [
      [-15, 0],
      [-12, -9],
      [-2, -14],
      [9, -11],
      [14, -5],
      [15, 0],
    ],
    [
      [-9, 1.4],
      [-13, 8],
      [-6, 15],
      [5, 14],
      [11, 9],
      [8, 2],
    ],
    [
      [0, 0],
      [2, -5],
      [2, -8],
    ],
  ],
  crown: [
    [
      [-32, 0],
      [-28, 0],
      [-25, 4],
      [-20, 4],
      [-17, -3],
      [-14, -4],
      [-11, 0],
      [-6, 0],
      [0, 0],
      [3, 0],
    ],
    [
      [-28, 0],
      [-23, -15],
      [-8, -25],
      [12, -24],
      [25, -10],
      [26, 8],
      [14, 24],
      [-7, 26],
      [-23, 16],
      [-28, 0],
    ],
    [
      [-8, -25],
      [-5, -20],
      [-9, -14],
      [-10, -9],
      [-11, 0],
    ],
    [
      [-7, 26],
      [0, 21],
      [4, 16],
      [0, 12],
      [-6, 9],
      [-6, 0],
    ],
  ],
};
// Join each landing to the closest bend, never through the middle of a landmark.
for (const b of bridges)
  for (const [r, sign] of [
    [b.from, 1],
    [b.to, -1],
  ] as const) {
    if (r === home || r === crown) continue;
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
  const first = regionAt(a.x, a.z, -landInset);
  if (first && first === regionAt(b.x, b.z, -landInset)) return true;
  const dx = b.x - a.x,
    dz = b.z - a.z,
    length2 = dx * dx + dz * dz;
  if (length2 < 1e-12) return onLand(a.x, a.z);
  const spans: Point[] = [];
  for (const r of regions) {
    const x = r.x - a.x,
      z = r.z - a.z;
    const dot = x * dx + z * dz;
    const det = (r.r - landInset) ** 2 * length2 - (dx * z - dz * x) ** 2;
    if (det < 0) continue;
    const root = Math.sqrt(det);
    spans.push([(dot - root) / length2, (dot + root) / length2]);
  }
  for (const deck of bridges) {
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
      clip(x * v - z * u, dx * v - dz * u, -railLimit, railLimit)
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
