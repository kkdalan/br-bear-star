import * as T from "three";
import { ball, group } from "../core/shapes";

export function chicken(food: T.Group) {
  const leg = group(food);
  leg.rotation.z = -0.58;
  const bone = 0xffebc8;
  ball(leg, bone, 0, -0.234, 0, 0.055, 0.17, 0.055);
  for (const side of [-1, 1])
    ball(leg, bone, side * 0.046, -0.354, 0, 0.067, 0.067, 0.065);
  ball(leg, 0xbd5421, 0, 0.093, 0, 0.224, 0.245, 0.183);
  ball(leg, 0xd67620, 0, -0.065, 0, 0.133, 0.156, 0.115);
  const flakes = new T.InstancedMesh(
    new T.DodecahedronGeometry(1),
    new T.MeshStandardMaterial({ roughness: 0.87 }),
    95,
  );
  flakes.castShadow = flakes.receiveShadow = true;
  leg.add(flakes);
  const m = new T.Object3D();
  for (let i = 0; i < flakes.count; i++) {
    const y = 1 - (2 * (i + 0.5)) / flakes.count,
      phi = 2.4 * i;
    const r = Math.sqrt(1 - y * y),
      size = 0.046 + 0.022 * Math.sin(i * 4.53);
    flakes.setColorAt(
      i,
      new T.Color([0xe8822a, 0xf5a73b, 0xc8631b, 0xffb84d][i % 4]),
    );
    m.position.set(
      Math.sin(phi) * r * 0.211,
      0.09 + y * 0.243,
      Math.cos(phi) * r * 0.176,
    );
    m.rotation.set(phi, i, phi * 0.53);
    m.scale.set(size, size * 1.13, size * 0.93);
    m.updateMatrix();
    flakes.setMatrixAt(i, m.matrix);
  }
  return { width: 0.243, height: 0.332 };
}
