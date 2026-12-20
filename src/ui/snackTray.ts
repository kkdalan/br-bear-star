import type { Supplies } from "../items/supplies";
import { energyFor } from "../characters/vitals";
import type { WebGLRenderer } from "three";
import type { CharacterSpec } from "../characters/friends";
import { choices, favoriteSnack, menu, type SnackKind } from "../food/menu";
import { foodPreviews } from "./foodPreviews";
import "./snackTray.css";

export function snackTray(
  renderer: WebGLRenderer,
  choose: (kind: SnackKind) => void,
) {
  const panel = document.createElement("dialog");
  panel.id = "snack-tray";
  panel.setAttribute("aria-labelledby", "snack-title");
  panel.innerHTML = `<section>
    <div class="shortcut-title"><h2 id="snack-title"></h2>
      <button type="button" aria-label="收起點心盤"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="snack-grid">${choices
      .map(
        (kind) => `<button type="button" data-food="${kind}">
      <canvas aria-hidden="true"></canvas><span>${menu[kind].name}</span><small class="meal-benefit"></small>
      <svg class="favorite" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M12 21C9 18 1 13 1 7.6A5.8 5.8 0 0 1 12 5a5.8 5.8 0 0 1 11 2.6C23 13 15 18 12 21Z"/></svg>
    </button>`,
      )
      .join("")}</div>
  </section>`;
  document.body.append(panel);
  const buttons = [...panel.querySelectorAll<HTMLButtonElement>("[data-food]")];
  const close = () => panel.close();
  panel.querySelector("button")!.onclick = close;
  panel.onclick = (e) => {
    if (e.target === panel) close();
  };
  buttons.forEach((button, i) => {
    button.onclick = () => {
      close();
      choose(choices[i]);
    };
  });
  panel.onkeydown = (e) => {
    e.stopPropagation();
    const offset: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowUp: -3,
      ArrowDown: 3,
    };
    const step = offset[e.code];
    if (step) {
      e.preventDefault();
      const index = buttons.findIndex((b) => b === document.activeElement);
      for (let i = 1; i <= buttons.length; i++) {
        const next =
          buttons[
            (Math.max(0, index) + (step + buttons.length) * i) % buttons.length
          ];
        if (!next.disabled) {
          next.focus();
          break;
        }
      }
    }
    if (e.code === "KeyB" && !e.repeat) close();
  };
  let ready = false;
  return {
    get open() {
      return panel.open;
    },
    show(spec: CharacterSpec, supplies: Supplies) {
      if (!ready) {
        foodPreviews(renderer, [...panel.querySelectorAll("canvas")]);
        ready = true;
      }
      panel.querySelector("h2")!.textContent = spec.name + "的點心盤";
      buttons.forEach((b, i) => {
        const kind = choices[i],
          qty = supplies.count(kind);
        b.disabled = !qty;
        b.querySelector("span")!.textContent = menu[kind].name + " ×" + qty;
        b.querySelector(".meal-benefit")!.textContent = qty
          ? "SP +" + energyFor(kind, spec.snack.favorite)
          : "已用完";
        b.classList.toggle(
          "preferred",
          favoriteSnack(kind, spec.snack.favorite),
        );
      });
      panel.showModal();
      const favorite = buttons.find(
        (b) => !b.disabled && b.classList.contains("preferred"),
      );
      (favorite ?? buttons.find((b) => !b.disabled))?.focus({
        preventScroll: true,
      });
    },
  };
}
