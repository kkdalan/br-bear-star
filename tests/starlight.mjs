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
    const pad = await page.evaluate(() => {
      const hero = game.actors[game.active];
      const beam = hero.model.root.parent.getObjectByName("starlight-beam");
      const center = beam.matrixWorld.elements;
      const x = center[12],
        z = center[14];
      const samples = (window.liftSamples = []);
      function sample() {
        if (hero.layer !== "surface") return;
        if (game.travel.soaring) {
          // The camera animation only raises the rendered mesh for this frame.
          const m = hero.model.root.matrixWorld.elements;
          samples.push([Math.hypot(m[12] - x, m[14] - z), m[13] - hero.pos.y]);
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
    const drift = Math.max(...rising.map(([distance]) => distance));
    assert(drift < 1e-5, control + " drifted " + drift + "m from the beam");
    assert(
      await page.evaluate(
        () =>
          !!game.actors[game.active].model.root.parent.getObjectByName(
            "constellation-lights",
          ),
      ),
    );
    console.log("PASS: centered ascent", control, {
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
