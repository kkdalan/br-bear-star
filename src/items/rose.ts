import * as T from "three";
import { group, shape } from "../core/shapes";
import { petal } from "./vine";
import { hide } from "./materials";

// The guardian, bridge and whip share one species, with curled petals in a spiral.
const sample = petal();
const leaves = hide(0x3e6b37);
leaves.side = T.DoubleSide;
export function rose(
  p: T.Object3D,
  x: number,
  y: number,
  z: number,
  size: number,
) {
  const g = group(p, x, y, z);
  g.scale.setScalar(size);
  const bloom = new T.InstancedMesh(sample.geometry, sample.material, 24);
  const pose = new T.Object3D();
  for (let i = 0; i < bloom.count; i++) {
    const t = i / 24,
      a = i * 2.4,
      r = 0.61 * (1 - t);
    pose.position.set(-Math.sin(a) * r, Math.cos(a) * r, t * 0.46);
    pose.rotation.set(0.41 + t * 0.94, 0.28, a, "ZXY");
    pose.scale.setScalar(0.56 - 0.29 * t);
    pose.updateMatrix();
    bloom.setMatrixAt(i, pose.matrix);
  }
  bloom.castShadow = bloom.receiveShadow = true;
  g.add(bloom);
  for (const side of [-1, 1]) {
    const leaf = shape(g, sample.geometry, leaves, side * 0.84, -0.53, -0.17);
    leaf.scale.set(0.34, 0.76, 0.42);
    leaf.rotation.z = -side * 2.08;
  }
  return g;
}
