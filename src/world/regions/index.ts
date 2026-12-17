import { home } from "./honey-bay";
import { cape } from "./cape";
import { pines } from "./pines";
import { farm } from "./farm";
import { maple } from "./maple";
import { crown } from "./crown";
import { createWorld } from "./world";
export { home, cape, pines, farm, maple, crown };
export type { Point, Region } from "./types";

export const world = createWorld(
  [home, cape, pines, farm, maple, crown],
  [
    ["home", "cape"],
    ["home", "pines"],
    ["home", "farm"],
    ["home", "maple"],
    ["pines", "cape"],
    ["pines", "farm"],
    ["cape", "maple"],
    ["maple", "crown"],
  ],
);
export const surface = world.layer("surface");
export const { regions, regionAt } = surface;
