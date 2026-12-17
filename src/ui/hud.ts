import { cast } from "../characters/roster";
import "./style.css";
function icon(path: string) {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
    path +
    "</svg>"
  );
}
export function hud(action: (key: string) => void) {
  const views = document.querySelector<HTMLElement>("#views")!;
  views.innerHTML = cast
    .map(
      ({ name, portrait }, i) =>
        `<button aria-label="操控${name}" title="操控${name} (${i < 9 ? i + 1 : "角色選單"})"><svg viewBox="0 0 40 40">${portrait}</svg></button>`,
    )
    .join("");
  views.addEventListener(
    "wheel",
    (event) => {
      if (
        views.scrollWidth <= views.clientWidth ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
      )
        return;
      event.preventDefault();
      views.scrollLeft += event.deltaY;
    },
    { passive: false },
  );
  const select = (i: number) => {
    [...views.children].forEach((el, j) =>
      el.setAttribute("aria-pressed", String(i === j)),
    );
    const selected = views.children[i] as HTMLElement;
    if (
      selected.offsetLeft < views.scrollLeft ||
      selected.offsetLeft + selected.offsetWidth >
        views.clientWidth + views.scrollLeft
    )
      views.scrollLeft =
        selected.offsetLeft - (views.clientWidth - selected.offsetWidth) / 2;
  };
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
    ["jump", "跳躍", "M12 16V3m-6 6 6-6 6 6M6 17q-8 4 6 4t6-4"],
    [
      "sit",
      "坐下",
      "M5 6h14v6H5zM3 15h18v2H3zM6 17v4m12-4v4M8 6V4m8 2V4M8 12v3m8-3v3",
    ],
    [
      "wave",
      "揮手",
      "M6 13 4 9a1.4 1.4 0 0 1 2.5-1.3l2.3 4.1-3-7a1.4 1.4 0 0 1 2.6-1l3.2 6.8L9.4 4a1.4 1.4 0 0 1 2.7-.9l2.4 6.8-1-4a1.4 1.4 0 1 1 2.7-.7l2.4 8 1-2a1.6 1.6 0 0 1 2.8 1.5L20 18q-6 9-14-5M2 16q1 4 5 6M19 2l2 3",
    ],
    [
      "eat",
      "吃東西",
      "M13 2a4 4 0 0 0 4.7 5A4 4 0 0 0 22 11a10 10 0 1 1-9-9ZM8 8h.1M7 14h.1M14 15h.1M12 11h.1M20 3h.1",
    ],
  ]) {
    const b = document.createElement("button");
    b.dataset.action = key;
    b.setAttribute("aria-label", label);
    b.innerHTML = icon('<path d="' + path + '"/>') + label + "<kbd></kbd>";
    b.onclick = () => action(key);
    bar.append(b);
  }
  const controls = Array.from(
    bar.querySelectorAll<HTMLButtonElement>("button"),
  );
  const original = controls.map((button) => ({
    path: button.querySelector("path")!.getAttribute("d")!,
    label: button.getAttribute("aria-label")!,
  }));
  let last = "land";
  function water(mode: "surface" | "underwater" | "land") {
    if (mode === last) return;
    last = mode;
    for (const [index, button] of controls.entries()) {
      const key = button.dataset.action;
      const vertical = key === "jump" || key === "sit";
      button.disabled =
        (vertical && mode === "surface") || (key === "eat" && mode !== "land");
      if (!vertical) continue;
      const up = key === "jump";
      const { path, label } =
        mode === "underwater"
          ? {
              label: up ? "上浮" : "下潛",
              path: up
                ? "M12 16V3m-6 6 6-6 6 6M3 20q2-3 5 0t5 0t5 0t4 0"
                : "M12 8v13m-6-6 6 6 6-6M3 4q2-3 5 0t5 0t5 0t4 0",
            }
          : original[index];
      button.querySelector("path")!.setAttribute("d", path);
      button.setAttribute("aria-label", label);
      button.childNodes[1].textContent = label;
    }
  }
  return Object.assign(select, { water });
}
