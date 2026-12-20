import { chooseHero } from "./start.mjs";
import assert from "node:assert/strict";
import { chromium } from "playwright";

// The combatants come from the world, including their actual rigs and terrain.
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5186/");
  await page.click("#play:enabled");
  await chooseHero(page, 2);
  const habitats = await page.evaluate(async () => {
    const { shops } = await import("/src/world/layout.ts");
    const { roadAt, coastAt } = await import("/src/world/geography/field.ts");
    const scene = game.actors[0].model.root.parent;
    const beds = scene.getObjectsByProperty("name", "wildflower-meadow");
    const counts = beds.map((bed) => {
      const homes = game.enemy.homes.filter(
        (h) => Math.hypot(h.x - bed.position.x, h.z - bed.position.z) <= 3.2,
      );
      for (const home of homes) {
        if (
          roadAt(home.x, home.z) < 3 ||
          coastAt(home.x, home.z) < 8 ||
          shops.some((s) => Math.hypot(home.x - s.x, home.z - s.z) < 20)
        )
          throw Error("unsafe meadow spawn");
        for (const part of ["botany-blossom", "botany-leaf"]) {
          const batch = bed.getObjectByName(part);
          const matrix = bed.matrix.clone(),
            point = home.clone();
          let nearby = false;
          for (let i = 0; i < batch.count; i++) {
            batch.getMatrixAt(i, matrix);
            point.setFromMatrixPosition(matrix).add(bed.position);
            if (point.distanceTo(home) < 1.65) {
              nearby = true;
              break;
            }
          }
          if (!nearby) throw Error("missing ground cover: " + part);
        }
      }
      return homes.length;
    });
    return { counts, total: game.enemy.homes.length };
  });
  assert.deepEqual(habitats, { counts: [3, 3, 3], total: 24 });
  const poison = await page.evaluate(async () => {
    const { Vitals } = await import("/src/characters/vitals.ts");
    const stats = new Vitals();
    const rates = game.actors.map(({ model }) => {
      const { immunity } = model.spec.ratings;
      let resisted = 0;
      for (let i = 0; i < 100; i++) {
        if (!stats.exposeToPoison(immunity, (i + 0.5) / 100)) resisted++;
      }
      return [immunity, resisted];
    });
    stats.restore({ hp: 90 });
    const clean = stats.poisonSeconds;
    stats.exposeToPoison(0);
    for (let i = 0; i < 60; i++) stats.tick(1 / 60, false, "standing", 4);
    const hp = [stats.hp];
    const saved = stats.snapshot();
    stats.restore();
    stats.restore(saved);
    stats.tick(2, false, "standing");
    hp.push(stats.hp);
    stats.exposeToPoison(0);
    stats.tick(0.1, true, "sleeping");
    return { rates, hp, clean, afterSleep: stats.poisonSeconds };
  });
  for (const [rating, resisted] of poison.rates) assert.equal(resisted, rating);
  assert.deepEqual(poison.hp, [89, 87]);
  assert.equal(poison.clean, 0);
  assert.equal(poison.afterSleep, 0);
  const originalImmunity = await page.evaluate(() => {
    const a = game.actors[game.active];
    const immunity = a.model.spec.ratings.immunity;
    a.model.spec.ratings.immunity = 0;
    a.pos.copy(game.enemy.homes[0]);
    a.pos.z += 5.5;
    return immunity;
  });
  await page.waitForFunction(() => game.enemy.pack.length > 0);
  assert(await page.evaluate(() => !game.enemy.target));
  await page.keyboard.down("ArrowUp");
  await page.waitForFunction(() => game.enemy.target?.state === "emerge");
  await page.keyboard.up("ArrowUp");
  await page.waitForFunction(() => game.actors[2].vitals.hp === 92);
  assert.equal(
    await page.evaluate(() => game.actors[2].vitals.poisonSeconds),
    0,
  );
  await page.waitForFunction(() => game.actors[2].model.body.rotation.x < -1.3);
  assert(
    await page.evaluate((immunity) => {
      const hero = game.actors[2];
      hero.model.spec.ratings.immunity = immunity;
      return hero.vitals.poisonSeconds > 0;
    }, originalImmunity),
  );
  assert.equal(await page.evaluate(() => game.actors[2].vitals.hp), 74);
  await page.waitForFunction(() => !game.enemy.locked);

  // Step the collision and the recoil at known intervals, independent of rendering speed.
  const cases = await page.evaluate(() => {
    const enemy = game.enemy;
    const home = enemy.homes[0];
    const idle = home.clone().setScalar(0);
    const results = [];
    for (const [index, hero] of game.actors.entries()) {
      const yaw = [0, 0.65, -0.65][index];
      const dt = 1 / [60, 30, 20][index];
      const foe = enemy.pack.find((m) => m.home === home);
      function step() {
        hero.tick(0, dt, idle, [], undefined, false, 0, enemy.hit);
        enemy.tick(hero, dt, []);
      }
      function until(state) {
        for (let i = 0; i < 6 / dt; i++) {
          if (foe.state === state) return;
          step();
        }
        throw Error("Expected " + state + ", got " + foe.state);
      }
      for (const heavy of [false, true]) {
        for (const parry of [false, true]) {
          enemy.reset();
          hero.ground();
          hero.vitals.restore();
          hero.pos.set(
            home.x + 2.2 * Math.sin(yaw),
            home.y,
            home.z + 2.2 * Math.cos(yaw),
          );
          until("windup");
          if (heavy) {
            // Survive the first attack to trigger a charged leap.
            enemy.aim(hero);
            hero.guard.start(hero);
            until("rest");
            hero.guard.release();
            until("windup");
            if (!foe.heavy) throw Error("Missing charged leap");
          }
          if (parry) until("jump");
          const start = hero.pos.clone();
          const sp = hero.vitals.sp;
          enemy.aim(hero);
          hero.guard.start(hero);
          until(parry ? "stun" : "rest");
          const contact = foe.root.position.clone();
          const away = contact.clone().sub(start).setY(0).normalize();
          let distance = 0;
          for (let i = 0; i < 0.6 / dt; i++) {
            step();
            const next = foe.root.position.clone().sub(contact).dot(away);
            if (next < distance - 0.0001) throw Error("Recoil reversed");
            distance = next;
          }
          results.push({
            id: hero.model.spec.id,
            heavy,
            parry,
            distance,
            hp: hero.vitals.hp,
            poison: hero.vitals.poisonSeconds,
            cost: sp - hero.vitals.sp,
            shift: hero.pos.distanceTo(start),
          });
        }
      }
    }
    return results;
  });
  for (const row of cases) {
    const { heavy, parry, distance, hp, cost, shift } = row;
    const expected = parry ? (heavy ? 2.25 : 1.85) : heavy ? 1.25 : 0.95;
    assert(Math.abs(distance - expected) < 0.001, JSON.stringify(row));
    assert.equal(hp, 100);
    assert.equal(row.poison, 0);
    assert.equal(cost, 0);
    if (parry) assert(shift < 0.001, JSON.stringify(row));
    else assert(shift > 0, JSON.stringify(row));
  }
  const costs = await page.evaluate(() =>
    game.actors.map((hero) => {
      const { combat, vitals } = hero;
      combat.cancel();
      vitals.restore({ sp: 15 });
      for (let i = 0; i < 4; i++) combat.press();
      const queued = vitals.sp;
      combat.update(1 / 60, () => false);
      combat.cancel();
      const interrupted = vitals.sp;
      vitals.restore({ sp: 15 });
      for (let i = 0; i < 4; i++) combat.press();
      for (let i = 0; i < 180; i++) combat.update(1 / 60, () => false);
      return [queued, interrupted, vitals.sp, combat.press()];
    }),
  );
  for (const cost of costs) assert.deepEqual(cost, [15, 10, 0, "tired"]);
  assert.deepEqual(errors, []);
  console.log(
    "PASS: poison resistance, grass ambush, knockdown and " +
      cases.length +
      " guard and parry cases",
  );
} finally {
  await browser.close();
}
