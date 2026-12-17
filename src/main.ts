import { islandMap } from "./ui/map";
import { heightAt, type Vista } from "./world/layout";
import { scenePointer } from "./interaction/pointer";
import { AutoWalk } from "./interaction/walk";
import { selectionRing } from "./ui/selection";
import { save, restore } from "./save/state";
import * as T from "three";
import { island } from "./world/island";
import { createFriend } from "./characters/friends";
import { Actor } from "./characters/controller";
import { Orbit } from "./camera/orbit";
import { setup, input } from "./input/controls";
import { hud } from "./ui/hud";
const canvas = document.querySelector<HTMLCanvasElement>("#stage")!;
const renderer = new T.WebGLRenderer({ canvas, antialias: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene(),
  orbit = new Orbit(canvas);
scene.fog = new T.FogExp2(0xfff6df, 0.013);
const sun = new T.DirectionalLight(0xffeed3, 2.05);
sun.position.set(-8, 13, 6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {
  left: -26,
  right: 26,
  top: 26,
  bottom: -26,
  far: 68,
});
sun.shadow.normalBias = 0.018;
sun.shadow.bias = -0.00025;
sun.position.multiplyScalar(2);
scene.add(sun, new T.HemisphereLight(0xfffbf3, 0xffe1cc, 1.63));
const rim = new T.DirectionalLight(0xffe6c1, 1.4);
rim.position.set(2, 4, -5);
scene.add(rim);
const { animateWorld, grass } = island(scene);
const walk = new AutoWalk(scene);
const scenery = scene.children.filter((o) => o.userData.occluder);
const actors = [0, 1].map((i) => new Actor(createFriend(scene, i)));
let active: number = restore(actors),
  time = 0,
  last = performance.now();
// Keep the pair framed while nearby, then track the selected plush alone.
function cameraTarget() {
  const a = actors[active].pos,
    b = actors[1 - active].pos;
  const spacing = Math.hypot(a.x - b.x, a.z - b.z);
  return a
    .clone()
    .lerp(b, 0.5 * (1 - T.MathUtils.smoothstep(spacing, 2.1, 4.6)));
}
const highlight = selectionRing(scene);
orbit.center.copy(cameraTarget());
orbit.center.y = heightAt(orbit.center.x, orbit.center.z) + 1.49;
window.addEventListener("pagehide", () => save(actors, active));
function selectActor(index: number) {
  walk.cancel();
  if (index !== active) {
    const previous = actors[active];
    previous.velocity.setScalar(0);
    previous.wave = 0;
    previous.pose.stuffing.held = false;
    active = index;
  }
  select(active);
}
function goTo(point: T.Vector3, view?: Vista) {
  orbit.framePlace(view);
  walk.start(actors[active], point, actors[1 - active].pos);
}
const map = islandMap(() => action("Escape"), goTo);
function action(k: string) {
  if (k === "Escape") {
    if (map.open) map.close();
    else {
      walk.cancel();
      cancelPointer();
      orbit.cancelDrag();
      clearInput();
      actors[active].velocity.setScalar(0);
      map.show(
        actors.map((actor) => actor.pos),
        active,
      );
    }
    return;
  }
  if (map.open) return;
  if (["Tab", "Digit1", "Digit2"].includes(k)) {
    selectActor(k === "Tab" ? 1 - active : Number(k.slice(-1)) - 1);
  }
  if (k === "KeyE") {
    walk.cancel();
    actors[active].sitting = !actors[active].sitting;
  }
  if (k === "KeyQ") actors[active].wave = 1.85;
  if (k === "Space") {
    actors[active].sitting = false;
    actors[active].jump();
  }
  if (k === "KeyC") {
    orbit.framePlace();
    orbit.yaw = 0;
    orbit.pitch = 0.131;
    orbit.zoom = 1;
  }
}
const select = hud(action);
select(active);
const clearInput = setup(action, () => map.open);
const cancelPointer = scenePointer(
  canvas,
  orbit.camera,
  actors,
  grass,
  scenery,
  selectActor,
  goTo,
);
window.onresize = () => {
  renderer.setPixelRatio(Math.min(1.7, devicePixelRatio));
  renderer.setSize(innerWidth, innerHeight);
  orbit.camera.aspect = innerWidth / innerHeight;
  orbit.camera.updateProjectionMatrix();
  if (map.open) renderer.render(scene, orbit.camera);
};
window.dispatchEvent(new Event("resize"));
function frame(now: number) {
  const dt = T.MathUtils.clamp((now - last) / 1000, 0, 0.05);
  last = now;
  if (map.open) {
    requestAnimationFrame(frame);
    return;
  }
  time += dt;
  const hero = actors[active],
    pal = actors[1 - active];
  const dir = input(orbit.yaw);
  walk.steer(hero, dir, time, orbit.camera);
  const goal = walk.target;
  if (goal)
    orbit.approach(Math.hypot(hero.pos.x - goal.x, hero.pos.z - goal.z), dt);
  else orbit.framePlace();
  if (dir.lengthSq() > 0.001) hero.sitting = false;
  hero.tick(time + active * 0.56, dt, dir, pal.pos);
  pal.tick(time + (1 - active) * 0.56, dt);
  if ((hero.sitting || hero.wave > 0) && dir.lengthSq() === 0) {
    const root = hero.model.root;
    const d = orbit.yaw - root.rotation.y;
    root.rotation.y +=
      Math.atan2(Math.sin(d), Math.cos(d)) * (1 - Math.exp(-dt * 9));
  }
  highlight(hero.pos.x, hero.pos.z);
  orbit.update(cameraTarget(), dt, hero.sitting);
  animateWorld(time);
  const cam = orbit.camera.position;
  const ray = orbit.center.clone().sub(cam);
  ray.y = 0;
  for (const object of scenery) {
    const { radius, top, base, trunk } = object.userData.occluder;
    const offset = object.position.clone().sub(cam);
    offset.y = 0;
    const u = T.MathUtils.clamp(offset.dot(ray) / ray.lengthSq(), 0, 1);
    const y = cam.y * (1 - u) + orbit.center.y * u - object.position.y;
    const separation = offset.distanceTo(ray.clone().multiplyScalar(u));
    object.visible =
      u === 1 || y > top || separation > (y < base ? trunk : radius);
  }
  renderer.render(scene, orbit.camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
if (import.meta.env.DEV)
  Object.assign(window, {
    game: {
      actors,
      orbit,
      renderer,
      walk,
      get active() {
        return active;
      },
      get sitting() {
        return actors[active].sitting;
      },
    },
  });
