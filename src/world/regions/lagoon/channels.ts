import { MathUtils } from "three";
import type { Point } from "../types";

// The channel centreline is shared by the reef survey, the rock ledges,
// the sand shelf and the small shoals of fish. All distances are in metres.
export function channelDistance(
  x: number,
  z: number,
  channel: readonly Point[],
) {
  let best = Infinity;
  for (let i = 1; i < channel.length; i++) {
    const [a, b] = channel[i - 1],
      u = channel[i][0] - a,
      v = channel[i][1] - b;
    const t = MathUtils.clamp(
      ((x - a) * u + (z - b) * v) / (u * u + v * v),
      0,
      1,
    );
    best = Math.min(best, (x - a - t * u) ** 2 + (z - b - t * v) ** 2);
  }
  return Math.sqrt(best);
}
export const tideway: Point[] = [
  [-31, 27],
  [-23, 27],
  [-15, 20],
  [-15, 10],
  [-9, 5],
  [4, 5],
  [11, -1],
  [11, -11],
  [20, -17],
  [29, -14],
  [32, -9],
];
export const pearlLight = { x: 32, z: -9, r: 1.86 };
export const returnPool: Point = [27, -14];
export function channelProfile(x: number, z: number) {
  const d = channelDistance(x, z, tideway);
  const rough =
    0.43 * Math.sin(x * 0.77 - z * 0.21) + 0.38 * Math.sin(z * 0.51 + x * 0.38);
  const width =
    5.6 +
    0.75 * Math.cos(z * 0.53) +
    rough +
    Math.max(0, 1 - Math.hypot(x - pearlLight.x, z - pearlLight.z) / 11) * 2.4;
  const floor =
    -1.94 -
    (1.12 + 0.36 * rough) * (1 - MathUtils.smoothstep(d, 0, width - 1.5)) +
    MathUtils.smoothstep(d, width - 2.5, width + 1.8) * (2.1 + rough * 0.21);
  return { floor, bank: d - width };
}
export function reefBed(x: number, z: number) {
  return channelProfile(x, z).floor;
}
export const ravine: Point[] = [
  [0, 19],
  [0, 14],
  [-11, 6],
  [-11, 2],
  [10, -10],
  [10, -14],
  [-10, -26],
  [-10, -30],
  [0, -40],
  [0, -46],
];
// Keep the usable lane continuous, including inside bends. No invisible
// barrier: every exclusion circle is also rendered as a rock.
export function ledgeField(
  path: Point[],
  area: [number, number, number, number],
  gap: number,
  seed: number,
) {
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rocks = [];
  for (let z = area[1]; z <= area[3]; z += 3.18)
    for (let x = area[0]; x <= area[2]; x += 3.18) {
      const a = x + (rnd() - 0.5) * 1.3,
        b = z + (rnd() - 0.5) * 1.3;
      const d = channelDistance(a, b, path);
      if (d < gap + 1.25 || d > gap + 11) continue;
      const r = Math.min(d - gap, 2.1 + rnd() * 1.87);
      const height =
        2.7 + rnd() * 4.6 + Math.max(0, 4 - Math.abs(d - gap - 5.6));
      rocks.push({ x: a, z: b, r, height, yaw: rnd() * Math.PI });
    }
  return rocks;
}
