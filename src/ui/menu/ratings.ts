import type { CharacterSpec } from "../../characters/friends";
import { icon, paths } from "./icons";

const attributes = [
  ["attack", "攻擊力"],
  ["defense", "防禦力"],
  ["speed", "速度"],
  ["intelligence", "智力"],
  ["luck", "運氣"],
  ["immunity", "免疫力"],
] as const;

export function characterRatings(values: CharacterSpec["ratings"]) {
  // Keep the axes in the same clockwise order as the legend below.
  const point = (i: number, radius: number) => {
    const a = (2 * Math.PI * i) / attributes.length;
    return [radius * Math.sin(a), -radius * Math.cos(a)].map(
      (v) => +v.toFixed(2),
    );
  };
  const polygon = (r: number) =>
    attributes.map((_, i) => point(i, r)).join(" ");
  const points = attributes.map(([key], i) => point(i, values[key] * 0.68));
  const grid = [68, 51, 34, 17]
    .map((r) => `<polygon points="${polygon(r)}"/>`)
    .join("");
  const axes = attributes
    .map((_, i) => `<path d="M0 0L${point(i, 68)}"/>`)
    .join("");
  const pins = attributes
    .map(([key], i) => {
      const [x, y] = points[i],
        [cx, cy] = point(i, 86);
      return `<g data-stat="${key}"><circle cx="${x}" cy="${y}" r="3.7"/>
      <g transform="translate(${cx - 12} ${cy - 12})" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</g></g>`;
    })
    .join("");
  const rows = attributes
    .map(
      ([key, label]) =>
        `<div data-stat="${key}"${key === "immunity" ? ' title="數值越高，越不容易中毒。抵抗中毒機率為 ' + values.immunity + '%。"' : ""}><dt>${icon(key)}${label}</dt><dd>${values[key]}</dd></div>`,
    )
    .join("");
  return `<h2>基礎能力</h2>
    <svg aria-hidden="true" class="radar" viewBox="-100 -100 200 200">
      <polygon class="radar-fill" points="${points.join(" ")}"/>
      <g class="radar-grid">${grid}${axes}</g>
      ${pins}
    </svg>
    <dl>${rows}</dl>`;
}
