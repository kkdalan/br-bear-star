import assert from "node:assert/strict";
import { clickGround } from "./movement.mjs";

export async function checkArchipelago(page) {
  const failures = await page.evaluate(async () => {
    const {
      bridges,
      regions,
      onLand,
      crown,
      shoreWidth,
      bridgeAt,
      deckHeight,
      railLimit,
      continuousGround,
      walkerRegion,
    } = await import("/src/world/archipelago/regions.ts");
    const { heightAt } = await import("/src/world/layout.ts");
    const { bridgeShape } = await import("/src/world/archipelago/bridges.ts");
    const { free, move } = await import("/src/physics/move.ts");
    const { pathTo } = await import("/src/physics/path.ts");
    const { Exploration } = await import("/src/world/exploration.ts");
    const p = (x, z) => game.actors[0].pos.clone().set(x, 0, z);
    const issues = [];
    if (bridges.length !== 14 || regions.length !== 9)
      issues.push("world topology");
    const { seaLevel } = await import("/src/world/regions/lagoon/basin.ts");
    const { wading } = await import("/src/audio/habitat.ts");
    for (const r of regions) {
      let reached = 0;
      for (let i = 0; i < 24; i++) {
        const a = (i * Math.PI) / 12,
          u = Math.cos(a),
          v = Math.sin(a);
        const at = (offset) =>
          p(r.x + u * (r.r + offset), r.z + v * (r.r + offset));
        const start = at(-1.8),
          edge = at(shoreWidth),
          outside = at(shoreWidth + 0.6);
        if (
          bridgeAt(edge.x, edge.z, 3) ||
          !free(start.x, start.z, []) ||
          !free(edge.x, edge.z, [])
        )
          continue;
        if (heightAt(start.x, start.z) < seaLevel) continue; // Lagoon channel
        const end = start.clone();
        for (let step = 0; step < 55; step++) move(end, p(u * 0.1, v * 0.1));
        const depth = seaLevel - heightAt(end.x, end.z);
        if (
          end.distanceTo(edge) > 0.01 ||
          depth < 0.2 ||
          depth >= 0.4 ||
          !wading(end.x, end.z) ||
          walkerRegion("surface", end.x, end.z) !== r ||
          !continuousGround(start, end) ||
          onLand(outside.x, outside.z) ||
          continuousGround(start, outside)
        ) {
          issues.push("shelf " + r.id + " " + i + " " + depth);
        }
        for (let step = 0; step < 42; step++) move(end, p(-u * 0.1, -v * 0.1));
        if (end.distanceTo(start) > 0.01)
          issues.push("return " + r.id + " " + i);
        reached++;
      }
      if (reached < 8) issues.push("too few accessible shores " + r.id);
    }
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
        const cross = (d) => p(b.v * d * side, -b.u * d * side);
        // At a landing, both sides of the rail are inside the coastal disc.
        // A centre-of-span check alone missed the original sinking bug.
        for (const t of [
          bridgeShape.landingDepth,
          b.length - bridgeShape.landingDepth,
          b.length / 2,
        ]) {
          const id = b.from.id + "-" + b.to.id + " " + side + " @ " + t;
          const rail = line(t);
          for (let i = 0; i < 16; i++) move(rail, cross(0.3));
          if (
            !free(rail.x, rail.z, []) ||
            Math.abs(rail.distanceTo(line(t)) - railLimit) > 0.001 ||
            Math.abs(heightAt(rail.x, rail.z) - deckHeight(b, rail.x, rail.z)) >
              0.001
          )
            issues.push("rail slide " + id);
          if (t === b.length / 2) continue;
          // Restore a plush that had been saved in the floor beside a post.
          const sunk = line(t).add(cross(2.03));
          if (
            free(sunk.x, sunk.z, []) ||
            Math.abs(heightAt(sunk.x, sunk.z) - deckHeight(b, sunk.x, sunk.z)) >
              0.001
          )
            issues.push("unsupported plank " + id);
          move(sunk, p(0, 0));
          if (sunk.distanceTo(rail) > 0.001) issues.push("old save " + id);
          const outside = line(t).add(cross(4.25));
          if (!free(outside.x, outside.z, [])) continue;
          if (continuousGround(line(t), outside))
            issues.push("shortcut across rail " + id);
          for (let i = 0; i < 16; i++) move(outside, cross(-0.3));
          if (
            outside.distanceTo(line(t)) < bridgeShape.halfWidth + 0.94 ||
            bridgeAt(outside.x, outside.z) ||
            !wading(outside.x, outside.z)
          )
            issues.push("walked through outside rail " + id);
        }
      }
    }
    for (const [a, b] of [
      // Walking to the shallows and back must go around the end post.
      [
        [28, 0],
        [28, -4.6],
      ],
      [
        [28, -4.6],
        [28, 0],
      ],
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
    "PASS: nine wading shelves, fourteen bridges including both sides of every landing, long paths, legacy exploration and all nine surface pages",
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
