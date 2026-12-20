// Gameplay tests can enter immediately. The welcome test plays the whole scene.
export async function chooseHero(page, index = 0) {
  if (!(await page.locator("#protagonist").isVisible())) return;
  const hero = page.locator("#protagonist div button").nth(index);
  const name = await hero.getAttribute("aria-label");
  await hero.click();
  await page.locator(".story-skip").click();
  await page.locator("#hero-name").fill(name);
  await page.locator(".name-prompt button").click();
  await page.locator(".story-skip").click();
  await page.waitForSelector("#welcome", { state: "detached" });
}
