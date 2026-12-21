import { chooseHero } from "./start.mjs";
import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5186/");
  await page.click("#play:enabled");
  await chooseHero(page);
  await page.evaluate(() => {
    const a = game.actors[game.active];
    a.pos.copy(game.enemy.homes[0]);
    a.pos.z += 12;
  });
  await page.waitForFunction(() => game.enemy.pack.length > 0);
  const ammo = page.locator('#vitals [data-vital="am"]');
  assert.equal(await ammo.isVisible(), false);
  await page.evaluate(() => game.actors[0].model.wardrobe.set({ hand: "bow" }));
  await ammo.waitFor();
  await page.keyboard.press("x");
  await page.waitForFunction(
    () => game.actors[0].supplies.count("arrow") === 19,
  );
  assert.equal(await ammo.locator(".gauge-num").textContent(), "19/40");
  assert.equal(await ammo.locator(".gauge-track > span").count(), 10);
  await page.waitForFunction(() => !game.actors[0].combat.busy);
  const results = await page.evaluate(async () => {
    const { rangedWeapons } = await import("/src/combat/ranged/catalog.ts");
    const { projectile } = await import("/src/combat/core/projectiles.ts");
    const { heightAt, shops } = await import("/src/world/layout.ts");
    const { lot } = await import("/src/world/buildings/dimensions.ts");
    const { enemy, actors } = game,
      foe = enemy.pack[0],
      scene = actors[0].model.root.parent;
    const rows = [];
    for (const [i, a] of actors.entries()) {
      const dt = 1 / [60, 30, 20][i];
      const idle = a.pos.clone().setScalar(0);
      const step = () => {
        a.tick(0, dt, idle, [], undefined, false, 0, enemy.hit);
        enemy.tick(a, dt, []);
      };
      if (a.supplies.count("arrow") !== (i ? 20 : 19))
        throw Error("shared inventory");
      for (const w of rangedWeapons) {
        enemy.reset();
        a.ground();
        a.pos.copy(foe.home);
        a.pos.z += 7;
        a.pos.y = heightAt(a.pos.x, a.pos.z);
        a.model.root.rotation.y = Math.PI;
        a.model.wardrobe.set({});
        a.vitals.restore();
        step();
        if (enemy.shoot(a)) throw Error("unarmed");
        a.model.wardrobe.set({ hand: w.id });
        const count = () => a.supplies.count(w.ammo),
          before = count();
        a.vitals.sp = w.sp - 1;
        if (enemy.shoot(a)) throw Error("SP gate");
        a.vitals.restore();
        if (!enemy.shoot(a)) throw Error("start");
        step();
        a.combat.cancel();
        if (a.vitals.sp !== 100 || count() !== before)
          throw Error("interrupted cost");
        const balances = actors.map((hero) => hero.wallet.coins);
        if (!enemy.shoot(a) || enemy.shoot(a)) throw Error("repeat gate");
        for (let j = 0; j < 1.33 / dt; j++) step();
        const defeated = enemy.pack.filter((m) => m.hp === 0).length;
        for (const [j, hero] of actors.entries()) {
          if (hero.wallet.coins !== balances[j] + (j === i ? defeated * 50 : 0))
            throw Error("incorrect coin reward " + w.id);
        }
        rows.push([a.model.spec.id, w.id, foe.hp, a.vitals.sp, count()]);
        if (
          foe.hp !== Math.max(0, 56 - w.damage * w.rounds) ||
          a.vitals.mp !== 100 ||
          a.vitals.sp !== 100 - w.sp ||
          count() !== before - w.rounds
        )
          throw Error(JSON.stringify(rows));
      }
      enemy.reset();
      a.ground();
      a.vitals.restore();
      a.model.wardrobe.set({ hand: "rifle" });
      a.supplies.restore({ rifleAmmo: 2 });
      step();
      if (!enemy.shoot(a)) throw Error("short burst");
      a.combat.ranged.holdTrigger(true);
      for (let j = 0; j < 0.8 / dt; j++) step();
      a.supplies.restore(a.supplies.snapshot());
      if (
        a.supplies.count("rifleAmmo") !== 0 ||
        foe.hp !== 30 ||
        enemy.shoot(a)
      )
        throw Error("empty");
    }
    enemy.reset();
    const root = actors[0].model.root;
    root.rotation.y = Math.PI / 2;
    for (const w of rangedWeapons) {
      for (const wall of [false, true]) {
        const shop = shops[0];
        const x = wall ? shop.x - lot(shop.kind).w - 3 : -11,
          z = wall ? shop.z : 13;
        root.position.set(x, heightAt(x, z), z);
        const tip = root.position.clone();
        tip.x += 0.93;
        tip.y += 1;
        const shot = projectile(scene, w, root, tip);
        let end = 0,
          peak = 0;
        for (let j = 0; j < 60; j++) {
          if (
            shot.tick(0.05, (_, p) => {
              end = p.x - x;
              peak = Math.max(peak, p.y - tip.y);
              return false;
            })
          )
            break;
        }
        shot.dispose();
        if (wall ? end >= 3 || end < 1 : Math.abs(end - w.range) > 0.001)
          throw Error("range " + JSON.stringify({ w, wall, end }));
        if (w.id === "bow" && !wall && peak < 0.7) throw Error("arrow arc");
      }
    }
    if (scene.children.some((o) => o.name.startsWith("shot-")))
      throw Error("unreleased shot");
    enemy.reset();
    const a = actors[0];
    a.ground();
    a.vitals.restore();
    a.model.wardrobe.set({ hand: "bow" });
    a.supplies.restore({ arrow: 0 });
    a.pos.set(0, 0, 13);
    return rows;
  });
  assert.equal(results.length, 18);
  await page.keyboard.press("x");
  await page.waitForFunction(() =>
    document.querySelector(".vital-note").textContent.includes("武器屋"),
  );
  await page.evaluate(async () => {
    const { shops } = await import("/src/world/layout.ts");
    const shop = shops.find((s) => s.kind === "weapon");
    game.actors[0].pos.set(shop.x - 1.5, 0, shop.z - 0.2);
  });
  await page.locator("#shop-prompt").waitFor({ timeout: 5000 });
  await page.keyboard.press("f");
  const buy = page
    .locator("#br-shop article > div")
    .filter({ hasText: "箭矢" })
    .getByRole("button");
  const coins = await page.evaluate(() => game.actors[0].wallet.coins);
  await buy.click();
  assert.equal(
    await page.evaluate(() => game.actors[0].wallet.coins),
    coins - 60,
  );
  assert.equal(
    await page.evaluate(() => game.actors[0].supplies.count("arrow")),
    10,
  );
  await page.evaluate(() => game.actors[0].supplies.add("arrow", 29));
  await page.keyboard.press("f");
  await page.keyboard.press("f");
  await buy.click();
  assert.equal(
    await page.evaluate(() => game.actors[0].wallet.coins),
    coins - 66,
  );
  assert.ok(await buy.isDisabled());
  await page.keyboard.press("f");
  await page.waitForFunction(
    () =>
      document.querySelector('[data-vital="am"] .gauge-num').textContent ===
      "40/40",
  );
  assert.deepEqual(errors, []);
  console.log(
    "PASS: ranged attacks, interruptions, SP, ammunition, range, walls, partial refills",
    results,
  );
} finally {
  await browser.close();
}
