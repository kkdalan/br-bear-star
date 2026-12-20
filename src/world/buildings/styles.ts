import type { shops } from "../layout";

export type House = (typeof shops)[number];
export type Style = {
  wall: number;
  light: number;
  joint: number;
  trim: number;
  sash: number;
  stripe: number;
  roof: number;
  ridge: number;
  motif: "fashion" | "weapon" | "book" | "salon" | "kitchen" | "item";
  roofline: "greenhouse" | "tower" | "gable" | "crown" | "mansard" | "terrace";
};

// Wall, reveal, glazing bars and rooftop all share the shop's colour family.
const original = {
  florist: {
    wall: 0x9cd5bd,
    light: 0xbce5ce,
    joint: 0x648d80,
    trim: 0x257e78,
    sash: 0x22534d,
    stripe: 0xea7d98,
    roof: 0x448882,
    ridge: 0x2b5d60,
    motif: "fashion",
    roofline: "greenhouse",
  },
  bakery: {
    wall: 0xe29a58,
    light: 0xf3b172,
    joint: 0xac633c,
    trim: 0x285477,
    sash: 0x294057,
    stripe: 0x336896,
    roof: 0x315479,
    ridge: 0x233f60,
    motif: "weapon",
    roofline: "tower",
  },
  books: {
    wall: 0xf4c96e,
    light: 0xf8db94,
    joint: 0xc48d46,
    trim: 0x913d37,
    sash: 0x613a2a,
    stripe: 0xcd5547,
    roof: 0xad4938,
    ridge: 0x773b32,
    motif: "book",
    roofline: "gable",
  },
  honey: {
    wall: 0xffdc8b,
    light: 0xffe8b2,
    joint: 0xd1a462,
    trim: 0x8c4531,
    sash: 0x753c2c,
    stripe: 0xf6b226,
    roof: 0xc96642,
    ridge: 0x884535,
    motif: "salon",
    roofline: "crown",
  },
  cafe: {
    wall: 0xa4bb88,
    light: 0xbccea1,
    joint: 0x79896b,
    trim: 0x20584d,
    sash: 0x223c35,
    stripe: 0x459a79,
    roof: 0x334d51,
    ridge: 0x22383c,
    motif: "kitchen",
    roofline: "mansard",
  },
  gifts: {
    wall: 0x8ab6cf,
    light: 0xa8cee0,
    joint: 0x6689a0,
    trim: 0x425980,
    sash: 0x2c4365,
    stripe: 0xd75b55,
    roof: 0x527895,
    ridge: 0x384d69,
    motif: "item",
    roofline: "terrace",
  },
} as const satisfies Record<string, Style>;

export const styles = {
  ...original,
  leaf: {
    ...original.books,
    wall: 0xb2c99b,
    light: 0xcce8b1,
    trim: 0x395851,
    sash: 0x24443d,
    roof: 0x3c635a,
    ridge: 0x233831,
    roofline: "mansard",
  },
  dojo: {
    ...original.books,
    wall: 0xe6b87f,
    light: 0xffdaa0,
    joint: 0xae7045,
    trim: 0x81372c,
    sash: 0x492f2c,
    stripe: 0xb64430,
    roof: 0x364956,
    ridge: 0x202d39,
  },
  rose: {
    ...original.florist,
    wall: 0xffc2cd,
    light: 0xffdbe0,
    joint: 0xc68095,
    trim: 0xad557c,
    sash: 0x68365b,
    stripe: 0xe880a1,
    roof: 0xa46693,
    ridge: 0x714365,
    roofline: "crown",
  },
  study: {
    ...original.books,
    wall: 0xffcf65,
    light: 0xffe497,
    trim: 0x26746a,
    sash: 0x204849,
    stripe: 0xe5a338,
    roof: 0x39867c,
    ridge: 0x235352,
  },
  latte: {
    ...original.cafe,
    wall: 0xffdec5,
    light: 0xffeee1,
    joint: 0xc8978b,
    trim: 0x724451,
    sash: 0x482e3c,
    stripe: 0xe79195,
    roof: 0x665368,
    ridge: 0x413545,
  },
  crispy: {
    ...original.cafe,
    wall: 0xffbb5a,
    light: 0xffd989,
    joint: 0xc7783f,
    trim: 0xb53525,
    sash: 0x682920,
    stripe: 0xe24628,
    roof: 0xcd4834,
    ridge: 0x932d22,
    roofline: "gable",
  },
} as const satisfies Record<string, Style>;
