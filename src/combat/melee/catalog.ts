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
const roseWhip = {
  ...shortSword,
  hand: "roseWhip",
  swingLead: 0.085,
  chainDelay: 0.11,
  timing({ finish, linked }: Swing) {
    return {
      at: finish ? 0.255 : linked ? 0.17 : 0.205,
      rest: finish ? 0.34 : 0.25,
    };
  },
  damage: [38, 38, 52],
  reach: 6.2,
} as const;
const weapons = [unarmed, shortSword, longSword, roseWhip] as const;
export type MeleeWeapon = (typeof weapons)[number];
export const meleeFor = (hand?: Weapon) => weapons.find((w) => w.hand === hand);
