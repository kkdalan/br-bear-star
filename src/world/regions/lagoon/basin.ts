import { MathUtils } from "three";
export const seaLevel = -0.68;
// The sandy shelf slopes smoothly down into the protected swimming cove.
// The coastline is applied separately by the shared relief field.
export function coveProfile(x: number, z: number) {
  const cove =
    Math.hypot(x * 0.87, z + 7) +
    0.38 * Math.sin(x * 0.76) +
    0.37 * Math.sin(z * 1.13 + x * 0.41);
  const channel = Math.hypot(
    Math.min(x - 5, 0),
    z + 9 + Math.sin(x * 0.4) * 1.1 + Math.max(x - 8, 0) * 0.21,
  );
  const bowl = 1 - MathUtils.smoothstep(cove, 0, 5.7);
  const scour = 1 - MathUtils.smoothstep(channel, 0, 2.2);
  const floor = -Math.max(
    (1.56 + 1.54 * bowl) * (1 - MathUtils.smoothstep(cove, 4.9, 9.1)),
    (1.56 + 0.86 * scour) * (1 - MathUtils.smoothstep(channel, 1.56, 4.1)),
    0,
  );
  return { floor, bank: Math.min(cove - 7.2, channel - 2.94) };
}
export function basin(x: number, z: number) {
  return coveProfile(x, z).floor;
}
