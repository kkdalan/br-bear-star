import type { Swing } from "./catalog";
export const shortSword = {
  hand: "sword",
  mode: 1,
  damage: [16, 16, 26],
  reach: 2.2,
  swingLead: 0.063,
  blendLead: 0.068,
  chainDelay: 0.069,
  timing({ cat, finish, linked }: Swing) {
    return {
      at: cat
        ? finish
          ? 0.293
          : 0.139
        : finish
          ? 0.237
          : linked
            ? 0.131
            : 0.165,
      rest: finish ? 0.275 : 0.19,
    };
  },
} as const;
