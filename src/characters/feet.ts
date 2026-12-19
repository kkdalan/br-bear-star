import { Group, SphereGeometry } from "three";
import { ball, shape, type Paint } from "../core/shapes";
import { groom } from "./groom";

// Shared stuffed boot shape. The slight taper towards the ankle and broad
// toe box let the two feet read separately even under a wide hem.
export const foot = {
  halfStance: 0.306,
  hip: 0.482,
  width: 0.281,
  height: 0.32,
  depth: 0.33,
  drop: 0.244,
  forward: 0.094,
};

const round = (v: number) => Math.sign(v) * Math.abs(v) ** 0.84;
const sole = new SphereGeometry(1, 48, 32);
const position = sole.attributes.position;
for (let i = 0; i < position.count; i++) {
  const y = round(position.getY(i));
  position.setXYZ(
    i,
    round(position.getX(i)) * (1 - 0.12 * y),
    y,
    round(position.getZ(i)) * (1 - 0.13 * y) - 0.08 * y,
  );
}
sole.computeVertexNormals();

// The forefoot projects past the ankle. Sample its sagittal outline once
// and use the lowest point through heel strike, roll and toe-off.
const { widthSegments, heightSegments } = sole.parameters;
const profile = Array.from({ length: heightSegments + 1 }, (_, i) => {
  const row = (widthSegments + 1) * i;
  const left = row + widthSegments / 4,
    right = row + (3 * widthSegments) / 4;
  return {
    down: foot.drop - position.getY(left) * foot.height,
    toe: foot.forward + position.getZ(left) * foot.depth,
    heel: foot.forward + position.getZ(right) * foot.depth,
  };
});
export function footReach(angle: number, length = 1, depth = 1) {
  const s = Math.sin(angle),
    c = Math.cos(angle);
  let reach = 0;
  for (const p of profile)
    reach = Math.max(
      reach,
      length * p.down * c + depth * (s > 0 ? p.toe : p.heel) * s,
    );
  return reach;
}

export function plushFoot(
  leg: Group,
  fur: Paint,
  curly: boolean,
  thread: number,
) {
  const boot = shape(leg, sole, fur, 0, -foot.drop, foot.forward);
  boot.name = "plush-foot";
  boot.scale.set(foot.width, foot.height, foot.depth);
  groom(boot, curly ? 4280 : 5800, 0.098, curly);
  for (const side of [-1, 1]) {
    const stitch = ball(
      leg,
      thread,
      side * 0.062,
      -0.34,
      0.427,
      0.011,
      0.024,
      0.013,
    );
    stitch.rotation.z = side * 0.16;
  }
}
