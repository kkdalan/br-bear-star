import { buildStairs } from "../regions/crown/stairs";
import { coastAt } from "../geography/field";
import { stone as boulder } from "../journeys/studio";
import { Kit, offset, pos } from "../botany/pieces";
import * as T from "three";
import { group } from "../../core/shapes";
import { Bricks, pi } from "../buildings/kit";
import { heightAt, inPalace } from "../layout";
import { regions, type Region } from "./regions";
import { structures, woodland, sequence, besidePath } from "./sites";
export function landmarksBeyond(scene: T.Scene) {
  buildStairs(scene);
  for (const o of structures) {
    const x = o.region.x + o.x,
      z = o.region.z + o.z;
    const g = group(scene, x, heightAt(x, z), z);
    g.name = o.kind;
    const b = new Bricks();
    o.build(b);
    b.finish(g);
    g.userData.occluder = {
      radius: o.r + 0.56,
      top: o.top ?? 8.9,
    };
  }
  for (const region of regions) region.decorate?.(scene, region, heightAt);
}

const leaf = new T.SphereGeometry(1, 7, 5);
const petal = new T.SphereGeometry(1, 5, 3);
const twig = new T.CylinderGeometry(0.73, 1, 1, 7);
import { growTree } from "../botany/canopy";
export function woods(scene: T.Scene, r: Region) {
  const rand = sequence(r.r * 1741 + r.x);
  const extras = new Bricks(),
    garden = new Kit();
  for (const t of woodland.filter((t) => t.region === r)) {
    const g = group(scene, t.x, heightAt(t.x, t.z), t.z);
    const scale =
      r.id === "forest" ? 1.22 + 0.5 * rand() : 0.86 + 0.32 * rand();
    growTree(g, r.forest.trees, scale, rand);
    g.name = "grove-" + r.id;
    g.userData.occluder = {
      radius: 2.68 * scale,
      base: 1.95 * scale,
      trunk: 0.63,
      top: 10.2 * scale,
    };
  }
  // Per-island batches of flower drifts, low ferns and shoreline stones.
  const root = group(scene, r.x, 0, r.z);
  for (let i = 0; i < 870; i++) {
    const a = rand() * pi * 2,
      d = Math.sqrt(rand()) * (r.r - 4);
    const x = Math.cos(a) * d,
      z = Math.sin(a) * d;
    if (
      inPalace(r.x + x, r.z + z) ||
      d < (r.forest.clearing ?? 0) ||
      besidePath(r, x, z, 1.76)
    )
      continue;
    const y = heightAt(x + r.x, z + r.z);
    const sprout = pos(x, y - 0.026, z);
    for (let j = 0; j < 4; j++) {
      const s = 0.14 + rand() * 0.27;
      garden.leaf(
        sprout,
        a + j * 1.57,
        0.48 + rand() * 0.73,
        s,
        s * 0.41,
        [0x59752e, 0x759343, 0x355e32, 0x829d45][j],
      );
    }
    if (rand() < 0.26) {
      const head = offset(sprout, a, 0.068, 0.21 + rand() * 0.22);
      garden.rod(sprout, head, 0.025, 0x52772f);
      garden.flower(
        head,
        0.088 + rand() * 0.061,
        [0xe6ab35, 0xfff1d1, 0xd4757d, 0x9980b1][i % 4],
        a,
        0.23 + rand() * 0.73,
      );
    }
  }

  // Granite outcrops at high water.
  for (const [x, z] of r.crags ?? []) {
    const angle = Math.atan2(x, z);
    const cliff = extras.at(x, 0, z, angle);
    const y = heightAt(r.x + x, r.z + z);
    for (let j = 0; j < 6; j++) {
      const col = [0x7c776c, 0x8a8174, 0x968f81, 0xa19b8e, 0x827f70, 0x79804d][
        j
      ];
      const sx = 2.4 + rand() * 0.4 - j * 0.205;
      const dx = (rand() - 0.5) * 0.47;
      cliff
        .at(dx, y - 1.2 + j * 0.53, 0.7 - j * 0.245, j * 0.27)
        .part(boulder, col, 0, 0, 0, sx * 0.62, 0.96, 1.2);
      if (j === 2 || j === 4) {
        const sprig = pos(
          x + Math.sin(angle) * (1.41 - j * 0.245),
          y - 0.94 + j * 0.53,
          z + Math.cos(angle) * (1.41 - j * 0.245),
        );
        for (let i = -2; i <= 2; i++)
          garden.leaf(
            sprig,
            angle + i * 0.54,
            0.5 + rand() * 0.42,
            0.48 + rand() * 0.58,
            0.37,
            i % 2 ? 0x597830 : 0x75963e,
          );
      }
    }
  }
  for (let i = 0; i < 46; i++) {
    const a = rand() * pi * 2,
      d = r.r + 0.95 + rand() * 0.8;
    if (Math.abs(coastAt(r.x + d * Math.cos(a), r.z + d * Math.sin(a))) > 1.8)
      continue;
    const stone = extras.at(d * Math.cos(a), -0.63, d * Math.sin(a), -a);
    const tones = [0x807c70, 0x969180, 0xa39b86, 0x797870];
    const count = 1 + Math.floor(rand() * 3);
    for (let row = 0; row < count; row++) {
      const w = 0.71 + rand() * 0.54;
      const col = tones[(row + i) % 4];
      stone
        .at(0, row * 0.25, 0, i + row * 0.95)
        .part(boulder, col, 0, 0, 0, w * 0.78, 0.69, 1.24 - row * 0.27);
    }
  }
  if (r.sunflowers)
    for (let i = 0; i < 12; i++)
      for (let j = 0; j < 22; j++) {
        const x = 4 + i * 0.51,
          z = -9 + j * 0.39;
        if (besidePath(r, x, z, 1.8)) continue;
        const y = heightAt(x + r.x, z + r.z);
        const h = 1.12 + rand() * 0.68;
        extras.part(twig, 0x649441, x, y + h * 0.5, z, 0.036, h, 0.036);
        for (let k = 0; k < 7; k++) {
          const a = (k * pi * 2) / 7;
          extras.part(
            petal,
            0xffbf24,
            x + 0.196 * Math.cos(a),
            y + h + 0.196 * Math.sin(a),
            z,
            0.101,
            0.113,
            0.06,
          );
        }
        extras.part(leaf, 0x82452b, x, y + h, z + 0.044, 0.159, 0.159, 0.061);
      }
  garden.finish(root, { shadowStuds: false });
  extras.finish(root);
  root.name = "wildflowers";
}
