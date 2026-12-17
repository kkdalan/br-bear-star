import { Group } from "three";
import { Bricks, milk, brass, sides, walnut } from "./kit";
import { display } from "./goods";
import { doorX, opening, shopPlan } from "./plan";
import type { Style } from "./styles";

// A low, open dollhouse interior replaces the shell near the doorway.
// Nothing at eye level blocks the camera when approaching from the back.
export function interior(style: Style) {
  const room = new Group();
  room.name = "shop-interior";
  const b = new Bricks(),
    { halfWidth: w, halfDepth: d } = shopPlan;
  for (let j = 0; j < 14; j++) {
    b.box(
      j % 2 ? 0xdca978 : 0xe6b880,
      0,
      -0.028,
      -d + ((j + 0.5) * 2 * d) / 14,
      2 * w,
      0.086,
      (2 * d) / 14 - 0.008,
    );
  }
  b.box(style.sash, 0.22, 0.023, 0, 3.72, 0.016, 2.5);
  b.box(milk, 0.22, 0.034, 0, 3.55, 0.014, 2.35);
  b.box(style.light, 0.22, 0.045, 0, 3.4, 0.014, 2.21);
  b.box(style.wall, 0, 0.93, -d, 2 * w, 1.9, 0.22);
  b.box(style.sash, 0, 1.9, -d, 2 * w, 0.12, 0.32);
  for (const side of sides) {
    b.box(style.wall, side * w, 0.42, 0, 0.23, 0.85, 2 * d);
    b.box(style.sash, side * w, 0.88, 0, 0.3, 0.09, 2 * d);
    const shelf = b.at(side * 1.4, 0, -d + 0.34, 0).stretch(1.13, 1, 1.22);
    shelf.box(walnut, 0, 0.38, 0, 2.35, 0.6, 0.41);
    shelf.box(style.sash, 0, 0.385, 0.224, 2.1, 0.43, 0.044);
    display(shelf, style.motif);
    const start = doorX + (side * opening) / 2,
      end = w * side;
    b.box(
      style.trim,
      (start + end) / 2,
      0.26,
      d,
      Math.abs(end - start),
      0.51,
      0.24,
    );
    b.box(milk, start, 0.61, d, 0.22, 1.22, 0.31);
    b.dome(brass, start, 1.25, d, 0.135);
  }
  b.box(brass, doorX, 0.009, d, opening, 0.025, 0.43);
  b.finish(room);
  room.visible = false;
  return room;
}
