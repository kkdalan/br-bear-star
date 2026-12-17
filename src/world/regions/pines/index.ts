import { centres } from "../../geography/plan";
import type { Region } from "../types";
import { draw } from "./sketch";
import { bankX, trail } from "../heaven/route";
import { lodge } from "../lodge";

export const pines: Region = {
  id: "pines",
  layer: "surface",
  name: "松果高地",
  x: centres.pines[0],
  z: centres.pines[1],
  r: 26,
  mounds: [
    [-5, -4, 7.4, 4, 19],
    [10, 6, 2.6, 2, 11],
  ],
  structures: [
    { x: -5, z: -5, r: 2.8, kind: "chalet", build: (b) => lodge(b, false) },
  ],
  palette: ["#94b873", "#628c62", "#d4c69d"],
  forest: {
    trees: "fir",
    count: 44,
    seed: 2833,
    exclude: (x, z) =>
      z > trail.forestEnd - 5 && z < 15 && Math.abs(x - bankX(z)) < 4.65,
  },
  highlights: [{ name: "雲梯", at: [trail.approachX, trail.approachStart] }],
  notebook: { draw, color: "#a3b982", anchor: [-5, -5] },
  tracks: [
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
      [4, 2],
      [0, 2],
      [-4, 0],
      [-9, -2],
      [-13, -10],
    ],
  ],
};
