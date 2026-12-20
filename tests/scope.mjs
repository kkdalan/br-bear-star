import { chooseHero } from "./start.mjs";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ viewport: { width: 1200, height: 700 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(process.env.GAME_URL || "http://127.0.0.1:5186/");
  await p.click("#play:enabled");
  await chooseHero(p);
  await p.evaluate(() => {
    const a = game.actors[game.active];
    a.pos.copy(game.enemy.homes[3]);
    a.pos.z += 12;
  });
  await p.waitForFunction(() => game.enemy.pack.length > 0);
  const toggle = p.locator("#scope-toggle"),
    lens = p.locator("#scope-view");
  assert.equal(await toggle.isVisible(), false);
  await p.evaluate(async () => {
    const a = game.actors[0],
      h = game.enemy.homes[3];
    const { heightAt } = await import("/src/world/layout.ts");
    a.ground();
    a.model.wardrobe.set({ hand: "sniper" });
    // An unobstructed 45 m sight line to the western patch.
    const yaw = (15 * Math.PI) / 16;
    a.pos.copy(h);
    a.pos.x += Math.sin(yaw) * 45;
    a.pos.z += Math.cos(yaw) * 45;
    a.pos.y = heightAt(a.pos.x, a.pos.z);
    game.orbit.yaw = yaw;
  });
  await toggle.waitFor();
  const alignment = async () => {
    const pos = await toggle.boundingBox(),
      bars = await p.locator("#vitals").boundingBox();
    assert.ok(
      Math.abs(pos.y + pos.height - bars.y - bars.height) < 1,
      JSON.stringify({ pos, bars }),
    );
    assert.ok(
      Math.abs(pos.x + pos.width + bars.x - p.viewportSize().width) < 1,
    );
    assert.ok(pos.width >= 54);
    const rows = await p.locator("#vitals .gauge").evaluateAll((gauges) =>
      gauges.map((row) => {
        const x = (selector) =>
          row.querySelector(selector).getBoundingClientRect().left;
        const size = (selector) =>
          getComputedStyle(row.querySelector(selector)).fontSize;
        return [
          x("b span"),
          x(".gauge-track"),
          x(".gauge-num small"),
          size(".gauge-num b"),
          size(".gauge-num small"),
        ];
      }),
    );
    assert.equal(rows.length, 4);
    for (const row of rows) {
      assert.deepEqual(row, rows[0]);
      assert.equal(row[3], row[4]);
    }
  };
  await alignment();
  await p.setViewportSize({ width: 390, height: 844 });
  await alignment();
  await p.setViewportSize({ width: 1200, height: 700 });
  await p.waitForFunction(() => game.orbit.camera.aspect === 1200 / 700);
  await p.waitForFunction(
    () =>
      game.enemy.pack.find((m) => m.home === game.enemy.homes[3])?.root.visible,
  );
  await toggle.click();
  await lens.waitFor();
  await p.mouse.move(600, 350);
  await p.mouse.wheel(0, -900);
  await p.waitForFunction(() => game.scope.camera.zoom === 4);
  assert.match(await lens.textContent(), /36 m/);
  const aim = async () => {
    const [dx, dy] = await p.evaluate(() => {
      const c = game.scope.camera,
        v = game.enemy.homes[3].clone().sub(c.position);
      v.y += 0.33;
      const scale =
        (innerHeight * c.zoom) / (2 * Math.tan((c.fov * Math.PI) / 360));
      return [
        (game.orbit.yaw - Math.atan2(-v.x, -v.z)) * scale,
        (c.rotation.x - Math.atan2(v.y, Math.hypot(v.x, v.z))) * scale,
      ];
    });
    if (Math.hypot(dx, dy) < 5) return;
    await p.mouse.move(600, 350);
    await p.mouse.down();
    await p.mouse.move(600 + dx, 350 + dy);
    await p.mouse.up();
  };
  const ammo = () =>
    p.evaluate(() => game.actors[0].supplies.count("sniperAmmo"));
  const hp = () =>
    p.evaluate(
      () => game.enemy.pack.find((m) => m.home === game.enemy.homes[3]).hp,
    );
  await aim();
  assert.equal(await ammo(), 8);
  await p.keyboard.press("x");
  await p.waitForFunction(
    () =>
      game.actors[0].supplies.count("sniperAmmo") === 7 &&
      !game.actors[0].combat.busy,
  );
  assert.equal(await hp(), 56);
  await p.keyboard.press("Escape");
  await lens.waitFor({ state: "hidden" });
  await p.evaluate(() => {
    game.actors[0].model.wardrobe.set({ hand: "aurora" });
    return new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    );
  });
  await p.waitForFunction(
    () =>
      game.enemy.pack.find((m) => m.home === game.enemy.homes[3]).root.visible,
  );
  await p.mouse.click(600, 350, { button: "right" });
  await lens.waitFor();
  await p.mouse.wheel(0, -900);
  await p.waitForFunction(() => game.scope.camera.zoom === 8);
  assert.match(await lens.textContent(), /60 m/);
  // Miss high without acquiring a target. Drag alone must not fire.
  await p.mouse.move(600, 350);
  await p.mouse.down();
  await p.mouse.move(600, 245);
  await p.mouse.up();
  assert.equal(await ammo(), 7);
  await p.keyboard.press("x");
  await p.waitForFunction(
    () =>
      game.actors[0].supplies.count("sniperAmmo") === 6 &&
      !game.actors[0].combat.busy,
  );
  assert.equal(await hp(), 56);
  await p.mouse.down();
  await p.mouse.move(600, 350);
  await p.mouse.up();
  await aim();
  assert.equal(await ammo(), 6);
  await p.mouse.click(600, 350);
  await p.waitForFunction(
    () =>
      game.actors[0].supplies.count("sniperAmmo") === 5 &&
      !game.actors[0].combat.busy,
  );
  assert.equal(await hp(), 0);
  await toggle.click();
  await lens.waitFor({ state: "hidden" });
  await p.keyboard.press("g");
  await lens.waitFor();
  await p.keyboard.press("Tab");
  await lens.waitFor({ state: "hidden" });
  await p.keyboard.press("Tab");
  await p.evaluate(() => game.actors[0].model.wardrobe.set({ hand: "rocket" }));
  await toggle.waitFor({ state: "hidden" });
  const blast = await p.evaluate(async () => {
    const { enemy, actors } = game,
      a = actors[0];
    const { heightAt } = await import("/src/world/layout.ts");
    enemy.reset();
    a.ground();
    a.vitals.restore();
    // The southern patch has open ground for the explosion.
    const patch = enemy.homes.slice(6, 9);
    a.pos.copy(patch[0]);
    a.pos.z += 7;
    a.pos.y = heightAt(a.pos.x, a.pos.z);
    a.model.root.rotation.y = Math.PI;
    const idle = a.pos.clone().setScalar(0);
    const step = () => {
      a.tick(0, 0.02, idle, [], undefined, false, 0, enemy.hit);
      enemy.tick(a, 0.02, []);
    };
    step();
    if (!enemy.shoot(a)) throw Error("rocket");
    for (let i = 0; i < 55; i++) step();
    return patch.map((h) => {
      const m = enemy.pack.find((m) => m.home === h);
      return [m.hp, m.root.position.distanceTo(h)];
    });
  });
  assert.equal(blast[0][0], 0);
  assert.ok(
    blast.some(([hp], i) => i && hp < 56),
    JSON.stringify(blast),
  );
  assert.ok(
    blast.some(([, d]) => d > 1),
    JSON.stringify(blast),
  );
  const peaks = await p.evaluate(async () => {
    const { reports, explosion } = await import("/src/audio/shots.ts");
    return Object.entries({ ...reports, explosion })
      .filter(([id]) => id !== "bow")
      .map(([id, make]) => {
        const { data } = make();
        return [
          id,
          data.length,
          data.reduce((n, x) => Math.max(n, Math.abs(x)), 0),
        ];
      });
  });
  assert.ok(peaks.every(([, n, peak]) => n > 10000 && peak > 0.5 && peak < 1));
  assert.deepEqual(errors, []);
  console.log(
    "PASS: HUD, 45m shots, per-scope zoom, ammo, menu, rocket damage and recoil, sound peaks",
    blast,
    peaks,
  );
} finally {
  await b.close();
}
