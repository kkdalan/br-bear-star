import { lookingGlass } from "../../render/lookingGlass";
import type { Group } from "three";
import { fashionRail } from "./fashion";
import { armory, itemRow } from "./stock";
import { Bricks, brass, iron, milk, porcelain, sides, walnut } from "./kit";
import type { Style } from "./styles";
type Kind = Style["motif"];
const colors = [0xec6569, 0x4599ce, 0x69be92, 0xe1a34a, 0x9570b7];
function bottle(b: Bricks, c: number) {
  b.dome(c, 0, 0.157, 0, 0.143, 0.158, 0.133);
  b.post(c, 0, 0.31, 0, 0.062, 0.13);
  b.post(brass, 0, 0.36, 0, 0.082, 0.035);
  b.post(walnut, 0, 0.393, 0, 0.055, 0.05);
  b.disc(milk, 0, 0.16, 0.127, 0.081, 0.018);
  for (const s of sides)
    b.box(c, 0, 0.16, 0.14, s > 0 ? 0.111 : 0.031, s > 0 ? 0.031 : 0.111, 0.01);
  b.dome(0xffffff, -0.066, 0.244, 0.082, 0.023);
}
function sword(b: Bricks) {
  b.box(iron, 0, 0.18, 0, 0.075, 0.32, 0.064);
  for (let j = 0; j < 5; j++)
    b.post(brass, 0, 0.042 + j * 0.053, 0, 0.046, 0.016);
  b.box(brass, 0, 0.316, 0, 0.39, 0.059, 0.08);
  b.disc(0x43c9cb, 0, 0.32, 0.055, 0.059, 0.04);
  b.box(0xc3e2ee, 0, 0.75, 0, 0.143, 0.8, 0.046);
  b.box(milk, -0.05, 0.75, 0.026, 0.02, 0.79, 0.006);
  b.spire(0xc3e2ee, 0, 1.21, 0, 0.081, 0.15);
}
function shirt(b: Bricks, c: number) {
  b.hoop(brass, 0, 0.64, 0, 0.047);
  for (const s of sides)
    b.at(s * 0.21, 0.427, 0, 0, s * 0.56).box(c, 0, 0, 0, 0.149, 0.272, 0.2);
  b.box(c, 0, 0.28, 0, 0.376, 0.54, 0.203);
  b.box(milk, 0, 0.051, 0, 0.383, 0.035, 0.21);
  b.dome(milk, 0, 0.544, 0, 0.113, 0.033, 0.109);
  for (let j = 0; j < 3; j++)
    b.disc(brass, 0, 0.431 - 0.089 * j, 0.108, 0.019, 0.018);
}
export function shears(b: Bricks, angle: number) {
  for (const s of sides) {
    const blade = b.at(0, 0, 0, 0, s * angle);
    blade.hoop(brass, 0, -0.167, 0, 0.075);
    blade.box(iron, 0, -0.045, 0, 0.032, 0.134, 0.03);
    blade.box(0xe1efff, 0, 0.135, 0, 0.047, 0.27, 0.024);
  }
  b.disc(brass, 0, 0, 0.025, 0.04, 0.04);
}
function cup(b: Bricks, c: number) {
  b.post(milk, 0, 0.019, 0, 0.179, 0.033);
  b.post(c, 0, 0.136, 0, 0.121, 0.196);
  b.post(walnut, 0, 0.237, 0, 0.098, 0.008);
  b.hoop(c, 0.135, 0.132, 0, 0.077);
}
import { cakes } from "../../food/specials";
export function display(
  b: Bricks,
  k: Kind,
  parent: Group,
  side = 0,
  style?: string,
) {
  if (k === "salon") {
    b.disc(brass, 0, 1.58, 0, 0.72, 0.08);
    if (!side) lookingGlass(b.at(0, 1.58, 0.056).mount(parent), 0.666);
    for (const s of sides)
      for (let j = 0; j < 4; j++)
        b.dome(0xffedbf, 0.84 * s, 1.08 + j * 0.32, 0.05, 0.079);
  }
  if (k === "weapon") armory(b, parent, side);
  if (k === "fashion") fashionRail(b, parent, side);
  for (let i = 0; i < 3; i++) {
    if (i && ["weapon", "fashion", "salon"].includes(k)) break;
    const row = b.at(0, 0.74 + 0.58 * i, 0);
    row.box(walnut, 0, 0, 0, 2.25, 0.078, 0.42);
    row.box(brass, 0, 0, 0.21, 2.25, 0.02, 0.019);
    if (k === "item") {
      // Batch the distant shop-window minis with the facade.
      if (!side && i === 2) {
        for (const [j, color] of [
          0xd62642, 0xf44265, 0x237de9, 0x2d64b0, 0x24be73,
        ].entries()) {
          const size = j < 4 && j % 2 === 0 ? 0.79 : 1;
          bottle(
            row.at((j - 2) * 0.423, 0.04, 0.012).stretch(size, size, size),
            color,
          );
        }
      } else itemRow(row, parent, side || 1, i);
      continue;
    }
    for (let j = -2; j <= 2; j++) {
      const p = row.at(j * 0.422, 0.04, 0.02);
      const c = colors[(i + j + 2) % 5];
      if (k === "salon") {
        if (j === 0) shears(p.at(0, 0.19, 0).stretch(0.68, 0.68, 0.68), 0.48);
        else {
          p.post(c, 0, 0.153, 0, 0.104, 0.292);
          p.post(milk, 0, 0.338, 0, 0.048, 0.091);
          p.box(brass, 0.041, 0.395, 0, 0.138, 0.03, 0.045);
          p.box(milk, 0, 0.142, 0.101, 0.129, 0.086, 0.015);
        }
      }
      if (k === "book") {
        for (const n of [-1, 0, 1]) {
          const h = 0.31 + 0.034 * ((j + i + n + 3) % 5);
          const book = p.at(n * 0.133, 0, 0);
          book.box(
            colors[(j + 2 * i + n + 3) % 5],
            0,
            h / 2,
            0,
            0.124,
            h,
            0.26,
          );
          for (const level of [0.055, h - 0.054])
            book.box(brass, 0, level, 0.134, 0.119, 0.022, 0.014);
        }
      }
      if (k === "kitchen") {
        if (style === "crispy") {
          p.post(milk, 0, 0.113, 0, 0.158, 0.225);
          for (const h of [0.06, 0.177]) p.post(0xbd3624, 0, h, 0, 0.162, 0.05);
          for (const k of sides) {
            const leg = p.at(k * 0.063, 0.26, 0, 0, -k * 0.36);
            leg.post(milk, 0, 0.093, 0, 0.023, 0.184);
            leg.dome(0xd77921, 0, 0.022, 0, 0.081, 0.111, 0.076);
            leg.dome(milk, 0, 0.187, 0, 0.04, 0.029, 0.03);
          }
        } else if (style === "latte" && i !== 1) {
          const [base, cream, topping] = Object.values(cakes)[j + 2];
          p.post(base, 0, 0.104, 0, 0.164, 0.208);
          for (const h of [0.098, 0.208]) p.post(cream, 0, h, 0, 0.166, 0.045);
          for (const k of [-1, 0, 1])
            p.dome(topping, k * 0.079, 0.264, 0, 0.042, 0.056, 0.042);
        } else cup(p, c);
      }
    }
  }
}
export function badge(b: Bricks, k: Kind) {
  if (k === "salon") shears(b, 0.45);
  if (k === "fashion")
    shirt(b.at(0, -0.267, 0).stretch(0.84, 0.84, 0.84), colors[0]);
  if (k === "item")
    bottle(b.at(0, -0.235, 0).stretch(1.24, 1.24, 1.24), colors[1]);
  if (k === "weapon")
    for (const s of sides)
      sword(
        b
          .at(0, 0, 0, 0, s * 0.64)
          .stretch(0.45, 0.45, 0.45)
          .at(0, -0.65, 0),
      );
  if (k === "book")
    for (const s of sides)
      b.at(s * 0.125, 0, 0, 0, s * 0.18).box(milk, 0, 0, 0, 0.239, 0.34, 0.06);
  if (k === "kitchen") cup(b.at(0, -0.156, 0).stretch(1.4, 1.4, 1.4), milk);
}
