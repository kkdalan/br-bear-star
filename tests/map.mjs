import { clickGround } from "./movement.mjs";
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
    return [alpha(768, 510), alpha(705, 242), alpha(591, 635)];
  });
}

async function checkShore(page) {
  const maxError = await page.evaluate(async () => {
    const { sheet } = await import("/src/ui/atlas/sketchbook.ts");
    const { regions } = await import("/src/world/regions/index.ts");
    let max = 0;
    for (const page of [undefined, ...regions]) {
      const { paper, world } = sheet(page);
      for (const r of regions) {
        const [x, z] = world(...paper(r.x, r.z).toArray());
        max = Math.max(max, Math.hypot(x - r.x, z - r.z));
      }
    }
    return max;
  });
  assert(maxError < 1e-6, "round trip at the coast");
}

export async function checkIslandMap(page) {
  const panel = page.getByRole("dialog", { name: "小熊的地圖簿" });
  const key = (k) => page.keyboard.press(k);
  const positions = () =>
    page.evaluate(() => game.actors.map((a) => a.pos.toArray()));
  const place = async (x, z) => {
    await page.evaluate(
      ([x, z]) => {
        game.actors[0].pos.set(x, 0, z);
        game.actors[0].velocity.setScalar(0);
        game.actors[1].pos.set(0.99, 0, 0);
        game.actors[2].pos.set(15, 0, -4);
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
  assert.equal(await panel.locator("[data-place]").count(), 13);
  const view = () =>
    panel.locator("#paper-view").evaluate((g) => {
      const m = g.transform.baseVal.consolidate().matrix;
      return [m.a, m.e, m.f];
    });
  assert.equal(await panel.locator("#map-title").textContent(), "附近地圖");
  const before = await view(),
    saved = await positions();
  assert(before[0] > 2);
  const screen = await panel.locator(".island-drawing").boundingBox();
  const u = screen.x + screen.width * 0.55,
    v = screen.y + screen.height * 0.51;
  await page.mouse.move(u, v);
  await page.mouse.wheel(0, -90);
  await page.waitForFunction(
    (zoom) =>
      document.querySelector("#paper-view").transform.baseVal.consolidate()
        .matrix.a > zoom,
    before[0],
  );
  const after = await view();
  for (const [i, c] of [
    [1, 1536 * 0.55],
    [2, 1024 * 0.51],
  ])
    assert(
      Math.abs((c - before[i]) / before[0] - (c - after[i]) / after[0]) < 1,
      "cursor anchor",
    );
  await page.mouse.down();
  await page.mouse.move(u + 61, v - 52, { steps: 5 });
  await page.mouse.up();
  const shifted = await view();
  assert(shifted[1] > after[1] && shifted[2] < after[2]);
  await panel.getByRole("button", { name: "回到所在位置" }).click();
  assert.deepEqual(await view(), before);
  await panel.getByRole("button", { name: "回到全圖" }).click();
  assert.deepEqual(await view(), [1, 0, 0]);
  const minus = panel.getByRole("button", { name: "縮小地圖" });
  const plus = panel.getByRole("button", { name: "放大地圖" });
  assert(await minus.isDisabled());
  await plus.click();
  await minus.click();
  assert.deepEqual(await view(), [1, 0, 0]);
  assert(await minus.isDisabled());
  for (let i = 0; i < 10 && (await plus.isEnabled()); i++) await plus.click();
  assert.equal((await view())[0], 16);
  assert(await plus.isDisabled());
  await panel.getByRole("button", { name: "回到全圖" }).click();
  assert.deepEqual(await view(), [1, 0, 0]);
  assert.equal(await panel.locator("#map-title").textContent(), "世界全圖");
  assert.deepEqual(await positions(), saved);
  console.log(
    "PASS: local map, zoom at cursor, drag, locate, whole chart, no movement",
  );
  await panel.getByRole("button", { name: "下一張地圖" }).click();
  assert.equal(await panel.locator("#map-title").textContent(), "蜜灣小鎮");
  const [meadow, beach] = await explorationAlpha(page);
  assert.equal(meadow, 255);
  assert.equal(beach, 0);
  await clickDrawing(page, 1390, 300);
  const paw = panel.locator("#map-goal");
  assert(await paw.isVisible());
  await paw.click();
  assert.equal(await page.evaluate(() => game.walk.target), undefined);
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
        const land = dialog
          .querySelector(".island-drawing")
          .getBoundingClientRect();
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
  assert.equal(await panel.locator(".island-drawing [role=button]").count(), 0);
  await panel.locator('[data-place="0"]').click();
  assert.deepEqual(
    await page.evaluate(() => game.walk.target?.toArray()),
    [-4.6, 0, -20.8],
  );
  await paw.click();
  await panel.locator('[data-pin="1"]').click({ force: true });
  assert(await panel.isVisible());
  assert.equal(await page.evaluate(() => game.walk.target), undefined);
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
  assert(await panel.isHidden());
  assert.equal(await page.evaluate(() => game.walk.target), undefined);
  assert.deepEqual(await positions(), frozen);
  await key("1");
  console.log(
    "PASS: quick map targets the real landmark, paw cancels, avatar does not move",
  );

  for (const [name, from, x, y, z] of [
    ["貝殼海灘", [-4.6, -16.8], -4.6, 0, -20.8],
    // Start outside the expanded fashion shop, at the foot of the slope.
    ["風車山丘", [-10.5, 8], -13, 3.35, 8],
    ["蜜糖小城", [3, 12.2], 9, 0, 12.2],
  ]) {
    await place(...from);
    // Aim the camera along the street in town, away from the shop roofs.
    await page.evaluate(async (inTown) => {
      const { heightAt } = await import("/src/world/layout.ts");
      const { x, z } = game.actors[0].pos;
      const orbit = game.orbit;
      orbit.center.set(x, heightAt(x, z) + 1.49, z);
      Object.assign(orbit, {
        yaw: inTown ? -Math.PI / 2 : 0,
        pitch: inTown ? 0.6 : 1.05,
        zoom: 0.45,
        distance: 20,
      });
    }, name === "蜜糖小城");
    await page.waitForTimeout(600);
    await clickGround(page, x, z, y);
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
      await key("ArrowRight");
      assert.deepEqual(await explorationAlpha(page), [255, 255, 255]);
      await page.reload();
      await page.click("#play");
      await page.waitForFunction(() => window.game?.actors[0].pos.y > 3.3);
      await key("2");
      await key("Tab");
      await page.click("#tab-map");
      assert.equal(await page.locator("#map-title").textContent(), "世界全圖");
      assert.equal(
        await page
          .locator("#paper-view")
          .evaluate((g) => g.transform.baseVal.consolidate().matrix.a),
        1,
      );
      await key("ArrowDown");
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
  await key("v");
  await page.keyboard.down("ArrowUp");
  await page.waitForFunction(() => game.actors[0].pos.z < 11.8);
  await page.waitForTimeout(270);
  await page.keyboard.up("ArrowUp");
  const [[x, , z]] = await positions();
  assert(z >= 10.2 && z < 11.8, "street approach " + [x, z]);
  console.log("PASS: hill save restored, collision at storefront");
}
