import { texture } from "../render/grain";
import * as T from "three";
import { ball, group, line, shape } from "../core/shapes";

export function donut(food: T.Group) {
  const icing = texture(0x582619, 0.215, 0.087, 0.84);
  const ring = new T.TorusGeometry(0.187, 0.108, 36, 96);
  shape(food, ring, texture(0xd08135, 0.86, 0.43, 1.65));
  const glaze = new T.TorusGeometry(0.187, 0.103, 36, 96);
  const positions = glaze.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const angle = Math.atan2(positions.getY(i), positions.getX(i));
    const drip = 0.012 * Math.sin(angle * 7) + 0.008 * Math.cos(angle * 13);
    positions.setZ(i, positions.getZ(i) + drip * 0.67);
  }
  glaze.computeVertexNormals();
  shape(food, glaze, icing, 0, 0, 0.033);
  const count = 44;
  for (let i = 0; i < count; i++) {
    const angle = ((i + 0.5) * Math.PI * 2) / count;
    const r = 0.19 + 0.053 * Math.sin(7.42 * i);
    const z =
      0.035 +
      Math.sqrt(0.103 ** 2 - (r - 0.187) ** 2) +
      0.008 * Math.sin(angle * 7) +
      0.005 * Math.cos(angle * 13);
    ball(
      food,
      [0xffeeaa, 0xf68eae, 0x90dfcc, 0xfffaf0][i % 4],
      r * Math.cos(angle),
      r * Math.sin(angle),
      z,
      0.007,
      0.021,
      0.007,
    ).rotation.z = i * 1.73;
  }
  return { width: 0.295, height: 0.295 };
}

export function taiyaki(food: T.Group) {
  const crust = texture(0xcf7425, 0.87, 0.52, 0.32),
    golden = texture(0xe49a40, 0.72, 0.26, 1),
    toast = 0xad5623;
  ball(food, crust, -0.045, 0, 0, 0.285, 0.187, 0.104);
  for (const s of [-1, 1]) {
    ball(food, crust, 0.265, s * 0.063, 0, 0.114, 0.061, 0.061).rotation.z =
      s * 0.74;
    ball(food, crust, 0.06, s * 0.16, 0, 0.099, 0.049, 0.051).rotation.z =
      -s * 0.35;
    line(
      food,
      golden,
      0.01,
      [0.182, 0, 0.05],
      [0.24, s * 0.041, 0.068],
      [0.313, s * 0.099, 0.055],
    );
  }
  line(
    food,
    toast,
    0.012,
    [-0.15, 0.151, 0.041],
    [-0.091, 0, 0.104],
    [-0.151, -0.145, 0.046],
  );
  for (let i = 0; i < 3; i++) {
    const x = -0.068 + i * 0.081;
    for (const y of i === 1 ? [-0.048, 0.048] : [-0.092, 0, 0.092]) {
      const z =
        0.105 * Math.sqrt(1 - ((x + 0.07) / 0.285) ** 2 - (y / 0.187) ** 2);
      line(
        food,
        golden,
        0.011,
        [x, y + 0.038, z - 0.008],
        [x + 0.041, y, z],
        [x, y - 0.038, z - 0.008],
      );
    }
  }
  ball(food, toast, -0.219, 0.044, 0.085, 0.035, 0.035, 0.015);
  ball(food, 0xfff2c0, -0.226, 0.054, 0.1, 0.009);
  return { width: 0.315, height: 0.193 };
}
