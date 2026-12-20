import { rangedWeapons, type Ranged } from "../combat/ranged/catalog";
import type { SnackKind } from "../food/menu";

const potionIds = [
  "healthPotion",
  "largeHealthPotion",
  "manaPotion",
  "largeManaPotion",
  "energyPotion",
] as const;
export type Supply = Ranged["ammo"] | SnackKind | (typeof potionIds)[number];
export type Counts = Partial<Record<Supply, number>>;
const refillLimit = 3;
const potionCount = 100;
const startingStock: Counts = Object.fromEntries([
  ...potionIds.map((id) => [id, potionCount]),
  ...rangedWeapons.map((w) => [w.ammo, w.stock]),
]);
export const supplyDistance = 300;
export class Supplies {
  private counts: Counts = {};
  private metres = 0;
  explore(distance: number) {
    this.metres += distance;
    if (this.metres < supplyDistance) return;
    this.metres %= supplyDistance;
    let next: Supply | undefined;
    for (const key of Object.keys(this.counts) as Supply[]) {
      if (rangedWeapons.some((w) => w.ammo === key)) continue;
      if (this.count(key) < (next ? this.count(next) : refillLimit)) next = key;
    }
    if (next) this.add(next);
    return next;
  }
  get remaining() {
    return Math.ceil(supplyDistance - this.metres);
  }
  restore(counts?: Counts, metres = 0) {
    this.metres =
      Number.isFinite(metres) && metres >= 0 ? metres % supplyDistance : 0;
    this.counts = { ...counts };
  }
  // Top up legacy saves once. Later loads keep the remaining doses, including zero.
  stockPotions() {
    for (const id of potionIds)
      this.counts[id] = Math.max(this.count(id), potionCount);
  }
  get progress() {
    return this.metres;
  }
  snapshot() {
    return { ...this.counts };
  }
  count(id: Supply) {
    const n = this.counts[id];
    return typeof n === "number" && Number.isSafeInteger(n) && n >= 0
      ? n
      : (startingStock[id] ?? refillLimit);
  }
  add(id: Supply, quantity = 1) {
    const total = this.count(id) + quantity;
    if (!Number.isSafeInteger(total) || quantity <= 0) return false;
    this.counts[id] = total;
    return true;
  }
  take(id: Supply) {
    const count = this.count(id);
    if (!count) return false;
    this.counts[id] = count - 1;
    return true;
  }
}
