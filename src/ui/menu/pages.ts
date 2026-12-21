import { questList } from "../../world/quests";
import { destinations } from "../../world/journeys/destinations";
import type { GameClock } from "../../environment/clock";
import type { BagItem, Category } from "../../items/types";
import type { Actor } from "../../characters/controller";
import type { CharacterSpec } from "../../characters/friends";
import { cast } from "../../characters/roster";
import { favoriteName, favoriteSnack } from "../../food/menu";

import { categories } from "./settings";
import { icon } from "./icons";

export const pages = [
  { id: "characters", label: "角色", title: "選擇夥伴" },
  { id: "quests", label: "任務", title: "我的任務" },
  { id: "bag", label: "行李", title: "我的行李" },
  { id: "travel", label: "旅行", title: "選擇目的地" },
  { id: "map", label: "地圖", title: "地圖簿" },
  { id: "settings", label: "設定", title: "設定" },
] as const;
export type Page = (typeof pages)[number]["id"];

export const sections = [
  { name: "服飾", glyph: "shirt" },
  { name: "食物", glyph: "food" },
  { name: "道具", glyph: "tools" },
  { name: "裝備", glyph: "watch" },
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
      return [];
    case "quests":
      return questList().map(({ stage, id, done, active, accepted }) => ({
        name: stage.title,
        image: id ? "支線" : "主線",
        badge: `<small class="quest-state">${done ? "已完成" : active ? "追蹤中" : accepted ? "已接取" : "可接取"}</small>`,
      }));
    case "bag":
      return bag.map(({ name, icon: picture }) => ({
        name,
        image:
          "svg" in picture
            ? picture.svg
            : '<canvas aria-hidden="true"></canvas>',
        badge:
          "snack" in picture &&
          favoriteSnack(picture.snack, cast[active].snack.favorite)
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
    '<div class="profile-name"><svg class="profile-portrait" viewBox="0 0 40 40" aria-hidden="true">' +
    spec.portrait +
    '</svg><h2 aria-live="polite"></h2></div>' +
    '<div class="profile-fact">' +
    icon("shirt") +
    "<div>今天的穿搭</div><b>" +
    outfit +
    "</b></div>" +
    '<div class="profile-fact">' +
    icon("heart") +
    "<div>最愛的食物</div><b>" +
    favoriteName(spec.snack.favorite) +
    "</b></div>"
  );
}

export function itemInfo(item: BagItem, clock: GameClock, actors: Actor[]) {
  const kind = "snack" in item.icon ? item.icon.snack : undefined;
  const fans = kind
    ? actors.filter(({ model }) =>
        favoriteSnack(kind, model.spec.snack.favorite),
      )
    : [];
  // Player names are plain text, even when they contain markup.
  let favorites = "";
  if (fans.length) {
    const label = document.createElement("div");
    label.className = "snack-fans";
    label.innerHTML = icon("heart");
    label.append(fans.map((a) => a.name).join("、") + "的最愛");
    favorites = label.outerHTML;
  }
  return (
    caption(item.name, item.subtitle) +
    (item.description ? "<p>" + item.description + "</p>" : "") +
    (item.readout?.(clock) ?? "") +
    favorites
  );
}
