import * as T from "three";
import { skyline } from "./turrets";
import { fountainWater } from "./fountain";
import { group } from "../../../core/shapes";
import {
  Bricks,
  finishMould,
  brass,
  milk,
  pi,
  sides,
  walnut,
} from "../../buildings/kit";
import type { Region } from "../types";

const limestone = 0xb7ac9a,
  shade = 0xb6a297,
  cap = 0xf0e8d8,
  slate = 0x304775,
  lapis = 0x283b53,
  dark = 0x243556,
  blue = 0xb38a53,
  scarlet = 0xb5344c;
const arch = new T.Shape();
arch.moveTo(-0.5, 0);
arch.lineTo(-0.5, 0.59);
arch.quadraticCurveTo(-0.5, 0.82, 0, 1);
arch.quadraticCurveTo(0.5, 0.82, 0.5, 0.59);
arch.lineTo(0.5, 0);
arch.closePath();
const gothic = new T.ExtrudeGeometry(arch, {
  depth: 1,
  bevelEnabled: false,
  curveSegments: 9,
});
const stainedGlass = finishMould(
  gothic.clone(),
  new T.MeshStandardMaterial({
    color: 0x985834,
    emissive: 0xf89437,
    emissiveIntensity: 0.65,
    roughness: 0.21,
  }),
);
const gable = new T.ConeGeometry(1, 1, 4);
const needle = new T.ConeGeometry(1, 1, 10);
const octagon = new T.CylinderGeometry(1, 1, 1, 12, 1, false, pi / 12);
import { pennant } from "../../../render/cloth";

const flag = pennant(true);
const banner = finishMould(flag.g, flag.fabric);

function lancet(b: Bricks, w: number, h: number) {
  b.part(gothic, cap, 0, -0.12, 0, w + 0.31, h + 0.29, 0.115);
  b.part(gothic, dark, 0, 0, 0.12, w, h, 0.042);
  b.part(stainedGlass, blue, 0, 0.09, 0.17, w * 0.79, h * 0.87, 0.025);
  b.box(milk, 0, h * 0.38, 0.21, 0.058, h * 0.76, 0.06);
  b.box(milk, 0, h * 0.52, 0.21, w * 0.92, 0.064, 0.064);
  for (const side of sides) {
    b.at(side * w * 0.112, h * 0.68, 0.216, 0, side * 0.6).box(
      brass,
      0,
      0,
      0,
      0.034,
      h * 0.36,
      0.03,
    );
    b.box(lapis, side * w * 0.24, h * 0.29, 0.21, 0.028, h * 0.42, 0.04);
    b.disc(scarlet, side * w * 0.24, h * 0.52, 0.252, 0.055, 0.021);
  }
  b.disc(brass, 0, h * 0.73, 0.22, 0.11, 0.04);
  b.box(cream, 0, -0.125, 0.11, w + 0.47, 0.16, 0.39);
}
const cream = 0xffefcf;
function pin(b: Bricks, y: number, r: number, h: number, flag = false) {
  b.part(octagon, shade, 0, y, 0, r * 1.02, 0.27, r * 1.02);
  b.post(brass, 0, y + 0.15, 0, r * 0.985, 0.13);
  b.part(needle, lapis, 0, y + h / 2 + 0.18, 0, r, h, r);
  for (let i = 0; i < 4; i++) {
    const k = i / 5;
    b.post(
      i === 0 ? dark : slate,
      0,
      y + 0.17 + h * k,
      0,
      r * (1 - k) + 0.05,
      0.112,
    );
  }
  if (r > 1)
    for (let i = 0; i < 10; i++) {
      const rib = b
        .at(0, y + 0.18, 0, (i * pi) / 5)
        .at(0, h * 0.5, r * 0.5, 0, 0, -Math.atan2(r, h));
      rib.box(slate, 0, 0, 0, 0.069, Math.hypot(r, h), 0.088);
    }
  b.dome(brass, 0, y + h + 0.15, 0, 0.15);
  b.post(brass, 0, y + h + 0.69, 0, 0.045, 1.23);
  if (flag) b.part(banner, scarlet, 0, y + h + 0.53, 0, 1.75, 0.77, 1);
  b.dome(brass, 0, y + h + 1.34, 0, 0.095);
}
function turret(b: Bricks, r: number, h: number, roof: number) {
  b.part(octagon, limestone, 0, h / 2, 0, r, h, r);
  for (const y of [0.18, 0.53, h * 0.44, h - 1, h - 0.22]) {
    b.part(
      octagon,
      y === 0.53 ? shade : cap,
      0,
      y,
      0,
      r + 0.115,
      0.23,
      r + 0.115,
    );
  }
  for (let i = 0; i < 6; i++) {
    const side = b.at(0, 0, 0, (i * pi) / 3);
    lancet(side.at(0, h * 0.52, r * 0.953), r * 0.48, h * 0.28);
    for (const angle of [0, pi / 6]) {
      const facet = side.at(0, 0, 0, angle);
      const rows = Math.floor((h * 0.44 - 0.8) / 0.48);
      for (let j = 0; j < rows; j++) {
        const color = [0xded2bc, 0xd9cbb5, 0xd4c6b4, 0xe7dbc9][(i + j * 3) % 4];
        facet.box(
          color,
          0,
          0.89 + j * 0.48,
          r * 0.965,
          0.514 * r,
          0.457,
          0.064,
        );
      }
    }
    side.box(shade, 0, 0.72, r * 0.965, r * 0.56, 0.21, 0.11);
    for (const k of [-1, 1])
      side.box(cap, k * 0.41 * r, h - 0.61, r * 0.925, 0.2, 0.64, 0.27);
  }
  pin(b, h, r * 1.22, roof, true);
}
function roseWindow(b: Bricks) {
  b.disc(cap, 0, 0, 0, 2.03, 0.19);
  b.disc(dark, 0, 0, 0.13, 1.83, 0.15);
  for (let i = 0; i < 12; i++) {
    const tile = b.at(0, 0, 0.26, 0, (i * pi) / 6);
    tile.dome(i % 2 ? 0x79bacc : 0xbb84a7, 0, 1.18, 0, 0.206, 0.467, 0.079);
    tile.box(milk, 0, 0.91, 0.065, 0.076, 1.72, 0.083);
    tile.disc(brass, 0, 1.69, 0.11, 0.091, 0.09);
  }
  b.disc(brass, 0, 0, 0.35, 0.55, 0.12);
  b.disc(0x7caac7, 0, 0, 0.45, 0.398, 0.11);
  b.dome(milk, 0, 0, 0.53, 0.186);
}
export function lancetWindow(b: Bricks) {
  lancet(b, 1.38, 3.6);
}
function hall(b: Bricks) {
  b.box(shade, 0, -10, -9, 19.2, 20.5, 16.8);
  b.box(limestone, 0, 5.3, -9, 19.2, 10.6, 16.8);
  for (let j = 0; j < 18; j++)
    b.box(
      j === 0 ? cap : slate,
      0,
      10.65 + j * 0.233,
      -9,
      20.2 - j * 0.84,
      0.29,
      17.72 - j * 0.86,
    );
  for (const s of sides) {
    for (const y of [0.22, 4.96, 10.18])
      b.box(cap, 0, y, -9, 19.74, 0.34, 17.19);
    turret(b.at(s * 8.29, 0, -15.9), 1.9, 14.82, 8.21);
    for (const x of [1.67, 4.96])
      for (const y of [1, 5.67]) lancet(b.at(x * s, y, -17.42, pi), 1.24, 3.62);
    for (let j = 0; j < 5; j++) {
      const side = b.at(s * 9.62, 0, -2.27 - j * 2.93, (s * pi) / 2);
      side.box(milk, -1.46, 5.23, 0, 0.33, 10.6, 0.65);
      for (const y of [1, 5.67]) lancet(side.at(0, y, 0), 1.24, 3.66);
      pin(side, 10.59, 0.32, 2.39);
    }
  }

  b.box(0xcabdaa, 0, 5.68, 0, 12.4, 11.36, 4.5);
  for (const sign of sides) {
    const f = b.at(0, 0, 2.25 * sign, sign < 0 ? pi : 0);
    for (const y of [0.36, 4.92, 10.98, 11.33])
      f.box(cap, 0, y, 0, 12.77, 0.27, 0.53);
    for (const x of [-5.15, 5.15]) {
      for (const y of [1.25, 5.82]) lancet(f.at(x, y, 0), 0.97, 3.29);
    }
    for (const x of [-6.12, -4.33, 4.33, 6.12]) {
      f.box(milk, x, 5.74, 0.22, 0.39, 11.58, 0.59);
      f.box(shade, x, 1.99, 0.37, 0.64, 3.98, 0.75);
      f.at(x, 4.55, 0.36, 0, 0, -0.39).box(cap, 0, 0, 0, 0.58, 1.8, 0.58);
      pin(f.at(x, 0, 0.23), 11.38, 0.47, 2.44);
    }
    const door = f.stretch(1.85, 1.04, 1);
    door.part(gothic, cap, 0, 0, 0, 4.33, 5.95, 0.25);
    door.part(gothic, dark, 0, 0, 0.27, 3.85, 5.56, 0.16);
    door.part(gothic, walnut, 0, 0, 0.44, 3.45, 5.24, 0.11);
    for (let k = -4; k <= 4; k++)
      door.box(0x9c5b40, k * 0.37, 1.79, 0.567, 0.345, 3.58, 0.05);
    for (const k of sides) {
      for (const y of [0.62, 2.94])
        door.box(dark, k * 0.86, y, 0.62, 1.59, 0.153, 0.088);
      door.hoop(brass, 0.33 * k, 1.7, 0.66, 0.156);
    }
    roseWindow(f.at(0, 8.25, 0.27));
  }
  for (const k of sides) {
    b.at(0, 13.02, k * 1.24, 0, 0, k * 0.96).box(
      slate,
      0,
      0,
      0,
      13.15,
      0.42,
      4.44,
    );
    b.box(brass, 0, 11.51, k * 2.53, 13.2, 0.153, 0.18);
    turret(b.at(7.16 * k, 0, 0), 1.91, 12.35, 6.44);
  }
  b.box(dark, 0, 14.8, 0, 13.25, 0.42, 0.38);
  // Raise the rear keep and stair turrets from the existing roof footprint.
  // The gate and the playable courtyard below retain their clearances.
  turret(b.at(0, 10.6, 0), 2.24, 12.8, 10.8);
  for (const s of sides) {
    const h = s > 0 ? 9.4 : 6.9;
    const wing = b.at(s * 3.88, 10.9, -0.85);
    turret(wing, 1.43, h, s > 0 ? 6.98 : 5.32);
    for (let i = 0; i < 4; i++) {
      const balcony = wing.at(0, h - 0.39, 0, (i * pi) / 2);
      balcony.box(shade, 0, 0, 1.38, 1.24, 0.16, 0.38);
      for (let j = -2; j <= 2; j++)
        balcony.box(cap, j * 0.235, 0.34, 1.53, 0.083, 0.59, 0.09);
      balcony.box(brass, 0, 0.66, 1.53, 1.18, 0.07, 0.075);
    }
    for (let j = 0; j < 3; j++) {
      const dormer = b.at(s * (1.5 + 1.57 * j), 11.69, 2.01);
      dormer.box(limestone, 0, 0.65, 0, 1.11, 1.32, 0.85);
      lancet(dormer.at(0, 0.18, 0.436), 0.56, 0.89);
      dormer.part(gable, slate, 0, 1.88, 0, 1.04, 1.26, 1.04);
    }
  }
}
// Stagger the mortar joints and cap the exposed courses with studded plates.
function masonry(b: Bricks, width: number, depth: number, rows: number) {
  const tones = [0xd6c6b1, 0xe7dcc8, 0xd1c1ab, 0xddcdb8, 0xcabda9];
  for (const side of sides) {
    const f = b.at(0, 0, side * depth, side < 0 ? pi : 0);
    const unit = width / Math.round(width / 0.86);
    for (let row = 0; row < rows; row++) {
      const shift = (row % 2) * unit * 0.5;
      for (let i = 0; i < Math.round(width / unit) + (row % 2); i++) {
        const left = Math.max(0, i * unit - shift),
          right = Math.min(width, (i + 1) * unit - shift);
        f.box(
          tones[(row * 2 + i * 3 + i * row) % 5],
          (left + right - width) / 2,
          0.235 + row * 0.462,
          0.014,
          right - left - 0.021,
          0.445,
          0.078,
        );
      }
    }
  }
}
function gate(b: Bricks) {
  for (const sign of sides) {
    turret(b.at(sign * 4.35, 0, 0), 1.68, 7.06, 4.15);
    b.box(limestone, sign * 6.85, 1.96, 0, 2.35, 3.93, 1.34);
    masonry(b.at(sign * 6.85, 0, 0), 2.35, 0.67, 8);
    b.box(cap, sign * 6.85, 4, 0, 2.53, 0.28, 1.56);
    for (let i = 0; i < 4; i++)
      b.box(milk, sign * (5.91 + i * 0.63), 4.39, 0, 0.42, 0.58, 1.26);
    // Two radiused rows of voussoirs leave a clear pointed arch underneath.
    for (let i = 0; i < 10; i++) {
      const a = (i + 0.5) * 0.109;
      const frame = b.at(
        sign * (6.25 * Math.cos(a) - 3.31),
        3.18 + 3.36 * Math.sin(a),
        0,
        0,
        sign * (Math.PI / 2 + Math.atan(1.86 * Math.tan(a))),
      );
      frame.box(i % 2 ? cap : limestone, 0, 0, 0, 0.68, 0.54, 1.6);
    }
    b.box(shade, sign * 2.86, 1.7, 0, 0.34, 3.4, 1.61);
    b.box(cream, sign * 2.86, 3.28, 0, 0.48, 0.27, 1.83);
  }
  b.box(cream, 0, 6.32, 0, 6.38, 0.69, 1.59);
  b.box(shade, 0, 6.74, 0, 6.62, 0.22, 1.92);
  for (let k = -4; k <= 4; k++)
    b.box(milk, k * 0.67, 7.06, 0, 0.37, 0.54, 1.22);
  for (let i = -4; i <= 4; i++)
    for (const side of sides)
      b.stud(cream, i * 0.67, 7.34, 0.34 * side, 0.104, 0.075);
  b.disc(brass, 0, 6.21, 0.92, 0.49, 0.17);
  b.disc(scarlet, 0, 6.21, 1.04, 0.39, 0.12);
  b.at(0, 6.21, 1.12, 0, pi / 4).box(milk, 0, 0, 0, 0.32, 0.32, 0.09);
}
function curtain(b: Bricks) {
  b.box(limestone, 0, 2.06, 0, 14.44, 4.12, 1.38);
  masonry(b, 14.44, 0.69, 9);
  for (const y of [0.31, 3.88, 4.27]) b.box(cap, 0, y, 0, 14.7, 0.23, 1.64);
  for (let i = -8; i <= 8; i++) {
    b.box(i % 2 ? cream : cap, i * 0.85, 4.64, 0, 0.52, 0.68, 1.39);
    for (const z of sides) b.stud(cream, i * 0.85, 4.98, z * 0.38, 0.134, 0.11);
    if (i % 3 === 0) {
      b.box(shade, i * 0.85, 2.14, 0, 0.48, 4.13, 1.69);
      b.box(slate, i * 0.85, 2.53, 0.86, 0.12, 0.93, 0.05);
    }
  }
}
export function palace(
  scene: T.Scene,
  crown: Region,
  heightAt: (x: number, z: number) => number,
) {
  function part(
    name: string,
    x: number,
    z: number,
    build: (b: Bricks) => void,
    yaw = -pi / 2,
  ) {
    const g = group(
      scene,
      crown.x + x,
      heightAt(crown.x, crown.z),
      crown.z + z,
    );
    g.name = name;
    g.rotation.y = yaw;
    const b = new Bricks();
    build(b);
    b.finish(g);
    g.updateMatrixWorld(true);
    g.userData.occluder = {
      sightline: true,
      volumes: [new T.Box3().setFromObject(g)],
    };
    return g;
  }
  skyline(scene, crown, heightAt);
  part("royal-hall", 5.7, 0, hall);
  part("star-gate", -9, 0, (b) => gate(b.stretch(1.18, 1.18, 1)));
  for (const s of sides)
    part("battlements", -1.4, s * 8.6, curtain, s < 0 ? pi : 0);
  const fountain = part("palace-fountain", -1, 0, (b) => {
    b.post(shade, 0, 0.22, 0, 1.51, 0.41);
    b.post(cap, 0, 0.48, 0, 1.53, 0.21);
    b.post(0x62cedb, 0, 0.598, 0, 1.38, 0.035);
    b.post(cream, 0, 1, 0, 0.27, 1.34);
    b.post(milk, 0, 1.68, 0, 0.81, 0.17);
    b.post(0x62cedb, 0, 1.78, 0, 0.72, 0.07);
    b.dome(brass, 0, 1.96, 0, 0.28);
  });
  fountainWater(fountain);
}
