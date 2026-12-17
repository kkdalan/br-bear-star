import * as T from "three";
import { seaRoutes } from "./plan";
import { Bricks, walnut, brass, iron, milk, sides } from "../buildings/kit";
import { group } from "../../core/shapes";
import { deckHeight } from "../../vehicles/sailboat/layout";
import { sailboat } from "../../vehicles/sailboat/hull";
import { sign } from "../archipelago/terrain";
import { surfaceHeight } from "./relief";
import type { embark } from "./ferries";

export function harbours(scene: T.Scene) {
  const boats: { boat: T.Group; id: string; home: T.Vector3; yaw: number }[] =
    [];
  for (const route of seaRoutes)
    for (const p of [route.from, route.to]) {
      const dest = p === route.from ? route.to : route.from;
      const [x, z] = p.at,
        dx = (p.sea[0] - x) / 10,
        dz = (p.sea[1] - z) / 10;
      const yaw = Math.atan2(dx, dz);
      const deck = group(scene, x, 0, z);
      deck.rotation.y = yaw;
      const b = new Bricks();
      const tint = route.to.id === "ice" ? 0x235770 : 0xa3412d;
      for (let j = 0; j < 17; j++) {
        const d = j * 0.36 - 1;
        const h = surfaceHeight(x + d * dx, z + d * dz);
        const plank = b.at(0, h - 0.094, d);
        plank.box(
          [walnut, 0xac6b3d, 0xae8152][j % 3],
          0,
          0,
          0,
          5.6,
          0.23,
          0.35,
        );
        for (const s of sides)
          plank.stud(brass, s * 2.23, 0.125, 0, 0.045, 0.01);
      }
      for (const side of sides)
        for (let i = 0; i < 3; i++) {
          const d = i * 2.55 - 0.53;
          b.post(walnut, side * 2.72, -0.28, d, 0.18, 2.38);
          b.post(milk, side * 2.72, 0.78, d, 0.204, 0.12);
          if (i === 2) {
            b.post(iron, side * 2.72, 1.11, d, 0.08, 0.65);
            b.dome(0xffd28c, side * 2.72, 1.55, d, 0.21);
          }
        }
      b.finish(deck);
      sign(
        scene,
        x + dz * 4.5,
        0,
        z - dx * 4.5,
        yaw + Math.PI,
        "往" + dest.name,
        "#365a6d",
      );
      const boat = sailboat(tint);
      boat.position.set(p.sea[0], -0.74, p.sea[1]);
      boat.name = "ferry-" + p.id;
      scene.add(boat);
      boats.push({ boat, id: p.id, home: boat.position.clone(), yaw });
    }
  return (t: number, voyage?: ReturnType<typeof embark>) => {
    for (const { boat, id, home, yaw } of boats) {
      boat.visible = voyage?.to.id !== id;
      if (voyage?.from.id === id) {
        boat.rotation.copy(voyage.rotation);
        boat.position.copy(voyage.position);
        boat.position.y -= deckHeight;
      } else {
        boat.position.copy(home);
        boat.position.y += 0.063 * Math.sin(t * 1.8);
        boat.rotation.set(
          0.015 * Math.sin(t),
          yaw,
          0.039 * Math.cos(t * 1.43),
          "YXZ",
        );
      }
    }
  };
}
