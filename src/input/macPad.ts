import { decodeUSB } from "./dualSenseUsb";
// Local launcher only. Regular Vite, static and offline builds use browser input.
let stream: EventSource | undefined;
let current: Gamepad | undefined;

function stop() {
  stream?.close();
  stream = current = undefined;
}
function sync() {
  if (document.hidden || !document.hasFocus()) return stop();
  if (stream) return;
  const source = new EventSource("/__dual-sense");
  stream = source;
  source.onerror = () => {
    if (stream === source) current = undefined;
  };
  source.onmessage = ({ data }) => {
    if (source !== stream) return;
    const values: unknown = JSON.parse(data);
    if (
      !Array.isArray(values) ||
      values.length !== 10 ||
      !values.every((v) => Number.isInteger(v) && v >= 0 && v <= 255) ||
      (values[7] & 15) > 8
    ) {
      current = undefined;
      return;
    }
    current = decodeUSB(
      new DataView(Uint8Array.from(values).buffer),
      "DualSense USB · macOS",
      101,
    );
  };
}
if (
  import.meta.env.DEV &&
  import.meta.env.VITE_MAC_PAD &&
  window.top === window.self
) {
  window.addEventListener("pageshow", sync);
  window.addEventListener("focus", sync);
  window.addEventListener("blur", stop);
  window.addEventListener("pagehide", stop);
  document.addEventListener("visibilitychange", sync);
  sync();
}
export function macPad() {
  return current && performance.now() - current.timestamp < 450
    ? current
    : undefined;
}
