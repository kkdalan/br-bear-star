import assert from "node:assert/strict";

export async function checkBoot(page, url) {
  // Hold the game module. HTML alone should paint the first step and no title.
  let release;
  const gate = new Promise((resolve) => (release = resolve));
  await page.route(
    "**/src/main.ts*",
    async (route) => {
      await gate;
      await route.continue();
    },
    { times: 1 },
  );
  const desktop = page.viewportSize();
  const boot = page.getByRole("progressbar", { name: "載入中" });
  try {
    await page.goto(url, { waitUntil: "commit" });
    await boot.waitFor();
    assert.equal((await page.locator("body").innerText()).trim(), "");
    assert(await page.locator("#welcome").isHidden());
    assert(await page.locator("#play").isDisabled());
    for (const size of [{ width: 390, height: 844 }, desktop]) {
      await page.setViewportSize(size);
      const steps = await boot.locator(".paw-trail svg").evaluateAll((paws) =>
        paws.map((paw) => {
          const rect = paw.getBoundingClientRect();
          return [rect.left, rect.top + rect.height / 2, rect.right];
        }),
      );
      assert.equal(steps.length, 8);
      for (const [i, [left, y, right]] of steps.entries()) {
        assert(left >= 0 && right <= size.width);
        if (i > 0) assert(steps[i - 1][2] < left);
        assert(i % 2 ? y > size.height / 2 : y < size.height / 2);
      }
    }
    await boot.evaluate((bar) => {
      window.bootSteps = [];
      const record = () =>
        window.bootSteps.push({
          progress: Number(bar.getAttribute("aria-valuenow")),
          landed: [...bar.querySelectorAll(".paw-trail svg")].map((paw) =>
            paw.classList.contains("landed"),
          ),
          rendered: window.game?.renderer.info.render.calls > 0,
          disabled: document.querySelector("#play").disabled,
        });
      record();
      new MutationObserver(record).observe(bar, {
        attributeFilter: ["aria-valuenow"],
      });
    });
  } finally {
    release();
  }
  await page.waitForSelector("#boot", { state: "detached" });
  const log = await page.evaluate(() => window.bootSteps);
  assert.equal(log.length, 8);
  log.forEach(({ progress, landed, disabled }, i) => {
    assert.equal(progress, i + 1);
    assert.deepEqual(
      landed,
      landed.map((_, j) => j <= i),
    );
    assert(disabled);
  });
  assert(log.at(-1).rendered);
  assert(await page.locator("#welcome h1").isVisible());
  assert(await page.locator("#play").isEnabled());
  console.log(
    "PASS: 8 left-to-right steps, loading progress, first render, original menu",
  );
}
