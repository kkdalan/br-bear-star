import { Box3, Group, Vector3 } from "three";
import { Bricks, brass, iron, lantern, milk, pi, sides, walnut } from "./kit";
import { front, lot } from "./dimensions";
import { doorX, opening } from "./plan";
import { swingDoor } from "./door";
import { houseCrest } from "./homes";
import type { House, Style } from "./styles";

type Cottage = Extract<House, { kind: "home" }>;
const cedar = 0x91502c,
  heartwood = 0xe3a663;
const timber = {
  bear: [0x874527, 0xa15b31, 0x944e29, 0xb06939],
  dog: [0xcf823b, 0xe59c49, 0xd38b41, 0xe8ac61],
  cat: [0xedb88a, 0xffd3a5, 0xeeb68e, 0xf7c699],
};

function windowFrame(b: Bricks, s: Style, rounded: boolean) {
  if (rounded) {
    b.disc(s.trim, 0, 0, 0, 1.02, 0.19);
    b.disc(milk, 0, 0, 0.1, 0.91, 0.09);
    b.disc(0x668899, 0, 0, 0.16, 0.82, 0.062);
    b.at(0, 0, 0.19, 0, 0, pi / 2).part(
      lantern,
      0xffcb72,
      0,
      0,
      0,
      0.78,
      0.03,
      0.78,
    );
  } else {
    b.box(walnut, 0, 0, 0, 2.04, 1.92, 0.22);
    b.glass(0x7693a1, 0, 0, 0.125, 1.78, 1.61);
    for (const k of sides) {
      b.box(s.trim, k * 0.98, 0, 0.15, 0.15, 1.97, 0.17);
      b.box(s.trim, 0, k * 0.92, 0.16, 2.25, 0.14, 0.21);
    }
  }
  for (const k of sides) {
    b.box(
      milk,
      0,
      0,
      0.219,
      k === 1 ? 0.084 : 1.79,
      k === 1 ? 1.79 : 0.084,
      0.076,
    );
    if (!rounded) b.box(milk, k * 0.53, 0, 0.216, 0.051, 1.62, 0.082);
  }
  b.box(walnut, 0, -1.03, 0.17, 2.28, 0.147, 0.47);
}
function flowerBox(b: Bricks, s: Style) {
  b.box(s.trim, 0, 0, 0, 2.03, 0.36, 0.45);
  for (const y of [-0.12, 0.15]) b.box(milk, 0, y, 0.23, 2.12, 0.053, 0.058);
  for (let i = -3; i <= 3; i++) {
    const f = b.at(i * 0.28, 0.42 + 0.075 * Math.cos(i * 4), 0.05);
    f.post(0x4e8343, 0, -0.14, 0, 0.021, 0.31);
    for (const k of sides)
      f.at(k * 0.1, -0.14, 0, 0, -k * 0.45).dome(
        0x75a74d,
        0,
        0,
        0,
        0.13,
        0.056,
        0.065,
      );
    for (let j = 0; j < 5; j++)
      f.at(0, 0, 0, 0, (j * 2 * pi) / 5).dome(
        i % 2 ? 0xff80aa : milk,
        0,
        0.088,
        0,
        0.068,
        0.081,
        0.069,
      );
    f.dome(0xffb524, 0, 0, 0.06, 0.063);
  }
}
function cabinDoor(b: Bricks, root: Group, s: Style, owner: Cottage["owner"]) {
  const hinges: Group[] = [];
  const half = opening / 2;
  for (const k of sides) {
    const hinge = b.at(k * half, 0, 0).mount(root);
    hinge.name = k < 0 ? "door-left" : "door-right";
    hinges.push(hinge);
    const panel = new Bricks();
    const leaf = panel.at((-k * half) / 2, 0, 0);
    leaf.box(walnut, 0, 1.8, 0, half - 0.018, 3.58, 0.135);
    for (let j = -2; j <= 2; j++)
      leaf.box(
        owner === "bear"
          ? j % 2
            ? cedar
            : 0xa46134
          : j % 2
            ? s.trim
            : s.stripe,
        j * 0.272,
        1.8,
        0.071,
        0.26,
        3.51,
        0.06,
      );
    for (const y of [0.41, 3.28]) {
      leaf.box(walnut, 0, y, 0.12, half - 0.026, 0.17, 0.11);
      leaf.box(iron, k * 0.29, y, 0.184, 0.76, 0.084, 0.045);
      for (const u of sides)
        leaf.disc(brass, k * 0.29 + u * 0.25, y, 0.214, 0.036, 0.046);
    }
    if (owner === "bear")
      leaf
        .at(0, 1.81, 0.114, 0, -k * 0.36)
        .box(walnut, 0, 0, 0, 0.15, 2.92, 0.08);
    else {
      leaf.at(0, 2.58, 0.12, 0, pi / 4).box(milk, 0, 0, 0, 0.665, 0.665, 0.065);
      leaf.at(0, 2.58, 0.16, 0, pi / 4).glass(0x64808e, 0, 0, 0, 0.537, 0.537);
      for (const side of sides)
        leaf.box(
          walnut,
          0,
          2.58,
          0.191,
          side === 1 ? 0.039 : 0.8,
          side === 1 ? 0.8 : 0.039,
          0.047,
        );
    }
    leaf.disc(iron, -k * 0.485, 1.48, 0.16, 0.14, 0.086);
    leaf.dome(brass, -k * 0.485, 1.48, 0.26, 0.098);
    panel.finish(hinge);
    b.box(walnut, k * (half + 0.085), 1.81, 0.1, 0.218, 3.62, 0.45);
    b.box(0x88786a, k * (half + 0.085), 0.26, 0.13, 0.35, 0.5, 0.49);
  }
  b.box(walnut, 0, 3.68, 0.12, opening + 0.71, 0.31, 0.52);
  return swingDoor(hinges);
}

function details(b: Bricks, s: Style, owner: Cottage["owner"]) {
  const bay = b.at(-2.05, 2.17, 0.28);
  windowFrame(bay, s, owner === "cat");
  if (owner === "cat") {
    for (const k of sides) {
      const shutter = bay.at(k * 1.27, 0, 0, k * -0.19);
      shutter.box(s.trim, 0, 0, 0, 0.46, 1.86, 0.09);
      for (let i = -4; i <= 4; i++)
        shutter.box(s.stripe, 0, i * 0.19, 0.071, 0.39, 0.149, 0.079);
    }
    flowerBox(bay.at(0, -1.19, 0.34), s);
  } else if (owner === "dog") {
    const shelf = bay.at(0, -1.59, 0.21);
    shelf.box(walnut, 0, 0, 0, 2.08, 1.08, 0.41);
    for (const k of sides) {
      shelf.box(cedar, 0, k * 0.5, 0.08, 2.15, 0.12, 0.56);
      shelf.box(s.trim, k * 0.98, 0, 0.13, 0.09, 1, 0.46);
      for (let j = -6; j <= 6; j++) {
        const h = 0.28 + 0.09 * Math.sin(j * 7 + k);
        const book = shelf.at(j * 0.14, (k < 0 ? -0.425 : 0.065) + h / 2, 0.23);
        book.box(
          [0xdd6346, 0xf6c054, 0x49857c, 0x6279aa][(j + 6 + k + 1) % 4],
          0,
          0,
          0,
          0.13,
          h,
          0.21,
        );
        book.box(milk, 0, h * 0.22, 0.108, 0.109, 0.021, 0.012);
      }
    }
    shelf.box(cedar, 0, 0, 0.13, 2.04, 0.064, 0.51);
  } else {
    for (let row = 0; row < 3; row++)
      for (let j = 0; j < 6 - row; j++) {
        const log = bay.at(
          (j - (5 - row) / 2) * 0.34,
          -1.92 + row * 0.304,
          0.18 + 0.05 * Math.sin(j * 4 + row),
        );
        log.disc(walnut, 0, 0, 0, 0.177, 0.74);
        log.disc(heartwood, 0, 0, 0.377, 0.145, 0.023);
        log.disc(cedar, 0, 0, 0.393, 0.054, 0.015);
      }
  }
  // Low planting keeps the figure and the door visible from the footpath.
  for (const k of sides) {
    const bush = b.at(k * 3.74, 0, 0.74);
    const foliage =
      owner === "cat" ? 0x588346 : owner === "dog" ? 0x486840 : 0x315b48;
    for (let i = 0; i < 7; i++) {
      const angle = i * 2.4,
        radius = 0.17 + 0.057 * i;
      const sprig = bush.at(
        Math.cos(angle) * radius,
        0.19,
        Math.sin(angle) * radius,
        angle,
      );
      sprig.dome(
        i % 2 ? foliage : 0x779653,
        0,
        0,
        0,
        0.31,
        0.21 + 0.12 * (i % 3),
        0.32,
      );
      if (owner === "cat" || i % 3 === 2) {
        const bud = sprig.at(0, 0.21 + 0.12 * (i % 3), 0.07);
        for (let n = 0; n < 5; n++)
          bud
            .at(0, 0, 0, 0, (n * 2 * pi) / 5)
            .dome(
              owner === "cat" ? 0xff91ac : milk,
              0,
              0.071,
              0,
              0.057,
              0.067,
              0.05,
            );
        bud.dome(brass, 0, 0, 0.04, 0.05);
      }
    }
  }
  const light = b.at(3.27, 2.48, 0.51);
  light.box(iron, 0, 0.46, -0.12, 0.1, 0.09, 0.66);
  light.post(iron, 0, 0.25, 0, 0.04, 0.33);
  light.spire(iron, 0, 0.13, 0, 0.284, 0.21);
  light.part(lantern, 0xffd476, 0, -0.185, 0, 0.19, 0.45, 0.19);
  light.post(iron, 0, -0.43, 0, 0.233, 0.09);
  for (const k of sides)
    light.post(iron, k * 0.164, -0.18, 0.105, 0.023, 0.456);
  // A carved medallion hangs beside the door, clear of the opening.
  const plaque = b.at(3.28, 1.25, 0.35).stretch(0.72, 0.72, 0.72);
  houseCrest(plaque, s, owner);
}

export function cabin(root: Group, house: Cottage, s: Style) {
  const b = new Bricks();
  const { w, back } = lot(house.kind);
  const depth = front + back,
    mid = (front - back) / 2,
    owner = house.owner;
  const palette = timber[owner];
  // Interlocked courses with alternating overhangs and exposed end grain.
  for (let i = 0; i < 12; i++) {
    const y = 0.215 + i * 0.39,
      color = palette[i % 4];
    const end = i % 2 ? 0.42 : 0.32;
    for (const k of sides) {
      b.disc(color, k * w, y, mid, 0.237, depth + 2 * end);
      for (const v of sides) {
        const tip = b.at(k * w, y, mid + v * (depth / 2 + end), v < 0 ? pi : 0);
        tip.disc(heartwood, 0, 0, 0, 0.198, 0.025);
        tip.disc(cedar, 0, 0, 0.017, 0.089, 0.016);
        tip.disc(heartwood, 0, 0, 0.029, 0.053, 0.012);
      }
    }
    const beam = (x: number, z: number, length: number) =>
      b.at(x, y, z, 0, pi / 2).post(color, 0, 0, 0, 0.236, length);
    beam(0, -back, 2 * w + 0.71);
    if (i >= 9) beam(0, front, 2 * w + 0.71);
    else
      for (const k of sides) {
        const jamb = doorX + (k * opening) / 2,
          edge = k * (w + 0.35);
        beam((jamb + edge) / 2, front, Math.abs(jamb - edge));
      }
  }
  const facade = b.at(0, 0, front);
  const swing = cabinDoor(facade.at(doorX, 0, 0), root, s, owner);
  details(facade, s, owner);
  for (const k of sides) {
    for (const z of [-1.72, 1.72])
      windowFrame(
        b
          .at(k * (w + 0.21), 2.21, mid + z, (k * pi) / 2)
          .stretch(0.82, 0.87, 1),
        s,
        false,
      );
    windowFrame(b.at(k * 1.85, 2.23, -back - 0.2, pi), s, false);
  }
  for (let i = -5; i <= 5; i++)
    facade.box(
      i % 2 ? cedar : 0xaa7145,
      doorX + i * 0.354,
      0.022,
      0.96,
      0.344,
      0.068,
      1.89,
    );
  const ridge = owner === "dog" ? -1.14 : 0;
  const rise = owner === "cat" ? 3.38 : owner === "bear" ? 2.69 : 2.24;
  const eave = 4.61;
  for (const k of sides) {
    const end = b.at(0, eave, k === 1 ? front : -back);
    for (let i = 0; i < 18; i++) {
      const t = (i + 0.5) / 18;
      end.box(
        palette[(i + 1) % 4],
        ridge * t,
        rise * t,
        0,
        2 * (w + 0.22) * (1 - t),
        rise / 18 + 0.01,
        0.31,
      );
    }
    end.box(walnut, 0, 0, 0, 2 * w + 0.78, 0.26, 0.55);
    end.box(walnut, ridge, rise * 0.48, 0, 0.19, rise, 0.44);
    const span = w - k * ridge;
    const angle = Math.atan2(rise, span);
    const run = Math.hypot(span, rise) + 0.88;
    const slope = b.at(ridge, eave + rise, mid, 0, -k * angle);
    slope.box(walnut, (k * run) / 2, 0, 0, run, 0.24, depth + 1.7);
    for (let row = 0; row < 12; row++) {
      for (let col = 0; col < 14; col++) {
        const tile = slope.at(
          (k * run * (row + 0.5)) / 12,
          0.17,
          ((col - 6.5) * (depth + 1.72)) / 14,
          0,
          k * 0.093,
        );
        tile.box(
          (row + col * 3) % 5 ? s.roof : s.ridge,
          0,
          0,
          0,
          run / 12 + 0.06,
          0.113,
          (depth + 1.72) / 14 - 0.012,
        );
      }
    }
    for (const z of sides)
      slope.box(
        owner === "cat" ? milk : walnut,
        (k * run) / 2,
        0.022,
        z * (depth / 2 + 0.87),
        run + 0.09,
        0.399,
        0.24,
      );
    slope.box(s.ridge, k * run, 0.063, 0, 0.21, 0.32, depth + 1.99);
  }
  b.disc(s.ridge, ridge, eave + rise + 0.16, mid, 0.211, depth + 2.04);
  const loft = facade
    .at(ridge, eave + rise * 0.35, 0.23)
    .stretch(0.625, 0.625, 0.625);
  windowFrame(loft, s, owner !== "dog");
  if (owner === "bear") {
    const stack = b.at(-2.39, 5.29, -2.72);
    for (let i = 0; i < 9; i++)
      for (const k of sides)
        stack.box(
          i % 2 ? 0x847069 : 0x9c8773,
          k * 0.29,
          i * 0.31,
          0,
          0.566,
          0.299,
          1.06,
        );
    stack.box(0x55413b, 0, 2.71, 0, 1.4, 0.27, 1.27);
    stack.box(iron, 0, 2.85, 0, 0.86, 0.05, 0.74);
  }
  b.finish(root);
  root.updateMatrix();
  const volumes = [
    new Box3(
      new Vector3(-w - 0.43, 0, -back - 0.42),
      new Vector3(w + 0.43, eave + 0.28, front + 0.5),
    ),
    new Box3(
      new Vector3(-w - 0.74, eave - 0.48, -back - 0.91),
      new Vector3(w + 0.74, eave + rise + 0.4, front + 0.91),
    ),
  ].map((v) => v.applyMatrix4(root.matrix));
  return { volumes, swing, updateTime: undefined };
}
