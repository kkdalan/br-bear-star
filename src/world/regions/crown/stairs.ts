import { Group, MathUtils, type Scene } from "three";
import { Bricks } from "../../buildings/kit";
import { centres } from "../../geography/plan";
import { surfaceHeight } from "../../geography/relief";

const [cx, cz] = centres.crown;
const inner = 13,
  width = 3.4,
  curb = 0.22;
// Sample the graded hillside at the uphill edge of each slab.
export const flights = [
  [-31.5, 0],
  [-8, -25],
  [-7, 26],
].map(([x, z]) => {
  const outer = Math.hypot(x, z),
    vx = x / outer,
    vz = z / outer;
  const count = Math.ceil((outer - inner) / 0.35),
    depth = (outer - inner) / count;
  const tops = Array.from({ length: count }, (_, i) => {
    const r = inner + i * depth;
    return (
      Math.max(
        ...[-1.7, -0.85, 0, 0.85, 1.7].map((t) =>
          surfaceHeight(cx + vx * r + vz * t, cz + vz * r - vx * t),
        ),
      ) + 0.065
    );
  });
  return { vx, vz, outer, depth, tops, inner, width };
});

export function stairHeight(x: number, z: number) {
  const dx = x - cx,
    dz = z - cz;
  if (Math.abs(dx) > 32 || Math.abs(dz) > 32) return;
  for (const { vx, vz, outer, depth, tops } of flights) {
    const r = dx * vx + dz * vz,
      side = Math.abs(dx * vz - dz * vx);
    if (r < inner || r >= outer || side > width / 2 + curb) continue;
    // Ease the foot over the riser while keeping the tread level.
    const t = (r - inner) / depth,
      i = Math.floor(t);
    return (
      MathUtils.lerp(
        tops[i],
        tops[i + 1] ?? tops[i],
        MathUtils.smoothstep(t - i, 0.55, 1),
      ) + (side > width / 2 ? 0.105 : 0)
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
      run.box(0x887c72, 0, y - 0.48, r, width, 0.94, depth);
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
        run.box(0x988877, x, y - 0.45, r, curb, 1, depth);
        run.box(
          i % 6 === 0 ? 0xc29753 : 0xe6d3ae,
          x,
          y + 0.055,
          r,
          curb + 0.025,
          0.1,
          depth - 0.009,
        );
      }
    });
  }
  b.finish(g);
  scene.add(g);
}
