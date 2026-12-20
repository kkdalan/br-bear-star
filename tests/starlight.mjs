import { chromium } from "playwright";
import assert from "node:assert/strict";
import { clickGround } from "./movement.mjs";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1152, height: 720 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
const press = (key) => page.keyboard.press(key);
const wait = (f) => page.waitForFunction(f, undefined, { timeout: 23000 });

try {
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5186/");
  await page.click("#play:enabled");
  if (await page.locator("#protagonist").isVisible())
    await page.click("#protagonist div button:first-child");
  for (const [index, control] of ["angled", "straight", "click"].entries()) {
    await press(String(index + 1));
    await press("t");
    await page
      .locator('#game-menu[data-page="travel"]')
      .waitFor({ state: "visible" });
    await press("ArrowDown");
    await press("ArrowDown");
    await press("Enter");
    await wait(
      () => !game.travel.busy && game.actors[game.active].pos.z === -215,
    );
    const selection = await page.evaluate(() => {
      const actor = game.actors[game.active];
      let rings = 0;
      actor.model.root.parent.traverseVisible((o) => {
        const g = o.geometry;
        if (
          g?.type === "RingGeometry" &&
          g.parameters.innerRadius > 0.6 &&
          g.parameters.outerRadius < 0.9
        )
          rings++;
      });
      return { active: game.active, rings, shadow: actor.shadow.visible };
    });
    assert.deepEqual(selection, { active: index, rings: 0, shadow: true });
    if (index === 0) await press("f");
    await wait(() => game.clock.period === "深夜");
    await wait(() => document.querySelector("#passage").hidden);
    const pad = await page.evaluate(async () => {
      const { gateSlope } = await import("/src/render/constellations.ts");
      const hero = game.actors[game.active];
      const beam = hero.model.root.parent.getObjectByName("starlight-beam");
      const light = hero.model.root.parent.getObjectByName("ascending-star");
      const center = beam.matrixWorld.elements;
      const path = beam.children.find((child) => child.isMesh).material.uniforms
        .path.value;
      const x = center[12],
        z = center[14];
      const samples = (window.liftSamples = []);
      function sample() {
        if (hero.layer !== "surface") return;
        if (game.travel.soaring) {
          // Compare the rendered position to the actual particle path for
          // this frame. The simulation itself stays at the takeoff point.
          const m = hero.model.root.matrixWorld.elements;
          const h = m[13] - hero.pos.y;
          const dx = m[12] - x,
            dz = m[14] - z;
          let error = 0;
          if (h > 0.001) {
            const i = path.findIndex((p) => p.y >= h);
            const a = path[i - 1],
              b = path[i];
            const target = a.clone().lerp(b, (h - a.y) / (b.y - a.y));
            error = Math.hypot(dx - target.x, dz - target.z);
          }
          const cam = game.orbit.camera;
          const body = hero.pos.clone().set(m[12], m[13] + 1.5, m[14]);
          const range = body.distanceTo(cam.position);
          const screen = body.project(cam);
          const star = cam.position
            .clone()
            .addScaledVector(
              hero.pos.clone().set(gateSlope.x, 1, gateSlope.y),
              200,
            )
            .project(cam);
          const orb = light.position.clone().project(cam);
          samples.push([
            Math.hypot(dx, dz),
            h,
            error,
            Math.hypot(hero.pos.x - x, hero.pos.z - z),
            dx,
            dz,
            range,
            Math.max(Math.abs(screen.x), Math.abs(screen.y)),
            game.travel.ascentProgress,
            star.x,
            star.y,
            screen.y,
            +document.querySelector("#passage-fade").style.opacity,
            hero.model.root.visible,
            light.visible,
            orb.x,
            orb.y,
            hero.model.head.rotation.x,
          ]);
        }
        requestAnimationFrame(sample);
      }
      sample();
      return { x, z, h: hero.pos.y };
    });
    if (control !== "click") {
      if (control === "angled") {
        await page.keyboard.down("ArrowRight");
        await wait(() => game.actors[0].pos.x > 260.51);
        await page.keyboard.up("ArrowRight");
      }
      await page.keyboard.down("ArrowUp");
      await wait(() => game.travel.soaring);
      await page.keyboard.up("ArrowUp");
    } else {
      // Tilt down so the plush's head doesn't cover the middle of the pad.
      await page.mouse.move(600, 160);
      await page.mouse.down();
      await page.mouse.move(600, 305, { steps: 7 });
      await page.mouse.up();
      await page.waitForTimeout(300);
      await clickGround(page, pad.x, pad.z, pad.h);
    }
    await wait(
      () => !game.travel.busy && game.actors[game.active].layer === "stars",
    );
    assert(await page.locator("#passage").isHidden());
    const frames = await page.evaluate(() => window.liftSamples);
    const rising = frames.filter(([, y]) => y > 0.001);
    assert(
      frames[0][0] > 1 && frames.some(([d, y]) => d > 0.2 && d < 1 && y === 0),
      control + " skipped the walk to center",
    );
    assert(
      rising.length > 12 && rising.at(-1)[1] > 30,
      control + " incomplete ascent",
    );
    if (index === 0) {
      const lifted = rising.filter((s) => s[8] > 0.2 && s[8] < 0.58);
      assert(
        lifted.length && lifted.every((s) => s[17] < -0.65 && s[17] > -0.95),
        "bear must look up during ascent",
      );
      assert(
        await page.evaluate(
          () => Math.abs(game.actors[0].model.head.rotation.x) < 0.2,
        ),
        "bear must lower head after landing",
      );
    }
    const drift = Math.max(...rising.map((s) => s[2]));
    assert(drift < 1e-5, control + " drifted " + drift + "m from starlight");
    assert(
      rising.every((s) => s[3] < 1e-5),
      "ground position moved during ascent",
    );
    const end = rising.at(-1);
    const reveal = rising.filter((s) => s[8] > 0.7 && s[8] < 0.9);
    assert(
      reveal.length > 5 &&
        reveal.every(
          (s) =>
            Math.abs(s[9]) < 0.1 &&
            s[10] > 0.4 &&
            s[10] < 0.7 &&
            s[11] < -0.4 &&
            s[12] < 0.01,
        ),
      "destination must remain framed before fade",
    );
    const flight = rising.filter((s) => s[8] > 0.67);
    assert(
      flight.length > 10 &&
        flight.every(
          (s) =>
            !s[13] &&
            s[14] &&
            Math.max(Math.abs(s[15]), Math.abs(s[16])) < 0.95,
        ),
      "plush must turn into a visible light",
    );
    assert(flight[0][16] < -0.4, "light did not start on the character");
    const merged = flight.filter((s) => s[8] >= 0.91 && s[12] === 0);
    assert(
      merged.length &&
        merged.every((s) => Math.hypot(s[15] - s[9], s[16] - s[10]) < 0.001),
      "light missed the landing star",
    );
    assert(
      await page.evaluate(() => {
        const root = game.actors[game.active].model.root;
        return (
          root.visible && !root.parent.getObjectByName("ascending-star").visible
        );
      }),
      "character must reappear on arrival",
    );
    const ranges = rising.map((s) => s[6]);
    assert(
      rising.every((s) => s[7] < 0.8),
      "camera lost the character",
    );
    assert(
      ranges.every((r, i) => !i || r >= ranges[i - 1] - 0.001),
      "camera moved inward",
    );
    assert(
      end[6] - rising[0][6] > 22 &&
        end[6] - rising[Math.floor(rising.length * 0.7)][6] > 3,
      "camera stopped pulling back too early",
    );
    const bend = Math.max(
      ...rising.map((s) =>
        Math.hypot(
          s[4] - (end[4] * s[1]) / end[1],
          s[5] - (end[5] * s[1]) / end[1],
        ),
      ),
    );
    assert(bend > 0.5, "flight followed a straight line");
    assert(
      await page.evaluate(
        () =>
          !!game.actors[game.active].model.root.parent.getObjectByName(
            "constellation-lights",
          ),
      ),
    );
    console.log("PASS: curved ascent", control, {
      bend,
      range: [ranges[0], ranges.at(-1)],
      destinationFrames: reveal.length,
      mergedFrames: merged.length,
      frames: rising.length,
      drift,
    });
  }
  // All three land outside the same ring, even when the front slot is occupied.
  const pad = await page.evaluate(async () => {
    const { stars } = await import("/src/world/regions/stars/index.ts");
    const first = stars.platforms.islands[0];
    const frame =
      game.actors[0].model.root.parent.getObjectByName("gate-stars");
    const pin = stars.highlights.find((h) => h.name === "回到地面");
    return {
      center: [first.x, first.z],
      ring: [frame.position.x, frame.position.z],
      pin: pin.at,
      safe: game.actors.every(
        (a) =>
          a.layer === "stars" &&
          Math.hypot(a.pos.x - first.x, a.pos.z - first.z) > 1.82,
      ),
    };
  });
  assert.deepEqual(pad.ring, pad.center);
  assert.deepEqual(pad.pin, pad.center);
  assert(pad.safe);
  for (const index of [0, 1, 2]) {
    await press(String(index + 1));
    await wait(
      () => !game.travel.busy && game.actors[game.active].layer === "stars",
    );
    assert(await page.locator("#passage").isHidden());
    await page.evaluate(([x, z]) => {
      const a = game.actors[game.active];
      window.returnOffsets = [];
      function sample() {
        if (a.layer !== "stars") return;
        if (+document.querySelector("#passage-fade").style.opacity > 0.01)
          window.returnOffsets.push(Math.hypot(a.pos.x - x, a.pos.z - z));
        requestAnimationFrame(sample);
      }
      sample();
    }, pad.center);
    if (index === 0) {
      await page.keyboard.down("ArrowDown");
      await wait(() => game.travel.busy);
      await page.keyboard.up("ArrowDown");
    } else {
      await page.waitForTimeout(450);
      await clickGround(page, ...pad.center);
    }
    await wait(
      () => !game.travel.busy && game.actors[game.active].layer === "surface",
    );
    const offsets = await page.evaluate(() => window.returnOffsets);
    assert(
      offsets.length > 0 && Math.max(...offsets) < 1e-5,
      "return left the centre",
    );
    assert(await page.locator("#passage").isHidden());
  }
  console.log(
    "PASS: centered star gate, separate landings, keyboard and click auto-return",
  );
  assert.deepEqual(errors, []);
} finally {
  await page.close();
  await browser.close();
}
