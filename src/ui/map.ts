import type { AutoWalk } from "../interaction/walk";
import { mapNavigation, routeHint } from "./atlas/navigation";
import { browse } from "./atlas/browse";
import { fieldInk } from "./atlas/fieldInk";
import type { Object3D, Vector3 } from "three";

import { plates, plateAt } from "./atlas/plates";
import { above, inReef } from "../world/geography/waterCoordinates";
import { landmass } from "../world/geography/plan";
import { district } from "../world/geography/field";
import { cast } from "../characters/roster";
import { places } from "../world/layout";
import type { Journal } from "../world/journal";
import type { Actor } from "../characters/controller";
import { chartArt, colourTrail } from "./chart";
import { sheet, type Page } from "./atlas/sketchbook";
import { home, regions, walkerRegion } from "../world/archipelago/regions";
import { faces } from "./atlas/faces";
import "./map.css";

// Caption offsets in paper pixels. The character dot and the landmark's
// ground contact stay at the surveyed position even in the crowded delta.
const offsets: Record<string, [number, number]> = {
  home: [109, 19],
  cape: [91, -12],
  farm: [-40, 34],
  forest: [79, -2],
  pines: [-66, 17],
  summit: [67, 19],
  maple: [55, 18],
  crown: [-3, 31],
  west: [-45, 26],
  north: [-68, 24],
  glacier: [109, 3],
  volcano: [-4, 47],
  lagoon: [86, 4],
};
const mapIcon = `<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M2 5.5 8.5 3 15.5 5.5 22 3v15.5L15.5 21l-7-2.5L2 21ZM8.5 3v15.5m7 2.5V5.5"/></svg>`;
function label(i: number, name: string) {
  return `<g data-place="${i}">
    <path class="tag" d="M-80 18Q-4 12 77 16L-72 23Q-22 19 82 21"/>
    <text y="11" text-anchor="middle">${name}</text>
  </g>`;
}

export function islandMap(
  scene: Object3D,
  toggle: () => void,
  journal: Journal,
  actors: Actor[],
  walk: AutoWalk,
) {
  const button = document.querySelector<HTMLButtonElement>("#map-button")!;
  button.innerHTML = mapIcon + "<span>地圖</span><kbd>Esc</kbd>";
  button.onclick = toggle;
  const panel = document.createElement("dialog");
  panel.id = "island-map";
  panel.innerHTML = `
    <section class="chart">
      <button type="button" aria-label="關閉地圖" title="關閉地圖 (Esc)" id="map-close">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5q6 7 14 14M18 5Q13 12 5 19" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
      </button>
      <svg class="island-drawing" viewBox="0 0 1536 1024" role="group">
        <g id="paper-view"><g aria-hidden="true" pointer-events="none">${chartArt()}</g>
        <g pointer-events="none"><g id="map-thicket"></g><g id="map-objects"></g></g>
        <g id="map-captions"></g>
        <g id="map-pins" pointer-events="none"></g>
        <g id="map-goal" style="display:none"></g>
        </g>
        <g id="map-aim" transform="translate(768 512)" pointer-events="none" style="display:none">
          <circle r="15" fill="none" stroke="#fff8e8" stroke-width="7"/>
          <circle r="15" fill="none" stroke="#bc5516" stroke-width="3"/>
          <circle r="4" fill="#ff8117" stroke="#fff8e8" stroke-width="2"/>
        </g>
        <g id="map-scale" transform="translate(1353 936)"></g>
        <g class="map-heading" transform="translate(39 77) rotate(-4)" pointer-events="none">
          <text id="map-title">世界全圖</text>
          <path d="M-1 12Q89 7 210 13L12 17" stroke="#cb906f" stroke-width="5" stroke-linecap="round" fill="none"/>
          <text x="238" y="2" font-size="31" fill="#8c735f" id="map-owner"></text>
        </g>
      </svg>
    </section>
    <div class="map-hint">
     <span class="traveller"><svg viewBox="0 0 40 40" aria-hidden="true"></svg><span></span></span>
     ${routeHint}
     <div class="leaf-controls"><button aria-label="上一張地圖">‹</button><span aria-live="polite"></span><button aria-label="下一張地圖">›</button></div>
    </div>`;
  document.body.append(panel);
  const svg = panel.querySelector<SVGSVGElement>(".island-drawing")!;
  panel.querySelector<HTMLButtonElement>("#map-close")!.onclick = toggle;
  panel.oncancel = (e) => {
    e.preventDefault();
    toggle();
  };
  panel.onclick = (e) => {
    if (e.target === panel) toggle();
  };
  const chart = panel.querySelector<HTMLElement>(".chart")!;
  const details = fieldInk(svg, scene);
  const updateTrail = colourTrail(svg, journal);
  let size = 1;
  let positions: Vector3[] = [];
  let active = 0,
    index = 0;
  const pages = (): Page[] => [undefined, ...journal.pages];
  const names = () => pages().map((p) => p?.name ?? "世界全圖");
  let zoom = 1;
  let embedded = false;
  const navigation = mapNavigation(chart, walk, actors, () => ({
    page: pages()[index],
    hero: actors[active],
    scale: (2.1 * size) / zoom,
  }));
  const view = browse(
    chart,
    svg,
    navigation.pick,
    (next) => {
      zoom = next;
      const page = pages()[index];
      const title = page?.name ?? (next > 1 ? "附近地圖" : "世界全圖");
      svg.querySelector("#map-title")!.textContent = title;
      svg
        .querySelector(".map-heading text:last-child")!
        .setAttribute("x", String(24 + title.length * 54));
      panel.querySelector(".leaf-controls span")!.textContent =
        title + "　" + (index + 1) + " / " + pages().length;
      layout();
    },
    (u, v, z) => {
      const page = pages()[index],
        plate = plateAt(u, v);
      const names = { main: "主陸", frost: "北境", ember: "西境" };
      ruler(
        page?.layer === "underwater" ? 50 : page ? 5 : 100,
        (page ? sheet(page).scale : plates[plate].scale) * z,
        page ? "" : names[plate] + " ",
      );
    },
  );
  function offshore(i: number) {
    const p = positions[i];
    return actors[i].submerged && !inReef(p.x, p.z);
  }
  function layout() {
    navigation.draw();
    const page = pages()[index];
    const layer = page?.layer ?? "surface",
      exploration = journal.books[layer];
    const projection = sheet(page);
    const dots: number[][] = [],
      indices: number[] = [];
    positions.forEach(({ x, z }, i) => {
      if (!page && offshore(i)) {
        dots.push(projection.paper(...above(x, z)).toArray());
        indices.push(i);
        return;
      }
      if (
        actors[i].layer !== layer ||
        (page && walkerRegion(layer, x, z) !== page)
      )
        return;
      dots.push(projection.paper(x, z).toArray());
      indices.push(i);
    });
    const labels: number[][] = [];
    const spread = page ? 1 : Math.pow(zoom, -0.56);
    // Keep each miniature's base registered to the same site as its size changes.
    svg.querySelectorAll<SVGImageElement>("#sights image").forEach((icon) => {
      const x = icon.x.baseVal.value + icon.width.baseVal.value * 0.5;
      const y = icon.y.baseVal.value + icon.width.baseVal.value * 0.72;
      icon.setAttribute(
        "transform",
        "translate(" +
          x +
          " " +
          y +
          ") scale(" +
          spread +
          ") translate(" +
          -x +
          " " +
          -y +
          ")",
      );
    });
    const marks =
      page === home
        ? places.map((p, i) => ({
            name: p.name,
            at: [p.x, p.z],
            x: projection.paper(p.x, p.z).x,
            y: projection.paper(p.x, p.z).y + 52,
            known: exploration.ink(p.x, p.z) > 0,
          }))
        : page
          ? (page.highlights ?? []).map(({ name, at: [dx, dz] }) => {
              const u = page.x + dx,
                v = page.z + dz,
                p = projection.paper(u, v);
              return {
                name,
                at: [u, v],
                x:
                  p.x +
                  (layer === "underwater"
                    ? (name === "浮上海面" || name === "深海峽谷"
                        ? 127
                        : name === "珊瑚花園"
                          ? -122
                          : 0) / Math.pow(zoom, 0.72)
                    : 0),
                y:
                  p.y +
                  (layer === "underwater"
                    ? (name === "海底皇宮"
                        ? 65
                        : name.endsWith("街")
                          ? 26
                          : 0) / Math.pow(zoom, 0.87)
                    : 78),
                known: exploration.ink(u, v) > 0,
              };
            })
          : regions
              .filter((r) => !["ice", "cinder", "shoals"].includes(r.id))
              .map((r) => {
                const pos = projection.paper(r.x, r.z);
                return {
                  name: r.name,
                  at: [r.x, r.z],
                  x: pos.x + (offsets[r.id]?.[0] ?? 50) * spread,
                  y: pos.y + (offsets[r.id]?.[1] ?? 30) * spread,
                  known: exploration.pages.has(r),
                };
              });
    const ocean = page?.layer === "underwater";
    const captions = ocean
      ? marks.filter((m) =>
          m.name === "海底皇宮"
            ? exploration.foundPalace
            : m.known || m.name === "浮上海面",
        )
      : marks;
    if (ocean) for (const m of captions) m.known = true;
    const labelSize =
      (ocean
        ? Math.min(0.9, size)
        : page
          ? size
          : Math.min(0.83, 0.68 * size)) / Math.pow(zoom, 0.87);
    const cap = svg.querySelector("#map-captions")!;
    cap.innerHTML = captions.map((p, i) => label(i, p.name)).join("");
    cap.querySelectorAll<SVGGElement>("[data-place]").forEach((tag, i) => {
      const { x, y, known, at } = captions[i];
      tag.dataset.at = at.join(",");
      const shift =
        [0, 45, -45, 82, -82, 118, -118].find(
          (dy) =>
            y + dy * size < 985 &&
            y + dy * size > 32 &&
            !labels.some(
              ([u, v]) =>
                Math.abs(u - x) < 162 * labelSize &&
                Math.abs(v - y - dy * size) < 44 * labelSize,
            ) &&
            !dots.some(
              ([a, b]) =>
                Math.abs(a - x) < 99 * labelSize &&
                Math.abs(b - y - dy * size) < 39 * labelSize,
            ),
        ) ?? 0;
      const cy = y + shift * size;
      tag.setAttribute(
        "transform",
        `translate(${x} ${cy}) scale(${labelSize}) rotate(${i % 2 ? -3 : 2})`,
      );
      tag.classList.toggle("unvisited", !known);
      labels.push([x, cy]);
    });
    // Leave room above the path for the landmark sketch.
    svg.querySelectorAll<SVGImageElement>("#sights image").forEach((icon) => {
      labels.push([
        icon.x.baseVal.value + icon.width.baseVal.value * 0.5,
        icon.y.baseVal.value +
          icon.width.baseVal.value * (0.72 - 0.33 * spread),
      ]);
    });
    details(page, zoom, labels, exploration);
    svg.querySelector("#map-pins")!.innerHTML = faces(
      dots,
      labels,
      active,
      (ocean ? size * 0.83 : page ? size : size * 0.54) / Math.pow(zoom, 0.86),
      indices,
      ocean,
    );
    svg.querySelectorAll<SVGGElement>("[data-pin]").forEach((pin) => {
      const i = Number(pin.dataset.pin);
      pin.setAttribute(
        "aria-label",
        actors[i].name + (i === active ? "（操控中）" : ""),
      );
    });
  }
  function ruler(metres: number, scale: number, area: string) {
    metres =
      [100, 50, 25, 10, 5, 2, 1, 0.5, 0.25, 0.1, 0.05].find(
        (m) => m <= metres && m * scale <= 152,
      ) ?? 0.05;
    const length = metres * scale;
    const bar = svg.querySelector("#map-scale")!;
    if (bar.getAttribute("data-scale") === area + scale) return;
    bar.setAttribute("data-scale", area + scale);
    bar.innerHTML = `<path d="M0 -12v12h${length}v-12" stroke="#876d56" stroke-width="5" fill="none"/><text x="${length / 2}" y="-19" font-size="24" text-anchor="middle">${area}${metres} m</text>`;
  }
  function turn(to: number, focusHere = false) {
    navigation.clear();
    const book = pages();
    index = (to + book.length) % book.length;
    const page = book[index];
    updateTrail(page);
    const hero = positions[active];
    const layer = actors[active].layer;
    const onSheet = page
      ? walkerRegion(layer, hero.x, hero.z) === page
      : layer === "surface";
    const anchor =
      !page && offshore(active)
        ? sheet(page)
            .paper(...above(hero.x, hero.z))
            .toArray()
        : onSheet
          ? sheet(page).paper(hero.x, hero.z).toArray()
          : undefined;
    const nearby =
      page?.layer === "underwater"
        ? 3.4
        : page
          ? 1.85
          : landmass(hero.x, hero.z) === "main"
            ? 3.15
            : 4.25;
    view.reset(anchor, nearby, focusHere);
  }
  const [previous, next] = panel.querySelectorAll<HTMLButtonElement>(
    ".leaf-controls button",
  );
  previous.onclick = () => turn(index - 1);
  next.onclick = () => turn(index + 1);
  panel.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    turn(index + (e.key === "ArrowRight" ? 1 : -1));
  });
  new ResizeObserver(([entry]) => {
    const width = entry.contentRect.width;
    if (!width) return;
    const next = Math.min(1.46, Math.max(1, 575 / width));
    if (next !== size) {
      size = next;
      layout();
    }
  }).observe(chart);
  function draw(points: Vector3[], selected: number, quick: boolean) {
    positions = points;
    active = selected;
    const bookName = actors[active].name + "的地圖簿";
    panel.setAttribute("aria-label", bookName);
    svg.setAttribute("aria-label", bookName);
    svg.querySelector("#map-owner")!.textContent = bookName;
    panel.querySelector(".traveller svg")!.innerHTML = cast[active].portrait;
    const current = walkerRegion(
      actors[active].layer,
      points[active].x,
      points[active].z,
    );
    panel.querySelector(".traveller span")!.textContent =
      actors[active].name +
      " · " +
      (actors[active].onCloud
        ? "雲梯"
        : offshore(active)
          ? "水下"
          : (current?.name ?? district(points[active].x, points[active].z)));
    // The menu selects and draws its first page when it focuses the list.
    if (quick) turn(initial(current), true);
  }
  function initial(current: ReturnType<typeof walkerRegion>) {
    // The world chart marks the legend only. Use the actual reef sheet when ashore.
    if (offshore(active)) return 0;
    if (current?.id === "shoals") return Math.max(0, pages().indexOf(current));
    return actors[active].layer === "surface"
      ? 0
      : Math.max(
          0,
          pages().findIndex((p) => p?.layer === actors[active].layer),
        );
  }
  return {
    names,
    turn,
    get controls() {
      // The same chart lives either in the quick map or in the open menu.
      return panel.open || embedded ? view : undefined;
    },
    get open() {
      return panel.open;
    },
    close() {
      navigation.clear();
      panel.close();
    },
    show(points: Vector3[], active: number) {
      draw(points, active, true);
      panel.showModal();
      panel.focus();
    },
    embed(host: HTMLElement, points: Vector3[], active: number) {
      embedded = true;
      draw(points, active, false);
      host.append(chart);
      return () => {
        navigation.clear();
        embedded = false;
        panel.prepend(chart);
      };
    },
  };
}
