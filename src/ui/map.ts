import { Vector3 } from "three";
import { cast } from "../characters/roster";
import { places, type Vista } from "../world/layout";
import type { Exploration } from "../world/exploration";
import { chartArt, colourTrail } from "./chart";
import { landPath, onIsland, onPaper } from "./atlas/projection";
import { faces } from "./atlas/faces";
import "./map.css";

const anchors = [
  [771, 240],
  [469, 766],
  [1040, 882],
  [737, 590],
];
const mapIcon = `<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M2 5.5 8.5 3 15.5 5.5 22 3v15.5L15.5 21l-7-2.5L2 21ZM8.5 3v15.5m7 2.5V5.5"/></svg>`;
function label(i: number) {
  return `<g role="button" aria-label="走到${places[i].name}" data-place="${i}" tabindex="0">
    <rect x="-98" y="-40" width="196" height="80" fill="transparent"/>
    <path class="tag" d="M-80 18Q-4 12 77 16L-72 23Q-22 19 82 21"/>
    <text y="11" text-anchor="middle">${places[i].name}</text>
  </g>`;
}

export function islandMap(
  toggle: () => void,
  navigate: (point: Vector3, view?: Vista) => void,
  exploration: Exploration,
) {
  const button = document.querySelector<HTMLButtonElement>("#map-button")!;
  button.innerHTML = mapIcon + "<span>地圖</span><kbd>Esc</kbd>";
  button.onclick = toggle;
  const panel = document.createElement("dialog");
  panel.id = "island-map";
  panel.setAttribute("aria-labelledby", "map-title");
  panel.innerHTML = `
    <section class="chart">
      <button type="button" aria-label="關閉地圖" title="關閉地圖 (Esc)" id="map-close">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5q6 7 14 14M18 5Q13 12 5 19" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
      </button>
      <svg class="island-drawing" viewBox="0 0 1536 1024" aria-label="蜜灣島散步地圖" role="group">
        <g aria-hidden="true" pointer-events="none">${chartArt()}</g>
        <g class="map-heading" transform="translate(39 77) rotate(-4)" pointer-events="none">
          <text id="map-title">蜜灣島</text>
          <path d="M-1 12Q69 7 166 13L12 17" stroke="#cb906f" stroke-width="5" stroke-linecap="round" fill="none"/>
          <text x="187" y="2" font-size="31" fill="#8c735f">小熊的筆記</text>
        </g>
        <path id="map-land" d="${landPath}" fill="transparent"/>
        ${places.map((_, i) => label(i)).join("")}
        <g id="map-pins" pointer-events="none"></g>
      </svg>
    </section>
    <div class="map-hint"><svg viewBox="0 0 40 40" aria-hidden="true"></svg><span></span></div>`;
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
  let closeMenu: (() => void) | undefined;
  function go(point: Vector3, view?: Vista) {
    if (closeMenu) closeMenu();
    else toggle();
    navigate(point, view);
  }
  function visitPlace(i: number) {
    const { x, z, view } = places[i];
    go(new Vector3(x, 0, z), view);
  }
  svg.querySelectorAll<SVGGElement>("[data-place]").forEach((tag, i) => {
    const visit = () => visitPlace(i);
    tag.onclick = visit;
    tag.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        visit();
      }
    };
  });
  svg.querySelector<SVGPathElement>("#map-land")!.onclick = (e) => {
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      svg.getScreenCTM()!.inverse(),
    );
    const world = onIsland(point.x, point.y);
    if (world) go(new Vector3(world.x, 0, world.y));
  };
  const updateTrail = colourTrail(svg, exploration);
  const tags = svg.querySelectorAll<SVGGElement>("[data-place]");
  let size = 1;
  let dots: number[][] = [];
  let selected = 0;
  function layout() {
    const labels = anchors.map(([x, y], i) => {
      const shift =
        [0, 64, -64, 108, -108].find(
          (dy) =>
            y + dy * size < 980 &&
            !dots.some(
              ([a, b]) =>
                Math.abs(a - x) < 99 * size &&
                Math.abs(b - y - dy * size) < 40 * size,
            ),
        ) ?? 0;
      const cy = y + shift * size;
      tags[i].setAttribute(
        "transform",
        `translate(${x} ${cy}) scale(${size}) rotate(${i % 2 ? -3 : 2})`,
      );
      return [x, cy];
    });
    svg.querySelector("#map-pins")!.innerHTML = faces(
      dots,
      labels,
      selected,
      size,
    );
  }
  new ResizeObserver(([entry]) => {
    const width = entry.contentRect.width;
    if (!width) return;
    const next = Math.min(1.48, Math.max(1, 575 / width));
    if (size !== next) {
      size = next;
      layout();
    }
  }).observe(chart);
  function draw(points: Vector3[], active: number) {
    updateTrail();
    dots = points.map(({ x, z }) => onPaper(x, z).toArray());
    selected = active;
    layout();
    panel.querySelector(".map-hint svg")!.innerHTML = cast[active].portrait;
    panel.querySelector(".map-hint span")!.textContent =
      "點選地名或島上位置，讓" + cast[active].name + "走過去";
  }
  return {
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
    // One chart, including its live pins and click projection, for both entry points.
    embed(
      host: HTMLElement,
      points: Vector3[],
      active: number,
      exit: () => void,
    ) {
      draw(points, active);
      closeMenu = exit;
      host.append(chart);
      return () => {
        closeMenu = undefined;
        panel.prepend(chart);
        chart.querySelector(".marked")?.classList.remove("marked");
      };
    },
    visitPlace,
  };
}
