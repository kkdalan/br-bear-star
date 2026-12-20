import type { Weapon } from "../../items/props";
import { sniper, aurora } from "./sniper";
import { bow } from "./bow";
import { pistol } from "./pistol";
import { rifle } from "./rifle";
import { rocket } from "./rocket";

// A burst spends stamina once at the first release. All timings are seconds.
export const rangedWeapons = [
  bow,
  pistol,
  rifle,
  rocket,
  sniper,
  aurora,
] as const;
export type Ranged = (typeof rangedWeapons)[number];
export function rangedFor(hand?: Weapon) {
  return rangedWeapons.find((w) => w.id === hand);
}

export function capacity(weapon: Ranged) {
  return weapon.stock * 2;
}

// Let both optics see the same distant enemies, including those beyond effective range.
export const scopeVisibility =
  Math.max(...rangedWeapons.map((w) => ("scope" in w ? w.scope.range : 0))) + 5;
export type Scoped = Extract<Ranged, { scope: unknown }>;
export function scopeFor(hand?: Weapon) {
  const weapon = rangedFor(hand);
  return weapon && "scope" in weapon ? weapon : undefined;
}
// Both scopes take the same cartridges. Sell a single refill for each ammo type.
export const ammoPacks = rangedWeapons.filter(
  (w, i) => rangedWeapons.findIndex((other) => other.ammo === w.ammo) === i,
);
