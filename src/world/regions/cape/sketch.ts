import type { SketchPen } from "../types";
export function draw({ stroke, ink, red }: SketchPen) {
  stroke(
    [
      [-19, 24],
      [-12, -41],
      [12, -41],
      [19, 24],
      [-19, 24],
    ],
    ink,
    5,
    "#ffefd8",
  );
  stroke(
    [
      [-14, -13],
      [14, -13],
    ],
    red,
    13,
  );
  stroke(
    [
      [-14, -41],
      [14, -41],
    ],
    red,
    7,
  );
  stroke(
    [
      [-15, -44],
      [-15, -65],
      [15, -65],
      [15, -44],
    ],
    ink,
    4,
    "#f6d487",
  );
  stroke(
    [
      [-23, -64],
      [0, -82],
      [23, -64],
      [-23, -64],
    ],
    red,
    4,
    red,
  );
}
