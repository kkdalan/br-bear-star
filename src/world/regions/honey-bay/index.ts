import { centres } from "../../geography/plan";
import type { Region } from "../types";
import { draw } from "./sketch";
import { radius, homeElevation } from "./plan";

export const home: Region = {
  id: "home",
  layer: "surface",
  name: "蜜灣小鎮",
  x: centres.home[0],
  z: centres.home[1],
  r: radius,
  autoJoin: false,
  signs: [
    { at: [4.82, -2.13], yaw: -1.07, label: "南岬　→", color: "#7b4736" },
  ],
  elevation: homeElevation,
  palette: ["#90b550", "#739251", "#eed19a"],
  forest: { trees: "broadleaf", count: 0, seed: 2831 },
  notebook: {
    draw,
    color: "#a3b982",
    anchor: [6, 8],
    reveal: [0, 0],
    paths: [
      [
        [0, -21],
        [1, -14],
        [-2, -5],
        [0, 0],
        [-13, 8],
        [0, 13],
        [18, 13],
      ],
      [
        [0, 0],
        [0, 13],
      ],
    ],
  },
  tracks: [
    [
      [0, 0],
      [6, 0],
      [11, -1],
      [17, -2.5],
      [22, 0],
      [26, 0],
    ],
    [
      [-2, -5],
      [-8, -8],
      [-17, -8],
      [-22, -7.8],
      [-25, -6.6],
    ],
    [
      [-13, 8],
      [-15, 12],
      [-16, 15],
      [-19, 17.45],
    ],
    [
      [0, -17],
      [0, -21],
      [0, -26],
    ],
  ],
};
