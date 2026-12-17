import * as T from "three";
import { flexible } from "./weather";

// Unit-width cloth pinned on the left. Duplicate neither the pole attachment
// nor the tip: the grid folds through the wind continuously.
export function pennant(forked: boolean) {
  const g = new T.PlaneGeometry(1, 1, 16, 6);
  const p = g.attributes.position;
  if (forked)
    for (let i = 0; i < p.count; i++) {
      const t = p.getX(i) + 0.5,
        y = p.getY(i);
      p.setXYZ(i, t * (1 - 0.3 * (1 - 2 * Math.abs(y))), y + 0.5, 0);
    }
  const fabric = flexible(
    new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.9 }),
    "uv.x*length(plant[0].xyz)*(.19+.42*sin(seconds*4.78-uv.x*6.+uv.y*.6))",
    "pennant",
  );
  return { g, fabric };
}
export function sails() {
  const g = new T.PlaneGeometry(1, 1, 12, 18);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) + 0.5,
      t = p.getY(i) + 0.5;
    p.setXYZ(
      i,
      Math.sin(Math.PI * u) * (0.31 - 0.29 * t) + 0.065 * u,
      t,
      u * (1 - t * 0.974),
    );
  }
  g.computeVertexNormals();
  const fabric = flexible(
    new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.95 }),
    "uv.x*(1.-.89*uv.y)*(.16+.12*sin(seconds*3.31+uv.y*4.5))",
    "sails",
  );
  return { g, fabric };
}
