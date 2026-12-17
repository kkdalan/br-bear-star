import * as T from "three";
import { Pieces, mix, tau, weave, type XYZ } from "./loft";
import { rig } from "./rigging";

const common = { side: T.DoubleSide, vertexColors: true };
const grain = weave(true);
const varnish = new T.MeshStandardMaterial({
  ...common,
  map: grain,
  bumpMap: grain,
  bumpScale: 0.013,
  roughness: 0.39,
});
const enamel = new T.MeshStandardMaterial({ ...common, roughness: 0.53 });
const bronze = new T.MeshStandardMaterial({
  ...common,
  metalness: 0.58,
  roughness: 0.26,
});
const honey = 0xc18149,
  oak = 0x874324,
  teak = 0xb26b3e,
  ivory = 0xffefd3,
  tar = 0x3f281d,
  brass = 0xf8c973;
import { deckHeight } from "./layout";
const width = (t: number) =>
  0.043 + (1 - t ** 2.8) * (1.009 + 0.59 * Math.sin(Math.PI * t ** 0.82));
const sheer = (t: number) => 1.234 + 0.19 * (1 - t) ** 4 + 0.43 * t ** 5;
const length = (t: number) => mix(-3.55, 4.05, t);
const side = (t: number, s: number, h: number, lip = 0): XYZ => [
  s * (width(t) * Math.sqrt(1 - (1 - h) ** 2.1) * (0.91 + 0.09 * h) + lip),
  mix(-0.68, sheer(t), h),
  length(t) + (1 - h) ** 2 * (0.55 - 1.01 * t),
];
const masters = new Map<number, T.Group>();
// Positive Z points towards the stem. Each finish is one indexed mesh, and
// sister ships share the full set of geometries and materials.
export function sailboat(accent: number) {
  const old = masters.get(accent);
  if (old) return old.clone();
  const root = new T.Group(),
    wood = new Pieces(),
    trim = new Pieces(),
    metal = new Pieces();
  const line = (fn: (t: number) => XYZ, n = 28) =>
    Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const beam = (z: number) => width((z + 3.55) / 7.6);
  const rim = (z: number) => sheer((z + 3.55) / 7.6);
  const sheerline = (s: number, h: number, lip = 0) =>
    line((t) => side(t, s, h, lip));
  for (const s of [-1, 1]) {
    // Rounded bilges and overlapping strakes, with a boot stripe at the water.
    trim.panel(52, 14, 0x592e26, (t, y) => side(t, s, y * 0.46));
    for (let i = 0; i < 8; i++) {
      const h = 0.445 + 0.069 * i;
      const color =
        i === 0
          ? ivory
          : i >= 5
            ? accent
            : [0, 0x995733, 0xae6639, 0x94502c, 0xbb7444][i];
      wood.panel(
        52,
        3,
        color,
        (t, y) => side(t, s, h + 0.069 * y, 0.022 * (1 - y)),
        2.15,
        i * 0.179,
      );
    }
    trim.tube(sheerline(s, 0.909, 0.017), 0.022, ivory, 56);
    metal.tube(sheerline(s, 0.88, 0.023), 0.009, brass, 56);
    wood.tube(sheerline(s, 0.76, 0.025), 0.038, oak, 56);
    wood.panel(
      52,
      4,
      0x965532,
      (t, y) => [
        s * Math.max(0.01, width(t) - 0.074),
        mix(deckHeight - 0.04, sheer(t), y),
        length(t),
      ],
      2,
    );
    wood.tube(sheerline(s, 1), 0.068, teak, 64);
    metal.tube(sheerline(s, 0.986, 0.06), 0.012, brass, 64);
    for (let i = 1; i <= 15; i++) {
      const t = i / 16,
        z = length(t),
        x = s * (width(t) - 0.095);
      wood.rod([x, 0.94, z], [x, sheer(t), z], 0.035, honey);
    }
    // Brass stanchions, lifelines with a natural catenary and mooring cleats.
    const points = [-3.4, -2.29, -1.13, 0.05, 1.37, 2.45, 3.34, 3.98];
    const top = (z: number): XYZ => [s * (beam(z) - 0.034), rim(z) + 0.45, z];
    for (let i = 0; i < points.length; i++) {
      const z = points[i],
        h = rim(z),
        [x, y] = top(z);
      metal.rod([x, h, z], [x, y, z], 0.018, brass);
      metal.rod([x, h + 0.04, z], [x, h + 0.13, z], 0.038, brass, 0.024);
      metal.ellipsoid([x, y, z], [0.037, 0.037, 0.037], brass);
      if (i) {
        const a = top(points[i - 1]);
        trim.tube(
          [
            a,
            [(a[0] + x) * 0.5, (a[1] + y) * 0.5 - 0.078, (a[2] + z) * 0.5],
            top(z),
          ],
          0.014,
          0xc5a172,
          10,
        );
      }
    }
    for (const z of [-2.75, 2.11]) {
      const x = s * beam(z),
        y = rim(z) + 0.08;
      for (const d of [-0.07, 0.07])
        metal.rod([x, y, z + d], [x, y + 0.078, z + d], 0.023, brass);
      metal.rod(
        [x, y + 0.081, z - 0.17],
        [x, y + 0.081, z + 0.17],
        0.025,
        brass,
      );
    }
    for (const z of [-2.17, 0.98]) {
      const x = beam(z),
        h = rim(z);
      trim.tube(
        [
          [s * (x - 0.095), h + 0.02, z + 0.19],
          [s * x, h + 0.098, z],
          [s * (x + 0.166), h - 0.1, z],
        ],
        0.015,
        0xb89b76,
      );
      const u = s * (x + 0.166);
      trim.ellipsoid([u, h - 0.32, z], [0.116, 0.262, 0.116], ivory);
      for (const d of [-0.502, -0.134])
        trim.ellipsoid([u, h + d, z], [0.087, 0.091, 0.087], 0x234156);
    }
  }
  // Transom and stem close the loft, including the raked area below the water.
  for (const t of [0, 1]) {
    wood.panel(14, 24, teak, (u, h) => side(t, 2 * u - 1, h));
    trim.panel(16, 2, accent, (u, h) => {
      const p = side(t, 2 * u - 1, 0.79 + 0.19 * h);
      p[2] += (t ? 1 : -1) * 0.009;
      return p;
    });
    wood.rod(side(t, -1, 1), side(t, 1, 1), 0.065, oak);
  }
  wood.tube(
    line((h) => side(1, 0, h)),
    0.055,
    0x75361e,
  );
  // Narrow, individually caulked deck planks and a raised foredeck.
  const decks = [0xd59859, 0xe3a768, 0xf1bd81, 0xdea064, 0xe3ad72];
  wood.panel(54, 3, tar, (t, u) => [
    (2 * u - 1) * width(t),
    deckHeight - 0.009,
    length(t),
  ]);
  for (let i = 0; i < 17; i++) {
    wood.panel(
      58,
      1,
      decks[(i * 3) % 5],
      (t, u) => [
        ((2 * (i + 0.025 + 0.95 * u)) / 17 - 1) * width(t),
        deckHeight,
        length(t),
      ],
      2.8,
      i * 0.283,
    );
  }
  for (let i = 0; i < 11; i++) {
    const a = (i + 0.03) / 11,
      b = (i + 0.97) / 11;
    wood.panel(
      19,
      1,
      decks[i % 5],
      (u, w) => {
        const t = mix(0.711, 1, u);
        return [(2 * mix(a, b, w) - 1) * width(t), sheer(t) - 0.052, length(t)];
      },
      1.5,
      i * 0.23,
    );
  }
  wood.panel(13, 1, oak, (u, w) => [
    (2 * u - 1) * width(0.711),
    mix(0.95, sheer(0.711) - 0.05, w),
    length(0.711),
  ]);
  // Seat at the stern with longitudinal trim, bronze pins and a small tiller.
  for (let j = 0; j < 4; j++) {
    const z = -3.44 + j * 0.155;
    wood.panel(12, 1, j % 2 ? teak : honey, (u, w) => [
      (2 * u - 1) * (beam(z) - 0.06),
      1.235 - 0.02 * Math.sin(u * Math.PI),
      z + w * 0.144,
    ]);
    for (const s of [-1, 1])
      metal.ellipsoid(
        [s * (beam(z) - 0.17), 1.235, z + 0.07],
        [0.021, 0.009, 0.021],
        brass,
      );
  }
  wood.rod([0, 0.15, -3.58], [0, 1.64, -3.68], 0.068, oak);
  wood.rod([0, 1.61, -3.69], [0.48, 1.52, -2.82], 0.053, honey, 0.037);
  for (let i = 0; i < 6; i++) {
    const r = 0.192 + 0.023 * i;
    trim.add(
      new T.TorusGeometry(r, 0.016, 6, 38)
        .rotateX(-Math.PI / 2)
        .translate(-0.25, 1.253 + i * 0.009, 2.37),
      0xb99160,
    );
  }
  // Segmented rope-bound life ring on the visible quarter.
  const z = -2.81,
    x = -beam(z) - 0.11;
  for (let j = 0; j < 4; j++)
    for (const band of [true, false]) {
      const a = (j * Math.PI) / 2 + (band ? 0 : 0.35);
      const g = new T.TorusGeometry(
        0.292,
        0.077,
        10,
        21,
        band ? 0.35 : Math.PI / 2 - 0.35,
      );
      g.rotateZ(a).rotateY(-1.392).translate(x, 1.08, z);
      trim.add(g, band ? ivory : 0xe34e27);
    }
  trim.tube(
    [
      [x, 1.34, z],
      [x + 0.096, 1.46, z],
      [x + 0.26, 1.27, z],
    ],
    0.019,
    0xe1c997,
  );
  rig(root, wood, trim, metal, accent);
  wood.finish(root, varnish, "lapstrake-hull");
  trim.finish(root, enamel, "gunwales-and-ropes");
  metal.finish(root, bronze, "bronze-fittings");
  masters.set(accent, root);
  return root.clone();
}
