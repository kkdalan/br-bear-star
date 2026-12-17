import { MathUtils } from "three";
import type { Point } from "../types";

// Local metres, travelling north (-Z). The surface path continues into the
// haze long after the point where the player crosses to the high clouds.
// The first leg is longer than the 120 m upper leg. Its last few metres
// are above half the temple's elevation (152 + 60 m), even before the fade.
const run = 120;
const approachStart = 11;
const approachRun = run * 1.25;
export const trail = {
  approachX: 4,
  approachStart,
  approachRun,
  approachEnd: approachStart - approachRun,
  forestEnd: -13,
  halfWidth: 2.22,
  horizon: approachRun + 135,
  descent: 61,
  summitZ: 1,
  run,
  rise: 60,
  altitude: 152,
};
const { smoothstep, lerp } = MathUtils;
export const foot = trail.summitZ + trail.run;
export const landing: Point = [0, foot + 2];
export const wayBack: Point = [0, foot + 5.35];
export const belowCloud: Point = [
  bankX(trail.forestEnd + 6),
  trail.forestEnd + 6,
];
export const climb = (z: number) =>
  trail.rise * Math.min((foot - z) / trail.run, 1);

export function bankX(z: number) {
  const d = Math.max(0, trail.approachStart - z);
  // Preserve the first bends through the trees. Higher up, keep the turns
  // gentle enough to follow on foot and varied enough to see the next one.
  const high = Math.max(0, d - 32);
  const width =
    (2.3 +
      0.21 * Math.max(0, Math.min(d, 32) - 22) +
      2.4 * smoothstep(high, 0, 28)) *
    smoothstep(d, 0, 6);
  const phase =
    8 * Math.log1p(Math.min(d, 32) / 29) +
    (8 * high) / 61 -
    0.43 * (1 - Math.cos(high * 0.073));
  return trail.approachX + width * Math.sin(phase);
}
export function bankHeight(z: number, terrain: number) {
  const d = trail.approachStart - z;
  const rise = 18.92 + 0.59 * d + 0.17 * Math.max(0, d - 32);
  return lerp(
    terrain,
    Math.max(terrain + 0.12, rise),
    smoothstep(d, -0.6, 4.8),
  );
}

export function skyX(z: number) {
  if (z > foot)
    return 8.4 * Math.sin((z - foot) * 0.119) * smoothstep(z - foot, 8, 24);
  if (z <= 9) return 0;
  const phase = ((foot - z) * Math.PI * 4) / trail.run;
  const bend = Math.sin(phase);
  return Math.abs(bend) < 1e-9
    ? 0
    : 5.6 * bend * smoothstep(foot - z, 0, 11) * smoothstep(z, 9, 23);
}

// The same bends feed the hand-drawn map, collision corridor and pathfinder.
export const skyBends: Point[] = Array.from(
  { length: trail.run / 3 + 1 },
  (_, i) => {
    const z = foot - 3 * i;
    return [skyX(z), z];
  },
);
