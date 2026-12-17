import { Kit, offset, pos } from "../botany/pieces";
import * as T from "three";
import { group } from "../../core/shapes";
import {
  Bricks,
  lantern,
  brass,
  iron,
  milk,
  pi,
  porcelain,
  sides,
  walnut,
} from "../buildings/kit";
import { heightAt } from "../layout";
import { crown, farm, maple, cape, pines, type Region } from "./regions";
import { crags, structures, woodland, sequence, besidePath } from "./sites";

function tower(t: Bricks) {
  for (let j = 0; j < 6; j++) {
    const y = j * 1.55;
    t.post(
      j % 2 ? 0xcd4637 : porcelain,
      0,
      y + 0.78,
      0,
      1.82 - j * 0.117,
      1.62,
    );
    t.disc(iron, 0, y + 0.77, 1.81 - j * 0.117, 0.33, 0.18);
    t.disc(0xffdb89, 0, y + 0.77, 1.91 - j * 0.117, 0.23, 0.1);
  }
  t.post(iron, 0, 9.48, 0, 1.96, 0.38);
  t.part(lantern, 0xffe696, 0, 10.66, 0, 1.08, 2.07, 1.08);
  t.spire(0xce483a, 0, 12.21, 0, 1.78, 1.2);
  t.dome(brass, 0, 12.93, 0, 0.22);
  for (let i = 0; i < 12; i++) {
    const f = t.at(0, 0, 0, (i * pi) / 6);
    f.post(iron, 0, 10.65, 1.11, 0.068, 2.16);
    f.post(iron, 0, 10.15, 1.82, 0.042, 1.02);
    f.box(iron, 0, 10.58, 1.82, 1.04, 0.08, 0.08);
  }
}
function lodge(b: Bricks, barn: boolean) {
  const cladding = barn ? 0xcf5340 : 0x935e40,
    roof = barn ? 0x415261 : 0x325c54;
  const w = barn ? 6.2 : 5.57;
  b.box(walnut, 0, 1.74, 0, w, 4.95, 4.68);
  for (const s of sides) {
    const end = b.at(0, 0, s * 2.32, s < 0 ? pi : 0);
    for (let i = 0; i < 15; i++)
      end.box(
        cladding,
        ((i - 7) * w) / 15,
        1.82,
        0,
        w / 15 - 0.018,
        4.75,
        0.19,
      );
    for (let j = 0; j < 11; j++)
      end.box(
        cladding,
        0,
        4.22 + j * 0.233,
        0,
        (w * (11 - j)) / 11,
        0.235,
        0.2,
      );
    end.box(milk, 0, 4.17, 0.16, w + 0.18, 0.18, 0.22);
    end.box(iron, 0, 1.89, 0.13, 3.22, 3.96, 0.15);
    end.disc(milk, 0, 5.17, 0.17, 0.62, 0.17);
    end.disc(0x42728a, 0, 5.17, 0.27, 0.47, 0.12);
    end.box(milk, 0, 5.17, 0.37, 0.09, 0.96, 0.084);
    end.box(milk, 0, 5.17, 0.37, 0.96, 0.09, 0.084);
    for (const k of sides) {
      const d = end.at(0.745 * k, 0, 0.22);
      d.box(barn ? 0x9c3931 : 0x3a6958, 0, 1.82, 0.03, 1.47, 3.83, 0.16);
      for (const j of sides) {
        d.at(0, 1.83, 0.18, 0, j * 0.34).box(milk, 0, 0, 0, 0.106, 3.73, 0.093);
        d.box(milk, j * 0.68, 1.84, 0.16, 0.12, 3.96, 0.156);
      }
      d.disc(brass, -k * 0.46, 1.7, 0.27, 0.098, 0.08);
      end.box(milk, k * (w / 2 - 0.12), 1.87, 0.14, 0.22, 4.7, 0.22);
    }
    const side = b.at((w / 2) * s, 0, 0, (s * pi) / 2);
    for (let j = 0; j < 12; j++)
      side.box(cladding, 0, j * 0.37 + 0.03, 0, 4.65, 0.36, 0.19);
    for (const k of sides) {
      const f = side.at(k * 1.02, 2.22, 0.16);
      f.box(milk, 0, 0, 0, 1.43, 1.83, 0.14);
      f.glass(0x4e8196, 0, 0, 0.13, 1.18, 1.56);
      f.box(milk, 0, 0, 0.18, 1.23, 0.085, 0.09);
      f.box(milk, 0, 0, 0.18, 0.085, 1.61, 0.09);
    }
    const slope = b.at(s * w * 0.266, 5.37, 0, 0, -s * Math.atan(5.06 / w));
    for (let j = -6; j <= 6; j++) {
      slope.box(
        roof,
        0,
        0.11,
        j * 0.448,
        Math.hypot(w * 0.5, 2.53) + 0.96,
        0.26,
        0.451,
      );
      slope.box(
        iron,
        0,
        0.26,
        j * 0.448,
        Math.hypot(w * 0.5, 2.53) + 0.9,
        0.081,
        0.058,
      );
    }
  }
  if (barn) {
    b.post(0xe3ddd0, -3.8, 2.6, -0.9, 1.25, 6.57);
    b.dome(roof, -3.8, 5.77, -0.9, 1.27, 1.05, 1.27);
    for (let i = 0; i < 4; i++)
      b.post(iron, -3.8, i * 1.47 + 0.7, -0.9, 1.29, 0.09);
  } else b.box(0xa7634b, 1.56, 5.63, -1.56, 0.66, 2.81, 0.81);
}
function shrine(b: Bricks) {
  b.box(0xefe2c4, 0, 1.93, 0, 5.44, 4.15, 4.36);
  for (let i = 0; i < 2; i++) {
    const g = b.at(0, i * 2.14, 0);
    if (i) g.box(0xb33621, 0, 3.42, 0, 3.85, 1.9, 3.43);
    const w = 6.65 - i * 1.18;
    for (let j = 0; j < 6; j++)
      g.box(
        j % 2 ? 0x374655 : 0x435a68,
        0,
        4.29 + j * 0.247,
        0,
        w - 0.54 * j,
        0.27,
        w - 0.65 - 0.69 * j,
      );
    for (const s of sides) {
      for (const k of sides)
        g.box(
          0xca4927,
          s * (w / 2 - 0.67),
          4.26,
          k * (w / 2 - 0.92),
          0.18,
          0.56,
          0.19,
        );
      g.at(0, 4.33, (w / 2 - 0.37) * s).box(
        0x303e4d,
        0,
        0,
        0,
        w + 0.42,
        0.32,
        0.29,
      );
    }
  }
  for (const k of sides) {
    b.box(0xb43822, 2.48 * k, 2, 2.25, 0.34, 4.12, 0.33);
    b.box(walnut, 0.78 * k, 1.96, 2.214, 1.54, 3.92, 0.2);
    for (let j = 0; j < 5; j++)
      b.box(0xc24a26, k * (j * 0.28 + 0.17), 1.99, 2.32, 0.064, 3.87, 0.085);
    b.disc(brass, k * 0.21, 1.65, 2.41, 0.113, 0.058);
  }
  b.post(brass, 0, 8.45, 0, 0.087, 2.03);
  b.dome(brass, 0, 9.4, 0, 0.235);
}
export function landmarksBeyond(scene: T.Scene) {
  for (const o of structures) {
    const x = o.region.x + o.x,
      z = o.region.z + o.z;
    const g = group(scene, x, heightAt(x, z), z);
    g.name = o.kind;
    const b = new Bricks();
    if (o.kind === "light") tower(b);
    if (o.kind === "barn" || o.kind === "chalet") lodge(b, o.kind === "barn");
    if (o.kind === "temple") shrine(b);
    if (o.kind === "telescope") {
      b.post(walnut, 0, 0.11, 0, 1.33, 0.24);
      b.post(iron, 0, 1, 0, 0.12, 1.92);
      b.disc(brass, 0, 1.94, 0, 0.26, 0.43);
      const tube = b.at(0, 2.12, 0, 0, 0, pi / 2 - 0.19);
      tube.post(0x316e82, 0, 0, 0, 0.26, 1.77);
      for (const s of sides) tube.post(brass, 0, s * 0.83, 0, 0.32, 0.17);
    }
    b.finish(g);
    g.userData.occluder = {
      radius: o.r + 0.56,
      top: o.kind === "light" ? 13 : 8.9,
    };
  }
  for (const z of [-3, -6]) {
    const g = group(scene, maple.x + 2, heightAt(maple.x + 2, z), z),
      b = new Bricks();
    for (const k of sides) {
      b.post(0xc64423, k * 2.2, 2.16, 0, 0.201, 5.56);
      b.post(iron, k * 2.2, 0.08, 0, 0.254, 1.56);
      b.at(k * 3.09, 5.09, 0, 0, k * 0.19).box(iron, 0, 0, 0, 1.66, 0.23, 0.55);
      b.box(0xe9582e, 0, 4.44 + k * 0.42, 0, k === 1 ? 7.13 : 5.83, 0.29, 0.32);
    }
    b.box(iron, 0, 5.07, 0, 5.6, 0.25, 0.61);
    b.box(brass, 0, 4.46, 0.2, 0.6, 0.95, 0.11);
    b.finish(g);
    g.userData.occluder = { radius: 2.78, base: 3.9, trunk: 0.01, top: 5.4 };
  }
}

const leaf = new T.SphereGeometry(1, 7, 5);
const petal = new T.SphereGeometry(1, 5, 3);
const twig = new T.CylinderGeometry(0.73, 1, 1, 7);
// The same sockets, curved blades and bark as the home garden. Place leaf fans
// along the boughs instead of scaling up a single crown for the entire tree.
function groveTree(g: T.Group, r: Region, scale: number, rand: () => number) {
  const fir = r === pines || r === crown;
  const mapleTree = r === maple;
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
        if (r === farm && section && rand() < 0.49)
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
    if ((r === crown && d < 13) || besidePath(r, x, z, 1.76)) continue;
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
  if (r === crown)
    for (const [x, z] of crags) {
      const angle = Math.atan2(x, z);
      const cliff = extras.at(x, 0, z, angle);
      const y = heightAt(r.x + x, r.z + z);
      for (let j = 0; j < 6; j++) {
        const col = [
          0x7c776c, 0x8a8174, 0x968f81, 0xa19b8e, 0x827f70, 0x79804d,
        ][j];
        const sx = 2.4 + rand() * 0.4 - j * 0.205;
        const dx = (rand() - 0.5) * 0.47;
        cliff.box(
          col,
          dx,
          y - 1.2 + j * 0.53,
          0.7 - j * 0.245,
          sx,
          0.545,
          1.76,
        );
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
  if (r === farm)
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
