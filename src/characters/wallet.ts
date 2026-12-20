import type { Mesh } from "three";
import type { Friend } from "./friends";
export interface PersonalState {
  coins: number;
  seconds: number;
  stock: Record<string, number>;
}
export class Wallet {
  coins = 10000;
  seconds = 0;
  private stock: Record<string, number> = {};
  count(id: string) {
    return this.stock[id] ?? (id.endsWith("Boutique") ? 0 : 1);
  }
  change(id: string, n: number) {
    this.stock[id] = this.count(id) + n;
  }
  snapshot(): PersonalState {
    return {
      coins: this.coins,
      seconds: this.seconds,
      stock: { ...this.stock },
    };
  }
  restore(s?: PersonalState) {
    if (!s) return;
    if (Number.isSafeInteger(s.coins) && s.coins >= 0) this.coins = s.coins;
    if (Number.isFinite(s.seconds) && s.seconds >= 0) this.seconds = s.seconds;
    for (const [k, v] of Object.entries(s.stock ?? {}))
      if (Number.isSafeInteger(v) && v >= 0) this.stock[k] = v;
  }
  // Half of the extra pile length at ten minutes, tapering smoothly thereafter.
  get length() {
    return this.seconds / (600 + this.seconds);
  }
  apply(model: Friend, factor = this.length) {
    for (const part of model.pile) {
      const weights = (part as Mesh).morphTargetInfluences;
      if (weights?.length) weights[0] = factor;
    }
  }
  advance(seconds: number, model: Friend) {
    this.seconds += seconds;
    this.apply(model);
  }
}
