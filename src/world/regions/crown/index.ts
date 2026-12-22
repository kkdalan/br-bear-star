import { firstStep, landing, hallWall, tableX, tableWidth } from "./upperFloor";
import { towers } from "./turrets";
import { centres } from "../../geography/plan";
import type { Region, Point, Footprint } from "../types";
import { onStairApproach } from "./approach";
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
  [15, -15],
  [11, 14],
  [-8, 14],
];

const walls: Footprint[] = [];
for (const s of [-1, 1]) {
  for (let i = 2; i <= 9; i++)
    walls.push({ x: hallWall - centres.crown[0] - 0.22, z: s * i, r: 0.36 });
  for (let i = 0; i <= 10; i++)
    walls.push({
      x: firstStep - centres.crown[0] + ((landing - firstStep) * i) / 10,
      z: s * 1.65,
      r: 0.12,
    });
  for (let i = 3; i <= 9; i++) walls.push({ x: 20, z: s * i, r: 0.16 });
}
for (let i = 0; i <= 20; i++) {
  for (const x of [3.6, Math.abs(i - 10) < 3 ? 24 : 23])
    walls.push({ x, z: i - 10, r: 0.45 });
  for (const z of [-10, 10]) walls.push({ x: 3.6 + 0.97 * i, z, r: 0.45 });
}
for (const side of [-1, 1]) {
  walls.push(
    { x: -9, z: side * 4.35 * 1.18, r: 2.08 },
    ...Array.from({ length: 11 }, (_, i) => ({
      x: tableX - centres.crown[0] + (tableWidth - 1.8) * (i / 10 - 0.5),
      z: side * 4.2,
      r: 1.04,
    })),
  );
  for (const x of [-6.8, -4.2, -1.6, 1, 3.6])
    walls.push({ x, z: side * 8.6, r: 1.42 });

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
  mounds: [[0, 0, 14, 13, 31.5]],
  paving: true,
  signColor: "#674085",
  structures: [{ x: 0, z: 10.7, r: 1.2, kind: "telescope", build: telescope }],
  decorate: palace,
  crags,
  blockers: [...walls, ...towers, { x: -1, z: 0, r: 1.43 }],
  palette: ["#9db272", "#6f9264", "#c9bda5"],
  forest: {
    trees: "fir",
    count: 31,
    seed: 2836,
    clearing: 13,
    exclude: (x, z, d) =>
      (x > 2 && x < 26 && Math.abs(z) < 12) ||
      d < 16 ||
      onStairApproach(x, z) ||
      (x < 0 && Math.abs(z) < 7),
  },
  notebook: { draw, color: "#a3b982", anchor: [4, 0], reveal: [-4, 0] },
  tracks: [
    [
      [-32, 0],
      [-28, 0],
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
      [-4.16, -13],
      [-4, -12.5],
      [-6, -12],
      [-12.5, -11],
      [-13, 0],
    ],
    [
      [-7, 26],
      [-3.5, 13],
      [-3.3, 12.25],
      [-7, 11.65],
      [-12.5, 11.4],
      [-13, 0],
    ],
  ],
};
