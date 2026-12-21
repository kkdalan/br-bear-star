import * as T from "three";
import { ball, group, shape } from "../core/shapes";
export function rose(
  p: T.Object3D,
  x: number,
  y: number,
  z: number,
  size: number,
) {
  const g = group(p, x, y, z);
  g.scale.setScalar(size);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4,
      r = 0.64 - 0.052 * i;
    const petal = ball(
      g,
      [0xa81545, 0xe33258, 0xff6479][Math.floor(i / 4)],
      Math.cos(a) * r,
      Math.sin(a) * r,
      i * 0.045,
      0.48,
      0.37,
      0.25,
    );
    petal.rotation.z = a + 1;
  }
  ball(g, 0xffbf57, 0, 0, 0.58, 0.14);
  for (const s of [-1, 1])
    ball(g, 0x498647, s * 0.83, -0.57, -0.15, 0.7, 0.26, 0.14).rotation.z =
      s * 0.6;
  return g;
}
