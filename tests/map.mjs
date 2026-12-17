import assert from "node:assert/strict";

export async function checkIslandMap(page) {
  const panel = page.getByRole("dialog", { name: "蜜灣島" });
  const key = (k) => page.keyboard.press(k);
  const positions = () =>
    page.evaluate(() => game.actors.map((a) => a.pos.toArray()));
  const place = async (x, z) => {
    await page.evaluate(
      ([x, z]) => {
        game.actors[0].pos.set(x, 0, z);
        game.actors[0].velocity.setScalar(0);
        game.actors[1].pos.set(0.99, 0, 0);
        game.actors.forEach((a) => (a.sitting = false));
      },
      [x, z],
    );
  };
  await key("1");
  await place(-0.95, 0);
  await key("Escape");
  assert(await panel.isVisible());
  const frozen = await positions();
  const viewport = page.viewportSize();
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [800, 800],
  ]) {
    await page.setViewportSize({ width, height });
    assert(
      await panel.evaluate((dialog) => {
        const rect = dialog.getBoundingClientRect();
        const land = dialog.querySelector("#map-land").getBoundingClientRect();
        const hint = dialog.querySelector(".map-hint").getBoundingClientRect();
        return (
          rect.top >= 0 &&
          rect.bottom <= innerHeight &&
          land.left >= rect.left &&
          land.right <= rect.right &&
          land.top >= rect.top &&
          land.bottom <= hint.top &&
          hint.bottom <= rect.bottom
        );
      }),
      "clipped map " + width + "x" + height,
    );
  }
  await page.setViewportSize(viewport);
  assert.equal(await panel.locator("[data-pin]").count(), 3);
  assert.equal(await panel.locator("[data-place]").count(), 4);
  await key("2");
  await key("ArrowLeft");
  await page.waitForTimeout(150);
  assert.deepEqual(await positions(), frozen);
  assert.equal(await page.evaluate(() => game.active), 0);
  await key("Escape");
  assert(await panel.isHidden());
  await key("2");
  await page.click("#map-button");
  assert.match(await panel.locator(".map-hint").innerText(), /小貓/);
  await page.click("#map-close");
  await key("Escape");
  const island = await panel.locator("#map-land").boundingBox();
  await page.mouse.click(
    island.x + island.width * 0.75,
    island.y + island.height * 0.46,
  );
  const target = await page.evaluate(() => game.walk.target?.toArray());
  assert(target && Math.hypot(target[0] - 14, target[2] + 2.24) < 0.2);
  assert(await panel.isHidden());
  await page.waitForFunction(() => game.actors[1].pos.x > 1.4);
  assert.deepEqual((await positions())[0], frozen[0]);
  await key("Escape");
  assert.equal(await page.evaluate(() => game.walk.target), undefined);
  await key("Escape");
  await key("1");
  console.log(
    "PASS: Esc, pause, close button, map projection, cat navigation and cancel",
  );

  for (const [name, from, x, y, z] of [
    ["貝殼海灘", [-4.6, -16.8], -4.6, 0, -20.8],
    ["風車山丘", [-6, 8], -13, 3.35, 8],
    ["蜜糖小城", [3, 13], 9, 0, 13],
  ]) {
    await place(...from);
    await key("Escape");
    await panel.getByRole("button", { name: "走到" + name }).click();
    assert(await panel.isHidden());
    await page.waitForFunction(() => !game.walk.target, null, {
      timeout: 6500,
    });
    const [hero, other] = await positions();
    assert(
      Math.hypot(hero[0] - x, hero[1] - y, hero[2] - z) < 0.06,
      name + " " + hero,
    );
    assert.deepEqual(other, [0.99, 0, 0]);
    await page.waitForTimeout(350);
    await page.screenshot({ path: "/tmp/spot-" + name + ".png" });
    if (name === "風車山丘") {
      await page.reload();
      await page.click("#play");
      await page.waitForFunction(() => window.game?.actors[0].pos.y > 3.3);
    }
    console.log("PASS: reached", name, hero);
  }
  await key("c");
  await page.keyboard.down("ArrowUp");
  await page.waitForFunction(() => game.actors[0].pos.z < 11.8);
  await page.waitForTimeout(270);
  await page.keyboard.up("ArrowUp");
  const [[x, , z]] = await positions();
  assert(Math.hypot(x - 10.3, z - 8.6) >= 3.009, "entered storefront");
  console.log("PASS: hill save restored, collision at storefront");
}
