import type { SketchPen } from "../types";
export function draw({ stroke, oval, house, ink, red, pine, gold }: SketchPen) {
  house(0, 16, red);
  for (const x of [-52, 46, 68]) {
    stroke(
      [
        [x, -16],
        [x, 18],
      ],
      pine,
      4,
    );
    oval(x, -16, 11, 11, gold, "#e8bb50");
    oval(x, -16, 4, 4, ink, ink);
  }
}
