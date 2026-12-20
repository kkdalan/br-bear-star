import { checkJourneys } from "./journeys.mjs";
import { checkModules } from "./modules.mjs";
import { checkClock, checkOfflineWatch } from "./clock.mjs";
import { checkArchipelago } from "./archipelago.mjs";
import { checkMenu, showButtons } from "./menu.mjs";
import { checkBoot } from "./boot.mjs";
import { checkEating } from "./eating.mjs";
import { checkFeet } from "./feet.mjs";
import { checkJump } from "./jump.mjs";
import { checkBuildings } from "./buildings.mjs";
import { checkWelcome } from "./welcome.mjs";
import { checkPuppy } from "./puppy.mjs";
import { checkIslandMap } from "./map.mjs";
import { checkMovement } from "./movement.mjs";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const url = process.env.GAME_URL || "http://127.0.0.1:5186/";
  await checkModules(browser, url);
  await checkJourneys(browser, url);
  const page = await browser.newPage({
    viewport: { width: 1200, height: 760 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => {
    if (e.type() === "error") {
      errors.push(e.text());
      console.log(e.text());
    }
  });
  await checkBoot(page, url);
  await page.waitForFunction(
    () => window.game?.renderer.info.render.calls > 0,
    null,
    { timeout: 10000 },
  );
  await checkWelcome(page);
  // The pointer and group portrait checks exercise the meadow formation.
  await page.evaluate(() => {
    for (const actor of game.actors) {
      const [x, z] = actor.model.spec.spawn;
      actor.pos.set(x, 0, z);
    }
    game.orbit.zoom = 1;
    game.orbit.center.set(0, 1, 0);
  });
  await showButtons(page);
  await page.waitForTimeout(850);
  assert.equal(await page.getByRole("button", { name: "操控小貓" }).count(), 1);
  assert.equal(await page.getByRole("button", { name: "操控小熊" }).count(), 1);
  await page.screenshot({ path: "/tmp/bear.png" });
  console.log(await page.evaluate(() => game.renderer.info.render));
  const press = (k) => page.keyboard.press(k);
  const wait = (fn) => page.waitForFunction(fn, null, { timeout: 6000 });
  const positions = () =>
    page.evaluate(() => game.actors.map((a) => a.pos.toArray()));
  const start = await positions();
  await page.mouse.click(600, 305);
  await wait(() => game.active === 1);
  assert.equal(
    await page.getAttribute("#views button:nth-child(2)", "aria-pressed"),
    "true",
  );
  assert(
    await page.evaluate(
      () =>
        game.actors.every((a) => a.pose.stuffing.affection === 0) &&
        !game.walk.target,
    ),
  );
  await page.screenshot({ path: "/tmp/selected-cat.png" });
  await page.mouse.click(745, 623);
  await wait(() => game.walk.target && game.actors[1].pos.z > 0.14);
  assert.deepEqual((await positions())[0], start[0]);
  await page.mouse.click(278, 300);
  await wait(() => game.active === 0 && !game.walk.target);
  const stopped = await positions();
  await page.waitForTimeout(280);
  assert.deepEqual(await positions(), stopped);
  const shortcuts = () => page.locator("#actions kbd").allTextContents();
  const choose = async (layout) => {
    await page.click("#keyboard");
    await page.click(`#shortcuts [data-layout="${layout}"]`);
    assert(await page.locator("#shortcuts").isHidden());
  };
  assert.deepEqual(await shortcuts(), ["Space", "E", "Q", "B"]);
  await page.click("#keyboard");
  await page.screenshot({ path: "/tmp/keys-panel.png" });
  await press("Escape");
  await page.waitForSelector("#shortcuts", { state: "hidden" });
  assert(await page.locator("#island-map").isHidden());
  await choose("jsw");
  assert.deepEqual(await shortcuts(), ["J", "S", "W", "B"]);
  await page.keyboard.down("s");
  await page.keyboard.down("s"); // Key repeat must not toggle sitting off.
  await wait(() => game.actors[0].pose.sit > 0.94);
  await page.keyboard.up("s");
  assert.deepEqual(await positions(), stopped);
  await page.keyboard.down("w");
  await wait(() => game.actors[0].pose.wave > 0.8);
  await page.keyboard.up("w");
  assert(await page.evaluate(() => game.sitting));
  assert.deepEqual(await positions(), stopped);
  assert(
    await page.evaluate(
      () => game.actors[1].pose.sit === 0 && game.actors[1].pose.wave === 0,
    ),
  );
  await press("2");
  assert(
    await page.evaluate(
      () => game.actors[0].sitting && !game.actors[1].sitting,
    ),
  );
  await press("3");
  assert.equal(await page.evaluate(() => game.active), 2);
  await press("1");
  assert.equal(await page.evaluate(() => game.active), 0);
  await press("s");
  await wait(() => game.actors[0].pose.recline > 0.98);
  await press("s");
  async function checkBed() {
    await wait(() => game.actors[0].restPose === "standing");
    await page.evaluate(async () => {
      const { cottages } = await import("/src/world/layout.ts");
      const home = cottages[0];
      game.actors[0].pos.set(home.x - 0.5, 0, home.z - 2.36);
    });
    await page.locator("#shop-prompt").filter({ hasText: "睡覺" }).waitFor();
    await press("f");
    await wait(() => game.actors[0].sleeping);
    await press("Space");
    assert(
      await page.evaluate(
        () => game.actors[0].sleeping && !game.actors[0].airborne,
      ),
    );
    await wait(() => game.actors[0].entry?.settled);
  }
  await checkBed();
  const cameraBefore = await page.evaluate(() =>
    game.orbit.camera.position.toArray(),
  );
  await page.mouse.move(700, 380);
  await page.mouse.down();
  await page.mouse.move(445, 380, { steps: 6 });
  await page.mouse.up();
  await wait(() => game.orbit.yaw > 1.4);
  assert.notDeepEqual(
    await page.evaluate(() => game.orbit.camera.position.toArray()),
    cameraBefore,
  );
  assert(await page.evaluate(() => game.actors[0].sleeping));
  async function checkWake() {
    await wait(() => {
      const a = game.actors[0];
      return (
        a.entry?.waking &&
        a.pose.recline < 0.01 &&
        a.pose.sit > 0.95 &&
        a.model.body.position.y > 0.35
      );
    });
    await wait(() => !game.actors[0].bed && game.actors[0].pose.sit < 0.01);
  }
  await press("s");
  await checkWake();
  await press("v");
  const balance = await page.evaluate(async () => {
    const { cottages, trainingBag } = await import("/src/world/layout.ts");
    const hero = game.actors[0];
    hero.pos.set(
      cottages[0].x + trainingBag.x,
      0,
      cottages[0].z + trainingBag.z + 1.1,
    );
    hero.model.root.rotation.y = Math.PI;
    return hero.wallet.coins;
  });
  await press("x");
  await wait(
    () =>
      Math.abs(
        game.actors[0].model.root.parent.getObjectByName("bear-paw-bag")
          .rotation.x,
      ) > 0.05,
  );
  await wait(() => !game.actors[0].combat.busy);
  assert.equal(await page.evaluate(() => game.actors[0].wallet.coins), balance);
  await page.evaluate((pos) => game.actors[0].pos.fromArray(pos), stopped[0]);
  await press("j");
  await wait(() => game.actors[0].h > 0.45);
  await wait(
    () => game.actors[0].h === 0 && game.actors[0].model.body.scale.y > 0.99,
  );
  assert.deepEqual(await positions(), stopped);
  console.log(
    "PASS: J jump, S toggle, W wave, held keys do not move the plush",
  );
  await choose("asd");
  assert.deepEqual(await shortcuts(), ["A", "S", "D", "B"]);
  await press("a");
  await wait(() => game.actors[0].h > 0.45);
  await wait(() => game.actors[0].h === 0 && game.actors[0].wave <= 0);
  await press("s");
  await press("d");
  await wait(
    () => game.actors[0].pose.sit > 0.9 && game.actors[0].pose.wave > 0.8,
  );
  assert.deepEqual(await positions(), stopped);
  await press("s");
  await wait(() => game.actors[0].pose.recline > 0.98);
  await press("s");
  await checkBed();
  await page.evaluate(() => {
    game.actors[0].sleepTime = 479;
  });
  await checkWake();
  assert(
    await page.evaluate(() => {
      const actor = game.actors[0];
      return actor.sleepTime === 480 && actor.restPose === "standing";
    }),
  );
  await page.evaluate((pos) => game.actors[0].pos.fromArray(pos), stopped[0]);
  await page.reload();
  await page.click("#play");
  await wait(() => window.game?.renderer.info.render.calls > 0);
  assert.deepEqual(await shortcuts(), ["A", "S", "D", "B"]);
  await choose("wasd");
  assert.deepEqual(await shortcuts(), ["Space", "E", "Q", "B"]);
  console.log(
    "PASS: Escape closes only shortcut panel, ASD actions, stored layout and return to WASD",
  );
  console.log(
    "PASS: direct clicks select one, interrupt movement, retain independent poses",
  );
  await page.mouse.move(278, 300);
  await page.mouse.down();
  await wait(() => game.actors[0].model.body.scale.y < 0.9);
  await page.mouse.up();
  await wait(() => game.actors[0].model.body.scale.y > 0.99);
  await page.mouse.wheel(0, -320);
  await page.waitForTimeout(640);
  await wait(() => game.actors.every((a) => a.model.eyes[0].scale.y > 0.95));
  await page.screenshot({ path: "/tmp/plush.png" });
  const fps = await page.evaluate(async () => {
    const start = performance.now();
    for (let i = 0; i < 60; i++) await new Promise(requestAnimationFrame);
    return Math.round(60000 / (performance.now() - start));
  });
  console.log("1200x760 headless Chrome close-up FPS (60 frames):", fps);
  await page.screenshot({ path: "/tmp/toys.png" });
  await press("v");
  await page.keyboard.down("w");
  await wait(() => game.actors[0].pos.z < -4);
  assert.deepEqual((await positions())[1], stopped[1]);
  await page.screenshot({ path: "/tmp/rear.png" });
  await page.keyboard.down("Shift");
  await wait(() => game.actors[0].velocity.length() > 5);
  await page.keyboard.up("w");
  await page.keyboard.up("Shift");
  await press("2");
  const bear = (await positions())[0];
  await press("Space");
  await wait(() => game.active === 1 && game.actors[1].h > 0.45);
  await wait(
    () => game.actors[1].h === 0 && game.actors[1].model.body.scale.y < 0.95,
  );
  await wait(() => game.actors[1].model.body.scale.y > 0.99);
  assert.deepEqual((await positions())[0], bear);
  await page.mouse.move(500, 350);
  await page.mouse.down();
  await page.mouse.move(750, 360, { steps: 8 });
  await page.mouse.up();
  await page.mouse.wheel(0, -90);
  await wait(() => game.orbit.yaw < -1 && game.orbit.zoom > 1);
  await press("v");
  await press("e");
  await press("q");
  await wait(
    () => game.actors[1].pose.sit > 0.96 && game.actors[1].pose.wave > 0.8,
  );
  assert(
    await page.evaluate(
      () => game.actors[0].pose.sit < 0.01 && game.actors[0].pose.wave < 0.01,
    ),
  );
  await page.waitForTimeout(420);
  await page.screenshot({ path: "/tmp/seated.png" });
  await page.evaluate(() => {
    game.actors[1].pos.set(6, 0, -5);
    game.actors[0].pos.set(4, 0, -5);
  });
  await page.keyboard.down("w");
  // Check actual head clearance in world units on each side of contact.
  const stopZ = await page.evaluate(async () => {
    const { free } = await import("/src/physics/move.ts");
    const { worldScale } = await import("/src/config/settings.ts");
    const { activeObstacles } = await import("/src/world/layout.ts");
    const trunk = activeObstacles().find((o) => o.x === 6 && o.z === -7);
    const contact = trunk.z + trunk.r + 1.08 * worldScale;
    if (free(trunk.x, contact - 0.01, []) || !free(trunk.x, contact + 0.01, []))
      throw Error("incorrect clearance at tree");
    return contact;
  });
  await page.waitForFunction((z) => game.actors[1].pos.z <= z + 0.015, stopZ);
  await page.waitForTimeout(490);
  const treeContact = await page.evaluate(() => [
    game.actors[1].pos.z,
    game.sitting,
  ]);
  assert(Math.abs(treeContact[0] - stopZ) < 0.015 && !treeContact[1]);
  await page.keyboard.up("w");
  await page.reload();
  await page.click("#play");
  await page.waitForFunction(
    (z) =>
      window.game?.active === 1 && Math.abs(game.actors[1].pos.z - z) < 0.016,
    stopZ,
  );
  await checkMovement(page);
  await checkIslandMap(page);
  await checkBuildings(page);
  await checkFeet(page);
  await checkJump(page);
  await checkPuppy(page);
  await checkEating(page);
  await checkMenu(page);
  await checkArchipelago(page);
  await checkClock(page);
  await page.goto(pathToFileURL("BrBearStar.html").href);
  assert.equal(await page.title(), "Br. Bear Star · 從蜜灣到星空");
  await page.click("#play");
  if (await page.locator("#protagonist").isVisible())
    await page.click("#protagonist div button:first-child");
  await showButtons(page);
  await checkOfflineWatch(page);
  await press("t");
  const postcards = await page.locator("#game-menu .menu-row").count();
  assert.equal(postcards, 6);
  for (let i = 0; i < postcards; i++) {
    const ok = await page.locator(".travel-photo img").evaluate(async (img) => {
      await img.decode();
      return img.src.startsWith("data:image/jpeg") && img.naturalWidth > 500;
    });
    assert(ok, "offline postcard " + i);
    await press("ArrowDown");
  }
  await press("Escape");
  assert(await page.locator("#game-menu").isVisible());
  await press("Tab");
  await page.waitForSelector("#actions button", { timeout: 6000 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: "/tmp/offline.png" });
  await press("b");
  await page
    .locator('#snack-tray [data-food="chicken"]')
    .click({ timeout: 3500 });
  await page.waitForTimeout(900);
  await page.screenshot({ path: "/tmp/offline-bite.png" });
  await press("q");
  await choose("jsw");
  assert.deepEqual(await shortcuts(), ["J", "S", "W", "B"]);
  await page.screenshot({ path: "/tmp/keys-offline.png" });
  await press("Escape");
  await page.waitForSelector("#island-map[open]", { timeout: 3000 });
  const art = await page.locator("#finished-ink").evaluate(async (el) => {
    const image = new Image();
    image.src = el.getAttribute("href");
    await image.decode();
    return [image.src.startsWith("data:image/webp"), image.width, image.height];
  });
  assert.deepEqual(art, [true, 3072, 2048]);
  await page.screenshot({ path: "/tmp/offline-map.png" });
  await press("Escape");
  assert(await page.locator("#island-map").isHidden());
  await page.getByRole("button", { name: "操控小貓" }).click();
  assert.equal(
    await page.getAttribute("#views button:nth-child(2)", "aria-pressed"),
    "true",
  );
  await page.getByRole("button", { name: "操控小狗" }).click();
  assert.equal(
    await page.getAttribute("#views button:last-child", "aria-pressed"),
    "true",
  );
  await page.mouse.click(1025, 612);
  await page.waitForTimeout(180);
  await page.screenshot({ path: "/tmp/offline-walk.png" });
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(500);
  await page.keyboard.up("ArrowRight");
  await page.screenshot({ path: "/tmp/running.png" });
  assert.deepEqual(errors, []);
  console.log(
    "PASS: load, press and release, landing rebound, solo walk, run, switch, jump, rotate, zoom, sit, wave, collision, offline, console",
  );
} finally {
  await browser.close();
}
