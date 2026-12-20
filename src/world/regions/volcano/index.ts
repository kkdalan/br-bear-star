import { centres } from "../../geography/plan";
import type { Region } from "../types";
import { draw } from "./sketch";

export const cone = { radius: 26, rise: 43, z: -5 };
export const volcano: Region = {
  id: "volcano",
  name: "火焰山",
  layer: "surface",
  biome: "lava",
  x: centres.volcano[0],
  z: centres.volcano[1],
  r: 54,
  palette: ["#694447", "#453d4d", "#996353"],
  trailColors: ["#45343c", "#aa7662"],
  rail: 0x783f36,
  forest: { count: 0, trees: "broadleaf", seed: 4133 },
  mounds: [
    [0, cone.z, 11, 24, 51],
    [-38, -5, 6, 3, 14],
    [33, -30, 7, 3, 14],
    [-19, 34, 3, 2, 12],
  ],
  blockers: [
    { x: 0, z: cone.z, r: cone.radius },
    { x: -15, z: 17, r: 5.5 },
    { x: 18, z: 16, r: 5.1 },
    { x: -33, z: 17, r: 2.6 },
    { x: 37, z: 4, r: 3.35 },
    { x: -38, z: -5, r: 1.6 },
    { x: 33, z: -30, r: 1.5 },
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
      [-25, -3],
      [-25, 4],
      [-14, 14],
      [0, 14],
    ],
    [
      [0, 14],
      [0, 8],
    ],
    [
      [0, 14],
      [2, 18],
      [11, 18],
      [17, 15],
      [23, 11],
      [23, -5],
      [18, -9],
    ],
  ].map((path) =>
    path.map(([x, z]): [number, number] => [
      x * 1.8,
      cone.z + (z - cone.z) * 2.15,
    ]),
  ),
  notebook: { color: "#b58473", anchor: [0, -5], reveal: [0, 28], draw },
  highlights: [
    { name: "熔岩瀑布", at: [0, 24] },
    { name: "黑岩海岸", at: [20, 44] },
  ],
};
