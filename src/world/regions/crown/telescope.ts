import { Bricks, brass, iron, pi, sides, walnut } from "../../buildings/kit";
export function telescope(b: Bricks) {
  b.post(walnut, 0, 0.11, 0, 1.33, 0.24);
  b.post(iron, 0, 1, 0, 0.12, 1.92);
  b.disc(brass, 0, 1.94, 0, 0.26, 0.43);
  const tube = b.at(0, 2.12, 0, 0, 0, pi / 2 - 0.19);
  tube.post(0x316e82, 0, 0, 0, 0.26, 1.77);
  for (const s of sides) tube.post(brass, 0, s * 0.83, 0, 0.32, 0.17);
}
