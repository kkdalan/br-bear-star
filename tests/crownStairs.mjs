import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/__dual-sense", (route) =>
    route.fulfill({ status: 204 }),
  );
  await page.addInitScript(() =>
    localStorage.setItem(
      "BrBearStar.island.v2",
      JSON.stringify({
        continents: 1,
        windingTrail: true,
        longTrails: true,
        chapterStep: 8,
        crossedHollow: true,
        active: "bear",
        points: { bear: [41, -255, 1.57], cat: [-4, 0, 0], dog: [3, 3, 0] },
      }),
    ),
  );
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5173/");
  await page.click("#play:enabled", { timeout: 80000 });
  await page.waitForSelector("#welcome", { state: "detached" });
  const results = await page.evaluate(async () => {
    const { flights } = await import("/src/world/regions/crown/stairs.ts");
    const { centres } = await import("/src/world/geography/plan.ts");
    const { surfaceHeight } = await import("/src/world/geography/relief.ts");
    const { heightAt } = await import("/src/world/layout.ts");
    const [cx, cz] = centres.crown;
    const hero = game.actors[0];
    return flights.map(({ vx, vz, inner, outer, depth, tops, width }) => {
      const at = (r, t = 0) => [cx + vx * r + vz * t, cz + vz * r - vx * t];
      let maxStep = 0,
        maxGrade = 0;
      for (const [i, y] of tops.entries()) {
        const r = inner + i * depth;
        if (i) maxStep = Math.max(maxStep, Math.abs(tops[i - 1] - y));
        for (let j = -10; j <= 10; j++)
          if (surfaceHeight(...at(r, (j * width) / 20)) + 0.002 >= y)
            throw Error("Exposed terrain through stair " + i);
      }
      // Traverse both landings with the real movement and collision controller.
      for (const sign of [-1, 1]) {
        const [x, z] = at(sign < 0 ? outer + 0.5 : inner - 0.5);
        hero.pos.set(x, heightAt(x, z), z);
        hero.velocity.setScalar(0);
        const dir = hero.pos
          .clone()
          .set(vx * sign, 0, vz * sign)
          .multiplyScalar(hero.abilities.run);
        for (let i = 0; i < 600; i++) {
          const prev = hero.pos.clone();
          hero.tick(i / 60, 1 / 60, dir, []);
          const { x, y, z } = hero.pos;
          const distance = Math.hypot(x - prev.x, z - prev.z);
          if (distance < 0.0001 || hero.airborne)
            throw Error("Blocked stair or lost ground contact");
          maxGrade = Math.max(maxGrade, Math.abs(y - prev.y) / distance);
          const r = (x - cx) * vx + (z - cz) * vz;
          if (sign < 0 ? r < inner - 0.35 : r > outer + 0.35) break;
          if (i === 599) throw Error("Did not reach the other landing");
        }
      }
      return { steps: tops.length, maxStep, maxGrade };
    });
  });
  assert.equal(results.length, 3);
  for (const { maxStep, maxGrade } of results) {
    assert(maxStep <= 0.13);
    assert(maxGrade <= 0.36);
  }
  assert.deepEqual(errors, []);
  console.log("PASS: uphill and downhill on all three castle roads", results);
} finally {
  await browser.close();
}
