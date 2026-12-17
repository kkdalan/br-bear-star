import type { GameClock } from "../../environment/clock";
import { timeMarkup } from "../watchDisplay";
import type { CharacterSpec } from "../../characters/friends";
import { cast } from "../../characters/roster";
import { choices, menu, type SnackKind } from "../../food/menu";

import { categories } from "./settings";
import { icon } from "./icons";

// Hidden future pages don't occupy a tab or a shortcut.
export const pages = [
  { id: "characters", label: "角色", title: "選擇夥伴" },
  { id: "bag", label: "背包", title: "我的背包" },
  { id: "map", label: "地圖", title: "小熊的地圖簿" },
  { id: "settings", label: "系統設定", title: "系統設定" },
] as const;
export type Page = (typeof pages)[number]["id"];

const treats: Record<SnackKind, [string, string]> = {
  chicken: ["Fried Chicken", "外皮酥脆，咬一口還能聞到胡椒香。"],
  cake: ["Strawberry Cake", "兩層鬆軟的海綿蛋糕，夾著奶油和草莓。"],
  drink: ["Strawberry Milk", "冰涼的草莓牛奶，散步後慢慢喝最舒服。"],
  donut: ["Donut", "裹著巧克力糖霜，灑上彩色糖針。"],
  taiyaki: ["Taiyaki", "魚尾烤得酥酥脆脆，肚子裡藏著甜餡。"],
  biscuit: ["Paw Cookie", "烤得金黃的小掌印，帶著淡淡的奶油香。"],
};

export type BagItem = SnackKind | "watch";
export function contents(owner: CharacterSpec): BagItem[] {
  return owner.id === "bear" ? ["watch", ...choices] : choices;
}

const watchIcon = `<svg viewBox="0 0 40 40" aria-hidden="true">
  <g transform="rotate(12 20 20)">
    <rect x="13" y=".6" width="14" height="38.8" rx="4" fill="#337e76"/>
    <path d="M15 2v36m10 0V2" stroke="#ffdfaa" stroke-dasharray="1.8 1.2" fill="none"/>
    <g fill="#edb04c" stroke="#ae662c" stroke-width="1.1">
      <circle cx="10" cy="10" r="3.5"/><circle cx="30" cy="10" r="3.5"/>
      <circle cx="20" cy="20" r="13.5"/>
    </g>
    <circle cx="20" cy="20" r="11" fill="#fff8dd"/>
    <path d="M20 20l-5-3m5 3 5-6" fill="none" stroke="#553223" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="20" cy="20" r="1.7" fill="#e47444"/>
  </g>
</svg>`;

export function items(
  page: Page,
  active: number,
  sheets: string[],
  bag: BagItem[],
) {
  switch (page) {
    case "characters":
      return cast.map((spec, i) => ({
        name: spec.name,
        image:
          '<svg viewBox="0 0 40 40" aria-hidden="true">' +
          spec.portrait +
          "</svg>",
        badge: i === active ? '<small class="playing-mark">操控中</small>' : "",
      }));
    case "bag":
      return bag.map((kind) =>
        kind === "watch"
          ? {
              name: "小熊的手錶",
              image: watchIcon,
              badge: "",
            }
          : {
              name: menu[kind].name,
              image: '<canvas aria-hidden="true"></canvas>',
              badge: kind === cast[active].snack.favorite ? icon("heart") : "",
            },
      );
    case "map":
      return sheets.map((name) => ({
        name,
        image: icon("pin"),
        badge: "",
      }));
    case "settings":
      return categories.map(([glyph, name]) => ({
        name,
        image: icon(glyph),
        badge: "",
      }));
  }
}
function caption(title: string, sub: string) {
  return (
    '<div class="profile-name"><small>' +
    sub +
    "</small><h2>" +
    title +
    "</h2></div>"
  );
}

export function watchInfo(clock: GameClock) {
  return (
    caption("小熊的手錶", "Bear’s Watch") +
    '<time class="watch-face" datetime="' +
    clock.display +
    '">' +
    timeMarkup(clock) +
    "</time>"
  );
}

export function characterInfo(spec: CharacterSpec) {
  return (
    caption(spec.name, spec.displayName) +
    '<div class="profile-fact">' +
    icon("shirt") +
    "<div>今天的穿搭<b>" +
    spec.outfit +
    "</b></div></div>" +
    '<div class="profile-fact">' +
    icon("heart") +
    "<div>最愛的點心<b>" +
    menu[spec.snack.favorite].name +
    '</b></div><canvas aria-hidden="true"></canvas></div>'
  );
}

export function snackInfo(kind: SnackKind) {
  const [sub, note] = treats[kind];
  const fans = cast.filter((spec) => spec.snack.favorite === kind);
  return (
    caption(menu[kind].name, sub) +
    "<p>" +
    note +
    "</p>" +
    (fans.length
      ? '<div class="snack-fans">' +
        icon("heart") +
        fans.map((s) => s.name).join("、") +
        "的最愛</div>"
      : "")
  );
}
