import assert from "node:assert/strict";
import { clickGround } from "./movement.mjs";

export async function checkArchipelago(page) {
  const failures = await page.evaluate(async () => {
    const { bridges, regions, onLand, crown } = await import(
      "/src/world/archipelago/regions.ts"
    );
    const { heightAt } = await import("/src/world/layout.ts");
    const { free, move } = await import("/src/physics/move.ts");
    const { pathTo } = await import("/src/physics/path.ts");
    const { Exploration } = await import("/src/world/exploration.ts");
    const p = (x, z) => game.actors[0].pos.clone().set(x, 0, z);
    const issues = [];
    if (bridges.length !== 14 || regions.length !== 9)
      issues.push("world topology");
    for (const b of bridges) {
      const line = (t) => p(b.x + b.u * t, b.z + b.v * t);
      let prev = 0;
      for (let t = -1; t < b.length + 1; t += 0.1) {
        const { x, z } = line(t),
          y = heightAt(x, z);
        if (!free(x, z, []) || Math.abs(prev - y) > 0.1)
          issues.push(b.from.id + " to " + b.to.id);
        prev = y;
      }
      for (const side of [-1, 1]) {
        const rail = line(b.length / 2);
        for (let i = 0; i < 60; i++)
          move(rail, p(b.v * 0.1 * side, -b.u * 0.1 * side));
        if (
          !onLand(rail.x, rail.z) ||
          rail.distanceTo(line(b.length / 2)) > 2.03
        )
          issues.push("left the bridge");
      }
    }
    for (const [a, b] of [
      [
        [-48, 40],
        [136, 0],
      ],
      [
        [0, -56],
        [-58, -18],
      ],
      [
        [50, -5],
        [138, 4],
      ],
    ]) {
      let start = p(...a);
      const route = pathTo(start, p(...b), []);
      for (const next of route) {
        const count = Math.ceil(start.distanceTo(next) / 0.12);
        for (let i = 0; i <= count; i++) {
          const { x, z } = start.clone().lerp(next, i / count);
          if (!free(x, z, [])) issues.push("invalid shortcut");
        }
        start = next;
      }
      if (start.distanceTo(p(...b)) > 0.01)
        issues.push("unreached destination");
    }
    const book = new Exploration();
    book.restore([28 * 57 + 28, 7 * 57 + 24]);
    if (book.ink(-4, -21) !== 255 || book.pages.size !== 1)
      issues.push("old island progress");
    book.visit(96, 0);
    if ([...book.pages].some((r) => r.id === crown.id))
      issues.push("premature page");
    book.visit(110, 0);
    if (
      ![...book.pages].some((r) => r.id === crown.id) ||
      book.ink(135, 0) !== 0
    )
      issues.push("exploration should be gradual");
    for (const r of regions) book.visit(r.x, r.z);
    const copy = new Exploration();
    copy.restore(book.progress, book.gridRadius);
    if (
      copy.pages.size !== 9 ||
      copy.ink(135, 0) !== 255 ||
      copy.ink(-4, -21) !== 255
    )
      issues.push("restored pages");
    return issues;
  });
  assert.deepEqual(failures, []);
  console.log(
    "PASS: fourteen bridge decks and rails, long paths, legacy exploration and all nine surface pages",
  );
  const key = (k) => page.keyboard.press(k);
  await key("1");
  await key("c");
  await page.evaluate(() => {
    const actor = game.actors[0];
    actor.pos.set(24, 0, 0);
    actor.velocity.setScalar(0);
    actor.sitting = false;
    game.orbit.center.set(24, 1.49, 0);
    Object.assign(game.orbit, { pitch: 1.03, zoom: 0.55, distance: 16.36 });
  });
  await page.waitForTimeout(500);
  const height = await page.evaluate(async () =>
    (await import("/src/world/layout.ts")).heightAt(29, 0),
  );
  await clickGround(page, 29, 0, height);
  await page.waitForFunction(
    () => !game.walk.target && game.actors[0].pos.x > 28.9,
    null,
    { timeout: 4900 },
  );
  // Walk the full eastbound route using the production input and physics loop.
  await key("c");
  await page.keyboard.down("Shift");
  await page.keyboard.down("ArrowRight");
  try {
    await page.waitForFunction(() => game.actors[0].pos.x > 134, null, {
      timeout: 41000,
    });
  } finally {
    await page.keyboard.up("ArrowRight");
    await page.keyboard.up("Shift");
  }
  await page.waitForTimeout(400);
  const pos = await page.evaluate(() => game.actors[0].pos.toArray());
  assert.equal(pos[1], 14);
  assert(pos[0] > 134 && pos[0] < 138);
  await key("Escape");
  const panel = page.locator("#island-map");
  assert.match(await panel.locator(".traveller").innerText(), /星冠王城/);
  assert.equal(await panel.locator("#sights [data-drawn]").count(), 3);
  await key("ArrowLeft");
  assert.equal(await panel.locator("#map-title").textContent(), "星冠王城");
  assert.equal(await panel.locator("[data-pin]").count(), 1);
  await page.mouse.click(600, 380);
  assert.deepEqual(
    await page.evaluate(() => game.actors[0].pos.toArray()),
    pos,
  );
  await page.reload();
  await page.click("#play");
  await page.waitForFunction(() => window.game?.actors[0].pos.x > 134);
  await key("Escape");
  await key("ArrowLeft");
  assert.equal(await panel.locator("#map-title").textContent(), "星冠王城");
  assert.equal(await panel.locator("#sights [data-drawn]").count(), 1);
  await key("Escape");
  console.log(
    "PASS: click onto deck, run across maple and climb through the gate, read-only castle map and reload",
    pos,
  );
}
