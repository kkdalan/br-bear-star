import { spells, type Spell } from "../combat/magic/catalog";
import "./spellBar.css";

export function spellBar(action: (key: string) => void) {
  const bar = document.createElement("div");
  bar.id = "spell-bar";
  bar.hidden = true;
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "魔法杖 · 選擇元素");
  const buttons = spells.map((s) => {
    const b = document.createElement("button");
    b.title = s.name + "　" + s.range + " m　" + s.mp + " MP";
    b.setAttribute("aria-label", b.title);
    b.style.setProperty("--gem", "#" + s.color.toString(16).padStart(6, "0"));
    b.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
      s.icon +
      '"/></svg><small>' +
      s.key +
      "</small>";
    b.onclick = () => action(s.code);
    bar.append(b);
    return b;
  });
  document.querySelector("#vitals")!.append(bar);
  let last: Spell | undefined;
  return (selected: Spell | undefined, mp: number) => {
    if (!selected && !last) return;
    if (selected !== last) {
      bar.hidden = !selected;
      last = selected;
      if (!selected) return;
      for (const [i, b] of buttons.entries())
        b.setAttribute("aria-pressed", String(spells[i] === selected));
    }
    for (const [i, b] of buttons.entries())
      b.classList.toggle("depleted", mp < spells[i].mp);
  };
}
