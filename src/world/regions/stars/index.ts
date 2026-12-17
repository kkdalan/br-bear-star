import type { Point, Region } from "../types";
import { draw } from "./sketch";
export const nodes = [
  { x: 0, z: 23, r: 5.5 },
  { x: 0, z: 6, r: 7 },
  { x: -16, z: -1, r: 4.7 },
  { x: -13, z: -18, r: 6 },
  { x: 4, z: -16, r: 9 },
  { x: 20, z: -4, r: 6 },
  { x: 22, z: 13, r: 4.3 },
];
export const links: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [1, 4],
  [1, 5],
  [5, 6],
];
export const stars: Region = {
  id: "stars",
  name: "星空世界",
  layer: "stars",
  biome: "cosmos",
  x: 0,
  z: 0,
  r: 32,
  platforms: { islands: nodes, lanes: links, halfWidth: 1.58 },
  palette: ["#6574ad", "#787cbb", "#474464"],
  forest: { trees: "broadleaf", count: 0, seed: 100 },
  elevation: () => 0,
  blockers: [
    { x: 4, z: -16, r: 2.5 },
    { x: -13, z: -18, r: 1.34 },
    { x: 20, z: -4, r: 1.8 },
  ],
  tracks: links.map((pair) =>
    pair.map((i) => [nodes[i].x, nodes[i].z] as Point),
  ),
  notebook: { draw, color: "#988abd", anchor: [4, -16], reveal: [4, -11] },
  highlights: [
    { name: "星軌儀", at: [4, -12] },
    { name: "月牙灣", at: [-13, -18] },
    { name: "回到地面", at: [2.65, 23.95] },
  ],
};
