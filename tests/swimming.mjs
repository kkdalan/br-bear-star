import { chromium } from "playwright";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// Offline touch acceptance starts at a saved position inside the last bend.
// The separate journey test covers the whole route from the harbour.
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
  await page.evaluate(() =>
    localStorage.setItem(
      "BrBearStar.island.v2",
      JSON.stringify({
        continents: 1,
        longTrails: true,
        windingTrail: true,
        active: "cat",
        points: {
          cat: [353.3, 100.3, 0],
          dog: [351.5, 98.5, 0],
          bear: [349.75, 96.75, 0],
        },
      }),
    ),
  );
  await page.reload();
  await page.locator("#play:enabled").tap();
  const party = [
    ["2", "小貓"],
    ["3", "小狗"],
    ["1", "小熊"],
  ];
  for (const [i, [number, name]] of party.entries()) {
    await key(number);
    await page.keyboard.down("ArrowDown");
    await page.keyboard.down("ArrowLeft");
    await page.waitForFunction(
      () =>
        getComputedStyle(document.querySelector("#passage-fade"))
          .pointerEvents === "all",
    );
    await page.keyboard.up("ArrowDown");
    await page.keyboard.up("ArrowLeft");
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
      new RegExp(name + ".*海底地圖"),
    );
    assert.equal(await page.locator("#map-pins [data-pin]").count(), i + 1);
    await key("Escape");
  }
  for (const [number, name] of [...party].reverse()) {
    await key(number);
    await page.getByRole("button", { name: /浮上海面/ }).tap();
    await ready();
    await key("Escape");
    assert.match(await traveller.textContent(), new RegExp(name + ".*月牙礁"));
    await key("Escape");
  }
  assert.deepEqual(errors, []);
  console.log(
    "PASS: three offline swimmers, touch controls, separate map pins and return for each plush",
  );
} finally {
  await browser.close();
}
