import { portalMenu } from "./portalMenu";
import type { PortalStop } from "../../world/journeys/portal";
import { contents, initialItem } from "../../items/inventory";
import type { BagItem } from "../../items/types";
import type { GameClock } from "../../environment/clock";
import type { WebGLRenderer } from "three";
import type { Actor } from "../../characters/controller";
import { cast } from "../../characters/roster";
import { choices, type SnackKind } from "../../food/menu";
import type { islandMap } from "../map";
import { foodPreviews, modelPreviews } from "../foodPreviews";
import {
  characterInfo,
  items,
  pages,
  sections,
  sectionOf,
  itemInfo,
  type Page,
} from "./pages";
import { icon } from "./icons";
import { categories, menuSettings } from "./settings";
import { displayRig, showcase } from "./showcase";
import "./menu.css";

import { destinations } from "../../world/journeys/destinations";
const photos = import.meta.glob<string>("./postcards/*.jpg", {
  eager: true,
  import: "default",
});
interface GameActions {
  placeDoor: () => void;
  travel: (index: number) => void;
  teleport: (stop: PortalStop) => void;
  clock: GameClock;
  actors: Actor[];
  renderer: WebGLRenderer;
  map: ReturnType<typeof islandMap>;
  active: () => number;
  selectActor: (index: number) => void;
  offerSnack: (kind: SnackKind) => void;
  stopInput: () => void;
  resize: () => void;
  refreshKeys: () => void;
}

function hints(entries: string[][]) {
  return entries
    .map(([key, action]) => "<span><kbd>" + key + "</kbd>" + action + "</span>")
    .join("");
}
export function gameMenu(game: GameActions) {
  const door = portalMenu(game.teleport);
  function openDoor() {
    if (dialog.open || door.open) return;
    game.stopInput();
    const i = game.active();
    models[i].wardrobe.set(game.actors[i].model.wardrobe.current);
    door.show(models[i]);
  }
  const trigger = document.querySelector<HTMLButtonElement>("#menu-button")!;
  trigger.innerHTML = icon("menu");
  const dialog = document.createElement("dialog");
  dialog.id = "game-menu";
  dialog.setAttribute("aria-label", "遊戲選單");
  dialog.innerHTML = `
    <div class="menu-bar">
      <div class="page-tabs" role="tablist" aria-label="遊戲分頁">
        <kbd>Q</kbd>
        ${pages.map((p) => '<button type="button" role="tab" aria-controls="menu-page" id="tab-' + p.id + '">' + icon(p.id) + p.label + "</button>").join("")}
        <kbd>E</kbd>
      </div>
      <button type="button" class="menu-close" aria-label="關閉遊戲選單">${icon("close")}</button>
    </div>
    <div id="menu-page" role="tabpanel">
      <div class="menu-side">
        <div class="side-heading"><h2></h2><span></span></div>
        <div class="bag-sections" role="group" aria-label="行李分類">
          ${sections.map(({ name, glyph }) => '<button type="button">' + icon(glyph) + name + "</button>").join("")}
        </div>
        <div class="menu-list" role="group"></div>
      </div>
      <div class="menu-empty paper" role="status"></div>
      <div class="showcase">
        <i></i><i></i><i></i>
        <canvas aria-label="3D 展示，拖曳旋轉、滾輪縮放"></canvas>
        <button class="pose-reset" aria-label="展示回正" title="展示回正 (C)">${icon("rotate")}</button>
      </div>
      <div class="travel-photo"><img alt=""/></div>
      <div class="profile paper">
        <div class="profile-text"></div>
        <button class="menu-cta"></button>
      </div>
      <div class="menu-map"></div>
      <div class="menu-settings paper"></div>
    </div>
    <div class="menu-hints"><div></div><div></div></div>`;
  document.body.append(dialog);
  const find = <T extends HTMLElement = HTMLElement>(selector: string) =>
    dialog.querySelector<T>(selector)!;
  const tabs = Array.from(
    dialog.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
  );
  const body = find("#menu-page");
  const list = find(".menu-list"),
    settingsHost = find(".menu-settings");
  const primary = find<HTMLButtonElement>(".menu-cta");
  const text = find(".profile-text");
  const settings = menuSettings(game.resize, game.refreshKeys);
  const models = game.actors.map((a) => displayRig(a.model));
  let viewer: ReturnType<typeof showcase> | undefined;
  let detachMap: (() => void) | undefined;
  let tab = 0,
    page: Page = "characters",
    cursor = 0;
  let rows: HTMLButtonElement[] = [];
  const filters = Array.from(
    dialog.querySelectorAll<HTMLButtonElement>(".bag-sections button"),
  );
  let inventory: BagItem[] = [];
  let section = 0;
  let bag: BagItem[] = [];
  let useItem: (() => void) | undefined;
  let thumbnails: HTMLCanvasElement[] | undefined;
  const icons = new Map<string, HTMLCanvasElement>();
  function thumbnail(canvas: HTMLCanvasElement, kind: SnackKind) {
    if (!thumbnails) {
      thumbnails = choices.map(() => document.createElement("canvas"));
      foodPreviews(game.renderer, thumbnails);
    }
    const src = thumbnails[choices.indexOf(kind)];
    canvas.width = src.width;
    canvas.height = src.height;
    canvas.getContext("2d")!.drawImage(src, 0, 0);
  }
  function leavePage() {
    detachMap?.();
    detachMap = undefined;
    viewer?.clear();
  }
  function close() {
    leavePage();
    window.removeEventListener("keydown", navigate, true);
    dialog.close();
    document.body.classList.remove("in-menu");
    trigger.blur();
  }
  function confirm() {
    if (page === "settings") {
      settings.confirm(settingsHost, cursor);
      return;
    }
    if (!rows.length || page === "map" || primary.disabled) return;
    close();
    if (page === "travel") game.travel(cursor);
    else if (page === "bag") useItem?.();
    else if (cursor !== game.active()) game.selectActor(cursor);
  }
  function preview() {
    const active = game.active(),
      spec = cast[active];
    if (page === "travel") {
      const d = destinations[cursor];
      const post = find<HTMLImageElement>(".travel-photo img");
      const url = photos["./postcards/" + d.id + ".jpg"];
      if (url) post.src = url;
      post.alt = d.name;
      text.innerHTML =
        '<div class="profile-name"><small>' +
        d.subtitle +
        "</small><h2>" +
        d.name +
        "</h2></div><p>" +
        d.note +
        "</p>";
      primary.disabled = false;
      primary.innerHTML = "出發" + icon("arrow");
      return;
    }
    viewer ??= showcase(find<HTMLCanvasElement>(".showcase canvas"));
    primary.disabled = false;
    let action;
    if (page === "characters") {
      const subject = cast[cursor];
      const wardrobe = game.actors[cursor].model.wardrobe;
      models[cursor].wardrobe.set(wardrobe.current);
      viewer.preview(models[cursor]);
      text.innerHTML = characterInfo(subject, wardrobe.outfit);
      thumbnail(text.querySelector("canvas")!, subject.snack.favorite);
      action = cursor === active ? "繼續散步" : "切換角色";
    } else {
      const item = bag[cursor];
      const wardrobe = game.actors[active].model.wardrobe;
      if (item.wear?.slot === "body") {
        const mannequin = models[active];
        mannequin.wardrobe.set({ body: item.wear.id });
        viewer.preview(mannequin);
      } else viewer.preview(item.preview(game.clock));
      text.innerHTML = itemInfo(item, game.clock);
      const command = item.action({
        wardrobe,
        openDoor: game.placeDoor,
        owner: spec,
        clock: game.clock,
        airborne: game.actors[active].airborne || game.actors[active].afloat,
        offerSnack: game.offerSnack,
      });
      useItem = command.use;
      primary.disabled = !useItem;
      action = command.label;
    }
    primary.innerHTML = action + (primary.disabled ? "" : icon("arrow"));
    viewer.tick(0);
  }
  function focus(index: number) {
    if (!rows.length) return;
    cursor = (index + rows.length) % rows.length;
    rows.forEach((row, i) => {
      row.setAttribute("aria-pressed", String(i === cursor));
      row.tabIndex = i === cursor ? 0 : -1;
    });
    const current = rows[cursor];
    current.focus({ preventScroll: true });
    current.scrollIntoView({ block: "nearest", inline: "center" });
    const count = (n: number) => String(n).padStart(2, "0");
    find(".side-heading span").textContent =
      count(cursor + 1) + " / " + count(rows.length);
    if (page === "characters" || page === "bag" || page === "travel") preview();
    if (page === "settings") settings.render(settingsHost, cursor);
    if (page === "map") game.map.turn(cursor);
    const tips =
      page === "travel"
        ? icon("pin") + "只有目前操控的夥伴會出發"
        : page === "map"
          ? icon("pin") + "第一次到訪新地區，小熊就會添一頁地圖"
          : page === "settings"
            ? categories[cursor][2] === "sound"
              ? hints([
                  ["Enter", "切換項目"],
                  ["← →", "調整音量"],
                ])
              : categories[cursor][2] !== "guide"
                ? hints([["← →", "調整設定"]])
                : icon("keys") + "目前的操作方式"
            : icon("mouse") + "拖曳旋轉　滾輪縮放" + hints([["C", "回正"]]);
    find(".menu-hints > div").innerHTML = tips;
    const keys = page === "bag" ? [["← →", "分類"]] : [];
    keys.push(["↑ ↓", "選擇"]);
    if (page === "characters" || page === "bag" || page === "travel")
      keys.push(["Enter", "確認"]);
    keys.push(["Esc", "返回"], ["Tab", "關閉"]);
    find(".menu-hints > div:last-child").innerHTML = hints(keys);
  }
  function changeTab(index: number) {
    leavePage();
    tab = (index + pages.length) % pages.length;
    const info = pages[tab];
    page = info.id;
    dialog.dataset.page = page;
    body.setAttribute("aria-labelledby", tabs[tab].id);
    tabs.forEach((el, i) => {
      el.setAttribute("aria-selected", String(i === tab));
      el.tabIndex = i === tab ? 0 : -1;
    });
    find(".side-heading h2").textContent = info.title;
    list.setAttribute("aria-label", info.title);
    if (page === "bag") {
      const owner = cast[game.active()];
      inventory = contents(owner);
      const first = inventory[initialItem(owner, inventory)];
      return selectSection(first ? sectionOf(first) : 0);
    }
    renderList();
  }
  function selectSection(index: number) {
    section = (index + sections.length) % sections.length;
    filters.forEach((button, i) =>
      button.setAttribute("aria-pressed", String(i === section)),
    );
    bag = inventory.filter((item) => sectionOf(item) === section);
    list.setAttribute("aria-label", sections[section].name);
    renderList();
  }
  function renderList() {
    useItem = undefined;
    list.scrollLeft = list.scrollTop = 0;
    list.innerHTML = items(page, game.active(), game.map.names(), bag)
      .map(
        ({ name, image, badge }) =>
          '<button class="menu-row"><span class="item-icon">' +
          image +
          "</span><span>" +
          name +
          "</span>" +
          badge +
          icon("characters") +
          "</button>",
      )
      .join("");
    rows = Array.from(list.querySelectorAll<HTMLButtonElement>("button"));
    if (page === "bag") {
      const missing = bag.flatMap((item) =>
        "model" in item.icon && !icons.has(item.id)
          ? [{ id: item.id, build: item.icon.model }]
          : [],
      );
      if (missing.length) {
        const canvases = missing.map(() => document.createElement("canvas"));
        modelPreviews(
          game.renderer,
          canvases,
          missing.map((m) => m.build),
        );
        missing.forEach(({ id }, i) => icons.set(id, canvases[i]));
      }
    }
    rows.forEach((btn, i) => {
      btn.onclick = () => {
        if (i !== cursor) focus(i);
        else if (page === "characters" || page === "bag" || page === "travel")
          confirm();
      };
      const item = bag[i];
      if (page !== "bag") return;
      if (
        item.wear &&
        game.actors[game.active()].model.wardrobe.wearing(item.wear)
      ) {
        btn.classList.add("equipped");
        btn.title = "穿戴中";
      }
      if ("snack" in item.icon)
        thumbnail(btn.querySelector("canvas")!, item.icon.snack);
      if ("model" in item.icon)
        btn.querySelector("canvas")!.replaceWith(icons.get(item.id)!);
    });
    dialog.toggleAttribute("data-empty", !rows.length);
    const empty = find(".menu-empty");
    empty.replaceChildren();
    if (!rows.length) {
      viewer?.clear();
      text.replaceChildren();
      primary.disabled = true;
      primary.textContent = "";
      const quest = page === "quests";
      const { name, glyph } = sections[section];
      empty.innerHTML =
        icon(quest ? "quests" : glyph) +
        "<h2>目前沒有" +
        (quest ? "任務" : name) +
        "</h2>";
      find(".side-heading span").textContent = "00 / 00";
      find(".menu-hints > div").innerHTML = quest
        ? ""
        : hints([["← →", "切換分類"]]);
      find(".menu-hints > div:last-child").innerHTML = hints([
        ["Q / E", "分頁"],
        ["Esc", "返回"],
        ["Tab", "關閉"],
      ]);
      (quest ? tabs[tab] : filters[section]).focus({ preventScroll: true });
      return;
    }
    if (page === "map")
      detachMap = game.map.embed(
        find(".menu-map"),
        game.actors.map((a) => a.mapPosition),
        game.active(),
      );
    let initial = 0;
    if (page === "characters") initial = game.active();
    if (page === "bag") initial = initialItem(cast[game.active()], bag);
    focus(initial);
  }
  function show(first: Page = "characters") {
    if (dialog.open || door.open) return;
    game.stopInput();
    document.body.classList.add("in-menu");
    dialog.showModal();
    window.addEventListener("keydown", navigate, true);
    changeTab(pages.findIndex((p) => p.id === first));
  }
  trigger.onclick = () => show();
  tabs.forEach((btn, i) => (btn.onclick = () => changeTab(i)));
  filters.forEach((button, i) => (button.onclick = () => selectSection(i)));
  primary.onclick = confirm;
  find(".pose-reset").onclick = () => viewer?.reset();
  find(".menu-close").onclick = close;
  dialog.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  function navigate(e: KeyboardEvent) {
    e.stopPropagation();
    if (e.metaKey || e.altKey || e.ctrlKey) return;
    const key = e.code;
    if (
      ![
        "Tab",
        "Escape",
        "KeyQ",
        "KeyE",
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "Enter",
        "Space",
        "KeyC",
        "Equal",
        "Minus",
      ].includes(key)
    )
      return;
    e.preventDefault();
    if (e.repeat && !key.startsWith("Arrow")) return;
    if (key === "Tab" || key === "Escape") return close();
    if (key === "KeyQ" || key === "KeyE")
      return changeTab(tab + (key === "KeyQ" ? -1 : 1));
    if (key === "ArrowDown" || key === "ArrowUp")
      return focus(cursor + (key === "ArrowUp" ? -1 : 1));
    if (key === "Enter" || key === "Space") return confirm();
    if (key === "ArrowLeft" || key === "ArrowRight") {
      const dir = key === "ArrowLeft" ? -1 : 1;
      if (page === "settings") settings.change(settingsHost, cursor, dir);
      else if (page === "bag") selectSection(section + dir);
      else if (page === "map") focus(cursor + dir);
      else viewer?.rotate(dir);
    }
    if (key === "KeyC") viewer?.reset();
    if (key === "Equal" || key === "Minus")
      viewer?.magnify(key === "Equal" ? 1.15 : 1 / 1.15);
  }
  return {
    show,
    openDoor,
    get open() {
      return dialog.open || door.open;
    },
    tick: (dt: number) => (door.open ? door.tick(dt) : viewer?.tick(dt)),
  };
}
