import * as T from "three";
import { growTree } from "../../botany/canopy";
import { blade, stone, studio } from "../../journeys/studio";
import { shell } from "../../journeys/shells";
import { tideway, channelDistance } from "./channels";
import { reefRocks } from "./ledges";
import { beachPalms, heads, shoals } from "./shoals";

export function crescent(scene: T.Scene) {
  const {
    parts: b,
    root,
    rand,
    height,
    landmark,
    ticks,
    finish,
  } = studio(scene, shoals, 7361);
  ticks.push(reefRocks(root, shoals, heads, height));
  for (const [x, z] of beachPalms)
    landmark(
      "fan-palm",
      x,
      z,
      2.5,
      8,
      (_, g) => growTree(g, "palm", 0.87 + rand() * 0.33, rand),
      3.6,
    );
  for (let i = 0; i < 460; i++) {
    const x = rand() * 73 - 37,
      z = rand() * 68 - 34,
      h = height(x, z);
    const d = channelDistance(x, z, tideway);
    if (
      h < -0.61 ||
      (Math.abs(z - 27) < 4 && x < -25) ||
      (d > 10 && rand() > 0.35)
    )
      continue;
    const bed = b.at(x, h - 0.08, z, rand() * 6.28);
    const r = 0.16 + 0.42 * rand();
    bed.part(
      stone,
      i % 3 ? 0xbeb197 : 0x70665b,
      0,
      0,
      0,
      r,
      r * 0.72,
      r * 0.94,
    );
    if (i % 6 === 1) shell(bed.at(0, r * 0.37, 0, 1.2, -0.8), 0.17);
    else if (i % 4)
      for (let k = 0; k < 7; k++)
        blade(
          bed,
          0,
          0.12,
          0,
          k * 2.4,
          0.31 + rand() * 0.73,
          0.1,
          k % 2 ? 0x6e913c : 0x8da24a,
          0.62,
        );
  }
  // Small patches of pink fan coral appear at the waterline around each bend.
  for (let i = 2; i < tideway.length; i++) {
    const [x, z] = tideway[i],
      [a, d] = tideway[i - 1],
      l = Math.hypot(a - x, d - z);
    for (const side of [-1, 1]) {
      const u = x + (side * (z - d) * 4.5) / l,
        v = z - (side * (x - a) * 4.5) / l;
      const k = b.at(u, Math.max(-1.45, height(u, v) - 0.3), v, rand() * 1.5);
      for (let j = -3; j <= 3; j++) {
        const limb = k.at(0, 0, 0, j * 0.6, j * 0.33);
        const h = 0.94 + rand() * 0.96;
        limb.post(0xe28a7c, 0, h / 2, 0, 0.071, h);
        for (const s of [-1, 1]) {
          const branch = limb.at(0, h * 0.78, 0, 0.12, s * 0.6);
          branch.post(0xf89a89, 0, 0.21, 0, 0.054, 0.42);
          branch.dome(0xffd6aa, 0, 0.43, 0, 0.063);
        }
      }
    }
  }
  return finish();
}
