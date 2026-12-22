import { chromium } from "playwright";
import { chooseHero } from "./start.mjs";
import assert from "node:assert/strict";

// Move between checkpoints in a fresh browser. Course hits and spell damage
// go through gameplay controls, including aim, animation and projectile travel.
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1000, height: 660 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(45000);
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5186/");
  await page.click("#play:enabled");
  await chooseHero(page, 0);
  const step = (n) =>
    page.waitForFunction(
      (n) =>
        JSON.parse(localStorage.getItem("BrBearStar.island.v2")).chapterStep ===
        n,
      n,
    );
  async function visit(x, z, hand) {
    await page.evaluate(
      async ({ x, z, hand }) => {
        const { heightAt } = await import("/src/world/layout.ts");
        const a = game.actors[game.active];
        a.pos.set(x, heightAt(x, z), z);
        a.model.root.rotation.y = Math.PI;
        a.model.wardrobe.set({ hand });
        game.orbit.center.copy(a.pos);
      },
      { x, z, hand },
    );
    await page.waitForFunction(() => !game.actors[game.active].combat.busy);
  }
  const attack = async () => page.keyboard.press("x");
  async function resume() {
    await page.reload();
    await page.click("#play:enabled");
    await page.waitForSelector("#welcome", { state: "detached" });
  }
  const wall = () =>
    page.evaluate(
      () =>
        game.actors[0].model.root.parent.getObjectByName("神木荊棘").visible,
    );
  const snapshot = async (name) => {
    if (process.env.STORY_PREVIEWS)
      await page.screenshot({
        path: process.env.STORY_PREVIEWS + "/" + name + ".jpg",
      });
  };
  await visit(0, 0);
  await step(1);
  const state = () =>
    page.evaluate(
      () =>
        JSON.parse(localStorage.getItem("BrBearStar.island.v2")).crossedHollow,
    );
  const crownPortal = page
    .locator("#portal-menu .portal-places button")
    .filter({ hasText: "星冠王城" });
  const noFlight = async () => {
    const before = await page.evaluate(
      () => game.actors[game.active].vitals.mp,
    );
    await page.keyboard.press("r");
    assert(await page.locator("#flight").isHidden());
    assert(
      await page.evaluate(() =>
        game.actors.every((a) => !a.magic && !a.takeOff()),
      ),
    );
    assert.equal(
      await page.evaluate(() => game.actors[game.active].vitals.mp),
      before,
    );
  };
  await noFlight();
  await page.keyboard.press("p");
  await crownPortal.waitFor({ state: "visible" });
  assert.equal(
    await page.locator("#portal-menu .portal-places button:enabled").count(),
    24,
  );
  assert(await crownPortal.isEnabled());
  await crownPortal.focus();
  await page.keyboard.press("Enter");
  await page.locator("#portal-menu").waitFor({ state: "hidden" });
  const atCastle = () =>
    page.evaluate(() => {
      const { x, z } = game.actors[game.active].pos;
      return Math.hypot(x - 69, z + 255) < 3;
    });
  assert(await atCastle());
  await resume();
  assert(await atCastle());
  await step(1);
  assert.equal(await state(), false);
  await page.keyboard.press("p");
  await page
    .locator("#portal-menu .portal-places button")
    .filter({ hasText: "蜜灣小鎮" })
    .click();
  await page.locator("#portal-menu").waitFor({ state: "hidden" });
  assert(await page.evaluate(() => game.actors[game.active].pos.length() < 9));
  const sealed = await page.evaluate(async () => {
    const { free, move } = await import("/src/physics/move.ts");
    const { pathTo } = await import("/src/physics/path.ts");
    const { briars, behindVines } = await import("/src/world/thicket.ts");
    const { guardian } = await import("/src/world/chapter.ts");
    const p = (x, z) => game.actors[0].pos.clone().set(x, 0, z);
    // Sample not just the collider centres but every interval between them,
    // including both junctions with the tree. Check standard and jumping movement.
    const ring = [guardian, ...briars, guardian];
    for (let j = 1; j < ring.length; j++) {
      const a = ring[j - 1],
        b = ring[j];
      for (let k = 0; k < 20; k++) {
        const x = a.x + ((b.x - a.x) * k) / 20,
          z = a.z + ((b.z - a.z) * k) / 20;
        if (free(x, z, [], undefined, 100))
          throw Error("Gap at " + x + " " + z);
      }
    }
    const start = p(-8, -214);
    const routes = [p(-8, -232), p(62, -255)];
    for (const goal of routes) {
      if (!behindVines(goal.x, goal.z) || pathTo(start, goal, []).length)
        throw Error("Auto-walk bypass");
    }
    for (const x of [-28, -8, 13, 39, 71]) {
      const v = p(x, -214);
      for (let i = 0; i < 90; i++) {
        move(v, p(0, -0.32), [], undefined, 100);
        if (behindVines(v.x, v.z)) throw Error("Walked through vines at " + x);
      }
    }
    return briars.length;
  });
  console.log(
    "Closed perimeter, locked flight and unrestricted portal round trip passed",
    sealed,
  );
  await page.evaluate(async () => {
    const { free, move } = await import("/src/physics/move.ts");
    const { targetSite } = await import("/src/world/chapter.ts");
    const { x, z } = targetSite;
    const p = game.actors[0].pos.clone().set(x, 0, z);
    const delta = p.clone().setScalar(0);
    if (free(x, z, [])) throw Error("Missing school target collision");
    move(p, delta);
    if (!free(p.x, p.z, []) || p.z <= z + 1)
      throw Error("Old save inside the target did not resolve in front");
    p.set(x, 0, -5.5);
    for (let i = 0; i < 120; i++) move(p, delta.set(0, 0, -0.12));
    if (p.z <= z + 1 || Math.abs(p.x - x) > 0.01)
      throw Error("Pushing forward slid through the practice target");
  });
  await visit(0, 0, "sword");
  await page.keyboard.press("Escape");
  await page.keyboard.press("ArrowRight");
  await page.locator('[data-site="練習靶"] circle').last().click();
  await page.waitForSelector("#island-map[open]", { state: "detached" });
  await page.waitForFunction(() => !game.walk.target);
  assert(
    await page.evaluate(() => {
      const { x, z } = game.actors[game.active].pos;
      return Math.abs(x - 5) < 0.05 && z > -9.3 && z < -8.9;
    }),
  );
  await attack();
  await step(2);
  await visit(5, -5.5, "bow");
  await attack();
  await step(3);
  await visit(5, -5.5, "wand");
  await page.keyboard.press("4");
  await attack();
  await step(4);
  console.log("Three courses passed");
  await visit(-16, -115);
  await step(5);
  const see = (name) =>
    page.waitForFunction(
      (name) =>
        game.enemy.pack.some((m) => m.root.visible && m.root.name === name),
      name,
    );
  await see("荊棘毒蜂");
  await visit(-19, -150);
  await step(6);
  await visit(-11, -180);
  await see("惡狼");
  await visit(-15, -196);
  await see("枯木精");
  if (process.env.STORY_PREVIEWS) {
    await visit(13, -215, "wand");
    await page.evaluate(() => {
      game.orbit.yaw = 0;
      game.orbit.pitch = 0.22;
    });
    await page.waitForTimeout(850);
    await snapshot("vines");
    await page.evaluate(() => {
      game.orbit.yaw = 0.31;
      game.orbit.pitch = 0.35;
    });
  }
  await visit(-8, -214, "wand");
  await see("千年神木妖");
  const gate = () =>
    page.evaluate(
      () =>
        game.actors[0].model.root.parent.getObjectByName("神木封印").visible,
    );
  assert(await gate());
  assert.equal(
    await page.evaluate(() => game.actors[0].wallet.count("roseWhip")),
    0,
  );
  await page.waitForFunction(() => game.orbit.distance > 27);
  async function chartState(tree) {
    await page.keyboard.press("Escape");
    const map = page.locator("#island-map");
    await map.waitFor({ state: "visible" });
    assert.equal(await map.locator('[data-site="荊棘藤蔓"]').count(), 1);
    assert.equal(await map.locator('[data-site="' + tree + '"]').count(), 1);
    assert.equal(await map.locator('[data-site="薔薇古橋"]').count(), 1);
    await page.keyboard.press("Escape");
  }
  await chartState("千年神木妖");
  await snapshot("guardian");
  await page.keyboard.press("4");
  await attack();
  await page.waitForFunction(
    () => game.enemy.pack.find((m) => m.guardian).hp < 480,
  );
  console.log("Fireball hit guardian");
  // Keep attacking via the same key as the player, waiting out stagger.
  for (let i = 0; i < 16; i++) {
    await page.waitForFunction(
      () => !game.enemy.locked && !game.actors[0].combat.busy,
    );
    if (await page.evaluate(() => game.actors[0].wallet.count("roseWhip")))
      break;
    await attack();
    await page.waitForTimeout(180);
  }
  await step(7);
  await page.waitForFunction(
    () => !game.actors[0].model.root.parent.getObjectByName("神木封印").visible,
  );
  assert.deepEqual(
    await page.evaluate(() =>
      game.actors.map((a) => a.wallet.count("roseWhip")),
    ),
    [1, 1, 1],
  );
  await page.waitForFunction(
    () => !game.enemy.locked && !game.actors[0].combat.busy,
  );
  await chartState("神木樹洞");
  await snapshot("hollow");
  assert.equal(await state(), false);
  await resume();
  await step(7);
  assert.equal(await gate(), false);
  assert.equal(await state(), false);
  assert.equal(await wall(), true);
  await page.keyboard.press("p");
  await crownPortal.waitFor({ state: "visible" });
  assert(await crownPortal.isEnabled());
  await page.keyboard.press("Escape");
  console.log("Reload before first crossing passed");
  assert(
    await page.evaluate(async () => {
      const { pathTo } = await import("/src/physics/path.ts");
      const p = (z) => game.actors[0].pos.clone().set(-8, 0, z);
      return pathTo(p(-216), p(-225), []).length > 0;
    }),
  );
  await visit(-8, -216, "roseWhip");
  await page.evaluate(() => {
    game.orbit.yaw = 0;
    game.orbit.pitch = 0.12;
  });
  await page.keyboard.down("ArrowUp");
  try {
    await page.waitForFunction(() => game.actors[0].pos.z < -225, null, {
      timeout: 14000,
    });
  } finally {
    await page.keyboard.up("ArrowUp");
  }
  assert.equal(await state(), true);
  await chartState("神木樹洞");
  console.log("Walked through the face");
  await page.waitForTimeout(700);
  await attack();
  await page.waitForFunction(
    () => game.actors[0].model.root.getObjectByName("rose-lash")?.visible,
  );
  console.log("Whip extended");
  await snapshot("lash");
  await visit(56, -255, "roseWhip");
  await step(8);
  console.log("Arrived");
  await resume();
  await page.waitForFunction(
    () => game.actors[game.active].model.wardrobe.current.hand === "roseWhip",
  );
  await step(8);
  assert.equal(await gate(), false);
  assert.equal(await state(), true);
  assert.equal(await wall(), false);
  await noFlight();
  await page.keyboard.press("p");
  await crownPortal.waitFor({ state: "visible" });
  assert(await crownPortal.isEnabled());
  await page.keyboard.press("Escape");
  assert.deepEqual(
    await page.evaluate(() =>
      game.actors.map((a) => a.wallet.count("roseWhip")),
    ),
    [1, 1, 1],
  );
  assert.deepEqual(errors, []);
  await chartState("神木樹洞");
  console.log("Bridge, reward, arrival and reload passed");
} finally {
  await browser.close();
}
