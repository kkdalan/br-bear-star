import { Vector3 } from "three";
import type { Actor } from "../../characters/controller";
import type { AutoWalk } from "../../interaction/walk";
import { audio } from "../../audio/gameAudio";
import { navigable } from "../../world/archipelago/regions";
import { above, below, inReef } from "../../world/geography/waterCoordinates";
import { behindVines } from "../../world/thicket";
import { passageBlocked, practiceSpot, targetSite } from "../../world/chapter";
import type { Point } from "../../world/regions/types";
import { icon, paths } from "../menu/icons";
import { sheet, type Page } from "./sketchbook";

export const routeHint = `<span class="route-hint">點選<kbd>✕</kbd>標記${icon("characters")}自動前往</span>`;

export function mapNavigation(
  chart: HTMLElement,
  walk: AutoWalk,
  actors: Actor[],
  current: () => { page: Page; hero: Actor; scale: number },
) {
  const paw = chart.querySelector<SVGGElement>("#map-goal")!;
  paw.innerHTML = `<title>取消自動跑步</title>
    <circle r="15" fill="#fff9e9" stroke="#dc6c16" stroke-width="1.1"/>
    <g transform="translate(-12 -12)">${paths.characters}</g>`;
  const message = document.createElement("div");
  message.className = "map-message";
  message.setAttribute("role", "status");
  chart.append(message);
  let timer = 0;
  function clear() {
    clearTimeout(timer);
    message.textContent = "";
  }
  function warn(text: string) {
    message.textContent = text;
    timer = window.setTimeout(clear, 2200);
  }
  function draw() {
    const { page, hero, scale } = current();
    const target = walk.target;
    const offshore = !page && hero.submerged && !inReef(hero.pos.x, hero.pos.z);
    paw.style.display = "none";
    if (!target || (!offshore && hero.layer !== (page?.layer ?? "surface")))
      return;
    const { x, y } = offshore
      ? sheet(page).paper(...above(target.x, target.z))
      : sheet(page).paper(target.x, target.z);
    if (x < 0 || x > 1536 || y < 0 || y > 1024) return;
    paw.setAttribute("transform", `translate(${x} ${y}) scale(${scale})`);
    paw.style.display = "";
  }
  function pick(point: Point, element: Element) {
    if (element.closest("[data-pin],.map-heading,#map-scale")) return;
    clear();
    if (element.closest("#map-goal")) {
      walk.cancel();
      draw();
      audio.tap();
      return;
    }
    const { page, hero } = current();
    if (hero.sleeping) return warn("請先起床");
    const offshore = !page && hero.submerged && !inReef(hero.pos.x, hero.pos.z);
    if (!offshore && hero.layer !== (page?.layer ?? "surface"))
      return warn("請先前往這張地圖所在的世界");
    // Labels may be offset from the artwork. Always use the site's actual coordinates.
    const at = element.closest("[data-at]")?.getAttribute("data-at");
    let [x, z] = at ? at.split(",").map(Number) : sheet(page).world(...point);
    // The reticle can land on the physical board even when its icon is hidden.
    if (
      hero.layer === "surface" &&
      Math.hypot(x - targetSite.x, z - targetSite.z) < 1
    )
      [x, z] = practiceSpot();
    if (offshore) [x, z] = below(x, z);
    if (!navigable(x, z)) return warn("這裡無法抵達，請選其他位置");
    if (
      hero.layer === "surface" &&
      passageBlocked() &&
      behindVines(x, z) !== behindVines(hero.pos.x, hero.pos.z)
    )
      return warn("前方被藤蔓封住了，請先擊敗千年神木妖");
    const others = actors
      .filter((a) => a !== hero && a.layer === hero.layer)
      .map((a) => a.pos);
    // Both map views pause movement until the player returns to the world.
    walk.start(hero, new Vector3(x, 0, z), others);
    draw();
    if (!walk.target) return warn("找不到可通行的路線");
    audio.tap();
  }
  return { pick, draw, clear };
}
