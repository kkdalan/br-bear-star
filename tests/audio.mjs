import { findDive, moveTo } from "./reefJourney.mjs";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({
  channel: "chrome",
  args: ["--autoplay-policy=user-gesture-required"],
});
const errors = [];
async function open(url, touch = false) {
  const page = await browser.newPage({
    viewport: { width: 960, height: 680 },
    hasTouch: touch,
  });
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (line) => {
    if (line.type() === "error") errors.push(line.text());
  });
  // Listen in parallel at the real output. Do not replace the browser clock,
  // sound generators, gesture policy or the connection to the speakers.
  await page.addInitScript(() => {
    performance.setResourceTimingBufferSize(1024);
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (dest, ...rest) {
      if (dest === this.context.destination) {
        const meter = this.context.createAnalyser();
        meter.fftSize = 8192;
        connect.call(this, meter);
        const wave = new Float32Array(meter.fftSize);
        window.rms = () => {
          meter.getFloatTimeDomainData(wave);
          let energy = 0;
          for (const v of wave) energy += v * v;
          return Math.sqrt(energy / wave.length);
        };
      }
      return connect.call(this, dest, ...rest);
    };
  });
  await page.goto(url);
  await page.waitForSelector("#play:enabled");
  assert.equal(await page.evaluate(() => typeof window.rms), "undefined");
  return page;
}

async function offline() {
  const page = await open(pathToFileURL("BrBearStar.html").href, true);
  const key = (k) => page.keyboard.press(k);
  const audible = () => page.waitForFunction(() => window.rms?.() > 0.002);
  const silent = async () => {
    await page.waitForTimeout(650);
    assert(await page.evaluate(() => !window.rms || rms() < 0.00001));
  };
  const menu = page.locator("#game-menu");
  const sound = menu.locator(".menu-row").filter({ hasText: "聲音控制" });
  const start = page.locator("#shortcuts");
  const bar = (panel, key) => panel.locator("input[name=" + key + "]");
  await page.locator("#system-settings").tap();
  await audible();
  await bar(start, "music").press("Home");
  await audible();
  await bar(start, "nature").press("Home");
  await silent();
  await page.locator(".settings-done").tap();
  await page.locator("#play").tap();
  if (await page.locator("#protagonist").isVisible())
    await page.click("#protagonist div button:first-child");
  await page.waitForTimeout(1100);
  await silent();
  await page.keyboard.down("ArrowUp");
  await audible();
  await page.keyboard.up("ArrowUp");
  await page.waitForTimeout(650);
  await silent();
  await key("Space");
  await audible();
  await page.waitForTimeout(1200);
  await key("Tab");
  await menu.locator("#tab-settings").tap();
  await sound.tap();
  assert.equal(await bar(menu, "music").inputValue(), "0");
  assert.equal(await bar(menu, "nature").inputValue(), "0");
  await key("ArrowLeft");
  assert.equal(await bar(menu, "effects").inputValue(), "80");
  await key("Enter");
  await key("ArrowRight");
  assert.equal(await bar(menu, "nature").inputValue(), "5");
  await menu.locator(".mute-sound").tap();
  await silent();
  await key("Tab");
  await key("Space");
  await silent();
  await page.reload();
  await page.locator("#system-settings:enabled").tap();
  assert.equal(await bar(start, "effects").inputValue(), "80");
  assert.equal(await bar(start, "nature").inputValue(), "5");
  assert.equal(
    await start.locator(".mute-sound").getAttribute("aria-pressed"),
    "true",
  );
  await silent();
  await start.locator(".mute-sound").tap();
  await bar(start, "nature").press("Home");
  await bar(start, "music").press("End");
  await page.waitForTimeout(1100);
  await audible();
  await page.close();
  console.log(
    "PASS offline: no autoplay, real output, effects alone, music, touch mute, saved mixer and resume",
  );
}

async function actions(url) {
  const page = await open(url);
  const key = (k) => page.keyboard.press(k);
  const wait = (fn, arg) => page.waitForFunction(fn, arg, { timeout: 18000 });
  // Observe animation contacts alongside real Web Audio playback. Voice
  // identities are looked up in the development build only.
  const samples = await page.evaluate(async () => {
    const { surfaceAt, habitat } = await import("/src/audio/habitat.ts");
    // Web Audio compares functions by identity. Reuse the exact URLs that
    // the game loaded, including Vite's optional hot-update timestamps.
    const loaded = performance.getEntriesByType("resource");
    const audioModule = (file) => {
      const path = "/src/audio/" + file + ".ts";
      return import(
        loaded.find((e) => new URL(e.name).pathname === path)?.name ?? path
      );
    };
    const { Mixer } = await audioModule("mixer");
    const fx = await audioModule("foley");
    const voices = new Map(
      Object.entries({ ...fx, ...fx.bites, ...fx.feet }).map(([k, v]) => [
        v,
        k,
      ]),
    );
    for (const [surface, voice] of Object.entries(fx.walkingFeet))
      voices.set(voice, surface);
    const steps = new Set(Object.values(fx.walkingFeet));
    const start = Mixer.prototype.play;
    window.heard = [];
    Mixer.prototype.play = function (voice, bus, ...args) {
      if (bus === "effects" && voices.has(voice)) {
        heard.push({
          name: voices.get(voice),
          time: this.now,
          walking: steps.has(voice),
          level: args[0],
        });
      }
      return start.call(this, voice, bus, ...args);
    };
    return [
      ...[
        [0, 0],
        [-4.6, -20.8],
        [8, 13],
        [56, 143],
        [85, -539],
      ].map(([x, z]) => surfaceAt("surface", x, z)),
      surfaceAt("sky", 0, 0),
      surfaceAt("stars", 0, 0),
      habitat("surface", 0, -24).sea > habitat("surface", 0, 0).sea,
      habitat("surface", 6, -7).leaves > habitat("surface", 0, 0).leaves,
      habitat("underwater", 0, -24).sea,
    ];
  });
  assert.deepEqual(samples, [
    "grass",
    "sand",
    "stone",
    "wood",
    "snow",
    "cloud",
    "star",
    true,
    true,
    0,
  ]);
  await page.click("#play");
  if (await page.locator("#protagonist").isVisible())
    await page.click("#protagonist div button:first-child");
  await wait(() => window.rms?.() > 0.001);
  const clear = () =>
    page.evaluate(() => {
      heard.length = 0;
    });
  const cues = () => page.evaluate(() => heard.map((v) => v.name));
  await page.keyboard.down("ArrowUp");
  await wait(() => heard.length >= 3);
  await page.keyboard.up("ArrowUp");
  const step = await page.evaluate(() => heard.find((v) => v.walking));
  assert((await cues()).includes("tiptoe"));
  assert(step && step.level > 0 && step.level < 0.6);
  await wait(() => game.actors[0].velocity.length() < 0.08);
  await clear();
  await key("Space");
  await wait(() => heard.some((v) => v.name === "leap"));
  await key("Space");
  await key("Space");
  await wait(() => heard.some((v) => v.name === "touchdown"));
  const landing = await page.evaluate(
    () => heard[heard.findIndex((v) => v.name === "touchdown") - 1],
  );
  assert(landing && !landing.walking && landing.level > step.level);
  assert.equal((await cues()).filter((v) => v === "leap").length, 1);
  assert.equal((await cues()).filter((v) => v === "touchdown").length, 1);
  for (const kind of ["chicken", "onigiri", "matcha", "drink"]) {
    await key("b");
    await page.click("[data-food=" + kind + "]");
    await clear();
    if (kind === "chicken") {
      await wait(() => heard.some((v) => v.name === "chicken"));
      await key("Escape");
      const paused = await cues();
      await page.waitForTimeout(990);
      assert.deepEqual(await cues(), paused);
      await key("Escape");
    }
    await wait(() => heard.some((v) => v.name === "sparkle"));
    assert.deepEqual(
      await cues(),
      kind === "drink"
        ? ["sip", "sip", "sip", "gulp", "sparkle"]
        : [kind, "chew", kind, "chew", "sparkle"],
    );
  }
  await key("b");
  await page.click("[data-food=matcha]");
  await clear();
  await key("2");
  await page.waitForTimeout(1460);
  assert.deepEqual(await cues(), []);
  await key("t");
  await key("Enter");
  assert(await page.locator("#game-menu").isHidden());
  await wait(() => !game.travel.busy && game.actors[1].pos.z > 135);
  await clear();
  await moveTo(page, 56, 146);
  await moveTo(page, 56, 130);
  assert(
    await page.evaluate(
      () =>
        game.actors[1].afloat && !game.actors[1].submerged && !game.travel.busy,
    ),
  );
  const swim = await cues();
  for (const name of ["wood", "splash", "paddle"])
    assert(swim.includes(name), swim.join());
  await moveTo(page, 56, 146);
  await moveTo(page, 70, 139);
  await findDive(page);
  await key("Space");
  await wait(() => heard.some((v) => v.name === "fin"));
  await key("f");
  await wait(() => !game.travel.busy && !game.actors[1].submerged);
  assert.equal((await cues()).filter((v) => v === "dive").length, 2);
  await page.close();
  console.log(
    "PASS: ground materials, coast and trees, paws, takeoff, landing, eating rhythm, pause, interruption, swimming, dive and return",
  );
}
try {
  await offline();
  if (process.env.GAME_URL) await actions(process.env.GAME_URL);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
