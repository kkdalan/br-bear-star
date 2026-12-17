import { MathUtils } from "three";
import type { Point } from "../types";

// All coordinates are metres. The two parts of the walk meet in a cloud bank.
export const trail = {
  approachX: 4,
  approachStart: 11,
  approachEnd: 2,
  summitZ: 1,
  run: 120,
  rise: 60,
  altitude: 152,
};
export const foot = trail.summitZ + trail.run;
export const landing: Point = [0, foot + 2];
export const wayBack: Point = [2.47, foot + 5.35];
export const climb = (z: number) =>
  trail.rise * MathUtils.clamp((foot - z) / trail.run, 0, 1);
export const bankHeight = (x: number, z: number) => {
  const side =
    1 - MathUtils.smoothstep(Math.abs(x - trail.approachX), 1.65, 3.8);
  return (
    side *
    4.4 *
    MathUtils.smoothstep(
      trail.approachStart - z,
      0,
      trail.approachStart - trail.approachEnd,
    ) *
    MathUtils.smoothstep(z, trail.approachEnd - 5, trail.approachEnd - 0.6)
  );
};
