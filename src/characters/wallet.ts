import type { Mesh } from "three";
import type { Friend } from "./friends";
import { timeSettings } from "../config/settings";

// Retain the original save units. Half of the fur morph is the first
// noticeably shaggy coat. Growth continues beyond that without a hard cut.
const shaggyCoat = 600;
const groomingInterval =
  (timeSettings.coatGrowthDays * 24 * 60) / timeSettings.minutesPerSecond;
const coatGrowthRate = shaggyCoat / groomingInterval;

export interface PersonalState {
  coins: number;
  seconds: number;
  growthSeconds?: number;
  stock: Record<string, number>;
}
export class Wallet {
  coins = 10000;
  seconds = 0;
  private growthSeconds = 0;
  private stock: Record<string, number> = {};
  count(id: string) {
    return (
      this.stock[id] ?? (id === "roseWhip" || id.endsWith("Boutique") ? 0 : 1)
    );
  }
  change(id: string, n: number) {
    this.stock[id] = this.count(id) + n;
  }
  snapshot(): PersonalState {
    return {
      coins: this.coins,
      seconds: this.seconds,
      growthSeconds: this.growthSeconds,
      stock: { ...this.stock },
    };
  }
  restore(s?: PersonalState) {
    if (!s) return;
    if (Number.isSafeInteger(s.coins) && s.coins >= 0) this.coins = s.coins;
    if (Number.isFinite(s.seconds) && s.seconds >= 0) this.seconds = s.seconds;
    // Earlier saves grew one second of coat per second of play.
    const growth = s.growthSeconds ?? this.seconds;
    this.growthSeconds =
      Number.isFinite(growth) && growth >= 0 ? growth : this.seconds;
    for (const [k, v] of Object.entries(s.stock ?? {}))
      if (Number.isSafeInteger(v) && v >= 0) this.stock[k] = v;
  }
  trim(model: Friend) {
    this.seconds = this.growthSeconds = 0;
    this.apply(model);
  }
  get length() {
    return this.growthSeconds / (shaggyCoat + this.growthSeconds);
  }
  apply(model: Friend, factor = this.length) {
    for (const part of model.pile) {
      const weights = (part as Mesh).morphTargetInfluences;
      if (weights?.length) weights[0] = factor;
    }
  }
  advance(seconds: number, model: Friend) {
    // Salon availability follows play time, independent of coat growth.
    this.seconds += seconds;
    this.growthSeconds += seconds * coatGrowthRate;
    this.apply(model);
  }
}
