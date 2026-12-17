import type { Footprint } from "../world/regions/types";

// Insert the expanded footprint in every bucket it touches. A short step
// needs one lookup even when it ends on the other side of a bucket boundary.
export function neighbourhood(obstacles: Footprint[]) {
  const grid = new Map<number, Footprint[]>(),
    empty: Footprint[] = [];
  const cell = (x: number) => Math.floor(x / 12);
  for (const o of obstacles) {
    const extent = o.r + 3.3;
    for (let i = cell(o.x - extent); i <= cell(o.x + extent); i++)
      for (let j = cell(o.z - extent); j <= cell(o.z + extent); j++) {
        const key = i * 65536 + j,
          bucket = grid.get(key);
        if (bucket) bucket.push(o);
        else grid.set(key, [o]);
      }
  }
  return (x: number, z: number) => grid.get(cell(x) * 65536 + cell(z)) ?? empty;
}
