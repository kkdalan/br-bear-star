import { chromium } from "playwright";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// Offline acceptance test. No developer API, saved positions or clock changes.
// Each newcomer must be able to return without displacing an earlier swimmer.
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 980, height: 700 },
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const key = (k) => page.keyboard.press(k);
  const ready = () =>
    page.waitForFunction(
      () =>
        getComputedStyle(document.querySelector("#passage-fade"))
          .pointerEvents === "none",
    );
  const controls = page.locator("#actions");
  const gate = page.locator("#passage");
  const traveller = page.locator(".traveller");
  await page.goto(pathToFileURL("BrBearStar.html").href);
  await page.locator("#play:enabled").tap();
  const party = [
    ["2", "小貓"],
    ["3", "小狗"],
    ["1", "小熊"],
  ];
  for (const [i, [number, name]] of party.entries()) {
    await key(number);
    await page.locator("#menu-button").tap();
    await page.locator("#tab-travel").tap();
    await page.locator(".travel-photo img").evaluate((img) => img.decode());
    await page.locator(".menu-cta").tap();
    await ready();
    await page.keyboard.down("ArrowUp");
    await page.waitForFunction(
      () =>
        getComputedStyle(document.querySelector("#passage-fade"))
          .pointerEvents === "all",
    );
    await page.keyboard.up("ArrowUp");
    assert(await gate.isHidden());
    await controls
      .getByRole("button", { name: "上浮" })
      .waitFor({ state: "visible" });
    await ready();
    await controls.getByRole("button", { name: "上浮" }).tap();
    await page.waitForTimeout(600);
    await controls.getByRole("button", { name: "下潛" }).tap();
    assert(
      await gate.isVisible(),
      name + " should be within reach of the return gate",
    );
    await key("Escape");
    assert.match(
      await traveller.textContent(),
      new RegExp(name + ".*海底皇宮"),
    );
    assert.equal(await page.locator("#map-pins [data-pin]").count(), i + 1);
    await key("Escape");
  }
  for (const [number, name] of [...party].reverse()) {
    await key(number);
    await page.getByRole("button", { name: /浮上海面/ }).tap();
    await ready();
    await key("Escape");
    assert.match(
      await traveller.textContent(),
      new RegExp(name + ".*珍珠海域"),
    );
    await key("Escape");
  }
  assert.deepEqual(errors, []);
  console.log(
    "PASS: three offline swimmers, touch controls, separate map pins and return for each plush",
  );
} finally {
  await browser.close();
}
