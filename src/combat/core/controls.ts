import type { Vector3 } from "three";
import type { Actor } from "../../characters/controller";
import { attackCost } from "../../characters/vitals";
import { audio } from "../../audio/gameAudio";
import type { encounter } from "./encounter";
import type { rifleScope } from "../ranged/aiming";
import { rangedFor } from "../ranged/catalog";
import { spellForKey } from "../magic/catalog";

type Controls = {
  enemy: ReturnType<typeof encounter>;
  scope: ReturnType<typeof rifleScope>;
  notify: (text: string) => void;
  inside: () => boolean;
  stopWalking: () => void;
  cancelDrag: () => void;
  direction: (actor: Actor) => Vector3;
};
export function combatControls({
  enemy,
  scope,
  notify,
  inside,
  stopWalking,
  cancelDrag,
  direction,
}: Controls) {
  function attack(actor: Actor) {
    if (actor.airborne || actor.afloat || actor.eating.kind) return;
    const weapon = rangedFor(actor.model.wardrobe.current.hand);
    if (weapon) {
      if (actor.combat.busy) return;
      if (inside() || actor.layer !== "surface" || actor.onCloud)
        return notify("請在戶外地面射擊");
      const error = actor.combat.ranged.requirement(weapon);
      if (error) return notify(error);
      if (!enemy.shoot(actor, scope.ray())) return;
      scope.recoil();
    } else if (actor.model.wardrobe.current.hand === "wand") {
      if (actor.combat.busy) return;
      if (inside() || actor.layer !== "surface" || actor.onCloud)
        return notify("請在戶外地面施放攻擊魔法");
      const error = actor.combat.wand.requirement();
      if (error) return notify(error);
      if (!enemy.cast(actor)) return;
    } else {
      const attack = actor.combat.press();
      if (attack === "tired") {
        notify("攻擊需要 " + attackCost + " SP");
        return;
      }
      if (!attack) return;
      enemy.aim(actor);
    }
    stopWalking();
    actor.sitting = false;
    actor.wave = 0;
    actor.velocity.setScalar(0);
    return;
  }
  function handle(k: string, a: Actor) {
    if ((enemy.locked || a.dodge.busy) && k !== "Tab") return true;
    if (k === "KeyC") {
      a.guard.start(a);
      if (a.guard.held) {
        stopWalking();
        enemy.aim(a);
      }
      return true;
    }
    if (k === "KeyZ") {
      if (a.dodge.start(a, direction(a))) stopWalking();
      return true;
    }
    if (a.guard.held && k !== "Tab") return true;
    if (k === "KeyG") {
      scope.toggle(a);
      if (scope.active) {
        stopWalking();
        cancelDrag();
        a.velocity.setScalar(0);
        a.wave = 0;
      }
      return true;
    }

    if (k === "KeyX") {
      attack(a);
      return true;
    }
    return false;
  }
  function selectSpell(code: string, hero: Actor) {
    const spell = spellForKey(code);
    if (!spell) return false;
    if (hero.model.wardrobe.current.hand !== "wand")
      notify("請先在行李 → 裝備中拿起魔法杖");
    else {
      hero.combat.wand.select(spell);
      audio.tap();
    }
    return true;
  }
  function dismissScope(k: string) {
    if (scope.active && k === "Escape") {
      scope.close();
      return true;
    }
    if (
      scope.active &&
      [
        "Tab",
        "KeyP",
        "KeyF",
        "KeyT",
        "KeyV",
        "KeyZ",
        "KeyC",
        "KeyR",
        "jump",
        "sit",
        "wave",
        "eat",
      ].includes(k)
    )
      scope.close();

    return false;
  }
  return { handle, selectSpell, dismissScope };
}
