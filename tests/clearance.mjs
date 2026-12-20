import { chooseHero } from "./start.mjs";
import assert from "node:assert/strict";
import { chromium } from "playwright";

async function checkOvertake(page, grown) {
  const problems = await page.evaluate(async (grown) => {
    const { free, plushSpacing } = await import("/src/physics/move.ts");
    const { heightAt } = await import("/src/world/layout.ts");
    const errors = [];
    for (const hero of game.actors) {
      hero.model.wardrobe.setGrown(grown);
      const pos = hero.pos.clone(),
        heading = hero.model.root.rotation.y;
      const vitals = hero.vitals.snapshot();
      const at = (x, z) => pos.clone().set(x, heightAt(x, z), z);
      const axis = pos.clone().set(1, 0, 0);
      for (const fps of [20, 30, 60, 120])
        for (const pair of [false, true])
          for (const pace of ["walk", "run"]) {
            const dt = 1 / fps;
            const others = pair
              ? [at(9, 13 - 0.85), at(9, 13 + 0.85)]
              : [at(9, 13)];
            const before = others.map((o) => o.clone());
            if (
              !free(9 - plushSpacing, 13, others) ||
              others.some((o) => !free(o.x, o.z, []))
            )
              throw Error("invalid jump setup");
            hero.ground();
            hero.vitals.restore();
            hero.pos.copy(at(9 - plushSpacing, 13));
            const dir = axis.clone().multiplyScalar(hero.abilities[pace]);
            if (pace === "run") hero.velocity.copy(dir);
            if (!hero.jump()) throw Error("jump rejected");
            let crossed = false;
            for (let step = 0; step < fps && hero.airborne; step++) {
              hero.tick(step * dt, dt, dir, others);
              if (hero.pos.x >= 9 && hero.h > 2.2) crossed = true;
            }
            if (
              !crossed ||
              hero.airborne ||
              hero.pos.x <= 9 ||
              !free(hero.pos.x, hero.pos.z, others) ||
              others.some((o, i) => !o.equals(before[i]))
            )
              errors.push([
                hero.model.spec.id,
                pace,
                pair,
                fps,
                crossed,
                hero.pos.toArray(),
              ]);
          }
      hero.ground();
      hero.pos.copy(at(9 - plushSpacing, 13));
      for (let i = 0; i < 50; i++)
        hero.tick(i / 60, 1 / 60, axis.clone().multiplyScalar(7), [at(9, 13)]);
      if (hero.pos.x > 9 - plushSpacing + 1e-5)
        errors.push("walked through a companion");
      hero.ground();
      hero.vitals.restore(vitals);
      hero.pos.copy(pos);
      hero.model.root.rotation.y = heading;
    }
    return errors;
  }, grown);
  assert.deepEqual(problems, []);
  console.log(
    "PASS: 48 jump clearances, stationary buddies, walking contacts and landing separation, grown =",
    grown,
  );
}

async function checkOrbit(page) {
  const samples = await page.evaluate(async () => {
    const { Orbit } = await import("/src/camera/orbit.ts");
    const { updateOcclusion } = await import("/src/camera/occlusion.ts");
    const { storeCamera } = await import("/src/camera/shops.ts");
    const { shops } = await import("/src/world/layout.ts");
    const hero = game.actors[0],
      scene = hero.model.root.parent;
    const scenery = scene.children.filter((m) => m.userData.occluder);
    const orbit = new Orbit(document.createElement("canvas"));
    const cam = orbit.camera;
    cam.aspect = 1.6;
    cam.updateProjectionMatrix();
    const town = hero.pos.clone().set(9, 0, 13);
    const store = shops.find((s) => s.kind === "kitchen");
    const inside = town.clone().set(store.x, 0, store.z);
    const result = [];
    for (const zoom of [0.8, 1, 1.65])
      for (let i = 0; i < 24; i++) {
        orbit.zoom = zoom;
        orbit.yaw = (i * Math.PI) / 12;
        orbit.center.copy(town);
        orbit.center.y = 1.043;
        orbit.update(town, 3, false, 0);
        updateOcclusion(scenery, cam, orbit.center, town, 0);
        const outside = [
          cam.getEffectiveFOV(),
          cam.position.distanceTo(orbit.center),
        ];
        storeCamera(cam, inside, store, zoom);
        result.push({ zoom, outside, inside: cam.getEffectiveFOV() });
      }
    return result;
  });
  for (const sample of samples) {
    const base = samples.find((s) => s.zoom === sample.zoom);
    assert(Math.abs(sample.outside[0] - 31) < 1e-6);
    assert(Math.abs(sample.outside[1] - base.outside[1]) < 1e-5);
    assert(Math.abs(sample.inside - base.inside) < 1e-6);
  }
  console.log(
    "PASS: rotating by the shops and inside the kitchen keeps field of view stable at three zoom levels",
  );
}

async function checkCoat(page) {
  const lengths = await page.evaluate(async () => {
    const { Wallet } = await import("/src/characters/wallet.ts");
    const { timeSettings } = await import("/src/config/settings.ts");
    const wallet = new Wallet(),
      fur = { morphTargetInfluences: [0] },
      values = [];
    for (let i = 0; i < 3; i++) {
      wallet.advance((24 * 60) / timeSettings.minutesPerSecond, {
        pile: [fur],
      });
      values.push(fur.morphTargetInfluences[0]);
    }
    const save = wallet.snapshot();
    wallet.trim({ pile: [fur] });
    if (fur.morphTargetInfluences[0] !== 0)
      throw Error("coat still grown after trim");
    values.push(wallet.length);
    wallet.restore(save);
    values.push(wallet.length);
    wallet.restore({ coins: 10000, seconds: 150, stock: {} });
    values.push(wallet.length);
    return values;
  });
  assert.deepEqual(lengths, [0.25, 0.4, 0.5, 0, 0.5, 0.2]);
  console.log(
    "PASS: three days of coat growth, trim, current and legacy saves",
  );
}
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5186/");
  await page.click("#play:enabled");
  await chooseHero(page);
  await checkCoat(page);
  await checkOrbit(page);
  for (const grown of [false, true]) await checkOvertake(page, grown);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
