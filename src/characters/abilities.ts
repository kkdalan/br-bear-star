import { jumpSettings } from "../config/settings";

// Speeds in metres per second, shared by the keyboard, touch and point-and-walk.
export const standardAbilities = {
  walk: 3,
  run: 6,
  swim: 2.55,
  fastSwim: 4.35,
  takeoff: jumpSettings.takeoffSpeed,
};
export type Abilities = typeof standardAbilities;
