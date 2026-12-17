import { centres } from "../../geography/plan";
import type { Region } from "../types";
import { draw } from "./sketch";
import { tower } from "./tower";

export const cape: Region = {
  id: "cape",
  layer: "surface",
  name: "白帆燈塔",
  x: centres.cape[0],
  z: centres.cape[1],
  r: 21,
  mounds: [[-5, -3, 3.5, 4, 15]],
  structures: [{ x: -5, z: -3, r: 1.75, kind: "light", build: tower, top: 13 }],
  palette: ["#aabf63", "#89b56a", "#f8dda9"],
  forest: { trees: "broadleaf", count: 13, seed: 2832 },
  notebook: { draw, color: "#ddc992", anchor: [-5, -3] },
  tracks: [
    [
      [0, 18],
      [0, 10],
      [4, 4],
      [3, -5],
      [-2, -10],
      [-10, -8],
      [-12, 1],
      [-7, 6],
      [0, 10],
    ],
    [
      [3, -5],
      [-1, -4],
      [-4, -1],
      [-7, 6],
    ],
  ],
};
