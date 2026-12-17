import type { Passage } from "./types";
// The landing is offset from the pad to avoid an immediate return, even with a
// second plush already waiting at the destination. Coordinates are local.
export const passages: Passage[] = [
  {
    from: "lagoon",
    entrance: { x: 0, z: -9, r: 1.55 },
    via: "dive",
    to: "reef",
    exit: [0, 19],
  },
  {
    from: "reef",
    entrance: { x: 3.7, z: 22.3, r: 1.6 },
    via: "return",
    to: "lagoon",
    exit: [0, -4],
  },
  {
    from: "pines",
    entrance: { x: 4, z: 8, r: 1.55 },
    via: "cloud-stairs",
    to: "heaven",
    exit: [0, 19],
  },
  {
    from: "heaven",
    entrance: { x: 2.47, z: 22.35, r: 1.55 },
    via: "return",
    to: "pines",
    exit: [3, 12],
  },
  {
    from: "home",
    entrance: { x: 9, z: -11, r: 1.45 },
    via: "starlight",
    to: "stars",
    exit: [0, 21],
  },
  {
    from: "stars",
    entrance: { x: 2.65, z: 23.95, r: 1.45 },
    via: "return",
    to: "home",
    exit: [9, -6],
  },
];
