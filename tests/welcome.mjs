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
  const checkStack = async () => {
    const boxes = await page
      .locator("#welcome nav button")
      .evaluateAll((buttons) =>
        buttons.map((button) => button.getBoundingClientRect().toJSON()),
      );
    assert.equal(boxes.length, 3);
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
  await page.click(".settings-done");
  await page.click("#guide-button");
  assert.match(
    await page.innerText("#action-keys"),
    /J 跳躍.*S 坐下.*W 揮手.*B 吃東西/,
  );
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
  await page.click(".settings-done");
  await page.setViewportSize({ width: 1200, height: 760 });
  await page.reload();
  await ready();
  await press("Enter");
  await page.waitForSelector("#welcome", { state: "detached" });
  assert(await page.locator("footer").isHidden());
  assert(await page.locator("#menu-button").isVisible());
  await page.mouse.move(600, 395);
  await page.mouse.wheel(0, 100);
  await wait(() => Math.abs(game.orbit.zoom - Math.exp(-0.16)) < 0.001);
  await page.mouse.wheel(0, 2000);
  await wait(
    () =>
      game.orbit.zoom === 0.32 &&
      game.orbit.distance > 28 &&
      game.orbit.camera.position.y > 15,
  );
  await press("c");
  await wait(
    () => game.orbit.zoom === 1 && Math.abs(game.orbit.distance - 9) < 0.03,
  );
  await page.reload();
  await ready();
  assert.equal(await title.textContent(), "繼續遊戲");
  await page.click("#system-settings");
  await radio("speed", 1).check();
  await press("Escape");
  await page.click("#play");
  console.log(
    "PASS: title, keyboard navigation, guide, settings, persistence, zoom speed, wide view, reset, continue",
  );
}
