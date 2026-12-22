import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  // Isolate synthetic input from any real controller connected to the Mac.
  await page.route("**/__dual-sense", (route) =>
    route.fulfill({ status: 204 }),
  );
  await page.addInitScript(() => {
    const hid = new EventTarget(),
      pad = new EventTarget();
    Object.defineProperty(navigator, "hid", { value: hid });
    Object.defineProperty(navigator, "getGamepads", { value: () => [] });
    window.usb = pad;
    window.prompts = 0;
    Object.assign(pad, {
      vendorId: 0x054c,
      productId: 0x0ce6,
      opened: false,
      open: async () => {
        pad.opened = true;
      },
      close: async () => {
        pad.opened = false;
      },
    });
    hid.getDevices = async () => [
      {
        vendorId: 1,
        productId: 1,
        open: () => {
          window.unrelated = true;
        },
      },
      ...(localStorage.allowed ? [pad] : []),
    ];
    hid.requestDevice = async () => {
      window.prompts++;
      localStorage.allowed = "yes";
      return [pad];
    };
    pad.signal = (type) =>
      hid.dispatchEvent(Object.assign(new Event(type), { device: pad }));
    let sequence = 0;
    setInterval(() => {
      if (!pad.opened) return;
      const data = new DataView(new ArrayBuffer(63));
      if (!pad.frozen) sequence++;
      new Uint8Array(data.buffer).set([
        128,
        128,
        128,
        128,
        0,
        0,
        sequence,
        8,
        1,
        0,
      ]);
      pad.dispatchEvent(
        Object.assign(new Event("inputreport"), { reportId: 1, data }),
      );
    }, 30);
  });
  const check = async () => {
    await page.waitForSelector("#play:enabled");
    await page.click("#system-settings");
  };
  const online = () =>
    page.waitForFunction(
      () => document.querySelector(".pad-live")?.textContent === "L1",
    );
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5173/");
  await check();
  await page.waitForSelector(".pad-usb:visible");
  assert.deepEqual(
    await page.evaluate(() => [prompts, usb.opened, !!window.unrelated]),
    [0, false, false],
  );
  await page.click(".pad-usb");
  await online();
  assert.equal(await page.evaluate(() => prompts), 1);
  await page.evaluate(() => (usb.frozen = true));
  await page.waitForSelector(".pad-usb:visible");
  await page.evaluate(() => (usb.frozen = false));
  await online();
  await page.reload();
  await check();
  await online();
  await page.evaluate(() => {
    window.dispatchEvent(new Event("blur"));
  });
  await page.waitForFunction(() => !usb.opened);
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await online();
  await page.evaluate(() => usb.signal("disconnect"));
  await page.waitForFunction(
    () => !usb.opened && document.querySelector(".pad-live").hidden,
  );
  await page.evaluate(() => usb.signal("connect"));
  await online();
  assert.deepEqual(
    await page.evaluate(() => [prompts, usb.opened, !!window.unrelated]),
    [0, true, false],
  );
  console.log("USB pairing, reload, focus and reconnect passed");
} finally {
  await browser.close();
}
