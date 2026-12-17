import assert from "node:assert/strict";

// Use the actual tap-to-walk controller, terrain and physics. No actor position
// changes. Stop at each turn to catch a blocked approach, not only a bad exit.
export async function moveTo(page, x, z, diving = false) {
  await page.evaluate(
    ([x, z]) => {
      const a = game.actors[game.active];
      const friends = game.actors
        .filter((b) => b !== a && b.layer === a.layer)
        .map((b) => b.pos);
      game.walk.start(a, a.pos.clone().set(x, 0, z), friends);
    },
    [x, z],
  );
  await page.waitForFunction(
    () => game.travel.busy || !game.walk.target,
    null,
    { timeout: 30000 },
  );
  if (diving) {
    await page.waitForFunction(
      () => game.actors[game.active].submerged && !game.travel.busy,
      null,
      { timeout: 18000 },
    );
  } else {
    const pos = await page.evaluate(() =>
      game.actors[game.active].pos.toArray(),
    );
    assert(
      Math.hypot(pos[0] - x, pos[2] - z) < 0.3,
      "detour blocked " + [x, z] + " at " + pos,
    );
  }
}
export async function sailEast(page) {
  const trigger = page.locator("#passage");
  await page.waitForFunction(
    () => !game.travel.busy && !document.querySelector("#passage").hidden,
  );
  assert.match(await trigger.innerText(), /月牙礁/);
  await page.keyboard.press("f");
  await page.waitForFunction(() => game.travel.ferry?.to.id === "shoals");
  await page.waitForFunction(() => !game.travel.busy, null, { timeout: 48000 });
  const a = await page.evaluate(() => game.actors[game.active].pos.toArray());
  assert(a[0] > 280 && a[0] < 294 && Math.abs(a[2] - 139) < 2);
  assert(await trigger.isHidden());
}
export async function findDive(page) {
  await sailEast(page);
  const turns = await page.evaluate(async () => {
    const { tideway } = await import("/src/world/regions/lagoon/channels.ts");
    const { shoals } = await import("/src/world/regions/lagoon/shoals.ts");
    return tideway.map(([x, z]) => [shoals.x + x, shoals.z + z]);
  });
  for (const [i, [x, z]] of turns.entries()) {
    if (i === turns.length - 1) {
      assert(await page.locator("#passage").isHidden());
      assert(
        await page.evaluate(
          () =>
            game.actors[game.active].afloat &&
            !game.actors[game.active].submerged,
        ),
      );
    }
    await moveTo(page, x, z, i === turns.length - 1);
  }
}
export async function swimCanyon(page) {
  const bends = await page.evaluate(
    async () => (await import("/src/world/regions/lagoon/channels.ts")).ravine,
  );
  for (const [x, z] of bends.slice(1)) await moveTo(page, x, z);
}
