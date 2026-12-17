import { Kit, offset, pos } from "../botany/pieces";
import * as T from "three";
import { group } from "../../core/shapes";
import { Bricks, pi, sides } from "../buildings/kit";
import { heightAt } from "../layout";
import { regions, type Region } from "./regions";
import { structures, woodland, sequence, besidePath } from "./sites";
export function landmarksBeyond(scene: T.Scene) {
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
// The same sockets, curved blades and bark as the home garden. Place leaf fans
// along the boughs instead of scaling up a single crown for the entire tree.
function groveTree(g: T.Group, r: Region, scale: number, rand: () => number) {
  const fir = r.forest.trees === "fir";
  const mapleTree = r.forest.trees === "maple";
  const k = new Kit();
  const colours = fir
    ? [0x1d423c, 0x214f42, 0x275b45, 0x36734e, 0x528858, 0x789853]
    : mapleTree
      ? rand() > 0.5
        ? [0x702d29, 0x8c3527, 0xbb4427, 0xd95a27, 0xe68635, 0xf0ab42]
        : [0x7f3a21, 0x9c4926, 0xc45a21, 0xcf761f, 0xe39b2a, 0xe9b451]
      : [0x2c5836, 0x426b3a, 0x56813f, 0x779541, 0x8aa849, 0xaab653];
  const top = (fir ? 6.35 : 4.55) * scale;
  const bark = fir ? 0x594031 : 0x694130;
  k.rod(pos(0, -0.7, 0), pos(0, top * 0.68, 0), 0.37, bark, "limb");
  k.rod(pos(0, top * 0.65, 0), pos(0, top, 0), 0.22, bark, "limb");
  for (let j = 0; j < 5; j++) {
    const a = j * 1.257;
    const root = offset(pos(), a, 0.65, 0);
    root.y =
      heightAt(g.position.x + root.x, g.position.z + root.z) -
      g.position.y -
      0.04;
    k.rod(pos(0, 0.58, 0), root, 0.175, bark, "limb");
  }
  const tiers = fir ? 5 : 3;
  for (let i = 0; i < tiers; i++) {
    const n = fir ? 8 - i : 7 - i;
    const radius = (fir ? 1.54 - 0.282 * i : 1.63 - 0.58 * i) * scale;
    const y = (fir ? 2.22 + 1.02 * i : 2.64 + i * 0.93) * scale;
    for (let j = 0; j < n; j++) {
      const a = ((j + rand() * 0.18) * pi * 2) / n + i * 1.73;
      const base = pos(0, y - (fir ? -0.19 : 0.93) * scale, 0);
      const end = offset(
        pos(),
        a,
        radius * (0.89 + rand() * 0.2),
        y + rand() * 0.36,
      );
      k.rod(base, end, 0.11 - i * 0.009, bark, "limb");
      for (let section = 0; section < 2; section++) {
        const p = base.clone().lerp(end, section ? 0.98 : 0.56);
        const light = Math.min(
          5,
          Math.floor(((i + 1) * 2.4) / tiers + rand() * 1.5 + section),
        );
        const color = colours[light];
        k.add("joint", color, p, 0.24, 0.136, 0.24);
        k.add("stud", color, offset(p, 0, 0, 0.053), 0.107, 0.1, 0.107);
        for (let m = -2; m <= 2; m++) {
          const yaw = a + m * 0.61;
          const len =
            scale * (fir ? 0.93 - 0.062 * i : 1.08) * (0.84 + rand() * 0.38);
          const rise = (fir ? -0.37 : 0.07) + rand() * 0.45;
          k.leaf(
            p,
            yaw,
            rise,
            len,
            len * (fir ? 0.53 : 0.69),
            colours[Math.min(5, light + (m % 2))],
            rand() * 0.4 - 0.2,
          );
        }
        if (r.forest.trees === "orchard" && section && rand() < 0.49)
          k.add("joint", 0xc66a2d, offset(p, a, 0.08, -0.14), 0.17, 0.28, 0.17);
      }
    }
  }
  k.finish(g, { shadowStuds: false });
}
export function woods(scene: T.Scene, r: Region) {
  const rand = sequence(r.r * 1741 + r.x);
  const extras = new Bricks(),
    garden = new Kit();
  for (const t of woodland.filter((t) => t.region === r)) {
    const g = group(scene, t.x, heightAt(t.x, t.z), t.z);
    const scale = 0.86 + 0.32 * rand();
    groveTree(g, r, scale, rand);
    g.name = "grove-" + r.id;
    g.userData.occluder = {
      radius: 2.68 * scale,
      base: 1.57 * scale,
      trunk: 0.63,
      top: 7.9 * scale,
    };
  }
  // Per-island batches of flower drifts, low ferns and shoreline stones.
  const root = group(scene, r.x, 0, r.z);
  for (let i = 0; i < 870; i++) {
    const a = rand() * pi * 2,
      d = Math.sqrt(rand()) * (r.r - 4);
    const x = Math.cos(a) * d,
      z = Math.sin(a) * d;
    if (d < (r.forest.clearing ?? 0) || besidePath(r, x, z, 1.76)) continue;
    const y = heightAt(x + r.x, z + r.z);
    const sprout = pos(x, y - 0.026, z);
    for (let j = 0; j < 4; j++) {
      const s = 0.18 + rand() * 0.34;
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
      const head = offset(sprout, a, 0.068, 0.27 + rand() * 0.22);
      garden.rod(sprout, head, 0.025, 0x52772f);
      garden.flower(
        head,
        0.135 + rand() * 0.071,
        [0xe6ab35, 0xfff1d1, 0xd4757d, 0x9980b1][i % 4],
        a,
        0.23 + rand() * 0.73,
      );
    }
  }

  // Rounded stratified granite blocks at the high water mark.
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
      cliff.box(col, dx, y - 1.2 + j * 0.53, 0.7 - j * 0.245, sx, 0.545, 1.76);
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
      for (let i = -1; i <= 1; i++)
        cliff.stud(
          col,
          i * 0.49,
          y - 0.94 + j * 0.53,
          1.41 - j * 0.245,
          0.107,
          0.074,
        );
    }
  }
  for (let i = 0; i < 46; i++) {
    const a = rand() * pi * 2,
      d = r.r + 0.95 + rand() * 0.8;
    const stone = extras.at(d * Math.cos(a), -0.63, d * Math.sin(a), -a);
    const tones = [0x807c70, 0x969180, 0xa39b86, 0x797870];
    const count = 1 + Math.floor(rand() * 3);
    for (let row = 0; row < count; row++) {
      const w = 0.71 + rand() * 0.54;
      const col = tones[(row + i) % 4];
      stone.box(col, 0, row * 0.31, 0, w, 0.34, 1.87 - row * 0.49);
      if (row === count - 1)
        for (const side of sides)
          stone.stud(col, side * 0.24, row * 0.31 + 0.17, 0, 0.115, 0.066);
    }
  }
  if (r.sunflowers)
    for (let i = 0; i < 12; i++)
      for (let j = 0; j < 22; j++) {
        const x = 4 + i * 0.51,
          z = -9 + j * 0.39;
        if (besidePath(r, x, z, 1.8)) continue;
        const y = heightAt(x + r.x, z + r.z);
        const h = 0.79 + rand() * 0.53;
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
