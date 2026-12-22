import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({ viewport: { width: 1100, height: 780 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  // Isolate synthetic input from any real controller connected to the Mac.
  await p.route("**/__dual-sense", (route) => route.fulfill({ status: 204 }));
  await p.addInitScript(() => {
    localStorage.setItem(
      "BrBearStar.island.v2",
      JSON.stringify({
        continents: 1,
        windingTrail: true,
        longTrails: true,
        chapterStep: 8,
        crossedHollow: true,
        active: "bear",
        points: { bear: [41, -255, 1.57], cat: [0, 0, 0], dog: [3, 3, 0] },
      }),
    );
    window.pad = {
      connected: true,
      index: 1,
      mapping: "standard",
      id: "DualSense Wireless Controller (STANDARD GAMEPAD)",
      axes: [0.1, 0, 0.05, 0],
      buttons: Array.from({ length: 18 }, () => ({ pressed: false, value: 0 })),
    };
    Object.defineProperty(navigator, "getGamepads", {
      value: () => [null, window.pad.connected ? window.pad : null],
    });
  });
  await p.goto((process.env.GAME_URL || "http://127.0.0.1:5173/") + "?gamepad");
  await p.waitForSelector("#play:enabled");
  assert.equal(await p.locator("#shortcuts[open]").count(), 0);
  await p.click("#system-settings");
  await p.waitForSelector("#shortcuts[open] .pad-live");
  await p.locator(".pad-test").click();
  await p
    .locator("#shortcuts")
    .evaluate((panel) => (panel.scrollTop = panel.scrollHeight));
  assert(
    await p.locator("#shortcuts .pad-test").evaluate((el) => {
      const panel = el.closest("dialog");
      return (
        el.previousElementSibling.matches("[data-layout]") &&
        el.nextElementSibling === null &&
        el.getBoundingClientRect().bottom <=
          panel.getBoundingClientRect().bottom + 1
      );
    }),
  );
  assert.equal(
    await p.locator(".pad-heading b").textContent(),
    "DualSense Wireless Controller",
  );
  assert(await p.locator(".pad-note").isHidden());
  console.log("connected");
  await p.evaluate(() => {
    pad.buttons[0].pressed = true;
    pad.buttons[7].value = 0.6;
    pad.axes[1] = -0.9;
  });
  await p.waitForSelector('.pad-keys [data-key="0"].pressed');
  assert.equal(await p.locator('.pad-keys [data-key="7"].pressed').count(), 1);
  assert.equal(await p.locator(".pad-keys .pressed").count(), 2);
  assert.equal(await p.locator(".pad-keys [data-key]").count(), 18);
  if (process.env.PAD_SHOT)
    await p.locator(".pad-test").screenshot({ path: process.env.PAD_SHOT });
  for (const i of [6, 7]) {
    const label = await p
      .locator(`.pad-keys [data-key="${i}"] text`)
      .textContent();
    assert.equal(label, i === 6 ? "L2" : "R2");
  }
  await p.evaluate(() => {
    pad.buttons[0].pressed = false;
    pad.axes[1] = 0;
    pad.connected = false;
  });
  await p.waitForSelector(".pad-live[hidden]", { state: "attached" });
  assert.equal(await p.locator(".pad-keys .pressed").count(), 0);
  const tap = async (i) => {
    await p.evaluate(async (i) => {
      const frame = () =>
        new Promise((resolve) => requestAnimationFrame(resolve));
      // One sampled frame is a tap even when opening a map takes longer
      // than the controller's key-repeat delay.
      pad.buttons[i].pressed = true;
      await frame();
      pad.buttons[i].pressed = false;
      await frame();
      await frame();
    }, i);
  };
  await p.evaluate(() => {
    pad.connected = true;
    pad.buttons[7].value = 0;
  });
  await tap(9);
  await p.waitForSelector("#shortcuts[open]", { state: "detached" });
  await p.hover("#play");
  const gold = await p
    .locator("#play")
    .evaluate((b) => getComputedStyle(b).backgroundImage);
  const highlighted = () =>
    p
      .locator("#welcome nav button")
      .evaluateAll(
        (buttons, gold) =>
          buttons
            .filter((b) => getComputedStyle(b).backgroundImage === gold)
            .map((b) => b.id),
        gold,
      );
  await tap(13);
  await p.waitForSelector("#new-game:focus");
  assert.deepEqual(await highlighted(), ["new-game"]);
  await tap(0);
  await p.waitForSelector("#restart[open]");
  await tap(1);
  await p.waitForSelector("#restart[open]", { state: "detached" });
  await tap(12);
  await p.waitForSelector("#play:focus");
  assert.deepEqual(await highlighted(), ["play"]);
  await tap(0);
  await p.waitForSelector("#welcome", { state: "detached" });
  assert.equal(await p.evaluate(() => game.actors[0].airborne), false);
  console.log("title, cancel and continue passed");
  await tap(9);
  await p.waitForSelector('#tab-characters[aria-selected="true"]');
  await tap(5);
  await p.waitForSelector('#tab-quests[aria-selected="true"]');
  await tap(4);
  await p.waitForSelector('#tab-characters[aria-selected="true"]');
  const checkMapSticks = async () => {
    const move = (axes) =>
      p.evaluate(async (axes) => {
        const frame = () =>
          new Promise((resolve) => requestAnimationFrame(resolve));
        pad.axes = axes;
        await frame();
        await frame();
        pad.axes = [0, 0, 0, 0];
        const m = document
          .querySelector("#paper-view")
          .transform.baseVal.consolidate().matrix;
        return [m.a, m.e, m.f];
      }, axes);
    const initial = await move([0, 0, 0, 0]);
    assert.deepEqual(await move([0.05, 0, 0, -0.1]), initial);
    const [scale, x, y] = await move([0, 0, 0, -1]);
    assert(scale > initial[0]);
    const [same, left, up] = await move([1, 1, 0, 0]);
    assert.equal(same, scale);
    assert(left < x && up < y);
    const smaller = await move([0, 0, 0, 1]);
    assert(smaller[0] < scale);
    assert.deepEqual(await move([0, 0, 0, 0]), smaller);
    await tap(15);
    assert.equal(await p.locator("#map-title").textContent(), "蜜灣小鎮");
    assert.deepEqual(await move([0, 0, 0, 1]), [1, 0, 0]);
    assert(await p.getByRole("button", { name: "縮小地圖" }).isDisabled());
    await tap(14);
    assert.equal(await p.locator("#map-title").textContent(), "世界全圖");
  };
  await tap(4);
  await tap(4);
  await p.waitForSelector('#tab-map[aria-selected="true"]');
  await checkMapSticks();
  await tap(5);
  await p.waitForSelector('#tab-settings[aria-selected="true"]');
  await tap(5);
  await p.waitForSelector('#tab-characters[aria-selected="true"]');
  await tap(1);
  await p.waitForSelector("#game-menu[open]", { state: "detached" });
  await tap(17);
  await p.waitForSelector("#island-map[open]");
  await checkMapSticks();
  await tap(1);
  await p.waitForSelector("#island-map[open]", { state: "detached" });
  console.log("menu, tabs and map passed");
  await p.evaluate(() => {
    pad.connected = true;
    game.orbit.yaw = 0;
  });
  await p.waitForTimeout(400);
  const x = await p.evaluate(() => game.actors[0].pos.x);
  await p.evaluate(() => {
    pad.axes = [1, 0, 0.6, 0];
  });
  await p.waitForFunction(
    (x) => game.actors[0].pos.x > x + 0.2 && game.orbit.yaw < -0.05,
    x,
  );
  console.log("movement and camera");
  const dashStart = await p.evaluate(() => {
    game.orbit.yaw = -Math.PI / 2;
    pad.axes = [0, -1, 0, 0];
    pad.buttons[1].pressed = true;
    return game.actors[0].pos.x;
  });
  await p.waitForFunction(() => game.actors[0].dodge.busy);
  await p.evaluate(() => {
    pad.buttons[1].pressed = false;
    pad.axes[1] = 0;
  });
  await p.waitForFunction(() => !game.actors[0].dodge.busy);
  assert.ok(await p.evaluate((x) => game.actors[0].pos.x > x + 4.9, dashStart));
  await p.evaluate(() => (game.orbit.yaw = 0));
  console.log("circle dash");
  await p.evaluate(() => {
    pad.axes = [0, 0, 0, 0];
    pad.buttons[0].pressed = true;
  });
  await p.waitForFunction(() => game.actors[0].airborne);
  await p.evaluate(() => (pad.buttons[0].pressed = false));
  await p.waitForFunction(() => !game.actors[0].airborne);
  const hand = () =>
    p.evaluate(() => game.actors[0].model.wardrobe.current.hand);
  const idle = () => p.waitForFunction(() => !game.actors[0].combat.busy);
  const hold = async (n, down) =>
    p.evaluate(
      async ([n, down]) => {
        pad.buttons[n].pressed = down;
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        );
      },
      [n, down],
    );
  await tap(7);
  await tap(5);
  assert.equal(await p.evaluate(() => game.actors[0].combat.busy), false);
  await tap(2);
  assert(await p.evaluate(() => game.actors[0].combat.busy));
  await idle();
  for (let i = 0; i < 6 && (await hand()) !== "wand"; i++) await tap(15);
  assert.equal(await hand(), "wand");
  await tap(7);
  assert.equal(await p.evaluate(() => game.actors[0].combat.busy), false);
  const yaw = await p.evaluate(() => game.orbit.yaw);
  await hold(5, true);
  await p.evaluate(() => (pad.axes[2] = 1));
  await p.waitForSelector("#spell-wheel .chosen[title^=冰錐]", {
    timeout: 4500,
  });
  if (process.env.WHEEL_SHOT)
    await p
      .locator("#spell-wheel")
      .screenshot({ path: process.env.WHEEL_SHOT });
  assert.equal(await p.evaluate(() => game.orbit.yaw), yaw);
  await p.evaluate(() => (pad.axes[2] = 0));
  await hold(5, false);
  assert.equal(
    await p.evaluate(() => game.actors[0].combat.wand.selected.id),
    "ice",
  );
  assert.equal(await p.evaluate(() => game.actors[0].combat.busy), false);
  await tap(2);
  assert(await p.evaluate(() => game.actors[0].combat.wand.busy));
  await idle();
  console.log("melee, magic wheel and cast passed");
  await tap(15);
  assert.equal(await hand(), "bow");
  await hold(6, true);
  assert(await p.evaluate(() => game.scope.active));
  assert.equal(await p.evaluate(() => game.scope.showsHands), false);
  await p.waitForSelector('#scope-view.open-sight[data-gun="bow"]');
  assert.equal(
    await p.evaluate(
      () => !!game.actors[0].model.root.parent.getObjectByName("shot-bow"),
    ),
    false,
  );
  if (process.env.AIM_SHOTS) {
    await p.waitForTimeout(500);
    await p.screenshot({ path: process.env.AIM_SHOTS + "/bow.jpg" });
  }
  await tap(7);
  assert.equal(
    await p.evaluate(() => game.actors[0].combat.ranged.busy),
    false,
  );
  await tap(2);
  assert(await p.evaluate(() => game.actors[0].combat.ranged.busy));
  await p.waitForFunction(
    () =>
      game.actors[0].model.root.parent
        .getObjectByName("shot-bow")
        ?.getObjectByName("loaded")?.visible,
    null,
    { timeout: 5000 },
  );
  assert.equal(await p.evaluate(() => game.scope.showsHands), false);
  await hold(6, false);
  assert.equal(await p.evaluate(() => game.scope.active), false);
  await idle();
  for (const gun of ["pistol", "rifle", "rocket", "sniper", "aurora"]) {
    await tap(15);
    assert.equal(await hand(), gun);
    await hold(6, true);
    const showsHands = !["sniper", "aurora"].includes(gun);
    assert.equal(await p.evaluate(() => game.scope.active), true);
    assert.equal(await p.evaluate(() => game.scope.showsHands), showsHands);
    if (process.env.AIM_SHOTS) {
      await p.waitForTimeout(650);
      await p.screenshot({ path: process.env.AIM_SHOTS + "/" + gun + ".jpg" });
    }
    if (gun === "rifle") {
      const ammo = () =>
        p.evaluate(() => game.actors[0].supplies.count("rifleAmmo"));
      const before = await ammo();
      await hold(2, true);
      await p.waitForFunction(
        (n) => game.actors[0].supplies.count("rifleAmmo") <= n - 5,
        before,
        { timeout: 5500 },
      );
      await hold(2, false);
      const stopped = await ammo();
      await idle();
      assert.equal(await ammo(), stopped);
      await p.keyboard.press("x");
      await idle();
      assert.equal(await ammo(), stopped - 1);
      console.log("automatic fire, release and single shot passed");
    } else if (showsHands) {
      await tap(2);
      assert(await p.evaluate(() => game.actors[0].combat.ranged.busy));
      await idle();
    }
    await hold(6, false);
    assert.equal(await p.evaluate(() => game.scope.active), false);
  }
  console.log("three first-person views and two scopes passed");
  for (let i = 0; i < 6 && (await hand()) !== "wand"; i++) await tap(14);
  assert.equal(await hand(), "wand");
  await tap(12);
  await p.waitForSelector("#snack-tray[open]", { timeout: 4000 });
  await tap(1);
  await tap(13);
  assert(await p.evaluate(() => game.sitting));
  await tap(13);
  await tap(13);
  console.log("aim, fire, weapons, food and rest passed");
  await p.evaluate(() => (pad.buttons[4].pressed = true));
  await p.waitForFunction(() => game.actors[0].guard.held);
  const facing = await p.evaluate(() => {
    pad.axes[0] = 1;
    return game.actors[0].model.root.rotation.y;
  });
  await p.waitForFunction(() => game.actors[0].velocity.x > 1.45);
  assert(
    await p.evaluate((yaw) => {
      const a = game.actors[0];
      return (
        a.guard.held &&
        a.velocity.length() < a.abilities.walk * 0.46 &&
        a.model.root.rotation.y === yaw
      );
    }, facing),
  );
  await tap(2);
  assert(
    await p.evaluate(() => {
      const a = game.actors[0];
      return !a.guard.held && a.combat.wand.busy;
    }),
  );
  await p.evaluate(() => {
    pad.axes[0] = 0;
    pad.buttons[4].pressed = false;
  });
  await idle();
  await hold(4, true);
  await p.waitForFunction(() => game.actors[0].guard.held);
  await p.evaluate(() => (pad.connected = false));
  await p.waitForFunction(() => !game.actors[0].guard.held);
  await p.evaluate(() => {
    pad.connected = true;
  });
  for (const hand of ["sword", "pistol", "wand"]) {
    await p.evaluate(
      (hand) => game.actors[0].model.wardrobe.set({ hand }),
      hand,
    );
    await tap(0);
    await p.waitForFunction(() => game.actors[0].h > 0.3);
    const resource = () =>
      p.evaluate((hand) => {
        const a = game.actors[0];
        return hand === "wand"
          ? a.vitals.mp
          : hand === "pistol"
            ? a.supplies.count("pistolAmmo")
            : a.vitals.sp;
      }, hand);
    const before = await resource();
    await tap(2);
    assert(
      await p.evaluate(
        () => game.actors[0].airborne && game.actors[0].combat.busy,
      ),
      hand,
    );
    await p.waitForFunction(
      () => !game.actors[0].airborne && !game.actors[0].combat.busy,
    );
    assert((await resource()) < before, hand);
  }
  console.log("jump attacks passed");
  await p.evaluate(async () => {
    const { shops } = await import("/src/world/layout.ts");
    const shop = shops.find((s) => s.kind === "weapon");
    const a = game.actors[0];
    a.pos.set(shop.x - 1.5, 0, shop.z - 0.2);
    a.supplies.add("arrow", 39 - a.supplies.count("arrow"));
  });
  await p.waitForSelector("#shop-prompt");
  await tap(3);
  await p.waitForSelector("#br-shop[open]");
  const currentRow = () =>
    p.evaluate(() =>
      Array.from(document.querySelectorAll("#br-shop article > div")).findIndex(
        (row) => row.contains(document.activeElement),
      ),
    );
  await tap(13);
  assert.equal(await currentRow(), 0);
  await tap(0);
  assert.equal(await currentRow(), 0);
  assert.equal(
    await p.evaluate(() => game.actors[0].supplies.count("arrow")),
    40,
  );
  await p.evaluate(() => (pad.axes[1] = 1));
  await p.waitForFunction(() =>
    document
      .querySelector("#br-shop article > div:nth-child(2)")
      .contains(document.activeElement),
  );
  await p.evaluate(() => (pad.axes[1] = 0));
  await p.keyboard.press("ArrowUp");
  assert.equal(await currentRow(), 0);
  await tap(12);
  const last = (await p.locator("#br-shop article > div").count()) - 1;
  assert.equal(await currentRow(), last);
  await tap(14);
  assert.match(await p.locator("#br-shop button:focus").textContent(), /出售/);
  await tap(12);
  assert.equal(await currentRow(), last - 1);
  assert.match(await p.locator("#br-shop button:focus").textContent(), /出售/);
  await p.keyboard.press("ArrowRight");
  assert.match(await p.locator("#br-shop button:focus").textContent(), /購買/);
  await tap(13);
  assert.equal(await currentRow(), last);
  await tap(1);
  console.log("weapon shop navigation passed");

  // Aim north from the meadow with the camera initially facing backwards.
  const sp = await p.evaluate(() => {
    const [hero, cat, dog] = game.actors;
    hero.pos.set(0, 0, 0);
    cat.pos.set(-4, 0, 0);
    dog.pos.set(3, 0, 3);
    hero.velocity.setScalar(0);
    game.orbit.yaw = Math.PI;
    game.orbit.pitch = 1.2;
    pad.axes = [0, 0, 0, 0];
    return hero.vitals.sp;
  });
  await tap(17);
  await p.waitForSelector("#island-map[open] .route-hint");
  assert.equal(
    await p.locator(".map-hint .route-hint").textContent(),
    "點選✕標記自動前往",
  );
  assert(await p.locator(".map-hint .route-hint svg").isVisible());
  await p.evaluate(async () => {
    const paper = document.querySelector("#paper-view").transform.baseVal;
    const start = paper.consolidate().matrix.f;
    pad.axes[1] = -1;
    for (let i = 0; i < 100 && paper.consolidate().matrix.f < start + 350; i++)
      await new Promise(requestAnimationFrame);
    pad.axes[1] = 0;
  });
  await tap(0);
  assert(await p.evaluate(() => game.walk.target?.z < -5));
  const markedAt = await p.evaluate(() => game.actors[0].pos.toArray());
  await p.waitForTimeout(900);
  assert(await p.locator("#island-map[open] #map-goal").isVisible());
  assert.deepEqual(
    await p.evaluate(() => game.actors[0].pos.toArray()),
    markedAt,
  );
  await tap(1);
  await p.waitForSelector("#island-map[open]", {
    state: "detached",
    timeout: 3000,
  });
  await p.waitForFunction(
    () => {
      const hero = game.actors[0],
        v = hero.velocity;
      const { yaw, pitch } = game.orbit;
      return (
        v.length() > hero.abilities.run * 0.9 &&
        -Math.sin(yaw) * v.x - Math.cos(yaw) * v.z > v.length() * 0.98 &&
        Math.abs(pitch - 0.24) < 0.05
      );
    },
    null,
    { timeout: 5000 },
  );
  assert.equal(await p.evaluate(() => game.actors[0].vitals.sp), sp);
  await p.evaluate(() => (pad.axes[0] = 1));
  await p.waitForFunction(() => !game.walk.target);
  await p.evaluate(() => (pad.axes[0] = 0));
  console.log("map ✕, auto-run, forward camera, SP and manual override passed");
  assert.deepEqual(errors, []);
  console.log("jump, guard and disconnect passed");
} finally {
  await browser.close();
}
