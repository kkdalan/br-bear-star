import { GameClock } from "./environment/clock";
import { lighting } from "./environment/lighting";
import { watchDisplay } from "./ui/watchDisplay";
import { renderScale } from "./config/preferences";
import { gameMenu } from "./ui/menu/gameMenu";
import type { SnackKind } from "./food/menu";
import { boot } from "./ui/boot";
import { welcome } from "./ui/welcome";
import { cast } from "./characters/roster";
import { islandMap } from "./ui/map";
import { Exploration } from "./world/exploration";
import { heightAt } from "./world/layout";
import { scenePointer } from "./interaction/pointer";
import { AutoWalk } from "./interaction/walk";
import { selectionRing } from "./ui/selection";
import { save, restore } from "./save/state";
import * as T from "three";
import { island } from "./world/island";
import { createFriend } from "./characters/friends";
import { Actor } from "./characters/controller";
import { updateOcclusion } from "./camera/occlusion";
import { Orbit } from "./camera/orbit";
import { setup, input } from "./input/controls";
import { snackTray } from "./ui/snackTray";
import { hud } from "./ui/hud";
import { shortcutPanel } from "./ui/shortcuts";

await boot.modulesReady();
const canvas = document.querySelector<HTMLCanvasElement>("#stage")!;
const renderer = new T.WebGLRenderer({ canvas, antialias: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene(),
  orbit = new Orbit(canvas);
const clock = new GameClock();
const light = lighting(scene);
light.update(clock.minutes, orbit.center);
await boot.rendererReady();
const { animateWorld, surfaces } = island(scene, light.uniforms);
await boot.islandReady();
const walk = new AutoWalk(scene);
const scenery = scene.children.filter((o) => o.userData.occluder);
const actors: Actor[] = [];
for (const spec of cast) {
  actors.push(new Actor(createFriend(scene, spec)));
  await boot.friendsReady(actors.length, cast.length);
}
let active = 0,
  time = 0,
  last = performance.now();
function stationary() {
  return actors.filter((_, i) => i !== active).map((a) => a.pos);
}
let others = stationary();
// Frame nearby friends together. Zooming in or walking away isolates the selection.
function cameraTarget() {
  const focus = actors[active].pos,
    center = focus.clone();
  let total = 1,
    neighbours = 0;
  const groupWeight = 1 - T.MathUtils.smoothstep(orbit.zoom, 1, 1.62);
  for (const p of others) {
    // Keep a running or jumping plush in frame as it approaches the camera.
    const dx = focus.x - p.x,
      dz = focus.z - p.z;
    const depth = dx * Math.sin(orbit.yaw) + dz * Math.cos(orbit.yaw);
    const d = Math.hypot(dx, dz, Math.max(0, depth) * 1.25);
    const weight = groupWeight * (1 - T.MathUtils.smoothstep(d, 4.25, 6.25));
    center.addScaledVector(p, weight);
    total += weight;
    neighbours += weight;
  }
  orbit.groupWidth = 4.8 + 2.28 * T.MathUtils.smoothstep(neighbours, 1, 2);
  return center.multiplyScalar(1 / total);
}
const highlight = selectionRing(scene);
const exploration = new Exploration();
function saveTrip() {
  if (!title.open) save(actors, active, exploration, clock);
}
window.addEventListener("pagehide", saveTrip);
document.addEventListener("visibilitychange", () => {
  last = performance.now();
  if (document.hidden) saveTrip();
});
function selectActor(index: number) {
  walk.cancel();
  if (index !== active) {
    const previous = actors[active];
    previous.velocity.setScalar(0);
    previous.wave = 0;
    previous.eating.stop();
    previous.pose.stuffing.held = false;
    active = index;
    others = stationary();
  }
  select(active);
}
const map = islandMap(() => action("Escape"), exploration);
function stopInput() {
  cancelPointer();
  orbit.cancelDrag();
  clearInput();
  actors[active].velocity.setScalar(0);
}
function offerSnack(kind: SnackKind) {
  walk.cancel();
  const hero = actors[active];
  hero.wave = 0;
  hero.eating.start(kind, orbit.yaw);
}
const snacks = snackTray(renderer, offerSnack);
function action(k: string) {
  if (title.open || snacks.open || pauseMenu.open || shortcuts.open) return;
  if (k === "Escape") {
    if (map.open) map.close();
    else {
      walk.cancel();
      stopInput();
      map.show(
        actors.map((actor) => actor.pos),
        active,
      );
    }
    return;
  }
  if (map.open) return;
  if (k === "Tab") {
    pauseMenu.show();
    return;
  }
  if (k.startsWith("Digit")) {
    const i = Number(k.slice(5)) - 1;
    if (Number.isInteger(i) && i >= 0 && i < actors.length) selectActor(i);
  }
  if (k === "eat" && !actors[active].airborne) {
    stopInput();
    snacks.show(actors[active].model.spec);
  }
  if (k === "sit") {
    walk.cancel();
    actors[active].sitting = !actors[active].sitting;
  }
  if (k === "wave") {
    actors[active].eating.stop();
    actors[active].wave = 1.85;
  }
  if (k === "jump") {
    actors[active].sitting = false;
    actors[active].jump();
  }
  if (k === "KeyC") {
    orbit.yaw = 0;
    orbit.pitch = 0.131;
    orbit.zoom = 1;
  }
}
const select = hud(action);
const shortcuts = shortcutPanel(stopInput, resize);
const updateWatch = watchDisplay(clock);
const pauseMenu = gameMenu({
  clock,
  actors,
  renderer,
  map,
  active: () => active,
  selectActor,
  offerSnack,
  resize,
  refreshKeys: shortcuts.refresh,
  stopInput,
});
const title = welcome(actors, scene.children, shortcuts.showSystem, () => {
  active = restore(actors, exploration, clock);
  others = stationary();
  select(active);
  orbit.center.copy(cameraTarget());
  orbit.center.y = heightAt(orbit.center.x, orbit.center.z) + 1.49;
});
const paused = () =>
  title.open || map.open || shortcuts.open || snacks.open || pauseMenu.open;
const clearInput = setup(action, paused);
const cancelPointer = scenePointer(
  canvas,
  orbit.camera,
  actors,
  surfaces,
  scenery,
  selectActor,
  (point) => walk.start(actors[active], point, others),
);
function resize() {
  renderer.setPixelRatio(renderScale(devicePixelRatio));
  renderer.setSize(innerWidth, innerHeight);
  orbit.camera.aspect = innerWidth / innerHeight;
  // Widen the vertical field in portrait mode, keeping the camera in front of the shops.
  orbit.camera.fov = T.MathUtils.clamp(
    T.MathUtils.radToDeg(2 * Math.atan(0.367 / orbit.camera.aspect)),
    31,
    81,
  );
  orbit.camera.updateProjectionMatrix();
  if (title.open) title.resize(orbit.camera.aspect);
  else if (paused()) renderer.render(scene, orbit.camera);
}
window.addEventListener("resize", resize);
resize();
function frame(now: number) {
  // Physics limits long frames. The watch tracks elapsed play time even at low FPS.
  const elapsed = Math.max(0, (now - last) / 1000);
  const dt = Math.min(elapsed, 0.05);
  last = now;
  if (title.open) {
    time += dt;
    title.animate(time, dt);
    animateWorld(time, clock.minutes);
    renderer.render(scene, title.camera);
    requestAnimationFrame(frame);
    return;
  }
  if (paused() || document.hidden) {
    if (pauseMenu.open) pauseMenu.tick(dt);
    requestAnimationFrame(frame);
    return;
  }
  time += dt;
  clock.advance(elapsed);
  updateWatch();
  const hero = actors[active];
  const dir = input(orbit.yaw, hero.abilities);
  walk.steer(hero, dir, time, orbit.camera);
  if (dir.lengthSq() > 0.001) {
    hero.sitting = false;
    hero.eating.stop();
  }
  actors.forEach((actor, i) => {
    const t = time + i * 0.56;
    if (i === active) actor.tick(t, dt, dir, others);
    else actor.tick(t, dt);
  });
  if (
    (hero.sitting || hero.wave > 0 || hero.eating.kind) &&
    dir.lengthSq() === 0
  ) {
    const root = hero.model.root;
    const yaw = hero.eating.kind ? hero.eating.facing : orbit.yaw;
    const d = yaw - root.rotation.y;
    root.rotation.y +=
      Math.atan2(Math.sin(d), Math.cos(d)) * (1 - Math.exp(-dt * 9));
  }
  exploration.visit(hero.pos.x, hero.pos.z);
  highlight(hero.pos.x, hero.pos.z);
  orbit.update(cameraTarget(), dt, hero.sitting, hero.h);
  light.update(clock.minutes, hero.pos);
  animateWorld(time, clock.minutes);
  const cam = orbit.camera.position;
  // The base coat has the same markings as the individual fibres at a distance.
  for (const actor of actors) {
    const detailed = cam.distanceToSquared(actor.pos) < 19 * 19;
    for (const tuft of actor.model.pile) tuft.visible = detailed;
  }
  updateOcclusion(scenery, cam, orbit.center, hero.pos);
  renderer.render(scene, orbit.camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame((now) => {
  frame(now);
  void boot.firstFrameReady(title.ready);
});
if (import.meta.env.DEV)
  Object.assign(window, {
    game: {
      clock,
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
