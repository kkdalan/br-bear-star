import * as T from "three";
import { Bricks, pi, sides } from "../../buildings/kit";
import {
  studio,
  blade,
  marble,
  gold,
  crownDome,
  column,
  pearl,
  lamp,
  ribbon,
  glowAt,
  drift,
  blossom,
  star,
} from "../../journeys/studio";
import { deck, strip, dais } from "../../journeys/decks";
import type { Region } from "../types";
import { climb } from "./index";

export function clouds(b: Bricks, rand: () => number, w: number) {
  for (let j = 0; j < 9; j++) {
    const a = rand() * pi * 2,
      d = rand() * w * 0.69,
      r = w * (0.24 + rand() * 0.37);
    b.dome(
      j % 3 ? 0xfff7f2 : 0xdce7fc,
      d * Math.cos(a),
      rand() * 0.27 * w,
      d * Math.sin(a),
      r * 1.48,
      r * 0.88,
      r,
    );
  }
}
export function garland(b: Bricks, rand: () => number, n: number) {
  for (let j = 0; j < n; j++) {
    const x = (rand() - 0.5) * 1.8,
      y = -rand() * 1.5,
      z = (rand() - 0.5) * 0.65;
    blade(
      b,
      x,
      y,
      z,
      j * 2.4,
      0.33 + rand() * 0.41,
      0.17,
      j % 3 ? 0x508553 : 0xa3b950,
      rand() * 2.4,
    );
    if (j % 2 === 0)
      blossom(
        b,
        x,
        y,
        z + 0.16,
        0.14 + rand() * 0.18,
        [0xf69ab0, 0xfff4d9, 0xffd16f][j % 3],
      );
  }
}
export function sanctuary(scene: T.Scene, r: Region, targets: T.Mesh[]) {
  const {
    root,
    parts: b,
    rand,
    landmark,
    ticks,
    finish,
  } = studio(scene, r, 18572);
  for (const { x, z, r: radius } of r.platforms!.islands) {
    const h = climb(z);
    deck(scene, targets, x, h, z, radius);
    dais(b.at(x, h, z), radius, marble);
    for (let i = 0; i < 42; i++) {
      const a = (pi * 2 * i) / 42;
      clouds(
        b.at(
          x + (radius + 0.62) * Math.sin(a),
          h - 1.69,
          z + (radius + 0.62) * Math.cos(a),
        ),
        rand,
        1.93,
      );
    }
  }
  // Extend the first and last treads into the round platforms at each edge.
  for (const [y, z] of [
    [0, 17.54],
    [8, 0.46],
  ]) {
    b.box(marble, 0, y - 0.19, z, 5.28, 0.38, 1.12);
    strip(scene, targets, 0, y, z, 1.12, 5.15, 0);
  }
  strip(scene, targets, 0, 4, 9, 16, 5.15, 0, 8);
  for (let j = 0; j < 32; j++) {
    const z = 16.75 - j * 0.5,
      y = climb(z);
    b.box(j % 2 ? 0xffefd3 : marble, 0, y - 0.195, z, 5.28, 0.4, 0.509);
    b.box(0xe3ae58, 0, y - 0.046, z + 0.246, 5.26, 0.069, 0.049);
    b.box(0xe9b276, 0, y + 0.01, z, 0.107, 0.027, 0.46);
    for (const s of sides) {
      b.stud(gold, 2.08 * s, y + 0.005, z, 0.089, 0.046);
      if (j % 5 === 1) lamp(b.at(2.44 * s, y, z), 1.52, gold);
      if (j % 3 === 0) clouds(b.at(2.92 * s, y - 1.13, z), rand, 1.5);
      if (j % 4 === 1) garland(b.at(2.97 * s, y + 0.14, z), rand, 8);
    }
  }
  const temple = b.at(0, 8, -11);
  for (const radius of [2.25, 2.4, 5.95, 6.2, 7.7, 7.9])
    ribbon(temple, gold, radius, 0.007, 0.058, 64);
  for (let i = 0; i < 12; i++) {
    const a = ((i + 0.5) * pi) / 6;
    const x = Math.sin(a) * 6.6,
      z = -11 + Math.cos(a) * 6.6;
    landmark("heaven-column", x, z, 0.65, 7.65, (k) => {
      column(k, 7.65, 0.41);
      for (const s of sides) k.disc(gold, 0.39 * s, 7.4, 0, 0.24, 0.62);
      for (const s of sides) k.stud(gold, s * 0.46, 0.8, 0, 0.098, 0.25);
      garland(k.at(0, 7.54, 0, a), rand, 15);
    });
    const q = temple.at(0, 0, 0, a + pi / 12);
    q.box(marble, 0, 7.63, 6.46, 3.6, 0.58, 0.89);
    q.box(gold, 0, 7.51, 6.89, 3.57, 0.093, 0.16);
    q.dome(gold, 0, 7.74, 6.95, 0.161);
    q.at(0, 8.03, 6.45).post(marble, 0, 0, 0, 0.14, 0.75);
  }
  crownDome(temple.at(0, 8.27, 0), 7.02, 0xffdecb);
  temple.post(gold, 0, 0.146, 0, 1.45, 0.3);
  temple.post(marble, 0, 0.36, 0, 1.28, 0.15);
  temple.post(0x73ced2, 0, 0.46, 0, 1.21, 0.066);
  const orb = new T.Group();
  root.add(orb);
  const k = new Bricks();
  k.part(pearl, 0xffddda, 0, 0, 0, 0.7, 0.7, 0.7);
  star(k, 0, 0, 0.72, 0.39);
  k.finish(orb);
  glowAt(orb, 0, 0, 0.6, 0xffe987, 4);
  ticks.push((t) => {
    orb.position.set(0, 10.24 + 0.24 * Math.sin(t), -11);
    orb.rotation.y = t * 0.42;
  });
  for (let j = 0; j < 42; j++) {
    const a = (pi * 2 * j) / 42;
    if (Math.cos(a) > 0.95) continue;
    const q = b.at(0, 8, -13.5, a).at(0, 0, 13.52);
    q.post(marble, 0, 0.49, 0, 0.29, 0.98);
    q.dome(gold, 0, 1.03, 0, 0.25);
    if (j % 3 === 0) lamp(q, 1.88, gold);
    garland(q.at(0, 0.91, 0), rand, 25);
  }
  for (let j = 0; j < 71; j++) {
    const a = rand() * pi * 2,
      d = 35 + rand() * 88;
    clouds(
      b.at(d * Math.cos(a), -9 + rand() * 13, d * Math.sin(a)),
      rand,
      4 + rand() * 9,
    );
  }
  ticks.push(drift(root, rand, 540, 26, 26, 0.46, 0xffdd7a, 0.31, true));
  return finish();
}
