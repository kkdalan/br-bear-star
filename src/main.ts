import { rifleScope } from "./camera/scope";
import { rangedFor } from "./items/ranged";
import { spells } from "./animation/spells";
import { spellBar } from "./ui/spellBar";
import { view } from "./config/settings";
import { encounter } from "./animation/encounter";
import { recovery } from "./animation/recovery";
import { contents } from "./items/inventory";
import { flightStars } from "./animation/flightStars";
import { vitalHud } from "./ui/vitals";
import { attackCost, flightCost, jumpCost } from "./characters/vitals";
import { footprints } from "./render/footprints";
import { starFlight } from "./animation/starFlight";
import { placePortal } from "./animation/portal";
import { audio } from "./audio/gameAudio";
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
import { Journal } from "./world/journal";
import { useLayer, walkerRegion } from "./world/archipelago/regions";
import { pines, type Region, type Point } from "./world/regions";
import { stageManager } from "./world/journeys/scenes";
import type { Passage } from "./world/regions/types";
import { cloudPassage } from "./world/regions/passages";
import { ascentOffset } from "./world/journeys/starlight";
import { travelManager } from "./world/journeys/travel";
import { findLanding } from "./world/journeys/landing";
import { reefWaterline } from "./world/regions/reef/profile";
import { heightAt } from "./world/layout";
import { scenePointer } from "./interaction/pointer";
import { AutoWalk } from "./interaction/walk";
import { save, restore } from "./save/state";
import * as T from "three";

import { createFriend } from "./characters/friends";
import { Actor } from "./characters/controller";
import { updateOcclusion } from "./camera/occlusion";
import { Orbit } from "./camera/orbit";
import { setup, input, swimAxis, clearSwim } from "./input/controls";
import { shopAt, ceiling } from "./world/buildings/dimensions";
import { storeCamera } from "./camera/shops";
import { shopUI } from "./ui/shops";
import { snackTray } from "./ui/snackTray";
import { hud } from "./ui/hud";
import { shortcutPanel } from "./ui/shortcuts";

import { starReveal } from "./render/constellations";
import { lens } from "./render/lens";
import { inkReady } from "./ui/atlas/landscape";
import { mapsReady } from "./render/surfaces";
import { seconds, paws, focus, viewpoint } from "./render/weather";
audio.listen();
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
await Promise.all([boot.rendererReady(), mapsReady, inkReady]);
const stages = stageManager(scene, light.uniforms, renderer);
const { animateWorld, surfaces, scenery } = stages;
await boot.islandReady();
const walk = new AutoWalk(scene);

const actors: Actor[] = [];
for (const spec of cast) {
  actors.push(new Actor(createFriend(scene, spec)));
  await boot.friendsReady(actors.length, cast.length);
}
let active = 0,
  time = 0,
  last = performance.now();
function stationary() {
  return actors
    .filter((a, i) => i !== active && a.layer === actors[active].layer)
    .map((a) => a.pos);
}
let others = stationary();
// Frame nearby friends together. Zooming in or walking away isolates the selection.
function cameraTarget() {
  const focus = actors[active].pos,
    center = focus.clone();
  if (actors[active].onCloud || actors[active].magic) {
    orbit.groupWidth = 4.8;
    return center;
  }
  // Keep both combatants in view without rotating the movement controls.
  const foe = enemy.target;
  if (foe?.hp && foe.root.visible && !actors[active].magic) {
    const d = foe.root.position.distanceTo(focus);
    const weight =
      (1 - T.MathUtils.smoothstep(orbit.zoom, 1.1, 1.7)) *
      (1 - T.MathUtils.smoothstep(d, 5, 8));
    orbit.groupWidth = 4.8 + weight * Math.min(4, d * 0.85);
    return center.lerp(foe.root.position, 0.43 * weight);
  }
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
const journal = new Journal();
function showLayer(resetCamera = false) {
  const hero = actors[active];
  useLayer(hero.layer);
  stages.show(hero.layer);
  for (const actor of actors)
    actor.model.root.visible = actor.layer === hero.layer;
  others = stationary();
  if (resetCamera) {
    const region = hero.onCloud
      ? pines
      : walkerRegion(hero.layer, hero.pos.x, hero.pos.z);
    orbit.yaw = 0;
    const gate = region?.id === "pines" || region?.id === "summit";
    if (region?.id === "west" || region?.id === "cinder")
      orbit.yaw = Math.PI / 2;
    if (region?.id === "shoals")
      orbit.yaw = hero.pos.x > region.x + 18 ? Math.PI / 2 : -Math.PI / 2;
    if (region?.id === "lagoon" && hero.pos.x > region.x + 8)
      orbit.yaw = -Math.PI / 2 + 0.35;
    orbit.pitch =
      region?.id === "pines"
        ? 0.1
        : gate
          ? 0.26
          : hero.layer === "stars"
            ? 0.39
            : region?.biome === "lagoon"
              ? 0.28
              : 0.16;
    orbit.zoom =
      hero.layer === "stars"
        ? 0.44
        : region?.biome === "snow"
          ? 0.49
          : region?.biome
            ? 0.56
            : gate
              ? 0.74
              : 1;
    if (region?.id === "west" || region?.id === "north") {
      orbit.yaw += 0.49;
      orbit.pitch = 0.29;
      orbit.zoom = 0.58;
    }
    orbit.center.copy(hero.pos);
    orbit.center.y += view.focusHeight;
    orbit.distance = view.distance / orbit.zoom;
    orbit.update(
      hero.pos,
      1,
      false,
      hero.submerged ? hero.swimming.altitude : 0,
      hero.onCloud,
      clock.isDawn,
      !!hero.magic,
    );
  }
}
function arrive(
  region: Region,
  at: Point,
  passage?: Passage,
  fromWaterline = false,
) {
  const hero = actors[active];
  const waiting = actors
    .filter((a) => a !== hero && a.layer === region.layer)
    .map((a) => a.pos);
  useLayer(region.layer);
  const swimming = passage?.via === "dive" || passage?.from === "reef";
  const landing = findLanding(region, at, waiting, swimming);
  if (!landing) {
    useLayer(hero.layer);
    return false;
  }
  hero.waterReturn = swimming
    ? [landing[0], landing[1], hero.pos.x, hero.pos.z]
    : undefined;
  hero.layer = region.layer;
  hero.onCloud = passage?.from === "heaven";
  hero.ground();
  const [u, v] = landing;
  const floor = heightAt(u, v, hero.onCloud);
  hero.pos.set(u, floor, v);
  if (swimming || hero.afloat) {
    if (fromWaterline) hero.swimming.reset(true, reefWaterline - floor - 3);
    hero.pos.y = hero.swimming.float(0, 0, floor, hero.submerged);
  }
  if (!swimming)
    hero.model.root.rotation.y = hero.onCloud
      ? 0
      : region.id === "shoals" || (region.id === "lagoon" && u > region.x + 8)
        ? passage
          ? -Math.PI / 2
          : Math.PI / 2
        : region.id === "west" || region.id === "cinder"
          ? -Math.PI / 2
          : Math.PI;
  journal.books[hero.layer].visit(hero.mapPosition.x, hero.mapPosition.z);
  const facingBack =
    passage && cloudPassage(passage) && Math.cos(orbit.yaw) < 0;
  const yaw = orbit.yaw;
  showLayer(true);
  if (swimming) orbit.yaw = yaw;
  if (facingBack) {
    orbit.yaw = Math.PI;
    orbit.pitch = 0.54;
  }
  saveTrip();
  return true;
}
const travel = travelManager(
  () => actors[active],
  clock,
  (keepDirection) => {
    walk.cancel();
    if (!keepDirection) stopInput();
    else {
      cancelPointer();
      orbit.cancelDrag();
    }
  },
  arrive,
  (gate) => audio.journey(gate),
);
function saveTrip() {
  if (!title.open && !travel.ferry) save(actors, active, journal, clock);
}
window.addEventListener("pagehide", saveTrip);
document.addEventListener("visibilitychange", () => {
  last = performance.now();
  if (document.hidden) saveTrip();
});
function selectActor(index: number) {
  scope.close();
  if (travel.busy || stores.busy) return;
  walk.cancel();
  if (index !== active) {
    clearSwim();
    const previous = actors[active];
    previous.guard.release();
    previous.combat.cancel();
    previous.dodge.cancel();
    enemy.release();
    statusHud.reset();
    if (previous.magic) previous.magic.landing = true;
    previous.velocity.setScalar(0);
    previous.wave = 0;
    previous.eating.stop();
    previous.pose.stuffing.held = false;
    active = index;
    audio.select();
    showLayer(
      previous.layer !== actors[active].layer ||
        previous.pos.distanceTo(actors[active].pos) > 35,
    );
  }
  select(active);
}
const map = islandMap(
  () => action("Escape"),
  journal,
  actors,
  () => audio.page(),
);
function stopInput() {
  scope.close();
  cancelPointer();
  orbit.cancelDrag();
  clearInput();
  actors[active].combat.cancel();
  actors[active].dodge.cancel();
  actors[active].velocity.setScalar(0);
}
function offerSnack(kind: SnackKind) {
  walk.cancel();
  const hero = actors[active];
  if (!hero.supplies.count(kind) || hero.afloat || hero.airborne) return;
  hero.wave = 0;
  if (hero.restPose === "lying") hero.sitting = true;
  hero.eating.start(kind, orbit.yaw);
}
const snacks = snackTray(renderer, offerSnack);
const stores = shopUI(
  renderer,
  scene,
  () => actors[active],
  () => {
    walk.cancel();
    stopInput();
  },
  saveTrip,
  () => audio.page(),
);
let entrance: ReturnType<typeof placePortal> | undefined;
function action(k: string) {
  if (stores.busy || stores.open) return;
  if (k === "liftGuard") return actors[active].guard.lift();
  if (k === "releaseGuard") return actors[active].guard.release();
  if (rescue.active) return;
  if (entrance) {
    if (k === "Escape") {
      entrance.dispose();
      entrance = undefined;
    }
    return;
  }
  if (travel.busy) return;
  if (title.open || snacks.open || pauseMenu.open || shortcuts.open) return;
  if (scope.active && k === "Escape") return scope.close();
  if (
    scope.active &&
    [
      "Tab",
      "KeyP",
      "KeyF",
      "KeyT",
      "KeyV",
      "KeyZ",
      "KeyC",
      "KeyR",
      "jump",
      "sit",
      "wave",
      "eat",
    ].includes(k)
  )
    scope.close();
  if (k === "Escape") {
    if (map.open) {
      audio.page();
      map.close();
    } else {
      walk.cancel();
      stopInput();
      map.show(
        actors.map((actor) => actor.mapPosition),
        active,
      );
    }
    return;
  }
  if (map.open) return;
  if (actors[active].sleeping && k !== "Tab" && !k.startsWith("Digit")) {
    if (k === "sit") {
      clearInput();
      actors[active].cycleRest();
    } else statusHud.notify("按休息鍵起床");
    return;
  }
  if ((enemy.locked || actors[active].dodge.busy) && k !== "Tab") return;
  if (k === "KeyC") {
    const a = actors[active];
    a.guard.start(a);
    if (a.guard.held) {
      walk.cancel();
      enemy.aim(a);
    }
    return;
  }
  if (k === "KeyZ") {
    const a = actors[active];
    if (a.dodge.start(a, input(orbit.yaw, a.abilities))) walk.cancel();
    return;
  }
  if (actors[active].guard.held && k !== "Tab") return;
  if (k === "KeyG") {
    const actor = actors[active];
    scope.toggle(actor);
    if (scope.active) {
      walk.cancel();
      cancelPointer();
      orbit.cancelDrag();
      actor.velocity.setScalar(0);
      actor.wave = 0;
    }
    return;
  }
  if (k === "KeyF") {
    if (stores.openShop()) return;
    actors[active].combat.cancel();
    return travel.interact();
  }
  if (k === "KeyP") {
    pauseMenu.openDoor();
    audio.portal("open");
    return;
  }
  if (k === "KeyT") return pauseMenu.show("travel");
  if (k === "Tab") {
    pauseMenu.show();
    return;
  }
  if (k.startsWith("Digit")) {
    const i = Number(k.slice(5)) - 1;
    if (Number.isInteger(i) && i >= 0 && i < actors.length)
      return selectActor(i);
    const spell = spells.find((s) => k === "Digit" + s.key);
    if (spell) {
      const hero = actors[active];
      if (hero.model.wardrobe.current.hand !== "wand")
        return statusHud.notify("請先在行李 → 裝備中拿起魔法杖");
      hero.combat.wand.select(spell);
      audio.tap();
    }
    return;
  }
  const actor = actors[active];
  if (k === "KeyX") {
    if (actor.airborne || actor.afloat || actor.eating.kind) return;
    const weapon = rangedFor(actor.model.wardrobe.current.hand);
    if (weapon) {
      if (actor.combat.busy) return;
      if (stores.inside || actor.layer !== "surface" || actor.onCloud)
        return statusHud.notify("請在戶外地面射擊");
      if (!actor.supplies.count(weapon.ammo))
        return statusHud.notify(weapon.label + "用完了，請到武器屋補充");
      if (actor.vitals.sp < weapon.sp)
        return statusHud.notify("射擊需要 " + weapon.sp + " SP");
      if (!enemy.shoot(actor, scope.ray())) return;
      scope.recoil();
    } else if (actor.model.wardrobe.current.hand === "wand") {
      if (actor.combat.busy) return;
      if (stores.inside || actor.layer !== "surface" || actor.onCloud)
        return statusHud.notify("請在戶外地面施放攻擊魔法");
      const { selected } = actor.combat.wand;
      if (actor.vitals.mp < selected.mp)
        return statusHud.notify(selected.name + "需要 " + selected.mp + " MP");
      if (!enemy.cast(actor)) return;
    } else {
      const attack = actor.combat.press();
      if (attack === "tired") {
        statusHud.notify("攻擊需要 " + attackCost + " SP");
        return;
      }
      if (!attack) return;
      enemy.aim(actor);
    }
    walk.cancel();
    actor.sitting = false;
    actor.wave = 0;
    actor.velocity.setScalar(0);
    return;
  }
  if (k === "sit" || k === "wave") actor.combat.cancel();
  if (k === "KeyR") {
    if (actor.magic) {
      actor.magic.landing = true;
      return;
    }
    if (actor.submerged || actor.onCloud) {
      statusHud.notify(actor.submerged ? "先浮出水面再起飛" : "走下雲梯再起飛");
      return;
    }
    if (!actor.takeOff())
      statusHud.notify("起飛需要 " + flightCost.start + " MP");
    else {
      walk.cancel();
      clearSwim();
    }
    return;
  }
  if (actor.magic && (k === "jump" || k === "sit")) {
    actor.magic.nudge(k === "jump" ? 1 : -1);
    return;
  }
  if (actor.afloat) {
    if (k === "sit" || k === "jump") {
      actor.swimming.fin(k === "jump" ? 1 : -1, actor.submerged);
      return;
    }
    if (k === "eat") return;
  }
  if (k === "eat" && !actors[active].airborne) {
    stopInput();
    audio.page();
    snacks.show(actor.model.spec, actor.supplies);
  }
  if (k === "sit") {
    walk.cancel();
    actor.cycleRest();
  }
  if (k === "wave") {
    actors[active].eating.stop();
    if (actor.restPose === "lying") actor.sitting = true;
    actor.wave = 1.85;
  }
  if (k === "jump") {
    if (actor.jump()) actor.sitting = false;
    else if (!actor.airborne && actor.vitals.sp < jumpCost)
      statusHud.notify("跳躍需要 " + jumpCost + " SP");
  }
  if (k === "KeyV") {
    orbit.yaw = 0;
    orbit.pitch = 0.131;
    orbit.zoom = 1;
  }
}
const rescue = recovery();
const select = hud(action);
const statusHud = vitalHud();
const scope = rifleScope(canvas, orbit, action);
const showSpells = spellBar(action);
const stars = flightStars();
const enemy = encounter(scene, orbit.camera, (message) =>
  statusHud.notify(message),
);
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
  travel: travel.go,
  teleport: travel.teleport,
  placeDoor() {
    stopInput();
    walk.cancel();
    entrance = placePortal(scene, renderer, actors[active], actors, orbit.yaw);
  },
  stopInput,
});
const title = welcome(
  actors,
  scene.children,
  shortcuts.showSystem,
  (startOver) => {
    active = restore(actors, journal, clock, startOver);
    // Replace the one adventure slot only after the new party has been placed.
    if (startOver) save(actors, active, journal, clock, "replace");
    audio.start();
    const a = actors[active];
    showLayer(
      a.onCloud ||
        a.layer !== "surface" ||
        !!walkerRegion(a.layer, a.pos.x, a.pos.z)?.biome,
    );
    select(active);
    orbit.center.copy(cameraTarget());
    orbit.center.y =
      heightAt(orbit.center.x, orbit.center.z, a.onCloud) + view.focusHeight;
  },
);
const paused = () =>
  stores.open ||
  rescue.active ||
  !!entrance ||
  title.open ||
  map.open ||
  shortcuts.open ||
  snacks.open ||
  pauseMenu.open;
const clearInput = setup(
  action,
  () => paused() || stores.busy || travel.busy,
  () => actors[active].afloat || !!actors[active].magic,
  () => actors[active].restPose === "lying" || actors[active].sleeping,
);
const cancelPointer = scenePointer(
  canvas,
  orbit.camera,
  actors,
  surfaces,
  scenery,
  selectActor,
  (point, cloud) => {
    if (stores.busy || travel.busy || paused() || actors[active].sleeping)
      return;
    walk.start(actors[active], point, others, cloud);
    if (walk.target) audio.tap();
  },
);
function landscape(camera = orbit.camera) {
  seconds.value = time;
  focus.value.copy(actors[active].pos);
  viewpoint.copy(camera.position);
  for (const [index, paw] of paws.value.entries()) {
    const actor = actors[index];
    if (actor && actor.model.root.visible) paw.copy(actor.pos);
    else paw.set(5000, 0, 5000);
  }
  animateWorld(
    time,
    clock.minutes,
    clock.isDawn || actors[active].onCloud,
    travel.ferry,
  );
}
const expose = lens(renderer);
const sea = scene.getObjectByName("tidal-water")!;
function draw(camera: T.PerspectiveCamera) {
  if (sea.parent === scene) sea.userData.mirror(renderer, scene, camera);
  expose(
    scene,
    camera,
    title.open
      ? 11.75
      : camera === scope.camera || orbit.scenic
        ? 440
        : T.MathUtils.lerp(
            orbit.center.distanceTo(camera.position),
            440,
            starReveal.value,
          ),
  );
}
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
  else if (paused()) draw(orbit.camera);
}
window.addEventListener("resize", resize);
resize();
const trackPaws = footprints();
const transformStar = starFlight(scene);
const displacement = new T.Vector3();
function frame(now: number) {
  // Physics limits long frames. The watch tracks elapsed play time even at low FPS.
  const elapsed = Math.max(0, (now - last) / 1000);
  const dt = Math.min(elapsed, 0.05);
  last = now;
  audio.background(actors[active], clock.minutes, !title.open && paused());
  if (title.open) {
    time += dt;
    title.animate(time, dt);
    landscape();
    draw(title.camera);
    requestAnimationFrame(frame);
    return;
  }
  if (entrance && !document.hidden) {
    time += dt;
    const done = entrance.render(dt, time, (camera, target) => {
      const actor = actors[active];
      light.update(clock.minutes, actor.pos, actor.layer);
      landscape(camera);
      updateOcclusion(scenery, camera, target, actor.pos, dt);
      draw(camera);
    });
    if (done) {
      entrance.dispose();
      entrance = undefined;
      pauseMenu.openDoor();
    }
    requestAnimationFrame(frame);
    return;
  }
  if (rescue.active && !document.hidden) {
    const a = actors[active];
    time += dt;
    if (rescue.tick(a, time, dt, others)) {
      statusHud.reset();
      saveTrip();
    }
    statusHud.update(a.vitals, dt);
    orbit.update(a.pos, dt, false, 0, a.onCloud, clock.isDawn);
    draw(orbit.camera);
    requestAnimationFrame(frame);
    return;
  }
  if (paused() || document.hidden) {
    if (pauseMenu.open) pauseMenu.tick(dt);
    requestAnimationFrame(frame);
    return;
  }
  time += dt;
  if (!travel.busy) {
    clock.advance(elapsed);
    for (const actor of actors) {
      actor.advanceSleep(elapsed);
      actor.wallet.advance(elapsed, actor.model);
    }
  }
  const transit = travel.tick(dt, actors[active].magic ? 0 : swimAxis());
  starReveal.value = T.MathUtils.smoothstep(travel.ascentProgress, 0.5, 0.7);
  updateWatch();
  const hero = actors[active];
  const dir = travel.cloudDirection
    ? new T.Vector3(0, 0, travel.cloudDirection * hero.abilities.walk)
    : travel.busy
      ? new T.Vector3()
      : input(orbit.yaw, hero.abilities);
  if (dir.lengthSq() > 0.001) scope.close();
  walk.steer(hero, dir, time, orbit.camera, clock.isDawn);
  if (
    stores.busy ||
    hero.sleeping ||
    hero.combat.busy ||
    hero.dodge.busy ||
    hero.guard.held ||
    enemy.locked
  ) {
    walk.cancel();
    dir.setScalar(0);
    hero.velocity.setScalar(0);
  }
  if (!travel.busy && !hero.magic) {
    const { walk, run } = hero.abilities;
    dir.clampLength(0, walk + (run - walk) * hero.vitals.pace);
  }
  const sprint = dir.length() > hero.abilities.walk + 0.05;
  const wasSwimming = hero.afloat;
  const diving = wasSwimming && swimAxis() < 0;
  if (!travel.busy) rescue.remember(hero);
  const wasFlying = !!hero.magic;
  const startX = hero.pos.x,
    startZ = hero.pos.z;
  if (dir.lengthSq() > 0.001) {
    hero.sitting = false;
    hero.eating.stop();
  }
  actors.forEach((actor, i) => {
    if (actor.layer !== hero.layer) return;
    const t = time + i * 0.56;
    if (i === active) {
      if (travel.ferry) {
        actor.pose.update(actor.model, t, dt, 0, false, false, 0, 0, true);
        // Transform the contact shadow into the tilted deck plane. The
        // plush stays upright, with its feet following the rolling hull.
        actor.shadow.visible = true;
        actor.shadow.position.y = 0.013;
        actor.shadow.material.opacity = 0.91;
        actor.shadow.rotation.set(
          travel.ferry.rotation.x - Math.PI / 2,
          0,
          travel.ferry.rotation.z,
          "ZXY",
        );
        for (const contact of actor.contacts) contact.visible = false;
        return;
      }
      // The boarding step owns both the horizontal position and velocity.
      // Applying normal steering here would move the plush a second time.
      const impact = actor.tick(
        t,
        dt,
        travel.boarding ? undefined : dir,
        others,
        walk.waypoint,
        clock.isDawn,
        swimAxis(),
        travel.busy ? undefined : enemy.hit,
      );
      if (travel.ascentProgress > 0 && actor.model.spec.id === "bear") {
        // Pose has already restored the breathing and walking pose this frame.
        const lookUp = T.MathUtils.smootherstep(travel.ascentProgress, 0, 0.2);
        actor.model.head.rotation.x -= 0.76 * lookUp;
        actor.model.head.position.y += 0.045 * lookUp;
      }
      if (travel.soaring && transit > 0.01) {
        actor.shadow.visible = false;
        for (const contact of actor.contacts) contact.visible = false;
      }
      audio.follow(actor, dt, impact, travel.busy);
    } else if (actor.magic)
      actor.tick(
        t,
        dt,
        undefined,
        actors
          .filter((a) => a !== actor && a.layer === actor.layer)
          .map((a) => a.pos),
      );
    else actor.tick(t, dt);
  });
  if (
    !hero.sitting &&
    (hero.wave > 0 || hero.eating.kind) &&
    dir.lengthSq() === 0
  ) {
    const root = hero.model.root;
    const yaw = hero.eating.kind ? hero.eating.facing : orbit.yaw;
    const d = yaw - root.rotation.y;
    root.rotation.y +=
      Math.atan2(Math.sin(d), Math.cos(d)) * (1 - Math.exp(-dt * 9));
  }
  if (!travel.busy && !wasFlying && !hero.sleeping) {
    const moving =
      Math.hypot(hero.pos.x - startX, hero.pos.z - startZ) > 0.1 * dt;
    const effort =
      (sprint && moving && !hero.airborne ? (wasSwimming ? 5 : 4) : 0) +
      (diving ? 2 : 0);
    hero.vitals.tick(
      dt,
      !moving &&
        !hero.guard.held &&
        !hero.dodge.busy &&
        !hero.airborne &&
        !hero.eating.kind &&
        !swimAxis(),
      hero.restPose,
      effort,
    );
  }
  if (!travel.busy && dir.lengthSq() > 0.001) {
    const distance = Math.min(
      12 * dt,
      Math.hypot(hero.pos.x - startX, hero.pos.z - startZ),
    );
    const before = hero.supplies.progress;
    const supply = hero.supplies.explore(distance);
    const gain = hero.supplies.progress < before ? 150 : 0;
    hero.wallet.coins += gain;
    if (supply) {
      const item = contents(hero.model.spec).find(
        (item) => item.supply === supply,
      );
      if (item) statusHud.notify("探索補給　" + item.name + " +1", gain);
    }
  }
  if (travel.busy || stores.inside) enemy.reset();
  else {
    enemy.tick(hero, dt, others);
    if (enemy.locked) walk.cancel();
  }
  if (!travel.busy && hero.vitals.hp === 0) {
    enemy.reset();
    walk.cancel();
    stopInput();
    rescue.start(hero);
  }
  if (wasFlying && !hero.magic) clearSwim();
  statusHud.update(
    hero.vitals,
    dt,
    hero.magic ? (hero.magic.landing ? "land" : "glide") : undefined,
  );
  const armed =
    !hero.magic &&
    !hero.afloat &&
    !hero.sleeping &&
    !travel.busy &&
    !stores.inside &&
    hero.layer === "surface" &&
    !hero.onCloud;
  const hand = armed ? hero.model.wardrobe.current.hand : undefined;
  scope.update(
    hero,
    !!hand &&
      !hero.airborne &&
      !hero.eating.kind &&
      !hero.sitting &&
      !hero.dodge.busy &&
      !hero.guard.held &&
      !enemy.locked &&
      !stores.busy &&
      !rescue.active,
    dt,
  );
  showSpells(
    hand === "wand" ? hero.combat.wand.selected : undefined,
    hero.vitals.mp,
  );
  statusHud.ammunition(
    rangedFor(hero.model.wardrobe.current.hand),
    hero.supplies,
  );
  stars(hero);
  trackPaws(hero, time, dt, travel.busy);
  const swimming = hero.afloat;
  if (!swimming && !hero.magic) clearSwim();
  select.water(swimming, !!hero.magic, hero.restPose);
  journal.books[hero.layer].visit(hero.mapPosition.x, hero.mapPosition.z);
  // Apply the cinematic motion only while rendering. Save data, physics
  // and the return point keep the character's actual ground position.
  if (travel.soaring) ascentOffset(time, transit, displacement);
  else displacement.set(0, transit, 0);
  hero.pos.add(displacement);
  if (travel.ascentProgress > 0)
    orbit.followAscent(hero.pos, displacement, travel.ascentProgress);
  else
    orbit.update(
      cameraTarget(),
      dt,
      hero.sitting,
      hero.h +
        (hero.submerged ? hero.swimming.altitude + 0.55 : 0) +
        Math.max(0, transit),
      hero.onCloud,
      clock.isDawn,
      !!hero.magic,
    );
  if (travel.ferry) {
    const { yaw, position } = travel.ferry;
    const cam = orbit.camera;
    const forwardX = Math.sin(yaw),
      forwardZ = Math.cos(yaw);
    const distance = 14.7 * Math.max(1, 1.18 / cam.aspect);
    cam.position.set(
      position.x - distance * forwardX,
      position.y + 5.65,
      position.z - distance * forwardZ,
    );
    cam.lookAt(
      position.x + 4 * forwardX,
      position.y + 2.85,
      position.z + 4 * forwardZ,
    );
    cam.zoom = 0.78;
    cam.updateProjectionMatrix();
  }
  if (!travel.busy && hero.layer === "surface" && hero.pos.y < ceiling) {
    const shop = shopAt(hero.pos.x, hero.pos.z);
    if (shop) storeCamera(orbit.camera, hero.pos, shop, orbit.zoom);
  }
  stores.frame(dt, orbit.camera, travel.busy);
  transformStar(
    time,
    travel.ascentProgress,
    hero.model.root,
    displacement,
    orbit.camera,
  );
  const viewCamera = scope.active ? scope.camera : orbit.camera;
  updateOcclusion(scenery, orbit.camera, orbit.center, hero.pos, dt);
  light.update(clock.minutes, hero.pos, hero.layer, orbit.distance);
  landscape(viewCamera);
  const cam = viewCamera.position;
  // The base coat has the same markings as the individual fibres at a distance.
  for (const actor of actors) {
    const detailed = cam.distanceToSquared(actor.pos) < 19 * 19;
    for (const tuft of actor.model.pile) tuft.visible = detailed;
  }

  const visible = hero.model.root.visible;
  if (scope.active) hero.model.root.visible = false;
  draw(viewCamera);
  hero.model.root.visible = visible;
  hero.pos.sub(displacement);
  requestAnimationFrame(frame);
}
requestAnimationFrame((now) => {
  frame(now);
  void boot.firstFrameReady(title.ready);
});
if (import.meta.env.DEV)
  Object.assign(window, {
    game: {
      scope,
      enemy,
      clock,
      actors,
      orbit,
      renderer,
      walk,
      journal,
      travel,
      get active() {
        return active;
      },
      get sitting() {
        return actors[active].sitting;
      },
    },
  });
