import { centres } from "../../geography/plan";
import { basin } from "./basin";
import type { Region } from "../types";
import { draw } from "./sketch";
export const palms = [
  [-9, 5],
  [-14, 2],
  [9, -3],
  [13, -4],
  [12, 8],
  [-11, -13],
  [-6, 14],
] as const;
export const lagoon: Region = {
  id: "lagoon",
  name: "珍珠海域",
  layer: "surface",
  biome: "lagoon",
  elevation: basin,
  x: centres.lagoon[0],
  z: centres.lagoon[1],
  r: 22,
  palette: ["#ffe7ae", "#f5d496", "#f1dbb7"],
  trailColors: ["#efce96", "#f3d39f"],
  rail: 0x298b8e,
  forest: { trees: "broadleaf", count: 0, seed: 911 },
  blockers: [
    ...[-1, 1].flatMap((s) =>
      Array.from({ length: 4 }, (_, i) => ({
        x: s * 2.7,
        z: 2.3 + i * 3.8,
        r: 0.31,
      })),
    ),
    ...palms.map(([x, z]) => ({ x, z, r: 0.51 })),
  ],
  tracks: [
    [
      [4, 10],
      [11, 7],
      [14, 1],
      [17, 0],
    ],
    [
      [0, -9],
      [-11, -6],
      [-10, 1],
      [-4, 8],
      [3.8, 8],
      [4, 10],
      [10, 2],
      [6, -2],
      [6, -8],
      [0, -9],
    ],
    [
      [0, 16],
      [0, 0],
      [0, -9],
      [0, -17],
    ],
  ],
  notebook: { draw, color: "#e4c596", anchor: [0, -9], reveal: [0, -6] },
  highlights: [
    { name: "帆船灣", at: [0, -7] },
    { name: "東岸碼頭", at: [17, 0] },
  ],
};
