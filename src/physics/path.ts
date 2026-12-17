import { MathUtils, Vector3 } from "three";
import { obstacles, walkRadius } from "../world/layout";
import { bodyRadius, move, plushSpacing } from "./move";

function clear(a: Vector3, b: Vector3, blockers: typeof obstacles) {
  const dx = b.x - a.x,
    dz = b.z - a.z;
  const lengthSq = dx * dx + dz * dz;
  if (!lengthSq) return true;
  return blockers.every(({ x, z, r }) => {
    const t = MathUtils.clamp(
      ((x - a.x) * dx + (z - a.z) * dz) / lengthSq,
      0,
      1,
    );
    return (
      (a.x + t * dx - x) ** 2 + (a.z + t * dz - z) ** 2 >=
      (r + bodyRadius) ** 2 - 1e-7
    );
  });
}

function walkable(point: Vector3, others: readonly Vector3[]) {
  const p = point.clone();
  move(p, new Vector3(), others);
  return p;
}

// A straight line is usually enough. For blocked clicks, A* searches a small
// visibility graph around the buildings, trunks and stationary plushes. Extra clearance lets the actor turn.
export function pathTo(
  from: Vector3,
  to: Vector3,
  others: readonly Vector3[],
): Vector3[] {
  const blockers = [
    ...obstacles,
    ...others.map(({ x, z }) => ({ x, z, r: plushSpacing - bodyRadius })),
  ];
  const start = walkable(from, others),
    goal = walkable(to, others);
  if (clear(start, goal, blockers)) return [goal];
  const nodes = [start, goal];
  for (const { x, z, r } of blockers) {
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6;
      const radius = r + bodyRadius + 0.2;
      const point = new Vector3(
        x + radius * Math.cos(angle),
        0,
        z + radius * Math.sin(angle),
      );
      if (point.length() <= walkRadius) nodes.push(point);
    }
  }
  const distances = nodes.map(() => Infinity);
  const priority = [...distances];
  const previous = new Map<number, number>();
  const open = new Set([0]);
  distances[0] = priority[0] = 0;
  while (open.size) {
    let current = -1;
    for (const i of open)
      if (current < 0 || priority[i] < priority[current]) current = i;
    if (current === 1) {
      const route = [];
      while (current !== 0) {
        route.push(nodes[current]);
        current = previous.get(current)!;
      }
      return route.reverse();
    }
    open.delete(current);
    const here = nodes[current];
    for (let i = 1; i < nodes.length; i++) {
      const next = nodes[i];
      const distance = distances[current] + here.distanceTo(next);
      if (distance >= distances[i] || !clear(here, next, blockers)) continue;
      distances[i] = distance;
      priority[i] = distance + next.distanceTo(goal);
      previous.set(i, current);
      open.add(i);
    }
  }
  return [];
}
