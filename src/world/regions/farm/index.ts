import { centres } from "../../geography/plan";
import type { Region } from "../types";
import { draw } from "./sketch";
import { lodge } from "../lodge";

export const farm: Region = {
  id: "farm",
  layer: "surface",
  name: "向陽牧場",
  x: centres.farm[0],
  z: centres.farm[1],
  r: 24,
  mounds: [
    [-6, 1, 1.7, 5, 18],
    [9, 6, 0.7, 2, 9],
  ],
  structures: [
    { x: -6, z: -2, r: 3.35, kind: "barn", build: (b) => lodge(b, true) },
  ],
  sunflowers: true,
  blockers: [{ x: -9.8, z: -2.9, r: 1.35 }],
  palette: ["#d3c873", "#a3bc5e", "#f3cf8d"],
  forest: {
    trees: "orchard",
    count: 17,
    seed: 2834,
    exclude: (x, z) => Math.abs(z) < 10 && Math.abs(x) < 11,
  },
  notebook: { draw, color: "#dbc47e", anchor: [-6, -2] },
  tracks: [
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
};
