import type { SkyUniforms } from "../environment/lighting";
import { setWindowLights } from "./buildings/kit";
import { daylight } from "./archipelago/daylight";
import { sea } from "./archipelago/water";
import { seaLevel } from "./regions/lagoon/basin";
import {
  bridges,
  regions,
  home,
  regionAt,
  shoreWidth,
} from "./archipelago/regions";
import { directions, makeBridge, makeLand } from "./archipelago/terrain";
import { woods, landmarksBeyond } from "./archipelago/scenery";
import { plantTurf } from "./botany/turf";
import { plantTrees } from "./botany/trees";
import { plantMeadow } from "./botany/garden";
import { createGround } from "./ground";
import { landmarks } from "./landmarks";
import * as T from "three";
import { ball } from "../core/shapes";
import { boulder } from "../render/stone";
import { beacon } from "./regions/cape/beacon";
const lowSphere = boulder();

const rng = T.MathUtils.seededRandom;

export function island(scene: T.Scene, light: SkyUniforms) {
  rng(18);
  const updateSea = sea(scene, light);
  const { grass, isMeadow, shade } = createGround(scene);
  rng(18);
  const updateSky = daylight(scene, light);
  for (let i = 0; i < 22; i++) {
    const a = i * 0.87,
      d = 119 + rng() * 53;
    if (Math.sin(a) > 0.52 && Math.abs(Math.cos(a)) < 0.51) continue;
    if (regionAt(Math.sin(a) * d, Math.cos(a) * d, 14)) continue;
    const islet = ball(
      scene,
      i % 2 ? 0x76baa7 : 0x73adb0,
      Math.sin(a) * d,
      -3,
      Math.cos(a) * d,
      9 + rng() * 13,
      4 + rng() * 9,
      11,
    );
    islet.geometry = lowSphere;
    islet.castShadow = false;
  }
  plantTrees(scene);
  plantMeadow(scene, isMeadow, shade);
  grass.userData.tend = plantTurf(
    scene,
    (grass.material as T.MeshStandardMaterial).map!.image as HTMLCanvasElement,
  );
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
  const surfaces: T.Mesh[] = [grass];
  // Pick the moving sea at mean tide, including the luminous cove. The
  // underlying terrain still wins the ray test wherever it is above water.
  const pickWater = new T.MeshBasicMaterial({
    visible: false,
    side: T.DoubleSide,
  });
  for (const r of regions) {
    const shelf = new T.Mesh(
      new T.RingGeometry(
        r.biome === "lagoon" ? 0 : r.r - 1.2,
        r.r + shoreWidth,
        160,
      ),
      pickWater,
    );
    shelf.name = "tideline-" + r.id;
    shelf.rotation.x = -Math.PI / 2;
    shelf.position.set(r.x, seaLevel, r.z);
    scene.add(shelf);
    surfaces.push(shelf);
    if (r !== home) {
      surfaces.push(makeLand(scene, r));
      if (!r.biome) woods(scene, r);
    }
  }
  for (const b of bridges) surfaces.push(makeBridge(scene, b));
  directions(scene);
  landmarksBeyond(scene);
  const rotate = beacon(scene.getObjectByName("light")!);
  const animateWorld = (t: number, minutes: number) => {
    for (const ground of surfaces) ground.userData.tend?.();
    setWindowLights(light.darkness.value);
    updateLandmarks(t, minutes);
    rotate(t, light.darkness.value);
    updateSky(t);
    updateSea(t);
    starts.forEach(([x, y, z], i) => {
      obj.position.set(
        x + Math.sin(i + t) * 0.8,
        (y + 9 - ((t * 0.45) % 9)) % 9,
        z + Math.cos(t + i),
      );
      obj.rotation.set(t + i, t * 2, i);
      obj.scale.set(0.068, 0.034, 0.012);
      obj.updateMatrix();
      petals.setMatrixAt(i, obj.matrix);
    });
    petals.instanceMatrix.needsUpdate = true;
  };
  return { animateWorld, surfaces };
}
