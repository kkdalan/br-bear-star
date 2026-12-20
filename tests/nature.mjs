import { findDive, swimCanyon } from "./reefJourney.mjs";
import assert from "node:assert/strict";
import { chromium } from "playwright";

// Use production transitions and movement. No teleport, save or clock edits.
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1152, height: 720 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
const wait = (f, arg) => page.waitForFunction(f, arg, { timeout: 65000 });
const state = () =>
  page.evaluate(async () => {
    const actor = game.actors[game.active];
    const scene = actor.model.root.parent;
    const { seconds } = await import("/src/render/weather.ts");
    const palace = scene.getObjectByName("pearl-palace");
    const portal = scene.getObjectByName("gate-reef");
    const steps = scene.getObjectsByProperty("name", "heaven-tread");
    return {
      time: seconds.value,
      layer: actor.layer,
      x: actor.pos.x,
      z: actor.pos.z,
      y: actor.pos.y,
      light: scene.children.find((o) => o.isDirectionalLight && o.castShadow)
        ?.intensity,
      grass: scene.getObjectByName("meadow-grass")?.geometry.instanceCount,
      size: palace?.scale.x,
      window: palace?.getObjectByName("glazing")?.material.emissiveIntensity,
      lamps: scene
        .getObjectsByProperty("isPointLight", true)
        .map((o) => o.parent.name),
      glow: portal?.getObjectsByProperty("isSprite", true).length,
      steps: steps.filter((o) => o.visible && o.material.opacity > 0.45).length,
      ramp: !!scene.getObjectByName("cloud-walk"),
      lit: scene
        .getObjectByName("festival-lights")
        ?.children.filter((o) => o.isPointLight && o.intensity > 0).length,
      open: scene.getObjectByName("inner-court")?.visible,
      tilt: game.orbit.camera.getWorldDirection(actor.pos.clone()).y,
      speed: actor.current.speed,
      fire: scene.getObjectByName("fire-front")?.count,
    };
  });
async function travel(i) {
  await page.evaluate((i) => game.travel.go(i), i);
  await wait(() => !game.travel.busy);
}
async function forward(z) {
  await page.keyboard.down("Shift");
  await page.keyboard.down("ArrowUp");
  try {
    await wait((z) => game.actors[game.active].pos.z < z, z);
  } finally {
    await page.keyboard.up("ArrowUp");
    await page.keyboard.up("Shift");
  }
  await wait(() => game.actors[game.active].velocity.length() < 0.03);
}
async function enter(layer) {
  await page.keyboard.down("ArrowUp");
  await wait(() => game.travel.busy);
  await page.keyboard.up("ArrowUp");
  await wait(
    (layer) => !game.travel.busy && game.actors[game.active].layer === layer,
    layer,
  );
}
try {
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5186/");
  await page.click("#play:enabled");
  if (await page.locator("#protagonist").isVisible())
    await page.click("#protagonist div button:first-child");
  await wait(() => !!window.game);
  const a = await state();
  assert(a.grass > 30000);
  await page.keyboard.press("Tab");
  await page.locator("#game-menu").waitFor({ state: "visible" });
  const paused = await state();
  await page.waitForTimeout(280);
  assert.equal((await state()).time, paused.time);
  await page.keyboard.press("Tab");
  await wait(
    async (last) =>
      (await import("/src/render/weather.ts")).seconds.value > last + 0.1,
    paused.time,
  );
  await travel(3);
  await page.keyboard.press("f");
  await wait(() => !!game.travel.ferry);
  await wait(() => !game.travel.busy && game.actors[0].pos.x < -571);
  assert((await state()).fire > 1000);
  console.log("PASS: local grass coverage, weather pauses, fire front");
  await travel(1);
  assert.match(await page.locator("#passage").innerText(), /等到凌晨/);
  await page.keyboard.press("f");
  await wait(
    () => game.clock.isDawn && document.querySelector("#passage").hidden,
  );
  assert(await page.evaluate(() => !game.walk.target && !game.travel.busy));
  await page.keyboard.down("ArrowUp");
  await wait(() => game.actors[0].pos.z < -220);
  const approach = await state();
  assert(
    approach.layer === "surface" &&
      approach.y > 20 &&
      Math.abs(approach.x + 194) < 6,
  );
  // Stop high above the ground. Reloading must preserve the bank-relative altitude.
  await wait(() => game.travel.busy || game.actors[0].pos.z < -299);
  await page.keyboard.up("ArrowUp");
  await wait(() => game.actors[0].velocity.length() < 0.03);
  const highBank = await state();
  assert(highBank.layer === "surface" && highBank.y > 55);
  await page.reload();
  await page.click("#play:enabled");
  if (await page.locator("#protagonist").isVisible())
    await page.click("#protagonist div button:first-child");
  const resumed = await state();
  assert(
    Math.hypot(
      resumed.x - highBank.x,
      resumed.y - highBank.y,
      resumed.z - highBank.z,
    ) < 0.04,
  );
  await page.keyboard.down("ArrowUp");
  // The climb high above the forest crosses half the 212 m
  // elevation before the first frame of the automatic transition.
  await wait(() => game.travel.busy || game.actors[0].pos.y >= 106);
  assert(
    await page.evaluate(() => {
      const a = game.actors[0];
      return (
        a.layer === "surface" &&
        a.onCloud &&
        !a.afloat &&
        !game.travel.busy &&
        a.pos.y >= 106 &&
        a.pos.z < -330 &&
        !Number(document.querySelector("#passage-fade").style.opacity)
      );
    }),
  );
  await wait(
    () =>
      game.travel.busy &&
      Number(document.querySelector("#passage-fade").style.opacity) > 0.1,
  );
  await page.keyboard.up("ArrowUp");
  await wait(() => !game.travel.busy && game.actors[0].layer === "sky");
  const low = await state();
  assert(low.ramp && low.steps === 0 && low.z >= 120);
  await forward(5.85);
  const high = await state();
  assert(high.y > 55 && high.steps >= 8);
  const angels = () =>
    page.evaluate(() => {
      const scene = game.actors[0].model.root.parent;
      return scene
        .getObjectsByProperty("name", "temple-angel")
        .map((a) => [
          a.position.x,
          a.getObjectByName("angel-wing").rotation.z,
          a.getObjectByName("angel-sparkles").material.uniforms.time.value,
        ]);
    });
  const first = await angels();
  assert.equal(first.length, 6);
  assert(
    await page.evaluate(() =>
      game.actors[0].model.root.parent
        .getObjectsByProperty("name", "temple-angel")
        .every(
          (a) =>
            a.scale.x === 0.7 &&
            a.scale.y === a.scale.x &&
            a.scale.z === a.scale.x,
        ),
    ),
  );
  await page.waitForTimeout(240);
  const next = await angels();
  assert(
    first.every((row, i) => row.every((value, k) => value !== next[i][k])),
  );
  console.log(
    "PASS: winding clouds, visible stair treads and flying angels",
    high.steps,
  );
  await forward(0.65);
  assert.equal((await state()).y, 60);
  const drag = async (from, to) => {
    await page.mouse.move(412, from);
    await page.mouse.down();
    await page.mouse.move(412, to, { steps: 10 });
    await page.mouse.up();
    await page.waitForTimeout(450);
  };
  await drag(88, 642);
  assert((await state()).tilt < -0.99);
  assert(
    await page.evaluate(
      () =>
        !!game.actors[0].model.root.parent.getObjectByName("highland-overlook"),
    ),
  );
  await page.keyboard.press("v");
  await drag(641, 88);
  assert((await state()).tilt > 0.99);
  await page.keyboard.press("v");
  console.log(
    "PASS: hillside approach, long climb, bird's-eye view, zenith and reset",
  );
  await travel(2);
  await page.keyboard.press("f");
  await wait(() => game.clock.period === "深夜");
  await wait(() => document.querySelector("#passage").hidden);
  await page.keyboard.down("ArrowUp");
  await wait(() => game.travel.soaring);
  await page.keyboard.up("ArrowUp");
  await wait(() => !game.travel.busy && game.actors[0].layer === "stars");
  await page.keyboard.down("ArrowUp");
  await wait(() => game.actors[0].pos.z < 16.95);
  assert((await state()).speed < 1);
  await wait(() => game.actors[0].current.speed > 11);
  const peak = await state();
  await page.keyboard.up("ArrowUp");
  await wait(() => game.actors[0].velocity.length() < 0.04);
  const stopped = await state();
  assert(stopped.speed === 0 && peak.z - stopped.z < 2.2);
  await page.keyboard.down("ArrowUp");
  await wait(() => game.actors[0].pos.z < -31);
  assert.equal((await state()).speed, 0);
  await page.keyboard.up("ArrowUp");
  console.log(
    "PASS: normal first starlight step, acceleration, immediate release and deceleration on arrival",
  );
  await travel(0);
  await findDive(page);
  assert(
    await page.evaluate(
      () => !game.actors[0].model.root.parent.getObjectByName("gate-shoals"),
    ),
  );
  const shore = await state();
  assert.equal(shore.glow, 0);
  assert(shore.size > 1.6 && shore.window > 1);
  assert(
    shore.lamps.includes("pearl-palace") &&
      shore.lamps.includes("festival-lights"),
  );
  assert(!shore.open && !shore.lit);
  await swimCanyon(page);
  const deep = await state();
  assert(shore.z - deep.z > 56 && deep.time - shore.time > 12);
  assert(deep.y < -10 && deep.light < shore.light * 0.46);
  assert(Math.abs(deep.x) < 0.15);

  console.log("PASS: winding canyon swim", {
    distance: shore.z - deep.z,
    seconds: deep.time - shore.time,
    height: deep.y,
    lighting: [shore.light, deep.light],
  });

  const entrance = await state();
  assert(entrance.lit > 0 && !entrance.open);
  const report = await page.evaluate(async () => {
    const { streets } = await import("/src/world/regions/reef/streets.ts");
    const { inlet } = await import("/src/world/regions/reef/profile.ts");
    const { free } = await import("/src/physics/move.ts");
    const scene = game.actors[0].model.root.parent;
    return streets.map((s) => {
      const street = scene.getObjectByName("sea-street-" + (s.id + 1));
      const blocked = s.line.filter(([x, z]) => !free(x, z - inlet, []));
      return {
        name: s.name,
        blocked: blocked.length,
        homes: street.getObjectsByProperty("name", "reef-house").length,
        stalls: street.getObjectsByProperty("name", "market-stall").length,
      };
    });
  });
  assert.equal(report.length, 12);
  for (const s of report)
    assert(
      s.blocked === 0 && s.homes >= 3 && s.stalls >= 10,
      JSON.stringify(s),
    );
  console.log(
    "PASS: twelve spiral streets",
    report.reduce((total, s) => total + s.homes, 0),
    "homes",
    report.reduce((total, s) => total + s.stalls, 0),
    "stalls",
  );
  // Swim one entire street via the same route controller used by a pointer.
  await page.evaluate(async () => {
    const { streets } = await import("/src/world/regions/reef/streets.ts");
    const { inlet } = await import("/src/world/regions/reef/profile.ts");
    const hero = game.actors[0];
    for (let i = 4; i <= 64; i += 4) {
      const [x, z] = streets[0].line[i];
      game.walk.start(hero, hero.pos.clone().set(x, 0, z - inlet), []);
      const end = performance.now() + 16000;
      while (game.walk.target && performance.now() < end)
        await new Promise(requestAnimationFrame);
      if (Math.hypot(hero.pos.x - x, hero.pos.z - (z - inlet)) > 0.3)
        throw Error("street stopped at " + i);
    }
  });
  assert((await state()).open);
  assert(await page.evaluate(() => game.journal.books.underwater.foundPalace));
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#map-title").textContent(), "海底地圖");
  assert.equal(
    await page.locator("#sights [data-emblem][data-drawn]").count(),
    1,
  );
  assert.match(await page.locator("#map-captions").textContent(), /海底皇宮/);
  await page.keyboard.press("Escape");
  assert.deepEqual(errors, []);
  console.log("PASS: sea street to open shell, no console or shader errors");
} finally {
  try {
    await page.close();
  } finally {
    await browser.close();
  }
}
