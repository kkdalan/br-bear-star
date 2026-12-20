import * as T from "three";
import { free } from "../../physics/move";
import { roadAt, coastAt } from "../../world/geography/field";
import { centres, outlyingMeadows } from "../../world/geography/plan";
import { heightAt, shops } from "../../world/layout";
import { mushroom } from "./mushroom";
import type { EnemySpawn } from "./types";
// Three separate resting spots make one patch. Leave trails, water, and scenery clear.
function patches() {
  const result: T.Vector3[] = [];
  const { forest, farm, maple, summit } = centres;
  const sites = [
    ...outlyingMeadows,
    [forest[0] + 4, forest[1] + 2],
    [forest[0] - 6, forest[1] - 6],
    [farm[0] + 13, farm[1] + 5],
    [maple[0] - 6, maple[1] + 8],
    [summit[0] - 7, summit[1] - 6],
  ];
  for (const [index, [x, z]] of sites.entries()) {
    const inMeadow = index < outlyingMeadows.length;
    for (const [dx, dz] of [
      [0, 0],
      [1.94, -1.46],
      [-1.63, -2.06],
    ]) {
      for (let i = 0; i < 100; i++) {
        const r = 0.42 * Math.sqrt(i),
          a = x + dx + r * Math.sin(2.4 * i),
          b = z + dz + r * Math.cos(2.4 * i);
        if (
          coastAt(a, b) < (inMeadow ? 8 : 5) ||
          roadAt(a, b) < (inMeadow ? 3 : 1.65) ||
          (inMeadow &&
            (Math.hypot(a - x, b - z) > 3.2 ||
              shops.some((s) => Math.hypot(a - s.x, b - s.z) < 20))) ||
          !free(a, b, []) ||
          heightAt(a, b) < 0
        )
          continue;
        if (result.some((v) => Math.hypot(v.x - a, v.z - b) < 2.18)) continue;
        result.push(new T.Vector3(a, heightAt(a, b), b));
        break;
      }
    }
  }
  return result;
}

export function defaultSpawns(): EnemySpawn[] {
  return patches().map((home) => ({ home, create: mushroom }));
}
