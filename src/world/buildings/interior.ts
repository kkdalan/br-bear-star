import { lookingGlass } from "../../render/lookingGlass";
import { dessertGallery } from "./desserts";
import { furniture } from "./furniture";
import { Group, PointLight } from "three";
import { Bricks, milk, brass, sides, walnut, lantern, pi } from "./kit";
import { display } from "./goods";
import { doorX, opening, doorHeight } from "./plan";
import { lot, front, ceiling } from "./dimensions";
import { shopDoor, mat } from "./door";
import { staff } from "./staff";
import type { Style, House } from "./styles";
import { heroLegend } from "./legend";
import { bedroom } from "./homes";
export function interior(style: Style, shop: House) {
  const { label } = shop;
  const shelfOffset = 1.57,
    shelfScale = 1.28;
  const bearHome = shop.kind === "home" && shop.owner === "bear";
  const room = new Group();
  room.name = "shop-interior";
  const b = new Bricks(),
    { w, back } = lot(style.motif);
  const depth = front + back,
    mid = (front - back) / 2;
  b.box(walnut, 0, -0.07, mid, 2 * w, 0.119, depth);
  for (let i = 0; i < 22; i++)
    b.box(
      i % 2 ? 0xdca978 : 0xe6b880,
      0,
      -0.016,
      -back + ((i + 0.5) * depth) / 22,
      2 * w,
      0.057,
      depth / 22 - 0.009,
    );
  const runner = style.motif === "kitchen" ? 2.8 : 4.42;
  for (const [j, c] of [style.sash, 0xffdda4, style.light].entries())
    b.box(
      c,
      0,
      0.016 + j * 0.006,
      mid,
      runner - j * 0.138,
      0.008,
      depth - 2.7 - 0.13 * j,
    );
  b.box(milk, 0, ceiling + 0.09, mid, 2 * w + 0.17, 0.18, depth + 0.22);
  for (let j = 0; j <= 4; j++) {
    const z = mid + ((j - 2) * depth) / 4;
    b.box(style.sash, 0, ceiling + 0.038, z, 2 * w, 0.077, 0.176);
    b.box(brass, 0, ceiling + 0.015, z, 2 * w, 0.033, 0.042);
  }
  b.box(style.wall, 0, ceiling / 2, -back, 2 * w, ceiling, 0.22);
  for (const side of sides) {
    const start = doorX + (side * opening) / 2,
      end = w * side;
    b.box(
      style.wall,
      (start + end) / 2,
      ceiling / 2,
      front + 0.039,
      Math.abs(start - end),
      ceiling,
      0.21,
    );
  }
  b.box(
    style.wall,
    doorX,
    (ceiling + doorHeight) / 2,
    front + 0.039,
    opening,
    ceiling - doorHeight,
    0.21,
  );
  if (shop.kind === "home") {
    for (let i = 0; i < 12; i++) {
      const y = 0.215 + i * 0.39,
        color = i % 2 ? 0xb77847 : 0xc58954;
      b.box(color, 0, y, -back + 0.125, w * 2, 0.378, 0.063);
      for (const k of sides)
        b.box(color, k * (w - 0.119), y, mid, 0.038, 0.378, depth);
    }
    for (const k of sides)
      b.box(
        walnut,
        doorX + (k * opening) / 2,
        1.8,
        front - 0.11,
        0.19,
        3.6,
        0.25,
      );
    b.box(walnut, doorX, 3.68, front - 0.11, opening + 0.46, 0.26, 0.25);
  } else shopDoor(b.at(doorX, 0, front, pi), room, style, label, true);
  mat(b.at(doorX, 0.046, front - 0.86, pi));
  for (const side of sides) {
    const edge = side * w;
    b.box(style.wall, edge, ceiling / 2, mid, 0.23, ceiling, depth + 0.3);
    b.box(style.trim, edge, 0.55, mid, 0.265, 1.1, depth);
    for (const level of [0.147, 1.053, 3.732, ceiling - 0.073])
      b.box(style.sash, edge, level, mid, 0.33, 0.121, depth);
    for (const end of [-back, front]) {
      b.box(style.sash, 0, ceiling - 0.073, end, 2 * w, 0.121, 0.34);
      b.box(
        style.trim,
        side * (w - 0.128),
        ceiling / 2,
        end,
        0.22,
        ceiling,
        0.33,
      );
    }
    for (const j of [-1, 0, 1]) {
      const window = b.at(
        edge - side * (shop.kind === "home" ? 0.246 : 0.125),
        2.439,
        mid + j * depth * 0.29,
        (-side * pi) / 2,
      );
      window.box(style.trim, 0, 0, 0, 1.669, 2.25, 0.114);
      window.glass(0xffefd2, 0, 0, 0.071, 1.524, 2.105);
      for (const k of sides)
        window.box(milk, 0.25 * k, 0, 0.123, 0.054, 2.086, 0.039);
      window.box(milk, 0, 0.348, 0.119, 1.546, 0.064, 0.04);
      window.box(milk, 0, -1.144, 0, 1.789, 0.131, 0.32);
    }
    for (const j of sides) {
      const x = side * w * 0.47,
        z = mid + j * depth * 0.228;
      b.post(brass, x, ceiling + 0.054, z, 0.33, 0.11);
      b.part(lantern, 0xffefb1, x, ceiling + 0.01, z, 0.278, 0.024, 0.278);
    }
    if (shop.kind === "home" && shop.owner !== "dog") continue;
    const shelf = b
      .at(side * shelfOffset, 0, -back + 0.34)
      .stretch(shelfScale, 1, 1.22);

    shelf.box(walnut, 0, 0.38, 0, 2.35, 0.6, 0.41);
    shelf.box(style.sash, 0, 0.385, 0.224, 2.1, 0.43, 0.044);
    shelf.box(style.trim, 0, 1.54, -0.19, 2.35, 1.91, 0.084);
    for (const k of sides) {
      shelf.box(walnut, k * 1.146, 1.61, 0, 0.09, 1.96, 0.429);
      shelf.box(style.trim, k * 0.535, 0.38, 0.257, 0.963, 0.359, 0.031);
      shelf.dome(brass, k * 0.154, 0.39, 0.297, 0.042);
    }
    shelf.box(walnut, 0, 2.56, 0, 2.4, 0.128, 0.519);
    shelf.box(brass, 0, 2.49, 0.24, 2.34, 0.033, 0.043);
    display(shelf, style.motif, room, side, shop.style);
    const lamp = b.at(side * 2.16, 3.08, -back + 0.76);
    lamp.box(brass, 0, 0.138, -0.327, 0.045, 0.043, 0.712);
    lamp.post(brass, 0, 0.048, 0, 0.061, 0.21);
    lamp.part(lantern, 0xffdb8c, 0, -0.106, 0, 0.169, 0.236, 0.169);
  }
  if (shop.kind === "salon")
    lookingGlass(
      b
        .at(0, 1.58, -back + 0.34 + 0.056 * 1.22)
        .stretch(shelfScale, 1, 1)
        .mount(room),
      0.666,
      shelfOffset / shelfScale,
    );
  if (bearHome) heroLegend(room, b, -back);
  if (shop.kind === "home" && shop.owner === "cat")
    dessertGallery(room, b, -back);
  const chair =
    shop.kind === "home"
      ? bedroom(b, style, shop.owner, room)
      : furniture(b, style, room);
  b.finish(room);
  const light = new PointLight(0xffe6ca, 12, 11, 1.45);
  light.position.set(0, ceiling - 0.54, mid + 0.77);
  room.add(light);
  room.userData.greet =
    shop.kind === "home" ? () => {} : staff(room, style, chair);
  room.visible = false;
  return room;
}
