import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
// A short desktop sample, not a long-run benchmark. Use a fresh Chrome
// profile so neither the tour nor the offline save touches the player's game.
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (e) => {
  if (e.type() === "error") errors.push(e.text());
});
try {
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5186/");
  await page.click("#play");
  if (process.env.GAME_MINUTES !== undefined) {
    const minutes = Number(process.env.GAME_MINUTES);
    assert(minutes >= 0 && minutes < 1440, "GAME_MINUTES must be in [0, 1440)");
    await page.evaluate((m) => game.clock.restore(m, true), minutes);
  }
  console.log(
    "GPU",
    await page.evaluate(() => {
      const gl = game.renderer.getContext(),
        ext = gl.getExtension("WEBGL_debug_renderer_info");
      return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "unknown";
    }),
  );
  for (const [name, x, z, yaw, pitch, zoom] of [
    ["start", -2.2, 0, 0, 0.131, 1],
    ["bridge", 86, 0, -1.571, 0.11, 0.51],
    ["crown", 126, 0, -1.571, 0.2, 0.45],
  ]) {
    if (name !== "start")
      await page.evaluate(
        async ({ x, z, yaw, pitch, zoom }) => {
          const { heightAt } = await import("/src/world/layout.ts");
          const y = heightAt(x, z);
          game.actors[0].pos.set(x, y, z);
          game.orbit.center.set(x, y + 1.49, z);
          Object.assign(game.orbit, { yaw, pitch, zoom, distance: 9 / zoom });
        },
        { x, z, yaw, pitch, zoom },
      );
    await page.waitForTimeout(1400);
    console.log(
      name,
      await page.evaluate(async () => {
        const now = () => new Promise(requestAnimationFrame),
          start = performance.now(),
          intervals = [];
        let prev = start;
        for (let i = 0; i < 150; i++) {
          await now();
          const t = performance.now();
          intervals.push(t - prev);
          prev = t;
        }
        const { width, height } = game.renderer.domElement;
        return {
          fps: (150000 / (prev - start)).toFixed(1),
          p95: intervals.sort((a, b) => a - b)[142].toFixed(1),
          width,
          height,
        };
      }),
    );
  }
  await page.goto(pathToFileURL("BrBearStar.html").href);
  await page.waitForSelector("#play:enabled");
  assert.equal(await page.title(), "Br. Bear Star · 蜜灣群島");
  await page.evaluate(() => {
    localStorage.setItem(
      "BrBearCity.island.v2",
      JSON.stringify({
        active: "bear",
        points: { bear: [135.5, 0, 0], dog: [62, 0, 0], cat: [0, 0, 0] },
      }),
    );
  });
  await page.click("#play");
  await page.waitForTimeout(610);
  await page.keyboard.press("Escape");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  console.log(
    "offline map",
    await page.locator("#map-title").textContent(),
    await page.locator(".traveller").textContent(),
  );
  assert.equal(await page.locator("#map-title").textContent(), "星冠王城");
  assert.equal(await page.locator("#sights [data-drawn]").count(), 1);
  await page.keyboard.press("Escape");
  await page.keyboard.press("Tab");
  await page.click("#tab-map");
  assert.equal(await page.locator(".menu-row").count(), 4);
  console.log(
    "Offline copy loads a castle save, opens notebook and shows four pages, errors",
    errors,
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
