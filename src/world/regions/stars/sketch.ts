import type { SketchPen } from "../types";
export function draw({ stroke, oval, gold, blue }: SketchPen) {
  oval(0, -19, 28, 28, blue, "#d1c9e7");
  oval(0, -19, 46, 9, gold, "#fdf1cf");
  stroke(
    [
      [0, -57],
      [6, -27],
      [29, -19],
      [7, -12],
      [0, 13],
      [-7, -12],
      [-28, -19],
      [-6, -27],
      [0, -57],
    ],
    gold,
    4,
    "#ffe797",
  );
}
