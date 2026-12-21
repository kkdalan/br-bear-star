import * as T from "three";
import {
  Bricks,
  brass,
  milk,
  walnut,
  sides,
  lantern,
} from "../../buildings/kit";
import { quilt, bedX, bedZ } from "../../buildings/bed";
import { group } from "../../../core/shapes";
import { lancetWindow } from "./palace";

const wine = 0x8c1835,
  navy = 0x20223d,
  pearl = 0xfce5c1;
export const beds = [-6, 0, 6].map((z) => ({
  kind: "guest" as const,
  x: 93 - bedX,
  z: z - 255 - bedZ,
}));
function courtier(b: Bricks, i: number) {
  const velvet = [0x28645b, wine, 0x503967, 0x243758, 0xc6893a][i % 5],
    skin = [0xd59371, 0xffce9d, 0x9d6140][i % 3],
    hair = [0x41221a, 0xceb890, 0x251b20, 0xad542d][i % 4];
  b.spire(velvet, 0, 0.42, 0, i % 2 ? 0.51 : 0.34, 0.92);
  b.dome(velvet, 0, 0.99, 0, 0.28, 0.452, 0.19);
  for (const s of sides) {
    b.post(navy, s * 0.13, 0.31, 0, 0.096, 0.6);
    b.dome(velvet, s * 0.27, 1.146, 0, 0.159, 0.197, 0.167);
    b.at(s * 0.233, 0.98, 0.12, 0, s * 0.31, -0.43).post(
      velvet,
      0,
      0,
      0,
      0.093,
      0.356,
    );
    b.dome(skin, s * 0.117, 0.84, 0.205, 0.091);
  }
  b.post(brass, 0, 0.91, 0, 0.256, 0.069, 0.203);
  b.dome(pearl, 0, 1.317, 0, 0.324, 0.097, 0.282);
  b.dome(skin, 0, 1.606, 0, 0.294, 0.354, 0.27);
  b.dome(hair, 0, 1.78, -0.065, 0.331, 0.251, 0.324);
  if (i % 2) b.dome(hair, 0, 1.957, -0.22, 0.189);
  for (const s of sides) {
    b.dome(hair, s * 0.249, 1.676, -0.028, 0.084, 0.186, 0.194);
    b.dome(brass, s * 0.278, 1.511, 0.062, 0.04, 0.061, 0.04);
    b.dome(navy, s * 0.11, 1.615, 0.245, 0.023, 0.034, 0.014);
    b.dome(hair, s * 0.119, 1.687, 0.24, 0.066, 0.013, 0.015);
  }
  b.dome(skin, 0, 1.562, 0.269, 0.036, 0.045, 0.032);
  b.dome(wine, 0, 1.49, 0.257, 0.051, 0.012, 0.012);
  b.dome(brass, 0, 1.239, 0.213, 0.078);
  b.dome(velvet, 0, 1.24, 0.26, 0.043);
}
function chandelier(b: Bricks) {
  b.post(brass, 0, 1.85, 0, 0.049, 3.7);
  b.dome(brass, 0, 0, 0, 0.31, 0.48, 0.31);
  for (const r of [0.68, 1.14]) {
    const y = r * 1.16 - 1.31;
    b.at(0, y, 0, 0, 0, Math.PI / 2).hoop(brass, 0, 0, 0, r);
    for (let i = 0; i < 12; i++) {
      const arm = b.at(0, y, 0, (i * Math.PI) / 6);
      arm.box(brass, 0, 0, r / 2, 0.046, 0.053, r);
      arm.post(pearl, 0, 0.192, r, 0.054, 0.38);
      arm.part(lantern, 0xffcc69, 0, 0.44, r, 0.042, 0.132, 0.042);
      arm.dome(milk, 0, -0.178, r, 0.062, 0.169, 0.062);
    }
  }
}
export function banquet(scene: T.Scene) {
  const room = group(scene, 86, 31.12, -255),
    b = new Bricks();
  room.name = "star-banquet";
  const light = new T.HemisphereLight(0xffefd9, 0xc4927e, 1.09);
  room.add(light);
  for (let i = -9; i <= 9; i++)
    for (let j = -10; j < 10; j++)
      b.box(
        (i + j) % 2 ? 0x5b504e : 0xd5c5aa,
        i,
        -0.064,
        j + 0.5,
        1.005,
        0.119,
        0.996,
      );
  b.box(wine, -0.24, 0.011, 0, 19, 0.023, 3.6);
  b.box(navy, 0, 9.21, 0, 20, 0.35, 20);
  for (let j = -4; j <= 4; j++) {
    b.box(walnut, j * 2, 8.9, 0, 0.24, 0.44, 20);
    b.box(brass, 0, 8.91, j * 2, 20, 0.266, 0.141);
  }
  for (const s of sides) {
    b.box(brass, -0.24, 0.027, s * 1.68, 19, 0.014, 0.083);
    for (const wall of [
      b.at(0, 0, s * 9.92, s === 1 ? Math.PI : 0),
      b.at(s * 9.65, 0, 0, (-s * Math.PI) / 2),
    ]) {
      wall.box(0xcba67a, 0, 4.37, 0, 20, 9.36, 0.42);
      wall.box(walnut, 0, 0.94, 0.22, 20, 1.88, 0.14);
      for (const h of [0.25, 1.82, 6.69, 7.12, 8.58])
        wall.box(brass, 0, h, 0.28, 20, 0.115, 0.28);
      for (let i = -2; i <= 2; i++) {
        const bay = wall.at(i * 3.8, 0, 0.31);
        lancetWindow(bay.at(0, 2.1, 0).stretch(1.43, 1.09, 1));
        bay.hoop(brass, 0, 7.825, 0, 0.54);
        for (const side of sides) {
          bay.dome(wine, 1.31 * side, 4.07, 0.193, 0.336, 2.68, 0.214);
          bay.post(brass, side * 1.31, 3.19, 0.2, 0.309, 0.16);
        }
        const x = 1.89;
        bay.post(pearl, x, 4, 0, 0.248, 8);
        for (const h of [0.39, 1.18, 6.55, 7.07, 8.14])
          bay.post(brass, x, h, 0, 0.378, 0.235);
      }
    }
    const table = b.at(-1.6, 0, s * 4.2);
    table.box(walnut, 0, 1, 0, 7.45, 0.187, 1.54);
    table.box(pearl, 0, 1.105, 0, 7.52, 0.035, 1.57);
    table.box(wine, 0, 1.13, 0, 7.54, 0.02, 0.392);
    for (const side of sides) {
      for (let i = -2; i <= 2; i++) {
        const x = i * 1.44;
        if (i) {
          table.post(brass, x, 1.14, side * 0.51, 0.234, 0.018);
          table.post(milk, x, 1.16, side * 0.51, 0.21, 0.031);
          table.dome(0xd88831, x, 1.231, side * 0.51, 0.147, 0.079, 0.103);
          table.post(brass, x + 0.39, 1.234, side * 0.45, 0.023, 0.216);
          table.dome(brass, x + 0.39, 1.349, side * 0.45, 0.083, 0.105, 0.083);
        }
        table.box(wine, x, 0.625, side * 1.11, 0.72, 0.128, 0.66);
        for (const k of sides)
          table.post(walnut, x + k * 0.261, 0.294, side * 1.11, 0.064, 0.598);
        if (side === s) {
          table.box(walnut, x, 1, side * 1.413, 0.74, 1.01, 0.132);
          table.box(wine, x, 1.132, side * 1.35, 0.63, 0.72, 0.12);
        }
      }
      table.post(walnut, side * 3.39, 0.49, 0, 0.155, 1);
      for (let i = 0; i < 2; i++) {
        const x = side * (0.77 + i * 1.54);
        table.post(brass, x, 1.303, 0, 0.077, 0.368);
        table.post(milk, x, 1.663, 0, 0.049, 0.382);
        table.part(lantern, 0xffbd55, x, 1.923, 0, 0.033, 0.127, 0.033);
      }
    }
    for (let i = 0; i < 5; i++)
      for (const k of sides)
        courtier(
          b.at(
            -7 + i * 2.08,
            0,
            s * (7.77 + k * 0.562),
            k * s > 0 ? Math.PI : 0,
          ),
          i * 2 + (k + 1) / 2 + (s + 1) * 5,
        );
    chandelier(b.at(-1.6, 5.52, s * 3.3));
    const lamp = new T.PointLight(0xffc176, 29, 10);
    lamp.position.set(-1.6, 4.89, s * 3.3);
    room.add(lamp);
    b.box(walnut, 4, 3.67, s * 6, 0.28, 7.46, 8);
    b.box(wine, 4, 7.5, s * 5, 0.36, 3.1, 10);
    for (let i = 0; i < 6; i++) {
      const z = s * (2.2 + i * 1.47);
      b.post(pearl, 3.78, 3.5, z, 0.177, 7);
      for (const h of [0.27, 6.87]) b.post(brass, 3.78, h, z, 0.239, 0.24);
    }
    b.box(walnut, 7, 0.812, s * 3, 3.97, 1.6, 0.14);
    b.box(brass, 7, 1.641, s * 3, 4, 0.087, 0.16);
  }
  // Gold star set into the ballroom carpet.
  for (let i = 0; i < 12; i++)
    b.at(-1.6, 0.044, 0, (i * Math.PI) / 6).box(
      brass,
      0,
      0,
      0.82,
      0.062,
      0.016,
      1.29,
    );
  const door = b.at(-9.22, 0, 0, Math.PI / 2);
  door.box(walnut, 0, 2.28, 0, 3.55, 4.56, 0.29);
  for (const s of sides) {
    door.box(brass, s * 1.58, 2.25, 0.17, 0.102, 4.5, 0.09);
    door.dome(brass, s * 0.24, 1.57, 0.24, 0.116);
  }
  const covers = beds.map((site, i) => {
    const bed = b.at(7, 0, site.z + bedZ + 255);
    bed.box(walnut, 0, 0.32, 0, 2.18, 0.35, 3.22);
    bed.box(milk, 0, 0.59, 0, 2.1, 0.29, 3.12);
    bed.dome(milk, 0, 0.85, -1.13, 0.84, 0.19, 0.42);
    bed.box(wine, 0, 1, -1.61, 2.21, 1.93, 0.129);
    bed.box(wine, 0, 3.42, 0, 2.53, 0.19, 3.61);
    for (const s of sides)
      for (const k of sides) {
        bed.post(walnut, s * 1.12, 1.74, k * 1.67, 0.064, 3.5);
        bed.dome(brass, s * 1.12, 3.59, k * 1.67, 0.107);
      }
    const cover = quilt(bed, room, (["bear", "cat", "dog"] as const)[i]);
    cover.name = "guest-cover-" + i;
    return cover;
  });
  b.finish(room);
  return { room, covers };
}
