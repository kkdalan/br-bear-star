import * as T from "three";
import { Bricks, brass, iron, milk, sides, walnut, finishMould } from "./kit";
import { prop, type Weapon } from "../../items/props";
import { potions } from "../../items/potions";
import { metal } from "../../items/materials";

const enamel = new T.MeshStandardMaterial({ roughness: 0.19, metalness: 0.14 });
const jewel = finishMould(new T.OctahedronGeometry(), enamel);
const jade = 0x24c6bc,
  ruby = 0xdf374d;
// A curved single cutting edge and raised spine for the shop's sabre.
function curve(width: number) {
  const path = new T.Shape();
  path.moveTo(-0.052, 0);
  path.bezierCurveTo(-0.058, 0.42, -0.056, 0.78, 0.192, 1.025);
  path.bezierCurveTo(0.048, 0.735, 0.057 + width, 0.44, 0.057 + width, 0);
  path.closePath();
  return finishMould(
    new T.ExtrudeGeometry(path, {
      depth: 0.026,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 2,
    }),
    metal(0xffffff, 0.38),
  );
}
const blade = curve(0.05),
  spine = curve(0);
function sabre(b: Bricks) {
  b.post(iron, 0, 0.16, 0, 0.046, 0.32);
  for (let j = 0; j < 6; j++)
    b.at(0, 0.04 + 0.046 * j, 0, 0, 0.26).post(ruby, 0, 0, 0, 0.05, 0.026);
  b.dome(brass, 0, 0.014, 0, 0.066);
  b.post(brass, 0, 0.32, 0, 0.16, 0.038, 0.082);
  b.at(0.102, 0.175, 0).stretch(0.69, 1, 0.36).hoop(brass, 0, 0, 0, 0.185);
  b.part(blade, 0xf9fff8, 0, 0.336, -0.02, 1, 1, 1);
  b.part(spine, 0x7899ba, 0, 0.336, -0.006, 1, 1, 1);
  b.part(jewel, ruby, 0, 0.32, 0.087, 0.067, 0.072, 0.041);
}
function axe(b: Bricks) {
  b.post(walnut, 0, 0.61, 0, 0.046, 1.2);
  for (const y of [0.04, 0.32, 0.86, 1.01, 1.22])
    b.post(brass, 0, y, 0, 0.066, 0.046);
  for (let i = 0; i < 5; i++)
    b.post(iron, 0, 0.082 + i * 0.048, 0, 0.052, 0.041);
  b.spire(brass, 0, 1.285, 0, 0.068, 0.143);
  for (const s of sides) {
    const wing = b.at(0, 1.039, 0, s > 0 ? 0 : Math.PI);
    wing.box(iron, 0.104, 0, 0, 0.21, 0.152, 0.082);
    wing.at(0.174, 0, 0, 0, -Math.PI / 2).fan(0xd2edfc, 0, 0, 0, 0.141, 0.056);
    wing.at(0.153, 0, 0, 0, -Math.PI / 2).fan(0x72859b, 0, 0, 0, 0.123, 0.066);
    wing.disc(brass, 0.162, 0, 0.038, 0.029, 0.02);
  }
  b.part(jewel, jade, 0, 1.043, 0.058, 0.073, 0.109, 0.048);
}

export function armory(b: Bricks, room: T.Group, side: number) {
  const sets: (Weapon | "sabre" | "axe")[] =
    side === 0
      ? ["sabre", "axe", "sword"]
      : side < 0
        ? ["sword", "axe", "longSword"]
        : ["sabre", "wand", "bow"];
  for (const y of [1.04, 1.78]) b.box(walnut, 0, y, -0.086, 2.2, 0.079, 0.063);
  for (const [i, id] of sets.entries()) {
    const mount = b.at((i - 1) * 0.704, 0.846, 0.055);
    for (const y of [0.194, 0.934]) {
      const dx = id === "bow" ? (y < 0.5 ? 0.246 : 0.104) : 0;
      mount.disc(brass, dx, y, -0.092, 0.062, 0.103);
      mount.disc(iron, dx, y, -0.04, 0.033, 0.059);
    }
    if (id === "sabre") sabre(mount);
    else if (id === "axe") axe(mount);
    else {
      const weapon = prop(id);
      const socket = mount.mount(room);
      socket.name = "display-" + id;
      const bounds = new T.Box3().setFromObject(weapon);
      const size = bounds.getSize(new T.Vector3());
      const scale = Math.min(
        (id === "bow" ? 0.695 : 0.626) / size.x,
        (id === "sword" ? 1.066 : 1.449) / size.y,
      );
      weapon.scale.setScalar(scale);
      if (id === "bow") weapon.scale.y = 0.73;
      bounds.getCenter(weapon.position).multiply(weapon.scale).negate();
      weapon.position.y += 0.72;
      socket.add(weapon);
    }
  }
}

function chest(p: Bricks, c: number) {
  p.box(walnut, 0, 0.125, 0, 0.433, 0.231, 0.24);
  p.box(c, 0, 0.144, 0.122, 0.399, 0.152, 0.019);
  p.at(0, 0.236, 0, Math.PI / 2).fan(c, 0, 0, 0, 0.12, 0.432);
  for (const s of sides) {
    p.box(brass, s * 0.15, 0.139, 0.136, 0.03, 0.235, 0.022);
    p.at(s * 0.15, 0.236, 0, Math.PI / 2).fan(brass, 0, 0, 0, 0.125, 0.033);
  }
  p.box(brass, 0, 0.23, 0.14, 0.445, 0.024, 0.022);
  p.disc(brass, 0, 0.18, 0.155, 0.057, 0.023);
  p.disc(iron, 0, 0.184, 0.17, 0.018, 0.01);
}
function hourglass(p: Bricks) {
  for (const s of sides) {
    p.post(brass, 0, 0.222 + 0.193 * s, 0, 0.144, 0.051);
    p.post(walnut, s * 0.115, 0.219, 0, 0.013, 0.362);
    p.at(0, 0.222 + 0.08 * s, 0, 0, s < 0 ? 0 : Math.PI).spire(
      0x98ebea,
      0,
      0,
      0,
      0.103,
      0.171,
    );
  }
  p.spire(0xffad30, 0, 0.108, 0.05, 0.082, 0.113);
  p.post(brass, 0, 0.205, 0.038, 0.008, 0.146);
}
function parchment(p: Bricks) {
  for (const s of sides) {
    const roll = p.at(0.068 * s, 0.185, 0, 0, -s * 0.153);
    roll.post(milk, 0, 0, 0, 0.061, 0.313);
    for (const j of sides) roll.post(brass, 0, 0.16 * j, 0, 0.069, 0.027);
    roll.post(ruby, 0, 0, 0, 0.064, 0.055);
    roll.disc(brass, 0, 0, 0.058, 0.036, 0.018);
  }
}
function compass(p: Bricks) {
  p.box(walnut, 0, 0.031, 0, 0.3, 0.061, 0.202);
  p.disc(brass, 0, 0.205, 0, 0.158, 0.079);
  p.disc(iron, 0, 0.205, 0.043, 0.137, 0.022);
  p.hoop(brass, 0, 0.383, 0, 0.042);
  for (let i = 0; i < 8; i++) {
    const mark = p.at(0, 0.205, 0.055, 0, (i * Math.PI) / 4);
    mark.box(milk, 0, 0.106, 0, 0.012, 0.036, 0.012);
  }
  const needle = p.at(0, 0.205, 0.07, 0, -0.615);
  needle.spire(ruby, 0, 0.06, 0, 0.033, 0.126);
  needle.at(0, -0.06, 0, 0, Math.PI).spire(milk, 0, 0, 0, 0.033, 0.126);
  p.disc(brass, 0, 0.205, 0.097, 0.024, 0.024);
}
function crystals(p: Bricks, c: number) {
  p.post(iron, 0, 0.046, 0, 0.152, 0.087);
  p.post(brass, 0, 0.093, 0, 0.15, 0.028);
  for (const s of [-1, 0, 1])
    p.at(s * 0.074, 0.166, 0, 0, -0.4 * s).part(
      jewel,
      s ? c : 0xb7faff,
      0,
      0.046,
      0,
      0.076,
      s ? 0.127 : 0.211,
      0.082,
    );
}
function lamp(p: Bricks) {
  p.hoop(brass, 0, 0.398, 0, 0.063);
  p.post(iron, 0, 0.035, 0, 0.12, 0.066);
  p.post(0xffdb73, 0, 0.175, 0, 0.087, 0.225);
  for (const s of sides) p.post(brass, s * 0.09, 0.172, 0.042, 0.014, 0.237);
  p.spire(iron, 0, 0.31, 0, 0.133, 0.104);
  p.post(brass, 0, 0.265, 0, 0.129, 0.024);
}
const stock = [
  [chest, parchment, compass, chest],
  [compass, hourglass, crystals, lamp],
  [parchment, chest, compass, crystals],
  [crystals, lamp, chest, hourglass],
];
export function itemRow(row: Bricks, room: T.Group, side: number, i: number) {
  if ((side > 0 && i === 2) || (side < 0 && i === 1)) {
    for (const [j, item] of potions.entries()) {
      if (!("model" in item.icon)) continue;
      const bottle = item.icon.model();
      const stand = row.at((j - 2) * 0.428, 0.042, 0).mount(room);
      stand.name = "display-" + item.id;
      bottle.scale.multiplyScalar(0.208);
      bottle.position.y = bottle.scale.y;
      stand.add(bottle);
    }
    return;
  }
  const items = stock[side > 0 ? 2 + i : i / 2];
  for (const [j, draw] of items.entries())
    draw(
      row.at((j - 1.5) * 0.535, 0.04, 0.018),
      [jade, 0xaa72ec, ruby, 0x3177cb][(j + i) % 4],
    );
}
