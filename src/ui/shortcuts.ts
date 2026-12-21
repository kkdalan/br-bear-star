import { padTest } from "./padTest";
import { soundLevels } from "./soundLevels";
import {
  choosePreference,
  options,
  preference,
  preferences,
} from "../config/preferences";
import {
  chooseLayout,
  currentLayout,
  keyLabel,
  layouts,
} from "../input/layout";
import "./shortcuts.css";

const keyboard = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
  <rect x="1.5" y="4.5" width="21" height="15" rx="3.5"/>
  <path d="M5.5 9h.2m4.1 0h.2m4 0h.2m4.1 0h.2M5.5 12.2h.2m4.1 0h.2m4 0h.2m4.1 0h.2M8 15.5h8"/>
</svg>`;

export function shortcutPanel(pause: () => void, resize: () => void) {
  const trigger = document.querySelector<HTMLButtonElement>("#keyboard")!;
  trigger.innerHTML = keyboard;
  const panel = document.createElement("dialog");
  panel.id = "shortcuts";
  panel.setAttribute("aria-labelledby", "shortcuts-title");
  panel.innerHTML = `<section>
    <div class="shortcut-title"><h2 id="shortcuts-title">${keyboard}鍵盤配置</h2>
    <button type="button" aria-label="關閉鍵盤配置">
      <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
    </button></div>
    <div class="system-options">
      ${preferences
        .map(
          (
            key,
          ) => `<div class="preference" role="group" aria-label="${options[key].label}">
        <span>${options[key].label}</span>
        ${options[key].choices
          .map(
            (label, i) => `<label>
        <input type="radio" name="${key}" value="${i}" ${i === preference(key) ? "checked" : ""}>
        <span>${label}</span></label>`,
          )
          .join("")}
      </div>`,
        )
        .join("")}
      <div class="mix-options"></div>
      <h3>${keyboard}鍵盤配置</h3>
    </div>
    <div class="shortcut-row" aria-hidden="true"><span></span><span>移動</span><span>跳躍</span><span>休息</span><span>揮手</span><span>吃東西</span></div>
    ${layouts
      .map(({ id, move, jump, sit, wave, eat }) => {
        const [j, s, w, b] = [jump, sit, wave, eat].map(keyLabel);
        return `<button type="button" class="shortcut-row" data-layout="${id}"
        aria-label="${move}移動，${j} 跳躍，${s} 休息，${w} 揮手，${b} 吃東西">
        <span class="choice-mark"></span><span>${move}</span>
        <kbd>${j}</kbd><kbd>${s}</kbd><kbd>${w}</kbd><kbd>${b}</kbd></button>`;
      })
      .join("")}
    <div class="system-options pad-test" data-pad-test tabindex="-1"></div>
  </section>`;
  document.body.append(panel);
  const tester = panel.querySelector<HTMLElement>(".pad-test")!;
  const test = padTest(tester);
  tester.onclick = () => tester.focus({ preventScroll: true });
  const sound = soundLevels(panel.querySelector(".mix-options")!, false);
  for (const key of preferences) {
    const choices = panel.querySelectorAll<HTMLInputElement>(
      `input[name="${key}"]`,
    );
    choices.forEach((choice, i) => {
      choice.onchange = () => {
        choosePreference(key, i);
        if (key === "quality") resize();
      };
    });
  }
  const rows = panel.querySelectorAll<HTMLButtonElement>("[data-layout]");
  function refresh() {
    rows.forEach((row) =>
      row.setAttribute(
        "aria-pressed",
        String(row.dataset.layout === currentLayout.id),
      ),
    );
    for (const name of ["jump", "sit", "wave", "eat"] as const) {
      const button = document.querySelector<HTMLButtonElement>(
        `#actions [data-action="${name}"]`,
      )!;
      const label = keyLabel(currentLayout[name]);
      button.querySelector("kbd")!.textContent = label;
      button.setAttribute("aria-keyshortcuts", label);
    }
  }
  refresh();
  rows.forEach((row, i) => {
    row.onclick = () => {
      chooseLayout(layouts[i]);
      refresh();
      if (!panel.classList.contains("system")) panel.close();
    };
  });
  const close = panel.querySelector<HTMLButtonElement>(
    ".shortcut-title button",
  )!;
  const show = (system: boolean) => {
    pause();
    panel.classList.toggle("system", system);
    const heading = panel.querySelector("h2")!;
    heading.innerHTML = system ? "系統設定" : keyboard + "鍵盤配置";
    close.setAttribute("aria-label", system ? "關閉系統設定" : "關閉鍵盤配置");
    panel.showModal();
    if (system) {
      sound.refresh();
      panel.scrollTop = 0;
      close.focus({ preventScroll: true });
      return;
    }
    panel
      .querySelector<HTMLButtonElement>('[aria-pressed="true"]')!
      .focus({ preventScroll: true });
  };
  close.onclick = () => panel.close();
  panel.onclick = (event) => {
    if (event.target === panel) panel.close();
  };
  // Keep native dialog Escape, Tab and Space separate from game controls.
  panel.onkeydown = (event) => event.stopPropagation();
  trigger.onclick = () => show(false);
  return {
    refresh,
    showSystem: () => show(true),
    testPad(p: Gamepad | null | undefined) {
      if (!panel.open || !panel.classList.contains("system")) return;
      test(p);
    },
    get open() {
      return panel.open;
    },
  };
}
