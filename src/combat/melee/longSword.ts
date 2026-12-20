import type { Swing } from "./catalog";
export const longSword = {
  hand: "longSword",
  mode: 2,
  damage: [20, 20, 34],
  reach: 3.45,
  swingLead: 0.074,
  blendLead: 0.081,
  chainDelay: 0.081,
  timing({ cat, finish, linked }: Swing) {
    return {
      at: cat
        ? finish
          ? 0.293
          : 0.169
        : finish
          ? 0.305
          : linked
            ? 0.157
            : 0.202,
      rest: finish ? 0.355 : 0.227,
    };
  },
} as const;
