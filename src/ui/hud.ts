import { cast } from "../config/settings";
import "./style.css";
function icon(path: string) {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
    path +
    "</svg>"
  );
}
export const portraits = [
  `<g fill="#bd7d43"><circle cx="7.8" cy="10" r="6.6"/><circle cx="32.2" cy="10" r="6.6"/></g>
  <g fill="#854727"><circle cx="8" cy="10" r="4"/><circle cx="32" cy="10" r="4"/></g>
  <ellipse cx="20" cy="21" rx="17.6" ry="15.7" fill="#c98a51"/>
  <ellipse cx="20" cy="26" rx="9.6" ry="6.5" fill="#fff5ee"/>
  <g fill="#311e1b"><circle cx="13" cy="20" r="1.8"/><circle cx="27" cy="20" r="1.8"/><ellipse cx="20" cy="23.5" rx="2.7" ry="1.9"/></g>
  <path stroke="#42251f" stroke-width=".9" d="M20 24v5"/>`,
  `<path fill="#afa0ab" d="M3 20Q-1 -4 13 10Q20 8 27 10Q41 -4 37 20Q41 37 20 37Q-1 37 3 20"/>
  <path fill="#fc9ba8" d="M5 16L4 8L11 12ZM35 16L36 8L29 12Z"/>
  <path fill="#fff8ef" d="M4 28Q15 25 20 14Q25 25 36 28Q33 36 20 36Q7 36 4 28"/>
  <path stroke="#877783" stroke-width="2" d="M15 10l1 5m4-6v3m5-2-1 5"/>
  <g fill="#2d2025"><circle cx="12.5" cy="22" r="3.5"/><circle cx="27.5" cy="22" r="3.5"/></g>
  <g fill="white"><circle cx="11.5" cy="21" r="1"/><circle cx="26.5" cy="21" r="1"/></g>
  <path stroke="#923844" fill="none" d="M17 28q1 1 3-1q2 2 3 1"/>
  <path fill="#fa738b" d="M18 25Q20 23 22 25L20 27Z M29 10Q19 0 21 11Q21 14 29 10Q36 19 36 10Q36 7 29 10"/>
  <circle cx="29" cy="10" r="2" fill="#ffa5b4"/>`,
];
export function hud(action: (key: string) => void) {
  const views = document.querySelector("#views")!;
  views.innerHTML = portraits
    .map(
      (p, i) =>
        `<button aria-label="操控${cast[i].name}" title="操控${cast[i].name} (Tab)"><svg viewBox="0 0 40 40">${p}</svg></button>`,
    )
    .join("");
  const select = (i: number) =>
    [...views.children].forEach((el, j) =>
      el.setAttribute("aria-pressed", String(i === j)),
    );
  select(0);
  [...views.children].forEach((b, i) =>
    b.addEventListener("click", () => action("Digit" + (i + 1))),
  );
  const spin = document.querySelector<HTMLButtonElement>("#spin")!,
    full = document.querySelector<HTMLButtonElement>("#full")!;
  spin.innerHTML = icon(
    '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/><circle cx="12" cy="12" r="2"/>',
  );
  spin.onclick = () => action("KeyC");
  full.innerHTML = icon('<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>');
  full.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      document.body.classList.toggle("clean");
    }
  };
  const bar = document.querySelector("#actions")!;
  for (const [key, label, path] of [
    [
      "KeyQ",
      "揮手",
      "M6 13 4 9a1.4 1.4 0 0 1 2.5-1.3l2.3 4.1-3-7a1.4 1.4 0 0 1 2.6-1l3.2 6.8L9.4 4a1.4 1.4 0 0 1 2.7-.9l2.4 6.8-1-4a1.4 1.4 0 1 1 2.7-.7l2.4 8 1-2a1.6 1.6 0 0 1 2.8 1.5L20 18q-6 9-14-5M2 16q1 4 5 6M19 2l2 3",
    ],
    [
      "KeyE",
      "坐下",
      "M5 6h14v6H5zM3 15h18v2H3zM6 17v4m12-4v4M8 6V4m8 2V4M8 12v3m8-3v3",
    ],
    ["Space", "跳躍", "M12 16V3m-6 6 6-6 6 6M6 17q-8 4 6 4t6-4"],
  ]) {
    const b = document.createElement("button");
    b.innerHTML =
      icon('<path d="' + path + '"/>') +
      label +
      "<kbd>" +
      (key === "Space" ? "Space" : key.slice(-1)) +
      "</kbd>";
    b.onclick = () => action(key);
    bar.append(b);
  }
  return select;
}
