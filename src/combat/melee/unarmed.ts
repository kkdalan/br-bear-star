import type { Swing } from "./catalog";
export const unarmed = {
  hand: undefined,
  mode: 0,
  damage: [11, 13, 24],
  reach: 1.6,
  swingLead: 0.063,
  blendLead: 0.068,
  chainDelay: 0.048,
  timing({ cat, dog, finish, back }: Swing) {
    return {
      at: finish ? (cat ? 0.206 : dog ? 0.233 : 0.247) : back ? 0.147 : 0.124,
      rest: finish ? (cat ? 0.306 : 0.279) : 0.181,
    };
  },
} as const;
