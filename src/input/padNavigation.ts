// Reuse the keyboard navigation of the active screen. Never forward a
// controller press to gameplay when the same press closes a dialog.
const arrows = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
let direction = -1,
  repeatAt = 0;

function send(target: EventTarget, code: string) {
  target.dispatchEvent(
    new KeyboardEvent("keydown", {
      key: code,
      code,
      bubbles: true,
      cancelable: true,
    }),
  );
}

function moveFocus(
  panel: HTMLDialogElement,
  step: number,
  horizontal: boolean,
) {
  const focus = document.activeElement;
  if (
    horizontal &&
    focus instanceof HTMLInputElement &&
    focus.type === "range"
  ) {
    focus.stepUp(step);
    focus.dispatchEvent(new Event("input", { bubbles: true }));
    focus.dispatchEvent(new Event("change", { bubbles: true }));
    return;
  }
  const items = Array.from(
    panel.querySelectorAll<HTMLElement>(
      "button:enabled,input:enabled,[data-pad-test]",
    ),
  ).filter((el) => el.getClientRects().length);
  if (!items.length) return;
  const i = items.findIndex((el) => el === focus);
  const next = items[(i + step + items.length) % items.length];
  next.focus({ preventScroll: true });
  next.scrollIntoView({ block: "nearest" });
}

function navigate(code: string) {
  const focus = document.activeElement;
  const panel =
    focus?.closest<HTMLDialogElement>("dialog[open]") ??
    document.querySelector<HTMLDialogElement>("dialog[open]");
  const accept = code === "Enter",
    back = code === "Escape" || code === "Tab";
  const arrow = arrows.indexOf(code);
  const step = arrow % 2 === 0 ? -1 : 1;
  if (!panel) {
    if (!document.getElementById("welcome")) return;
    if (code === "Tab") {
      document
        .querySelector<HTMLButtonElement>("#welcome .story-skip:not([hidden])")
        ?.click();
      return;
    }
    const form = document.querySelector<HTMLFormElement>(
      ".name-prompt:not([hidden])",
    );
    if (form) {
      if (accept) form.requestSubmit();
      return;
    }
    if (arrow >= 0 || accept || code === "Escape") send(window, code);
    return;
  }
  if (panel.id === "game-menu") {
    send(panel, back ? "Tab" : code);
    return;
  }
  if (panel.id === "shortcuts") {
    // Keep the button tester isolated so testing Cross cannot change a setting.
    if (focus?.matches("[data-pad-test]")) {
      if (code === "Tab") panel.close();
      return;
    }
    if (back) return panel.close();
  }
  if (back) {
    if (panel.id === "island-map")
      panel.querySelector<HTMLButtonElement>("#map-close")!.click();
    else if (panel.id === "br-shop" || panel.id === "portal-menu")
      send(panel, "Escape");
    else panel.close();
    return;
  }
  if (panel.id === "guide") {
    if (arrow >= 0)
      panel.querySelector(".guide-scroll")?.scrollBy(0, step * 100);
    else if (accept) panel.close();
    return;
  }
  if (panel.id === "island-map") {
    if (arrow >= 0) send(panel, step < 0 ? "ArrowLeft" : "ArrowRight");
    return;
  }
  if (accept) {
    if (focus instanceof HTMLElement && panel.contains(focus)) focus.click();
    return;
  }
  if (arrow < 0) return;
  if (panel.id === "br-shop" && panel.dataset.shop === "weapon")
    send(panel, code);
  else if (
    panel.id === "shortcuts" ||
    panel.id === "br-shop" ||
    panel.id === "return-title"
  )
    moveFocus(panel, step, arrow >= 2);
  else send(panel, code);
}

export function padNavigation(
  p: Gamepad | undefined,
  pressed: (i: number) => boolean,
  browsingMap: boolean,
) {
  if (!p) {
    direction = -1;
    return;
  }
  const [x = 0, y = 0] = p.axes;
  let next = arrows.findIndex((_, i) => p.buttons[i + 12]?.pressed);
  if (!browsingMap && next < 0 && Math.max(Math.abs(x), Math.abs(y)) > 0.55)
    next = Math.abs(x) > Math.abs(y) ? (x < 0 ? 2 : 3) : y < 0 ? 0 : 1;
  const now = performance.now(),
    changed = next !== direction;
  direction = next;
  const code = pressed(9)
    ? "Tab"
    : pressed(1)
      ? "Escape"
      : pressed(0) && !browsingMap
        ? "Enter"
        : pressed(4)
          ? "KeyQ"
          : pressed(5)
            ? "KeyE"
            : pressed(11)
              ? "KeyC"
              : "";
  if (code) {
    repeatAt = now + 400;
    navigate(code);
  } else if (next >= 0 && (changed || now >= repeatAt)) {
    repeatAt = now + (changed ? 400 : 165);
    navigate(arrows[next]);
  }
}
