import assert from "node:assert/strict";

export async function clickGround(page, x, z, height = 0) {
  const [u, v] = await page.evaluate(
    ([x, z, height]) => {
      const q = game.orbit.center
        .clone()
        .set(x, height + 0.002, z)
        .project(game.orbit.camera);
      return [((1 + q.x) * innerWidth) / 2, ((1 - q.y) * innerHeight) / 2];
    },
    [x, z, height],
  );
  const { width, height: screenHeight } = page.viewportSize();
  assert(
    u > 0 && u < width && v > 0 && v < screenHeight,
    "point outside the viewport",
  );
  await page.mouse.click(u, v);
  const point = await page.evaluate(() => game.walk.target?.toArray());
  assert(
    point && Math.hypot(point[0] - x, point[2] - z) < 0.06,
    "wrong target " + JSON.stringify({ x, z, u, v, point }),
  );
}

export async function checkMovement(page) {
  const wait = (fn) => page.waitForFunction(fn, null, { timeout: 6000 });
  const idle = () =>
    wait(() => game.actors[game.active].velocity.length() < 0.04);
  const target = () => page.evaluate(() => game.walk.target?.toArray());
  const position = () =>
    page.evaluate(() => game.actors[game.active].pos.toArray());
  const clickAt = (x, z) => clickGround(page, x, z);
  // Keep the controller and pointer events live, moving only the initial fixture.
  const place = async (x, z, pitch = 0.131, zoom = 1, yaw = 0) => {
    await page.evaluate(
      async ([x, z, pitch, zoom, yaw]) => {
        const { view } = await import("/src/config/settings.ts");
        // Reset any pursuing mushroom along with the actor positions.
        game.enemy.reset();
        game.actors.forEach((a, i) => {
          a.velocity.setScalar(0);
          if (i === 2) a.pos.set(15, 0, -4);
          else a.pos.set(x + i * 2, 0, z);
          a.model.root.rotation.y = 0;
        });
        Object.assign(game.orbit, {
          yaw,
          pitch,
          zoom,
          distance: view.distance / zoom,
        });
        game.orbit.center.set(x + 1, view.focusHeight, z);
      },
      [x, z, pitch, zoom, yaw],
    );
    await page.waitForTimeout(180);
  };
  await page.keyboard.press("1");
  await place(-1, 0);
  // Leave space for an unobstructed step to the right before the detour tests.
  await page.evaluate(() => game.actors[1].pos.set(2.2, 0, 0));
  for (const [key, axis, sign] of [
    ["ArrowUp", 2, -1],
    ["ArrowRight", 0, 1],
    ["ArrowDown", 2, 1],
    ["ArrowLeft", 0, -1],
  ]) {
    const before = await position();
    await page.keyboard.down(key);
    await page.waitForSelector("#" + key + ".down");
    await page.waitForTimeout(130);
    await page.keyboard.up(key);
    await idle();
    assert(((await position())[axis] - before[axis]) * sign > 0.24, key);
  }
  await page.keyboard.down("Shift");
  await page.keyboard.down("ArrowUp");
  await page.keyboard.down("ArrowLeft");
  await wait(
    () => game.actors[0].velocity.x < -3.8 && game.actors[0].velocity.z < -3.8,
  );
  assert(await page.evaluate(() => game.actors[0].velocity.length() <= 7.001));
  await page.keyboard.up("Shift");
  await page.keyboard.up("ArrowUp");
  await page.keyboard.up("ArrowLeft");
  await idle();
  const before = await position();
  await page.click("#ArrowRight");
  await page.waitForTimeout(170);
  await idle();
  assert((await position())[0] > before[0] + 0.17);
  await page.hover("#ArrowDown");
  await page.mouse.down();
  await wait(() => game.actors[0].velocity.z > 6.7);
  await page.mouse.move(400, 500);
  await page.mouse.up();
  await idle();
  // A held arrow builds up to the same capped speed as Shift. Turning
  // through a diagonal keeps that speed, releasing every arrow resets it.
  await place(-1, 0);
  await page.keyboard.down("ArrowUp");
  await wait(() => game.actors[0].velocity.z < -6.7);
  await page.keyboard.down("ArrowLeft");
  await wait(() => game.actors[0].velocity.x < -3.85);
  assert(await page.evaluate(() => game.actors[0].velocity.length() <= 7.001));
  await page.keyboard.up("ArrowUp");
  await wait(() => game.actors[0].velocity.x < -6.7);
  await page.keyboard.up("ArrowLeft");
  await idle();
  await page.keyboard.down("ArrowRight");
  await wait(() => game.actors[0].velocity.x > 2.5);
  assert(await page.evaluate(() => game.actors[0].velocity.length() <= 3.55));
  await page.keyboard.up("ArrowRight");
  await idle();
  console.log(
    "PASS: arrow tap, hold to run, diagonal turn, release, Shift and on-screen buttons",
  );

  await place(-1, 0);
  await page.mouse.click(650, 95);
  assert.equal(await target(), undefined);
  await page.mouse.move(960, 540);
  await page.mouse.down();
  await page.mouse.move(720, 470, { steps: 10 });
  await page.mouse.up();
  assert.equal(await target(), undefined);
  assert(await page.evaluate(() => game.orbit.yaw > 1.3));
  await page.keyboard.down("ArrowUp");
  await wait(() => game.actors[0].velocity.x < -2.5);
  await page.keyboard.up("ArrowUp");
  await idle();
  await place(-1, 0);
  // Keep the projected click outside the sign at (4.82, -2.13).
  await clickAt(2.9, -3);
  await page.waitForTimeout(170);
  await page.screenshot({ path: "/tmp/bear-destination.png" });
  await page.mouse.click(185, 555);
  assert((await target())[0] < 0);
  await page.keyboard.down("ArrowRight");
  await wait(() => !game.walk.target && game.actors[0].velocity.x > 1);
  await page.keyboard.up("ArrowRight");
  await idle();
  await place(-1, 0);
  await clickAt(2.9, -3);
  await page.keyboard.press("Escape");
  assert(await target());
  assert(await page.locator("#island-map").isVisible());
  await page.locator("#map-goal").click();
  assert.equal(await target(), undefined);
  await page.keyboard.press("Escape");
  assert(await page.locator("#island-map").isHidden());
  await idle();
  await place(-1, 0);
  await clickAt(2.9, -3);
  await page.keyboard.press("ArrowLeft");
  await wait(() => !game.walk.target);
  await idle();
  await place(-1, 0);
  await clickAt(2.9, -3);
  await page.keyboard.press("2");
  assert.equal(await target(), undefined);
  await page.keyboard.press("e");
  await wait(() => game.sitting && game.actors[1].pose.sit > 0.92);
  await page.mouse.click(996, 510);
  const destination = await target();
  assert(destination);
  await wait(() => !game.walk.target && !game.sitting);
  const end = await position();
  assert(Math.hypot(end[0] - destination[0], end[2] - destination[2]) < 0.04);
  console.log(
    "PASS: sky, drag, camera-relative arrows, redirect, override, Escape, quick tap, switch, seated cat walks to target",
  );
  await page.keyboard.press("1");
  // Look across the meadow to keep the shop wall clear of the destination.
  await place(-1, 0, 0.59, 0.8, Math.PI);
  await clickAt(3.5, 0);
  await wait(() => !game.walk.target);
  assert.deepEqual(
    await page.evaluate(() => game.actors[1].pos.toArray()),
    [1, 0, 0],
  );
  assert(Math.abs((await position())[0] - 3.5) < 0.06);
  console.log("PASS: walked around stationary kitten");
  // The tree at (6, -7) now sits in an ambush. Use the same trunk radius
  // at (11, -14) to isolate pathfinding from combat knockback.
  await place(8, -14, 0.02, 0.44, 1.46);
  await page.evaluate(() => {
    game.actors[1].pos.set(8, 0, -12);
    game.orbit.center.set(8, game.orbit.center.y, -14);
  });
  await page.waitForTimeout(550);
  await clickAt(13, -14);
  const { clearance, minimum } = await page.evaluate(async () => {
    const { bodyRadius } = await import("/src/physics/move.ts");
    const { activeObstacles } = await import("/src/world/layout.ts");
    const tree = activeObstacles().find((o) => o.x === 11 && o.z === -14);
    let nearest = Infinity;
    const deadline = performance.now() + 5500;
    while (game.walk.target && performance.now() < deadline) {
      const hero = game.actors[0].pos;
      nearest = Math.min(nearest, Math.hypot(hero.x - 11, hero.z + 14));
      await new Promise(requestAnimationFrame);
    }
    return { clearance: nearest, minimum: tree.r + bodyRadius - 0.001 };
  });
  assert(
    clearance >= minimum && clearance < 2.0,
    "tree clearance " + clearance,
  );
  const final = await position();
  assert.equal(await target(), undefined);
  assert(Math.hypot(final[0] - 13, final[2] + 14) < 0.06);
  await page.waitForTimeout(350);
  assert.deepEqual(await position(), final);
  console.log("PASS: clicked across tree, detoured and stopped", {
    clearance,
    final,
  });
}
