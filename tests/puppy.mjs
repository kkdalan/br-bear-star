import { clickGround } from "./movement.mjs";
import assert from "node:assert/strict";

export async function checkPuppy(page) {
  const wait = (fn) => page.waitForFunction(fn, null, { timeout: 9000 });
  const key = (k) => page.keyboard.press(k);
  const all = () =>
    page.evaluate(() => game.actors.map((a) => a.pos.toArray()));
  // Verify the original two-slot save loads without moving either resident.
  await page.goto("about:blank");
  // pagehide saves the current session, so import the legacy fixture before the next app starts.
  const entry = process.env.GAME_URL || "http://127.0.0.1:5186/";
  await page.addInitScript(() => {
    if (
      location.protocol !== "http:" ||
      sessionStorage.getItem("playedLegacyFixture")
    )
      return;
    sessionStorage.setItem("playedLegacyFixture", "1");
    localStorage.removeItem("BrBearStar.island.v2");
    localStorage.setItem(
      "BrBearCity.island.v1",
      JSON.stringify({
        active: 1,
        points: [
          [-0.95, 0, 0.2],
          [0.99, 0, -0.1],
        ],
      }),
    );
  });
  await page.goto(entry);
  await page.waitForSelector("#play:enabled");
  assert.equal(await page.textContent("#play span"), "繼續遊戲");
  await page.click("#play");
  await wait(
    () =>
      window.game?.actors.length === 3 && game.renderer.info.render.calls > 0,
  );
  assert.equal(await page.evaluate(() => game.active), 1);
  const old = await all();
  assert(
    Math.abs(old[0][0] + 0.95) < 0.001 && Math.abs(old[1][0] - 0.99) < 0.001,
  );
  const gap = await page.evaluate(
    async () => (await import("/src/physics/move.ts")).plushSpacing,
  );
  assert(old[2][0] - old[1][0] >= gap - 0.0001);
  await page.getByRole("button", { name: "操控小狗" }).click();
  assert.equal(await page.evaluate(() => game.active), 2);
  await page.keyboard.down("ArrowUp");
  await wait(() => game.actors[2].pos.z < -1);
  await page.keyboard.up("ArrowUp");
  await wait(() => game.actors[2].velocity.length() < 0.01);
  assert.deepEqual((await all()).slice(0, 2), old.slice(0, 2));
  const actions = page.locator("#actions");
  await actions.getByRole("button", { name: "跳躍" }).click();
  await wait(() => game.actors[2].h > 0.32);
  await wait(() => game.actors[2].h === 0);
  await actions.getByRole("button", { name: "休息" }).click();
  await actions.getByRole("button", { name: "揮手" }).click();
  await wait(
    () => game.actors[2].pose.sit > 0.92 && game.actors[2].pose.wave > 0.82,
  );
  await key("Escape");
  assert.match(await page.locator(".map-hint").innerText(), /小狗/);
  assert.equal(await page.locator("[data-pin]").count(), 3);
  await key("Escape");
  const saved = await all();
  await page.reload();
  await page.waitForSelector("#play:enabled");
  const before = await page.evaluate(() =>
    localStorage.getItem("BrBearStar.island.v2"),
  );
  await page.reload();
  await page.waitForSelector("#play:enabled");
  assert.equal(
    await page.evaluate(() => localStorage.getItem("BrBearStar.island.v2")),
    before,
  );
  await page.click("#play");
  await wait(() => window.game?.active === 2);
  const restored = await all();
  saved.forEach((p, i) =>
    p.forEach((v, j) => assert(Math.abs(v - restored[i][j]) < 0.001)),
  );
  assert.equal(
    await page.evaluate(
      () => JSON.parse(localStorage.getItem("BrBearStar.island.v2")).active,
    ),
    "dog",
  );
  console.log(
    "PASS: legacy save, individual dog movement, jump, sit, wave, map, restore by ID",
  );
  await page.evaluate(() => {
    const [bear, cat, dog] = game.actors;
    bear.pos.set(-1, 0, 0);
    cat.pos.set(1, 0, 0);
    dog.pos.set(-3.2, 0, 0);
    Object.assign(game.orbit, {
      pitch: 0.9,
      yaw: Math.PI,
      zoom: 0.45,
      distance: 20,
    });
  });
  await key("1");
  await key("3");
  await page.waitForTimeout(850);
  // Click beyond two neighbours and track minimum clearance to each one.
  await clickGround(page, 3.8, -0.28);
  assert(await page.evaluate(() => game.walk.target?.x > 3.45));
  const result = await page.evaluate(async () => {
    const [bear, cat, dog] = game.actors;
    let nearest = Infinity;
    const limit = performance.now() + 8500;
    while (game.walk.target && performance.now() < limit) {
      nearest = Math.min(
        nearest,
        dog.pos.distanceTo(bear.pos),
        dog.pos.distanceTo(cat.pos),
      );
      await new Promise(requestAnimationFrame);
    }
    return { nearest, end: dog.pos.x, walking: !!game.walk.target };
  });
  assert(
    result.nearest >= gap - 0.001 && result.end > 3.45 && !result.walking,
    JSON.stringify(result),
  );
  assert.deepEqual((await all()).slice(0, 2), [
    [-1, 0, 0],
    [1, 0, 0],
  ]);
  console.log("PASS: dog navigates around two stationary plushes", result);
}
