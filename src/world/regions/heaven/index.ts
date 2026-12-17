import type { Region } from "../types";
import { draw } from "./sketch";
import { climb, foot, skyBends, trail, wayBack } from "./route";
export const heaven: Region = {
  id: "heaven",
  name: "天上神殿",
  layer: "sky",
  biome: "cloud",
  x: 0,
  z: 0,
  r: foot + 11,
  elevation: (_, z) => climb(z),
  platforms: {
    islands: [
      { x: 0, z: foot + 5, r: 5 },
      { x: 0, z: -13.5, r: 14.5 },
    ],
    lanes: [[0, 1, skyBends]],
    halfWidth: trail.halfWidth,
  },
  palette: ["#fff5dc", "#ffe9bd", "#b2d0eb"],
  forest: { trees: "broadleaf", count: 0, seed: 940 },
  blockers: [
    { x: 0, z: -11, r: 1.35 },
    ...Array.from({ length: 12 }, (_, i) => {
      const a = ((i + 0.5) * Math.PI) / 6;
      return { x: 6.6 * Math.sin(a), z: -11 + 6.6 * Math.cos(a), r: 0.55 };
    }),
  ],
  tracks: [
    [[0, foot + 5], ...skyBends, [0, -8]],
    [
      [0, -1],
      [-10, -3],
      [-11, -12],
      [-7, -21],
      [6, -21],
      [11, -12],
      [10, -3],
      [0, -1],
    ],
  ],
  notebook: { draw, color: "#d5b786", anchor: [0, -11], reveal: [0, -5] },
  highlights: [
    { name: "雲端花園", at: [0, -4] },
    { name: "下行雲梯", at: wayBack },
  ],
};
