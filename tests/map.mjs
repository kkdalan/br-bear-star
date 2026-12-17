import assert from "node:assert/strict";

// Paper coordinates stay independent of the dialog size, the menu and device scale.
export async function clickDrawing(page, x, y) {
  const [u, v] = await page.locator(".island-drawing").evaluate(
    (svg, [x, y]) => {
      const p = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM());
      return [p.x, p.y];
    },
    [x, y],
  );
  await page.mouse.click(u, v);
}
async function explorationAlpha(page) {
  return page.locator("#visited-shape").evaluate(async (mask) => {
    const image = new Image();
    image.src = mask.getAttribute("href");
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, 0, 0);
    const alpha = (x, y) =>
      ctx.getImageData(
        (x * image.width) / 1536,
        (y * image.height) / 1024,
        1,
        1,
      ).data[3];
    // Meadow, beach, windmill.
    return [alpha(768, 510), alpha(667, 163), alpha(485, 638)];
  });
}

async function checkShore(page) {
  const maxError = await page.evaluate(async () => {
    const { onPaper, onIsland } = await import("/src/ui/atlas/projection.ts");
    const { walkRadius } = await import("/src/world/layout.ts");
    let max = 0;
    for (let i = 0; i < 3600; i++) {
      const angle = (i * Math.PI) / 1800;
      const x = Math.cos(angle) * walkRadius,
        z = Math.sin(angle) * walkRadius;
      const paper = onPaper(x, z),
        point = onIsland(paper.x, paper.y);
      if (!point) return Infinity;
      max = Math.max(max, Math.hypot(point.x - x, point.y - z));
    }
    return max;
  });
  assert(maxError < 1e-6, "round trip at the coast");
}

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
  await checkShore(page);
  const [meadow, beach] = await explorationAlpha(page);
  assert.equal(meadow, 255);
  assert.equal(beach, 0);
  await clickDrawing(page, 1390, 300); // The sailboat is offshore.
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
  await clickDrawing(page, 1074, 474);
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
      await key("Escape");
      assert.deepEqual(await explorationAlpha(page), [255, 255, 255]);
      await page.reload();
      await page.click("#play");
      await page.waitForFunction(() => window.game?.actors[0].pos.y > 3.3);
      await key("2");
      await key("Tab");
      await page.click("#tab-map");
      assert.deepEqual(await explorationAlpha(page), [255, 255, 255]);
      assert.match(
        await page.locator('[data-pin="1"]').getAttribute("aria-label"),
        /操控中/,
      );
      await key("Tab");
      await key("1");
      console.log(
        "PASS: coast projection, sea clicks, exploration colour, shared trail restored in Tab map",
      );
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
