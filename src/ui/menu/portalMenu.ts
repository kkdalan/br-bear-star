import { portalGroups, type PortalStop } from "../../world/journeys/portal";
import type { Friend } from "../../characters/friends";
import { audio } from "../../audio/gameAudio";
import { portalRoom } from "./portalRoom";
import { icon } from "./icons";
import "./portal.css";

const views = import.meta.glob<string>("./postcards/portal/*.jpg", {
  eager: true,
  import: "default",
});

export function portalMenu(teleport: (stop: PortalStop) => void) {
  const dialog = document.createElement("dialog");
  dialog.id = "portal-menu";
  dialog.setAttribute("aria-label", "任意門");
  dialog.innerHTML = `
    <canvas aria-hidden="true"></canvas>
    <div class="portal-dust" aria-hidden="true"></div>
    <div class="portal-heading"><h2>彩虹世界</h2>
    <button type="button" aria-label="關閉任意門">${icon("close")}</button></div>
    <div class="portal-places"></div>
    <div class="portal-groups" role="group" aria-label="切換區域"></div>`;
  const places = dialog.querySelector<HTMLElement>(".portal-places")!;
  const groups = dialog.querySelector<HTMLElement>(".portal-groups")!;
  const bubbles: HTMLButtonElement[][] = [];
  const tabs: HTMLButtonElement[] = [];
  let group = 0,
    selected = 0;
  let room: ReturnType<typeof portalRoom> | undefined;
  let flight: { stop: PortalStop; elapsed: number } | undefined;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function close() {
    flight = undefined;
    room?.clear();
    dialog.close();
    dialog.classList.remove("pulling");
    dialog.style.removeProperty("--flash");
    places.querySelector(".chosen")?.classList.remove("chosen");
  }
  dialog.querySelector("button")!.onclick = close;
  dialog.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  function selectPage(page: number, index: number) {
    if (flight) return;
    group = (page + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-pressed", String(i === group));
      for (const button of bubbles[i]) button.hidden = i !== group;
    });
    selected = (index + bubbles[group].length) % bubbles[group].length;
    bubbles[group][selected].focus({ preventScroll: true });
  }
  portalGroups.forEach(({ title, stops }, page) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.textContent = title;
    tab.onclick = () => selectPage(page, 0);
    groups.append(tab);
    tabs.push(tab);
    bubbles.push(
      stops.map((stop, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.innerHTML = '<span><i><img alt=""></i><b></b></span>';
        button.querySelector("img")!.src =
          views["./postcards/portal/" + stop.photo + ".jpg"];
        button.querySelector("b")!.textContent = stop.name;
        // Viewed from slightly above, the near side of the ring looks larger.
        const angle = (2 * Math.PI * (i - 0.5)) / stops.length;
        const depth = -Math.cos(angle);
        button.style.setProperty(
          "--x",
          String(Math.sin(angle) * (depth < -0.5 ? 1.47 : 1)),
        );
        button.style.setProperty("--y", String(depth));
        button.style.setProperty("--size", String(1 + 0.15 * depth));
        button.style.setProperty("--delay", -(i * 1.91) + "s");
        button.style.setProperty("--period", 2.5 + ((i * 7) % 11) * 0.15 + "s");
        button.onfocus = () => {
          if (!flight) selected = i;
        };
        button.onpointermove = () => {
          if (!flight && document.activeElement !== button)
            button.focus({ preventScroll: true });
        };
        button.onclick = () => {
          if (flight) return;
          selected = i;
          flight = { stop, elapsed: 0 };
          audio.select();
          button.classList.add("chosen");
          dialog.classList.add("pulling");
        };
        places.append(button);
        return button;
      }),
    );
  });
  document.body.append(dialog);
  dialog.onkeydown = (e) => {
    e.stopPropagation();
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === "Escape" || e.code === "KeyP") {
      e.preventDefault();
      if (!e.repeat) close();
      return;
    }
    if (flight) {
      e.preventDefault();
      return;
    }
    const step = (
      {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -1,
        ArrowDown: 1,
        KeyQ: -1,
        KeyE: 1,
      } as Record<string, number>
    )[e.code];
    if (!step) return;
    e.preventDefault();
    if (e.code === "ArrowLeft" || e.code === "ArrowRight")
      selectPage(group, selected + step);
    else selectPage(group + step, selected);
  };
  function tick(dt: number) {
    let progress = 0;
    if (flight) {
      flight.elapsed += dt;
      progress = Math.min(1, flight.elapsed / (reduced.matches ? 0.18 : 1.18));
      dialog.style.setProperty(
        "--flash",
        String(Math.max(0, (progress - 0.82) / 0.18)),
      );
    }
    room!.tick(
      dt,
      bubbles[group].map((b) => b.querySelector("i")!),
      selected,
      reduced.matches ? 0 : progress,
    );
    if (flight && progress >= 1) {
      const { stop } = flight;
      close();
      teleport(stop);
    }
  }
  return {
    get open() {
      return dialog.open;
    },
    show(model: Friend) {
      room ??= portalRoom(dialog.querySelector("canvas")!, bubbles[0].length);
      room.show(model);
      dialog.showModal();
      selectPage(group, selected);
      tick(0);
    },
    tick,
  };
}
