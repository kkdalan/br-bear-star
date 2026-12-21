import { chooseHero } from "./start.mjs";
import assert from "node:assert/strict";

export async function checkWelcome(page) {
  const press = (key) => page.keyboard.press(key);
  const wait = (test) => page.waitForFunction(test, null, { timeout: 10000 });
  const ready = () => page.waitForSelector("#play:enabled");
  const title = page.locator("#play span");
  const radio = (key, i) =>
    page.locator(`#shortcuts [name="${key}"][value="${i}"]`);
  await ready();
  assert.equal(await page.title(), "Br. Bear Star · 從蜜灣到星空");
  assert(
    await page
      .getByRole("img", { name: "Br. Bear Star 從蜜灣到星空" })
      .isVisible(),
  );
  assert.equal(
    await page.locator("header strong").textContent(),
    "Br. Bear Star",
  );
  assert.equal(await title.textContent(), "開始遊戲");
  assert(await page.locator("header").isHidden());
  assert(await page.locator("footer").isHidden());
  await press("Escape");
  assert(await page.locator("#island-map").isHidden());
  const checkStack = async (count = 3) => {
    const boxes = await page
      .locator("#welcome nav button")
      .evaluateAll((buttons) =>
        buttons.map((button) => button.getBoundingClientRect().toJSON()),
      );
    assert.equal(boxes.length, count);
    for (const [i, box] of boxes.entries()) {
      assert(box.left >= 0 && box.right <= page.viewportSize().width);
      assert(box.top >= 0 && box.bottom <= page.viewportSize().height);
      if (i > 0) {
        assert(boxes[i - 1].bottom < box.top);
        assert(Math.abs(boxes[i - 1].left - box.left) < 1);
      }
    }
  };
  await checkStack();
  await press("ArrowDown");
  assert(await page.locator("#guide-button:focus").count());
  await press("ArrowDown");
  assert(await page.locator("#system-settings:focus").count());
  await press("Enter");
  assert(await page.getByRole("dialog", { name: "系統設定" }).isVisible());
  await radio("quality", 0).check();
  await wait(
    () => game.renderer.getPixelRatio() === Math.min(1, devicePixelRatio * 0.8),
  );
  await radio("speed", 2).check();
  await page.click('#shortcuts [data-layout="jsw"]');
  await press("Escape");
  await page.click("#guide-button");
  const guide = page.locator("#guide .key-guide");
  assert.deepEqual(await guide.getByRole("columnheader").allTextContents(), [
    "操作",
    "按鍵",
    "效果描述",
  ]);
  for (const [action, key] of [
    ["跳躍", "J"],
    ["休息", "S"],
    ["揮手", "W"],
    ["吃東西", "B"],
    ["睡覺", "F"],
  ]) {
    const row = guide
      .getByRole("row")
      .filter({
        has: page.getByRole("rowheader", { name: action, exact: true }),
      });
    assert.equal(await row.locator("kbd").textContent(), key + " 鍵");
  }
  await press("Escape");
  assert(await page.locator("#guide").isHidden());

  // Changing settings alone must not create a game save or write the portrait poses.
  await page.reload();
  await ready();
  assert.equal(await title.textContent(), "開始遊戲");
  assert.equal(
    await page.evaluate(() => localStorage.getItem("BrBearStar.island.v2")),
    null,
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await checkStack();
  await page.click("#system-settings");
  assert(await radio("quality", 0).isChecked());
  assert(await radio("speed", 2).isChecked());
  assert.equal(
    await page.getAttribute('#shortcuts [data-layout="jsw"]', "aria-pressed"),
    "true",
  );
  await radio("quality", 1).check();
  await page.click('#shortcuts [data-layout="wasd"]');
  await page.click("#shortcuts .shortcut-title button");
  await page.setViewportSize({ width: 1200, height: 760 });
  await page.reload();
  await ready();
  await press("Enter");
  const friends = page.locator("#protagonist div button");
  await friends.nth(2).hover();
  await wait(() => game.actors[2].wave > 0);
  assert.equal(await friends.nth(2).getAttribute("aria-pressed"), "true");
  await press("ArrowLeft");
  assert.equal(await friends.first().getAttribute("aria-pressed"), "true");
  await press("Enter");
  await page.waitForSelector("#welcome[data-phase=dive]");
  await wait(() => game.actors[0].entry?.cover > 0.8);
  assert.equal(await page.evaluate(() => game.actors[0].bed.owner), "bear");
  await page.waitForSelector('#welcome[data-phase="eyes"]');
  const input = page.getByRole("textbox", { name: "我是誰？" });
  await input.waitFor();
  const confirmName = page.locator(".name-prompt button");
  await input.fill("　 ");
  assert(await confirmName.isDisabled());
  await press("Enter");
  assert(await input.isVisible());
  await input.fill("熊🐾小貓小犬麻糬球");
  assert.equal(await input.inputValue(), "熊🐾小貓小犬麻糬");
  assert.equal(await page.textContent("#name-count"), "8 / 8");
  const heroName = "蜂蜜奶油麻糬小熊";
  await input.fill(" " + heroName + " ");
  assert.equal(await input.inputValue(), heroName);
  await input.dispatchEvent("compositionstart");
  await press("Enter");
  await input.dispatchEvent("compositionend");
  await press("Escape");
  assert(await input.isVisible());
  assert(await page.locator(".story-skip").isHidden());
  assert(
    await page.evaluate(() => {
      const a = game.actors[game.active];
      return (
        !a.model.head.visible &&
        a.entry.cover === 1 &&
        !localStorage.getItem("BrBearStar.island.v2")
      );
    }),
  );
  await press("Enter");
  await page.waitForSelector('#welcome[data-phase="wake"]');
  await wait(() => game.actors[0].model.head.visible);
  assert.equal(await page.evaluate(() => game.actors[0].name), heroName);
  await page.waitForSelector("#welcome", { state: "detached" });
  assert(
    await page.evaluate(async () => {
      const a = game.actors[0];
      const { byBed } = await import("/src/world/buildings/bed.ts");
      const { shopAt } = await import("/src/world/buildings/dimensions.ts");
      const home = shopAt(a.pos.x, a.pos.z);
      return (
        a.restPose === "standing" &&
        !a.entry &&
        home?.owner === "bear" &&
        byBed(home, a.pos.x, a.pos.z)
      );
    }),
  );
  // Outdoor zoom limits only apply after leaving the cabin.
  await page.evaluate(() => {
    game.actors[0].pos.set(0, 0, 0);
    game.orbit.center.set(0, 1.04, 0);
  });
  assert(await page.locator("footer").isHidden());
  assert(await page.locator("#menu-button").isVisible());
  await page.waitForFunction(() => game.orbit.distance > 0);
  const initialDistance = await page.evaluate(() => {
    const { camera, groupWidth } = game.orbit;
    return Math.max(
      7.8,
      groupWidth / (2 * camera.aspect * Math.tan((camera.fov * Math.PI) / 360)),
    );
  });
  await press("v");
  await page.mouse.move(600, 395);
  await page.mouse.wheel(0, 100);
  await wait(() => Math.abs(game.orbit.zoom - Math.exp(-0.16)) < 0.001);
  await page.mouse.wheel(0, 2000);
  await wait(
    () =>
      game.orbit.zoom === 0.08 &&
      game.orbit.distance > 90 &&
      game.orbit.camera.position.y > 60,
  );
  await page.mouse.wheel(0, -3000);
  await wait(() => game.orbit.zoom === 4.2 && game.orbit.distance < 2);
  await press("v");
  await page.waitForFunction(
    (distance) =>
      game.orbit.zoom === 1 && Math.abs(game.orbit.distance - distance) < 0.03,
    initialDistance,
  );
  await page.reload();
  await ready();
  assert.equal(await title.textContent(), "繼續遊戲");
  await checkStack(4);
  const saved = () =>
    page.evaluate(() => localStorage.getItem("BrBearStar.island.v2"));
  const before = await saved();
  assert.deepEqual(JSON.parse(before).names, { bear: heroName });
  await press("ArrowDown");
  assert(await page.locator("#new-game:focus").count());
  await press("Enter");
  assert(await page.locator("#restart-cancel:focus").count());
  const buttons = page.locator("#restart button");
  assert.deepEqual(await buttons.allTextContents(), ["確認", "取消"]);
  const [left, right] = await buttons.evaluateAll((nodes) =>
    nodes.map((node) => node.getBoundingClientRect().toJSON()),
  );
  assert(left.x < right.x && Math.abs(left.width - right.width) < 1);
  assert.equal(left.height, right.height);
  await press("ArrowLeft");
  assert(await page.locator("#restart-confirm:focus").count());
  await press("ArrowRight");
  assert(await page.locator("#restart-cancel:focus").count());
  await press("Enter");
  assert(await page.locator("#restart").isHidden());
  await page.click("#new-game");
  await press("Escape");
  assert(await page.locator("#restart").isHidden());
  assert.equal(await saved(), before);
  await page.click("#system-settings");
  await radio("speed", 1).check();
  await press("Escape");
  await page.click("#play");
  await page.evaluate(() => {
    game.actors[0].vitals.damage(18);
    game.actors[0].supplies.take("healthPotion");
  });
  await page.reload();
  await ready();
  assert.equal(JSON.parse(await saved()).vitals.bear.hp, 82);
  await press("Enter");
  await wait(() => !document.querySelector("#welcome"));
  assert.equal(await page.evaluate(() => game.actors[0].vitals.hp), 82);
  assert.equal(await page.evaluate(() => game.actors[0].name), heroName);
  assert.equal(
    await page.getAttribute("#views button", "aria-label"),
    "操控" + heroName,
  );
  await page.reload();
  await ready();
  await page.click("#new-game");
  await press("ArrowLeft");
  await press("Enter");
  await chooseHero(page);
  const fresh = JSON.parse(await saved());
  assert.equal(fresh.active, "bear");
  assert.deepEqual(fresh.names, { bear: "小熊" });
  assert.equal(fresh.vitals.bear.hp, 100);
  assert.equal(fresh.supplies.bear.healthPotion, 100);
  assert.equal(fresh.minutes, 990);
  assert.equal(
    await page.evaluate(
      () => JSON.parse(localStorage.getItem("BrBearStar.preferences")).speed,
    ),
    1,
  );
  console.log(
    "PASS: title, settings, first-person naming, wake, camera, continue and restart",
  );
}
