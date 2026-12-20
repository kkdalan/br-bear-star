import * as T from "three";
import { overlook } from "../regions/heaven/overlook";
import type { SkyUniforms } from "../../environment/lighting";
import { setWindowLights } from "../buildings/kit";
import { island } from "../island";
import { seaBounds } from "../geography/waterCoordinates";
import { seaLevel } from "../regions/lagoon/basin";
import { canopy } from "../regions/reef/canopy";
import { daylight } from "../archipelago/daylight";
import { makeLand } from "../archipelago/terrain";
import { glacier, volcano, lagoon, heaven, stars, reef } from "../regions";
import type { Layer } from "../regions/types";
import { iceCourt } from "../regions/glacier/scene";
import { caldera } from "../regions/volcano/scene";
import { crescent } from "../regions/lagoon/crescent";
import { tideGarden } from "../regions/lagoon/scene";
import { outerSeabed } from "../regions/reef/shelf";
import { pearlReef } from "../regions/reef/scene";
import { nightGarden } from "../regions/stars/scene";
import { cloudApproach } from "../regions/heaven/approach";
import { sanctuary } from "../regions/heaven/scene";
import { portals } from "./portals";

import type { embark } from "../geography/ferries";
type Stage = {
  prepare?: (renderer: T.WebGLRenderer) => void;
  nodes: T.Object3D[];
  surfaces: T.Mesh[];
  tick: (
    t: number,
    minutes: number,
    cloudOpen: boolean,
    ferry?: ReturnType<typeof embark>,
  ) => void;
};
// Keep the shared renderer, actors, shadows and clock. Build hidden worlds only
// on first arrival and detach their meshes, lights and ray targets on departure.
export function stageManager(
  scene: T.Scene,
  light: SkyUniforms,
  renderer: T.WebGLRenderer,
) {
  const layers = new Map<Layer, Stage>();
  const surfaces: T.Mesh[] = [],
    scenery: T.Object3D[] = [];
  function create(layer: Layer): Stage {
    const set = new T.Scene();
    let prepare: Stage["prepare"];
    const hits: T.Mesh[] = [];
    const gate = portals(set, layer);
    let update: Stage["tick"];
    if (layer === "surface") {
      const town = island(set, light);
      for (const room of set.children) room.userData.preparePhotos?.(renderer);
      const clouds = cloudApproach(set, hits, light);
      // Pick the waterline even where the seabed has no rendered terrain tile.
      const { west, east, north, south } = seaBounds;
      const water = new T.Mesh(new T.PlaneGeometry(east - west, south - north));
      water.rotation.x = -Math.PI / 2;
      water.position.set((west + east) / 2, seaLevel, (north + south) / 2);
      water.updateMatrixWorld();
      hits.push(...town.surfaces, water);
      const weather = [
        caldera(set, volcano),
        iceCourt(set, glacier),
        tideGarden(set, lagoon),
        crescent(set),
      ];
      update = (t, m, open, ferry) => {
        clouds(t, open);
        town.animateWorld(t, m, ferry);
        for (const f of weather) f(t);
      };
    } else if (layer === "underwater") {
      const shelf = outerSeabed(set);
      hits.push(makeLand(set, reef), shelf.floor);
      const water = canopy(set),
        swim = pearlReef(set, reef);
      update = (t) => {
        shelf.update();
        water(t);
        swim(t);
      };
    } else if (layer === "sky") {
      prepare = overlook(set, layers.get("surface")!.nodes, light);
      const wind = daylight(set, light),
        rise = sanctuary(set, heaven, hits);
      update = (t) => {
        wind(t);
        rise(t);
      };
    } else update = nightGarden(set, stars, hits);
    return {
      prepare,
      nodes: [...set.children],
      surfaces: hits,
      tick(t, m, open, ferry) {
        if (layer !== "surface")
          setWindowLights(
            layer === "sky" ? 0.13 + light.darkness.value * 0.75 : 0.54,
          );
        update(t, m, open, ferry);
        gate(t, m);
      },
    };
  }
  let current: Stage | undefined;
  function show(layer: Layer) {
    let next = layers.get(layer);
    if (!next) {
      next = create(layer);
      layers.set(layer, next);
    }
    if (current === next) return;
    if (current) scene.remove(...current.nodes);
    next.prepare?.(renderer);
    scene.add(...next.nodes);
    current = next;
    surfaces.splice(0, surfaces.length, ...next.surfaces);
    scenery.splice(
      0,
      scenery.length,
      ...next.nodes.filter((o) => o.userData.occluder),
    );
  }
  show("surface");
  return {
    surfaces,
    scenery,
    show,
    animateWorld: (
      t: number,
      minutes: number,
      open: boolean,
      ferry?: ReturnType<typeof embark>,
    ) => current!.tick(t, minutes, open, ferry),
  };
}
