import type { SketchPen } from "../types";
export function draw({ stroke, ink, red, blue }: SketchPen) {
  stroke(
    [
      [-95, 32],
      [-42, -42],
      [-9, -16],
      [24, -52],
      [101, 32],
    ],
    "#8d998d",
    5,
    "#c8cbbb",
  );
  for (const [x, y] of [
    [0, -100],
    [-43, -62],
    [43, -62],
  ]) {
    stroke(
      [
        [x - 16, 22],
        [x - 16, y + 31],
        [x + 16, y + 31],
        [x + 16, 22],
        [x - 16, 22],
      ],
      ink,
      4,
      "#fff2ce",
    );
    stroke(
      [
        [x - 21, y + 29],
        [x, y - 15],
        [x + 21, y + 29],
        [x - 21, y + 29],
      ],
      blue,
      4,
      "#819dbb",
    );
    stroke(
      [
        [x, y - 13],
        [x, y - 32],
        [x + 21, y - 26],
        [x, y - 21],
      ],
      red,
      3,
      red,
    );
    stroke(
      [
        [x, y + 54],
        [x, y + 45],
      ],
      blue,
      5,
    );
  }
  stroke(
    [
      [-48, 23],
      [-48, -17],
      [-17, -17],
      [0, -30],
      [17, -17],
      [48, -17],
      [48, 23],
      [-48, 23],
    ],
    ink,
    4,
    "#f6dfad",
  );
  stroke(
    [
      [-10, 22],
      [-10, 4],
      [0, -5],
      [10, 4],
      [10, 22],
    ],
    ink,
    4,
    blue,
  );
}
