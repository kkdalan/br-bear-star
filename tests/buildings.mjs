import assert from "node:assert/strict";

export async function checkBuildings(page) {
  const results = await page.evaluate(async () => {
    const { shops } = await import("/src/world/layout.ts");
    const { free, move } = await import("/src/physics/move.ts");
    const { pathTo } = await import("/src/physics/path.ts");
    const { doorX, opening, doorHeight } = await import(
      "/src/world/buildings/plan.ts"
    );
    const actor = game.actors[0];
    const houses = actor.model.root.parent.children.filter(
      (child) => child.userData.shop,
    );
    const vector = (x, z) => actor.pos.clone().set(x, 0, z);
    const failures = [];
    for (const shop of shops) {
      const house = houses.find((child) => child.userData.shop === shop.style);
      if (
        !house ||
        !house.getObjectByName("shop-name") ||
        !house.getObjectByName("glazing") ||
        !house.getObjectByName("bricks")?.isInstancedMesh
      )
        failures.push("missing parts: " + shop.style);
      const side = shop.z < 13 ? 1 : -1;
      // Approach the display and both street corners from outside.
      for (const x of [-2.2, -1.72, -0.75]) {
        const p = vector(shop.x + x * side, 13);
        for (let i = 0; i < 44; i++) move(p, vector(0, -side * 0.095), []);
        if (!free(p.x, p.z, []) || Math.abs(p.z - shop.z) < 2.86)
          failures.push("walked into " + shop.style);
      }
      if (opening < 2.4 || doorHeight < 3) failures.push("door clearance");
      const visitor = vector(shop.x + doorX * side, 13);
      for (let i = 0; i < 58; i++) move(visitor, vector(0, -side * 0.095));
      if (
        Math.abs(visitor.z - shop.z) > 0.15 ||
        !house.userData.occluder.cutaway(visitor)
      )
        failures.push("entrance: " + shop.style);
      for (let i = 0; i < 50; i++) move(visitor, vector(0, -side * 0.095));
      if ((visitor.z - shop.z) * side < -1.45)
        failures.push("back wall: " + shop.style);
      for (let i = 0; i < 70; i++) move(visitor, vector(0, side * 0.095));
      if (
        (visitor.z - shop.z) * side < 4.9 ||
        house.userData.occluder.cutaway(visitor)
      )
        failures.push("exit: " + shop.style);
    }
    const { glacier, crown, volcano, regions } = await import(
      "/src/world/regions/index.ts"
    );
    const { iceEntry } = await import("/src/world/regions/glacier/index.ts");
    const { cone } = await import("/src/world/regions/volcano/index.ts");
    // Check the full approach with companions on either side of the centre line.
    for (const side of [-2, 0, 2]) {
      for (let z = 6; z >= iceEntry.z + 1; z -= 0.1)
        if (!free(glacier.x + side, glacier.z + z, []))
          failures.push("ice gate " + side);
      if (!free(crown.x + 1.9, crown.z + side, []))
        failures.push("royal hall " + side);
    }
    if (iceEntry.width < 6 || free(volcano.x, volcano.z + cone.z, []))
      failures.push("landmark clearance");
    for (const region of regions) {
      for (const path of region.tracks) {
        for (let i = 1; i < path.length; i++) {
          const [a, b] = path[i - 1],
            [c, d] = path[i];
          const n = Math.ceil(Math.hypot(c - a, d - b) * 2);
          for (let j = 0; j <= n; j++) {
            if (
              !free(
                region.x + a + ((c - a) * j) / n,
                region.z + b + ((d - b) * j) / n,
                [],
              )
            ) {
              failures.push("blocked trail " + region.id + " " + i);
              break;
            }
          }
        }
      }
    }
    const route = pathTo(vector(0, 0), vector(9, 13), []);
    return { count: houses.length, failures, final: route.at(-1)?.toArray() };
  });
  assert.equal(results.count, 6);
  assert.deepEqual(results.failures, []);
  assert.deepEqual(results.final, [9, 0, 13]);
  console.log(
    "PASS: six distinct modular shops, 18 frontage collision checks, route from meadow to town",
  );
}
