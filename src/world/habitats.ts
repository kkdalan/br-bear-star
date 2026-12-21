import { centres, outlyingMeadows } from "./geography/plan";
// Habitat markers describe the area, not an individual roaming enemy.
const { forest, farm, maple, summit } = centres;
export const mushroomPatches = [
  ...outlyingMeadows,
  [forest[0] + 4, forest[1] + 2],
  [forest[0] - 6, forest[1] - 6],
  [farm[0] + 13, farm[1] + 5],
  [maple[0] - 6, maple[1] + 8],
  [summit[0] - 7, summit[1] - 6],
];

export const woodlandPacks = [
  {
    kind: "bee",
    sites: [
      [-15, -119],
      [-10, -126],
    ],
  },
  {
    kind: "wolf",
    sites: [
      [-11, -182],
      [-14, -187],
    ],
  },
  {
    kind: "wood",
    sites: [
      [-16, -198],
      [-11, -210],
    ],
  },
] as const;
