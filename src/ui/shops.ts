import type { Orbit } from "../camera/orbit";
import { byBed, type Home } from "../world/buildings/bed";
import type { Mesh } from "three";
import { capacity, ammoPacks, scopeFor } from "../combat/ranged/catalog";
import { ammoModel } from "../items/props";
import "./shops.css";
import { coinAmount } from "./coin";
import type { Scene, WebGLRenderer, PerspectiveCamera, Group } from "three";
import type { Actor } from "../characters/controller";
import {
  facing as face,
  seats,
  shopAt,
  nearClerk,
  type Shop,
} from "../world/buildings/dimensions";
import { bedCamera, indoorView } from "../camera/shops";
import { poseQuilt } from "../animation/sleep";
import { tableSetting, type TableSetting } from "../animation/dining";
import { makeHaircut, cutDuration, cutProgress } from "../animation/haircut";
import {
  seatX,
  seatZ,
  serviceProp,
  type SalonChair,
} from "../world/buildings/furniture";
import { contents } from "../items/inventory";
import { catStyle, defaultOwner } from "../items/garments";
import { modelPreviews } from "./foodPreviews";
import { favoriteBonus } from "../characters/vitals";
import { favoriteDish, mealMotion, type Dish } from "../food/plates";

const dishes = [
  ["蔬菜咖喱飯", "curry", 180, 55],
  ["香烤雞腿飯", "chicken", 240, 80],
  ["草莓甜甜圈", "donut", 95, 30],
  ["冰鮮橙汁", "drink", 65, 20],
] as const;
const coffeeMenu = [
  ["草莓鮮奶油蛋糕", "strawberry", 125, 40],
  ["濃巧克力蛋糕", "cocoa", 135, 45],
  ["抹茶紅豆蛋糕", "matcha", 135, 45],
  ["藍莓乳酪蛋糕", "blueberry", 145, 48],
  ["芒果鮮奶油蛋糕", "mango", 125, 40],
  ["草莓甜甜圈", "donut", 95, 30],
  ["冰美式咖啡", "blackCoffee", 60, 18],
  ["冰拿鐵咖啡", "latte", 85, 28],
  ["珍珠奶茶", "pearls", 90, 30],
  ["草莓歐蕾", "strawberryMilk", 75, 25],
] as const;
const chickenMenu = [
  ["兩塊炸雞（雞腿、雞翅）", "friedChicken", 165, 55],
  ["雞米花", "popcornChicken", 110, 37],
  ["薯條", "fries", 65, 22],
  ["可樂", "cola", 45, 15],
  ["冰檸檬紅茶", "icedTea", 55, 20],
] as const;
export function shopUI(
  renderer: WebGLRenderer,
  scene: Scene,
  orbit: Orbit,
  hero: () => Actor,
  stop: () => void,
  save: () => void,
  tap: () => void,
) {
  const prompt = document.createElement("button"),
    panel = document.createElement("dialog");
  prompt.id = "shop-prompt";
  prompt.hidden = true;
  panel.id = "br-shop";
  document.body.append(prompt, panel);
  const meals = new Map<Dish, TableSetting>();
  let haircut: ReturnType<typeof makeHaircut> | undefined;
  let chair: SalonChair;
  let seatIndex = 0;
  let service:
    | {
        shop: Shop;
        prop: Group;
        seat: (typeof seats)[number];
        time: number;
        meal?: Dish;
        length: number;
      }
    | undefined;
  const occupied = new Map<
    Home,
    {
      actor: Actor;
      cover: Mesh;
      initial: Pick<Orbit, "yaw" | "pitch" | "zoom">;
    }
  >();
  function nearby() {
    const a = hero();
    if (
      a.layer !== "surface" ||
      a.airborne ||
      a.magic ||
      a.sleeping ||
      a.eating.kind ||
      a.combat.busy ||
      a.dodge.busy
    )
      return;
    const shop = shopAt(a.pos.x, a.pos.z);
    if (shop?.kind === "home")
      return byBed(shop, a.pos.x, a.pos.z) ? shop : undefined;
    return shop && nearClerk(shop, a.pos.x, a.pos.z) ? shop : undefined;
  }
  function close() {
    panel.close();
    stop();
  }
  function navigateGoods(code: string) {
    const rows = Array.from(
      panel.querySelectorAll<HTMLElement>("article > div"),
    );
    if (!rows.length) return;
    const current = rows.findIndex((row) =>
      row.contains(document.activeElement),
    );
    const vertical = code === "ArrowUp" || code === "ArrowDown";
    const step = code === "ArrowUp" ? -1 : 1;
    const i = !vertical
      ? current
      : current < 0
        ? step > 0
          ? 0
          : rows.length - 1
        : (current + step + rows.length) % rows.length;
    if (i < 0) return;
    const row = rows[i];
    const sell = vertical
      ? current >= 0 &&
        document.activeElement ===
          rows[current].querySelector("button:not(:last-child)")
      : code === "ArrowLeft";
    const button =
      row.querySelector<HTMLButtonElement>(
        sell ? "button:not(:last-child)" : "button:last-child",
      ) ?? row.querySelector("button");
    // A full pack or unaffordable purchase stays readable without switching to a sale.
    const target = button && !button.disabled ? button : row;
    target.focus({ preventScroll: true });
    row.scrollIntoView({ block: "nearest" });
  }
  panel.onkeydown = (e) => {
    e.stopPropagation();
    if (panel.dataset.shop === "weapon" && e.code.startsWith("Arrow")) {
      e.preventDefault();
      navigateGoods(e.code);
      return;
    }
    if (["Escape", "KeyF"].includes(e.code)) {
      e.preventDefault();
      close();
    }
  };
  function serve(shop: Shop, meal?: Dish, energy?: number) {
    const a = hero();
    close();
    a.sitting = true;
    const seat = meal ? seats[seatIndex] : { x: seatX, z: seatZ, direction: 1 };
    a.model.root.rotation.y = face(shop) * seat.direction > 0 ? 0 : Math.PI;
    const table = meal ? (meals.get(meal) ?? tableSetting(meal)) : undefined;
    if (meal && table) meals.set(meal, table);
    const prop = table?.root ?? (haircut ??= makeHaircut()).root;
    scene.add(prop);
    service = { shop, seat, meal, prop, time: 0, length: a.wallet.length };
    if (meal) {
      a.diningEnergy = energy;
      a.eating.start(mealMotion(meal), a.model.root.rotation.y, table);
    } else {
      chair = scene.getObjectByName("salon-chair") as SalonChair;
      haircut!.start(a.model);
    }
  }
  function openShop() {
    if (hero().bed) {
      stop();
      hero().cycleRest();
      return true;
    }
    const shop = nearby();
    if (!shop || service || panel.open) return false;
    stop();
    tap();
    prompt.hidden = true;
    const a = hero();
    if (shop.kind === "home") {
      if (occupied.has(shop)) return true;
      a.sleepInBed(shop);
      if (a.bed)
        occupied.set(shop, {
          actor: a,
          initial: { yaw: orbit.yaw, pitch: orbit.pitch, zoom: orbit.zoom },
          cover: scene.getObjectByName("quilt-" + shop.owner) as Mesh,
        });
      return true;
    }
    const w = a.wallet,
      wardrobe = a.model.wardrobe;
    const weapons = shop.kind === "weapon";
    panel.dataset.shop = shop.kind;
    panel.innerHTML = `<header><div><small>蜜灣小鎮　/　${shop.label}</small><h2>${shop.name}</h2></div><button aria-label="關閉">×</button></header><section><strong></strong></section><article></article><footer role="status"></footer>`;
    panel.querySelector("section")!.prepend(a.name);
    panel.querySelector("button")!.onclick = close;
    const list = panel.querySelector("article")!,
      status = panel.querySelector("footer")!;
    const updates: (() => void)[] = [],
      models: (() => Group)[] = [],
      canvases: HTMLCanvasElement[] = [];
    function refresh() {
      panel.querySelector("strong")!.replaceChildren(coinAmount(w.coins));
      for (const update of updates) update();
    }
    function row(name: string, detail: () => string, model?: () => Group) {
      const line = document.createElement("div");
      line.innerHTML = "<div><b>" + name + "</b><small></small></div>";
      if (weapons) line.tabIndex = -1;
      list.append(line);
      if (model) {
        const c = document.createElement("canvas");
        canvases.push(c);
        models.push(model);
        line.prepend(c);
      }
      updates.push(() => (line.querySelector("small")!.textContent = detail()));
      return (
        label: string,
        price: number | (() => number),
        act: () => void,
        disabled = () => false,
      ) => {
        const button = document.createElement("button");
        line.append(button);
        const quote = () => (typeof price === "number" ? price : price());
        updates.push(() => {
          const cost = quote();
          button.disabled = disabled() || cost > w.coins;
          if (!cost) button.textContent = "已滿";
          else button.replaceChildren(label, coinAmount(Math.abs(cost)));
        });
        button.onclick = () => {
          const cost = quote();
          if (disabled() || cost > w.coins || !panel.open) return;
          tap();
          w.coins -= cost;
          act();
          save();
          refresh();
          if (weapons && button.disabled) line.focus({ preventScroll: true });
          status.replaceChildren(
            name + "　" + (cost > 0 ? "−" : "＋"),
            coinAmount(Math.abs(cost)),
          );
        };
      };
    }
    status.textContent = weapons
      ? "↑ ↓ 選商品　← 出售　→ 購買　F 鍵返回"
      : "F 返回";
    if (shop.kind === "book")
      status.textContent = "書架整理中，敬請期待新書上架。";
    else if (shop.kind === "salon") {
      status.textContent =
        w.seconds < 120
          ? "再過 " + Math.ceil(120 - w.seconds) + " 秒就能修剪。"
          : "F 返回";
      row(
        "全身修剪",
        () => "",
        () => serviceProp(),
      )(
        "剪毛",
        300,
        () => serve(shop),
        () => w.seconds < 120,
      );
    } else if (shop.kind === "kitchen") {
      const label = document.createElement("label"),
        select = document.createElement("select");
      label.className = "seat-choice";
      label.append("用餐座位", select);
      list.before(label);
      seats.forEach((seat, i) => {
        const location =
          (seat.z < -1.5 ? "內側" : "門邊") + (seat.x < 0 ? "左桌" : "右桌");
        select.add(
          new Option(
            location + "　" + (seat.direction === 1 ? "面向門口" : "面向櫃檯"),
            String(i),
          ),
        );
      });
      select.selectedIndex = seatIndex;
      select.onchange = () => {
        seatIndex = select.selectedIndex;
      };
      const menu =
        shop.style === "latte"
          ? coffeeMenu
          : shop.style === "crispy"
            ? chickenMenu
            : dishes;
      for (const [name, kind, price, sp] of menu) {
        const preferred = favoriteDish(kind, a.model.spec.snack.favorite);
        const energy = sp + (preferred ? favoriteBonus : 0);
        row(
          name,
          () => (preferred ? "♥ 最愛" : "入座享用") + "　SP +" + energy,
          () => serviceProp(kind),
        )("點餐", price, () => serve(shop, kind, energy));
      }
    } else {
      const fashion = shop.kind === "fashion";
      const goods = contents(a.model.spec).filter((i) =>
        weapons
          ? (i.id !== "roseWhip" && i.wear?.slot === "hand") || i.id === "armor"
          : fashion
            ? i.category === "clothing" &&
              i.id !== "bare" &&
              !defaultOwner(i.id)
            : i.category === "tool" && !!i.supply,
      );
      if (weapons)
        for (const spec of ammoPacks) {
          const count = () => a.supplies.count(spec.ammo);
          const limit = capacity(spec);
          const quantity = () =>
            Math.max(0, Math.min(spec.pack, limit - count()));
          row(
            spec.label,
            () =>
              "持有 " +
              count() +
              "/" +
              limit +
              (quantity() ? "　補充 ×" + quantity() : ""),
            () => ammoModel(spec.id),
          )(
            "購買",
            () => Math.ceil((spec.price * quantity()) / spec.pack),
            () => a.supplies.add(spec.ammo, quantity()),
            () => !quantity(),
          );
        }
      goods.forEach((item, i) => {
        const { id, supply, icon, wear } = item;
        const qty = () => (supply ? a.supplies.count(supply) : w.count(id));
        const locked = catStyle(id) && !wardrobe.current.grown;
        const price = weapons
          ? 600 + 200 * i
          : fashion
            ? id.endsWith("Boutique")
              ? 980
              : 650
            : id.startsWith("large")
              ? 240
              : 120;
        const scope =
          wear?.slot === "hand" ? scopeFor(wear.id)?.scope : undefined;
        const option = row(
          item.name,
          () =>
            locked
              ? "持有 ×" + qty() + " · 長大後才能穿"
              : (id.endsWith("Boutique") ? "限定　" : "") +
                "持有 ×" +
                qty() +
                (scope ? " · " + scope.zoom + "× / " + scope.range + " m" : ""),
          "model" in icon ? icon.model : undefined,
        );
        if ((weapons || fashion) && wear)
          option(
            "出售",
            -price / 2,
            () => {
              w.change(id, -1);
              if (!qty()) {
                const load = { ...wardrobe.current };
                if (wardrobe.wearing(wear)) load[wear.slot] = undefined;
                if (load.otherBody === wear.id) load.otherBody = undefined;
                wardrobe.set(load);
              }
            },
            () => !qty(),
          );
        option(
          "購買",
          price,
          () => {
            if (supply) a.supplies.add(supply);
            else w.change(id, 1);
            if (fashion && wear?.slot === "body")
              wardrobe.set({ ...wardrobe.current, body: wear.id });
          },
          () => locked,
        );
      });
    }
    refresh();
    panel.showModal();
    if (models.length) modelPreviews(renderer, canvases, models);
    return true;
  }
  prompt.onclick = openShop;
  return {
    openShop,
    get open() {
      return panel.open;
    },
    get busy() {
      return !!service;
    },
    get inside() {
      const a = hero();
      return a.layer === "surface" && !!shopAt(a.pos.x, a.pos.z);
    },
    frame(dt: number, cam: PerspectiveCamera, blocked: boolean) {
      for (const [bed, { actor, cover }] of occupied) {
        const sleeping = actor.bed === bed;
        poseQuilt(cover, sleeping ? actor.entry : undefined);
        if (!sleeping) occupied.delete(bed);
      }
      const site = hero().bed;
      const home = site?.kind === "home" ? site : undefined;
      const shop = service?.shop ?? (blocked ? undefined : (home ?? nearby()));
      prompt.hidden = !shop || !!service;
      if (!shop) return;
      if (shop.kind === "home") {
        prompt.hidden = !!hero().entry?.waking;
        prompt.disabled = !home && occupied.has(shop);
        const hint = home
          ? "F　起床"
          : prompt.disabled
            ? "床上有人休息"
            : "F　睡覺";
        if (prompt.textContent !== hint) prompt.textContent = hint;
        if (home) {
          bedCamera(
            orbit,
            home,
            hero().entry!.elapsed,
            occupied.get(home)!.initial,
          );
        }
        return;
      }
      prompt.disabled = false;
      const hint = "F　" + shop.label + "　·　" + shop.name;
      if (prompt.textContent !== hint) prompt.textContent = hint;
      const sign = face(shop),
        a = hero();
      if (!service) return;
      const { prop, meal, length, seat } = service;
      const direction = sign * seat.direction;
      service.time += dt;
      const t = service.time;
      // Offset only the rendered pose. Pathfinding and saves retain the free spot by the door.
      const x = shop.x + seat.x * sign,
        z = shop.z + seat.z * sign;
      const body = a.model.body;
      body.position.x = ((x - a.pos.x) * direction) / a.model.root.scale.x;
      body.position.z = ((z - a.pos.z) * direction) / a.model.root.scale.z;
      body.position.y += 0.67 / a.model.root.scale.y;
      a.shadow.visible = false;
      for (const contact of a.contacts) contact.visible = false;
      if (meal) {
        // Seated on a dining chair, let paws hang below the tabletop.
        for (const leg of a.model.legs) {
          leg.rotation.x = -0.46;
          leg.position.z = 0.318;
        }
        prop.position.set(x, 0, z);
        prop.rotation.y = direction === 1 ? 0 : Math.PI;
        a.eating.poseTable();
        cam.position.set(
          x - sign * Math.sign(seat.x) * 2.27,
          2.74,
          z + direction * 1.9,
        );
        indoorView(cam, x, 1.59, z + direction * 0.4, 1.373);
      } else {
        const remaining = length * (1 - cutProgress(t));
        a.wallet.apply(a.model, remaining);
        haircut!.frame(a.model, chair, t, remaining, cam);
      }
      if (meal ? !a.eating.kind : t >= cutDuration) {
        if (!meal) {
          a.wallet.trim(a.model);
          chair.grip = undefined;
          chair.scissors = undefined;
          chair.position.y = 0;
          chair.rotation.y = body.rotation.y = 0;
        }
        prop.removeFromParent();
        a.diningEnergy = undefined;
        a.sitting = false;
        body.position.x = 0;
        body.position.z = 0;
        service = undefined;
        save();
      }
    },
  };
}
