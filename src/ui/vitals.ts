import { capacity, type Ranged } from "../combat/ranged/catalog";
import type { Supplies } from "../items/supplies";
import { maximum, type Vitals, type Vital } from "../characters/vitals";
import "./vitals.css";
import { coinAmount } from "./coin";

const keys: Vital[] = ["hp", "mp", "sp"];
const labels = { hp: "生命值", mp: "魔力", sp: "體力" };
const segmentCount = Math.ceil(maximum / 10);
const segments = Array.from(
  { length: segmentCount },
  (_, i) => `<span style="--slot:${i}"><i></i></span>`,
).join("");
const fill = (value: number, limit = maximum) => (value / limit) * 100 + "%";

function row(key: Vital | "am", value: number) {
  const label = key.toUpperCase();
  return `<div class="gauge" data-vital="${key}"><b><span>${label[0]}</span>${label.slice(1)}</b><span class="gauge-track" aria-hidden="true" style="--cells:${segmentCount};--fill:${fill(value)}">${segments}</span><span class="gauge-num"><b>${value}</b><small>/${maximum}</small></span></div>`;
}
function shown(value: number) {
  return value > 0 ? Math.max(1, Math.floor(value + 1e-7)) : 0;
}
export function profileVitals(stats: Vitals, key?: Vital) {
  return (
    '<div class="gauges">' +
    (key ? [key] : keys).map((k) => row(k, shown(stats[k]))).join("") +
    "</div>"
  );
}
export function vitalHud() {
  const panel = document.createElement("div");
  panel.id = "vitals";
  panel.className = "gauges";
  panel.innerHTML =
    keys.map((k) => row(k, maximum)).join("") +
    row("am", 0) +
    '<span class="vital-note" role="status" hidden></span>';
  document.querySelector("header")!.append(panel);
  const bars = keys.map((key, i) => {
    const el = panel.children[i] as HTMLElement;
    return {
      el,
      key,
      track: el.querySelector<HTMLElement>(".gauge-track")!,
      number: el.querySelector(".gauge-num b")!,
      last: -1,
    };
  });
  const ammo = panel.querySelector<HTMLElement>('[data-vital="am"]')!;
  ammo.hidden = true;
  const ammoTrack = ammo.querySelector<HTMLElement>(".gauge-track")!;
  const ammoCount = ammo.querySelector(".gauge-num b")!;
  const ammoLimit = ammo.querySelector(".gauge-num small")!;
  let previous: Ranged | undefined,
    lastCount = -1;
  const note = panel.querySelector<HTMLElement>(".vital-note")!;
  let message = "",
    bonus = 0,
    shownText = "",
    shownBonus = 0,
    remaining = 0;
  return {
    reset() {
      remaining = 0;
      for (const b of bars) b.last = -1;
    },
    ammunition(weapon: Ranged | undefined, supplies: Supplies) {
      const n = weapon ? supplies.count(weapon.ammo) : -1;
      if (previous === weapon && n === lastCount) return;
      previous = weapon;
      lastCount = n;
      ammo.hidden = !weapon;
      if (!weapon) return;
      const limit = capacity(weapon);
      ammoTrack.style.setProperty("--fill", fill(n, limit));
      ammoCount.textContent = String(n);
      ammoLimit.textContent = "/" + limit;
      ammo.classList.toggle("low", n <= limit * 0.2);
      ammo.title = weapon.label + " " + n + " / " + limit;
    },
    notify(text: string, gain = 0) {
      bonus = gain;
      message = text;
      remaining = 2;
    },
    update(stats: Vitals, dt: number, flight?: "glide" | "land") {
      for (const bar of bars) {
        const n = shown(stats[bar.key]);
        if (n === bar.last) continue;
        if (
          bar.last >= 0 &&
          n - bar.last >= 5 &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          bar.track.animate(
            [{ filter: "brightness(1.8)" }, { filter: "none" }],
            { duration: 550 },
          );
        bar.last = n;
        bar.track.style.setProperty("--fill", fill(n));
        bar.number.textContent = String(n);
        bar.el.classList.toggle("low", n <= 20);
        bar.el.title = labels[bar.key] + " " + n + " / " + maximum;
      }
      remaining -= dt;
      const text =
        remaining > 0
          ? message
          : stats.poisonSeconds > 0
            ? `中毒　${Math.ceil(stats.poisonSeconds)} 秒　每秒 −1 HP`
            : flight
              ? flight === "land"
                ? "正在降落"
                : stats.mp <= 20
                  ? "魔力偏低 · R 降落"
                  : "飛行中　R 降落"
              : stats.hp <= 0
                ? "正在恢復…"
                : stats.sp <= 0
                  ? "休息一下，或吃點東西"
                  : "";
      const coins = remaining > 0 ? bonus : 0;
      if (shownText !== text || shownBonus !== coins) {
        shownText = text;
        shownBonus = coins;
        note.hidden = !text;
        note.textContent = text;
        if (coins) note.append("　+", coinAmount(coins));
      }
    },
  };
}
