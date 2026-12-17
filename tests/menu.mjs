import { clickDrawing } from "./map.mjs";
import assert from "node:assert/strict";

// Enable the optional on-screen controls for the existing pointer tests.
export async function showButtons(page) {
  const menu = page.locator("#game-menu");
  assert(await page.locator("#actions").isHidden());
  assert(await page.locator("#views").isHidden());
  await page.click("#menu-button");
  await menu.locator("#tab-settings").click();
  assert.match(await menu.locator(".key-guide").innerText(), /跳躍/);
  await menu.getByRole("button", { name: "畫面按鈕", exact: true }).click();
  await menu.getByRole("button", { name: "顯示", exact: true }).click();
  await page.keyboard.press("Tab");
  await menu.waitFor({ state: "hidden", timeout: 3000 });
  assert(await page.locator("#actions").isVisible());
}

export async function checkMenu(page) {
  const key = (k) => page.keyboard.press(k);
  const menu = page.locator("#game-menu");
  const active = () => page.evaluate(() => game.active);
  const pageIs = async (name) =>
    assert.equal(await menu.getAttribute("data-page"), name);
  const frozen = () =>
    page.evaluate(() => [
      game.orbit.yaw,
      game.orbit.zoom,
      ...game.actors.map((a) => [
        a.pos.toArray(),
        a.pose.phase,
        a.model.root.rotation.y,
        a.sitting,
        a.wave,
      ]),
    ]);
  await key("1");
  await key("Tab");
  await pageIs("characters");
  assert.equal(await menu.getByRole("tab").count(), 5);
  const before = await frozen();
  await key("ArrowDown");
  assert.equal(await menu.locator(".profile-name h2").textContent(), "小貓");
  assert.equal(await active(), 0);
  const box = await menu.locator(".showcase canvas").boundingBox();
  const x = box.x + box.width / 2,
    y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + box.width * 0.28, y, { steps: 6 });
  await page.mouse.up();
  await page.mouse.wheel(0, -380);
  await page.waitForTimeout(200);
  assert.deepEqual(await frozen(), before);
  await key("Escape");
  assert(
    (await menu.isHidden()) && (await page.locator("#island-map").isHidden()),
  );
  assert.equal(await active(), 0);
  await key("Tab");
  await key("ArrowUp");
  await key("Enter");
  assert.equal(await active(), 2);
  await key("Tab");
  await key("e");
  await pageIs("bag");
  assert.equal(await menu.locator(".menu-row").count(), 6);
  assert.equal(await menu.locator(".profile-name h2").textContent(), "炸雞");
  assert.match(await menu.locator(".profile-text").innerText(), /小狗的最愛/);
  await menu.getByRole("button", { name: "御飯糰" }).click();
  assert.equal(await menu.locator(".profile-name h2").textContent(), "御飯糰");
  await menu.getByRole("button", { name: "草莓牛奶" }).click();
  await menu.locator(".menu-cta").click();
  await page.waitForFunction(() => game.actors[2].eating.kind === "drink");
  await key("Tab");
  const paused = await frozen();
  await key("q");
  await pageIs("settings");
  await key("ArrowDown");
  await menu.locator(".menu-choices button").last().click();
  await key("ArrowUp");
  assert.match(await menu.locator(".key-guide").innerText(), /跳躍\s*J/);
  await key("ArrowDown");
  await key("ArrowRight");
  assert.equal(
    await page.evaluate(() => localStorage.getItem("BrBearStar.keyboard")),
    "wasd",
  );
  await key("ArrowDown");
  await key("ArrowLeft");
  assert.equal(await page.evaluate(() => game.renderer.getPixelRatio()), 0.8);
  await key("ArrowRight");
  await key("ArrowDown");
  await key("ArrowRight");
  assert.equal(
    await page.evaluate(
      () => JSON.parse(localStorage.getItem("BrBearStar.preferences")).speed,
    ),
    2,
  );
  await key("ArrowLeft");
  assert.deepEqual(await frozen(), paused);
  await key("q");
  await pageIs("map");
  assert.equal(await menu.locator("[data-pin]").count(), 3);
  await key("ArrowDown");
  await key("Enter");
  await key("Space");
  assert.equal(await menu.locator("#map-title").textContent(), "蜜灣小鎮");
  await menu.locator(".menu-row").nth(0).click();
  assert.equal(await menu.locator("#map-title").textContent(), "世界全圖");
  await menu.locator(".menu-row").nth(1).click();
  assert.equal(await menu.locator("#map-title").textContent(), "蜜灣小鎮");
  await menu.locator('[data-place="0"]').click();
  await clickDrawing(page, 1074, 474);
  assert(await menu.isVisible());
  assert.deepEqual(await frozen(), paused);
  assert.equal(await page.evaluate(() => game.walk.target), undefined);
  assert.doesNotMatch(
    await menu.locator(".menu-hints").innerText(),
    /前往|走過去/,
  );
  await key("Escape");
  await key("Escape");
  assert.equal(await page.locator("#island-map [data-pin]").count(), 3);
  assert.equal(await page.locator("#island-map .marked").count(), 0);
  await key("Escape");
  assert.equal(await page.evaluate(() => game.walk.target), undefined);
  assert(await menu.isHidden());
  console.log(
    "PASS: Tab, preview without moving actors, keyboard and mouse, favorites, snack, settings, embedded and quick maps",
  );
}
