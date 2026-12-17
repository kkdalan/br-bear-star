import { ShapeUtils, Vector2 } from "three";
import { walkRadius } from "../../world/layout";

// The notebook exaggerates the coves. These bearings pair the actual shore
// (metres, north = -Z) with the artist's outline (1536 × 1024 pencil drawing).
type Point = [number, number];
const coast: [number, Point[]][] = [
  [
    -180,
    [
      [257, 472],
      [267, 439],
      [302, 399],
      [306, 368],
    ],
  ],
  [
    -161,
    [
      [262, 340],
      [207, 324],
      [150, 319],
      [128, 276],
      [103, 268],
      [34, 294],
      [21, 277],
      [47, 222],
      [104, 187],
      [163, 218],
      [228, 220],
      [278, 204],
    ],
  ],
  [
    -132,
    [
      [329, 169],
      [385, 145],
      [412, 97],
      [462, 78],
    ],
  ],
  [
    -112,
    [
      [541, 54],
      [613, 59],
      [721, 29],
    ],
  ],
  [
    -90,
    [
      [773, 58],
      [841, 38],
      [903, 37],
      [950, 65],
    ],
  ],
  [
    -70,
    [
      [1009, 55],
      [1046, 91],
      [1111, 91],
      [1164, 126],
      [1200, 139],
      [1226, 184],
      [1207, 211],
    ],
  ],
  [
    -49,
    [
      [1150, 235],
      [1104, 264],
      [1074, 301],
      [1068, 348],
    ],
  ],
  [
    -25,
    [
      [1082, 380],
      [1131, 399],
      [1185, 425],
      [1239, 432],
      [1247, 451],
      [1234, 482],
    ],
  ],
  [
    -6,
    [
      [1267, 499],
      [1377, 499],
      [1438, 526],
      [1471, 560],
    ],
  ],
  [
    6,
    [
      [1488, 604],
      [1476, 639],
      [1437, 661],
      [1372, 662],
      [1327, 676],
    ],
  ],
  [
    20,
    [
      [1283, 705],
      [1275, 730],
      [1298, 776],
      [1290, 804],
      [1257, 855],
    ],
  ],
  [
    43,
    [
      [1191, 889],
      [1101, 938],
      [1020, 939],
      [960, 976],
    ],
  ],
  [
    70,
    [
      [917, 977],
      [881, 956],
      [867, 903],
      [829, 878],
    ],
  ],
  [
    92,
    [
      [758, 833],
      [664, 837],
      [592, 832],
    ],
  ],
  [
    112,
    [
      [525, 851],
      [476, 883],
      [411, 945],
      [355, 967],
      [266, 954],
      [232, 933],
    ],
  ],
  [
    139,
    [
      [184, 880],
      [184, 843],
      [216, 775],
      [253, 730],
      [267, 687],
    ],
  ],
  [
    158,
    [
      [236, 653],
      [163, 622],
      [118, 613],
      [45, 628],
      [35, 609],
      [72, 576],
      [203, 573],
      [277, 607],
      [335, 595],
    ],
  ],
  [
    172,
    [
      [357, 553],
      [333, 519],
      [276, 498],
    ],
  ],
];
const inner = 14;
const origin = new Vector2(768, 510);
function radial(degrees: number, r: number) {
  const a = (degrees * Math.PI) / 180;
  return new Vector2(r * Math.cos(a), r * Math.sin(a));
}
function anchor(angle: number) {
  const world = radial(angle, inner);
  return {
    world,
    ink: new Vector2(origin.x + 22 * world.x, origin.y + 16.4 * world.y),
  };
}
const edges = coast.map(([angle, points], i) => {
  const next = coast[i + 1]?.[0] ?? 180;
  return points.map(([x, y], j) => {
    const bearing = angle + ((next - angle) * j) / points.length;
    return {
      ink: new Vector2(x, y),
      world: radial(bearing, walkRadius),
      bearing,
    };
  });
});
const outline = edges.flat();
export const landPath =
  "M" + outline.map(({ ink }) => ink.x + " " + ink.y).join("L") + "Z";

// The playable boundary is a circle, the triangles meet along straight chords.
// Fit the outer band to those chords so even the tips of the capes are reachable.
function fitCoast(point: Vector2, toPaper: boolean) {
  const r = point.length();
  if (r <= inner) return point;
  const angle = (Math.atan2(point.y, point.x) * 180) / Math.PI;
  const i = outline.findIndex((p) => p.bearing > angle);
  const start = outline[i < 0 ? outline.length - 1 : i - 1].bearing;
  const end = i < 0 ? 180 : outline[i].bearing;
  const mid = (start + end) / 2;
  const chord =
    (walkRadius * Math.cos(((end - mid) * Math.PI) / 180)) /
    Math.cos(((angle - mid) * Math.PI) / 180);
  const ratio = (chord - inner) / (walkRadius - inner);
  return point.setLength(inner + (r - inner) * (toPaper ? ratio : 1 / ratio));
}

// Each curved sector maps to a convex patch of game land. Triangulating in
// paper space keeps even the narrow headlands reversible without moving props.
const patches = coast.flatMap(([a], i) => {
  const j = (i + 1) % coast.length;
  const start = anchor(a),
    end = anchor(coast[j][0]);
  const strip = [start, ...edges[i], edges[j][0], end];
  const cells = ShapeUtils.triangulateShape(
    strip.map((p) => p.ink),
    [],
  );
  return [
    [{ world: new Vector2(), ink: origin }, start, end],
    ...cells.map((t) => t.map((k) => strip[k])),
  ];
});
function transform(
  [a, b, c]: (typeof patches)[number],
  from: "ink" | "world",
  to: "ink" | "world",
) {
  const u = b[from].clone().sub(a[from]),
    v = c[from].clone().sub(a[from]);
  const det = u.cross(v);
  const p = b[to].clone().sub(a[to]),
    q = c[to].clone().sub(a[to]);
  return (x: number, y: number) => {
    const dx = x - a[from].x,
      dy = y - a[from].y;
    const s = (dx * v.y - dy * v.x) / det,
      t = (u.x * dy - u.y * dx) / det;
    if (s < -1e-7 || t < -1e-7 || s + t > 1.0000001) return;
    return new Vector2(
      a[to].x + s * p.x + t * q.x,
      a[to].y + s * p.y + t * q.y,
    );
  };
}
const forward = patches.map((t) => transform(t, "world", "ink"));
const inverse = patches.map((t) => transform(t, "ink", "world"));
export function onPaper(x: number, z: number) {
  const pos = fitCoast(new Vector2(x, z), true);
  for (const convert of forward) {
    const point = convert(pos.x, pos.y);
    if (point) return point;
  }
  // Outside the walking boundary, e.g. during a debug teleport.
  return origin.clone();
}
export function onIsland(x: number, y: number) {
  for (const convert of inverse) {
    const point = convert(x, y);
    if (point) return fitCoast(point, false);
  }
}

// Scan each patch once, in a small alpha texture. Never warp the artwork.
export function shadeIsland(
  scale: number,
  paint: (col: number, row: number, x: number, z: number) => void,
) {
  patches.forEach((corners, i) => {
    const xs = corners.map((c) => c.ink.x / scale),
      ys = corners.map((c) => c.ink.y / scale);
    const xmax = Math.ceil(Math.max(...xs)),
      ymax = Math.ceil(Math.max(...ys));
    const xmin = Math.floor(Math.min(...xs)),
      ymin = Math.floor(Math.min(...ys));
    for (let y = ymin; y < ymax; y++)
      for (let x = xmin; x < xmax; x++) {
        const world = inverse[i]((x + 0.5) * scale, (y + 0.5) * scale);
        if (!world) continue;
        fitCoast(world, false);
        paint(x, y, world.x, world.y);
      }
  });
}
