import { MathUtils, Vector3 } from "three";
import { landmass } from "../world/geography/plan";
import { activeLayer } from "../world/archipelago/regions";
import { activeObstacles, nearObstacles } from "../world/layout";
import { onLand, continuousGround } from "../world/archipelago/regions";
import { bodyRadius, move, plushSpacing } from "./move";

function walkable(point: Vector3, others: readonly Vector3[]) {
  const p = point.clone();
  move(p, new Vector3(), others);
  return p;
}

type Step = { p: Vector3; cost: number; score: number; prev?: Step };

// Search only the reachable part of the metre grid. Shortcuts must lie entirely
// on ground or decking, including shortcuts that straddle two islands.
export function pathTo(
  from: Vector3,
  to: Vector3,
  others: readonly Vector3[],
): Vector3[] {
  const start = walkable(from, others),
    goal = walkable(to, others);
  if (
    !onLand(goal.x, goal.z) ||
    (activeLayer === "surface" &&
      landmass(start.x, start.z) !== landmass(goal.x, goal.z))
  )
    return [];
  function clear(a: Vector3, b: Vector3, pad = 0) {
    const dx = b.x - a.x,
      dz = b.z - a.z,
      len = dx * dx + dz * dz;
    if (len < 1e-12) return true;
    const collides = (x: number, z: number, r: number) => {
      if (
        Math.abs(x - a.x) > Math.abs(dx) + r + pad ||
        Math.abs(z - a.z) > Math.abs(dz) + r + pad
      )
        return false;
      const t = MathUtils.clamp(((x - a.x) * dx + (z - a.z) * dz) / len, 0, 1);
      return (
        (a.x + t * dx - x) ** 2 + (a.z + t * dz - z) ** 2 <
        (r + pad) ** 2 - 1e-7
      );
    };
    for (const o of len <= 4 ? nearObstacles(a.x, a.z) : activeObstacles())
      if (collides(o.x, o.z, o.r + bodyRadius)) return false;
    for (const o of others) if (collides(o.x, o.z, plushSpacing)) return false;
    return continuousGround(a, b);
  }
  if (clear(start, goal)) return [goal];
  const step =
    activeLayer === "surface" && start.distanceTo(goal) > 80 ? 1.15 : 0.65;
  const first: Step = { p: start, cost: 0, score: start.distanceTo(goal) };
  const open = [first],
    best = new Map<number, number>();
  const key = (x: number, z: number) =>
    Math.round(x / step) * 65536 + Math.round(z / step);
  const known = new Set<number>();
  while (open.length && known.size < 82000) {
    let low = 0;
    for (let i = 1; i < open.length; i++)
      if (open[i].score < open[low].score) low = i;
    const here = open[low],
      last = open.pop()!;
    if (low < open.length) open[low] = last;
    const k = key(here.p.x, here.p.z);
    if (known.has(k)) continue;
    known.add(k);
    if (
      (here.p.distanceToSquared(goal) < 16 || known.size % 65 === 0) &&
      clear(here.p, goal)
    ) {
      const chain = [goal];
      for (let node: Step | undefined = here; node; node = node.prev)
        chain.push(node.p);
      const route: Vector3[] = [];
      for (let i = chain.length - 1; i > 0; ) {
        let j = Math.max(0, i - 64);
        while (
          j < i - 1 &&
          !clear(
            chain[i],
            chain[j],
            i === chain.length - 1 || j === 0 ? 0 : 0.045,
          )
        )
          j++;
        route.push(chain[j]);
        i = j;
      }
      return route;
    }
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        if (!i && !j) continue;
        const next = new Vector3(here.p.x + i * step, 0, here.p.z + j * step);
        const id = key(next.x, next.z);
        const cost = here.cost + step * (i * j ? Math.SQRT2 : 1);
        if (
          known.has(id) ||
          cost >= (best.get(id) ?? Infinity) - 1e-6 ||
          !onLand(next.x, next.z)
        )
          continue;
        if (!clear(here.p, next)) continue;
        best.set(id, cost);
        open.push({
          p: next,
          cost,
          score: cost + next.distanceTo(goal) * 1.07,
          prev: here,
        });
      }
  }
  return [];
}
