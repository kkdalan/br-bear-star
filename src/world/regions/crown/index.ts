import { centres } from "../../geography/plan";
import { MathUtils } from "three";
import type { Region, Point, Footprint } from "../types";
import { draw } from "./sketch";
import { telescope } from "./telescope";
import { palace } from "./palace";
export const crags: Point[] = [
  [-17, -7],
  [-16, 7],
  [-20, -9],
  [-20, 9],
  [-12, -14],
  [2, -16],
  [14, -11],
  [18, 4],
  [11, 14],
  [-8, 14],
];

const walls: Footprint[] = Array.from({ length: 9 }, (_, i) => ({
  x: 3.35,
  z: (i - 4) * 0.91,
  r: 0.59,
}));
for (const side of [-1, 1]) {
  walls.push(
    { x: -9, z: side * 4.35 * 1.18, r: 2.08 },
    { x: 5.7, z: side * 7.2, r: 2.03 },
  );
  for (const x of [-6.8, -4.2, -1.6, 1, 3.6])
    walls.push({ x, z: side * 8.6, r: 1.42 });
  for (const z of [2.2, 4.7]) walls.push({ x: 5.4, z: side * z, r: 2.52 });
  walls.push({ x: -8.9, z: side * 7.95, r: 1.35 });
}

export const crown: Region = {
  id: "crown",
  layer: "surface",
  name: "星冠王城",
  x: centres.crown[0],
  z: centres.crown[1],
  r: 35,
  autoJoin: false,
  vista(x, z, yaw) {
    const ramp = MathUtils.smoothstep;
    return (
      ramp(x, -70, -54) *
      (1 - ramp(x, -14, -4)) *
      (1 - ramp(Math.abs(z), 7, 27)) *
      ramp(-Math.sin(yaw), 0.7, 0.99)
    );
  },
  mounds: [[0, 0, 14, 13, 31.5]],
  paving: true,
  signColor: "#674085",
  structures: [{ x: 0, z: 10.7, r: 1.2, kind: "telescope", build: telescope }],
  decorate: palace,
  crags,
  blockers: [...walls, { x: 5.8, z: 0, r: 2.9 }, { x: -1, z: 0, r: 1.43 }],
  palette: ["#9db272", "#6f9264", "#c9bda5"],
  forest: {
    trees: "fir",
    count: 31,
    seed: 2836,
    clearing: 13,
    exclude: (x, z, d) => d < 16 || (x < 0 && Math.abs(z) < 7),
  },
  notebook: { draw, color: "#a3b982", anchor: [4, 0], reveal: [-4, 0] },
  tracks: [
    [
      [-32, 0],
      [-28, 0],
      [-25, 4],
      [-20, 4],
      [-17, -3],
      [-14, -4],
      [-11, 0],
      [-6, 0],
      [-2, 2.7],
      [1.45, 2.4],
      [1.9, 0],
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
      [-13.6, -9],
      [-11, 0],
    ],
    [
      [-7, 26],
      [0, 21],
      [4, 16],
      [0, 13.6],
      [-8, 11.3],
      [-13, 9],
      [-12, 0],
    ],
  ],
};
