import { belowCloud, landing, wayBack, trail } from "./heaven/route";
import { starGate } from "./stars/chart";
import { pearlLight, returnPool } from "./lagoon/channels";
import { inlet } from "./reef/profile";
import type { Passage } from "./types";
// The landing is offset from the pad to avoid an immediate return, even with a
// second plush already waiting at the destination. Coordinates are local.
export const cloudPassage = (p: Passage) =>
  p.via === "cloud-stairs" || p.from === "heaven";
export const starPassage = (p: Passage) =>
  p.via === "starlight" || p.from === "stars";
export const passages: Passage[] = [
  {
    from: "shoals",
    entrance: pearlLight,
    via: "dive",
    to: "reef",
    exit: [0, inlet + 19],
  },
  {
    from: "reef",
    entrance: { x: 3.7, z: inlet + 22.3, r: 1.6 },
    via: "return",
    to: "shoals",
    exit: returnPool,
  },
  {
    from: "pines",
    // Anchor the entrance on the island. The actual fade is far above the sea.
    entrance: { x: trail.approachX, z: trail.approachStart, r: 1.55 },
    via: "cloud-stairs",
    to: "heaven",
    exit: landing,
  },
  {
    from: "heaven",
    entrance: { x: wayBack[0], z: wayBack[1], r: 1.55 },
    via: "return",
    to: "pines",
    exit: belowCloud,
  },
  {
    from: "summit",
    entrance: { x: 0, z: -3, r: 1.45 },
    via: "starlight",
    to: "stars",
    exit: [starGate.x, starGate.z - 3],
  },
  {
    from: "stars",
    entrance: starGate,
    via: "return",
    to: "summit",
    exit: [0, 3],
  },
];
