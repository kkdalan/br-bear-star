// Optional, read-only WebHID fallback for the wired Sony DualSense.
type Device = EventTarget & {
  open(): Promise<void>;
  close(): Promise<void>;
  opened: boolean;
};
const hid = (
  navigator as Navigator & {
    hid?: EventTarget & {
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
export function decodeUSB(data: DataView): Gamepad {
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
    id: "DualSense USB",
    index: 100,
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
function receive(e: Event) {
  const { reportId, data } = e as Event & { reportId: number; data: DataView };
  if (reportId !== 1 || data.byteLength < 10) {
    usbMessage = "請使用 USB 傳輸線連接 DualSense。";
    return;
  }
  if (document.hidden || !document.hasFocus()) return;
  latest = decodeUSB(data);
  usbMessage = "";
}
function release() {
  device?.removeEventListener("inputreport", receive);
  if (device?.opened) void device.close().catch(() => {});
  latest = device = undefined;
}
hid?.addEventListener("disconnect", (e) => {
  if (device && device === (e as Event & { device: Device }).device) {
    release();
    usbMessage = "USB 已中斷，請重新連接。";
  }
});
window.addEventListener("pagehide", release);
export async function connectUSB() {
  if (!hid || pending) return;
  pending = true;
  try {
    const [selected] = await hid.requestDevice({
      filters: [{ vendorId: 0x054c, productId: 0x0ce6 }],
    });
    if (!selected) return;
    if (device !== selected) release();
    if (!selected.opened) await selected.open();
    device = selected;
    usbMessage = "已開啟 USB，等待按鍵訊號。";
    device.addEventListener("inputreport", receive);
  } catch (e) {
    usbMessage =
      "USB 連線失敗（" + (e instanceof Error ? e.name : "未知錯誤") + "）";
  } finally {
    pending = false;
  }
}
