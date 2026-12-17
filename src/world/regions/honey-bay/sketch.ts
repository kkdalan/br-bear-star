import type { SketchPen } from "../types";
export function draw({ stroke, house, ink, red, blue }: SketchPen) {
  house(0, 8, red);
  house(46, 20, blue);
  stroke(
    [
      [-68, 6],
      [-58, -39],
      [-48, -39],
      [-37, 6],
      [-68, 6],
    ],
    ink,
    4,
    "#fff1d5",
  );
  stroke(
    [
      [-75, -66],
      [-31, -21],
    ],
    red,
    8,
  );
  stroke(
    [
      [-31, -66],
      [-75, -21],
    ],
    red,
    8,
  );
}
