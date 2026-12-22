import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { shape, type Point } from "../../core/shapes";
import { sprays } from "./canopy";

// Batch the ridges and forks of one rigid section, leaving its joints free to turn.
export function boughs(
  parent: T.Group,
  material: T.Material,
  random: () => number,
) {
  const parts: T.BufferGeometry[] = [];
  function grow(base: number, tip: number, ...nodes: Point[]) {
    const path = new T.CatmullRomCurve3(nodes.map((p) => new T.Vector3(...p)));
    const n = nodes.length * 3,
      sides = base > 0.32 ? 16 : 8;
    const tube = new T.TubeGeometry(path, n, 1, sides);
    const v = tube.getAttribute("position"),
      uv = tube.getAttribute("uv");
    const phase = random() * 6,
      origin = new T.Vector3();
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      path.getPointAt(t, origin);
      const r =
        T.MathUtils.lerp(base, tip, t) * (1 + 0.061 * Math.sin(phase + t * 15));
      for (let j = 0; j <= sides; j++) {
        const k = i * (sides + 1) + j,
          a = (j / sides) * Math.PI * 2;
        const radius =
          r *
          (1 +
            0.1 * Math.sin(a * 3 + phase + t * 5) +
            0.05 * Math.cos(a * 5 - t * 3));
        v.setXYZ(
          k,
          origin.x + (v.getX(k) - origin.x) * radius,
          origin.y + (v.getY(k) - origin.y) * radius,
          origin.z + (v.getZ(k) - origin.z) * radius,
        );
        uv.setXY(k, j / sides, t);
      }
    }
    tube.computeVertexNormals();
    parts.push(tube);
  }
  return {
    grow,
    finish: () => shape(parent, mergeGeometries(parts), material),
  };
}

// A crown grows in overlapping clusters around the actual tips, not on a flat disc.
export function leafClusters(
  parent: T.Group,
  random: () => number,
  tips: Point[],
  count: number,
  size: number,
) {
  const leaves = sprays(parent, count);
  const pivot = new T.Object3D(),
    tint = new T.Color();
  for (let i = 0; i < count; i++) {
    const [x, y, z] = tips[i % tips.length],
      a = random() * Math.PI * 2;
    const r = Math.sqrt(random()),
      top = random() - 0.46 * r * r;
    pivot.position.set(
      x + Math.cos(a) * size * r,
      y + size * top * 0.7,
      z + Math.sin(a) * size * r * 0.83,
    );
    pivot.rotation.set(
      0.7 + random() * 1.36 - top,
      a,
      random() * 2.4 - 1.2,
      "YXZ",
    );
    pivot.scale.setScalar(size * (0.47 + random() * 0.52));
    pivot.updateMatrix();
    leaves.setMatrixAt(i, pivot.matrix);
    leaves.setColorAt(
      i,
      tint.setHSL(
        0.17 + random() * 0.11,
        0.32 + random() * 0.19,
        0.58 + 0.21 * top + 0.17 * random(),
      ),
    );
  }
  return leaves;
}
