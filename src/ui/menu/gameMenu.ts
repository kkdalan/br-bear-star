import type { GameClock } from "../../environment/clock";
import type { WebGLRenderer } from "three";
import type { Actor } from "../../characters/controller";
import { cast } from "../../characters/roster";
import { choices, menu, type SnackKind } from "../../food/menu";
import type { islandMap } from "../map";
import { foodPreviews } from "../foodPreviews";
import {
  characterInfo,
  contents,
  items,
  pages,
  snackInfo,
  watchInfo,
  type BagItem,
  type Page,
} from "./pages";
import { icon } from "./icons";
import { categories, menuSettings } from "./settings";
import { displayRig, showcase } from "./showcase";
import "./menu.css";

interface GameActions {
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
        <div class="menu-list" role="group"></div>
      </div>
      <div class="showcase">
        <i></i><i></i><i></i>
        <canvas aria-label="3D 展示，拖曳旋轉、滾輪縮放"></canvas>
        <button class="pose-reset" aria-label="展示回正" title="展示回正 (C)">${icon("rotate")}</button>
      </div>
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
  let bag: BagItem[] = [];
  let thumbnails: HTMLCanvasElement[] | undefined;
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
      settings.change(settingsHost, cursor, 1);
      return;
    }
    if (page === "map" || primary.disabled) return;
    close();
    if (page === "bag") {
      const item = bag[cursor];
      if (item === "watch") game.clock.pinned = !game.clock.pinned;
      else game.offerSnack(item);
    } else if (cursor !== game.active()) game.selectActor(cursor);
  }
  function preview() {
    const active = game.active(),
      spec = cast[active];
    viewer ??= showcase(find<HTMLCanvasElement>(".showcase canvas"));
    primary.disabled = false;
    let action;
    if (page === "characters") {
      const subject = cast[cursor];
      viewer.preview(models[cursor]);
      text.innerHTML = characterInfo(subject);
      thumbnail(text.querySelector("canvas")!, subject.snack.favorite);
      action = cursor === active ? "繼續散步" : "切換角色";
    } else {
      const kind = bag[cursor];
      viewer.preview(kind, game.clock.minutes);
      if (kind === "watch") {
        text.innerHTML = watchInfo(game.clock);
        action = game.clock.pinned ? "收起畫面時鐘" : "在畫面顯示時間";
      } else {
        text.innerHTML = snackInfo(kind);
        primary.disabled = game.actors[active].airborne;
        action = primary.disabled
          ? "落地後才能享用"
          : "給" + spec.name + (menu[kind].motion === "sip" ? "喝" : "吃");
      }
    }
    primary.innerHTML = action + (primary.disabled ? "" : icon("arrow"));
    viewer.tick(0);
  }
  function focus(index: number) {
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
    if (page === "characters" || page === "bag") preview();
    if (page === "settings") settings.render(settingsHost, cursor);
    if (page === "map") game.map.turn(cursor);
    const tips =
      page === "map"
        ? icon("pin") + "第一次踏上新島，小熊就會添一頁地圖"
        : page === "settings"
          ? categories[cursor][2] !== "guide"
            ? hints([["← →", "調整設定"]])
            : icon("keys") + "目前的操作方式"
          : icon("mouse") + "拖曳旋轉　滾輪縮放" + hints([["C", "回正"]]);
    find(".menu-hints > div").innerHTML = tips;
    const keys = [["↑ ↓", "選擇"]];
    if (page === "characters" || page === "bag") keys.push(["Enter", "確認"]);
    keys.push(["Esc", "返回"], ["Tab", "關閉"]);
    find(".menu-hints > div:last-child").innerHTML = hints(keys);
  }
  function changeTab(index: number) {
    leavePage();
    tab = (index + pages.length) % pages.length;
    const info = pages[tab];
    list.scrollLeft = list.scrollTop = 0;
    page = info.id;
    dialog.dataset.page = page;
    body.setAttribute("aria-labelledby", tabs[tab].id);
    tabs.forEach((el, i) => {
      el.setAttribute("aria-selected", String(i === tab));
      el.tabIndex = i === tab ? 0 : -1;
    });
    find(".side-heading h2").textContent = info.title;
    list.setAttribute("aria-label", info.title);
    if (page === "bag") bag = contents(cast[game.active()]);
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
    rows.forEach((btn, i) => {
      btn.onclick = () => {
        if (i !== cursor) focus(i);
        else if (page === "characters" || page === "bag") confirm();
      };
      const item = bag[i];
      if (page === "bag" && item !== "watch")
        thumbnail(btn.querySelector("canvas")!, item);
    });
    if (page === "map")
      detachMap = game.map.embed(
        find(".menu-map"),
        game.actors.map((a) => a.pos),
        game.active(),
      );
    let initial = 0;
    if (page === "characters") initial = game.active();
    if (page === "bag" && !bag.includes("watch"))
      initial = bag.indexOf(cast[game.active()].snack.favorite);
    focus(initial);
  }
  function show() {
    if (dialog.open) return;
    game.stopInput();
    document.body.classList.add("in-menu");
    dialog.showModal();
    window.addEventListener("keydown", navigate, true);
    changeTab(0);
  }
  trigger.onclick = show;
  tabs.forEach((btn, i) => (btn.onclick = () => changeTab(i)));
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
      else if (page === "map") focus(cursor + dir);
      else viewer?.rotate(dir);
    }
    if (key === "KeyC") viewer?.reset();
    if (key === "Equal" || key === "Minus")
      viewer?.magnify(key === "Equal" ? 1.15 : 1 / 1.15);
  }
  return {
    show,
    get open() {
      return dialog.open;
    },
    tick: (dt: number) => viewer?.tick(dt),
  };
}
