// Optional, read-only WebHID fallback for the wired Sony DualSense.
const dualSense = { vendorId: 0x054c, productId: 0x0ce6 };
type Device = EventTarget & {
  vendorId: number;
  productId: number;
  open(): Promise<void>;
  close(): Promise<void>;
  opened: boolean;
};
const hid = (
  navigator as Navigator & {
    hid?: EventTarget & {
      getDevices(): Promise<Device[]>;
      requestDevice(o: {
        filters: { vendorId: number; productId: number }[];
      }): Promise<Device[]>;
    };
  }
).hid;
export const supportsUSB = !!hid;
export let usbMessage = "",
  pending = false;
let device: Device | undefined, latest: Gamepad | undefined;
export function usbPad() {
  return device?.opened && latest && performance.now() - latest.timestamp < 500
    ? latest
    : undefined;
}
export function decodeUSB(
  data: DataView,
  id = "DualSense USB",
  index = 100,
): Gamepad {
  const byte = (i: number) => data.getUint8(i);
  const face = byte(7),
    hat = face & 15,
    flags = byte(8),
    special = byte(9);
  const button = (value: number) => ({
    pressed: value > 0.5,
    touched: value > 0,
    value,
  });
  const bit = (bits: number, n: number) => button((bits >> n) & 1);
  return {
    id,
    index,
    hapticActuators: [],
    connected: true,
    mapping: "standard",
    timestamp: performance.now(),
    axes: [0, 1, 2, 3].map((i) => byte(i) / 127.5 - 1),
    buttons: [
      bit(face, 5),
      bit(face, 6),
      bit(face, 4),
      bit(face, 7),
      bit(flags, 0),
      bit(flags, 1),
      button(byte(4) / 255),
      button(byte(5) / 255),
      bit(flags, 4),
      bit(flags, 5),
      bit(flags, 6),
      bit(flags, 7),
      ...[
        [7, 0, 1],
        [3, 4, 5],
        [5, 6, 7],
        [1, 2, 3],
      ].map((ds) => button(+ds.includes(hat))),
      bit(special, 0),
      bit(special, 1),
    ],
  } as unknown as Gamepad;
}
let sequence = -1,
  samples = 0,
  lastSample = 0;
function receive(e: Event) {
  const { reportId, data } = e as Event & { reportId: number; data: DataView };
  if (reportId !== 1 || data.byteLength !== 63 || (data.getUint8(7) & 15) > 8) {
    usbMessage = "請使用 USB 傳輸線連接 DualSense。";
    return;
  }
  if (document.hidden || !document.hasFocus()) return;
  const now = performance.now(),
    next = data.getUint8(6);
  if (now - lastSample > 250) {
    samples = 0;
    sequence = -1;
    latest = undefined;
  }
  if (next === sequence) return;
  sequence = next;
  lastSample = now;
  if (++samples < 3) return;
  latest = decodeUSB(data);
  usbMessage = "";
}
// Serialize opening and closing so a quick refocus never reuses a closing handle.
let transfer = Promise.resolve();
let generation = 0;
const active = () => !document.hidden && document.hasFocus();
function release() {
  generation++;
  samples = 0;
  sequence = -1;
  const old = device;
  device = latest = undefined;
  if (!old) return;
  old.removeEventListener("inputreport", receive);
  transfer = transfer
    .then(async () => {
      if (old.opened) await old.close();
    })
    .catch(() => {});
}
function attach(selected: Device) {
  if (device === selected && selected.opened) return;
  release();
  const token = generation;
  device = selected;
  transfer = transfer
    .then(async () => {
      if (token !== generation) return;
      if (!selected.opened) await selected.open();
      if (token !== generation) return;
      usbMessage = "已開啟 USB，等待按鍵訊號。";
      selected.addEventListener("inputreport", receive);
    })
    .catch((error) => {
      if (token === generation) {
        device = undefined;
        usbMessage =
          "USB 連線失敗（" +
          (error instanceof Error ? error.name : "未知錯誤") +
          "），請按下方按鈕重試。";
      }
    });
  return transfer;
}
function matches(d: Device) {
  return (
    d.vendorId === dualSense.vendorId && d.productId === dualSense.productId
  );
}
// getDevices only returns devices previously approved for this origin.
// Only the manual button may open a permission prompt.
async function restoreUSB() {
  if (!hid || pending || device || !active()) return;
  const token = ++generation;
  try {
    const selected = (await hid.getDevices()).find(matches);
    if (selected && token === generation && active() && !pending)
      await attach(selected);
  } catch {
    if (token === generation)
      usbMessage = "無法查詢已授權的手把，請手動連接 USB。";
  }
}
hid?.addEventListener("connect", (e) => {
  if (matches((e as Event & { device: Device }).device)) void restoreUSB();
});
hid?.addEventListener("disconnect", (e) => {
  if (device === (e as Event & { device: Device }).device) {
    release();
    usbMessage = "USB 已中斷，插回後會自動重連。";
  }
});
window.addEventListener("pagehide", release);
window.addEventListener("pageshow", restoreUSB);
window.addEventListener("blur", release);
window.addEventListener("focus", restoreUSB);
document.addEventListener("visibilitychange", () =>
  document.hidden ? release() : void restoreUSB(),
);
void restoreUSB();

export async function connectUSB() {
  if (!hid || pending) return;
  pending = true;
  try {
    const [selected] = await hid.requestDevice({ filters: [dualSense] });
    if (selected) await attach(selected);
  } catch (e) {
    usbMessage =
      "USB 連線失敗（" + (e instanceof Error ? e.name : "未知錯誤") + "）";
  } finally {
    pending = false;
  }
}
