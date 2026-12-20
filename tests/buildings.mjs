import assert from "node:assert/strict";

export async function checkBuildings(page) {
  const results = await page.evaluate(async () => {
    const { storeCamera } = await import("/src/camera/shops.ts");
    const { facing, lot, nearClerk, shopAt, front, ceiling } = await import(
      "/src/world/buildings/dimensions.ts"
    );
    const { shops, heightAt } = await import("/src/world/layout.ts");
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
        (shop.kind === "home"
          ? !house.getObjectByName("door-left") ||
            !!house.getObjectByName("shop-name")
          : !house.getObjectByName("shop-name")) ||
        !house.getObjectByName("glazing") ||
        !house.getObjectByName("bricks")?.isInstancedMesh
      )
        failures.push("missing parts: " + shop.style);
      if (shop.kind === "fashion") {
        const room = actor.model.root.parent.children.find(
          (o) =>
            o.name === "shop-interior" && o.position.equals(house.position),
        );
        const { contents } = await import("/src/items/inventory.ts");
        const stock = game.actors.map((a) => contents(a.model.spec));
        for (const [side, ids] of [
          [-1, ["rose", "tweed", "moonBoutique"]],
          [1, ["galaBoutique", "duffleBoutique", "captainBoutique"]],
        ]) {
          for (const id of ids) {
            const hanger = room?.getObjectByName("display-" + id);
            if (!hanger?.children.length || hanger.position.x * side <= 0)
              failures.push("wrong fashion rail: " + id);
            for (const i of side < 0 ? [1] : [0, 2])
              if (
                !stock[i].some(
                  (item) => item.id === id && item.wear?.slot === "body",
                )
              )
                failures.push("missing wearable: " + id);
          }
        }
      }
      const side = facing(shop);
      const { w, back } = lot(shop.kind);
      for (const x of [-w, w]) {
        for (const z of [front, -back]) {
          if (Math.abs(heightAt(shop.x + side * x, shop.z + side * z)) > 0.01)
            failures.push("shop floor: " + shop.kind);
        }
      }
      // The rendered heading and keyboard movement must agree even with
      // a wall directly behind the player, on either side of the street.
      const camera = game.orbit.camera.clone(),
        direction = vector(0, 0);
      for (const z of [front - 0.01, front - 0.65, 0.3, -1.75]) {
        const position = vector(shop.x + side * doorX, shop.z + side * z);
        if (z > 1 && nearClerk(shop, position.x, position.z))
          failures.push("prompt at door: " + shop.kind);
        for (const yaw of [0, 0.19, 1.56, Math.PI, 3.31, 5.7]) {
          const pitch = 0.13;
          camera.rotation.set(-pitch, yaw, 0, "YXZ");
          storeCamera(camera, position, shop, 1);
          camera.getWorldDirection(direction);
          const forward = vector(-Math.sin(yaw), -Math.cos(yaw)).multiplyScalar(
            Math.cos(pitch),
          );
          forward.y = -Math.sin(pitch);
          if (
            direction.distanceTo(forward) > 1e-5 ||
            shopAt(camera.position.x, camera.position.z) !== shop ||
            camera.position.y >= ceiling
          )
            failures.push("shop view: " + shop.kind);
        }
      }
      // Approach the display and both street corners from outside.
      for (const x of [-2.2, -1.72, -0.75]) {
        const p = vector(shop.x + x * side, shop.z + side * 5.55);
        for (let i = 0; i < 44; i++) move(p, vector(0, -side * 0.095), []);
        if (!free(p.x, p.z, []) || Math.abs(p.z - shop.z) < 2.86)
          failures.push("walked into " + shop.style);
      }
      if (opening < 2.4 || doorHeight < 3) failures.push("door clearance");
      const visitor = vector(shop.x + doorX * side, shop.z + side * 5.55);
      for (let i = 0; i < 58; i++) move(visitor, vector(0, -side * 0.095));
      if (
        Math.abs(visitor.z - shop.z) > 0.15 ||
        !house.userData.occluder.cutaway(visitor)
      )
        failures.push("entrance: " + shop.style);
      for (let i = 0; i < 100; i++) move(visitor, vector(0, -side * 0.095));
      if ((visitor.z - shop.z) * side < -lot(shop.kind).back + 0.9)
        failures.push("back wall: " + shop.style);
      for (let i = 0; i < 131; i++) move(visitor, vector(0, side * 0.095));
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
  assert.equal(results.count, 12);
  assert.deepEqual(results.failures, []);
  assert.deepEqual(results.final, [9, 0, 13]);
  console.log(
    "PASS: nine shops and three homes, 36 frontage collision checks, route from meadow to town",
  );
}
