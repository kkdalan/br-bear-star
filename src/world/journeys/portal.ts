import {
  home,
  cape,
  farm,
  forest,
  pines,
  maple,
  crown,
  summit,
  west,
  north,
  ice,
  cinder,
  volcano,
  glacier,
  lagoon,
  shoals,
  reef,
  heaven,
  stars,
} from "../regions";
import type { Point, Region } from "../regions";
import { inlet, pz } from "../regions/reef/profile";
import { avenue } from "../regions/reef/streets";
import { landing } from "../regions/heaven/route";
import { nodes } from "../regions/stars/chart";

// Points are local to the region, just outside buildings and return triggers.
// All stops are open for playtesting. Later, gate acquiring the door itself
// at the end of the story, leaving each destination available to its owner.
function stop(
  region: Region,
  at: Point,
  name = region.name,
  photo: string = region.id,
) {
  return { region, at, name, photo };
}
export type PortalStop = ReturnType<typeof stop>;
export const portalGroups = [
  {
    title: "城鎮與山林",
    stops: [
      stop(home, [0, 4]),
      stop(cape, [-5, 3]),
      stop(farm, [-6, 4]),
      stop(forest, [-15, 2]),
      stop(pines, [4, 13]),
      stop(maple, [2, 0]),
      stop(crown, [-4, 0]),
      stop(summit, [0, 3]),
    ],
  },
  {
    title: "海岸與遠島",
    stops: [
      stop(lagoon, [14, 0]),
      stop(shoals, [-39, 27]),
      stop(west, [3, 0], west.name, "west"),
      stop(north, [0, 3], north.name, "north"),
      stop(cinder, [-3, 0], cinder.name, "cinder"),
      stop(volcano, [0, 36]),
      stop(ice, [0, -3], ice.name, "ice"),
      stop(glacier, [0, 4]),
    ],
  },
  {
    title: "海底與星空",
    stops: [
      stop(reef, [-11, inlet + 5], "珊瑚花園", "garden"),
      stop(reef, [10, inlet - 12], "深海峽谷", "trench"),
      stop(reef, avenue(0, 0), "深海夜市", "market"),
      stop(reef, [0, pz(4)], "海底皇宮", "palace"),
      stop(heaven, landing, "雲梯上段", "cloud"),
      stop(heaven, [0, -5]),
      stop(stars, [nodes[4].x, nodes[4].z + 5]),
      stop(stars, [nodes[3].x, nodes[3].z + 3], "月牙灣", "crescent"),
    ],
  },
];
