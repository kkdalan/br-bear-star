import assert from "node:assert/strict";

export async function checkClock(page) {
  const press = (key) => page.keyboard.press(key);
  const bag = async (section = "裝備") => {
    await press("Tab");
    await page.click("#tab-bag");
    await page
      .locator(".bag-sections button")
      .filter({ hasText: section })
      .click();
  };
  const time = () => page.evaluate(() => game.clock.minutes);
  const hud = page.locator("#watch-time");
  const face = page.locator("#game-menu .watch-face");

  const samples = await page.evaluate(async () => {
    const { GameClock } = await import("/src/environment/clock.ts");
    const clock = new GameClock();
    const read = () => [clock.period, clock.display, clock.pinned];
    const data = [read()];
    for (const m of [359, 719, 1079, 1439]) {
      clock.restore(m);
      data.push(read());
      clock.advance(1);
      data.push(read());
    }
    clock.advance(3 * 24 * 60 + 7.6);
    data.push(read());
    for (const invalid of [undefined, null, -1, 1440, NaN, "600"]) {
      clock.restore(invalid);
      if (clock.display !== "16:30" || clock.pinned)
        throw Error("invalid save time");
    }
    return data;
  });
  assert.deepEqual(samples, [
    ["下午", "16:30", false],
    ["深夜", "05:59", false],
    ["白天", "06:00", false],
    ["白天", "11:59", false],
    ["下午", "12:00", false],
    ["下午", "17:59", false],
    ["晚上", "18:00", false],
    ["晚上", "23:59", false],
    ["深夜", "00:00", false],
    ["深夜", "00:07", false],
  ]);
  await press("1");
  assert(await hud.isHidden());
  const scenes = [];
  for (const minutes of [540, 990, 1215, 150]) {
    scenes.push(
      await page.evaluate(async (m) => {
        game.clock.restore(m);
        await new Promise(requestAnimationFrame);
        const scene = game.actors[0].model.root.parent;
        const tower = scene.getObjectsByProperty("name", "tower-dial");
        const hands = tower.map((dial) =>
          dial.children.map((hand) => hand.rotation.z),
        );
        const key = scene.children.find(
          (o) => o.isDirectionalLight && o.castShadow,
        );
        return {
          fog: scene.fog.color.getHex(),
          illumination: key.intensity,
          glow: scene.getObjectByName("glazing").material.emissiveIntensity,
          hands,
        };
      }, minutes),
    );
  }
  assert.equal(new Set(scenes.map((x) => x.fog)).size, 4);
  assert(
    scenes[0].illumination > scenes[2].illumination &&
      scenes[2].illumination > scenes[3].illumination,
  );
  assert.equal(scenes[0].glow, 0);
  assert(scenes[2].glow > 0 && scenes[3].glow > 0);
  assert.equal(scenes[1].hands.length, 2);
  for (const [hour, minute] of scenes[1].hands) {
    assert(Math.abs(hour + Math.PI * 0.75) < 1e-6);
    assert(Math.abs(minute + Math.PI) < 1e-6);
  }

  await page.evaluate(() => game.clock.restore(990));
  await bag();
  assert.equal(await page.locator(".menu-row").count(), 10);
  assert.equal(await page.locator(".profile-name h2").textContent(), "手錶");
  assert.equal(await face.locator("span").textContent(), "下午");
  assert.equal(await face.locator("b").textContent(), "16:30");
  const paused = await time();
  await page.waitForTimeout(300);
  assert.equal(await time(), paused);
  await press("Enter");
  await page.keyboard.press("Tab");
  await hud.waitFor({ state: "visible" });
  assert(await page.evaluate(() => !game.actors[0].eating.kind));
  await page.waitForFunction(() => game.clock.minutes >= 991);
  assert.equal(await hud.locator("b").textContent(), "16:31");
  await page.evaluate(() => game.clock.restore(1439, true));
  await page.waitForFunction(
    () => document.querySelector("#watch-time b").textContent === "23:59",
  );
  await page.waitForFunction(
    () => document.querySelector("#watch-time b").textContent === "00:00",
  );
  assert.equal(await hud.locator("span").textContent(), "深夜");
  await press("Escape");
  const atMap = await time();
  await page.waitForTimeout(180);
  assert.equal(await time(), atMap);
  await press("Escape");
  await page.evaluate(() => game.clock.restore(1292, true));
  await bag();
  const saved = await time();
  await page.reload();
  await page.waitForSelector("#play:enabled");
  assert.equal(await time(), 990);
  assert(await hud.isHidden());
  await page.click("#play");
  await hud.waitFor({ state: "visible" });
  const restored = await time();
  assert(restored >= saved && restored < saved + 2);
  await bag();
  assert.equal(await face.locator("span").textContent(), "晚上");
  await page.getByRole("button", { name: "收起畫面時鐘" }).click();
  await page.keyboard.press("Tab");
  await hud.waitFor({ state: "hidden" });

  await bag("食物");
  assert.equal(await page.locator(".profile-name h2").textContent(), "炸雞");
  await press("Enter");
  assert(await page.locator("#game-menu").isHidden());
  await page.waitForFunction(() => game.actors[0].eating.kind === "chicken");
  await press("2");
  await bag("食物");
  assert.equal(await page.locator(".menu-row").count(), 6);
  assert.equal(await page.getByRole("button", { name: "手錶" }).count(), 0);
  await press("Tab");
  console.log(
    "PASS: 24h cycle, 4 skies, glowing windows, tower hands, bear watch, pin/hide, midnight, pause, reload and snacks",
  );
}

export async function checkOfflineWatch(page) {
  await page.keyboard.press("1");
  await page.keyboard.press("Tab");
  await page.click("#tab-bag");
  await page.keyboard.press("ArrowLeft");
  const face = page.locator(".watch-face");
  assert.equal(await face.locator("span").textContent(), "下午");
  const display = await face.locator("b").textContent();
  assert.match(display, /^16:3\d$/);
  await page.getByRole("button", { name: "在畫面顯示時間" }).click();
  await page.keyboard.press("Tab");
  await page.locator("#watch-time").waitFor({ state: "visible" });
  assert.equal(await page.locator("#watch-time span").textContent(), "下午");
  console.log("PASS: offline watch and 24h display");
}
