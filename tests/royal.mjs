import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1100, height: 700 },
  });
  await page.route("**/__dual-sense", (r) => r.fulfill({ status: 204 }));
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
      { timeout: 85000 },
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
  const atNight = (step, t) =>
    page.waitForFunction(
      ([step, t]) => game.night?.stage === step && game.night.time >= t,
      [step, t],
      { timeout: 90000 },
    );
  await atNight(15, -1.03);
  assert(
    await page.evaluate(
      () =>
        game.actors[0].pose.recline > 0.95 &&
        game.actors.slice(1).every((a) => a.pose.recline < 0.3),
    ),
  );
  await atNight(15, 1.68);
  assert(
    await page.evaluate(() => game.actors.every((a) => a.pose.recline > 0.98)),
  );
  await shot("guest");
  await atNight(15, 4.72);
  await shot("scorpion");
  await atNight(15, 6.45);
  await shot("wake");
  await atNight(15, 8.84);
  await shot("venom");
  await page.keyboard.press("x");
  await page.waitForFunction(
    () =>
      document.querySelector(".night-raid output").textContent === "反擊成功",
  );
  await atNight(15, 9.97);
  await page.keyboard.press("z");
  await page.waitForFunction(
    () => document.querySelector(".night-raid output").textContent === "閃過了",
  );
  await page.keyboard.down("c");
  await atNight(15, 13.5);
  assert.equal(await state(), 15);
  assert(
    await page.evaluate(
      () => game.actors[0].vitals.hp >= 95 && game.actors[0].vitals.hp < 100,
    ),
  );
  await page.keyboard.down("ArrowUp");
  await step(16);
  await page.keyboard.up("ArrowUp");
  await atNight(16, 0.65);
  await shot("escape");
  await atNight(16, 3.76);
  await shot("siege");
  assert.equal(
    await page.evaluate(
      () =>
        game.actors[0].model.root.parent
          .getObjectByName("聽楓宿・毒蠍夜襲")
          .children.filter((o) => o.name === "黑甲毒蠍" && o.visible).length,
    ),
    10,
  );
  await atNight(17, 2.97);
  await shot("crossfire");
  await atNight(18, 2.7);
  await page.keyboard.up("c");
  assert(
    await page.evaluate(() =>
      game.actors[0].model.root.parent
        .getObjectByName("月光結界")
        ?.children.some((o) => o.isPointLight && o.intensity >= 32),
    ),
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
  await page.keyboard.press("Tab");
  await page.keyboard.press("e");
  await page.locator(".menu-row").filter({ hasText: "榻榻米上的黑影" }).click();
  await page.waitForFunction(
    () => document.querySelector(".maple-album img")?.naturalWidth > 100,
  );
  const photo = () => page.locator(".maple-album img").getAttribute("alt");
  assert.equal(await photo(), "第一個進入夢鄉");
  await page.keyboard.press("ArrowRight");
  assert.equal(await photo(), "聽楓宿的三張床");
  await page.waitForFunction(
    () => document.querySelector(".maple-album img")?.naturalWidth > 100,
  );
  const prints = await page.evaluate(() =>
    Object.values(
      JSON.parse(localStorage.getItem("BrBearStar.mapleAlbum")),
    ).map((value) => value.length),
  );
  assert.equal(prints.length, 9);
  assert(prints.every((size) => size > 12000));
  await shot("album");
  await page.keyboard.press("Tab");
  assert.deepEqual(errors, []);
  console.log("All trials, knighting, shrine, night battle and rescue passed");
} finally {
  await browser.close();
}
