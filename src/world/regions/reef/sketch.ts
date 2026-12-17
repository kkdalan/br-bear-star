import type { SketchPen } from "../types";
export function draw({ stroke, oval, gold, blue, red }: SketchPen) {
  for (const [x, y, r] of [
    [-37, -21, 14],
    [37, -21, 14],
    [0, -38, 23],
  ]) {
    oval(x, y, r, r, gold, "#e7d3e4");
    stroke(
      [
        [x - r, 15],
        [x - r, y],
        [x + r, y],
        [x + r, 15],
        [x - r, 15],
      ],
      blue,
      4,
      "#a3d8d1",
    );
    oval(x, y - r - 4, 2, 3, gold, gold);
  }
  for (let k = -3; k <= 3; k++)
    stroke(
      [
        [0, 17],
        [k * 6, -10 + Math.abs(k) * 2],
      ],
      red,
      5,
    );
  oval(0, 12, 9, 9, gold, "#fffae3");
  for (const x of [-63, 61]) {
    oval(x, -6, 5, 5, blue, "#ffffff");
    oval(x + 6, -27, 3, 3, blue, "#ffffff");
  }
}
