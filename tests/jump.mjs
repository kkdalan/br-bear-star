import assert from "node:assert/strict";

export async function checkJump(page) {
  const result = await page.evaluate(async () => {
    const { heightAt } = await import("/src/world/layout.ts");
    const { Orbit } = await import("/src/camera/orbit.ts");
    const orbit = new Orbit(document.createElement("canvas"));
    orbit.camera.aspect = 16 / 9;
    orbit.camera.updateProjectionMatrix();
    orbit.yaw = Math.PI / 2;
    const actor = game.actors[0];
    const saved = actor.pos.clone();
    const heading = actor.model.root.rotation.y;

    // Run the same controller used by the renderer at fixed simulation rates.
    function simulate(fps, x, z, vx, coast = false) {
      const dt = 1 / fps;
      const y = heightAt(x, z);
      actor.pos.set(x, y, z);
      orbit.center.set(x, y + 1.49, z);
      actor.velocity.set(vx, 0, 0);
      const dir = actor.velocity.clone();
      if (coast) dir.setScalar(0);
      actor.jump();
      const initial = actor.up;
      const toApex = initial / 9.81;
      const apex = y + initial ** 2 / (2 * 9.81);
      let peak = 0,
        error = 0,
        elapsed = 0;
      for (let frame = 1; frame <= 2 * fps; frame++) {
        elapsed = frame / fps;
        actor.tick(elapsed, dt, dir);
        orbit.update(actor.pos, dt, false, actor.h);
        orbit.camera.updateMatrixWorld();
        const top = actor.pos.clone();
        top.y += 2.88; // Approximate height to the tips of the bear's ears.
        if (
          top.project(orbit.camera).y > 1 ||
          actor.pos.clone().project(orbit.camera).y < -1
        )
          throw new Error("camera cropped jump at " + actor.pos.toArray());
        const floor = heightAt(actor.pos.x, actor.pos.z);
        if (actor.pos.y < floor) throw new Error("underground");
        if (actor.h === 0) break;
        peak = Math.max(peak, actor.pos.y - y);
        if (frame === 5) actor.jump(); // Airborne input cannot restart the arc.
        const offset = elapsed - toApex;
        const acceleration = offset < 0 ? 9.81 : 9.81 * 2.25;
        error = Math.max(
          error,
          Math.abs(actor.up + acceleration * offset),
          Math.abs(actor.pos.y - (apex - 0.5 * acceleration * offset ** 2)),
        );
      }
      return {
        peak,
        elapsed,
        error,
        distance: actor.pos.x - x,
        grounded:
          actor.h === 0 &&
          actor.up === 0 &&
          actor.pos.y === heightAt(actor.pos.x, actor.pos.z),
      };
    }
    const flat = [30, 60, 120].map((fps) => simulate(fps, 0, 3, 0));
    const coast = simulate(60, 0, 3, 6, true);
    const uphill = simulate(60, -6.8, 8, -6);
    const downhill = simulate(60, -9, 8, 6);
    actor.pos.copy(saved);
    actor.velocity.setScalar(0);
    actor.model.root.rotation.y = heading;
    return { flat, coast, uphill, downhill };
  });
  const { flat, coast, uphill, downhill } = result;
  for (const run of [...flat, coast, uphill, downhill]) {
    assert(run.grounded && run.error < 1e-8, JSON.stringify(run));
  }
  for (const [index, fps] of [30, 60, 120].entries()) {
    const { peak, elapsed } = flat[index];
    const ascent = 4 / 9.81;
    const descent = ascent / Math.sqrt(2.25);
    assert(Math.abs(peak - 4 ** 2 / (2 * 9.81)) < 0.002);
    assert(elapsed >= ascent + descent && elapsed < ascent + descent + 1 / fps);
    assert(peak > 0.8 && elapsed - ascent < 0.31);
  }
  assert(coast.distance > 3 && coast.distance < 4.5);
  assert(uphill.elapsed > 0.2 && uphill.elapsed < flat[1].elapsed);
  assert(downhill.elapsed > flat[1].elapsed);
  console.log(
    "PASS: higher jump and faster descent at 30/60/120 Hz, no double jump, momentum, slope landing and framing",
  );
}
