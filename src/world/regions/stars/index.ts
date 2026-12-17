import type { Point, Region } from "../types";
import { draw } from "./sketch";
import { nodes, links, starGate, starWidth } from "./chart";
export const stars: Region = {
  id: "stars",
  name: "星空世界",
  layer: "stars",
  biome: "cosmos",
  x: 0,
  z: 0,
  r: 142,
  platforms: { islands: nodes, lanes: links, halfWidth: starWidth },
  palette: ["#6574ad", "#787cbb", "#474464"],
  forest: { trees: "broadleaf", count: 0, seed: 100 },
  elevation: () => 0,
  blockers: [
    { ...nodes[4], r: 2.5 },
    { ...nodes[3], r: 1.34 },
    { ...nodes[5], r: 1.8 },
  ],
  tracks: links.map((pair) =>
    pair.map((i) => [nodes[i].x, nodes[i].z] as Point),
  ),
  notebook: {
    draw,
    color: "#988abd",
    anchor: [nodes[4].x, nodes[4].z],
    reveal: [nodes[4].x, nodes[4].z + 5],
  },
  highlights: [
    { name: "星軌儀", at: [nodes[4].x, nodes[4].z + 4] },
    { name: "月牙灣", at: [nodes[3].x, nodes[3].z] },
    { name: "回到地面", at: [starGate.x, starGate.z] },
  ],
};
