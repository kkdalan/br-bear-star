import { chooseHero } from "./start.mjs";
import assert from "node:assert/strict";

// Use a fresh browser context with one additional registration in each list.
// Nothing is added to the actual world, the player's saves or the offline bundle.
export async function checkModules(browser, url) {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 760 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  async function extend(path, body) {
    await page.route(
      "**/" + path + "*",
      (route) =>
        route.fulfill({
          contentType: "application/javascript",
          body: `export * from "/${path}?base";
      import * as base from "/${path}?base";
      ${body}`,
        }),
      { times: 1 },
    );
  }
  try {
    await extend(
      "src/characters/roster.ts",
      `
 const sample=base.cast[0];
 const watch=sample.personalItems[0];
 const tool={...watch,id:"fixture-tool",category:"tool",name:"測試工具",
   action:({owner})=>({label:"使用工具",use:()=>document.body.dataset.used=owner.id})};
 export const cast=base.createRoster([...base.cast,{...sample,id:"guest",name:"訪客",spawn:[0,4],personalItems:[tool],abilities:{walk:1.7,run:4.2,takeoff:5}}]);
 `,
    );
    await extend(
      "src/world/regions/index.ts",
      `
 import {createWorld} from "/src/world/regions/world.ts";
 import {passages} from "/src/world/regions/passages.ts";
 const extra={...base.cape,id:"extra",name:"測試島",x:115,z:20};
 export const world=createWorld([...base.worldRegions,extra],[...base.surface.connections.map(([a,b])=>[a.id,b.id]),["crown","extra"]],passages);
 export const surface=world.layer("surface");
 export const realms={...base.realms,surface};
 export const worldRegions=[...base.worldRegions,extra];
 export const {regions,regionAt}=surface;
 `,
    );
    await page.goto(url);
    await page.waitForSelector("#play:enabled", { timeout: 18000 });
    const actors = await page.evaluate(() =>
      game.actors.map((a) => [
        a.model.root.visible,
        a.pos.x,
        a.model.root.scale.x,
      ]),
    );
    assert.equal(actors.length, 4);
    assert(
      actors.every(
        ([visible, x, scale]) => visible && Math.abs(x) < 3 && scale > 0,
      ),
    );
    assert.equal(new Set(actors.map((a) => a[1])).size, 4);
    await page.click("#play");
    await chooseHero(page);
    const key = (k) => page.keyboard.press(k);
    await key("4");
    await page.waitForFunction(() => game.active === 3);
    assert.equal(
      await page.evaluate(async () => {
        const { worldScale } = await import("/src/config/settings.ts");
        const { root, spec } = game.actors[3].model;
        return root.scale.x === spec.scale * worldScale;
      }),
      true,
    );
    await key("Tab");
    const name = page.locator(".profile-name h2");
    assert.equal(await name.textContent(), "訪客");
    await key("ArrowRight");
    assert.equal(await name.textContent(), "小熊");
    await key("ArrowLeft");
    assert.equal(await name.textContent(), "訪客");
    await page.click("#tab-bag");
    await page
      .locator(".bag-sections button")
      .filter({ hasText: "道具" })
      .click();
    assert.match(await page.locator(".profile-text").innerText(), /測試工具/);
    await key("Enter");
    assert.equal(await page.getAttribute("body", "data-used"), "guest");
    await page.keyboard.press("Tab");
    await page.keyboard.down("ArrowDown");
    await page.waitForFunction(() => game.actors[3].velocity.length() > 1.54);
    await page.keyboard.up("ArrowDown");
    assert(await page.evaluate(() => game.actors[3].velocity.length() <= 1.7));
    await key("Escape");
    assert.equal(await page.locator("#map-pins [data-pin]").count(), 4);
    assert.equal(await page.locator("#map-captions [data-place]").count(), 14);
    await key("Escape");
    await page.evaluate(async () => {
      const { cast, createRoster } = await import("/src/characters/roster.ts");
      const { contents } = await import("/src/items/inventory.ts");
      // Import the same registered regions as the bridges, even when Vite
      // appends a hot-reload timestamp to the instrumented registry URL.
      const { bridges, regionAt, onLand, regions, home, cape } = await import(
        "/src/world/archipelago/regions.ts"
      );
      const { createWorld } = await import("/src/world/regions/world.ts");
      const { GameClock } = await import("/src/environment/clock.ts");
      const { Exploration } = await import("/src/world/exploration.ts");
      const { overview, drawings } = await import(
        "/src/ui/atlas/sketchbook.ts"
      );
      const check = (ok, name) => {
        if (!ok) throw new Error(name);
      };
      function rejects(fn) {
        try {
          fn();
        } catch {
          return true;
        }
        return false;
      }
      check(
        rejects(() => createRoster([...cast, cast[0]])),
        "duplicate character",
      );
      check(
        rejects(() => contents(cast[0], cast[0].personalItems)),
        "duplicate item",
      );
      check(
        !contents(cast[1]).some((item) => item.id === "watch"),
        "personal item leaked",
      );
      const added = regionAt(115, 20);
      check(
        added?.id === "extra" && bridges.length === 4 && onLand(115, 20),
        "new island or bridge",
      );
      check(drawings(added).landmarks.length === 1, "new sketch");
      check(
        rejects(() => createWorld([home, home], [])),
        "duplicate island",
      );
      check(
        rejects(() => createWorld([home], [["home", "missing"]])),
        "missing island",
      );
      const make = (layer) => ({ ...cape, id: layer, x: 0, z: 0, layer });
      const deep = make("underwater"),
        cloud = make("sky"),
        star = make("stars");
      check(
        rejects(() => createWorld([home, deep], [["home", "underwater"]])),
        "cross-layer bridge",
      );
      const far = { ...cape, id: "far", x: 12000, z: -8000 };
      const passage = (to, via, x) => ({
        from: home.id,
        to: to.id,
        via,
        entrance: { x, z: 0, r: 1 },
        exit: [0, 0],
      });
      const mock = createWorld(
        [...regions, deep, cloud, star, far],
        [],
        [
          passage(deep, "dive", -4),
          passage(cloud, "cloud-stairs", 0),
          passage(star, "starlight", 4),
        ],
      );
      const clock = new GameClock();
      const destination = (x) => mock.passageAt(home.id, [x, 0], clock)?.to;
      for (const [minute, open] of [
        [0, false],
        [269.99, false],
        [270, true],
        [359.99, true],
        [360, false],
        [990, false],
      ]) {
        clock.restore(minute);
        check(
          (destination(0) === "sky") === open &&
            destination(-4) === "underwater",
          "cloud stairs at " + minute,
        );
      }
      clock.restore(270);
      check(
        destination(-4) === "underwater" && destination(0) === "sky",
        "distinct passages",
      );
      for (const [minute, open] of [
        [1439, false],
        [0, true],
        [359.99, true],
        [360, false],
        [990, false],
      ]) {
        clock.restore(minute);
        check(
          (destination(4) === "stars") === open && !destination(5.1),
          "starlight at " + minute,
        );
      }
      const top = mock.layer("surface");
      const ocean = new Exploration(mock.layer("underwater"));
      const book = new Exploration(top);
      const old = new Exploration();
      old.visit(0, 0);
      old.visit(115, 20);
      book.restore(old.progress, old.gridRadius);
      check(
        book.pages.has(added) &&
          book.ink(115, 20) === 255 &&
          book.ink(0, 0) === 255 &&
          ocean.ink(0, 0) === 0,
        "resized world",
      );
      ocean.visit(0, 0);
      check(
        ocean.pages.has(deep) &&
          !ocean.pages.has(home) &&
          !book.pages.has(deep),
        "overlapping layers",
      );
      book.visit(far.x, far.z);
      check(
        book.pages.has(far) && book.ink(far.x, far.z) === 255,
        "distant trail",
      );
      const { scale, cx, cy } = overview(top.regions);
      for (const r of top.regions)
        check(
          Math.abs(cx + r.x * scale - 768) + r.r * scale < 768 &&
            Math.abs(cy + r.z * scale - 512) + r.r * scale < 512,
          "world framing",
        );
    });
    assert.deepEqual(errors, []);
    console.log(
      "PASS: extra character, tool, island, bridge, notebook, large map, layer isolation and midnight and dawn passages",
    );
  } finally {
    await page.close();
  }
}
