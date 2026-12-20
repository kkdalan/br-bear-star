import * as T from "three";
import { stone as iceFloe } from "../../journeys/studio";
import { Bricks, pi, sides } from "../../buildings/kit";
import {
  studio,
  marble,
  prism,
  gem,
  gold,
  lightTile,
  arch,
  star,
  lamp,
  glowAt,
  drift,
  lightGem,
} from "../../journeys/studio";
import { snowPines, iceEntry } from "./index";
import type { Region } from "../types";
const azure = 0x528fc0,
  frost = 0xb7e7f8,
  roof = 0x3879ae,
  snow = 0xfffcf7,
  ice = 0x82c7eb;

function turret(b: Bricks, r: number, h: number) {
  b.post(azure, 0, 0.48, 0, r * 1.17, 0.96);
  b.post(frost, 0, h * 0.5, 0, r, h);
  for (let i = 0; i < 8; i++) {
    const q = b.at(0, 0, 0, (i * pi) / 4);
    q.box(marble, 0, h * 0.5, r * 0.94, r * 0.15, h, r * 0.15);
    const panel = q.at(0, 0, 0, pi / 8);
    panel.box(azure, 0, h * 0.67, r * 0.93, r * 0.5, h * 0.45, 0.16);
    panel.glass(0x85dfff, 0, h * 0.68, r * 0.93 + 0.099, r * 0.32, h * 0.38);
    panel.box(gold, 0, h * 0.68, r * 0.93 + 0.13, 0.046, h * 0.38, 0.07);
    panel.box(marble, 0, h * 0.61, r * 0.93 + 0.14, r * 0.42, 0.084, 0.1);
    q.part(prism, 0xd3f8ff, 0, h + 0.67, r, 0.22, 1.53, 0.22);
    q.at(0, h - 0.57, r, 0, pi).part(
      prism,
      0xb6eaff,
      0,
      0,
      0,
      0.123,
      0.74,
      0.123,
    );
  }
  for (const y of [1.09, h * 0.45, h - 0.33, h - 0.05])
    b.post(snow, 0, y, 0, r * 1.13, 0.24);
  b.post(azure, 0, h + 0.23, 0, r * 1.05, 0.36);
  b.post(gold, 0, h + 0.44, 0, r * 1.09, 0.095);
  const rise = r * 3.27;
  b.spire(roof, 0, h + 0.51 + rise * 0.5, 0, r * 1.14, rise);
  for (let band = 0; band < 5; band++) {
    const frac = band * 0.173;
    const c = band === 0 ? 0xb7edff : band % 2 ? 0x6aadd3 : 0x83caff;
    b.post(
      c,
      0,
      h + 0.51 + rise * frac,
      0,
      r * (1.18 - frac * 0.96),
      r * 0.044,
    );
  }
  for (let i = 0; i < 8; i++) {
    const q = b.at(0, h + 0.49, 0, (i * pi) / 4);
    q.at(0, rise * 0.5, r * 0.67, 0, 0, -0.297).box(
      ice,
      0,
      0,
      0,
      r * 0.076,
      rise * 1.045,
      0.14,
    );
    q.spire(snow, 0, 0.37, 0.94 * r, 0.25, 1.02);
  }
  b.spire(0xd7f6ff, 0, h + 0.55 + rise * 0.84, 0, r * 0.45, rise * 0.4);
  b.part(lightGem, 0xfff2a4, 0, h + rise + 1, 0, 0.19, 0.6, 0.19);
  b.post(gold, 0, h + rise + 0.62, 0, 0.075, 0.8);
}
import { growTree } from "../../botany/canopy";
export function iceCourt(scene: T.Scene, r: Region) {
  const {
    root,
    parts: b,
    rand,
    height,
    landmark,
    ticks,
    finish,
  } = studio(scene, r, 803);
  landmark("aurora-hall", 0, iceEntry.z - 4.38, 7.6, 34, (hall) => {
    turret(hall.at(0, 0, -2.32), 5.15, 14.6);
    const k = hall.stretch(iceEntry.width / 2.88, 1.55, 1);
    for (const s of sides) {
      turret(hall.at(s * 6.6, 0, 1.65), 1.6, 11.4);
      for (let j = 0; j < 13; j++) {
        k.box(
          j % 2 ? 0xc1e8f9 : 0xa5d5eb,
          s * 2.48,
          0.27 + j * 0.5,
          3.45,
          1.65,
          0.472,
          1.7,
        );
        k.stud(snow, s * 2.48, 6.59, 3.95, 0.25, 0.24);
      }
      k.at(s * 1.7, 7.53, 4, 0, -s * 0.65).box(snow, 0, 0, 0, 4.67, 0.36, 0.82);
      k.at(s * 1.67, 7.27, 4, 0, -s * 0.65).box(
        azure,
        0,
        0,
        0,
        4.43,
        0.22,
        0.66,
      );
      k.post(marble, s * 1.91, 2.25, 4.25, 0.29, 4.82);
      for (let i = 0; i < 4; i++) k.stud(gold, s * 1.88, 0.63 + i, 4.55, 0.11);
    }
    k.box(ice, 0, 3.2, 3.66, 3.89, 6.4, 0.97);
    k.box(roof, 0, 1.94, 4.26, 3.36, 4.29, 0.18);
    k.fan(roof, 0, 4, 4.26, 1.7, 0.18);
    k.part(lightTile, 0xffc669, 0, 1.93, 4.38, 2.88, 3.86, 0.1);
    k.fan(0xffcf6b, 0, 3.85, 4.38, 1.44, 0.1);
    arch(k, 0, 3.85, 4.5, 1.51, gold);
    for (let j = -2; j <= 2; j++)
      k.box(gold, j * 0.55, 1.9, 4.49, 0.08, 3.85, 0.17);
    star(k, 0, 6.83, 4.46, 0.78);
  });
  for (const s of sides) {
    landmark("frost-spire", s * 5.6, -6, 2.36, 18, (k) =>
      turret(k, 2.04, 6.53),
    );
    landmark("frost-watch", s * 9, -8.9, 2.46, 20, (k) => turret(k, 1.94, 8.6));
    landmark("ice-gate", s * iceEntry.towerX, -2.7, 1.68, 15, (k) =>
      turret(k, 1.45, 7.85),
    );
    for (let j = 0; j < 7; j++) {
      const x = s * (6.4 + 0.7 * j),
        z = -6.9;
      b.box(
        j % 2 ? 0x79b6d6 : 0x95cce9,
        x,
        height(x, z) + 1.7,
        z,
        0.711,
        4,
        1.28,
      );
      b.box(snow, x, height(x, z) + 3.85, z, 0.74, 0.36, 1.5);
    }
    lamp(b.at(s * 5.3, height(s * 5.3, 6), 6), 2.48, azure);
    for (let i = 0; i < 19; i++) {
      const x = s * (4 + rand() * 20),
        z = -20 - rand() * 7;
      if (Math.hypot(x, z) > 32) continue;
      const h = 3 + rand() * 8;
      b.at(x, height(x, z) - 0.47, z, 0, s * rand() * 0.26).part(
        prism,
        i % 2 ? ice : frost,
        0,
        h * 0.5,
        0,
        1.46,
        h,
        1.86,
      );
    }
    for (let j = 0; j < 17; j++) {
      const x = s * (4.5 + rand() * 4),
        z = rand() * 12 + 1;
      b.part(
        gem,
        j % 2 ? ice : 0xd4f5ff,
        x,
        height(x, z) + 0.09,
        z,
        0.23,
        0.45 * rand() + 0.14,
        0.26,
      );
      b.dome(snow, x + 0.25, height(x, z), z, 0.38, 0.22, 0.4);
    }
  }
  glowAt(root, 0, height(0, -5) + 3.1, -4.9, 0xffba52, 8, 0.48);
  for (const [x, z] of snowPines)
    landmark(
      "snow-fir",
      x,
      z,
      1.4,
      9,
      (_, g) => growTree(g, "snow", 0.67 + rand() * 0.54, rand),
      1.14,
    );
  for (let j = 0; j < 166; j++) {
    const a = rand() * pi * 2,
      d = 33.8 + rand() * 0.8,
      x = d * Math.sin(a),
      z = d * Math.cos(a);
    if (Math.abs(x + 0.182 * z) < 4.25 || Math.abs(z + 0.18 * x) < 4.22)
      continue;
    const k = b.at(x, -0.63, z, a);
    k.part(iceFloe, azure, 0, 0.09, 0, 1.17, 0.84, 1.04);
    k.part(iceFloe, 0xf2faff, 0, 0.43, 0, 1.16, 0.53, 0.99);
  }
  const snowCloud = new T.Group();
  snowCloud.position.y = height(0, 12);
  root.add(snowCloud);
  ticks.push(drift(snowCloud, rand, 1900, 30, 24, 1.28, 0xffffff, 0.41));
  return finish();
}
