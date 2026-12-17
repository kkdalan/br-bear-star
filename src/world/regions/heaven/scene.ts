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
import { climb, foot, trail } from "./route";

import { mist } from "../../../render/vapour";
import { cloudWalk } from "./path";

export function clouds(b: Bricks, rand: () => number, w: number) {
  for (let j = 0; j < 5; j++) {
    const a = rand() * pi * 2,
      d = rand() * w * 0.67,
      r = w * (0.38 + rand() * 0.47);
    b.part(
      mist,
      0xffffff,
      Math.cos(a) * d,
      rand() * w * 0.165,
      Math.sin(a) * d,
      r * 3.88,
      r * 2.22,
      r * 2,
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
    if (h > 0) dais(b.at(x, h, z), radius, marble);
    else
      for (let i = 0; i < 20; i++)
        clouds(
          b.at(
            x + Math.sin(i) * rand() * 3,
            h - 1.66,
            z + Math.cos(i) * rand() * 3,
          ),
          rand,
          2.84,
        );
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
  strip(scene, targets, 0, 0, foot + 0.54, 1.12, 5.15, 0);
  strip(scene, targets, 0, trail.rise, 0.46, 1.12, 5.15, 0);
  strip(
    scene,
    targets,
    0,
    trail.rise / 2,
    foot - trail.run / 2,
    trail.run,
    5.15,
    0,
    trail.rise,
  );
  ticks.push(cloudWalk(root));
  for (let i = 0; i < Math.ceil(trail.run / 0.87) + 2; i++) {
    const z = foot + 0.82 - 0.87 * i,
      y = climb(z);
    for (const s of sides)
      clouds(
        b.at(
          s * (2.18 + rand() * 0.99 + 0.5 * Math.sin(z * 0.24 + s)),
          y - 1.24,
          z,
        ),
        rand,
        1.29 + rand() * 0.68,
      );
    clouds(b.at(0, y - 1.58, z), rand, 1.68);
    if (i % 8 === 2) {
      const side = i % 16 === 2 ? 1 : -1;
      clouds(
        b.at(side * (9 + rand() * 8), y - 3 - rand() * 3, z + 2),
        rand,
        5 + rand() * 4,
      );
    }
  }
  const temple = b.at(0, trail.rise, -11);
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
    orb.position.set(0, trail.rise + 2.24 + 0.24 * Math.sin(t), -11);
    orb.rotation.y = t * 0.42;
  });
  for (let j = 0; j < 42; j++) {
    const a = (pi * 2 * j) / 42;
    if (Math.cos(a) > 0.95) continue;
    const q = b.at(0, trail.rise, -13.5, a).at(0, 0, 13.52);
    q.post(marble, 0, 0.49, 0, 0.29, 0.98);
    q.dome(gold, 0, 1.03, 0, 0.25);
    if (j % 3 === 0) lamp(q, 1.88, gold);
    garland(q.at(0, 0.91, 0), rand, 25);
  }
  for (let j = 0; j < 71; j++) {
    const a = rand() * pi * 2,
      d = 35 + rand() * 88;
    clouds(
      b.at(
        d * Math.cos(a),
        Math.min(climb(d * Math.sin(a)) - 9, trail.rise * rand()) - rand() * 20,
        d * Math.sin(a),
      ),
      rand,
      4 + rand() * 9,
    );
  }
  ticks.push(drift(root, rand, 740, 50, 80, 0.46, 0xffdd7a, 0.31, true));
  return finish();
}
