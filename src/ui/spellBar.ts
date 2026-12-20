import { spells, type Spell } from "../combat/magic/catalog";
import "./spellBar.css";

function setSpellIcon(el: HTMLElement, s: Spell) {
  el.title = s.name + "　" + s.range + " m　" + s.mp + " MP";
  el.setAttribute("aria-label", el.title);
  el.style.setProperty("--gem", "#" + s.color.toString(16).padStart(6, "0"));
  el.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
    s.icon +
    '"/></svg>';
}

export function profileSpells(known: readonly Spell[]) {
  const panel = document.createElement("div");
  panel.className = "profile-spells";
  panel.setAttribute("role", "group");
  panel.setAttribute("aria-label", "已學會的魔法");
  for (const spell of known.slice(0, 8)) {
    const badge = document.createElement("span");
    badge.setAttribute("role", "img");
    setSpellIcon(badge, spell);
    panel.append(badge);
  }
  return panel;
}

export function spellBar(action: (key: string) => void) {
  const bar = document.createElement("div");
  bar.id = "spell-bar";
  bar.hidden = true;
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "魔法杖 · 選擇元素");
  const buttons = spells.map((s) => {
    const b = document.createElement("button");
    setSpellIcon(b, s);
    const key = document.createElement("small");
    key.textContent = s.key;
    b.append(key);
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
