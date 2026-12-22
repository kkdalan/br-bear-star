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
  assert.equal(await menu.locator(".menu-row").count(), 0);
  const previous = menu.getByRole("button", { name: "上一位角色" });
  const next = menu.getByRole("button", { name: "下一位角色" });
  assert.deepEqual(await menu.locator(".page-tabs kbd").allTextContents(), ["L1", "R1"]);
  const switchButton = menu.locator(".showcase .menu-cta");
  assert(await switchButton.isDisabled());
  assert.doesNotMatch(
    await menu.locator(".profile").innerText(),
    /距離下次補給/,
  );
  const ratings = menu.locator(".ratings");
  assert.deepEqual(await ratings.locator("dt").allTextContents(), [
    "攻擊力",
    "防禦力",
    "速度",
    "靈性",
    "運氣",
    "免疫力",
  ]);
  const checkRatings = async (i) => {
    const values = await page.evaluate((index) => {
      const { attack, defense, speed, intelligence, luck, immunity } =
        game.actors[index].model.spec.ratings;
      return [attack, defense, speed, intelligence, luck, immunity];
    }, i);
    assert.deepEqual(
      await ratings.locator("dd").allTextContents(),
      values.map(String),
    );
    const inside = await ratings.locator(".radar").evaluate((chart) => {
      const bounds = chart.getBoundingClientRect();
      const paths = chart.querySelectorAll("[data-stat] path");
      return (
        paths.length >= 6 &&
        [...paths].every((path) => {
          const box = path.getBoundingClientRect();
          return (
            box.left >= bounds.left &&
            box.top >= bounds.top &&
            box.right <= bounds.right &&
            box.bottom <= bounds.bottom
          );
        })
      );
    });
    assert(inside, "Ability icons must stay inside the radar chart");
  };
  const portrait = menu.locator(".profile-name .profile-portrait");
  const bearPortrait = await portrait.innerHTML();
  const favoriteFood = menu.locator(".profile-fact:last-child b");
  await checkRatings(0);
  assert.equal(await favoriteFood.textContent(), "咖喱飯");
  assert.deepEqual(await menu.getByRole("tab").allTextContents(), [
    "角色",
    "任務",
    "行李",
    "旅行",
    "地圖",
    "設定",
  ]);
  const before = await frozen();
  await previous.click();
  await checkRatings(2);
  assert.equal(await active(), 0);
  await next.click();
  assert(await switchButton.isDisabled());
  await key("ArrowRight");
  assert.equal(await menu.locator(".profile-name h2").textContent(), "小貓");
  assert.equal(await menu.locator(".profile-name small").count(), 0);
  await checkRatings(1);
  assert.notEqual(await portrait.innerHTML(), bearPortrait);
  const bio = await menu.locator(".profile").boundingBox();
  const stats = await ratings.boundingBox();
  assert(Math.abs(bio.y - stats.y) < 1);
  assert(Math.abs(bio.height - stats.height) < 1);
  assert(Math.abs(bio.width - stats.width) < 1);
  const [outfit, food] = await menu
    .locator(".profile-fact")
    .evaluateAll((facts) =>
      facts.map((fact) => {
        const label = fact.querySelector("div").getBoundingClientRect();
        const value = fact.querySelector("b").getBoundingClientRect();
        return {
          top: label.top,
          bottom: label.bottom,
          inline:
            label.right <= value.left &&
            label.top < value.bottom &&
            label.bottom > value.top,
        };
      }),
    );
  assert(outfit.inline && food.inline && outfit.bottom < food.top);
  assert.equal(await favoriteFood.textContent(), "甜點");
  assert.equal(await switchButton.textContent(), "切換角色");
  assert(await switchButton.isEnabled());
  assert.match(await menu.locator(".profile-text").innerText(), /最愛的食物/);
  assert.equal(await menu.locator(".profile-fact canvas").count(), 0);
  const magic = menu.locator(".profile-text > .gauges + .profile-spells");
  assert.deepEqual(
    await magic
      .locator("svg path")
      .evaluateAll((paths) => paths.map((path) => path.getAttribute("d"))),
    await page.evaluate(() =>
      game.actors[1].combat.wand.known.slice(0, 8).map((spell) => spell.icon),
    ),
  );
  assert.equal(await magic.locator("button").count(), 0);
  const balance = menu.locator(".profile-spells + .coin-amount");
  for (const section of [magic, balance]) {
    assert(
      await section.evaluate(
        (el) => parseFloat(getComputedStyle(el).borderTopWidth) > 0,
      ),
    );
  }
  assert.match(
    await menu.locator(".coin-amount + .profile-fact").innerText(),
    /今天的穿搭/,
  );
  assert.equal(
    await balance.textContent(),
    await page.evaluate(() =>
      game.actors[1].wallet.coins.toLocaleString("zh-TW"),
    ),
  );
  assert.equal(await menu.locator(".profile-text .coin-amount").count(), 1);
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
  assert(await menu.isVisible());
  await key("Tab");
  assert(
    (await menu.isHidden()) && (await page.locator("#island-map").isHidden()),
  );
  assert.equal(await active(), 0);
  await key("Tab");
  await key("ArrowLeft");
  assert.equal(await active(), 0);
  await switchButton.click();
  assert.equal(await active(), 2);
  await pageIs("characters");
  await checkRatings(2);
  assert.equal(await favoriteFood.textContent(), "炸雞");
  assert.equal(await switchButton.textContent(), "使用中");
  assert(await switchButton.isDisabled());
  await key("Enter");
  await pageIs("characters");
  await key("e");
  await pageIs("quests");
  const trackedQuest = menu.locator('.menu-row[aria-current="true"]');
  const questPaw = ".menu-icon:last-child";
  assert(await trackedQuest.locator(questPaw).isVisible());
  await key("ArrowDown");
  assert(await trackedQuest.locator(questPaw).isVisible());
  assert(await menu.locator('.menu-row[aria-pressed="true"]').locator(questPaw).isHidden());
  await key("ArrowUp");
  assert(await ratings.isHidden());
  assert.match(await menu.getByRole("status").textContent(), /第一章　小熊的勇者夢/);
  await key("Enter");
  await key("e");
  await pageIs("bag");
  assert(await next.isHidden());
  assert(await menu.locator(".profile .menu-cta").isVisible());
  assert.deepEqual(
    await menu.locator(".bag-sections button").allTextContents(),
    ["服飾", "食物", "道具", "裝備"],
  );
  assert.equal(
    await menu.locator(".bag-sections [aria-pressed=true]").textContent(),
    "服飾",
  );
  await key("ArrowRight");
  await key("ArrowRight");
  assert.equal(await menu.locator(".profile-name h2").textContent(), "任意門");
  await key("ArrowRight");
  assert.equal(await menu.locator(".menu-row").first().textContent(), "短劍");
  await key("ArrowRight");
  assert.equal(await menu.locator(".menu-row").count(), 10);
  assert.equal(
    await menu.locator(".menu-row").first().textContent(),
    "檸檬黃上衣（預設）",
  );
  await menu.getByRole("button", { name: "森林綠帽 T" }).click();
  const worn = () => page.evaluate(() => game.actors[2].model.wardrobe.current);
  assert.equal((await worn()).body, undefined);
  await key("Enter");
  assert.equal((await worn()).body, "pupHoodPine");
  async function openSection(name) {
    if (await menu.isHidden()) await key("Tab");
    await menu.locator("#tab-bag").click();
    await menu.getByRole("button", { name, exact: true }).click();
  }
  await openSection("裝備");
  assert.deepEqual(await menu.locator(".menu-row").allTextContents(), [
    "短劍",
    "長劍",
    "盔甲",
    "魔法杖",
    "弓箭",
    "手槍",
    "衝鋒槍",
    "火箭筒",
    "狙擊槍",
    "極光狙擊槍",
  ]);
  await key("Enter");
  assert.equal((await worn()).body, "pupHoodPine");
  assert.equal((await worn()).hand, "sword");
  await openSection("裝備");
  await key("Enter");
  assert.equal((await worn()).hand, undefined);
  await openSection("服飾");
  await key("Enter");
  assert.equal((await worn()).body, undefined);
  const positions = () =>
    page.evaluate(() => game.actors.map((a) => [a.layer, a.pos.x, a.pos.z]));
  const origin = await positions();
  await openSection("道具");
  assert(await menu.isVisible());
  await menu.locator(".menu-cta").click();
  assert(await menu.isHidden());
  assert(await page.locator("body.placing-door").count());
  await key("Escape");
  assert.equal(await page.locator("body.placing-door").count(), 0);
  await openSection("道具");
  await key("Enter");
  const door = page.getByRole("dialog", { name: "任意門" });
  assert(await menu.isHidden());
  assert(await page.locator("body.placing-door").count());
  const doorway = () =>
    page.evaluate(() => {
      const leaf =
        game.actors[game.active].model.root.parent.getObjectByName("door-leaf");
      if (!leaf) return null;
      const door = leaf.parent;
      return {
        y: door.position.y,
        scale: door.scale.toArray(),
        open: Math.abs(leaf.rotation.y),
      };
    });
  const buried = await doorway();
  assert(buried && !buried.open);
  await page.waitForFunction(() => {
    const leaf =
      game.actors[game.active].model.root.parent.getObjectByName("door-leaf");
    return leaf && Math.abs(leaf.rotation.y) > 0.1;
  });
  const raised = await doorway();
  assert(raised && raised.y > buried.y + 4);
  assert.deepEqual(raised.scale, buried.scale);
  await door.waitFor({ state: "visible", timeout: 20000 });
  assert.equal(await doorway(), null);
  assert.equal(await door.locator("h2").textContent(), "時空轉移");
  const bubbles = door.locator(".portal-places img");
  assert.equal(await bubbles.count(), 24);
  await bubbles.evaluateAll((images) =>
    Promise.all(images.map((img) => img.decode())),
  );
  assert(await menu.isHidden());
  assert.equal(await door.locator(".portal-places button").count(), 24);
  const ring = door.locator(".portal-places button:visible");
  assert.equal(await ring.count(), 8);
  await door.getByRole("button", { name: "海底與星空" }).click();
  assert.equal(await ring.count(), 8);
  await door.getByRole("button", { name: "海底皇宮" }).click();
  assert(await page.locator("#portal-menu.pulling").isVisible());
  await key("Escape");
  assert(await door.isHidden());
  assert.deepEqual(await positions(), origin);
  await key("p");
  assert(await door.isVisible());
  await door.getByRole("button", { name: "城鎮與山林" }).click();
  await key("ArrowRight");
  assert.equal(await door.locator("button:focus").innerText(), "白帆燈塔");
  await key("Escape");
  await openSection("食物");
  assert.equal(await menu.locator(".menu-row").count(), 6);
  assert.equal(await menu.locator(".profile-name h2").textContent(), "炸雞");
  assert.match(await menu.locator(".profile-text").innerText(), /小狗的最愛/);
  await menu.getByRole("button", { name: "御飯糰" }).click();
  assert.equal(await menu.locator(".profile-name h2").textContent(), "御飯糰");
  await menu.getByRole("button", { name: "草莓牛奶" }).click();
  await menu.locator(".menu-cta").click();
  assert(await menu.isHidden());
  await page.waitForFunction(() => game.actors[2].eating.kind === "drink");
  await key("Tab");
  const paused = await frozen();
  await key("q");
  await pageIs("settings");
  await key("ArrowDown");
  await menu.locator(".menu-choices button").last().click();
  await key("ArrowUp");
  const guide = menu.getByRole("table", { name: "操作說明" });
  assert.deepEqual(await guide.getByRole("columnheader").allTextContents(), [
    "操作",
    "按鍵",
    "效果描述",
  ]);
  const jump = guide
    .getByRole("row")
    .filter({ has: page.getByRole("rowheader", { name: "跳躍" }) });
  assert.equal(await jump.locator("kbd").textContent(), "J 鍵");
  assert.equal(
    await guide
      .getByRole("row", { name: /^睡覺/ })
      .locator("kbd")
      .textContent(),
    "F 鍵",
  );
  assert.match(await jump.locator("td").last().textContent(), /不消耗\s*SP/);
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
  await page.waitForTimeout(900);
  assert(await menu.locator("#map-goal").isVisible());
  assert.deepEqual(await frozen(), paused);
  await menu.locator("#map-goal").click();
  await clickDrawing(page, 1074, 474);
  assert(await page.evaluate(() => !!game.walk.target));
  await menu.locator("#map-goal").click();
  assert(await menu.isVisible());
  assert.deepEqual(await frozen(), paused);
  assert.equal(await page.evaluate(() => game.walk.target), undefined);
  assert.match(await menu.locator(".menu-hints").innerText(), /前往/);
  await key("Tab");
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
