import { Group, MathUtils, type Scene } from "three";
import { Bricks } from "../../buildings/kit";
import { surfaceHeight } from "../../geography/relief";
import { centres } from "../../geography/plan";
import { approaches, inner, width, curb } from "./approach";

const [cx, cz] = centres.crown;
// Clear the triangulated ground where the road curves into the lower landing.
const lip = 0.055;
export const flights = approaches.map((road) => {
  const length = road.outer - inner;
  const count = Math.ceil(length / 0.38);
  const depth = length / count;
  const tops = Array.from(
    { length: count },
    (_, i) => road.grade(inner + i * depth) + lip,
  );
  return { ...road, depth, tops };
});

export function stairHeight(x: number, z: number) {
  const dx = x - cx,
    dz = z - cz;
  if (Math.abs(dx) > 32 || Math.abs(dz) > 32) return;
  for (const { vx, vz, outer, depth, grade } of flights) {
    const r = dx * vx + dz * vz,
      side = Math.abs(dx * vz - dz * vx);
    if (r < inner || r >= outer || side > width / 2 + curb) continue;
    // Follow the continuous pitch through the tread centres, not a succession
    // of short jumps. Ease across the low curb when entering from the side.
    const edge = MathUtils.smoothstep(side, width / 2 - 0.08, width / 2 + 0.08);
    const y = grade(r - depth / 2) + lip + 0.065 * edge;
    const end = Math.min(r - inner, outer - r);
    if (end >= depth) return y;
    return MathUtils.lerp(
      surfaceHeight(x, z),
      y,
      MathUtils.smoothstep(end, 0, depth),
    );
  }
}

export function buildStairs(scene: Scene) {
  const g = new Group(),
    b = new Bricks();
  g.name = "王城石階";
  g.position.set(cx, 0, cz);
  for (const { vx, vz, depth, tops } of flights) {
    const run = b.at(0, 0, 0, Math.atan2(vx, vz));
    tops.forEach((y, i) => {
      const r = inner + (i + 0.5) * depth;
      run.box(0x887c72, 0, y - 0.13, r, width, 0.22, depth);
      const n = i % 2 ? 3 : 4;
      for (let j = 0; j < n; j++) {
        run.box(
          [0xd4c4ad, 0xcabca9, 0xdacdb8][(i + j) % 3],
          ((j + 0.5) / n - 0.5) * width,
          y - 0.055,
          r,
          width / n - 0.013,
          0.11,
          depth - 0.005,
        );
      }
      run.box(0xf2deb9, 0, y - 0.042, r + depth / 2, width, 0.055, 0.035);
      for (const sign of [-1, 1]) {
        const x = (sign * (width + curb)) / 2;
        run.box(0x988877, x, y - 0.1, r, curb, 0.25, depth);
        run.box(
          i % 6 === 0 ? 0xc29753 : 0xe6d3ae,
          x,
          y + 0.025,
          r,
          curb + 0.025,
          0.08,
          depth - 0.009,
        );
      }
    });
  }
  b.finish(g);
  scene.add(g);
}
