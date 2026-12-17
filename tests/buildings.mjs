import assert from "node:assert/strict";

export async function checkBuildings(page) {
  const results = await page.evaluate(async () => {
    const { shops } = await import("/src/world/layout.ts");
    const { free, move } = await import("/src/physics/move.ts");
    const { pathTo } = await import("/src/physics/path.ts");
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
      for (const x of [-1.72, -0.75, 1.72]) {
        const p = vector(shop.x + x * side, 13);
        for (let i = 0; i < 44; i++) move(p, vector(0, -side * 0.095), []);
        if (!free(p.x, p.z, []) || Math.abs(p.z - shop.z) < 2.86)
          failures.push("walked into " + shop.style);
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
