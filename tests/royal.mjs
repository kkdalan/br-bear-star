import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1100, height: 700 },
  });
  const errors = [];
  page.on("pageerror", (e) => {
    console.error(e.message);
    errors.push(e.message);
  });
  const key = "BrBearStar.island.v2";
  await page.addInitScript((key) => {
    if (!localStorage.getItem(key))
      localStorage.setItem(
        key,
        JSON.stringify({
          continents: 1,
          windingTrail: true,
          longTrails: true,
          chapterStep: 8,
          crossedHollow: true,
          active: "bear",
          points: {
            bear: [68, -258, Math.PI],
            cat: [65, -255, 0],
            dog: [62, -256, 0],
          },
        }),
      );
  }, key);
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5173/");
  async function start() {
    await page.click("#play:enabled", { timeout: 25000 });
    await page.waitForSelector("#welcome", { state: "detached" });
  }
  await start();
  const wait = (ms) => page.waitForTimeout(ms);
  const shot = async (name) => {
    if (process.env.STORY_PREVIEWS)
      await page.screenshot({
        path: process.env.STORY_PREVIEWS + "/" + name + ".jpg",
      });
  };
  const state = () =>
    page.evaluate((k) => JSON.parse(localStorage.getItem(k)).chapterStep, key);
  const step = async (n) => {
    await page.waitForFunction(
      ([k, n]) => JSON.parse(localStorage.getItem(k)).chapterStep === n,
      [key, n],
      { timeout: 35000 },
    );
    console.log("Step", n);
  };
  const visit = async (x, z) => {
    await page.evaluate(
      async ([x, z]) => {
        const { heightAt } = await import("/src/world/layout.ts");
        const a = game.actors[0];
        a.ground();
        a.pos.set(x, heightAt(x, z), z);
        a.model.root.rotation.y = Math.PI;
        game.orbit.center.copy(a.pos);
        game.orbit.yaw = 0;
        game.orbit.pitch = 0.26;
        game.orbit.zoom = 0.78;
      },
      [x, z],
    );
    await wait(550);
  };
  const interact = async (n) => {
    await page.waitForSelector(".story-action:visible", { timeout: 7000 });
    await page.keyboard.press("f");
    await step(n);
  };
  const stats = () =>
    page.evaluate(() => game.actors.map((a) => [a.ratings, a.abilities.run]));
  const base = await stats();
  await step(8);
  const approaches = await page.evaluate(async () => {
    const { pathTo } = await import("/src/physics/path.ts");
    const { king, shrine, lodge, court } = await import(
      "/src/world/royalRoad.ts"
    );
    const point = ({ x, z }) => game.actors[0].pos.clone().set(x, 0, z);
    const legs = [
      [{ x: 62, z: -255 }, king],
      [court, king],
      [shrine, lodge],
    ];
    return legs.map(([a, b]) => pathTo(point(a), point(b), []).length > 0);
  });
  assert.deepEqual(approaches, [true, true, true]);
  await visit(70.55, -258);
  await shot("king");
  await page.evaluate(() =>
    game.actors[0].model.wardrobe.set({ hand: "wand" }),
  );
  await interact(9);
  const together = async () =>
    assert(
      await page.evaluate(() =>
        game.actors.every((a) => a.pos.distanceTo(game.actors[0].pos) < 2.5),
      ),
    );
  await together();
  const battle = async (n, name) => {
    await page.waitForFunction(
      (n) => game.enemy.pack.some((m) => m.trialStep === n && m.root.visible),
      n,
      { timeout: 8000 },
    );
    await wait(650);
    await shot(name);
    await page.keyboard.press("4");
    for (let i = 0; i < 13 && (await state()) === n; i++) {
      await page.waitForFunction(
        () => !game.enemy.locked && !game.actors[0].combat.busy,
      );
      if ((await state()) !== n) break;
      await page.keyboard.press("x");
      await wait(285);
    }
    if ((await state()) === n) {
      console.log(
        await page.evaluate(() => [
          game.actors[0].pos.toArray(),
          game.actors[0].vitals.mp,
          game.enemy.target?.root.name,
          game.enemy.target?.hp,
          game.enemy.target?.root.position.toArray(),
        ]),
      );
      await shot("stuck");
    }
    await step(n + 1);
  };
  await battle(9, "tiger");
  await battle(10, "lion");
  await battle(11, "cobra");
  assert.deepEqual(await stats(), base);
  await visit(70.55, -258);
  await interact(13);
  await wait(1150);
  await shot("ceremony");
  await page.waitForSelector(".chapter-toast:visible");
  await page.waitForFunction(() =>
    document.querySelector(".chapter-toast").textContent.includes("我認可"),
  );
  const boosted = await stats();
  base.forEach(([ratings, run], i) => {
    for (const k in ratings) assert.equal(boosted[i][0][k], ratings[k] + 5);
    assert(boosted[i][1] > run);
  });
  await page.reload();
  await start();
  await step(13);
  assert.deepEqual(await stats(), boosted);
  await page.keyboard.press("Tab");
  await page.waitForSelector(".honor-badge:visible");
  await wait(450);
  await shot("badge");
  await page.keyboard.press("Tab");
  await visit(171, -109);
  await interact(14);
  await wait(900);
  await together();
  await shot("prayer");
  await wait(2300);
  await visit(183, -95.7);
  await interact(15);
  await wait(1100);
  await shot("guest");
  await page.waitForFunction(() =>
    document.querySelector(".story-caption").textContent.includes("窗外"),
  );
  await wait(950);
  await shot("eyes");
  await step(16);
  await battle(16, "lamp");
  await battle(17, "fox");
  await page.waitForFunction(
    () =>
      game.actors[0].model.root.parent
        .getObjectByName("月兔御守")
        ?.children.some((o) => o.isPointLight && o.intensity >= 32),
    null,
    { timeout: 30000 },
  );
  await together();
  await shot("rescue");
  await step(19);
  await wait(800);
  await shot("dawn");
  assert(
    await page.evaluate(
      () => game.clock.minutes >= 380 && game.clock.minutes < 390,
    ),
  );
  await page.reload();
  await start();
  await step(19);
  assert.deepEqual(await stats(), boosted);
  assert.deepEqual(errors, []);
  console.log("All trials, knighting, shrine, night battle and rescue passed");
} finally {
  await browser.close();
}
