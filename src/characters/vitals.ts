import type { SnackKind } from "../food/menu";

export const maximum = 100;
export const jumpCost = 6;
export const flightCost = { start: 5, hover: 1, move: 2, climb: 3, descend: 1 };
const foodEnergy: Record<SnackKind, number> = {
  chicken: 45,
  onigiri: 50,
  drink: 25,
  donut: 30,
  taiyaki: 35,
  matcha: 35,
};
export function energyFor(kind: SnackKind, favorite: SnackKind) {
  return foodEnergy[kind] + (kind === favorite ? 15 : 0);
}

export type Vital = "hp" | "mp" | "sp";
export type SavedVitals = Record<Vital, number> & { recoveryDelay: number };
function bounded(value: unknown, limit: number, fallback: number) {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.min(limit, Math.max(0, value))
    : fallback;
}

// Each actor keeps the same stats across ages, outfits and world layers.
export class Vitals {
  hp = maximum;
  mp = maximum;
  sp = maximum;
  private recoveryDelay = 0;
  snapshot(): SavedVitals {
    const { hp, mp, sp, recoveryDelay } = this;
    return { hp, mp, sp, recoveryDelay };
  }
  restore(s?: Partial<SavedVitals>) {
    this.hp = bounded(s?.hp, maximum, maximum);
    this.mp = bounded(s?.mp, maximum, maximum);
    this.sp = bounded(s?.sp, maximum, maximum);
    this.recoveryDelay = bounded(s?.recoveryDelay, 3, 0);
  }
  replenish(key: Vital, amount: number) {
    const before = this[key];
    this[key] = Math.min(maximum, before + Math.max(0, amount));
    return this[key] - before;
  }
  damage(amount: number) {
    this.hp = Math.max(0, this.hp - Math.max(0, amount));
  }
  land(drop: number, armored: boolean) {
    const hit = drop < 3 ? 0 : drop < 5 ? 10 : drop < 10 ? 25 : 50;
    this.damage(armored ? hit / 2 : hit);
  }
  spendMana(cost: number) {
    if (cost < 0 || cost > this.mp) return false;
    this.mp -= cost;
    return true;
  }
  get pace() {
    return this.sp <= 0 ? 0 : this.sp <= 20 ? 0.55 : 1;
  }
  private exert(cost: number) {
    this.sp = Math.max(0, this.sp - cost);
    if (this.sp < 1e-7) this.sp = 0;
    this.recoveryDelay = 3;
  }
  spendStamina(amount: number) {
    if (this.sp < amount) return false;
    this.exert(amount);
    return true;
  }
  jump() {
    return this.spendStamina(jumpCost);
  }
  tick(dt: number, effort: number, resting: boolean, sitting: boolean) {
    if (effort > 0 && this.sp > 0) {
      this.exert(effort * dt);
      return;
    }
    if (sitting) this.replenish("mp", dt);
    const idle = Math.max(0, dt - this.recoveryDelay);
    this.recoveryDelay = Math.max(0, this.recoveryDelay - dt);
    if (resting && idle > 0) this.replenish("sp", idle * (sitting ? 6 : 3));
  }
}
