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

export function cake(food: T.Group) {
  // Rounded triangular slice with alternating sponge, cream and berry layers.
  const slice = new T.Shape();
  slice.moveTo(-0.322, 0.118);
  slice.quadraticCurveTo(-0.366, 0.13, -0.328, 0.093);
  slice.lineTo(0.19, -0.25);
  slice.bezierCurveTo(0.31, -0.279, 0.352, 0.106, 0.275, 0.196);
  slice.lineTo(-0.322, 0.118);
  for (const [bottom, thickness, color] of [
    [-0.206, 0.086, 0xf5af53],
    [-0.115, 0.037, 0xfff2da],
    [-0.073, 0.022, 0xf8546c],
    [-0.046, 0.034, 0xfff6e8],
    [-0.007, 0.093, 0xffc56c],
    [0.091, 0.057, 0xfff7ea],
  ]) {
    const geo = new T.ExtrudeGeometry(slice, {
      depth: thickness,
      bevelSize: 0.009,
      bevelThickness: 0.006,
      bevelSegments: 3,
    });
    geo.rotateX(Math.PI / 2);
    shape(food, geo, color, 0, bottom + thickness, 0);
  }
  for (let i = 0; i < 5; i++)
    ball(
      food,
      0xfff8ed,
      -0.209 + 0.108 * i,
      0.16,
      0.07 + i * 0.014,
      0.062,
      0.048,
      0.069,
    );
  strawberry(food, 0.061, 0.234, 0.02, 1.05);
  return { width: 0.294, height: 0.328 };
}

export function drink(food: T.Group) {
  const cup = shape(
    food,
    new T.CylinderGeometry(0.21, 0.158, 0.456, 48),
    0xff9fb0,
  );
  cup.name = "cup";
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
