import { destinations } from "../../world/journeys/destinations";
import type { GameClock } from "../../environment/clock";
import type { BagItem, Category } from "../../items/types";
import type { CharacterSpec } from "../../characters/friends";
import { cast } from "../../characters/roster";
import { menu } from "../../food/menu";

import { categories } from "./settings";
import { icon } from "./icons";

export const pages = [
  { id: "characters", label: "角色", title: "選擇夥伴" },
  { id: "quests", label: "任務", title: "我的任務" },
  { id: "bag", label: "行李", title: "我的行李" },
  { id: "travel", label: "旅行", title: "選擇目的地" },
  { id: "map", label: "地圖", title: "小熊的地圖簿" },
  { id: "settings", label: "設定", title: "設定" },
] as const;
export type Page = (typeof pages)[number]["id"];

export const sections = [
  { name: "裝備", glyph: "watch" },
  { name: "食物", glyph: "food" },
  { name: "道具", glyph: "tools" },
  { name: "服飾", glyph: "shirt" },
] as const;

const sectionFor: Record<Category, (typeof sections)[number]["name"]> = {
  accessory: "裝備",
  food: "食物",
  tool: "道具",
  collectible: "道具",
  clothing: "服飾",
};
export function sectionOf(item: BagItem) {
  return sections.findIndex(({ name }) => name === sectionFor[item.category]);
}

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
    case "quests":
      return [];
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

export function characterInfo(spec: CharacterSpec, outfit = spec.outfit) {
  return (
    caption(spec.name, spec.displayName) +
    '<div class="profile-fact">' +
    icon("shirt") +
    "<div>今天的穿搭<b>" +
    outfit +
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
