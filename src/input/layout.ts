export const layouts = [
  {
    id: "wasd",
    move: "WASD",
    jump: "Space",
    sit: "KeyE",
    wave: "KeyQ",
    eat: "KeyB",
  },
  {
    id: "asd",
    move: "方向鍵",
    jump: "KeyA",
    sit: "KeyS",
    wave: "KeyD",
    eat: "KeyB",
  },
  {
    id: "jsw",
    move: "方向鍵",
    jump: "KeyJ",
    sit: "KeyS",
    wave: "KeyW",
    eat: "KeyB",
  },
] as const;
type Layout = (typeof layouts)[number];
const preference = "BrBearCity.keyboard";
function readLayout(): Layout {
  try {
    const id = localStorage.getItem(preference);
    return layouts.find((layout) => layout.id === id) ?? layouts[0];
  } catch {
    return layouts[0];
  }
}
export let currentLayout = readLayout();
export function chooseLayout(layout: Layout) {
  currentLayout = layout;
  try {
    localStorage.setItem(preference, layout.id);
  } catch {
    // The chosen layout still works for this session without storage.
  }
}

export const keyLabel = (code: string) => code.replace(/^Key/, "");
export function commandFor(code: string) {
  if (code === currentLayout.jump || code === "Space" || code === "KeyJ")
    return "jump";
  if (code === currentLayout.sit || code === "KeyE") return "sit";
  if (code === currentLayout.wave || code === "KeyQ") return "wave";
  if (code === currentLayout.eat) return "eat";
  return code;
}
