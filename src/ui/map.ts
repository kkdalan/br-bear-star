import type { Vector3 } from "three";
import { cast } from "../characters/roster";
import { places } from "../world/layout";
import type { Journal } from "../world/journal";
import type { Actor } from "../characters/controller";
import { chartArt, colourTrail } from "./chart";
import { sheet, type Page } from "./atlas/sketchbook";
import { home, regions, walkerRegion } from "../world/archipelago/regions";
import { faces } from "./atlas/faces";
import "./map.css";

const anchors = [
  [771, 240],
  [469, 766],
  [1040, 882],
  [737, 590],
];
const mapIcon = `<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M2 5.5 8.5 3 15.5 5.5 22 3v15.5L15.5 21l-7-2.5L2 21ZM8.5 3v15.5m7 2.5V5.5"/></svg>`;
function label(i: number, name: string) {
  return `<g data-place="${i}">
    <path class="tag" d="M-80 18Q-4 12 77 16L-72 23Q-22 19 82 21"/>
    <text y="11" text-anchor="middle">${name}</text>
  </g>`;
}

export function islandMap(
  toggle: () => void,
  journal: Journal,
  actors: Actor[],
  onTurn: () => void,
) {
  const button = document.querySelector<HTMLButtonElement>("#map-button")!;
  button.innerHTML = mapIcon + "<span>地圖</span><kbd>Esc</kbd>";
  button.onclick = toggle;
  const panel = document.createElement("dialog");
  panel.id = "island-map";
  panel.setAttribute("aria-label", "小熊的地圖簿");
  panel.innerHTML = `
    <section class="chart">
      <button type="button" aria-label="關閉地圖" title="關閉地圖 (Esc)" id="map-close">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5q6 7 14 14M18 5Q13 12 5 19" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
      </button>
      <svg class="island-drawing" viewBox="0 0 1536 1024" aria-label="蜜灣群島地圖簿" role="group">
        <g aria-hidden="true" pointer-events="none">${chartArt()}</g>
        <g class="map-heading" transform="translate(39 77) rotate(-4)" pointer-events="none">
          <text id="map-title">蜜灣群島</text>
          <path d="M-1 12Q89 7 210 13L12 17" stroke="#cb906f" stroke-width="5" stroke-linecap="round" fill="none"/>
          <text x="238" y="2" font-size="31" fill="#8c735f">小熊的地圖簿</text>
        </g>
        <g id="map-captions"></g><g id="map-scale" transform="translate(1250 935)"></g>
        <g id="map-pins" pointer-events="none"></g>
      </svg>
    </section>
    <div class="map-hint">
     <span class="traveller"><svg viewBox="0 0 40 40" aria-hidden="true"></svg><span></span></span>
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
  const updateTrail = colourTrail(svg, journal);
  let size = 1;
  let positions: Vector3[] = [];
  let active = 0,
    index = 0;
  const pages = (): Page[] => [undefined, ...journal.pages];
  const names = () => pages().map((p) => p?.name ?? "群島全圖");
  function layout() {
    const page = pages()[index];
    const layer = page?.layer ?? "surface",
      exploration = journal.books[layer];
    const projection = sheet(page);
    const dots: number[][] = [],
      indices: number[] = [];
    positions.forEach(({ x, z }, i) => {
      if (
        actors[i].layer !== layer ||
        (page && walkerRegion(layer, x, z) !== page)
      )
        return;
      dots.push(projection.paper(x, z).toArray());
      indices.push(i);
    });
    const labels: number[][] = [];
    const captions =
      page === home
        ? places.map((p, i) => ({
            name: p.name,
            x: anchors[i][0],
            y: anchors[i][1],
            known: exploration.ink(p.x, p.z) > 0,
          }))
        : page
          ? (page.highlights ?? []).map(({ name, at: [dx, dz] }) => {
              const u = page.x + dx,
                v = page.z + dz,
                p = projection.paper(u, v);
              return {
                name,
                x: p.x,
                y: p.y + 78,
                known: exploration.ink(u, v) > 0,
              };
            })
          : regions.map((r) => {
              const pos = projection.paper(r.x, r.z);
              return {
                name: r.name,
                x: pos.x,
                y: pos.y + r.r * projection.scale + 31,
                known: exploration.pages.has(r),
              };
            });
    const cap = svg.querySelector("#map-captions")!;
    cap.innerHTML = captions.map((p, i) => label(i, p.name)).join("");
    cap.querySelectorAll<SVGGElement>("[data-place]").forEach((tag, i) => {
      const { x, y, known } = captions[i];
      const shift =
        [0, 62, -62, 110, -110].find(
          (dy) =>
            y + dy * size < 980 &&
            !dots.some(
              ([a, b]) =>
                Math.abs(a - x) < 99 * size &&
                Math.abs(b - y - dy * size) < 41 * size,
            ),
        ) ?? 0;
      const cy = y + shift * size;
      tag.setAttribute(
        "transform",
        `translate(${x} ${cy}) scale(${size}) rotate(${i % 2 ? -3 : 2})`,
      );
      tag.classList.toggle("unvisited", !known);
      labels.push([x, cy]);
    });
    // Leave room above the path for the landmark sketch.
    svg
      .querySelectorAll<SVGImageElement>("#sights [data-drawn]")
      .forEach((icon) => {
        labels.push([
          icon.x.baseVal.value + icon.width.baseVal.value * 0.5,
          icon.y.baseVal.value + icon.height.baseVal.value * 0.44,
        ]);
      });
    svg.querySelector("#map-pins")!.innerHTML = faces(
      dots,
      labels,
      active,
      page ? size : size * 0.89,
      indices,
    );
  }
  function turn(to: number) {
    onTurn();
    const book = pages();
    index = (to + book.length) % book.length;
    const page = book[index];
    updateTrail(page);
    svg.querySelector("#map-title")!.textContent = page?.name ?? "蜜灣群島";
    const metres = page ? 5 : 25;
    const length = metres * sheet(page).scale;
    svg.querySelector("#map-scale")!.innerHTML =
      page === home
        ? ""
        : `<path d="M0 -12v12h${length}v-12" stroke="#876d56" stroke-width="5" fill="none"/><text x="${length / 2}" y="-19" font-size="29" text-anchor="middle">${metres} m</text>`;
    panel.querySelector(".leaf-controls span")!.textContent =
      names()[index] + "　" + (index + 1) + " / " + book.length;
    layout();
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
  function draw(points: Vector3[], selected: number) {
    positions = points;
    active = selected;
    panel.querySelector(".map-hint svg")!.innerHTML = cast[active].portrait;
    const current = walkerRegion(
      actors[active].layer,
      points[active].x,
      points[active].z,
    );
    panel.querySelector(".traveller span")!.textContent =
      cast[active].name +
      " · " +
      (actors[active].onCloud ? "雲梯" : (current?.name ?? "跨海橋"));
    turn(initial());
  }
  function initial() {
    return actors[active].layer === "surface"
      ? 0
      : Math.max(
          0,
          pages().findIndex((p) => p?.layer === actors[active].layer),
        );
  }
  return {
    initial,
    names,
    turn,
    get open() {
      return panel.open;
    },
    close() {
      panel.close();
    },
    show(points: Vector3[], active: number) {
      draw(points, active);
      panel.showModal();
      panel.focus();
    },
    embed(host: HTMLElement, points: Vector3[], active: number) {
      draw(points, active);
      host.append(chart);
      return () => {
        panel.prepend(chart);
      };
    },
  };
}
