import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({ viewport: { width: 1100, height: 780 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.route("**/__dual-sense", (r) => r.fulfill({ status: 204 }));
  await p.addInitScript(() => {
    window.pad = {
      connected: true,
      mapping: "standard",
      index: 0,
      id: "DualSense Wireless Controller",
      axes: [0, 0, 0, 0],
      buttons: Array.from({ length: 18 }, () => ({ pressed: false, value: 0 })),
    };
    Object.defineProperty(navigator, "getGamepads", { value: () => [pad] });
  });
  const tap = async (i) =>
    p.evaluate(async (i) => {
      const frame = () => new Promise((r) => requestAnimationFrame(r));
      pad.buttons[i].pressed = true;
      await frame();
      await frame();
      pad.buttons[i].pressed = false;
      await frame();
      await frame();
    }, i);
  const ready = () => p.waitForSelector("#play:enabled", { timeout: 60000 });
  await p.goto((process.env.GAME_URL || "http://127.0.0.1:5173/") + "?gamepad");
  await ready();
  await p.click("#play");
  await p.locator("#protagonist div button").first().click();
  await p.waitForSelector('.story-skip svg[aria-label="Options"]');
  if (process.env.SHOTS)
    await p
      .locator(".story-skip")
      .screenshot({ path: "/tmp/br-skip-options.png" });
  await tap(9);
  await p.waitForSelector("#hero-name", { timeout: 2200 });
  await tap(9);
  assert(await p.locator("#hero-name").isVisible());
  await p.fill("#hero-name", "蜜糖小熊");
  await p.keyboard.press("Enter");
  await tap(9);
  await p.waitForSelector("#welcome", { state: "detached", timeout: 2400 });
  assert.equal(await p.locator("dialog[open]").count(), 0);
  console.log("Options skips the intro and wake-up but never naming");
  await tap(9);
  await tap(4);
  await p.waitForSelector("#tab-settings[aria-selected=true]");
  await tap(12);
  await p.waitForSelector(".menu-settings .menu-cta");
  if (process.env.SHOTS)
    await p.screenshot({ path: "/tmp/br-exit-settings.png" });
  await tap(0);
  await p.waitForSelector("#return-title[open]");
  if (process.env.SHOTS)
    await p
      .locator("#return-title")
      .screenshot({ path: "/tmp/br-return-title.png" });
  await tap(1);
  assert(await p.locator("#return-title").isHidden());
  assert(await p.locator("#game-menu").isVisible());
  await p.locator(".menu-settings .menu-cta").click();
  await p.keyboard.press("Escape");
  assert(await p.locator("#return-title").isHidden());
  await p.keyboard.press("Enter");
  await p.waitForSelector("#return-title[open]");
  await p.evaluate(() => {
    const orig = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      if (k === "BrBearStar.island.v2")
        throw new DOMException("Storage full", "QuotaExceededError");
      return orig.call(this, k, v);
    };
    window.restoreStorage = () => (Storage.prototype.setItem = orig);
  });
  await tap(0);
  assert.match(await p.locator("#return-note").textContent(), /無法儲存/);
  await p.evaluate(() => restoreStorage());
  await tap(1);
  console.log("Cancel and failed saves stay in game");
  await tap(0);
  await p.waitForSelector("#return-title[open]");
  await Promise.all([
    p.waitForEvent("framenavigated", { timeout: 6500 }),
    p.evaluate(() => (pad.buttons[0].pressed = true)),
  ]);
  await ready();
  const saved = await p.evaluate(() =>
    JSON.parse(localStorage.getItem("BrBearStar.island.v2")),
  );
  assert.equal(saved.names.bear, "蜜糖小熊");
  await p.click("#play");
  await p.waitForSelector("#welcome", { state: "detached" });
  assert.equal(await p.evaluate(() => game.actors[0].nickname), "蜜糖小熊");
  assert.deepEqual(errors, []);
  console.log("Save, return and continue passed");
} finally {
  await browser.close();
}
