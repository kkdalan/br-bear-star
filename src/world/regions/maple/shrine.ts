import { Bricks, brass, iron, sides, walnut } from "../../buildings/kit";
import * as T from "three";
import { group } from "../../../core/shapes";
import type { Region } from "../types";
export function shrine(b: Bricks) {
  b.box(0xefe2c4, 0, 1.93, 0, 5.44, 4.15, 4.36);
  for (let i = 0; i < 2; i++) {
    const g = b.at(0, i * 2.14, 0);
    if (i) g.box(0xb33621, 0, 3.42, 0, 3.85, 1.9, 3.43);
    const w = 6.65 - i * 1.18;
    for (let j = 0; j < 6; j++)
      g.box(
        j % 2 ? 0x374655 : 0x435a68,
        0,
        4.29 + j * 0.247,
        0,
        w - 0.54 * j,
        0.27,
        w - 0.65 - 0.69 * j,
      );
    for (const s of sides) {
      for (const k of sides)
        g.box(
          0xca4927,
          s * (w / 2 - 0.67),
          4.26,
          k * (w / 2 - 0.92),
          0.18,
          0.56,
          0.19,
        );
      g.at(0, 4.33, (w / 2 - 0.37) * s).box(
        0x303e4d,
        0,
        0,
        0,
        w + 0.42,
        0.32,
        0.29,
      );
    }
  }
  for (const k of sides) {
    b.box(0xb43822, 2.48 * k, 2, 2.25, 0.34, 4.12, 0.33);
    b.box(walnut, 0.78 * k, 1.96, 2.214, 1.54, 3.92, 0.2);
    for (let j = 0; j < 5; j++)
      b.box(0xc24a26, k * (j * 0.28 + 0.17), 1.99, 2.32, 0.064, 3.87, 0.085);
    b.disc(brass, k * 0.21, 1.65, 2.41, 0.113, 0.058);
  }
  b.post(brass, 0, 8.45, 0, 0.087, 2.03);
  b.dome(brass, 0, 9.4, 0, 0.235);
}
export function gates(
  scene: T.Scene,
  maple: Region,
  heightAt: (x: number, z: number) => number,
) {
  for (const dz of [-3, -6]) {
    const z = maple.z + dz;
    const g = group(scene, maple.x + 2, heightAt(maple.x + 2, z), z),
      b = new Bricks();
    for (const k of sides) {
      b.post(0xc64423, k * 2.2, 2.16, 0, 0.201, 5.56);
      b.post(iron, k * 2.2, 0.08, 0, 0.254, 1.56);
      b.at(k * 3.09, 5.09, 0, 0, k * 0.19).box(iron, 0, 0, 0, 1.66, 0.23, 0.55);
      b.box(0xe9582e, 0, 4.44 + k * 0.42, 0, k === 1 ? 7.13 : 5.83, 0.29, 0.32);
    }
    b.box(iron, 0, 5.07, 0, 5.6, 0.25, 0.61);
    b.box(brass, 0, 4.46, 0.2, 0.6, 0.95, 0.11);
    b.finish(g);
    g.userData.occluder = { radius: 2.78, base: 3.9, trunk: 0.01, top: 5.4 };
  }
}
