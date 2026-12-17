import { destinations } from "../../world/journeys/destinations";
import type { GameClock } from "../../environment/clock";
import type { BagItem } from "../../items/types";
import type { CharacterSpec } from "../../characters/friends";
import { cast } from "../../characters/roster";
import { menu } from "../../food/menu";

import { categories } from "./settings";
import { icon } from "./icons";

// Hidden future pages don't occupy a tab or a shortcut.
export const pages = [
  { id: "characters", label: "角色", title: "選擇夥伴" },
  { id: "bag", label: "背包", title: "我的背包" },
  { id: "travel", label: "旅行", title: "選擇目的地" },
  { id: "map", label: "地圖", title: "小熊的地圖簿" },
  { id: "settings", label: "系統設定", title: "系統設定" },
] as const;
export type Page = (typeof pages)[number]["id"];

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
      return bag.map(({ name, icon: picture }) => ({
        name,
        image:
          "svg" in picture
            ? picture.svg
            : '<canvas aria-hidden="true"></canvas>',
        badge:
          "snack" in picture && picture.snack === cast[active].snack.favorite
            ? icon("heart")
            : "",
      }));
    case "travel":
      return destinations.map((d) => ({
        name: d.name,
        image: icon("pin"),
        badge: "",
      }));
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

export function itemInfo(item: BagItem, clock: GameClock) {
  const favorite = "snack" in item.icon ? item.icon.snack : undefined;
  const fans = cast.filter((spec) => spec.snack.favorite === favorite);
  return (
    caption(item.name, item.subtitle) +
    (item.description ? "<p>" + item.description + "</p>" : "") +
    (item.readout?.(clock) ?? "") +
    (fans.length
      ? '<div class="snack-fans">' +
        icon("heart") +
        fans.map((s) => s.name).join("、") +
        "的最愛</div>"
      : "")
  );
}
