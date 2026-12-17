import { Vector3 } from "three";
import { cast } from "../characters/roster";
import { places, radius, type Vista } from "../world/layout";
import { chartArt, units } from "./chart";
import "./map.css";

const anchors = [
  [0, -146],
  [-132, 101],
  [95, 99],
  [1, 28],
];
const mapIcon = `<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M2 5.5 8.5 3 15.5 5.5 22 3v15.5L15.5 21l-7-2.5L2 21ZM8.5 3v15.5m7 2.5V5.5"/></svg>`;
function label(i: number) {
  const [x, y] = anchors[i];
  return `<g role="button" aria-label="走到${places[i].name}" data-place="${i}" tabindex="0" transform="translate(${x} ${y})">
    <rect x="-60" y="-14" width="120" height="35" rx="17.5" fill="#85582f47"/>
    <rect class="tag" x="-60" y="-18" width="120" height="35" rx="17.5" fill="#fffbea"/>
    <text x="-7" y="6" font-size="18" font-weight="900" text-anchor="middle" fill="#603e2b">${places[i].name}</text>
    <path d="m40-5 5 5-5 5" stroke="#be8552" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </g>`;
}
// Keep the pins legible even when the two plushes stand side by side.
// The dots remain at the actual coordinates.
function pins(dots: number[][], labels: number[][], active: number) {
  const occupied: number[][] = [];
  return dots
    .map(([x, y], i) => {
      let px = x,
        py = y - 35,
        best = Infinity;
      for (const dist of [36, 56, 78])
        for (const angle of [
          0,
          -0.64,
          0.64,
          -1.28,
          1.28,
          -1.95,
          1.95,
          -2.5,
          2.5,
          Math.PI,
        ]) {
          const u = x + Math.sin(angle) * dist,
            v = y - Math.cos(angle) * dist;
          const clash =
            labels.some(
              ([a, b]) => Math.abs(a - u) < 84 && Math.abs(b - v) < 42,
            ) ||
            occupied.some(([a, b]) => Math.hypot(a - u, b - v) < 49) ||
            dots.some(([a, b]) => Math.hypot(a - u, b - v) < 29);
          const penalty =
            dist +
            Math.abs(angle) * 6 +
            (clash ? 200 : 0) +
            (Math.max(Math.abs(u), Math.abs(v)) > 234 ? 350 : 0);
          if (penalty < best) {
            best = penalty;
            px = u;
            py = v;
          }
        }
      occupied.push([px, py]);
      const selected = i === active;
      const color = selected ? "#f7a12e" : "#62898a";
      return `<g data-pin="${i}" aria-label="${cast[i].name}${selected ? "（操控中）" : ""}" pointer-events="none">
      <path stroke="#fffaf2" stroke-width="8" d="M${x} ${y}L${px} ${py}"/>
      <path stroke="${color}" stroke-width="4" d="M${x} ${y}L${px} ${py}"/>
      <circle cx="${x}" cy="${y}" r="5.3" fill="${color}" stroke="white" stroke-width="2"/>
      <g transform="translate(${px} ${py})">
        <circle cy="3" r="23.5" fill="#6442214d"/>
        <circle r="22" fill="${color}" stroke="#fffdf0" stroke-width="3"/>
        <circle r="18.5" fill="${selected ? "#ffe3a2" : "#fff8ec"}"/>
        <g transform="translate(-17 -17) scale(.85)">${cast[i].portrait}</g>
      </g></g>`;
    })
    .join("");
}
export function islandMap(
  toggle: () => void,
  navigate: (point: Vector3, view?: Vista) => void,
) {
  const button = document.querySelector<HTMLButtonElement>("#map-button")!;
  button.innerHTML = mapIcon + "<span>地圖</span><kbd>Esc</kbd>";
  button.onclick = toggle;
  const panel = document.createElement("dialog");
  panel.id = "island-map";
  panel.setAttribute("aria-labelledby", "map-title");
  panel.innerHTML = `
    <section class="chart">
      <div class="map-heading">${mapIcon}<div><h1 id="map-title">蜜灣島</h1><small>HONEY BAY</small></div></div>
      <button type="button" aria-label="關閉地圖" title="關閉地圖 (Esc)" id="map-close" autofocus>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>
      </button>
      <svg class="compass" viewBox="-40 -55 80 96" aria-hidden="true">
        <text y="-34" text-anchor="middle" fill="#306e70" font-size="16" font-weight="900">N</text>
        <circle r="27" fill="#f9fff570" stroke="#fffce8" stroke-width="2"/>
        <path d="M-36 0 -6-6 0-30 6-6 36 0 6 6 0 30 -6 6Z" fill="#fff9d8"/>
        <path d="M-9 1 0-31 9 1Z" fill="#e46b50"/><path d="M-9 1 0 31 9 1Z" fill="#46828a"/>
        <circle r="4" fill="#fff6db"/>
      </svg>
      <svg class="island-drawing" viewBox="-260 -260 520 520" aria-label="蜜灣島散步地圖" role="group">
        <g aria-hidden="true">${chartArt()}</g>
        <circle id="map-land" r="${radius * units}" fill="transparent"/>
        ${places.map((_, i) => label(i)).join("")}
        <g id="map-pins"></g>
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
  svg.querySelector<SVGCircleElement>("#map-land")!.onclick = (e) => {
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      svg.getScreenCTM()!.inverse(),
    );
    go(new Vector3(point.x / units, 0, point.y / units));
  };
  function draw(points: Vector3[], active: number) {
    const dots = points.map((p) => [p.x * units, p.z * units]);
    const labels = anchors.map(([x, y], i) => {
      const shift =
        [0, 30, -30, 56, -56].find(
          (dy) =>
            !dots.some(
              ([a, b]) => Math.abs(a - x) < 68 && Math.abs(b - y - dy) < 26,
            ),
        ) ?? 0;
      const cy = y + shift;
      svg
        .querySelector('[data-place="' + i + '"]')!
        .setAttribute("transform", "translate(" + x + " " + cy + ")");
      return [x, cy];
    });
    svg.querySelector("#map-pins")!.innerHTML = pins(dots, labels, active);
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
