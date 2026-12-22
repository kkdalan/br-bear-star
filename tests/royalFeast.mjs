import assert from "node:assert/strict";
import { chromium } from "playwright";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ viewport: { width: 1100, height: 780 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.route("**/__dual-sense", (r) => r.fulfill({ status: 204 }));
  await p.addInitScript(() =>
    localStorage.setItem(
      "BrBearStar.island.v2",
      JSON.stringify({
        continents: 1,
        windingTrail: true,
        longTrails: true,
        chapterStep: 13,
        crossedHollow: true,
        active: "bear",
        points: { bear: [75, -255, 1.57], cat: [-4, 0, 0], dog: [3, 3, 0] },
      }),
    ),
  );
  await p.goto(process.env.GAME_URL || "http://127.0.0.1:5173/");
  await p.click("#play:enabled", { timeout: 80000 });
  await p.waitForSelector("#welcome", { state: "detached" });

  await p.waitForSelector(".story-action:visible");
  await p.keyboard.press("f");
  await p.waitForFunction(() => game.actors[0].pos.x > 80);
  const verify = await p.evaluate(async () => {
    const { tableX, landing, walkGallery, rooms, roomAt, upperY, upstairsAt } =
      await import("/src/world/regions/crown/upperFloor.ts");
    const { byBed } = await import("/src/world/buildings/bed.ts");
    const { free, move } = await import("/src/physics/move.ts");
    const { stations } = await import("/src/food/feast.ts");
    const errors = [];
    const pt = game.actors[0].pos.clone(),
      delta = pt.clone();
    const walk = (x, z) => {
      walkGallery(pt, delta.set(x - pt.x, 0, z - 255 - pt.z), []);
      if (Math.hypot(pt.x - x, pt.z + 255 - z) > 0.01 || !upstairsAt(pt, true))
        errors.push({ x, z, p: pt.toArray() });
    };
    for (const s of [-1, 1]) {
      pt.set(landing + 0.14, upperY, -255);
      walk(122.9, 0);
      walk(122.9, 17 * s);
      walk(99, 17 * s);
      walk(99, 0);
      walk(landing + 0.14, 0);
    }
    for (const [i, { x, z, nx, nz, bed }] of rooms.entries()) {
      pt.set(x - nx * 1.95, upperY, z - 255 - nz * 1.95);
      walk(x + nx * 1.49, z + nz * 1.49);
      if (nx) {
        walk(x + nx * 1.49, z - nx * 1.25);
        walk(x + nx * 3.51, z - nx * 1.25);
      } else walk(x, z + nz * 3.25);
      if (!byBed(bed, pt.x, pt.z) || roomAt(pt.x, pt.z + 255) !== i)
        errors.push("bed " + i);
      if (nx) walk(x + nx * 1.49, z - nx * 1.25);
      walk(x + nx * 1.49, z + nz * 1.49);
      walk(x - nx * 1.95, z - nz * 1.95);
    }
    const blocked = stations
      .filter(({ side, dx }) => !free(tableX + dx, -255 + side * 2.04, []))
      .map((x) => x.kind);

    const route = [
      [78.19, 0],
      [78.19, 6.34],
      [89.92, 6.34],
      [89.92, 0],
      [78.19, 0],
    ];
    for (const s of [-1, 1]) {
      pt.set(78.19, 31.12, -255);
      for (const [x, z] of route) {
        const n =
          Math.ceil(Math.hypot(x - pt.x, z * s - 255 - pt.z) / 0.07) || 1;
        delta.set((x - pt.x) / n, 0, (z * s - 255 - pt.z) / n);
        for (let i = 0; i < n; i++) move(pt, delta, []);
        if (Math.hypot(pt.x - x, pt.z + 255 - z * s) > 0.01)
          errors.push({ x, z, s, pos: pt.toArray() });
      }
    }
    return { errors, blocked };
  });
  assert.deepEqual(verify, { errors: [], blocked: [] });

  const stand = async (kind) => {
    await p.evaluate(async (kind) => {
      const { stations } = await import("/src/food/feast.ts");
      const { tableX, floorY } = await import(
        "/src/world/regions/crown/upperFloor.ts"
      );
      const a = game.actors[0];
      const station = stations.find((s) => s.kind === kind);
      a.pos.set(
        tableX + (station?.dx ?? 0),
        floorY,
        -255 + 2.04 * (station?.side ?? 1),
      );
      a.velocity.setScalar(0);
    }, kind);
  };
  async function choose(kind, label) {
    await stand(kind);
    await p
      .locator(".story-action")
      .filter({ hasText: label })
      .waitFor({ timeout: 6000 });
    await p.keyboard.press("f");
  }
  await choose("steak", "拿取炭烤肋眼牛排");
  await choose("mint", "拿取青檸薄荷調酒");
  await choose(null, "入席享用");
  const service = p.locator(".royal-service");
  await service.waitFor({ state: "visible" });
  await p.keyboard.press("ArrowRight");
  assert.match(await service.innerText(), /青檸薄荷調酒/);
  for (const k of ["drink", "chicken"]) {
    await p.keyboard.press("Enter");
    await p.waitForFunction((k) => game.actors[0].eating.kind === k, k, {
      timeout: 5000,
    });
    await service.waitFor({
      state: k === "drink" ? "visible" : "detached",
      timeout: 70000,
    });
    if (k === "drink") assert.match(await service.innerText(), /炭烤肋眼牛排/);
  }
  assert.equal(await p.evaluate(() => game.actors[0].sitting), false);
  assert.deepEqual(errors, []);
  console.log(
    "Palace table aisles, food service, both galleries and guest rooms passed",
  );
} finally {
  await b.close();
}
