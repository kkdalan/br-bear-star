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
    const values: number[] | null = JSON.parse(data);
    if (!values || values.length !== 22) {
      current = undefined;
      return;
    }
    current = {
      id: "DualSense · macOS",
      index: 101,
      mapping: "standard",
      connected: true,
      timestamp: performance.now(),
      axes: values.slice(0, 4),
      buttons: values
        .slice(4)
        .map((value) => ({ value, pressed: value > 0.5, touched: value > 0 })),
    } as unknown as Gamepad;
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
  return current && performance.now() - current.timestamp < 750
    ? current
    : undefined;
}
