import { chromium } from "playwright";
import assert from "node:assert/strict";

// An isolated legacy save has one actor on each old path and one at sea.
// The explored points deliberately differ from the current actor positions.
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1080, height: 720 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5186/");
  await page.waitForSelector("#play:enabled");
  await page.evaluate(() => {
    const ink = (x, z, r) => (z + r) * (2 * r + 1) + x + r;
    localStorage.setItem(
      "BrBearStar.island.v2",
      JSON.stringify({
        active: "bear",
        points: { bear: [0, 9, 0], cat: [0, 14, 0], dog: [0, 19, 0] },
        layers: { bear: "sky", cat: "stars", dog: "underwater" },
        otherPages: {
          sky: { radius: 30, progress: [ink(0, 17, 30)] },
          stars: { radius: 32, progress: [ink(-16, -1, 32)] },
        },
      }),
    );
  });
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt) await page.reload();
    await page.click("#play:enabled");
    const state = await page.evaluate(() => {
      const { actors, journal } = game;
      return {
        points: actors.map((a) => [a.layer, a.pos.x, a.pos.z]),
        ink: [journal.books.sky.ink(0, 121), journal.books.stars.ink(-56, -61)],
      };
    });
    assert.deepEqual(state.points, [
      ["sky", 0, 61],
      ["stars", 0, -8.5],
      ["underwater", 0, 19],
    ]);
    assert.deepEqual(state.ink, [255, 255]);
  }
  assert(
    await page.evaluate(
      () => JSON.parse(localStorage.getItem("BrBearStar.island.v2")).longTrails,
    ),
  );
  // The earlier 120 m climb was straight. A save on its first bend
  // should keep its lateral offset and journal ink, even on a second load.
  await page.addInitScript(() => {
    if (sessionStorage.getItem("tested-straight-trail")) return;
    sessionStorage.setItem("tested-straight-trail", "1");
    localStorage.setItem(
      "BrBearStar.island.v2",
      JSON.stringify({
        active: "cat",
        longTrails: true,
        points: { cat: [0.3, 106, 0] },
        layers: { cat: "sky" },
        otherPages: {
          sky: { radius: 132, progress: [(46 + 132) * 265 + 132] },
        },
      }),
    );
  });
  for (let i = 0; i < 2; i++) {
    await page.reload();
    await page.click("#play:enabled");
    const spot = await page.evaluate(() => [
      game.actors[1].pos.x,
      game.actors[1].pos.z,
      game.journal.books.sky.ink(6, 46),
    ]);
    assert(
      Math.abs(spot[0] - 5.9) < 0.01 && spot[1] === 106 && spot[2] === 255,
      JSON.stringify(spot),
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    "PASS: old sky and star paths, independent sea position and notebook ink survive migration and reload",
  );
} finally {
  await browser.close();
}
