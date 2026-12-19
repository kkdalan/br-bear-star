import assert from "node:assert/strict";
import { clickGround } from "./movement.mjs";

export async function checkArchipelago(page) {
  const failures = await page.evaluate(async () => {
    const {
      bridges,
      regions,
      onLand,
      crown,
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
    const { roads, shores, seaRoutes, centres } = await import(
      "/src/world/geography/plan.ts"
    );
    const { coastAt } = await import("/src/world/geography/field.ts");
    const { wading } = await import("/src/audio/habitat.ts");
    if (
      bridges.length !== 3 ||
      regions.length !== 16 ||
      seaRoutes.length !== 3 ||
      shores.length !== 4
    )
      issues.push("world topology");
    for (const { from, to } of seaRoutes) {
      const a = p(...from.at),
        b = p(...to.at);
      const middle = a.clone().lerp(b, 0.5);
      if (
        a.distanceTo(b) < 120 ||
        onLand(middle.x, middle.z) ||
        !continuousGround(a, b) ||
        !pathTo(a, b, []).length
      )
        issues.push("open water " + to.id);
    }
    // Cross the river beside the lighthouse bridge, then check a lake and open sea.
    const { seaLevel } = await import("/src/world/regions/lagoon/basin.ts");
    // The river, lake and open sea need distinct beds. All three plus
    // the inset lagoon and reef channel must allow a direct dive.
    const { below } = await import("/src/world/geography/waterCoordinates.ts");
    const { seafloor, reefWaterline, inlet } = await import(
      "/src/world/regions/reef/profile.ts"
    );
    const soundings = [
      [10, -35],
      [-67, -162],
      [35, -403],
      [56, 132],
      [292, 143],
      [356, 103],
    ];
    const [riverDepth, lakeDepth, seaDepth] = soundings.map(([x, z]) => {
      const [u, v] = below(x, z);
      const depth = seaLevel - heightAt(x, z);
      const column = reefWaterline - seafloor(u, v + inlet);
      if (!(depth > 0.4 && column > 2.5)) issues.push("water column " + [x, z]);
      return depth;
    });
    if (!(riverDepth < lakeDepth && lakeDepth < seaDepth))
      issues.push("flat seabed");
    const rock = p(229, -67);
    for (let i = 0; i < 100; i++) move(rock, p(0, -0.1));
    if (heightAt(rock.x, rock.z) <= seaLevel) issues.push("rocky landing");
    const river = p(10, -25);
    for (let i = 0; i < 100; i++) move(river, p(0, -0.1));
    for (const spot of [river, p(-64, -154), p(35, -403)]) {
      if (
        !free(spot.x, spot.z, []) ||
        heightAt(spot.x, spot.z) >= seaLevel - 0.4
      )
        issues.push("swimming depth " + [spot.x, spot.z]);
    }
    for (let i = 0; i < 100; i++) move(river, p(0, -0.1));
    if (river.z > -44.9 || wading(river.x, river.z))
      issues.push("river crossing");
    // Cross the large sandbar east of the mainland, from open water to
    // the crest and back into the sea on the opposite side.
    const beach = p(226, 61);
    for (const [z, swimming] of [
      [37, false],
      [13, true],
    ]) {
      if (!pathTo(beach, p(226, z), []).length)
        issues.push("sandbar route " + z);
      for (let i = 0; i < 240; i++) move(beach, p(0, -0.1));
      if (
        beach.distanceTo(p(226, z)) > 0.001 ||
        onLand(beach.x, beach.z) === swimming ||
        (swimming
          ? heightAt(beach.x, beach.z) >= seaLevel - 0.4
          : heightAt(beach.x, beach.z) <= seaLevel)
      )
        issues.push("sandbar crossing " + z);
    }
    for (const path of roads) {
      for (let j = 1; j < path.length; j++) {
        const a = p(...path[j - 1]),
          b = p(...path[j]);
        const count = Math.ceil(a.distanceTo(b) * 2);
        let h = heightAt(a.x, a.z);
        for (let i = 1; i <= count; i++) {
          const { x, z } = a.clone().lerp(b, i / count);
          const y = heightAt(x, z);
          if (coastAt(x, z) < 2 || !free(x, z, []) || Math.abs(y - h) > 0.4) {
            issues.push("blocked road " + [x, z]);
            break;
          }
          h = y;
        }
      }
    }
    // Sample real shore normals on the three landmasses and the offshore reef.
    for (const outline of shores) {
      let reached = 0;
      for (let i = 0; i < outline.length; i += 7) {
        const [x, z] = outline[i];
        const n = p(
          coastAt(x + 0.5, z) - coastAt(x - 0.5, z),
          coastAt(x, z + 0.5) - coastAt(x, z - 0.5),
        ).normalize();
        const start = p(x, z).addScaledVector(n, 1.5),
          outside = p(x, z).addScaledVector(n, -4);
        if (
          bridgeAt(x, z, 6) ||
          !free(start.x, start.z, []) ||
          onLand(outside.x, outside.z) ||
          !free(x, z, [])
        )
          continue;
        const end = start.clone();
        for (let s = 0; s < 60; s++) move(end, n.clone().multiplyScalar(-0.1));
        if (
          !free(end.x, end.z, []) ||
          end.distanceTo(outside) > 0.51 ||
          !wading(end.x, end.z) ||
          !continuousGround(start, outside)
        ) {
          issues.push("wading edge " + [x, z]);
          break;
        }
        for (let s = 0; s < 60; s++) move(end, n.clone().multiplyScalar(0.1));
        // At a narrow cape, distance to the nearest bank grows more
        // slowly than distance travelled. Check the actual waterline.
        if (wading(end.x, end.z) || coastAt(end.x, end.z) <= 0)
          issues.push(
            "blocked return " + [x, z, end.x, end.z, coastAt(end.x, end.z)],
          );
        reached++;
      }
      if (reached < 8) issues.push("missing shore coverage");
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
        // At a landing, the rails extend across the shoreline.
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
            (coastAt(outside.x, outside.z) < -1 &&
              !wading(outside.x, outside.z))
          )
            issues.push("walked through outside rail " + id);
        }
      }
    }
    for (const [a, b] of [
      [
        [0, -21],
        [0, -48],
      ],
      [
        [0, -48],
        [0, -21],
      ],
      [
        [-79, -105],
        [-46, -105],
      ],
      [
        [-61, -233],
        [-33, -233],
      ],
      [
        [-41, 1],
        [-117, -7],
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
    book.visit(crown.x - 44, crown.z);
    if ([...book.pages].some((r) => r.id === crown.id))
      issues.push("premature page");
    book.visit(crown.x - 30, crown.z);
    if (
      ![...book.pages].some((r) => r.id === crown.id) ||
      book.ink(crown.x, crown.z) !== 0
    )
      issues.push("exploration should be gradual");
    for (const r of regions) book.visit(r.x, r.z);
    const copy = new Exploration();
    copy.restore(book.progress, book.gridRadius);
    if (
      copy.pages.size !== regions.length ||
      copy.ink(crown.x, crown.z) !== 255 ||
      copy.ink(-4, -21) !== 255
    )
      issues.push("restored pages");
    const { migrateCoasts } = await import("/src/save/continent.ts");
    const legacy = {
      points: { bear: [140, 0, 0], cat: [-64, -17, 0], dog: [5, 6, 0] },
      layers: { dog: "stars" },
      explored: [180 * 361 + 320],
      gridRadius: 180,
    };
    migrateCoasts(legacy);
    const migrated = new Exploration();
    migrated.restore(legacy.explored, legacy.gridRadius);
    if (
      migrated.ink(crown.x, crown.z) !== 255 ||
      legacy.points.bear[0] !== crown.x ||
      legacy.points.cat[1] !== centres.pines[1] ||
      legacy.points.dog[0] !== 5
    )
      issues.push("save migration");
    return issues;
  });
  assert.deepEqual(failures, []);
  console.log(
    "PASS: mainland, straits and offshore reef, bridges and rails, 3 sea crossings, roads, legacy progress and 16 surface pages",
  );
  const key = (k) => page.keyboard.press(k);
  await key("1");
  await key("v");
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
  // Approach the summit along the old royal road using the live controller.
  await page.evaluate(async () => {
    const { heightAt } = await import("/src/world/layout.ts");
    const actor = game.actors[0],
      y = heightAt(41, -255);
    actor.pos.set(41, y, -255);
    actor.velocity.setScalar(0);
    game.orbit.center.set(41, y + 1.49, -255);
  });
  await key("v");
  await page.keyboard.down("Shift");
  await page.keyboard.down("ArrowRight");
  try {
    await page.waitForFunction(() => game.actors[0].pos.x > 66, null, {
      timeout: 41000,
    });
  } finally {
    await page.keyboard.up("ArrowRight");
    await page.keyboard.up("Shift");
  }
  await page.waitForTimeout(400);
  const pos = await page.evaluate(() => game.actors[0].pos.toArray());
  assert.equal(pos[1], 31);
  assert(pos[0] > 66 && pos[0] < 74);
  await key("Escape");
  const panel = page.locator("#island-map");
  assert.match(await panel.locator(".traveller").innerText(), /星冠王城/);
  assert.equal(await panel.locator("#map-title").textContent(), "附近地圖");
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
  await page.waitForFunction(() => window.game?.actors[0].pos.x > 66);
  await key("Escape");
  await key("ArrowLeft");
  assert.equal(await panel.locator("#map-title").textContent(), "星冠王城");
  assert.equal(await panel.locator("#sights [data-drawn]").count(), 1);
  await key("Escape");
  console.log(
    "PASS: click along coast, climb through the gate, read-only castle map and reload",
    pos,
  );
}
