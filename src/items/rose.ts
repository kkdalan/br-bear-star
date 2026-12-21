import * as T from "three";
import { ball, group, shape, line } from "../core/shapes";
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
export function roseWhip(p: T.Group) {
  const gold = 0xe5a34a;
  const handle = shape(
    p,
    new T.CylinderGeometry(0.067, 0.052, 0.56, 16),
    0x552438,
    0,
    0.08,
  );
  handle.name = "blade";
  for (const y of [-0.2, -0.14, 0.28, 0.36])
    shape(p, new T.CylinderGeometry(0.078, 0.078, 0.034, 16), gold, 0, y);
  rose(p, 0, 0.34, 0.06, 0.15);
  const coil = group(p, 0, 0.68);
  coil.name = "rose-coil";
  for (let i = 0; i < 3; i++)
    shape(
      coil,
      new T.TorusGeometry(0.33 - i * 0.048, 0.029, 8, 32),
      0x295f40,
      0,
      0,
      i * 0.025,
    );
  line(
    coil,
    0x367850,
    0.027,
    [0.27, 0.16, 0],
    [0.45, -0.14, 0],
    [0.41, -0.58, 0],
  );
  rose(coil, 0.41, -0.58, 0, 0.095);
  const lash = group(p, 0, 0.36);
  lash.name = "rose-lash";
  lash.visible = false;
  line(
    lash,
    0x286044,
    0.04,
    [0, 0, 0],
    [0.13, 1, 0],
    [-0.1, 2.4, 0.12],
    [0.08, 3.45, 0],
    [0, 4.65, 0],
  );
  for (let i = 1; i < 10; i++)
    shape(
      lash,
      new T.ConeGeometry(0.055, 0.17, 6),
      gold,
      Math.sin(i) * 0.09,
      i * 0.45,
    ).rotation.z = i % 2 ? 1 : -1;
  rose(lash, 0, 4.65, 0, 0.18);
}
