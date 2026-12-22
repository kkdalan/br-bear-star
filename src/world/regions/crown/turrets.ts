import * as T from "three";
import { Bricks, brass, walnut, finishMould } from "../../buildings/kit";
import { upperY } from "./upperFloor";
import { group } from "../../../core/shapes";
import type { Region } from "../types";

// Offsets from the palace courtyard. Leave the three stone approaches,
// the trial grounds and the guest wing clear of the tower foundations.
export const towers = [
  [11, -18],
  [7, -14],
  [26, -30],
  [10, -29],
  [21, -34],
  [31, -42],
  [43, -33],
  [50, -37],
  [59, -29],
  [68, -24],
  [74, -18],
  [70, -9],
  [82, 1],
  [72, 7],
  [73, 13],
  [68, 24],
  [61, 36],
  [55, 39],
  [46, 32],
  [42, 39],
  [36, 33],
  [28, 42],
  [20, 28],
  [10, 21],
  [13, 18],
  [8, 15],
].map(([x, z], i) => ({ x, z, r: (i % 4 === 0 ? 2.07 : 1.34) * 1.11 }));
const midnight = 0x1d253e;
export function skyline(
  scene: T.Scene,
  crown: Region,
  ground: (x: number, z: number) => number,
) {
  const parent = group(scene, crown.x, 0, crown.z);
  parent.name = "crown-turrets";
  const b = new Bricks();
  const cone = finishMould(
    new T.ConeGeometry(1, 1, 12),
    new T.MeshStandardMaterial({ roughness: 0.6 }),
  );
  const trim = new T.BoxGeometry();
  const windowPane = finishMould(
    new T.BoxGeometry(),
    new T.MeshStandardMaterial({
      color: 0xffbe67,
      emissive: 0xffa843,
      emissiveIntensity: 1.8,
    }),
  );
  towers.forEach(({ x, z, r }, i) => {
    const foot = ground(crown.x + x, crown.z + z);
    const y = Math.max(
      foot + 7,
      upperY + 1.1 + Math.cos(i * 3.71) * 2.1 + (i % 4 === 0 ? 2 : 0),
    );
    const tower = b.at(x, y, z, Math.atan2(38 - x, -z));
    const width = r / 1.11;
    const h = y - foot + 5;
    tower.post(0x887565, 0, -h / 2, 0, width, h);
    tower.post(0x544b4a, 0, foot - y - 0.71, 0, r, 2.44);
    for (let j = 1; j * 2.84 < y - foot - 2; j++)
      tower.post(0x5b504a, 0, -j * 2.84 - 0.34, 0, width * 1.055, 0.165);
    tower.post(0x5b504a, 0, -0.34, 0, r, 0.23);
    for (let j = 0; j < 10; j++) {
      const wall = tower.at(0, 0, 0, (j * Math.PI) / 5);
      for (let k = 0; k * 2.84 < y - foot - 2.38; k++) {
        const wy = -1.65 - 2.84 * k;
        wall.part(trim, midnight, 0, wy, width, 0.59, 1.52, 0.15);
        if ((j + k + i) % 4)
          wall.part(
            windowPane,
            0xffd374,
            0,
            wy,
            width + 0.09,
            0.31,
            1.18,
            0.042,
          );
        wall.part(trim, walnut, 0, wy - 0.08, width + 0.134, 0.36, 0.064, 0.04);
      }
    }
    tower.part(
      cone,
      0x213052,
      0,
      1.51 * width,
      0,
      width * 1.26,
      width * 3.16,
      width * 1.26,
    );
    tower.post(brass, 0, 3.14 * width, 0, 0.051, 0.97);
    tower.dome(brass, 0, 3.14 * width + 0.47, 0, 0.147);
  });
  b.finish(parent);
}
