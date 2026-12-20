import type { Weapon } from "./props";

const sniper = {
  push: 1.5,
  ammo: "sniperAmmo",
  label: "狙擊槍子彈",
  stock: 8,
  pack: 4,
  price: 100,
  range: 22,
  sp: 9,
  damage: 56,
  speed: 165,
  radius: 0.065,
  release: 0.57,
  cycle: 1.14,
  rounds: 1,
  kick: 0.27,
} as const;

// A burst spends stamina once at the first release. All timings are seconds.
export const rangedWeapons = [
  {
    id: "bow",
    push: 0.67,
    ammo: "arrow",
    label: "箭矢",
    stock: 20,
    pack: 10,
    price: 60,
    range: 15,
    sp: 5,
    damage: 32,
    speed: 18,
    radius: 0.13,
    release: 0.46,
    cycle: 0.86,
    rounds: 1,
    kick: 0.06,
  },
  {
    id: "pistol",
    push: 0.28,
    ammo: "pistolAmmo",
    label: "手槍子彈",
    stock: 24,
    pack: 12,
    price: 60,
    range: 10,
    sp: 3,
    damage: 16,
    speed: 78,
    radius: 0.085,
    release: 0.14,
    cycle: 0.38,
    rounds: 1,
    kick: 0.22,
  },
  {
    id: "rifle",
    push: 0.22,
    ammo: "rifleAmmo",
    label: "長槍子彈",
    stock: 36,
    pack: 18,
    price: 120,
    range: 16,
    sp: 7,
    damage: 13,
    speed: 115,
    radius: 0.085,
    release: 0.22,
    cycle: 0.74,
    rounds: 3,
    kick: 0.12,
  },
  {
    id: "rocket",
    push: 4.2,
    blastRadius: 4.5,
    ammo: "rocketAmmo",
    label: "火箭彈",
    stock: 4,
    pack: 2,
    price: 160,
    range: 13,
    sp: 12,
    damage: 90,
    speed: 14,
    radius: 0.26,
    release: 0.35,
    cycle: 1.26,
    rounds: 1,
    kick: 0.34,
  },
  { ...sniper, id: "sniper", scope: { range: 36, zoom: 4 } },
  {
    ...sniper,
    id: "aurora",
    scope: { range: 60, zoom: 8 },
    speed: 210,
    damage: 68,
    sp: 12,
    kick: 0.36,
    cycle: 1.46,
    release: 0.65,
  },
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
