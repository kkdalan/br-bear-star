import { MathUtils, Vector3 } from "three";

// World coordinates in metres. North is -Z on both the chart and the island.
export const radius = 28;
export const walkRadius = radius - 0.65;
export const hill = { x: -13, z: 8, radius: 10, height: 3.35 };
export interface Vista {
  yaw: number;
  pitch: number;
  zoom: number;
}
export const places = [
  {
    name: "貝殼海灘",
    x: -4.6,
    z: -20.8,
    view: { yaw: 0.06, pitch: 0.066, zoom: 0.75 },
  },
  {
    name: "風車山丘",
    x: hill.x,
    z: hill.z,
    view: { yaw: 0.49, pitch: 0.16, zoom: 0.73 },
  },
  {
    name: "蜜糖小城",
    x: 9,
    z: 13,
    view: { yaw: -1.35, pitch: 0.23, zoom: 0.8 },
  },
  { name: "花朵草地", x: 0, z: 0, view: { yaw: 0, pitch: 0.131, zoom: 1 } },
];

export const trees = [
  [6, -7],
  [-5.45, -4.85],
  [11, 3],
  [-8, 13],
  [-16, -10],
  [16, -8],
  [-20, 0],
  [-3, 18],
  [-11, 19],
  [18, 0],
  [22, 8],
  [7, 22],
  [-19, 12],
  [-10, -13],
  [11, -14],
  [1, 23],
  [-21, -5],
];
export function cherry(x: number, z: number) {
  return x === 6 || x === -8 || z === 0 || x === -16 || z === 22 || x === -19;
}
export const shops = [
  { x: 3.6, z: 8.6, color: 0x659ea5, name: "花 日 和", floors: 1 },
  { x: 10.3, z: 8.6, color: 0xee8668, name: "海 風 堂", floors: 2 },
  { x: 17, z: 8.6, color: 0xe4a24c, name: "小 島 書 店", floors: 1 },
  { x: 2.2, z: 17.4, color: 0xe67860, name: "蜂 蜜 屋", floors: 2 },
  { x: 8.9, z: 17.4, color: 0x5aa58a, name: "喫 茶 室", floors: 1 },
  { x: 15.6, z: 17.4, color: 0x7186ac, name: "空 色 雜 貨", floors: 2 },
];
export const parasols = [
  { x: -9, z: -21.5, color: 0xf07966 },
  { x: 6, z: -22, color: 0x61bbbc },
  { x: 14, z: -18.5, color: 0xffaa40 },
];
export const windmill = { x: -15.6, z: 7 };
export const obstacles = [
  ...trees.map(([x, z]) => ({ x, z, r: 0.47 })),
  ...shops.map(({ x, z }) => ({ x, z, r: 2.55 })),
  ...parasols.map(({ x, z }) => ({ x, z, r: 0.21 })),
  { ...windmill, r: 1.26 },
];

// Paths use the same metre-based coordinates for Canvas and SVG.
export const trail =
  "M0 -21 C4 -15 -4 -11 -2 -5 Q-1 -3 0 0 C-2 4 -8 3 -13 8 M0 0 C4 4 -3 8 0 13 L19 13 M-13 8 Q-10 17 0 13";
export const street = "M0 13 H19";
export function grassRadius(a: number) {
  return (
    26.2 -
    MathUtils.smoothstep(-Math.sin(a), 0.29, 0.97) * 8.4 +
    Math.sin(5 * a) * 0.37 +
    Math.cos(9 * a) * 0.29
  );
}
export const grassEdge = Array.from({ length: 256 }, (_, i) => {
  const a = (i * Math.PI) / 128;
  const r = grassRadius(a);
  return [r * Math.cos(a), r * Math.sin(a)];
});
export function heightAt(x: number, z: number) {
  const d = Math.hypot(x - hill.x, z - hill.z);
  const mound = 1 - MathUtils.smoothstep(d, 2.4, hill.radius);
  const shore = MathUtils.smoothstep(Math.hypot(x, z), 25.4, radius);
  return mound * hill.height - shore * 0.72;
}
export function groundNormal(x: number, z: number) {
  const d = 0.12;
  return new Vector3(
    heightAt(x - d, z) - heightAt(x + d, z),
    2 * d,
    heightAt(x, z - d) - heightAt(x, z + d),
  ).normalize();
}
