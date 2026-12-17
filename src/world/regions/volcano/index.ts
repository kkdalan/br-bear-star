import { centres } from "../../geography/plan";
import type { Region } from "../types";
import { draw } from "./sketch";

export const volcano: Region = {
  id: "volcano",
  name: "火焰山",
  layer: "surface",
  biome: "lava",
  x: centres.volcano[0],
  z: centres.volcano[1],
  r: 34,
  palette: ["#694447", "#453d4d", "#996353"],
  trailColors: ["#45343c", "#aa7662"],
  rail: 0x783f36,
  forest: { count: 0, trees: "broadleaf", seed: 4133 },
  mounds: [
    [-20, -5, 3.3, 2, 11],
    [17, -17, 4.2, 2, 11],
    [-12, 19, 1.5, 2, 8],
  ],
  blockers: [
    { x: 0, z: -5, r: 12.1 },
    { x: -8, z: 6, r: 3.5 },
    { x: 10.5, z: 6, r: 3.4 },
    { x: -18, z: 10, r: 2.6 },
    { x: 20, z: 11, r: 3.35 },
    { x: -20, z: -5, r: 1.6 },
    { x: 17, z: -17, r: 1.5 },
  ],
  tracks: [
    [
      [0, 14],
      [16, 13],
      [18, 4],
      [17, -10],
      [10, -20],
      [-8, -23],
      [-18, -15],
      [-23, 4],
      [-14, 14],
      [0, 14],
    ],
    [
      [0, 14],
      [0, 8],
    ],
    [
      [0, 14],
      [2, 21],
      [13, 23],
      [21, 18],
      [25, 9],
      [26, -5],
      [18, -9],
    ],
  ],
  notebook: { color: "#b58473", anchor: [0, -5], reveal: [0, 10], draw },
  highlights: [
    { name: "熔岩瀑布", at: [0, 8] },
    { name: "黑岩海岸", at: [13, 23] },
  ],
};
