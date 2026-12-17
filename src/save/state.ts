import type { GameClock } from "../environment/clock";
import { Vector3 } from "three";
import { onLand } from "../world/archipelago/regions";
import { heightAt } from "../world/layout";
import { free, move } from "../physics/move";
import type { Exploration } from "../world/exploration";
import type { Actor } from "../characters/controller";

const key = "BrBearCity.island.v2";
const oldKey = "BrBearCity.island.v1";
type Position = [number, number, number];
type Save = {
  active: string;
  points: Record<string, Position>;
  explored?: number[];
  gridRadius?: number;
  minutes?: number;
  watchPinned?: boolean;
};
function valid(p: unknown): p is Position {
  return (
    Array.isArray(p) &&
    p.length === 3 &&
    p.every(Number.isFinite) &&
    onLand(p[0], p[1], 0.01)
  );
}
function read(): Save | undefined {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "null");
    if (
      data?.points &&
      typeof data.points === "object" &&
      !Array.isArray(data.points)
    )
      return data;
    const old = JSON.parse(localStorage.getItem(oldKey) || "null");
    if (Array.isArray(old?.points)) {
      return {
        active: old.active === 1 ? "cat" : "bear",
        points: { bear: old.points[0], cat: old.points[1] },
      };
    }
  } catch {
    /* Local storage may be disabled. */
  }
}
export function hasSave(actors: Actor[]) {
  const data = read();
  return actors.some(({ model }) => valid(data?.points[model.spec.id]));
}
export function save(
  actors: Actor[],
  active: number,
  exploration: Exploration,
  clock: GameClock,
) {
  try {
    const points = { ...read()?.points };
    for (const { pos, model } of actors)
      points[model.spec.id] = [pos.x, pos.z, model.root.rotation.y];
    localStorage.setItem(
      key,
      JSON.stringify({
        active: actors[active].model.spec.id,
        points,
        explored: exploration.progress,
        gridRadius: exploration.gridRadius,
        minutes: clock.minutes,
        watchPinned: clock.pinned,
      }),
    );
  } catch {
    /* The game remains playable without storage. */
  }
}
export function restore(
  actors: Actor[],
  exploration: Exploration,
  clock: GameClock,
) {
  const data = read();
  clock.restore(data?.minutes, data?.watchPinned);
  exploration.restore(data?.explored, data?.gridRadius);
  const placed: Vector3[] = [];
  // Saved actors take precedence over newly added characters, in any roster order.
  for (const saved of [true, false])
    for (const { model, pos } of actors) {
      const point = data?.points[model.spec.id];
      if (valid(point) !== saved) continue;
      if (valid(point)) {
        pos.set(point[0], 0, point[1]);
        model.root.rotation.y = point[2];
      }
      if (!saved) {
        // Keep a little breathing room for long ears when joining an old save.
        for (const friend of placed) {
          const dx = pos.x - friend.x,
            dz = pos.z - friend.z,
            d = Math.hypot(dx, dz);
          if (d < 2.04)
            pos.set(
              friend.x + (d ? dx / d : 1) * 2.08,
              0,
              friend.z + (d ? dz / d : 0) * 2.08,
            );
        }
      }
      move(pos, new Vector3(), placed);
      if (!free(pos.x, pos.z, placed)) {
        // Multiple plushes or scenery may surround a requested spawn point.
        for (let i = 1; i < 24000; i++) {
          const r = 0.36 * Math.sqrt(i),
            a = i * 2.39996;
          const x = pos.x + r * Math.cos(a),
            z = pos.z + r * Math.sin(a);
          if (free(x, z, placed)) {
            pos.set(x, 0, z);
            break;
          }
        }
      }
      pos.y = heightAt(pos.x, pos.z);
      placed.push(pos);
      exploration.visit(pos.x, pos.z);
    }
  return Math.max(
    0,
    actors.findIndex((a) => a.model.spec.id === data?.active),
  );
}
