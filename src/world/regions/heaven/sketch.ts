import type { SketchPen } from "../types";
export function draw({ stroke, oval, blue, gold, ink }: SketchPen) {
  oval(0, -32, 41, 31, gold, "#fbdab4");
  for (const x of [-33, -13, 13, 33])
    stroke(
      [
        [x, -32],
        [x, 7],
      ],
      ink,
      7,
    );
  stroke(
    [
      [-46, -31],
      [46, -31],
    ],
    gold,
    7,
  );
  stroke(
    [
      [0, -62],
      [0, -73],
    ],
    gold,
    4,
  );
  for (let i = -2; i <= 2; i++) oval(i * 21, 11, 20, 9, blue, "#fffdf8");
}
