import { tables, seats } from "./dimensions";
import { Group, Vector3 } from "three";
import { Bricks, brass, milk, sides, walnut, iron } from "./kit";
import type { Style } from "./styles";
import { mealMotion, platedDish, type Dish } from "../../food/plates";
import { shears } from "./goods";
export const seatX = -1.43,
  seatZ = -0.36;
export class SalonChair extends Group {
  name = "salon-chair";
  grip?: Vector3;
  scissors?: Group;
}
export function furniture(b: Bricks, s: Style, room: Group) {
  const salon = s.motif === "salon",
    cafe = s.motif === "kitchen";
  const swivel = salon ? new SalonChair() : undefined;
  if (swivel) {
    swivel.position.set(seatX, 0, seatZ);
    room.add(swivel);
  }
  if (cafe || salon) {
    for (const seat of cafe ? seats : [{ x: seatX, z: seatZ, direction: 1 }]) {
      const chair = swivel
        ? new Bricks()
        : b.at(seat.x, 0, seat.z, seat.direction === 1 ? 0 : Math.PI);
      const base = swivel ? b.at(seatX, 0, seatZ) : chair;
      base.post(iron, 0, 0.09, 0, 0.46, 0.092);
      chair.post(brass, 0, 0.31, 0, 0.125, 0.47);
      chair.box(walnut, 0, 0.556, 0, 1.31, 0.117, 1.12);
      chair.box(s.stripe, 0, 0.643, 0, 1.29, 0.13, 1.1);
      if (swivel) {
        // Leave the centre of the backrest open for tails.
        for (const side of sides) {
          chair.box(s.sash, side * 0.533, 0.973, -0.53, 0.243, 0.717, 0.154);
          chair.box(brass, side * 0.533, 1.285, -0.53, 0.251, 0.038, 0.159);
        }
      } else chair.box(s.sash, 0, 1, -0.53, 1.31, 0.8, 0.15);
      for (const side of sides) {
        chair.box(walnut, side * 0.62, 0.836, 0, 0.075, 0.433, 0.9);
        chair.box(brass, side * 0.62, 1.06, 0, 0.107, 0.045, 0.94);
      }
      if (swivel) chair.finish(swivel);
    }
    if (cafe)
      for (const table of tables) {
        const t = b.at(table.x, 0, table.z);
        t.post(walnut, 0, 0.11, 0, 0.432, 0.15);
        t.post(brass, 0, 0.57, 0, 0.093, 0.94);
        t.post(walnut, 0, 1.033, 0, 0.858, 0.12);
        t.post(milk, 0, 1.104, 0, 0.818, 0.031);
        t.box(s.stripe, 0, 1.125, 0, 1.28, 0.01, 0.65);
      }
  }
  if (!salon) {
    const counter = cafe ? b.at(-0.115, 0, -4.37) : b.at(-1.61, 0, -1.68);
    counter.box(s.sash, 0, 0.545, 0, 2.15, 1.04, 0.75);
    for (let i = -8; i <= 8; i++)
      counter.box(s.trim, i * 0.12, 0.55, 0.38, 0.047, 0.88, 0.044);
    counter.box(brass, 0, 1.043, 0, 2.22, 0.054, 0.809);
    counter.box(walnut, 0, 1.125, 0, 2.3, 0.12, 0.882);
    counter.box(iron, -0.566, 1.28, 0, 0.56, 0.189, 0.454);
    counter.box(brass, -0.566, 1.474, 0, 0.462, 0.21, 0.26);
    counter.box(s.sash, -0.566, 1.478, 0.14, 0.363, 0.138, 0.031);
    counter.post(iron, 0.496, 1.21, 0.131, 0.146, 0.043);
    counter.dome(brass, 0.496, 1.246, 0.131, 0.131, 0.098, 0.131);
    counter.post(brass, 0.496, 1.366, 0.131, 0.034, 0.063);
  }
  return swivel;
}
export function serviceProp(kind?: Dish) {
  const group = new Group();
  if (kind) {
    const food = platedDish(kind);
    food.rotation.x = mealMotion(kind) === "drink" ? 0.09 : 0.6;
    group.add(food);
  } else {
    const b = new Bricks();
    shears(b, 0.43);
    b.finish(group);
  }
  return group;
}
