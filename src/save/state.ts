import { Vector3 } from "three";
import { heightAt, walkRadius } from "../world/layout";
import { move } from "../physics/move";
import type { Actor } from "../characters/controller";
const key = "BrBearCity.island.v1";
export function save(actors: Actor[], active: number) {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({
        active,
        points: actors.map((a) => [a.pos.x, a.pos.z, a.model.root.rotation.y]),
      }),
    );
  } catch {
    /* Storage may be disabled in private windows. */
  }
}
export function restore(actors: Actor[]) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "null");
    if (
      data?.points?.length === 2 &&
      data.points.every(
        (p: number[]) =>
          p.length === 3 &&
          p.every(Number.isFinite) &&
          Math.hypot(p[0], p[1]) <= walkRadius + 0.01,
      )
    ) {
      actors.forEach((a, i) => {
        const [x, z, yaw] = data.points[i];
        a.pos.set(x, 0, z);
        // A previous save may predate the town or windmill.
        move(a.pos, new Vector3(), i === 1 ? actors[0].pos : undefined);
        a.pos.y = heightAt(a.pos.x, a.pos.z);
        a.model.root.rotation.y = yaw;
      });
      return data.active === 1 ? 1 : 0;
    }
  } catch {}
  return 0;
}
