import { sequence } from "../../core/sequence";
import { roadAt, coastAt } from "../geography/field";
import { containsShop } from "../buildings/dimensions";
import { bonsai } from "./trees";
import * as T from "three";
import { heightAt, nearObstacles, shops, trees } from "../layout";
import { Kit, offset, pos } from "./pieces";

const tau = 2 * Math.PI;
const leaves = [0x35664b, 0x518145, 0x709839, 0x95ae46, 0x47783b];
const meadowColors = [
  0xfff4d9, 0xfffafa, 0xf8b229, 0xe9677b, 0xf2825d, 0xf6a7be, 0xffdc61,
];
const sprig = 0x49773d;

function rosette(
  kit: Kit,
  hub: T.Vector3,
  size: number,
  phase: number,
  mint: boolean,
) {
  const shades = mint
    ? [0x386c61, 0x63997d, 0x96bfa0]
    : [0x305f41, 0x578441, 0x96b449];
  for (let layer = 0; layer < 3; layer++) {
    const count = 8 - 2 * layer;
    for (let j = 0; j < count; j++) {
      const a = phase + layer * 1.13 + (tau * j) / count;
      kit.leaf(
        hub,
        a,
        0.22 + layer * 0.49,
        size * (1 - layer * 0.148),
        size * 0.45,
        shades[layer],
        0.035,
        true,
      );
    }
  }
  kit.add(
    "stud",
    shades[2],
    offset(hub, 0, 0, size * 0.62),
    size * 0.116,
    size * 0.109,
    size * 0.116,
  );
}
function daisy(
  kit: Kit,
  base: T.Vector3,
  height: number,
  col: number,
  yaw: number,
  tilt: number,
  r: number,
) {
  const blossom = offset(base, yaw, height * 0.22, height);
  kit.rod(base, blossom, 0.019 * height + 0.011, sprig);
  for (let j = 0; j < 2; j++) {
    const a = yaw + (j === 1 ? 1.33 : -1.33);
    const node = base.clone().lerp(blossom, 0.28 + j * 0.19);
    kit.leaf(node, a, 0.56, 0.69 * height, r * 0.74, leaves[j + 1]);
  }
  kit.flower(
    blossom,
    r,
    col,
    yaw,
    tilt,
    col === meadowColors[2] ? 0xab541e : 0xe89a21,
  );
}
// Two whorls of individually cupped petals, like the curved parts of a toy chrysanthemum.
function chrysanthemum(
  kit: Kit,
  base: T.Vector3,
  h: number,
  a: number,
  r: number,
  col: number,
  inner: number,
) {
  const tip = offset(base, a, 0.1 * h, h);
  const elbow = offset(base, a + 0.97, h * 0.094, h * 0.46);
  kit.rod(base, elbow, h * 0.047, 0x32583c);
  kit.rod(elbow, tip, h * 0.035, 0x345f40);
  for (let j = 0; j < 3; j++) {
    const at = base.clone().lerp(tip, 0.24 + 0.18 * j);
    const angle = a + 2.38 * j;
    kit.leaf(
      at,
      angle,
      0.36,
      r * 1.46,
      r * 0.53,
      leaves[(j + 2) % leaves.length],
    );
    kit.add("joint", 0x48843e, at, r * 0.16, h * 0.09, r * 0.16);
  }
  for (let tier = 0; tier < 2; tier++) {
    const count = tier ? 8 : 12;
    for (let i = 0; i < count; i++) {
      const angle = (tau * i) / count + tier * 0.29 + a;
      kit.leaf(
        tip,
        angle,
        0.125 + tier * 0.59,
        r * (1.09 - 0.24 * tier),
        r * (tier ? 0.343 : 0.4),
        tier ? inner : col,
        0.06,
        true,
      );
    }
  }
  kit.add(
    "stud",
    0xffb525,
    offset(tip, 0, 0, r * 0.26),
    r * 0.28,
    r * 0.372,
    r * 0.28,
  );
}

export function windowGarden(shop: T.Group, variant: number) {
  // Keep the full width of the door clear, including the planter feet.
  const window = new T.Group();
  window.position.x = -0.39;
  window.scale.x = 0.81;
  shop.add(window);
  if (variant === 0 || variant === 5) return bonsai(window, variant === 0);
  const kit = new Kit();
  for (let index = 0; index < 3; index++) {
    const n = (index + variant) % 3;
    const base = pos(-1.44 + 0.67 * index, 0.023, 2.247);
    const clay = [0xb9663e, 0xcc7040, 0x458e85][n],
      h = [0.475, 0.539, 0.439][n];
    const top = base.clone().add(pos(0, h, 0));
    kit.add("vessel", clay, base, 0.281, h, 0.281);
    kit.add("joint", 0x783e2a, offset(base, 0, 0, 0.008), 0.202, 0.058, 0.202);
    kit.add(
      "joint",
      n === 2 ? 0xffc75f : 0xe89359,
      offset(base, 0, 0, h * 0.75),
      0.266,
      0.045,
      0.266,
    );
    kit.add("stem", 0x5d3829, offset(top, 0, 0, -0.03), 0.229, 0.034, 0.229);
    for (let j = 0; j < 7; j++) {
      kit.add(
        "stud",
        0x75402d,
        offset(top, (j * tau) / 7, 0.16, -0.023),
        0.042,
        0.047,
        0.042,
      );
    }
    if (n === 0) {
      rosette(kit, top, 0.342, variant * 0.4, true);
    } else if (n === 1) {
      chrysanthemum(kit, top, 0.63, variant, 0.281, 0xff7c2c, 0xffbd20);
      daisy(kit, offset(top, 0.58, 0.13, 0), 0.32, 0xff8647, 0.15, 0.85, 0.121);
    } else {
      for (let j = 0; j < 5; j++) {
        const a = j * 2.4;
        daisy(
          kit,
          offset(top, a, 0.102, 0),
          0.48 - j * 0.036,
          [0xff91a5, 0xfff2cd, 0xff638a][j % 3],
          a,
          0.9,
          0.142,
        );
      }
    }
  }
  kit.finish(window);
}

// Break up the open grass into small irregular drifts. These are scenery
// only, so walking and dodging between the flowers needs no collision checks.
export function wildflowerMeadow(
  scene: T.Scene,
  x: number,
  z: number,
  index: number,
) {
  const meadow = new T.Group();
  meadow.name = "wildflower-meadow";
  meadow.position.set(x, 0, z);
  const kit = new Kit(),
    rand = sequence(912 + index);
  const colors = [
    [0xfff9e7, 0xffc033, 0xff965c],
    [0xfff5e3, 0xe882aa, 0xb59bea],
    [0xffefd1, 0xffda52, 0xed8380],
  ][index % 3];
  for (let j = 0; j < 155; j++) {
    const angle = j * 2.4,
      radius = 5.6 * Math.sqrt((j + 0.5) / 155);
    const dx = radius * Math.sin(angle) + (rand() - 0.5) * 0.6;
    const dz = radius * Math.cos(angle) + (rand() - 0.5) * 0.6 - 0.85;
    const u = x + dx,
      v = z + dz;
    if (
      coastAt(u, v) < 6 ||
      roadAt(u, v) < 2.1 ||
      nearObstacles(u, v).some((o) => Math.hypot(o.x - u, o.z - v) < o.r + 0.55)
    )
      continue;
    const base = pos(dx, heightAt(u, v) - 0.018, dz);
    for (let k = 0; k < 4; k++) {
      const len = 0.15 + rand() * 0.19;
      kit.leaf(
        base,
        angle + k * 1.57,
        0.42 + rand() * 0.83,
        len,
        len * 0.36,
        leaves[Math.floor(rand() * leaves.length)],
      );
    }
    if (j % 4 || radius > 4.7) continue;
    const color = colors[Math.floor(rand() * colors.length)];
    for (let k = 0; k < 3; k++) {
      const a = angle + k * 2.4,
        r = 0.08 + rand() * 0.23;
      const sx = dx + Math.sin(a) * r,
        sz = dz + Math.cos(a) * r;
      daisy(
        kit,
        pos(sx, heightAt(x + sx, z + sz), sz),
        0.22 + 0.16 * rand(),
        k === 1 ? colors[0] : color,
        a,
        0.35 + rand() * 0.83,
        0.072 + 0.048 * rand(),
      );
    }
  }
  kit.finish(meadow, { shadowStuds: false });
  scene.add(meadow);
  return meadow;
}

export function plantMeadow(
  scene: T.Scene,
  isMeadow: (x: number, z: number) => boolean,
  shade: (x: number, z: number, size: number) => void,
) {
  const rand = T.MathUtils.seededRandom;
  rand(90);
  const beds = new Map<number, Kit>();
  function bed(x: number, z: number) {
    const n = Math.floor(x / 12) * 8 + Math.floor(z / 12);
    let b = beds.get(n);
    if (!b) {
      b = new Kit();
      beds.set(n, b);
    }
    return b;
  }
  function ground(x: number, z: number) {
    return pos(x, heightAt(x, z), z);
  }
  function clear(x: number, z: number) {
    return (
      isMeadow(x, z) &&
      !(Math.abs(x) < 3.3 && Math.abs(z) < 1.32) &&
      !shops.some((s) => containsShop(s, x, z, 0.4))
    );
  }
  // Low, curved three-leaf sprigs leave room for the taller flower clusters.
  for (let i = 0; i < 4800; i++) {
    const a = rand() * tau,
      r = Math.sqrt(rand()) * 26.5,
      x = r * Math.sin(a),
      z = r * Math.cos(a);
    if (!clear(x, z)) continue;
    const kit = bed(x, z),
      hub = ground(x, z);
    const len = 0.127 + rand() * 0.172;
    shade(x, z, len * 1.11);
    for (let j = 0; j < 3; j++) {
      kit.leaf(
        hub,
        a + j * 2.21,
        0.41 + 0.78 * rand(),
        len * (0.7 + rand() * 0.43),
        len * 0.38,
        leaves[Math.floor(rand() * leaves.length)],
      );
    }
    if (i % 4 === 0) kit.add("stud", 0x527635, hub, 0.062, 0.062, 0.062);
  }
  for (let i = 0; i < 430; i++) {
    const a = rand() * tau,
      r = Math.sqrt(rand()) * 25.5,
      x = r * Math.sin(a),
      z = r * Math.cos(a);
    if (!clear(x, z)) continue;
    const color = meadowColors[Math.floor(rand() * meadowColors.length)];
    const size = 0.22 + rand() * 0.18;
    for (let j = 0; j < 3 + rand() * 3; j++) {
      const angle = a + j * 2.39996;
      const u = x + Math.sin(angle) * 0.37 * Math.sqrt(j),
        v = z + Math.cos(angle) * 0.37 * Math.sqrt(j);
      if (!clear(u, v) || (Math.abs(u) < 3.2 && Math.abs(v) < 1.82)) continue;
      shade(u, v, 0.23);
      daisy(
        bed(u, v),
        ground(u, v),
        size * (0.68 + rand() * 0.47),
        j === 2 ? 0xfffaf1 : color,
        angle,
        0.3 + rand() * 1.04,
        0.069 + rand() * 0.061,
      );
    }
  }
  // Sculptural borders at the roots and beside the central clearing.
  const borders = [
    ...trees,
    [-3.88, 0.12],
    [3.91, 0.45],
    [-3.49, -1.94],
    [3.38, -2.25],
    [-2.55, -3.8],
    [2.94, -4.83],
  ];
  for (const [i, [x, z]] of borders.entries()) {
    const kit = bed(x, z);
    const glade = i >= trees.length;
    shade(x, z, glade ? 0.74 : 1.89);
    for (let j = 0; j < (glade ? 5 : 10); j++) {
      const a = 2.4 * j + i,
        r = glade ? 0.38 : 0.89 + rand() * 0.46;
      const u = x + Math.sin(a) * r,
        v = z + Math.cos(a) * r;
      if (!clear(u, v)) continue;
      const base = ground(u, v);
      shade(u, v, 0.47);
      rosette(
        kit,
        base,
        (0.29 + rand() * 0.31) * (glade ? 0.8 : 1),
        a,
        j % 4 === 0,
      );
      if (j % 3 === 0) {
        const coral = (i + j) % 2 === 0;
        chrysanthemum(
          kit,
          base,
          0.39 + rand() * 0.21,
          a,
          glade ? 0.145 : 0.18,
          coral ? 0xe95b37 : 0xe16d91,
          coral ? 0xffae29 : 0xffb6cc,
        );
      } else
        daisy(
          kit,
          base,
          0.36 + rand() * 0.17,
          meadowColors[(j + i) % 7],
          a,
          0.6,
          0.12,
        );
    }
  }
  for (const kit of beds.values()) kit.finish(scene, { shadowStuds: false });
}
