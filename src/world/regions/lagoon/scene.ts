import * as T from "three";
import { pi, sides } from "../../buildings/kit";
import {
  studio,
  blade,
  marble,
  teal,
  lamp,
  blossom,
} from "../../journeys/studio";
import { shell } from "../../journeys/shells";
import { palms } from "./index";
import type { Region } from "../types";

import { growTree } from "../../botany/canopy";
import { sailboat } from "../../../vehicles/sailboat/hull";
import { stone } from "../../journeys/studio";
export function tideGarden(scene: T.Scene, r: Region) {
  const {
    root,
    parts: b,
    rand,
    height,
    landmark,
    ticks,
    finish,
  } = studio(scene, r, 351);
  for (const [x, z] of palms)
    landmark(
      "coconut",
      x,
      z,
      2.3,
      7.6,
      (_, g) => growTree(g, "palm", 0.84 + rand() * 0.38, rand),
      3.7,
    );
  for (const s of sides) {
    for (let i = 0; i < 4; i++)
      lamp(b.at(s * 2.7, 0, 2.3 + i * 3.8), 1.54, teal);
    for (let i = 0; i < 2; i++) {
      if (s === 1 && i === 1) continue;
      const boat = sailboat(i % 2 ? 0xab4129 : 0x285971);
      boat.scale.setScalar(0.79);
      root.add(boat);
      const a = s * (i ? 1.69 : 0.76);
      boat.position.set(34 * Math.sin(a), -0.65, 34 * Math.cos(a));
      boat.rotation.y = a + 0.27;
      ticks.push((t) => {
        boat.position.y = -0.88 + 0.09 * Math.cos(t * 1.48 + a);
        boat.rotation.z = Math.sin(t + a) * 0.065;
        boat.rotation.x = 0.043 * Math.cos(t * 1.37 - a);
        boat.rotation.y = a + 0.27 + 0.091 * Math.sin(0.43 * t + a);
      });
    }
  }
  for (let j = 0; j < 16; j++) {
    const z = 9.67 - j * 0.51;
    b.box(j % 2 ? 0xd2a671 : 0xe9be83, 0, 0.008, z, 4.44, 0.018, 0.482);
    for (const s of sides) b.stud(0x825537, s * 2, 0.017, z, 0.055, 0.017);
  }
  for (let i = 0; i < 58; i++) {
    const a = rand() * pi * 2,
      d = 9 + rand() * 11;
    const x = Math.sin(a) * d,
      z = Math.cos(a) * d;
    if (Math.abs(x) < 4 || height(x, z) < -0.1) continue;
    const patch = b.at(x, height(x, z), z, a);
    if (i % 4 === 0) {
      shell(patch.at(0, 0, 0, 0, 0, -0.8), 0.27);
      continue;
    }
    for (let j = 0; j < 7; j++)
      blade(
        patch,
        0,
        0,
        0,
        j * 1.13,
        0.42 + rand() * 0.45,
        0.13,
        0x62a36e,
        0.64 + rand() * 0.65,
      );
    for (const s of sides)
      blossom(patch, s * 0.24, 0.38, 0.09, 0.2, i % 2 ? 0xfc886d : marble);
  }
  // Low clusters over the water leave all the bridge landings open.
  for (let j = 0; j < 112; j++) {
    const a = rand() * 2 * pi,
      d = 23 + rand() * 3,
      x = Math.sin(a) * d,
      z = Math.cos(a) * d;
    if (
      (x > 0 && Math.abs(z) < 6) ||
      (x < 0 && Math.abs(z - 0.373 * x) < 5) ||
      (z < 0 && Math.abs(x - 0.257 * z) < 5)
    )
      continue;
    b.at(x, -0.75, z, a).part(
      stone,
      j % 2 ? 0x98aaa7 : 0xc1b199,
      0,
      0,
      0,
      0.35 + rand(),
      rand() * 0.76,
      0.77,
    );
  }
  return finish();
}
