import {
  connectUSB,
  usbMessage,
  pending,
  supportsUSB,
} from "../input/dualSenseUsb";
import { inputConfirmed, padError, padFocused } from "../input/pad";
const labels = [
  "✕",
  "○",
  "□",
  "△",
  "L1",
  "R1",
  "L2",
  "R2",
  "Create",
  "Options",
  "L3",
  "R3",
  "↑",
  "↓",
  "←",
  "→",
  "PS",
  "觸控板",
];
// Standard Gamepad button indices, including the optional touchpad click.
function diagram() {
  function key(
    i: number,
    x: number,
    y: number,
    shape: string,
    mark: string,
    dark = false,
  ) {
    return `<g transform="translate(${x} ${y})" data-key="${i}" class="${dark ? "dark" : ""}"><title>${labels[i]}</title>${shape}${mark}</g>`;
  }
  const text = (s: string) =>
    `<text y="4" text-anchor="middle" font-size="12" font-weight="800" stroke="none" fill="currentColor">${s}</text>`;
  const stroke = (d: string) =>
    `<path d="${d}" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const pair = (draw: (s: number, x: number) => string) =>
    [0, 1].map((s) => draw(s, 85 + s * 230)).join("");
  return `<svg viewBox="0 0 400 262" class="pad-keys" role="img" aria-label="手把按鍵與搖桿即時狀態">
 <defs>
 <linearGradient id="pad-shell" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#f0f1f6"/><stop offset="1" stop-color="#bdc6d5"/></linearGradient>
 <linearGradient id="pad-core" x2="0" y2="1"><stop stop-color="#444d62"/><stop offset="1" stop-color="#171b26"/></linearGradient>
 <radialGradient id="pad-thumb"><stop stop-color="#343947"/><stop offset=".76" stop-color="#222632"/><stop offset=".84" stop-color="#53596b"/><stop offset="1" stop-color="#171925"/></radialGradient>
 </defs>
 ${pair((s, x) => key(6 + s, x, 18, '<rect x="-34" y="-14" width="68" height="28" rx="11"/>', text(labels[6 + s]), true) + key(4 + s, x, 46, '<rect x="-38" y="-12" width="76" height="28" rx="12"/>', text(labels[4 + s]), true))}
 <path fill="url(#pad-shell)" stroke="#adb4c1" stroke-width="2" d="M87 57 Q200 46 313 57 C360 57 383 142 390 215 Q395 254 374 255 C351 255 332 195 303 179 L97 179 C68 195 49 255 26 255 Q5 254 10 215 C17 142 40 57 87 57Z"/>
 <path fill="url(#pad-core)" d="M119 57H281L274 133 Q281 152 305 160 Q327 172 352 237 Q316 184 276 201 Q255 209 235 195H165 Q145 209 124 201 Q84 184 48 237 Q73 172 95 160 Q119 152 126 133Z"/>
 <path fill="none" stroke="#51baff" stroke-width="5" d="M119 60L137 122Q140 130 149 130H251Q260 130 263 122L281 60"/>
 ${key(17, 200, 58, '<path d="M-78 0Q0 -7 78 0L61 60Q59 68 51 68H-51Q-59 68 -61 60Z"/>', "")}
 ${pair((s, x) => key(8 + s, x + (s ? -22 : 22), 77, '<rect x="-6" y="-11" width="12" height="22" rx="6"/>', stroke("M-2 -3h4M-2 0h4M-2 3h4")))}
 ${[0, 180, 270, 90].map((angle, i) => `<g transform="translate(79 121) rotate(${angle})">${key(12 + i, 0, -21, '<path d="M-10 -12Q-10 -15 -7 -15H7Q10 -15 10 -12V6L0 14L-10 6Z"/>', stroke("M-4 0L0 -5L4 0"))}</g>`).join("")}
 ${["M-5 -5L5 5M-5 5L5 -5", "M-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0", "M-6 -6h12v12h-12Z", "M0 -7L8 6H-8Z"].map((d, i) => key(i, 321 + [0, 27, -27, 0][i], 121 + [27, 0, 0, -27][i], '<circle r="15"/>', stroke(d))).join("")}
 ${pair((s) => `<g transform="translate(${142 + s * 116} 168)"><circle r="32" fill="#151822" stroke="#51586c" stroke-width="2"/><g class="pad-thumb">${key(10 + s, 0, 0, '<circle r="23" fill="url(#pad-thumb)"/>', text(labels[10 + s]), true)}</g></g>`)}
 ${key(16, 200, 165, '<circle r="15"/>', text("PS"), true)}
 <rect x="189" y="185" width="22" height="4" rx="2" fill="#979faf"/>
 ${[0, 1, 2, 3, 4].map((i) => `<circle cx="${186 + i * 7}" cy="138" r="1.7" fill="#10141c"/>`).join("")}
 </svg>`;
}

export function padTest(host: HTMLElement) {
  host.innerHTML = `<h3 class="pad-heading">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
 <path d="M7 5.5h10c3 0 4 4 5 10.5.6 4-2.7 4.2-4.4 2L15 15H9l-2.6 3C4.7 20.2 1.4 20 2 16 3 9.5 4 5.5 7 5.5Z"/>
 <path d="M6 10.5h4M8 8.5v4M15 11.5h.1M18 9.5h.1"/></svg><b>DualSense Wireless Controller</b><span></span></h3>
 <div class="pad-display">
   ${diagram()}
   <div class="pad-live" hidden></div>
   <div class="pad-note"></div>
   <button type="button" hidden class="pad-usb">連接 USB 手把</button>
   <div class="pad-exit">Options 鍵返回</div>
 </div>`;
  const status = host.querySelector(".pad-heading span")!,
    title = host.querySelector(".pad-heading b")!,
    note = host.querySelector<HTMLElement>(".pad-note")!,
    live = host.querySelector<HTMLElement>(".pad-live")!;
  const dots = host.querySelectorAll<SVGGElement>(".pad-thumb");
  const keys = labels.map(
    (_, i) => host.querySelector<SVGGElement>(`[data-key="${i}"]`)!,
  );
  const usb = host.querySelector<HTMLButtonElement>(".pad-usb")!;
  usb.onclick = async (e) => {
    e.stopPropagation();
    await connectUSB();
    host.focus({ preventScroll: true });
  };
  let last = "";
  return (p: Gamepad | null | undefined) => {
    const state = !padFocused()
      ? "視窗未啟用"
      : p === null
        ? "無法讀取"
        : !p
          ? "等待連線"
          : p.mapping !== "standard"
            ? "非標準配置"
            : inputConfirmed
              ? "已連線"
              : "等待操作";
    usb.hidden = !supportsUSB || state === "已連線";
    usb.disabled = pending;
    const id = state + (p?.id ?? padError) + usbMessage;
    if (last !== id) {
      last = id;
      status.textContent = state;
      live.hidden = state !== "已連線" && state !== "等待操作";
      const name = p
        ? p.id.replace(/\s*\(STANDARD GAMEPAD\)/gi, "").trim()
        : "";
      note.hidden = name === title.textContent;
      note.textContent = p
        ? name
        : usbMessage
          ? usbMessage
          : p === null
            ? padError
            : !padFocused()
              ? "點一下這個視窗的手把圖案以啟用測試。"
              : "按一下方向鍵，或使用 USB 傳輸線直接連接。";
    }

    const pad = live.hidden ? undefined : p;
    dots.forEach((el, i) => {
      const x = pad?.axes[2 * i] ?? 0,
        y = pad?.axes[2 * i + 1] ?? 0;
      const scale = 9 / Math.max(1, Math.hypot(x, y));
      const move = `translate(${x * scale} ${y * scale})`;
      if (el.getAttribute("transform") !== move)
        el.setAttribute("transform", move);
    });
    const active: string[] = [];
    keys.forEach((el, i) => {
      const b = pad?.buttons[i];
      const trigger = i === 6 || i === 7;
      const on = !!b && (b.pressed || (trigger && b.value > 0.03));
      el.classList.toggle("pressed", on);
      if (on) active.push(labels[i]);
    });
    const caption = active.join(" ＋ ") || "按下按鍵或推動搖桿";
    if (live.textContent !== caption) live.textContent = caption;
  };
}
