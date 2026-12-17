import * as T from "three";
import { ball, group, line, shape } from "../core/shapes";

export function donut(food: T.Group) {
  const icing = new T.MeshStandardMaterial({
    color: 0x673225,
    roughness: 0.31,
  });
  // The top wedge disappears with the first bite.
  const bite = group(food);
  bite.name = "bite";
  for (const [part, start, arc] of [
    [bite, 1.01, 1.12],
    [food, 2.13, Math.PI * 2 - 1.12],
  ] as const) {
    shape(
      part,
      new T.TorusGeometry(0.187, 0.108, 18, 48, arc),
      0xe9933d,
    ).rotation.z = start;
    shape(
      part,
      new T.TorusGeometry(0.187, 0.103, 18, 48, arc),
      icing,
      0,
      0,
      0.033,
    ).rotation.z = start;
    const count = Math.ceil(arc * 4.4);
    for (let i = 0; i < count; i++) {
      const angle = start + ((i + 0.5) * arc) / count;
      const r = 0.19 + 0.047 * Math.sin(7.42 * i);
      const z = 0.034 + Math.sqrt(0.103 ** 2 - (r - 0.187) ** 2);
      const color = [0xffeeaa, 0xf68eae, 0x90dfcc, 0xfffaf0][i % 4];
      ball(
        part,
        color,
        r * Math.cos(angle),
        r * Math.sin(angle),
        z,
        0.011,
        0.03,
        0.011,
      ).rotation.z = i * 1.73;
    }
  }
  for (const angle of [1.01, 2.13])
    ball(
      food,
      0xffcd7a,
      0.187 * Math.cos(angle),
      0.187 * Math.sin(angle),
      0.005,
      0.103,
      0.012,
      0.102,
    ).rotation.z = angle;
  return { width: 0.295, height: 0.295 };
}

export function taiyaki(food: T.Group) {
  const crust = 0xe69535,
    golden = 0xffbf54,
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

export function biscuit(food: T.Group) {
  const dough = 0xd88739,
    glaze = 0xffefd4;
  ball(food, dough, 0, 0, 0, 0.294, 0.294, 0.079);
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8;
    const x = Math.cos(angle),
      y = Math.sin(angle);
    ball(food, dough, x * 0.248, y * 0.248, 0, 0.058, 0.058, 0.052);
    ball(food, 0xb0652c, x * 0.22, y * 0.22, 0.051, 0.013);
  }
  shape(food, new T.TorusGeometry(0.192, 0.012, 8, 40), 0xffba63, 0, 0, 0.06);
  ball(food, glaze, 0, -0.053, 0.078, 0.106, 0.074, 0.022);
  for (const s of [-1, 1]) {
    ball(food, glaze, s * 0.046, 0.092, 0.077, 0.035, 0.047, 0.018).rotation.z =
      -s * 0.25;
    ball(food, glaze, s * 0.122, 0.041, 0.072, 0.03, 0.042, 0.016).rotation.z =
      -s * 0.52;
  }
  return { width: 0.294, height: 0.294 };
}
