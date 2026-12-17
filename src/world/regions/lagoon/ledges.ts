import * as T from "three";
import { boulder, masonry } from "../../../render/stone";
import { focus, viewpoint } from "../../../render/weather";
import type { Region } from "../types";
import type { ledgeField } from "./channels";
import { sequence } from "../../archipelago/sites";

// Keep cliff faces in one draw. Only the stones intersecting the camera's
// sightline peel away, not the whole headland at a tight turn.
export function reefRocks(
  parent: T.Group,
  region: Region,
  rocks: ReturnType<typeof ledgeField>,
  height: (x: number, z: number) => number,
) {
  const deep = region.layer === "underwater",
    rnd = sequence(deep ? 847 : 367);
  const obj = new T.Object3D(),
    n = rocks.length * 4;
  const ridge = new T.InstancedMesh(boulder(), masonry(true), n);
  ridge.name = deep ? "ravine-ledges" : "crescent-cliffs";
  ridge.frustumCulled = false;
  ridge.castShadow = !deep;
  ridge.receiveShadow = true;
  const matrices = rocks.map(({ x, z, r, height: h, yaw }) => {
    const ground = height(x, z);
    const tone = new T.Color(deep ? 0x386172 : 0x706f69)
      .lerp(new T.Color(deep ? 0x426d79 : 0xa98b65), 0.5 * rnd())
      .multiplyScalar(0.8 + rnd() * 0.4);
    const parts = Array.from({ length: 4 }, (_, i) => {
      const a = rnd() * 6.28,
        d = i ? r * 0.67 : 0;
      const w = i ? r * (0.27 + rnd() * 0.34) : r * 0.98;
      obj.position.set(
        x + Math.sin(a) * d,
        ground + (i ? 0 : h * 0.17),
        z + Math.cos(a) * d,
      );
      obj.rotation.set(
        (rnd() - 0.5) * 0.11,
        yaw + i * 1.75,
        (rnd() - 0.5) * 0.13,
      );
      obj.scale.set(w, i ? h * (0.18 + rnd() * 0.68) : h * 1.21, w * 0.93);
      obj.updateMatrix();
      return {
        matrix: obj.matrix.clone(),
        color: tone.clone().multiplyScalar(i ? 0.8 + rnd() * 0.5 : 1),
      };
    });
    return {
      x: region.x + x,
      z: region.z + z,
      r: r * 1.25,
      y: ground + h,
      parts,
    };
  });
  parent.add(ridge);
  const blocked = new Set<number>();
  let first = true;
  return () => {
    const p = focus.value,
      dx = viewpoint.x - p.x,
      dz = viewpoint.z - p.z,
      l = dx * dx + dz * dz + 0.0001;
    let changed = first;
    first = false;
    for (let i = 0; i < matrices.length; i++) {
      const b = matrices[i],
        u = b.x - p.x,
        v = b.z - p.z;
      const t = Math.min(1, (dx * u + dz * v) / l);
      const occluded =
        t > 0 &&
        p.y + (viewpoint.y - p.y) * t < b.y + 1 &&
        (u - dx * t) ** 2 + (v - dz * t) ** 2 < (b.r + 0.94) ** 2;
      if (occluded !== blocked.has(i)) {
        changed = true;
        if (occluded) blocked.add(i);
        else blocked.delete(i);
      }
    }
    if (!changed) return;
    let next = 0;
    matrices.forEach((b, i) => {
      if (!blocked.has(i))
        for (const { matrix, color } of b.parts) {
          ridge.setMatrixAt(next, matrix);
          ridge.setColorAt(next++, color);
        }
    });
    ridge.count = next;
    ridge.instanceMatrix.needsUpdate = true;
    if (ridge.instanceColor) ridge.instanceColor.needsUpdate = true;
  };
}
