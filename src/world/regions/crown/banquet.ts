import {
  floorY,
  rise,
  landing,
  firstStep,
  hallWall,
  tableX,
  tableWidth,
  upperHeight,
} from "./upperFloor";
import { galleries } from "./gallery";
import { serving, stations } from "../../../food/feast";
import { atmosphere } from "../../../food/finish";
import * as T from "three";
import {
  Bricks,
  brass,
  milk,
  walnut,
  sides,
  lantern,
} from "../../buildings/kit";
import { group } from "../../../core/shapes";
import { lancetWindow } from "./palace";

const wine = 0x8c1835,
  navy = 0x20223d,
  pearl = 0xfce5c1;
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
  const room = group(scene, 86, floorY, -255),
    b = new Bricks();
  room.name = "star-banquet";
  const steam: ReturnType<typeof atmosphere>[] = [];
  const guests: Array<(time: number, hero: T.Vector3, dt: number) => void> = [];
  let elapsed = 0;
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
  // Stop the lower roof at the landing and close the step up to the gallery.
  const roofLength = landing - 76;
  b.box(navy, roofLength / 2 - 10, 9.21, 0, roofLength, 0.35, 20);
  const lintelTop = rise + upperHeight + 0.08;
  b.box(
    walnut,
    landing - 86,
    (lintelTop + 8.9) / 2,
    0,
    0.24,
    lintelTop - 8.9,
    4.35,
  );
  b.box(brass, landing - 86, 8.98, 0, 0.26, 0.055, 4.28);
  for (let j = -4; j <= 4; j++) {
    b.box(walnut, j * 2, 8.9, 0, 0.24, 0.44, 20);
    b.box(brass, roofLength / 2 - 10, 8.91, j * 2, roofLength, 0.266, 0.141);
  }
  for (const s of sides) {
    b.box(brass, -0.24, 0.027, s * 1.68, 19, 0.014, 0.083);
    for (const [wi, wall] of [
      b.at(0, 0, s * 9.92, s === 1 ? Math.PI : 0),
      b.at(s * 9.65, 0, 0, (-s * Math.PI) / 2),
    ].entries()) {
      if (wi === 1 && s === 1) continue;
      wall.box(0xcba67a, 0, 4.37, 0, 20, 9.36, 0.42);
      wall.box(walnut, 0, 0.94, 0.22, 20, 1.88, 0.14);
      for (const h of [0.25, 1.82, 6.69, 7.12, 8.58])
        wall.box(brass, 0, h, 0.28, 20, 0.115, 0.28);
      for (let i = -2; i <= 2; i++) {
        if (wi === 0 && i === -s * 2) continue;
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
    const table = b.at(tableX - 86, 0, s * 4.2);
    table.box(walnut, 0, 1, 0, tableWidth - 0.06, 0.19, 1.91);
    table.box(pearl, 0, 1.106, 0, tableWidth - 0.02, 0.044, 1.94);
    table.box(wine, 0, 1.132, 0, tableWidth, 0.018, 1.51);
    table.box(wine, 0, 0.625, -s * 1.11, 0.82, 0.128, 0.62);
    for (const k of sides) {
      table.box(brass, 0, 1.144, k * 0.712, tableWidth, 0.006, 0.024);
      for (const j of sides)
        table.post(walnut, k * 0.28, 0.3, -s * 1.11 + j * 0.22, 0.064, 0.598);
      table.post(walnut, k * 4.21, 0.49, 0, 0.155, 1);
      for (const x of [1.62, 2.53, 3.56, 4.51]) {
        table.post(brass, x * k, 1.29, s * 0.59, 0.053, 0.29);
        table.post(milk, x * k, 1.536, s * 0.59, 0.041, 0.25);
        table.part(
          lantern,
          0xffb333,
          x * k,
          1.718,
          s * 0.59,
          0.031,
          0.069,
          0.031,
        );
      }
      // Gold edged chargers and folded linen at the place of honour.
      table.box(milk, k * 1.29, 1.15, -s * 0.14, 0.29, 0.037, 0.56);
      table.box(brass, k * 1.29, 1.18, -s * 0.14, 0.31, 0.016, 0.082);
    }
    for (const { kind, side, dx } of stations) {
      if (side !== s) continue;
      const plate = serving(kind);
      plate.scale.setScalar(1.3);
      plate.rotation.y = s > 0 ? Math.PI : 0;
      plate.position.set(tableX - 86 + dx, 1.144, s * 3.93);
      room.add(plate);
      if (kind === "pot") steam.push(atmosphere(plate, "hot", 0.43));
      // Matching small portions behind the main platter.
      const second = serving(kind);
      second.position.set(tableX - 86 + dx, 1.144, s * 4.75);
      second.scale.setScalar(0.94);
      room.add(second);
    }
    for (let i = 0; i < 10; i++) {
      const g = group(room),
        clothes = new Bricks();
      courtier(clothes, i + (s + 1) * 5);
      clothes.finish(g);
      const feet = sides.map((k) => {
        const foot = group(g, k * 0.13, 0.33, 0),
          shoe = new Bricks();
        shoe.dome(0x301f21, 0, -0.262, 0.066, 0.102, 0.08, 0.171);
        shoe.finish(foot);
        return foot;
      });
      // Staggered oval promenades beyond the buffet leave the main aisle clear.
      let angle = (i * Math.PI) / 5;
      guests.push((t, hero, dt) => {
        const stride = 0.72 + 0.28 * Math.sin(t * 0.72 + s);
        angle += stride * 0.29 * dt;
        const x = -1.85 + 5.22 * Math.cos(angle),
          z = s * (7.64 + 0.97 * Math.sin(angle));
        const step = Math.sin(t * 5.6 + i) * stride;
        g.position.set(x, 0.034 * Math.abs(step), z);
        g.rotation.y = Math.atan2(
          -5.22 * Math.sin(angle),
          s * 1.05 * Math.cos(angle),
        );
        feet[0].rotation.x = step * 0.55;
        feet[1].rotation.x = -step * 0.55;
        g.visible = Math.hypot(x + 86 - hero.x, z - 255 - hero.z) > 1.14;
      });
    }
    chandelier(b.at(tableX - 86, 5.52, s * 3.3));
    const lamp = new T.PointLight(0xffc176, 29, 10);
    lamp.position.set(tableX - 86, 4.89, s * 3.3);
    room.add(lamp);
    // The guest wing replaces the back wall above the stairs.
    const back = b.at(hallWall - 90, 0, 0);
    back.box(walnut, 4, 4.52, s * 5.93, 0.23, 9.1, 7.75);
    const span = landing - hallWall;
    back.box(walnut, 4 + span / 2, 4.52, s * 2.08, span + 0.2, 9.1, 0.21);
    // Close the underside of the landing and the void behind each side wall.
    b.box(
      walnut,
      (hallWall + 97) / 2 - 86,
      rise / 2 - 0.04,
      s * 5.91,
      97 - hallWall,
      rise,
      7.76,
    );
    b.box(
      walnut,
      landing - 86 + 0.77,
      (rise - 0.2) / 2,
      1.05 * s,
      1.6,
      rise - 0.2,
      2.12,
    );
    for (const z of [2.22, 4.04, 5.86, 7.68, 9.5]) {
      back.post(pearl, 3.78, 4, z * s, 0.179, 8);
      for (const h of [0.38, 1.25, 6.31, 7.52])
        back.post(brass, 3.78, h, z * s, 0.25, 0.171);
      if (z < 9.1) {
        back.box(wine, 3.81, 4.87, (z + 0.91) * s, 0.155, 4.08, 1.13);
        back
          .at(3.71, 4.91, (z + 0.91) * s, 0, 0, 0.785)
          .box(brass, 0, 0, 0, 0.1, 0.58, 0.58);
        back.box(brass, 3.73, 3, (z + 0.91) * s, 0.117, 0.08, 1.14);
      }
    }
    // Brass banister follows the stair pitch without a lip at the top.
    const run = landing - firstStep;
    for (let j = 0; j <= 10; j++) {
      const h = (rise * j) / 10;
      b.post(
        brass,
        firstStep - 86 + (run * j) / 10,
        h + 0.44,
        1.65 * s,
        0.051,
        1.1,
      );
    }
    b.at(
      firstStep - 86 + run / 2,
      rise / 2 + 0.99,
      s * 1.65,
      0,
      Math.atan2(rise, run),
    ).box(walnut, 0, 0, 0, Math.hypot(rise, run) + 0.22, 0.129, 0.145);
  }
  const depth = (landing - firstStep) / 24;
  for (let j = 0; j < 24; j++) {
    const h = (rise * (j + 1)) / 24;
    const stair = b.at(firstStep - 86 + depth * (j + 0.5), 0, 0);
    stair.box(pearl, 0, h / 2, 0, depth + 0.008, h, 4.17);
    stair.box(wine, 0, h - 0.066, 0, depth + 0.024, 0.164, 2.41);
    for (const s of sides)
      stair.box(brass, 0, h + 0.019, s * 1.14, depth + 0.025, 0.012, 0.052);
  }
  const door = b.at(-9.22, 0, 0, Math.PI / 2);
  door.box(walnut, 0, 2.28, 0, 3.55, 4.56, 0.29);
  for (const s of sides) {
    door.box(brass, s * 1.58, 2.25, 0.17, 0.102, 4.5, 0.09);
    door.dome(brass, s * 0.24, 1.57, 0.24, 0.116);
  }
  const covers = galleries(room);
  b.finish(room);
  return {
    room,
    covers,
    tick(dt: number, hero: T.Vector3) {
      elapsed += dt;
      for (const walk of guests) walk(elapsed, hero, dt);
      for (const fx of steam) fx.tick(elapsed);
    },
  };
}
