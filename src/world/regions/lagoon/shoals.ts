import { centres } from "../../geography/plan";
import { ledgeField, reefBed, tideway } from "./channels";
import type { Region, Point } from "../types";

export const heads = ledgeField(tideway, [-38, -32, 42, 40], 5.5, 7677).filter(
  (o) =>
    Math.hypot(o.x, o.z) < 45 &&
    (o.x > -25 || Math.abs(o.z - 27) > 8) &&
    !(o.x > 33 && o.z < -17) &&
    Math.abs(o.z) < 36,
);
export const beachPalms: Point[] = [
  [-34, 21],
  [-31, 34],
  [-27, 19],
  [-26, 35],
  [2, -21],
  [24, 17],
  [34, 9],
  [-30, 1],
  [23, -35],
  [35, -21],
];
export const shoals: Region = {
  id: "shoals",
  name: "月牙礁",
  layer: "surface",
  biome: "lagoon",
  x: centres.shoals[0],
  z: centres.shoals[1],
  r: 64,
  elevation: reefBed,
  palette: ["#a5c9bd", "#e4ce98", "#90b4a4"],
  forest: { trees: "broadleaf", count: 0, seed: 167, clearing: 0 },
  tracks: [
    [
      [-45, 27],
      [-32, 27],
    ],
  ],
  blockers: [...heads, ...beachPalms.map(([x, z]) => ({ x, z, r: 0.54 }))],
  notebook: { color: "#89babb", anchor: [-45, 27], draw() {} },
  highlights: [{ name: "回程碼頭", at: [-45, 27] }],
};
