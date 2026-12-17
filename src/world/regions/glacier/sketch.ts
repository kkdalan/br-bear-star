import type { SketchPen } from "../types";
export function draw({ stroke, oval, blue, gold, tree }: SketchPen) {
  for (const [x, y] of [
    [0, -79],
    [-30, -51],
    [30, -51],
  ]) {
    stroke(
      [
        [x - 13, 17],
        [x - 13, y + 33],
        [x - 18, y + 33],
        [x, y],
        [x + 18, y + 33],
        [x + 13, y + 33],
        [x + 13, 17],
        [x - 13, 17],
      ],
      blue,
      4,
      "#e8f6fa",
    );
    stroke(
      [
        [x - 12, y + 31],
        [x, y],
        [x + 12, y + 31],
      ],
      "#79a8c2",
      4,
      "#9dcde3",
    );
    oval(x, y + 44, 3, 6, gold, gold);
  }
  tree(-54, 20, 0.91);
  tree(61, 20, 1.18);
}
