import assert from "node:assert/strict";

// Use the rendered foot vertices, not the controller's ground point. Clone
// the rigs so the check cannot move a character or alter a saved pose.
export async function checkFeet(page) {
  const samples = await page.evaluate(async () => {
    const { displayRig } = await import("/src/ui/menu/showcase.ts");
    const { Pose } = await import("/src/animation/pose.ts");
    return game.actors.map(({ model, abilities }) => {
      const f = displayRig(model);
      const boots = f.legs.map((leg) => leg.getObjectByName("plush-foot"));
      const result = {
        id: f.spec.id,
        low: Infinity,
        high: -Infinity,
        seated: 0,
        landing: 0,
      };
      function clearance() {
        f.root.updateMatrixWorld(true);
        let floor = Infinity;
        for (const boot of boots) {
          const m = boot.matrixWorld.elements;
          const p = boot.geometry.attributes.position;
          for (let i = 0; i < p.count; i++) {
            floor = Math.min(
              floor,
              m[1] * p.getX(i) + m[5] * p.getY(i) + m[9] * p.getZ(i) + m[13],
            );
          }
        }
        return floor;
      }
      const pose = new Pose();
      let t = 0;
      for (const speed of [0, abilities.walk, abilities.run, 0]) {
        for (let frame = 0; frame < 72; frame++) {
          pose.update(f, (t += 1 / 60), 1 / 60, speed, false, false, 0, 0);
          const y = clearance();
          result.low = Math.min(result.low, y);
          result.high = Math.max(result.high, y);
        }
      }
      pose.stuffing.land(8);
      for (let frame = 0; frame < 60; frame++) {
        pose.update(f, (t += 1 / 60), 1 / 60, 0, false, false, 0, 0);
        result.landing = Math.max(result.landing, Math.abs(clearance()));
      }
      for (let frame = 0; frame < 40; frame++)
        pose.update(f, (t += 1 / 60), 1 / 60, 0, true, false, 0, 0);
      result.seated = clearance();
      return result;
    });
  });
  for (const r of samples) {
    // Allow the plush sole to compress by a few centimetres as weight shifts.
    assert(
      r.low > -0.055 &&
        r.high < 0.055 &&
        r.landing < 0.035 &&
        Math.abs(r.seated) < 0.045,
      JSON.stringify(r),
    );
  }
  console.log(
    "PASS: ground contact for standing, walking, running, landing and sitting",
    samples,
  );
}
