import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/__dual-sense", (r) => r.fulfill({ status: 204 }));
  await page.addInitScript(() =>
    localStorage.setItem(
      "BrBearStar.island.v2",
      JSON.stringify({
        continents: 1,
        windingTrail: true,
        longTrails: true,
        chapterStep: 6,
        active: "bear",
        points: {
          bear: [-13, -201, Math.PI],
          cat: [-4, 0, 0],
          dog: [3, 3, 0],
        },
      }),
    ),
  );
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5173/");
  await page.click("#play:enabled", { timeout: 80000 });
  await page.waitForSelector("#welcome", { state: "detached" });
  await page.waitForFunction(() => game.enemy.pack.some((m) => m.guardian));
  const result = await page.evaluate(async () => {
    const { heightAt } = await import("/src/world/layout.ts");
    const { targeting } = await import("/src/combat/core/targeting.ts");
    const { positionHealthBars } = await import(
      "/src/combat/enemies/healthBar.ts"
    );
    const { actors, enemy } = game;
    const a = actors[0];
    const find = (name) => enemy.pack.find((m) => m.root.name === name);
    const wood = find("枯木精"),
      wolf = find("惡狼"),
      boss = find("千年神木妖");
    enemy.reset();
    function place(m, d, side = 0) {
      const x = m.home.x + side,
        z = m.home.z + d;
      a.pos.set(x, heightAt(x, z), z);
      a.model.root.rotation.y = Math.PI;
    }
    // Step at a fixed rate so a slow rendering frame cannot skip the claw tip.
    function duel(m, d, defense = "none") {
      m.reset();
      a.vitals.restore();
      a.guard.release();
      place(m, d);
      if (defense === "guard") {
        a.guard.start(a);
        a.guard.update(a, 1);
      }
      const targets = targeting([m]);
      const hits = [];
      for (let i = 0; i < (m.guardian ? 180 : m === wood ? 120 : 30); i++) {
        const t = i / 30;
        if (m === wolf) place(m, d);
        if (defense === "step" && t > (m.guardian ? 1 : 2.34))
          place(m, d, m.guardian && t > 4 ? 0 : 6);
        const before = a.vitals.hp;
        targets.update(a, 16);
        m.tick(a, 1 / 30, [], targets.target === m, 25);
        if (m === wood && t < 1.35 && m.targetable)
          throw Error("Targeted a buried tree");
        if (a.vitals.hp !== before) hits.push(before - a.vitals.hp);
        if (i === 18)
          a.model.root.parent.traverseVisible((o) => {
            if (
              o.geometry?.type === "RingGeometry" &&
              [0xff4528, 0xff4222].includes(o.material.color.getHex())
            )
              throw Error("Attack circle visible");
          });
      }
      return hits;
    }
    // The head can leave the frame while the body is still on screen.
    const camera = game.orbit.camera.clone();
    for (const mob of [wolf, wood]) {
      duel(mob, 2);
      const bar = mob.healthBar.group;
      const base = mob.root.position;
      camera.position.copy(base);
      camera.position.y += 1;
      camera.position.z += 3;
      camera.lookAt(base.x, base.y + 1, base.z);
      for (const zoom of [1, 2, 0.4]) {
        camera.zoom = zoom;
        camera.updateProjectionMatrix();
        positionHealthBars([mob], camera);
        if (!bar.visible) throw Error("Missing health bar");
        for (const part of bar.children) {
          const point = base.clone();
          const vertices = part.geometry.attributes.position;
          for (let i = 0; i < vertices.count; i++) {
            part
              .localToWorld(point.fromBufferAttribute(vertices, i))
              .project(camera);
            if (Math.abs(point.x) >= 1 || point.y > 0.85 || point.y <= -1)
              throw Error("Health bar clipped or behind quest banner");
          }
        }
      }
      camera.position.z -= 6;
      positionHealthBars([mob], camera);
      if (bar.visible) throw Error("Health bar behind the camera");
    }
    return {
      wolf: duel(wolf, 2.22),
      near: duel(wood, 2),
      hill: duel(wood, 6.23),
      blocked: duel(wood, 4, "guard"),
      miss: duel(wood, 4, "step"),
      lashAndRoots: duel(boss, 9),
      guard: duel(boss, 6, "guard"),
      side: duel(boss, 7, "step"),
    };
  });
  assert.deepEqual(result, {
    wolf: [16],
    near: [18],
    hill: [18],
    blocked: [],
    miss: [],
    lashAndRoots: [22, 22],
    guard: [],
    side: [],
  });
  assert.deepEqual(errors, []);
  console.log(
    "Forest attacks, slope, blocking, sidesteps and hidden attack boundaries passed",
  );
} finally {
  await browser.close();
}
