import { centres, seaRoutes, type Port } from "../geography/plan";
import type { Region } from "./types";
import { telescope } from "./crown/telescope";

export const summit: Region = {
  id: "summit",
  name: "星見之丘",
  layer: "surface",
  x: centres.summit[0],
  z: centres.summit[1],
  r: 26,
  forest: {
    trees: "fir",
    count: 9,
    seed: 2467,
    clearing: 17,
    exclude: (x, z) => z < 2,
  },
  palette: ["#9ab679", "#6f9767", "#babb86"],
  mounds: [[0, -3, 5.6, 11, 24]],
  structures: [
    { x: 7, z: -5, r: 1.4, kind: "hill-telescope", build: telescope, top: 3.2 },
  ],
  tracks: [
    [
      [-13, -14],
      [-17, -5],
      [-15, 7],
      [-4, 16],
      [6, 10],
      [10, 4],
      [7, -3],
    ],
    [
      [-4, 16],
      [0, 7],
      [0, 0],
    ],
  ],
  highlights: [
    { name: "望遠鏡", at: [7, -5] },
    { name: "星光草地", at: [0, -3] },
  ],
  notebook: {
    color: "#adb887",
    anchor: [0, -3],
    draw({ stroke, ink, gold }) {
      stroke(
        [
          [-25, 15],
          [0, -32],
          [26, 15],
        ],
        ink,
        5,
      );
      stroke(
        [
          [-38, -21],
          [34, -53],
        ],
        ink,
        16,
      );
      stroke(
        [
          [-37, -22],
          [32, -53],
        ],
        gold,
        8,
      );
      stroke(
        [
          [32, -63],
          [41, -44],
        ],
        ink,
        6,
      );
      stroke(
        [
          [50, -86],
          [50, -64],
        ],
        gold,
        4,
      );
      stroke(
        [
          [40, -75],
          [61, -75],
        ],
        gold,
        4,
      );
    },
  },
};
export const forest: Region = {
  id: "forest",
  name: "白樺湖畔",
  layer: "surface",
  x: centres.forest[0],
  z: centres.forest[1],
  r: 23,
  forest: {
    trees: "broadleaf",
    count: 35,
    seed: 6759,
    exclude: (x, z) => x < -10 && Math.abs(z - 2) < 7,
  },
  palette: ["#8aa961", "#72946a", "#babc8a"],
  tracks: [
    [
      [0, 19],
      [4, 12],
      [-4, 4],
      [-16, 2],
      [-9, -9],
      [0, -18],
    ],
    [
      [0, -18],
      [11, -11],
      [14, 3],
      [4, 12],
    ],
  ],
  notebook: {
    color: "#77906b",
    anchor: [-4, 0],
    draw({ tree, stroke, blue }) {
      tree(-14, 0, 1.25);
      tree(25, 7, 0.91);
      stroke(
        [
          [-44, 22],
          [-19, 18],
          [0, 21],
          [30, 19],
          [48, 26],
        ],
        blue,
        3,
      );
    },
  },
};
function haven(site: Port, name = site.name): Region {
  const [x, z] = site.at,
    a = site.sea[0] - x,
    b = site.sea[1] - z;
  return {
    id: site.id,
    name,
    layer: "surface",
    x,
    z,
    r: 13,
    forest: { trees: "fir", seed: 904, count: 0 },
    palette: ["#baaf90", "#d2cba4", "#e3cca7"],
    tracks: [
      [
        [-a, -b],
        [0, 0],
        [a * 0.4, b * 0.4],
      ],
    ],
    notebook: {
      color: "#d4c495",
      anchor: [0, 0],
      draw({ stroke, ink, red }) {
        stroke(
          [
            [-48, -14],
            [40, -14],
            [21, 7],
            [-25, 7],
            [-48, -14],
          ],
          ink,
          4,
          ink,
        );
        stroke(
          [
            [0, -20],
            [0, -77],
            [34, -21],
            [0, -20],
          ],
          ink,
          3,
          red,
        );
        stroke(
          [
            [-7, -60],
            [-7, -22],
            [-33, -22],
            [-7, -60],
          ],
          ink,
          3,
          "#fff6dd",
        );
      },
    },
  };
}
export const west = haven(seaRoutes[0].from),
  north = haven(seaRoutes[1].from);
export const cinder = haven(seaRoutes[0].to, "黑砂埠"),
  ice = haven(seaRoutes[1].to, "雪松埠");
