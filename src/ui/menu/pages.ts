import type { CharacterSpec } from "../../characters/friends";
import { cast } from "../../characters/roster";
import { choices, menu, type SnackKind } from "../../food/menu";
import { places } from "../../world/layout";
import { categories } from "./settings";
import { icon } from "./icons";

// Hidden future pages don't occupy a tab or a shortcut.
export const pages = [
  { id: "characters", label: "角色", title: "選擇夥伴" },
  { id: "bag", label: "背包", title: "我的點心" },
  { id: "map", label: "地圖", title: "散步地點" },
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

export function items(page: Page, active: number) {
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
      return choices.map((kind) => ({
        name: menu[kind].name,
        image: '<canvas aria-hidden="true"></canvas>',
        badge: kind === cast[active].snack.favorite ? icon("heart") : "",
      }));
    case "map":
      return places.map((place) => ({
        name: place.name,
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
