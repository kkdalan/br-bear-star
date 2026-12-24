import { stick } from "../../input/pad";
import { audio } from "../../audio/gameAudio";
import { showAlbum } from "./mapleAlbum";
import { questList, trackQuest } from "../../world/quests";
import { chapterPage, direction, recognized } from "../../world/chapter";
import { capacity, rangedFor } from "../../combat/ranged/catalog";
import { coinAmount } from "../coin";
import { profileVitals } from "../vitals";
import { profileSpells } from "../spellBar";
import { energyFor } from "../../characters/vitals";
import { portalMenu } from "./portalMenu";
import type { PortalStop } from "../../world/journeys/portal";
import { catStyle } from "../../items/garments";
import { contents, initialItem } from "../../items/inventory";
import type { BagItem, ItemAction } from "../../items/types";
import type { GameClock } from "../../environment/clock";
import type { WebGLRenderer } from "three";
import type { Actor } from "../../characters/controller";
import { cast } from "../../characters/roster";
import { choices, type SnackKind } from "../../food/menu";
import { routeHint } from "../atlas/navigation";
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
import { characterRatings } from "./ratings";
import "./menu.css";
import "./characters.css";

import { destinations } from "../../world/journeys/destinations";
const photos = import.meta.glob<string>("./postcards/*.jpg", {
  eager: true,
  import: "default",
});
interface GameActions {
  save: () => boolean;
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
        <kbd>L1</kbd>
        ${pages.map((p) => '<button type="button" role="tab" aria-controls="menu-page" id="tab-' + p.id + '">' + icon(p.id) + p.label + "</button>").join("")}
        <kbd>R1</kbd>
      </div>
      <span class="menu-return"><kbd>Tab</kbd> 返回</span>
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
        <button type="button" class="character-step previous" aria-label="上一位角色">${icon("chevron")}</button>
        <button type="button" class="character-step next" aria-label="下一位角色">${icon("chevron")}</button>
        <button class="pose-reset" aria-label="展示回正" title="展示回正 (C)">${icon("rotate")}</button>
      </div>
      <div class="travel-photo"><img alt=""/></div>
      <div class="profile paper">
        <div class="profile-text"></div>
        <button class="menu-cta"></button>
      </div>
      <section class="ratings paper" aria-label="基礎能力"></section>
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
  const stage = find(".showcase");
  const profile = find(".profile");
  const text = find(".profile-text");
  const settings = menuSettings(game.resize, game.refreshKeys, game.save);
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
  let itemAction: ItemAction | undefined;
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
  function close(run?: () => void) {
    leavePage();
    window.removeEventListener("keydown", navigate, true);
    dialog.close();
    document.body.classList.remove("in-menu");
    trigger.blur();
    run?.();
  }
  let turnPhoto: ReturnType<typeof showAlbum>;
  function showQuest() {
    const task = questList()[cursor];
    const { x, z } = game.actors[game.active()].pos;
    const { stage, done, active, id, accepted } = task;
    const card = find(".menu-empty");
    card.innerHTML =
      !id && !done
        ? chapterPage(x, z)
        : `<article class="chapter-page"><b>${id ? "支線任務" : "主線任務"}　·　${done ? "已完成" : accepted ? "已接取" : "可接取"}</b>
      <h2>${stage.title}</h2><p>${stage.text}</p>
      <div class="chapter-goal">${stage.goal}</div>
      ${done ? "" : "<small>" + direction(x, z, stage) + "</small>"}</article>`;
    turnPhoto = showAlbum(find(".menu-empty .chapter-page"), stage);
    primary.disabled = done || active;
    primary.textContent = done
      ? "已完成"
      : active
        ? "追蹤中"
        : accepted
          ? "追蹤任務"
          : "接取並追蹤";
    card.append(primary);
    card.scrollTop = 0;
  }
  function confirm() {
    if (page === "settings") {
      settings.confirm(settingsHost, cursor);
      return;
    }
    if (primary.disabled) return;
    if (page === "quests") {
      trackQuest(questList()[cursor].id);
      game.save();
      audio.select();
      renderList();
      return;
    }
    if (page === "characters") {
      game.selectActor(cursor);
      preview();
      return;
    }
    if (!rows.length || page === "map") return;
    if (page === "travel") return close(() => game.travel(cursor));
    if (page === "bag" && itemAction?.use) {
      if (itemAction.inWorld) return close(itemAction.use);
      const item = bag[cursor];
      const wardrobe = game.actors[game.active()].model.wardrobe;
      const wasEquipped = item.wear && wardrobe.wearing(item.wear);
      itemAction.use();
      if (item.wear && wardrobe.wearing(item.wear) !== wasEquipped)
        audio.equip(!wasEquipped);
      else if (item.id === "watch") audio.equip(game.clock.pinned);
      if (item.supply) {
        const qty = game.actors[game.active()].supplies.count(item.supply);
        const badge = rows[cursor].querySelector(".supply-count")!;
        badge.textContent = "×" + qty;
        badge.classList.toggle("empty", !qty);
      }
      rows.forEach((row, i) => {
        const part = bag[i].wear;
        const equipped =
          !!part && game.actors[game.active()].model.wardrobe.wearing(part);
        row.classList.toggle("equipped", equipped);
        if (!row.classList.contains("age-locked"))
          row.title = equipped ? "穿戴中" : "";
      });
      preview(item.id === "timeMachine");
    }
  }
  function preview(showChange = false) {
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
      primary.disabled = game.actors[active].sleeping;
      primary.innerHTML = primary.disabled
        ? "請先按休息鍵起床"
        : "出發" + icon("arrow");
      return;
    }
    viewer ??= showcase(find<HTMLCanvasElement>(".showcase canvas"));
    primary.disabled = false;
    let action;
    if (page === "characters") {
      const subject = cast[cursor];
      const actor = game.actors[cursor];
      const wardrobe = actor.model.wardrobe;
      actor.wallet.apply(models[cursor]);
      models[cursor].wardrobe.set(wardrobe.current);
      viewer.preview(models[cursor], "character");
      text.innerHTML = characterInfo(subject, wardrobe.outfit);
      const heading = text.querySelector(".profile-name")!;
      heading.querySelector("h2")!.textContent = actor.name;
      heading.classList.toggle("long-name", Array.from(actor.name).length > 6);
      heading.insertAdjacentHTML("afterend", profileVitals(actor.vitals));
      text
        .querySelector(".gauges")!
        .after(
          profileSpells(actor.combat.wand.known),
          coinAmount(actor.wallet.coins),
        );
      find(".ratings").innerHTML = characterRatings(actor.ratings);
      if (recognized())
        text.insertAdjacentHTML(
          "beforeend",
          '<div class="honor-badge">✦　星冠勇者</div>',
        );
      primary.disabled = cursor === active;
      action = primary.disabled ? "使用中" : "切換角色";
    } else {
      const item = bag[cursor];
      const wardrobe = game.actors[active].model.wardrobe;
      if (rows[cursor].classList.contains("age-locked")) {
        const mannequin = models[active];
        game.actors[active].wallet.apply(mannequin);
        mannequin.wardrobe.set(wardrobe.current);
        viewer.preview(mannequin);
        text.innerHTML = itemInfo(item, game.clock, game.actors);
        itemAction = undefined;
        primary.disabled = true;
        primary.textContent = "長大後才能穿";
        viewer.tick(0);
        return;
      }
      if (showChange) {
        models[active].wardrobe.set(wardrobe.current);
        viewer.preview(models[active]);
      } else if (item.wear?.slot === "body") {
        const mannequin = models[active];
        game.actors[active].wallet.apply(mannequin);
        mannequin.wardrobe.set({
          grown: wardrobe.current.grown,
          body: item.wear.id,
        });
        viewer.preview(mannequin);
      } else
        viewer.preview(
          item.preview(game.clock),
          item.wear?.slot === "hand" ? "weapon" : "item",
        );
      text.innerHTML = itemInfo(item, game.clock, game.actors);
      if (item.id === "timeMachine") {
        text.querySelector(".profile-name small")!.textContent =
          game.actors[active].name +
          " · " +
          (wardrobe.current.grown ? "長大版" : "幼年版");
      }
      const { supplies, vitals } = game.actors[active];
      const ranged = item.wear?.slot === "hand" && rangedFor(item.wear.id);
      if (ranged) {
        const ammo = document.createElement("div");
        ammo.className = "meal-benefit";
        ammo.textContent =
          ranged.label +
          " ×" +
          supplies.count(ranged.ammo) +
          "/" +
          capacity(ranged) +
          "　·　武器屋補充";
        text.append(ammo);
      }
      if (item.restores)
        text.insertAdjacentHTML(
          "beforeend",
          profileVitals(vitals, item.restores),
        );
      if ("snack" in item.icon) {
        const energy = energyFor(item.icon.snack, spec.snack.favorite);
        text.insertAdjacentHTML(
          "beforeend",
          profileVitals(vitals, "sp") +
            '<div class="meal-benefit">體力 +' +
            energy +
            " SP</div>",
        );
      }
      itemAction =
        item.supply && !supplies.count(item.supply)
          ? { label: "已用完", use: undefined }
          : item.action({
              vitals,
              supplies,
              wardrobe,
              switchAge(grown) {
                for (const actor of game.actors)
                  actor.model.wardrobe.setGrown(grown);
              },
              openDoor: game.placeDoor,
              owner: { ...spec, name: game.actors[active].name },
              clock: game.clock,
              airborne:
                game.actors[active].airborne || game.actors[active].afloat,
              offerSnack: game.offerSnack,
            });
      if (game.actors[active].sleeping && itemAction.inWorld)
        itemAction = { label: "請先按休息鍵起床" };
      primary.disabled = !itemAction.use;
      action = itemAction.label;
    }
    primary.textContent = action;
    if (!primary.disabled)
      primary.insertAdjacentHTML("beforeend", icon("arrow"));
    viewer.tick(0);
  }
  function focus(index: number) {
    if (page === "characters") {
      const count = game.actors.length;
      cursor = (index + count) % count;
      preview();
      return;
    }
    if (!rows.length) return;
    cursor = (index + rows.length) % rows.length;
    const current = rows[cursor];
    if (current.getAttribute("aria-pressed") === "false") {
      if (current.hasAttribute("data-wear")) audio.menuSelection();
      else audio.tap();
    }
    rows.forEach((row, i) => {
      row.setAttribute("aria-pressed", String(i === cursor));
      row.tabIndex = i === cursor ? 0 : -1;
    });
    current.focus({ preventScroll: true });
    current.scrollIntoView({ block: "nearest", inline: "center" });
    const count = (n: number) => String(n).padStart(2, "0");
    find(".side-heading span").textContent =
      count(cursor + 1) + " / " + count(rows.length);
    if (page === "bag" || page === "travel") preview();
    if (page === "settings") settings.render(settingsHost, cursor);
    if (page === "map") game.map.turn(cursor);
    if (page === "quests") {
      showQuest();
      find(".menu-hints > div").innerHTML = hints(
        turnPhoto
          ? [
              ["↑ ↓", "選擇任務"],
              ["← →", "翻相簿"],
            ]
          : [["↑ ↓", "選擇任務"]],
      );
      find(".menu-hints > div:last-child").innerHTML = hints([
        ["Enter", "追蹤"],
        ["Tab", "返回"],
      ]);
      return;
    }
    const tips =
      page === "travel"
        ? icon("pin") + "只有目前操控的夥伴會出發"
        : page === "map"
          ? hints([
              ["左搖桿", "平移"],
              ["右搖桿 ↑ ↓", "放大／縮小"],
            ])
          : page === "settings"
            ? categories[cursor][2] === "sound"
              ? hints([
                  ["Enter", "切換項目"],
                  ["← →", "調整音量"],
                ])
              : categories[cursor][2] === "exit"
                ? hints([
                    ["✕ / Enter", "確認"],
                    ["○", "取消"],
                  ])
                : categories[cursor][2] !== "guide"
                  ? hints([["← →", "調整設定"]])
                  : icon("keys") + "目前的操作方式"
            : icon("mouse") + "拖曳旋轉　滾輪縮放" + hints([["C", "回正"]]);
    find(".menu-hints > div").innerHTML =
      page === "bag"
        ? icon("mouse") + "拖曳或右搖桿旋轉" + hints([["C / R3", "回正"]])
        : tips;
    const keys = page === "bag" ? [["← →", "分類"]] : [];
    keys.push(["↑ ↓", "選擇"]);
    if (page === "bag" || page === "travel") keys.push(["Enter", "確認"]);
    keys.push(["Tab", "返回"]);
    find(".menu-hints > div:last-child").innerHTML =
      (page === "map" ? routeHint : "") + hints(keys);
  }
  function changeTab(index: number, initial = false) {
    const next = (index + pages.length) % pages.length;
    if (!initial && next !== tab) audio.menuSelection();
    leavePage();
    tab = next;
    const info = pages[tab];
    page = info.id;
    dialog.dataset.page = page;
    body.setAttribute("aria-labelledby", tabs[tab].id);
    tabs.forEach((el, i) => {
      el.setAttribute("aria-selected", String(i === tab));
      el.tabIndex = i === tab ? 0 : -1;
    });
    // The character tab browses the live model directly. Only the other tabs use a list.
    if (page === "characters") {
      list.replaceChildren();
      rows = [];
      dialog.removeAttribute("data-empty");
      stage.append(primary);
      find(".menu-hints > div").innerHTML =
        icon("mouse") + "拖曳旋轉　滾輪縮放" + hints([["C", "回正"]]);
      find(".menu-hints > div:last-child").innerHTML = hints([
        ["← →", "選擇角色"],
        ["Enter", "切換角色"],
        ["Tab", "返回"],
      ]);
      tabs[tab].focus({ preventScroll: true });
      focus(game.active());
      return;
    }
    profile.append(primary);
    const title =
      page === "map"
        ? game.actors[game.active()].name + "的地圖簿"
        : info.title;
    find(".side-heading h2").textContent = title;
    list.setAttribute("aria-label", title);
    if (page === "bag") {
      const owner = cast[game.active()];
      inventory = contents(owner).filter(
        (item) =>
          !item.wear || game.actors[game.active()].wallet.count(item.id) > 0,
      );
      return selectSection(0, true);
    }
    renderList();
  }
  function selectSection(index: number, initial = false) {
    const next = (index + sections.length) % sections.length;
    // Category changes own their sound, even when the new list has no focusable items.
    if (!initial && next !== section) audio.menuSelection();
    section = next;
    filters.forEach((button, i) =>
      button.setAttribute("aria-pressed", String(i === section)),
    );
    bag = inventory.filter((item) => sectionOf(item) === section);
    list.setAttribute("aria-label", sections[section].name);
    renderList();
  }
  function renderList() {
    itemAction = undefined;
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
        else if (
          page === "bag" ||
          page === "travel" ||
          (page === "settings" && categories[i][2] === "exit")
        )
          confirm();
      };
      const item = bag[i];
      if (page !== "bag") return;
      const buyer = game.actors[game.active()];
      if (item.wear || item.category === "accessory") btn.dataset.wear = "";
      if (item.supply || (item.wear && buyer.wallet.count(item.id) > 1)) {
        const qty = item.supply
          ? buyer.supplies.count(item.supply)
          : buyer.wallet.count(item.id);
        const badge = document.createElement("span");
        badge.className = "supply-count" + (!qty ? " empty" : "");
        badge.textContent = "×" + qty;
        btn.lastElementChild!.before(badge);
      }
      if (
        item.wear &&
        game.actors[game.active()].model.wardrobe.wearing(item.wear)
      ) {
        btn.classList.add("equipped");
        btn.title = "穿戴中";
      }
      if (
        catStyle(item.id) &&
        !game.actors[game.active()].model.wardrobe.current.grown
      ) {
        btn.classList.add("age-locked");
        btn.title = "長大後才能穿";
        const note = document.createElement("small");
        note.textContent = btn.title;
        btn.children[1].append(note);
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
      const { name, glyph } = sections[section];
      empty.innerHTML = icon(glyph) + "<h2>目前沒有" + name + "</h2>";
      find(".side-heading span").textContent = "00 / 00";
      find(".menu-hints > div").innerHTML = hints([["← →", "切換分類"]]);
      find(".menu-hints > div:last-child").innerHTML = hints([
        ["L1 / R1", "分頁"],
        ["Tab", "返回"],
      ]);
      filters[section].focus({ preventScroll: true });
      return;
    }
    if (page === "map")
      detachMap = game.map.embed(
        find(".menu-map"),
        game.actors.map((a) => a.mapPosition),
        game.active(),
      );
    let initial = 0;
    if (page === "quests") {
      const tracked = questList().findIndex((q) => q.active);
      if (tracked >= 0) {
        rows[tracked].setAttribute("aria-current", "true");
        initial = tracked;
      }
    }
    if (page === "bag") initial = initialItem(cast[game.active()], bag);
    focus(initial);
  }
  function show(first: Page = "characters") {
    if (dialog.open || door.open) return;
    game.stopInput();
    document.body.classList.add("in-menu");
    dialog.showModal();
    window.addEventListener("keydown", navigate, true);
    changeTab(
      pages.findIndex((p) => p.id === first),
      true,
    );
  }
  trigger.onclick = () => show();
  tabs.forEach((btn, i) => (btn.onclick = () => changeTab(i)));
  filters.forEach((button, i) => (button.onclick = () => selectSection(i)));
  primary.onclick = confirm;
  find(".character-step.previous").onclick = () => focus(cursor - 1);
  find(".character-step.next").onclick = () => focus(cursor + 1);
  find(".pose-reset").onclick = () => viewer?.reset();
  dialog.oncancel = (e) => e.preventDefault();
  function navigate(e: KeyboardEvent) {
    if (settings.confirming) return;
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
    if (key === "Tab") return close();
    if (key === "Escape") return;
    if (key === "KeyQ" || key === "KeyE")
      return changeTab(tab + (key === "KeyQ" ? -1 : 1));
    if (key === "ArrowDown" || key === "ArrowUp")
      return focus(cursor + (key === "ArrowUp" ? -1 : 1));
    if (key === "Enter" || key === "Space") return confirm();
    if (key === "ArrowLeft" || key === "ArrowRight") {
      const dir = key === "ArrowLeft" ? -1 : 1;
      if (page === "settings") settings.change(settingsHost, cursor, dir);
      else if (page === "quests") turnPhoto?.(dir);
      else if (page === "bag") selectSection(section + dir);
      else if (page === "characters" || page === "map") {
        if (page === "characters") audio.tap();
        focus(cursor + dir);
      }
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
    tick(dt: number, controller: Gamepad | null | undefined) {
      if (door.open) return door.tick(dt);
      if (
        page === "bag" &&
        controller?.mapping === "standard" &&
        document.hasFocus() &&
        !document.hidden
      ) {
        const [x, y] = stick(controller, 2);
        viewer?.rotate(x * dt * 3.5, y * dt * 2.5);
      }
      viewer?.tick(dt);
    },
  };
}
