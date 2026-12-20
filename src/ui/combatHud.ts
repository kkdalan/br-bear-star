import type { Actor } from "../characters/controller";
import type { rifleScope } from "../combat/ranged/aiming";
import { rangedFor } from "../combat/ranged/catalog";
import type { vitalHud } from "./vitals";
import { spellBar } from "./spellBar";

export function combatHud(
  action: (key: string) => void,
  scope: ReturnType<typeof rifleScope>,
  statusHud: ReturnType<typeof vitalHud>,
) {
  const showSpells = spellBar(action);
  return (hero: Actor, dt: number, outdoors: boolean, canAim: boolean) => {
    const armed =
      !hero.magic &&
      !hero.afloat &&
      !hero.sleeping &&
      outdoors &&
      hero.layer === "surface" &&
      !hero.onCloud;
    const hand = armed ? hero.model.wardrobe.current.hand : undefined;
    scope.update(
      hero,
      !!hand &&
        !hero.airborne &&
        !hero.eating.kind &&
        !hero.sitting &&
        !hero.dodge.busy &&
        !hero.guard.held &&
        canAim,
      dt,
    );
    showSpells(
      hand === "wand" ? hero.combat.wand.selected : undefined,
      hero.vitals.mp,
    );
    statusHud.ammunition(
      rangedFor(hero.model.wardrobe.current.hand),
      hero.supplies,
    );
  };
}
