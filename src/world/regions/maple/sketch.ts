import type { SketchPen } from "../types";
export function draw({ stroke, ink, red }: SketchPen) {
  for (const x of [-31, 31])
    stroke(
      [
        [x, 19],
        [x, -53],
      ],
      red,
      9,
    );
  stroke(
    [
      [-54, -51],
      [54, -51],
    ],
    red,
    11,
  );
  stroke(
    [
      [-44, -30],
      [44, -30],
    ],
    red,
    7,
  );
  stroke(
    [
      [-61, -62],
      [-43, -57],
      [42, -57],
      [61, -62],
    ],
    ink,
    6,
  );
}
