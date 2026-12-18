import { heightAt } from "../layout";
import { seaLevel } from "../regions/lagoon/basin";
import { Vector3 } from "three";
import { world } from "../regions";
import { elevation } from "../archipelago/regions";
import type { Passage, Point, Region } from "../regions/types";
import { passages } from "../regions/passages";
import { free, plushSpacing } from "../../physics/move";

// The light column, walking target and takeoff use the same world coordinates.
export function padPosition(p: Passage) {
  const r = world.get(p.from);
  const { x, z } = p.entrance;
  return new Vector3(x + r.x, elevation(r, x, z), z + r.z);
}

// Reserve a row across the trail before looking further afield. Friends arriving
// one at a time can all see the destination without spawning on a departure pad.
export const landingSpacing = plushSpacing + 0.36;
export function findLanding(
  r: Region,
  at: Point,
  others: readonly Vector3[],
  swimming = false,
): Point | undefined {
  const x = r.x + at[0],
    z = r.z + at[1];
  if (swimming) {
    // A rock, a roof or another swimmer can occupy the projected point.
    const clear = (u: number, v: number) =>
      (r.layer === "underwater" || heightAt(u, v) < seaLevel - 0.4) &&
      free(u, v, others);
    if (clear(x, z)) return [x, z];
    for (let radius = 0.4; radius <= 100; radius += 0.4) {
      const count = Math.ceil((2 * Math.PI * radius) / 0.6);
      for (let i = 0; i < count; i++) {
        const angle = (i * 2 * Math.PI) / count;
        const u = x + radius * Math.cos(angle),
          v = z + radius * Math.sin(angle);
        if (clear(u, v)) return [u, v];
      }
    }
    return;
  }
  const gates = passages.filter((p) => p.from === r.id);
  function open(u: number, v: number) {
    return (
      free(u, v, others) &&
      gates.every(
        ({ entrance: e }) =>
          Math.hypot(u - r.x - e.x, v - r.z - e.z) > e.r + 0.15,
      )
    );
  }
  for (const dx of [0, landingSpacing, -landingSpacing])
    if (open(x + dx, z)) return [x + dx, z];
  for (let i = 1; i < 1500; i++) {
    const a = i * 2.4,
      d = Math.sqrt(i) * 0.32;
    const u = x + Math.cos(a) * d,
      v = z + Math.sin(a) * d;
    if (open(u, v)) return [u, v];
  }
}
