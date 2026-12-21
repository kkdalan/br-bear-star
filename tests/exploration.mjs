import { chromium } from "playwright";
import assert from "node:assert/strict";
import { checkJump } from "./jump.mjs";
import { chooseHero } from "./start.mjs";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1080, height: 680 },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5173/");
  await page.click("#play:enabled");
  await chooseHero(page, 0);
  await page.waitForSelector("#welcome", { state: "detached" });
  await checkJump(page);
  const setSP = (sp) =>
    page.evaluate((sp) => {
      const a = game.actors[game.active];
      a.vitals.restore({ sp, recoveryDelay: 3 });
      game.orbit.yaw = 0;
    }, sp);
  const spNow = () => page.evaluate(() => game.actors[game.active].vitals.sp);
  const stride = async (swimming, sp) => {
    await setSP(sp);
    await page.keyboard.down("Shift");
    await page.keyboard.down("ArrowUp");
    await page.waitForFunction(
      (wet) => {
        const a = game.actors[game.active];
        return (
          a.afloat === wet &&
          a.velocity.length() >=
            0.96 * (wet ? a.abilities.fastSwim : a.abilities.run)
        );
      },
      swimming,
      { timeout: 7000 },
    );
    assert.equal(await spNow(), sp);
    await page.keyboard.up("ArrowUp");
    await page.keyboard.up("Shift");
    console.log("Full speed", swimming ? "swim" : "run", "at SP", sp);
  };
  await page.evaluate(async () => {
    const a = game.actors[0],
      { heightAt } = await import("/src/world/layout.ts");
    a.ground();
    a.pos.set(0, heightAt(0, 13), 13);
    game.orbit.center.copy(a.pos);
  });
  await stride(false, 43);
  await stride(false, 0);
  await page.keyboard.press("Space");
  await page.waitForFunction(() => game.actors[0].airborne, null, {
    timeout: 5000,
  });
  assert.equal(await spNow(), 0);
  await page.waitForFunction(() => !game.actors[0].airborne);
  await page.evaluate(async () => {
    const a = game.actors[0];
    const { MagicFlight } = await import("/src/physics/magicFlight.ts");
    if (a.takeOff()) throw Error("flight unlocked too early");
    // Test the retained mechanic without unlocking it for players.
    a.vitals.restore({ sp: 39, mp: 88 });
    a.magic = new MagicFlight(a.pos);
  });
  await page.keyboard.down("ArrowRight");
  await page.waitForFunction(() => game.actors[0].magic.age > 0.65);
  await page.keyboard.up("ArrowRight");
  assert.equal(await spNow(), 39);
  assert(await page.evaluate(() => game.actors[0].vitals.mp < 88));
  await page.evaluate(() => game.actors[0].ground());
  console.log("SP stable during jump & simulated flight");
  // Follow the in-game door, checking each arrival against the destination in the catalog.
  const places = await page.evaluate(async () =>
    (await import("/src/world/journeys/portal.ts")).portalGroups.flatMap(
      ({ title, stops }) =>
        stops.map(({ region, at, name }) => ({
          title,
          name,
          x: region.x + at[0],
          z: region.z + at[1],
          layer: region.layer,
        })),
    ),
  );
  assert.equal(places.length, 24);
  const dialog = page.locator("#portal-menu");
  for (const [i, stop] of places.entries()) {
    await page.keyboard.press("p");
    await dialog.waitFor({ state: "visible", timeout: 7000 });
    if (i % 8 === 0)
      await dialog
        .getByRole("button", { name: stop.title, exact: true })
        .click();
    const target = dialog.locator(".portal-places button").nth(i);
    assert(await target.isEnabled());
    await target.press("Enter");
    await dialog.waitFor({ state: "hidden", timeout: 8000 });
    const current = await page.evaluate(() => {
      const a = game.actors[game.active];
      return [a.layer, a.pos.x, a.pos.z];
    });
    assert.equal(current[0], stop.layer, stop.name);
    const d = Math.hypot(current[1] - stop.x, current[2] - stop.z);
    assert(d < 3, stop.name + " distance " + d);
    console.log(i + 1, stop.name, d.toFixed(1));
    if (stop.layer === "underwater" && places[i - 1]?.layer !== "underwater") {
      await stride(true, 57);
      await stride(true, 0);
      await setSP(28);
      await page.evaluate(() =>
        game.actors[game.active].swimming.reset(true, 4),
      );
      await page.keyboard.down("e");
      await page.waitForFunction(
        () => game.actors[game.active].swimming.diving,
        null,
        { timeout: 5000 },
      );
      assert.equal(await spNow(), 28);
      await page.keyboard.up("e");
      console.log("Diving SP stable");
    }
  }
  assert.deepEqual(errors, []);
  console.log("All 24 destinations passed.");
} finally {
  await browser.close();
}
