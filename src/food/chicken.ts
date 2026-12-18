import { texture } from "../render/grain";
import * as T from "three";
import { ball, group } from "../core/shapes";

export function chicken(food: T.Group) {
  const leg = group(food);
  leg.rotation.z = -0.58;
  const bone = 0xffebc8;
  ball(leg, bone, 0, -0.234, 0, 0.055, 0.17, 0.055);
  for (const side of [-1, 1])
    ball(leg, bone, side * 0.046, -0.354, 0, 0.067, 0.067, 0.065);
  ball(
    leg,
    texture(0xb55517, 0.79, 0.56, 0.4),
    0,
    0.093,
    0,
    0.224,
    0.245,
    0.183,
  );
  ball(
    leg,
    texture(0xc97123, 0.78, 0.6, 0.4),
    0,
    -0.065,
    0,
    0.133,
    0.156,
    0.115,
  );
  const flakes = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 1),
    texture(0xffffff, 0.68, 0.61, 0.081),
    1150,
  );
  flakes.castShadow = flakes.receiveShadow = true;
  leg.add(flakes);
  const m = new T.Object3D();
  for (let i = 0; i < flakes.count; i++) {
    const y = 1 - (2 * (i + 0.5)) / flakes.count,
      phi = 2.4 * i;
    const r = Math.sqrt(1 - y * y),
      size = 0.014 + 0.007 * Math.sin(i * 4.53) + 0.005 * Math.sin(3.56 * i);
    flakes.setColorAt(
      i,
      new T.Color([0xc56720, 0xdf892c, 0xa74e12, 0xe69e42][i % 4]),
    );
    m.position.set(
      Math.sin(phi) * r * 0.227,
      0.09 + y * 0.243,
      Math.cos(phi) * r * 0.185,
    );
    m.rotation.set(phi, i, phi * 0.53);
    m.scale.set(size, size * 1.55, size * 0.56);
    m.updateMatrix();
    flakes.setMatrixAt(i, m.matrix);
  }
  return { width: 0.243, height: 0.332 };
}
