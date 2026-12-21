import { centres } from "../../geography/plan";
import type { Region } from "../types";
import { draw } from "./sketch";
import { gates, shrine } from "./shrine";

export const maple: Region = {
  id: "maple",
  layer: "surface",
  name: "紅楓神社",
  x: centres.maple[0],
  z: centres.maple[1],
  r: 26,
  mounds: [
    [2, -7, 4.5, 5, 16],
    [-9, 8, 2.2, 1, 10],
  ],
  rail: 0xb24226,
  structures: [{ x: 2, z: -10, r: 2.68, kind: "temple", build: shrine }],
  decorate: gates,
  blockers: [-1, 1].flatMap((side) => [
    ...[-6, -3].map((z) => ({ x: 2 + side * 2.2, z, r: 0.27 })),
    ...Array.from({ length: 20 }, (_, i) => ({
      x: 2 + side * (1.14 + 2.22 * (i % 5)),
      z: -8.24 - 2.42 * Math.floor(i / 5),
      r: 1.29,
    })).filter((p) => Math.abs(p.x - 2) > 3 || p.z < -9),
  ]),
  palette: ["#ad9e57", "#89994a", "#e4c697"],
  forest: {
    trees: "maple",
    count: 34,
    seed: 2835,
    exclude: (x, z) =>
      (Math.abs(x - 2) < 11.5 && z < -4 && z > -19) ||
      Math.abs(z) < 3.8 ||
      (x > 3 && x < 21 && z > 0 && z < 23),
  },
  notebook: { draw, color: "#d1aa77", anchor: [2, -5] },
  tracks: [
    [
      [-23, 0],
      [-15, 0],
      [-9, 1.4],
      [0, 0],
      [8, 2],
      [15, 0],
      [23, 0],
    ],
    [
      [-15, 0],
      [-12, -9],
      [-2, -16],
      [9, -11],
      [14, -5],
      [15, 0],
    ],
    [
      [-9, 1.4],
      [-13, 8],
      [-6, 15],
      [5, 14],
      [11, 9],
      [8, 2],
    ],
    [
      [0, 0],
      [2, -5],
      [2, -6.45],
    ],
  ],
};
