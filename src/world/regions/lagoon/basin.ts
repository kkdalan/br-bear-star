import { MathUtils } from "three";
export const seaLevel = -0.68;
export const pearlLight = { x: 0, z: -9, r: 1.55 };
// The sandy shelf slopes smoothly down into the protected swimming cove.
// Keep both bridge landings at grade, with the same outer rim as the other islands.
export function basin(x: number, z: number) {
  const cove =
    Math.hypot(x * 0.87, z + 7) +
    0.38 * Math.sin(x * 0.76) +
    0.37 * Math.sin(z * 1.13 + x * 0.41);
  const channel = Math.hypot(
    Math.min(x - 5, 0),
    z + 9 + Math.sin(x * 0.4) * 1.1 + Math.max(x - 8, 0) * 0.21,
  );
  return -Math.max(
    1.56 * (1 - MathUtils.smoothstep(cove, 4.9, 9.1)),
    1.56 * (1 - MathUtils.smoothstep(channel, 1.56, 4.1)),
    0.72 * MathUtils.smoothstep(Math.hypot(x, z), 19.45, 22),
  );
}
