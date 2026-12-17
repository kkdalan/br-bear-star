import assert from "node:assert/strict";

export async function checkEating(page) {
  const key = (code) => page.keyboard.press(code);
  const wait = (test) => page.waitForFunction(test, null, { timeout: 6000 });
  const open = () =>
    page.getByRole("button", { name: "吃東西", exact: true }).click();
  const tray = page.locator("#snack-tray");
  await key("1");
  await open();
  assert.deepEqual(await tray.locator("[data-food] span").allTextContents(), [
    "炸雞",
    "御飯糰",
    "草莓牛奶",
    "甜甜圈",
    "鯛魚燒",
    "抹茶蛋糕",
  ]);
  await key("Escape");
  assert(
    (await tray.isHidden()) && (await page.locator("#island-map").isHidden()),
  );
  await key("b");
  await key("ArrowUp");
  await key("Enter");
  await wait(
    () => game.actors[0].model.body.getObjectByName("chicken")?.scale.x > 0.95,
  );
  await key("Escape");
  const held = () =>
    page.evaluate(() =>
      game.actors[0].model.body.getObjectByName("chicken").position.toArray(),
    );
  const before = await held();
  await page.waitForTimeout(210);
  assert.deepEqual(await held(), before);
  await key("Escape");
  await wait(() => !game.actors[0].eating.kind);
  await key("2");
  await key("e");
  await wait(() => game.actors[1].pose.sit > 0.96);
  await open();
  await tray.getByRole("button", { name: "抹茶蛋糕" }).click();
  await wait(
    () => game.actors[1].model.body.getObjectByName("matcha")?.scale.x > 0.95,
  );
  assert(
    await page.evaluate(() => game.sitting && game.actors[1].pose.sit > 0.96),
  );
  await key("3");
  assert(
    await page.evaluate(
      () =>
        !game.actors[1].eating.kind &&
        !game.actors[1].model.body.getObjectByName("matcha"),
    ),
  );
  await open();
  await tray.getByRole("button", { name: "草莓牛奶" }).click();
  await wait(
    () => game.actors[2].model.body.getObjectByName("drink")?.scale.x > 0.95,
  );
  await key("ArrowDown");
  await wait(() => !game.actors[2].eating.kind);
  await wait(() => game.actors[2].velocity.length() < 0.01);
  await key("b");
  assert.equal(
    await tray
      .locator(".preferred:focus")
      .textContent()
      .then((s) => s.trim()),
    "炸雞",
  );
  await key("Enter");
  await wait(() => game.actors[2].eating.kind === "chicken");
  await key("Space");
  await wait(() => game.actors[2].h > 0.3 && !game.actors[2].eating.kind);
  await wait(() => game.actors[2].h === 0);

  const issues = await page.evaluate(async () => {
    const { choices, menu } = await import("/src/food/menu.ts");
    const issues = [];
    // Check the same rig both seated and standing for every menu item.
    for (const a of game.actors)
      for (const kind of choices) {
        const f = a.model;
        const label = f.spec.id + " " + kind;
        a.eating.start(kind, 0);
        const meal = f.body.getObjectByName(kind);
        const mouth = f.head.getObjectByName("eating-mouth");
        const chewingPeaks = [];
        let biting = false,
          bites = 0,
          chewing = false;
        let crumbsSeen = false,
          heartSeen = false;
        for (let frame = 1; frame <= 280; frame++) {
          a.tick(frame / 60, 1 / 60);
          const props = f.body.getObjectByName("snack-props");
          if (menu[kind].motion === "bite") {
            const opening = mouth.visible ? mouth.scale.y : 0;
            if (!biting && opening > 0.8) bites++;
            biting = opening > 0.8;
            if (frame >= 80 && !chewing && opening > 0.4) {
              chewingPeaks.push(frame);
            }
            chewing = opening > 0.4;
            if (
              frame >= 100 &&
              frame <= 200 &&
              (!meal.visible || meal.position.y > 0.86)
            )
              issues.push(label + " raised food again at " + frame);
          }
          if (frame === 30 || frame === 64 || frame === 133) {
            for (const [i, paw] of f.paws.entries()) {
              const p = f.body
                .worldToLocal(paw.getWorldPosition(a.pos.clone()))
                .sub(meal.position);
              if (
                (2 * i - 1) * p.x < 0.09 ||
                Math.abs(p.x) > 0.49 ||
                Math.hypot(p.y, p.z) > 0.2
              )
                issues.push(label + " grip " + frame + " " + p.toArray());
            }
          }
          if (frame === 64 && menu[kind].motion === "sip") {
            const mouth = f.head.localToWorld(
              a.pos.clone().set(0, ...f.spec.snack.mouth),
            );
            const straw = meal.localToWorld(
              a.pos.clone().set(0, 0.509, -0.089),
            );
            if (mouth.distanceTo(straw) > 0.015) issues.push(label + " straw");
          }
          if (
            frame === 90 &&
            (menu[kind].motion === "sip"
              ? meal.scale.x !== 1
              : meal.scale.x >= 0.9)
          )
            issues.push(label + " portion");
          crumbsSeen ||= props.getObjectByName("crumb").visible;
          heartSeen ||= props.getObjectByName("heart").visible;
        }
        if (
          menu[kind].motion === "bite" &&
          (bites !== 1 ||
            chewingPeaks.length !== 3 ||
            chewingPeaks.some(
              (frame, i) => i > 0 && frame - chewingPeaks[i - 1] < 38,
            ))
        ) {
          issues.push(
            label + " bites " + bites + ", chew frames " + chewingPeaks,
          );
        }
        if (
          !heartSeen ||
          crumbsSeen !== (menu[kind].motion === "bite") ||
          a.eating.kind ||
          meal.parent ||
          f.arms.some((arm) => arm.scale.y !== 1) ||
          f.restingMouth?.visible === false ||
          f.body.getObjectByName("snack-props").visible
        )
          issues.push(label + " finish");
      }
    return issues;
  });
  assert.deepEqual(issues, []);
  console.log(
    "PASS: snack tray, keyboard, pause, one bite and three slow chews, interruptions, paw contact, straws, recovery for all 18 meals",
  );
}
