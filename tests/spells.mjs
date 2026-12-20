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
  await page.keyboard.press("7");
  await page.waitForFunction(() =>
    document.querySelector(".vital-note")?.textContent.includes("魔法杖"),
  );
  await page.evaluate(() => {
    game.actors[0].model.wardrobe.set({ hand: "wand" });
  });
  await page.click("#spell-bar button:nth-child(2)");
  await page.waitForFunction(
    () => game.actors[0].combat.wand.selected.id === "ice",
  );
  await page.keyboard.press("4");
  await page.keyboard.press("x");
  await page.waitForFunction(() => game.actors[0].vitals.mp === 92);
  await page.waitForFunction(() => !game.actors[0].combat.busy);
  const results = await page.evaluate(async () => {
    const { spells } = await import("/src/combat/magic/catalog.ts");
    const { projectile } = await import("/src/combat/core/projectiles.ts");
    const { heightAt, shops } = await import("/src/world/layout.ts");
    const { lot } = await import("/src/world/buildings/dimensions.ts");
    const { enemy } = game;
    const foe = enemy.pack[0];
    const scene = game.actors[0].model.root.parent;
    const rows = [];
    for (const [i, a] of game.actors.entries()) {
      const dt = 1 / [60, 30, 20][i];
      const idle = a.pos.clone().setScalar(0);
      const step = () => {
        a.tick(0, dt, idle, [], undefined, false, 0, enemy.hit);
        enemy.tick(a, dt, []);
      };
      for (const spell of spells) {
        enemy.reset();
        a.ground();
        a.pos.copy(foe.home);
        a.pos.z += 7;
        a.pos.y = heightAt(a.pos.x, a.pos.z);
        a.model.root.rotation.y = Math.PI;
        a.model.wardrobe.set({});
        a.vitals.restore();
        step();
        a.combat.wand.select(spell);
        if (enemy.cast(a)) throw Error("cast without wand");
        a.model.wardrobe.set({ hand: "wand" });
        a.vitals.mp = spell.mp - 1;
        if (enemy.cast(a)) throw Error("MP gate");
        a.vitals.restore();
        if (!enemy.cast(a)) throw Error("start cast");
        step();
        a.combat.cancel();
        if (a.vitals.mp !== 100) throw Error("interrupted cost");
        if (!enemy.cast(a) || enemy.cast(a)) throw Error("repeat gate");
        for (let j = 0; j < 1.2 / dt && foe.hp === 56; j++) step();
        const before = foe.root.position.clone();
        for (let j = 0; j < 0.52 / dt; j++) step();
        rows.push([
          a.model.spec.id,
          spell.id,
          foe.hp,
          a.vitals.mp,
          a.vitals.sp,
          foe.state,
          foe.root.position.distanceTo(before),
        ]);
        if (
          foe.hp !== 56 - spell.damage ||
          a.vitals.mp !== 100 - spell.mp ||
          a.vitals.sp !== 100
        )
          throw Error(JSON.stringify(rows));
        if (spell.id === "ice" && foe.state !== "stun")
          throw Error("no freeze");
        if (spell.id === "wind" && foe.root.position.distanceTo(before) < 2)
          throw Error("no push");
      }
    }
    enemy.reset();
    const root = game.actors[0].model.root;
    root.rotation.y = Math.PI / 2;
    for (const spell of spells) {
      for (const wall of [false, true]) {
        const shop = shops[0];
        const x = wall ? shop.x - lot(shop.kind).w - 3 : -4,
          z = wall ? shop.z : 14;
        root.position.set(x, heightAt(x, z), z);
        const tip = root.position.clone();
        tip.x += 0.93;
        tip.y += 1;
        const shot = projectile(scene, spell, root, tip);
        let end = 0;
        for (let j = 0; j < 60; j++) {
          if (
            shot.tick(0.05, (_, p) => {
              end = p.x - x;
              return false;
            })
          )
            break;
        }
        shot.dispose();
        if (wall ? end >= 3 || end < 1 : Math.abs(end - spell.range) > 0.001)
          throw Error("range " + JSON.stringify({ spell, wall, end }));
      }
    }
    if (scene.children.some((o) => o.name.startsWith("spell-")))
      throw Error("unreleased magic");
    return rows;
  });
  assert.equal(results.length, 12);
  assert.deepEqual(errors, []);
  console.log(
    "PASS: wand, MP, input, interruption, damage, freeze, knockback, walls and range",
    results,
  );
} finally {
  await browser.close();
}
