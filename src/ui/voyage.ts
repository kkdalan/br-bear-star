import "./voyage.css";
export function voyageUI(interact: () => void) {
  const button = document.createElement("button");
  button.id = "passage";
  button.hidden = true;
  button.innerHTML = "<kbd>F</kbd><span></span>";
  button.onclick = () => {
    button.blur();
    interact();
  };
  const banner = document.createElement("div");
  banner.id = "arrival";
  banner.role = "status";
  const curtain = document.createElement("div");
  curtain.id = "passage-fade";
  document.body.append(button, banner, curtain);
  let dismiss: number;
  return {
    hint(label: string) {
      if (button.hidden !== !label) button.hidden = !label;
      if (label && button.lastElementChild!.textContent !== label)
        button.lastElementChild!.textContent = label;
    },
    note(title: string, description = "") {
      window.clearTimeout(dismiss);
      banner.textContent = title;
      const sub = document.createElement("small");
      sub.textContent = description;
      banner.append(sub);
      banner.classList.add("visible");
      dismiss = window.setTimeout(
        () => banner.classList.remove("visible"),
        3650,
      );
    },
    fade(level: number, color: string) {
      curtain.style.backgroundColor = color;
      curtain.style.opacity = String(Math.max(0, level));
      curtain.style.pointerEvents = level < 0 ? "none" : "all";
      if (level >= 0) banner.classList.remove("visible");
    },
  };
}
