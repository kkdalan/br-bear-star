import type { SketchPen } from "../types";
export function draw({ house, tree, red }: SketchPen) {
  house(0, 15, red);
  tree(-45, 24, 1.35);
  tree(35, 22, 1.64);
}
