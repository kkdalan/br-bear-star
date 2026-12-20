import { spells, type Spell } from "../animation/spells";
import "./spellBar.css";

const paths = {
  fire: "M12 2c1 6-6 6-4 11-2-1-3-3-3-4-5 9 2 13 7 13 9 0 11-11 4-16 1 3 0 4-1 5 0-4-1-7-3-9ZM12 15q-5 6 0 7 5-1 0-7Z",
  ice: "M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3 7l18 10M4 11l4-1-1-4m10 12-1-4 4-1M3 17 21 7M4 13l4 1-1 4m10-12-1 4 4 1",
  wind: "M3 8c-3-6 17-7 18-3 2 5-15 6-15 2 0-2 8-3 10-1M4 12c4 3 15 0 16-1M7 16q3 2 10-1m-7 5 4-1",
  thunder: "M14 2 4 14h7l-1 8 10-13h-7Z",
};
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
      paths[s.id] +
      '"/></svg><small>' +
      s.key +
      "</small>";
    b.onclick = () => action("Digit" + s.key);
    bar.append(b);
    return b;
  });
  const cast = document.createElement("button");
  cast.className = "cast";
  cast.onclick = () => action("KeyX");
  bar.append(cast);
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
      cast.innerHTML =
        "<b>X　" +
        selected.name +
        "</b><span>" +
        selected.mp +
        " MP · " +
        selected.range +
        " m</span>";
    }
    for (const [i, b] of buttons.entries())
      b.classList.toggle("depleted", mp < spells[i].mp);
  };
}
