import * as T from "three";
import { Bricks, pi } from "../buildings/kit";
import { disc, ribbon, gold } from "./studio";

const invisible = new T.MeshBasicMaterial({
  visible: false,
  side: T.DoubleSide,
});
export function deck(
  scene: T.Scene,
  targets: T.Mesh[],
  x: number,
  y: number,
  z: number,
  r: number,
) {
  const hit = new T.Mesh(new T.CircleGeometry(r, 48), invisible);
  hit.position.set(x, y, z);
  hit.rotation.x = -pi / 2;
  scene.add(hit);
  targets.push(hit);
}
export function strip(
  scene: T.Scene,
  targets: T.Mesh[],
  x: number,
  y: number,
  z: number,
  length: number,
  width: number,
  yaw: number,
  height = 0,
) {
  const hit = new T.Mesh(
    new T.PlaneGeometry(width, Math.hypot(length, height)),
    invisible,
  );
  hit.position.set(x, y, z);
  hit.rotation.set(-pi / 2 + Math.atan2(height, length), yaw, 0, "YXZ");
  scene.add(hit);
  targets.push(hit);
}
export function dais(b: Bricks, r: number, tint: number, trim = gold) {
  b.part(disc, trim, 0, -0.56, 0, r * 0.99, 0.32, r * 0.99);
  b.part(disc, tint, 0, -0.22, 0, r, 0.44, r);
  for (const d of [r - 0.24, r - 0.54]) ribbon(b, trim, d, 0.007, 0.05, 80);
  for (let j = 0; j < Math.ceil(r * 3) * 2; j++) {
    const a = b.at(0, 0, 0, (j * pi) / Math.ceil(r * 3));
    a.stud(trim, 0, 0.006, r - 0.392, 0.079, 0.044);
    a.box(trim, 0, -0.32, r - 0.015, 0.24, 0.261, 0.12);
  }
}
