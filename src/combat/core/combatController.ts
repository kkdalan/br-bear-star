import type { Supplies } from "../../items/supplies";
import type { Friend } from "../../characters/friends";
import type { Vitals } from "../../characters/vitals";
import type { HitTest } from "./types";
import { melee } from "../melee/combo";
import { rangedAttack } from "../ranged/attack";
import { wandCast } from "../magic/cast";

export function combatController(
  f: Friend,
  vitals: Vitals,
  supplies: Supplies,
) {
  const combo = melee(f, vitals);
  const ranged = rangedAttack(f, vitals, supplies);
  const wand = wandCast(f, vitals);
  return {
    ranged,
    wand,
    press: combo.press,
    updatePetals:combo.updatePetals,
    get step() {
      return combo.step;
    },
    get busy() {
      return combo.busy || wand.busy || ranged.busy;
    },
    // Melee replaces the base pose; ranged and wand gestures layer over it.
    get ownsPose() {
      return combo.busy && !ranged.busy && !wand.busy;
    },
    cancel() {
      ranged.cancel();
      wand.cancel();
      combo.cancel();
    },
    update(dt: number, hit: HitTest) {
      if (ranged.busy) return ranged.update(dt);
      if (wand.busy) return wand.update(dt);
      combo.update(dt, hit);
    },
  };
}
