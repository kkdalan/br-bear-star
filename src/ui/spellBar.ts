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

export function spellWheel() {
  const root = document.createElement("div");
  root.id = "spell-wheel";
  root.hidden = true;
  root.setAttribute("role", "group");
  root.setAttribute("aria-label", "選擇魔法");
  const center = document.createElement("div");
  center.className = "wheel-center";
  const name = document.createElement("b"),
    cost = document.createElement("span");
  center.append(name, cost);
  root.append(center);
  document.body.append(root);
  let known: readonly Spell[] = [],
    choice = 0;
  let slots: HTMLElement[] = [];
  function highlight(i: number) {
    choice = i;
    const spell = known[i];
    name.textContent = spell.name;
    cost.textContent = spell.mp + " MP";
    slots.forEach((el, j) => el.classList.toggle("chosen", i === j));
  }
  return {
    get open() {
      return !root.hidden;
    },
    show(list: readonly Spell[], selected: Spell, mp: number) {
      if (!list.length) return;
      if (known !== list) {
        known = list;
        slots.forEach((el) => el.remove());
        slots = list.map((s, i) => {
          const el = document.createElement("div");
          const a = (i * 2 * Math.PI) / list.length;
          el.className = "wheel-gem";
          el.style.left = 50 + Math.sin(a) * 38 + "%";
          el.style.top = 50 - Math.cos(a) * 38 + "%";
          setSpellIcon(el, s);
          root.append(el);
          return el;
        });
      }
      slots.forEach((el, i) =>
        el.classList.toggle("depleted", mp < list[i].mp),
      );
      highlight(Math.max(0, list.indexOf(selected)));
      root.hidden = false;
    },
    point(x: number, y: number) {
      if (Math.hypot(x, y) < 0.42) return;
      const n = known.length;
      const i = (Math.round((Math.atan2(x, -y) * n) / (2 * Math.PI)) + n) % n;
      if (i !== choice) highlight(i);
    },
    close() {
      root.hidden = true;
      return known[choice]?.code;
    },
  };
}
