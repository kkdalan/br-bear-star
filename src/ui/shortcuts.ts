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

export function shortcutPanel(pause: () => void) {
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
    <div class="shortcut-row" aria-hidden="true"><span></span><span>移動</span><span>跳躍</span><span>坐下</span><span>揮手</span></div>
    ${layouts
      .map(({ id, move, jump, sit, wave }) => {
        const [j, s, w] = [jump, sit, wave].map(keyLabel);
        return `<button type="button" class="shortcut-row" data-layout="${id}"
        aria-label="${move}移動，${j} 跳躍，${s} 坐下，${w} 揮手">
        <span class="choice-mark"></span><span>${move}</span>
        <kbd>${j}</kbd><kbd>${s}</kbd><kbd>${w}</kbd></button>`;
      })
      .join("")}
  </section>`;
  document.body.append(panel);
  const rows = panel.querySelectorAll<HTMLButtonElement>("[data-layout]");
  function refresh() {
    rows.forEach((row) =>
      row.setAttribute(
        "aria-pressed",
        String(row.dataset.layout === currentLayout.id),
      ),
    );
    for (const name of ["jump", "sit", "wave"] as const) {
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
      panel.close();
    };
  });
  trigger.onclick = () => {
    pause();
    panel.showModal();
    panel
      .querySelector<HTMLButtonElement>('[aria-pressed="true"]')!
      .focus({ preventScroll: true });
  };
  panel.querySelector<HTMLButtonElement>(".shortcut-title button")!.onclick =
    () => panel.close();
  panel.onclick = (event) => {
    if (event.target === panel) panel.close();
  };
  // Keep native dialog Escape, Tab and Space separate from game controls.
  panel.onkeydown = (event) => event.stopPropagation();
  return panel;
}
