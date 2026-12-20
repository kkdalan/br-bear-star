import { findDive } from "./reefJourney.mjs";
import assert from "node:assert/strict";
import { clickGround } from "./movement.mjs";

// No save injection or position edits. Use the same buttons, collisions,
// portal radii and clock as the player, including when returning at sunrise.
export async function checkJourneys(browser, url) {
  const page = await browser.newPage({
    viewport: { width: 1024, height: 720 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const key = (k) => page.keyboard.press(k);
  const wait = (test, arg) =>
    page.waitForFunction(test, arg, { timeout: 55000 });
  const here = () =>
    page.evaluate(() => game.actors[game.active].pos.toArray());
  const at = (layer) =>
    wait(
      (expected) =>
        !game.travel.busy && game.actors[game.active].layer === expected,
      layer,
    );
  async function walk(direction, until, run = false, timeout = 55000) {
    if (run) await page.keyboard.down("Shift");
    await page.keyboard.down(direction);
    try {
      await page.waitForFunction(until, undefined, { timeout });
    } finally {
      await page.keyboard.up(direction);
      if (run) await page.keyboard.up("Shift");
    }
    await wait(() => game.actors[game.active].velocity.length() < 0.05);
  }
  async function visit(row) {
    await key("t");
    const menu = page.locator('#game-menu[data-page="travel"]');
    await menu.waitFor({ state: "visible" });
    assert.equal(await menu.locator(".menu-row").count(), 6);
    for (let i = 0; i < row; i++) await key("ArrowDown");
    await menu.locator(".travel-photo img").evaluate((image) => image.decode());
    await key("Enter");
    assert(await menu.isHidden());
    await at("surface");
  }
  async function mapPage(title) {
    await key("Escape");
    assert.equal(await page.locator("#map-title").textContent(), title);
    assert.equal(await page.locator("#map-pins [data-pin]").count(), 1);
    const old = await here();
    // Esc frames the explorer. A remote landmark can be outside this view.
    const full = page.getByRole("button", { name: "回到全圖" });
    assert(await full.isEnabled());
    await full.click();
    assert.equal(await page.locator("#map-title").textContent(), title);
    await page
      .locator("#map-captions [data-place]")
      .first()
      .click({ force: true });
    assert.deepEqual(await here(), old);
    assert.equal(await page.evaluate(() => game.walk.target), undefined);
    await key("Escape");
  }
  try {
    await page.goto(url);
    await page.click("#play:enabled");
    if (await page.locator("#protagonist").isVisible())
      await page.click("#protagonist div button:first-child");
    await wait(() => window.game?.actors[0].model.root.visible);
    const friends = await page.evaluate(() =>
      game.actors.slice(1).map((a) => a.pos.toArray()),
    );
    await visit(0);
    await key("Escape");
    await page.getByRole("button", { name: "回到全圖" }).click();
    assert.equal(await page.locator('[data-emblem="pearl"]').count(), 1);
    assert.equal(await page.locator("[data-emblem][data-drawn]").count(), 0);
    assert.doesNotMatch(
      await page.locator("#map-captions").textContent(),
      /海底皇宮|珊瑚街|月牙礁/,
    );
    await key("Escape");
    await findDive(page);
    await mapPage("海底地圖");
    assert.equal(await page.locator("#sights [data-emblem]").count(), 0);
    assert.doesNotMatch(
      await page.locator("#map-captions").textContent(),
      /海底皇宮|珊瑚街/,
    );
    await key("Space");
    await wait(() => game.actors[0].swimming.altitude > 1.96);
    await key("e");
    await wait(() => game.actors[0].swimming.altitude < 0.97);
    await key("Space");
    await wait(() => game.actors[0].swimming.altitude > 2.1);
    await key("2");
    assert.deepEqual(await here(), friends[0]);
    assert(await page.evaluate(() => !game.actors[0].model.root.visible));
    await key("1");
    await at("underwater");
    await page.reload();
    await page.click("#play:enabled");
    if (await page.locator("#protagonist").isVisible())
      await page.click("#protagonist div button:first-child");
    await at("underwater");
    assert((await here())[1] > 2);
    await key("f");
    await at("surface");
    assert(await page.evaluate(() => game.actors[0].afloat));
    assert((await here())[0] > 345);
    assert(await page.locator("#passage").isHidden());
    console.log(
      "PASS: eastbound ferry, winding shoals, separate sea chart, dive, buoyancy, independent layers, save and resurface",
    );
    await visit(1);
    assert.match(await page.locator("#passage").innerText(), /等到凌晨/);
    const pathState = () =>
      page.evaluate(() => {
        const scene = game.actors[0].model.root.parent;
        const bank = scene.getObjectByName("cloud-bank");
        const pick = scene.getObjectByName("cloud-bank-hit");
        return [bank.visible, (pick.layers.mask & 1) !== 0];
      });
    assert.deepEqual(await pathState(), [false, false]);
    await page.locator("#passage").click();
    await wait(
      () =>
        game.clock.isDawn &&
        document.querySelector("#passage").hidden &&
        game.actors[0].model.root.parent.getObjectByName("cloud-bank").visible,
    );
    assert.deepEqual(await pathState(), [true, true]);
    // Walk through both whiteouts without another keydown, prompt or map click.
    await walk(
      "ArrowUp",
      () => game.actors[0].layer === "sky" && game.actors[0].pos.z < 113,
      false,
      110000,
    );
    await at("sky");
    await mapPage("天上神殿");
    await walk("ArrowUp", () => game.actors[0].pos.z < 0.7, true, 90000);
    assert.equal((await here())[1], 60);
    assert(await page.locator("#passage").isHidden());
    await walk(
      "ArrowDown",
      () => game.actors[0].layer === "surface" && game.actors[0].pos.z > -213,
      false,
      105000,
    );
    assert(
      await page.evaluate(() => !game.actors[0].onCloud && !game.travel.busy),
    );
    // Start the starlight test in daylight regardless of the machine's frame rate.
    await page.evaluate(() => game.clock.restore(540));
    await visit(2);
    assert.match(await page.locator("#passage").innerText(), /深夜/);
    await key("f");
    await wait(() => game.clock.period === "深夜");
    assert.equal(await page.evaluate(() => game.actors[0].layer), "surface");
    await walk("ArrowUp", () => game.travel.busy);
    await wait(() => game.orbit.center.y > 6);
    await at("stars");
    await mapPage("星空世界");
    await clickGround(page, 0, 11);
    await wait(() => !game.walk.target);
    assert(Math.abs((await here())[2] - 11) < 0.1);
    await page.evaluate(() => game.clock.restore(540));
    await walk("ArrowDown", () => game.travel.busy, true);
    assert(await page.locator("#passage").isHidden());
    await at("surface");
    console.log(
      "PASS: cloud stairs, starlight ascent, star bridge picking and daytime return",
    );
    await visit(3);
    assert.match(await page.locator("#passage").innerText(), /火焰山/);
    await key("f");
    await wait(() => !!game.travel.ferry);
    await wait(() => game.travel.ferry?.speed > 0.25);
    assert(
      await page.evaluate(() => {
        const actor = game.actors[0],
          trip = game.travel.ferry;
        const hull = actor.model.root.parent.getObjectByName(
          "ferry-" + trip.from.id,
        );
        const local = hull.worldToLocal(actor.pos.clone());
        return (
          hull.visible &&
          Math.abs(local.y - 0.96) < 0.01 &&
          Math.abs(local.z + 1.58) < 0.01 &&
          !!hull.getObjectByName("lapstrake-hull") &&
          !!hull.getObjectByName("stitched-sails")
        );
      }),
      "plush is on the ferry deck",
    );
    await at("surface");
    assert((await here())[0] < -570);
    await walk("ArrowUp", () => game.actors[0].pos.x < -596, true);
    await visit(4);
    assert.match(await page.locator("#passage").innerText(), /冰雪王國/);
    await key("f");
    await wait(() => !!game.travel.ferry);
    await at("surface");
    assert((await here())[2] < -476);
    const pages = await page.evaluate(() =>
      game.journal.pages.map((p) => p.id),
    );
    for (const id of [
      "ice",
      "summit",
      "volcano",
      "lagoon",
      "shoals",
      "heaven",
      "stars",
      "reef",
    ])
      assert(pages.includes(id), id);
    assert.deepEqual(
      await page.evaluate(() =>
        game.actors.slice(1).map((a) => a.pos.toArray()),
      ),
      friends,
    );
    assert.deepEqual(errors, []);
    console.log(
      "PASS: volcano, snow, all new atlas pages and unselected friends",
    );
  } finally {
    await page.close();
  }
}
