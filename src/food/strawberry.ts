import { texture } from "../render/grain";
import * as T from "three";
import { ball, group, shape } from "../core/shapes";

function strawberry(
  parent: T.Group,
  x: number,
  y: number,
  z: number,
  size: number,
) {
  const berry = group(parent, x, y, z);
  berry.scale.setScalar(size);
  ball(berry, 0xf43846, 0, 0, 0, 0.094, 0.108, 0.087);
  for (let i = 0; i < 7; i++) {
    const px = ((i % 3) - 1) * 0.045;
    ball(
      berry,
      0xffefab,
      px,
      Math.floor(i / 3) * 0.047 - 0.04,
      0.083 - Math.abs(px) * 0.29,
      0.005,
      0.009,
      0.005,
    );
  }
  for (const s of [-1, 0, 1])
    ball(
      berry,
      0x4b9b45,
      0.038 * s,
      0.088,
      0.019,
      0.025,
      0.05,
      0.022,
    ).rotation.z = -s * 1.13;
  return berry;
}

export function drink(food: T.Group) {
  const cup = shape(
    food,
    new T.CylinderGeometry(0.21, 0.158, 0.456, 48),
    texture(0xf4a5ad, 0.19, 0.033, 0.87),
  );
  cup.name = "cup";
  const dew = new T.InstancedMesh(
    new T.SphereGeometry(1, 8, 6),
    new T.MeshPhysicalMaterial({
      color: 0xffd1dc,
      roughness: 0.095,
      clearcoat: 1,
      transparent: true,
      opacity: 0.6,
    }),
    96,
  );
  const drop = new T.Object3D();
  for (let i = 0; i < dew.count; i++) {
    const a = i * 2.4,
      y = 0.175 * Math.sin(i * 9.18) - 0.036,
      r = 0.184 + 0.114 * y;
    drop.position.set(r * Math.sin(a), y, r * Math.cos(a));
    const scale = 0.003 + 0.002 * Math.cos(i * 4.18);
    drop.scale.set(scale, 1.5 * scale, scale);
    drop.updateMatrix();
    dew.setMatrixAt(i, drop.matrix);
  }
  food.add(dew);
  for (const [radius, y, color] of [
    [0.21, 0.154, 0xfff0df],
    [0.215, 0.208, 0xfff0df],
    [0.163, -0.218, 0xfff0df],
  ]) {
    shape(
      food,
      new T.TorusGeometry(radius, 0.012, 8, 48),
      color,
      0,
      y,
      0,
    ).rotation.x = Math.PI / 2;
  }
  shape(
    food,
    new T.CylinderGeometry(0.215, 0.226, 0.048, 48),
    0xfff6db,
    0,
    0.238,
    0,
  );
  shape(
    food,
    new T.CylinderGeometry(0.153, 0.191, 0.041, 48),
    0xffe9d0,
    0,
    0.276,
    0,
  );
  ball(food, 0xfffaed, 0, -0.022, 0.18, 0.119, 0.127, 0.022);
  strawberry(food, 0, -0.023, 0.203, 0.77).scale.z = 0.24;
  const straw = group(food, 0, 0.294, 0);
  straw.rotation.x = -0.39;
  for (let i = 0; i < 7; i++) {
    shape(
      straw,
      new T.CylinderGeometry(0.023, 0.023, 0.034, 16),
      i % 2 ? 0xfff6ed : 0xdf4563,
      0,
      0.017 + i * 0.033,
      0,
    );
  }
  return { width: 0.186, height: 0.509, depth: 0.089 };
}
