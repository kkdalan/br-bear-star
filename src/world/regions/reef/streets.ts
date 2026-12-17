import { MathUtils } from "three";
import type { Point } from "../types";
import { palaceZ } from "./profile";

// Twelve separate shopping streets open onto an outer promenade. The first
// and last few metres are radial for a clear view through the stone arches.
export const streetsCount = 12;
export const outer = 96;
export const inner = 37;
export function avenue(id: number, progress: number): Point {
  const t = MathUtils.clamp(progress, 0, 1);
  const r = MathUtils.lerp(outer, inner, t);
  const a =
    (id * Math.PI * 2) / streetsCount +
    1.49 * Math.log(outer / r) * (1 - 0.94 * Math.exp(-t * 13));
  return [Math.sin(a) * r, palaceZ + Math.cos(a) * r];
}
export function crossSection(id: number, t: number) {
  const [x, z] = avenue(id, t);
  const [ax, az] = avenue(id, t - 0.002),
    [bx, bz] = avenue(id, t + 0.002);
  const d = Math.hypot(bx - ax, bz - az);
  const u = (bx - ax) / d,
    v = (bz - az) / d;
  return { x, z, u, v };
}
export const gates = Array.from({ length: streetsCount }, (_, id) => {
  const theta = (id * Math.PI * 2) / streetsCount;
  const [x, z] = avenue(id, 0);
  const posts = [-1, 1].map((side) => ({
    x: x + side * 4.6 * Math.cos(theta),
    z: z - side * 4.6 * Math.sin(theta),
    r: 0.57,
  }));
  return { x, z, theta, posts };
});
const occupied = gates.flatMap((g) => g.posts);
const names = [
  "珊瑚",
  "海星",
  "水母",
  "海葡萄",
  "琉璃",
  "貝殼",
  "潮音",
  "海馬",
  "月光",
  "海葵",
  "珍珠",
  "海風",
];
export const streets = Array.from({ length: streetsCount }, (_, i) => {
  const line = Array.from({ length: 65 }, (_, k) => avenue(i, k / 64));
  const lots = [];
  let step = 0;
  for (let k = 0; k < 14; k++) {
    const t = 0.07 + k * 0.066;
    const { x, z, u, v } = crossSection(i, t);
    for (const side of [-1, 1]) {
      const home = (k + (side > 0 ? 0 : 2) + i) % 4 === 0;
      const offset = (home ? 6.27 : 5.15) * side;
      const site = {
        x: x - offset * v,
        z: z + offset * u,
        r: home ? 2.49 : 2.02,
      };
      // Adjacent streets converge near the inner ring. Leave a gap rather
      // than placing the backs of two houses inside one another.
      if (
        occupied.some(
          (p) => Math.hypot(site.x - p.x, site.z - p.z) < p.r + site.r + 0.23,
        )
      )
        continue;
      occupied.push(site);
      lots.push({
        ...site,
        yaw: Math.atan2(side * v, -side * u),
        home,
        style: (i + k + (side > 0 ? 1 : 0)) % 6,
        seed: i * 50 + step++,
      });
    }
  }
  return { id: i, name: names[i] + "街", line, lots };
});
export const promenade = (radius: number) =>
  Array.from({ length: 97 }, (_, i) => {
    const a = (i * Math.PI) / 48;
    return [Math.sin(a) * radius, palaceZ + Math.cos(a) * radius] as Point;
  });
