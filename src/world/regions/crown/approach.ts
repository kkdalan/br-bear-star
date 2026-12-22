import { MathUtils } from "three";

export const inner = 13,
  width = 3.4,
  curb = 0.22;
const crest = 31,
  slope = 0.34,
  easing = 1.4;

// Survey each road from the castle terrace to its junction with the outer road.
// Ease the grade into short level landings at both ends.
export const approaches = [
  [-31.5, 0],
  [-8, -25],
  [-7, 26],
].map(([x, z]) => {
  const outer = Math.hypot(x, z);
  const length = outer - inner;
  function grade(r: number) {
    const t = MathUtils.clamp(r - inner, 0, length);
    const bend = Math.max(0, easing - Math.min(t, length - t));
    const run =
      t - easing / 2 + ((t < length / 2 ? 1 : -1) * bend * bend) / (2 * easing);
    return crest - slope * run;
  }
  return { vx: x / outer, vz: z / outer, inner, outer, width, grade };
});

// Keep the approach in view from the trailing camera at the bottom landing.
export function onStairApproach(dx: number, dz: number) {
  return approaches.some(({ vx, vz, outer }) => {
    const along = dx * vx + dz * vz;
    return (
      along >= inner && along < outer + 10 && Math.abs(dx * vz - dz * vx) < 4.8
    );
  });
}

// Cut a flat cross-section under the stonework, including one terrain grid
// cell beyond the curb. Taper the banks back to the original hillside.
export function gradeApproaches(dx: number, dz: number, ground: number) {
  for (const { vx, vz, outer, grade } of approaches) {
    const r = dx * vx + dz * vz;
    if (r < 0) continue;
    const side = Math.abs(dx * vz - dz * vx);
    const shoulder = Math.max(0, side - width / 2 - curb - 1.45);
    const beyond = Math.max(0, r - outer - 1.45);
    const bank = Math.hypot(shoulder, Math.max(0, inner - r - 1.45));
    const distance = Math.hypot(bank, beyond);
    const road = grade(r);
    // The fill extends farther along the approach than across the banks.
    const fill = road - Math.hypot(bank * 0.86, beyond * 0.43);
    const cut = MathUtils.lerp(
      road,
      ground,
      MathUtils.smoothstep(distance, 0, 3),
    );
    ground = ground < road ? Math.max(ground, fill) : cut;
  }
  return ground;
}
