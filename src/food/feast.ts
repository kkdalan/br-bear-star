import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { group, lathe, ball, line } from "../core/shapes";
import { texture } from "../render/grain";
import { Bricks, finishMould, sides } from "../world/buildings/kit";
import { platedDish } from "./plates";

export const courses = {
  steak: "炭烤肋眼牛排",
  salmon: "檸檬香煎鮭魚",
  curry: "黃金咖哩飯",
  chicken: "迷迭香烤雞",
  cake: "草莓鮮奶油蛋糕",
  sunset: "橙香日落",
  crab: "清蒸紅蟳",
  shrimp: "蒜香鮮蝦",
  pot: "山珍寄鍋",
  sashimi: "綜合生魚片",
  berry: "紅莓氣泡調酒",
  mint: "青檸薄荷調酒",
};
export type Course = keyof typeof courses;
export const cocktails = { sunset: 0xff881c, mint: 0x50c8a0, berry: 0xe02b68 };
export const isGlass = (k: Course): k is keyof typeof cocktails =>
  k in cocktails;
export const stations = (Object.keys(courses) as Course[]).map((kind, i) => ({
  kind,
  side: i < 6 ? 1 : -1,
  dx: [-4.07, -3.04, -2.01, 2.01, 3.04, 4.07][i % 6],
}));

const flesh = texture(0xffffff, 0.36, 0.43, 0.72),
  skin = texture(0xffffff, 0.29, 0.31, 0.56);
const oval = finishMould(new T.SphereGeometry(1, 18, 12), skin);
const slab = finishMould(new RoundedBoxGeometry(1, 1, 1, 2, 0.16), flesh);
const pan = finishMould(
  new T.CylinderGeometry(1, 0.86, 1, 40),
  new T.MeshStandardMaterial({ roughness: 0.27, metalness: 0.25 }),
);
const rim = finishMould(
  new T.TorusGeometry(1, 0.033, 8, 52).rotateX(Math.PI / 2),
  skin,
);
const cream = 0xffedc6,
  gold = 0xe8af52,
  green = 0x539135;
function leaf(b: Bricks, x: number, y: number, z: number) {
  for (let i = 0; i < 5; i++)
    b.at(x, y, z, i * 1.26, 0, -0.41).part(
      oval,
      i % 2 ? green : 0x78b637,
      0,
      0,
      0.057,
      0.042,
      0.013,
      0.079,
    );
}
function citrus(b: Bricks, x: number, y: number, z: number) {
  const wedge = b.at(x, y, z, 0.45, 0, -0.56);
  wedge.part(pan, 0xffbe16, 0, 0, 0, 0.103, 0.028, 0.103);
  wedge.part(pan, cream, 0, 0.016, 0, 0.096, 0.005, 0.096);
  wedge.part(pan, 0xffda42, 0, 0.02, 0, 0.086, 0.005, 0.086);
  for (let j = 0; j < 4; j++)
    wedge
      .at(0, 0.024, 0, (j * Math.PI) / 4)
      .box(cream, 0, 0, 0, 0.17, 0.002, 0.005);
}
function portion(root: T.Group) {
  const p = group(root);
  p.name = "plated-bite";
  return p;
}
function roast(b: Bricks, i: number) {
  const mid = i === 1,
    x = (i - 1) * 0.138;
  b.part(
    oval,
    mid ? 0xcf6119 : 0xb2490c,
    x,
    0.153,
    0,
    mid ? 0.152 : 0.114,
    mid ? 0.146 : 0.11,
    0.24,
  );
  if (!mid) {
    const s = i - 1;
    const leg = b.at(s * 0.19, 0.142, 0.128, s * 0.45, 0, -0.42);
    leg.part(oval, 0xca5610, 0, 0, 0, 0.084, 0.089, 0.142);
    leg.part(oval, cream, 0, 0, 0.127, 0.021, 0.02, 0.069);
    for (const k of sides) leg.dome(cream, k * 0.014, 0, 0.186, 0.022);
    b.at(s * 0.221, 0.138, -0.092, -s * 0.44).part(
      oval,
      0x973507,
      0,
      0,
      0,
      0.054,
      0.05,
      0.122,
    );
    leaf(b, s * 0.24, 0.081, -0.18);
  } else leaf(b, 0, 0.29, 0);
}
function grill(b: Bricks, i: number, fish: boolean) {
  const length = [0.31, 0.43, 0.365][i],
    x = (i - 1) * 0.15;
  const steak = b.at(x, 0.053, -x * 0.26, 0);
  steak.part(
    slab,
    fish ? 0x5f5147 : 0x642314,
    0,
    0.024,
    0,
    0.157,
    0.044,
    length,
  );
  steak.part(
    slab,
    fish ? 0xf77839 : 0x9b4230,
    0,
    0.067,
    0,
    0.151,
    0.091,
    length,
  );
  steak.part(
    slab,
    fish ? 0xef872d : 0x743019,
    0,
    0.111,
    0,
    0.15,
    0.018,
    length,
  );
  for (let j = -2; j <= 2; j++) {
    const v = j * length * 0.17;
    if (fish) {
      for (const s of sides)
        steak
          .at(s * 0.034, 0.122, v, s * 0.42)
          .box(0xffd7a6, 0, 0, 0, 0.081, 0.003, 0.008);
      steak
        .at(0.076, 0.072, v, 0, 0, -0.48)
        .box(cream, 0, 0, 0, 0.003, 0.092, 0.006);
    } else {
      for (const s of sides)
        steak
          .at(0, 0.122, v, s * 0.57)
          .part(oval, 0x341910, 0, 0, 0, 0.088, 0.004, 0.009);
    }
    steak.dome(
      j % 2 ? 0x203318 : cream,
      0.052 * Math.cos(j * 9),
      0.126,
      v,
      0.005,
    );
  }
  if (i === 0) {
    leaf(b, -0.18, 0.087, 0.217);
    if (fish) citrus(b, -0.249, 0.118, 0.093);
    else b.part(oval, 0xe82b14, -0.256, 0.11, 0.142, 0.056, 0.056, 0.056);
  }
  if (i === 1) {
    steak
      .at(0, 0.14, 0, 0.38)
      .part(slab, 0xffdc82, 0, 0, 0, 0.092, 0.035, 0.088);
    leaf(b, 0, 0.164, 0);
  }
  if (i === 2)
    for (let j = 0; j < 3; j++)
      b.at(0.251, 0.071 + j * 0.019, -0.013, 0.31).part(
        oval,
        green,
        0,
        0,
        0,
        0.019,
        0.022,
        0.161,
      );
}
function seafood(b: Bricks, i: number, crab: boolean) {
  if (crab) {
    if (i === 1) {
      b.part(oval, 0xee4215, 0, 0.136, 0, 0.196, 0.091, 0.144);
      b.part(oval, 0xff7024, 0, 0.18, 0, 0.148, 0.056, 0.113);
      for (const s of sides) {
        b.dome(0x231213, s * 0.063, 0.186, 0.12, 0.016);
        leaf(b, s * 0.102, 0.07, -0.196);
      }
    } else {
      const s = i - 1;
      for (let n = 0; n < 4; n++) {
        const leg = b.at(
          s * 0.126,
          0.119,
          (n - 2) * 0.042,
          s * (1.8 - n * 0.31),
          0,
          -0.27,
        );
        leg.part(oval, 0xda3412, 0, 0, 0.057, 0.025, 0.022, 0.093);
        leg
          .at(0, 0, 0.133, 0, 0, 0.98)
          .part(oval, 0xff6722, 0, 0, 0.064, 0.017, 0.015, 0.082);
      }
      const claw = b.at(s * 0.182, 0.132, 0.14, s * 0.33, 0, -0.43);
      claw.part(oval, 0xda3412, 0, 0, 0, 0.065, 0.052, 0.078);
      for (const k of sides)
        claw
          .at(k * 0.03, 0, 0.074, -k * 0.22)
          .part(oval, 0xff7122, 0, 0, 0, 0.019, 0.024, 0.068);
    }
  } else {
    const shrimp = b.at(0, 0.107, 0, (i * Math.PI * 2) / 3);
    for (let j = 0; j < 9; j++) {
      const seg = shrimp.at(0.056, 0, 0.126, 0.42 * j - 1.8);
      seg.part(
        oval,
        j % 2 ? 0xffdab6 : 0xfb612a,
        0,
        0,
        0.118,
        0.05,
        0.054 - j * 0.002,
        0.047 - j * 0.002,
      );
      if (j === 0) seg.dome(0x311814, -0.016, 0.047, 0.129, 0.009);
      if (j === 8)
        for (const s of sides)
          seg
            .at(0.06, 0, 0.116, s * 0.6)
            .part(oval, 0xeb4c1b, 0, 0, 0, 0.06, 0.017, 0.026);
    }
    leaf(shrimp, 0.195, 0.073, 0.159);
    if (i === 1) citrus(shrimp, 0, 0.093, 0);
  }
}
function soup(b: Bricks, i: number) {
  const side = b.at(0, 0, 0, 2.094 * i);
  for (let j = -1; j <= 1; j++) {
    const p = side.at(j * 0.079, 0.286, 0.134, 0, -j * 0.28);
    if (i === 0) {
      p.part(oval, 0x83582f, 0, 0.034, 0, 0.066, 0.046, 0.063);
      for (const s of sides)
        p.at(0, 0.074, 0, s * 0.74).part(
          oval,
          cream,
          0,
          0,
          0,
          0.044,
          0.007,
          0.007,
        );
    } else if (i === 1) {
      p.part(slab, j ? cream : 0xff981d, 0, 0.047, 0, 0.072, 0.128, 0.072);
    } else {
      p.part(oval, j ? green : 0x9ebf35, 0, 0.059, 0, 0.064, 0.146, 0.03);
      p.part(oval, 0xf9f5a4, 0, 0.023, 0.017, 0.033, 0.122, 0.023);
    }
    for (let n = 0; n < 4; n++)
      p.dome(0xffbd3c, (n - 2) * 0.02, 0.012, -0.062, 0.014);
  }
  if (i === 1)
    for (let k = -3; k <= 3; k++) {
      const a = side.at(k * 0.015, 0.29, 0.025, 0, k * 0.09);
      a.post(cream, 0, 0.065, 0, 0.007, 0.132);
      a.dome(cream, 0, 0.132, 0, 0.014);
    }
}
function sashimi(b: Bricks, i: number) {
  const row = b.at((i - 1) * 0.153, 0.113, 0, 0.21, 0, 0.34);
  leaf(row, 0, 0, -0.218);
  for (let j = -2; j <= 2; j++) {
    const cut = row.at(0, 0, 0.073 * j, 0, 0, 0.59);
    cut.part(
      slab,
      [0xeb4933, 0xff864b, 0xffdbb0][i],
      0,
      0,
      0,
      0.139,
      0.057,
      0.108,
    );
    for (let n = -1; n <= 1; n++)
      cut.at(n * 0.04, 0.029, 0, 0.41).box(cream, 0, 0, 0, 0.005, 0.002, 0.097);
  }
  if (i === 2) b.dome(0x9ac247, 0.232, 0.088, 0.153, 0.052, 0.056, 0.046);
}

const crystal = new T.MeshPhysicalMaterial({
  color: 0xe6faff,
  transparent: true,
  opacity: 0.24,
  roughness: 0.11,
  depthWrite: false,
  side: T.DoubleSide,
});
function cocktail(root: T.Group, k: keyof typeof cocktails) {
  const cup = group(root, 0, 0.048);
  cup.name = "goblet";
  const w = k === "sunset" ? 0.161 : k === "mint" ? 0.104 : 0.136;
  lathe(cup, crystal, [
    [0, 0],
    [0.107, 0.008],
    [0.02, 0.024],
    [0.014, 0.159],
    [0.096, 0.211],
    [w, 0.37],
    [w, 0.411],
  ]);
  const juice = group(cup, 0, 0.18);
  juice.name = "nectar";
  lathe(
    juice,
    new T.MeshStandardMaterial({ color: cocktails[k], roughness: 0.17 }),
    [
      [0, 0],
      [0.086, 0.034],
      [w * 0.92, 0.179],
      [0, 0.185],
    ],
  );
  for (let i = 0; i < 6; i++)
    ball(
      juice,
      i % 2 ? crystal : 0xffdf9a,
      0.062 * Math.cos(i * 2.4),
      0.179,
      0.062 * Math.sin(i * 2.4),
      i % 2 ? 0.038 : 0.012,
    );
  line(
    cup,
    0x3d5844,
    0.007,
    [0, 0.226, 0],
    [0, 0.44, -0.041],
    [0, 0.53, -0.097],
  );
  const garnish = new Bricks();
  if (k === "berry") {
    for (const s of sides)
      garnish.dome(0xc50d3b, 0.094, 0.397, s * 0.025, 0.032);
  } else citrus(garnish, w, 0.4, 0);
  leaf(garnish, -0.082, 0.371, 0);
  garnish.finish(cup);
}

const templates = new Map<Course, T.Group>();
function prepare(k: Course) {
  if (k === "curry" || k === "cake")
    return platedDish(k === "cake" ? "strawberry" : k);
  const root = new T.Group(),
    china = platedDish("curry").children[0];
  root.add(china);
  if (isGlass(k)) {
    china.scale.set(0.58, 1, 0.58);
    cocktail(root, k);
    return root;
  }
  if (k === "pot") {
    const pot = new Bricks();
    pot.part(pan, 0x20262a, 0, 0.163, 0, 0.289, 0.234, 0.289);
    pot.part(rim, gold, 0, 0.281, 0, 0.289, 0.289, 0.289);
    for (const s of sides)
      pot
        .at(s * 0.29, 0.227, 0, 0, 0, Math.PI / 2)
        .part(rim, 0x242427, 0, 0, 0, 0.079, 0.079, 0.079);
    pot.finish(root);
  }
  for (let i = 0; i < 3; i++) {
    const b = new Bricks(),
      bite = portion(root);
    switch (k) {
      case "steak":
      case "salmon":
        grill(b, i, k === "salmon");
        break;
      case "sashimi":
        sashimi(b, i);
        break;
      case "chicken":
        roast(b, i);
        break;
      case "crab":
      case "shrimp":
        seafood(b, i, k === "crab");
        break;
      case "pot":
        if (i === 2) b.part(pan, 0xb85713, 0, 0.277, 0, 0.274, 0.02, 0.274);
        soup(b, i);
        break;
    }
    b.finish(bite);
  }
  return root;
}
export function serving(k: Course) {
  let dish = templates.get(k);
  if (!dish) {
    dish = prepare(k);
    dish.name = k;
    templates.set(k, dish);
  }
  return dish.clone();
}
// Only instance buffers belong to the copy. Materials and moulds are shared.
export function clearServings(root: T.Group) {
  root.traverse((o) => {
    if (o instanceof T.InstancedMesh) o.dispose();
  });
  root.clear();
}
