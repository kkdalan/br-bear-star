import { home } from "./honey-bay";
import { cape } from "./cape";
import { pines } from "./pines";
import { farm } from "./farm";
import { maple } from "./maple";
import { crown } from "./crown";
import { volcano } from "./volcano";
import { glacier } from "./glacier";
import { lagoon } from "./lagoon";
import { reef } from "./reef";
import { heaven } from "./heaven";
import { stars } from "./stars";
import { passages } from "./passages";
import { createWorld } from "./world";
export {
  volcano,
  glacier,
  lagoon,
  reef,
  heaven,
  stars,
  home,
  cape,
  pines,
  farm,
  maple,
  crown,
};
export type { Point, Region } from "./types";

export const world = createWorld(
  [
    home,
    cape,
    pines,
    farm,
    maple,
    crown,
    volcano,
    glacier,
    lagoon,
    reef,
    heaven,
    stars,
  ],
  [
    ["home", "cape"],
    ["home", "pines"],
    ["home", "farm"],
    ["home", "maple"],
    ["pines", "cape"],
    ["pines", "farm"],
    ["cape", "maple"],
    ["maple", "crown"],
    ["pines", "volcano"],
    ["farm", "volcano"],
    ["cape", "glacier"],
    ["maple", "glacier"],
    ["farm", "lagoon"],
    ["home", "lagoon"],
  ],
  passages,
);
export const surface = world.layer("surface");
export const { regions, regionAt } = surface;

export const realms = {
  surface,
  underwater: world.layer("underwater"),
  sky: world.layer("sky"),
  stars: world.layer("stars"),
};
export const worldRegions = Object.values(realms).flatMap(
  (layer) => layer.regions,
);
