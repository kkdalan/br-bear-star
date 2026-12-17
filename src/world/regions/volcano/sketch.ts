import type { SketchPen } from "../types";
export function draw({ stroke, oval, ink, red, gold }: SketchPen) {
  for (const [x, y] of [
    [-8, -58],
    [4, -68],
    [-4, -76],
  ])
    oval(x, y, 7, 6, "#958781", "#c2b1a0");
  stroke(
    [
      [-65, 17],
      [-36, -7],
      [-19, -43],
      [18, -42],
      [35, -11],
      [57, 18],
      [-65, 17],
    ],
    ink,
    4,
    "#897774",
  );
  stroke(
    [
      [-17, -41],
      [-27, -9],
      [-9, -23],
      [0, 2],
      [8, -29],
      [32, -16],
      [17, -41],
      [-17, -41],
    ],
    red,
    4,
    "#ec9662",
  );
  stroke(
    [
      [4, -40],
      [17, -2],
      [6, 9],
      [19, 18],
    ],
    gold,
    5,
  );
  oval(0, -42, 17, 4, red, gold);
}
