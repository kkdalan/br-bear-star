import { unarmed } from "./unarmed";
import { longSword } from "./longSword";
import { shortSword } from "./shortSword";
import type { Weapon } from "../../items/props";
export type Swing = {
  cat: boolean;
  dog: boolean;
  finish: boolean;
  back: boolean;
  linked: boolean;
};
const weapons = [unarmed, shortSword, longSword] as const;
export type MeleeWeapon = (typeof weapons)[number];
export const meleeFor = (hand?: Weapon) => weapons.find((w) => w.hand === hand);
