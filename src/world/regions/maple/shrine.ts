import { Bricks, brass, iron, sides, walnut } from "../../buildings/kit";
import * as T from "three";
import { group } from "../../../core/shapes";
import type { Region } from "../types";
export function shrine(stage: Bricks) {
  const b = stage.at(0, 0, -1.99).stretch(2.14, 1.5, 1.8);
  // Cantilevered gallery on a timber lattice, open towards the torii.
  for (const s of sides) {
    const wing = stage.at(7.03 * s, 0, -1.6);
    wing.box(walnut, 0, 0.03, 0, 6.55, 0.42, 9.98);
    for (let i = 0; i < 26; i++)
      wing.box(
        i % 3 ? 0x956345 : 0xa57251,
        0,
        0.26,
        i * 0.38 - 4.76,
        6.5,
        0.062,
        0.368,
      );
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 1.96;
      for (const z of [-4.5, -1.5, 1.5, 4.5]) {
        wing.post(0x492f24, x, -4, z, 0.211, 8.46);
        wing.post(0x716861, x, -7.9, z, 0.34, 0.62);
        if (i === 0)
          for (let j = 0; j < 4; j++)
            wing.box(walnut, 0, -0.46 - j * 1.98, z, 6.88, 0.273, 0.316);
      }
      for (let j = 0; j < 4; j++)
        wing.box(0x56382f, x, -0.76 - j * 1.98, 0, 0.37, 0.32, 10.09);
      for (const z of [-4.58, 2.09]) {
        wing.post(0xad3520, x, 2.32, z, 0.188, 4.17);
        for (const y of [0.55, 3.79, 4.12])
          wing.box(y < 1 ? iron : walnut, x, y, z, 0.55, 0.19, 0.62);
        wing.box(0xb64125, x, 4.31, z, 1.18, 0.24, 1.17);
        wing.dome(0xffbd65, x, 3.49, z + 0.42, 0.174, 0.302, 0.174);
      }
      for (const z of [4.78, -4.78]) {
        wing.post(0xb7351b, x, 0.826, z, 0.082, 1.14);
        wing.dome(brass, x, 1.431, z, 0.102);
      }
    }
    for (const y of [0.48, 0.77, 1.26]) {
      wing.box(0xb73620, 0, y, 4.78, 6.45, 0.111, 0.148);
      wing.box(0xb73620, s * 3.13, y, 0, 0.136, 0.113, 9.6);
    }
    for (let i = -9; i <= 9; i++)
      wing.box(walnut, i * 0.333, 4.52, -1, 0.144, 0.19, 8.66);
    for (let i = 0; i < 14; i++) {
      wing.box(
        i % 2 ? 0x33424b : 0x3c4e55,
        0,
        4.74 + i * 0.098 + i * i * 0.004,
        -1,
        7.4 - i * 0.33,
        0.163,
        8.79 - i * 0.58,
      );
    }
    wing.box(iron, 0, 6.8, -1, 3.51, 0.31, 0.57);
    wing.box(walnut, 0, 2.29, -4.64, 6.52, 4.23, 0.26);
  }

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
  for (const s of sides) {
    b.box(0x432821, s * 1.98, 2.11, 2.22, 0.8, 3.68, 0.12);
    for (let i = 0; i < 6; i++)
      b.box(walnut, s * (1.654 + i * 0.13), 2.11, 2.31, 0.052, 3.64, 0.083);
    for (let i = 0; i < 5; i++)
      b.box(0xbb4427, s * 1.98, 0.58 + i * 0.75, 2.37, 0.83, 0.054, 0.081);
    for (let i = 0; i < 10; i++)
      b.box(walnut, s * (i + 0.5) * 0.313, 3.82, 2.58, 0.13, 0.21, 0.68);
    for (const y of [0.52, 3.54])
      b.box(brass, s * 2.48, y, 2.25, 0.39, 0.136, 0.39);
  }
  for (const s of sides) {
    const upper = b.at(0, 0, 1.74 * s, s < 0 ? Math.PI : 0);
    for (let i = -5; i <= 5; i++) {
      upper.box(walnut, i * 0.34, 5.28, 0, 0.27, 0.895, 0.08);
      for (const k of sides)
        upper.box(
          0xe2a35c,
          i * 0.34 + 0.061 * k,
          5.28,
          0.042,
          0.046,
          0.798,
          0.023,
        );
    }
    for (const y of [4.77, 5.82, 6.01])
      upper.box(walnut, 0, y, 0.064, 4.12, 0.088, 0.109);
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
