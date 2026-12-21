import { guardian } from "./chapter";
import type { Point } from "./regions/types";

// One continuous thicket follows the ridges behind the bridge, returning
// to the other cheek of the guardian. The last gap is the face itself.
const bank: Point[] = [
  [guardian.x - 3.6, guardian.z],
  [-19, -220.3],
  [-24, -219.5],
  [-30, -222],
  [-32, -229],
  [-36, -239],
  [-31, -248],
  [-22, -251],
  [-13, -259],
  [-1, -258],
  [12, -254],
  [22, -257],
  [32, -267],
  [41, -271],
  [49, -285],
  [67, -293],
  [80, -292],
  [96, -287],
  [106, -277],
  [112, -260],
  [109, -245],
  [103, -232],
  [89, -221],
  [69, -216],
  [54, -220],
  [43, -228],
  [32, -230],
  [24, -228],
  [19, -222],
  [10, -220],
  [4, -220.5],
  [guardian.x + 3.6, guardian.z],
];

// Both the render mesh and the movement grid follow these same samples.
export const briars = bank.slice(1).flatMap(([x, z], i) => {
  const [a, b] = bank[i];
  const steps = Math.ceil(Math.hypot(x - a, z - b));
  return Array.from(
    { length: steps + (i === bank.length - 2 ? 1 : 0) },
    (_, j) => ({
      x: a + ((x - a) * j) / steps,
      z: b + ((z - b) * j) / steps,
      r: 0.78,
    }),
  );
});

// Avoid an exhaustive automatic walk search to an unreachable destination.
export function behindVines(x: number, z: number) {
  let inside = false;
  for (let i = 0, j = bank.length - 1; i < bank.length; j = i++) {
    const [a, b] = bank[j],
      [c, d] = bank[i];
    if (b > z !== d > z && x < a + ((c - a) * (z - b)) / (d - b))
      inside = !inside;
  }
  return inside;
}
