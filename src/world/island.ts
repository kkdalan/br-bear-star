import { shopAt } from "./buildings/dimensions";
import { seascape } from "./geography/seascape";
import { terrainTiles } from "./geography/tiles";
import { backcountry } from "./geography/wildlife";
import type { embark } from "./geography/ferries";
import { harbours } from "./geography/harbours";
import type { SkyUniforms } from "../environment/lighting";
import { setWindowLights } from "./buildings/kit";
import { daylight } from "./archipelago/daylight";
import { sea } from "./archipelago/water";
import { bridges, regions, home } from "./archipelago/regions";
import { directions, makeBridge } from "./archipelago/terrain";
import { woods, landmarksBeyond } from "./archipelago/scenery";
import { plantTrees } from "./botany/trees";
import { plantMeadow } from "./botany/garden";
import { paintVillage } from "./ground";
import { landmarks } from "./landmarks";
import * as T from "three";
import { beacon } from "./regions/cape/beacon";

const rng = T.MathUtils.seededRandom;

export function island(scene: T.Scene, light: SkyUniforms) {
  rng(18);
  const updateSea = sea(scene, light);
  const { turf, isMeadow, shade } = paintVillage();
  rng(18);
  const updateSky = daylight(scene, light);
  plantTrees(scene);
  plantMeadow(scene, isMeadow, shade);
  const obj = new T.Object3D();
  const petals = new T.InstancedMesh(
    new T.SphereGeometry(1, 5, 3),
    new T.MeshStandardMaterial({ color: 0xffbdcb, roughness: 0.8 }),
    130,
  );
  petals.receiveShadow = true;
  scene.add(petals);
  const starts = Array.from({ length: 130 }, () => [
    rng() * 28 - 14,
    rng() * 9,
    rng() * 28 - 14,
  ]);
  const updateLandmarks = landmarks(scene);
  const surfaces = terrainTiles(scene, turf);
  for (const r of regions)
    if (r !== home && !r.biome && r.forest.count) woods(scene, r);
  const tendWilds = backcountry(scene);
  const sail = harbours(scene),
    seaLife = seascape(scene);
  for (const b of bridges) surfaces.push(makeBridge(scene, b));
  directions(scene);
  landmarksBeyond(scene);
  const rotate = beacon(scene.getObjectByName("light")!);
  const animateWorld = (
    t: number,
    minutes: number,
    ferry?: ReturnType<typeof embark>,
  ) => {
    for (const ground of surfaces) ground.userData.tend?.();
    tendWilds();
    sail(t, ferry);
    seaLife(t);
    setWindowLights(light.darkness.value);
    updateLandmarks(t, minutes);
    rotate(t, light.darkness.value);
    updateSky(t);
    updateSea(t, ferry);
    starts.forEach(([x, y, z], i) => {
      obj.position.set(
        x + Math.sin(i + t) * 0.8,
        (y + 9 - ((t * 0.45) % 9)) % 9,
        z + Math.cos(t + i),
      );
      obj.rotation.set(t + i, t * 2, i);
      if (shopAt(obj.position.x, obj.position.z)) obj.scale.setScalar(0);
      else obj.scale.set(0.068, 0.034, 0.012);
      obj.updateMatrix();
      petals.setMatrixAt(i, obj.matrix);
    });
    petals.instanceMatrix.needsUpdate = true;
  };
  return { animateWorld, surfaces };
}
