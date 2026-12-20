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
  const reef = process.env.GAME_REEF === "1";
  if (reef) {
    await page.evaluate(() => {
      localStorage.setItem(
        "BrBearStar.island.v2",
        JSON.stringify({
          active: "bear",
          points: { bear: [0, -38, 0] },
          layers: { bear: "underwater" },
          longTrails: true,
        }),
      );
    });
  }
  await page.click("#play");
  if (await page.locator("#protagonist").isVisible())
    await page.click("#protagonist div button:first-child");
  if (reef)
    await page.waitForFunction(() => game.actors[0].layer === "underwater");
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
  const views = reef
    ? [
        ["reef gate", 0, -38, 0, 0.15, 0.72],
        ["coral market", 10.85, -55.53, -0.9, 0.18, 0.81],
        ["pearl palace", 0, -109, 0, 0.09, 0.36],
      ]
    : [
        ["start", -2.2, 0, 0, 0.131, 1],
        ["bridge", -62, -105, -1.571, 0.11, 0.51],
        ["crown", 59, -255, -1.571, 0.2, 0.45],
      ];
  for (const [name, x, z, yaw, pitch, zoom] of views) {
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
    if (reef) {
      const frame = await page.evaluate(() => {
        const bear = game.actors[game.active],
          scene = bear.model.root.parent;
        return {
          x: bear.pos.x,
          z: bear.pos.z,
          open: scene.getObjectByName("inner-court")?.visible,
          lit: scene
            .getObjectByName("festival-lights")
            ?.children.some((o) => o.isPointLight && o.intensity > 0),
        };
      });
      assert(Math.hypot(frame.x - x, frame.z - z) < 0.3);
      if (name === "coral market") assert(frame.lit);
      assert.equal(frame.open, name === "pearl palace");
    }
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
  assert.equal(await page.title(), "Br. Bear Star · 從蜜灣到星空");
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
  if (await page.locator("#protagonist").isVisible())
    await page.click("#protagonist div button:first-child");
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
