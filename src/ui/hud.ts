import { flightLearned } from "../characters/abilities";
import type { Actor } from "../characters/controller";
import "./style.css";
function icon(path: string) {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
    path +
    "</svg>"
  );
}
export function hud(action: (key: string) => void, actors: Actor[]) {
  const views = document.querySelector<HTMLElement>("#views")!;
  views.innerHTML = actors
    .map(
      ({ model }) =>
        `<button><svg viewBox="0 0 40 40">${model.spec.portrait}</svg></button>`,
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
    [...views.children].forEach((el, j) => {
      const label = "操控" + actors[j].name;
      el.setAttribute("aria-label", label);
      el.setAttribute(
        "title",
        label + " (" + (j < 9 ? j + 1 : "角色選單") + ")",
      );
      el.setAttribute("aria-pressed", String(i === j));
    });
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
  spin.onclick = () => action("KeyV");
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
      "休息",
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
    if (key !== "jump" && key !== "sit") b.onclick = () => action(key);
    bar.append(b);
  }
  // Keep flight accessible without a keyboard on touch screens.
  const flight = document.createElement("button");
  flight.id = "flight";
  flight.innerHTML =
    icon('<path d="M3 18 12 3l9 15-9-4zM12 14v7"/>') + "<span>起飛</span>";
  flight.onclick = () => action("KeyR");
  const attack = document.createElement("button");
  attack.id = "attack";
  attack.innerHTML =
    icon('<path d="M4 20 8 16M5 13l6 6M8 12l9-9h4v4l-9 9zM12 12l5-5"/>') +
    "<span>攻擊</span>";
  attack.onclick = () => action("KeyX");
  const dodge = document.createElement("button");
  dodge.id = "dodge";
  dodge.innerHTML =
    icon('<path d="M3 12h14m-6-6 6 6-6 6M3 6h4M3 18h4M16 4l7 8-7 8"/>') +
    "<span>閃避</span>";
  dodge.onclick = () => action("KeyZ");
  const guard = document.createElement("button");
  guard.id = "guard";
  guard.innerHTML =
    icon('<path d="M12 2 3 6v6q0 6 9 10 9-4 9-10V6zM12 7v9M8 11h8"/>') +
    "<span>防禦</span>";
  guard.onpointerdown = (e) => {
    guard.setPointerCapture(e.pointerId);
    action("KeyC");
  };
  guard.onlostpointercapture = () => action("liftGuard");
  if (flightLearned()) bar.append(flight);
  bar.append(guard, dodge, attack);

  const controls = Array.from(
    bar.querySelectorAll<HTMLButtonElement>("button[data-action]"),
  );
  const original = controls.map((button) => ({
    path: button.querySelector("path")!.getAttribute("d")!,
    label: button.getAttribute("aria-label")!,
  }));
  let last = "standing";
  function water(
    swimming: boolean,
    flying: boolean,
    rest: import("../characters/vitals").RestPose,
  ) {
    const mode = flying ? "air" : swimming ? "water" : rest;
    if (mode === last) return;
    last = mode;
    flight.querySelector("span")!.textContent = flying ? "降落" : "起飛";
    flight.classList.toggle("landing", flying);
    for (const [index, button] of controls.entries()) {
      const key = button.dataset.action;
      const vertical = key === "jump" || key === "sit";
      button.disabled = key === "eat" && (swimming || flying);
      if (!vertical) continue;
      const up = key === "jump";
      const { path, label } = flying
        ? {
            label: up ? "上升" : "下降",
            path: up ? "M12 21V3m-7 7 7-7 7 7" : "M12 3v18m-7-7 7 7 7-7",
          }
        : swimming
          ? {
              label: up ? "上浮" : "下潛",
              path: up
                ? "M12 16V3m-6 6 6-6 6 6M3 20q2-3 5 0t5 0t5 0t4 0"
                : "M12 8v13m-6-6 6 6 6-6M3 4q2-3 5 0t5 0t5 0t4 0",
            }
          : !up && rest !== "standing"
            ? {
                path: original[index].path,
                label:
                  rest === "sleeping"
                    ? "起床"
                    : rest === "lying"
                      ? "站起來"
                      : "躺下",
              }
            : original[index];
      button.querySelector("path")!.setAttribute("d", path);
      button.setAttribute("aria-label", label);
      button.childNodes[1].textContent = label;
    }
  }
  return Object.assign(select, { water });
}
