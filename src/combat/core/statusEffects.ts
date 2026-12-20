import type { ProjectileContact } from "./types";

export function impactEffects(contact?: ProjectileContact) {
  const attack = contact?.attack;
  return {
    freeze: attack && "freeze" in attack ? attack.freeze : 0,
    blasted: !!attack && "blastRadius" in attack,
  };
}

export function stunDuration(parried: boolean, freeze: number) {
  return parried ? 1.29 : freeze || 0.47;
}
