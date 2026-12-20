import { fire } from "./fire";
import { ice } from "./ice";
import { wind } from "./wind";
import { thunder } from "./thunder";

export const spells = [fire, ice, wind, thunder] as const;
export type Spell = (typeof spells)[number];
export const spellForKey = (code: string) =>
  spells.find((s) => s.code === code);
