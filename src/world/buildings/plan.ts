import { trainingBag } from "../regions/honey-bay/plan";
import {
  facing,
  type Shop,
  lot,
  front,
  tables,
  chairOffset,
  staffSpots,
} from "./dimensions";
// Local +Z faces the street. The widest ears span about 1.7 m in the world.
// Keep the usable opening, facade and collision jambs in the same coordinates.
export const shopPlan = {
  widthScale: 1.36,
  heightScale: 1.82,
  depthScale: 1.26,
  doorCenter: 0.9,
  doorScale: 1.82,
  halfWidth: 3.04,
  halfDepth: 2.29,
};
export const doorX = shopPlan.doorCenter * shopPlan.widthScale;
export const opening = 1.127 * shopPlan.doorScale * shopPlan.widthScale;
export const doorHeight = 3.64;
export function shopWalls(shop: Shop) {
  const { x, z, kind } = shop,
    face = facing(shop);
  const parts: { x: number; z: number; r: number }[] = [];
  const { w, back } = lot(kind),
    d = front;
  const wall = (a: number, b: number, u: number, v: number, r = 0.31) => {
    const n = Math.max(1, Math.ceil(Math.hypot(a - u, b - v) / 0.53));
    for (let j = 0; j <= n; j++)
      parts.push({
        x: x + face * (a + ((u - a) * j) / n),
        z: z + face * (b + ((v - b) * j) / n),
        r,
      });
  };
  for (const side of [-1, 1]) wall(w * side, -back, w * side, d);
  wall(-w, -back + 0.17, w, -back + 0.17, 0.48);
  wall(-w, d + 0.13, doorX - opening / 2 - 0.24, d + 0.13);
  wall(doorX + opening / 2 + 0.24, d + 0.13, w, d + 0.13);
  if (kind === "home") {
    wall(-2.43, -3.25, -2.43, -1.5, 0.95);
    if (shop.owner === "bear")
      parts.push({
        x: x + trainingBag.x,
        z: z + trainingBag.z,
        r: trainingBag.r,
      });
    else wall(1.65, -3.18, 3.04, -3.18, 0.53);
    wall(-3, -4.49, 3, -4.49, 0.4);
    return parts;
  }
  if (kind === "kitchen") {
    for (const t of tables) {
      wall(t.x, t.z - chairOffset, t.x, t.z + chairOffset, 0.695);
      wall(t.x, t.z, t.x, t.z, 0.85);
    }
  } else if (kind === "salon") wall(-1.43, -0.36, -1.43, -0.36, 0.65);
  else wall(-2.32, -1.68, -0.92, -1.68, 0.44);
  for (const clerk of staffSpots(kind))
    wall(clerk.x, clerk.z, clerk.x, clerk.z, 0.38);
  if (kind === "kitchen") wall(-0.93, -4.37, 0.72, -4.37, 0.39);
  return parts;
}
