import type { SketchPen } from "../types";
export function draw({ stroke, ink, red, blue }: SketchPen) {
  stroke(
    [
      [-48, 0],
      [47, 0],
      [29, 17],
      [-31, 17],
      [-48, 0],
    ],
    ink,
    4,
    "#dca36a",
  );
  stroke(
    [
      [0, -1],
      [0, -68],
    ],
    ink,
    4,
  );
  stroke(
    [
      [-6, -61],
      [-8, -8],
      [-44, -10],
      [-6, -61],
    ],
    red,
    4,
    "#fff8e7",
  );
  stroke(
    [
      [8, -49],
      [36, -9],
      [8, -9],
      [8, -49],
    ],
    blue,
    4,
    "#bddbea",
  );
  stroke(
    [
      [-58, 22],
      [-36, 18],
      [-12, 23],
      [8, 18],
      [32, 22],
      [56, 16],
    ],
    blue,
    4,
  );
}
