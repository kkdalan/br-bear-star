import { reefRadius } from "../../geography/waterCoordinates";
import { streets, promenade, outer, inner, gates } from "./streets";
import { scale, px, pz, inlet, seafloor, ledges, trench } from "./profile";
import type { Region } from "../types";
import { draw } from "./sketch";
export const coralBeds = trench.slice(1, -1).flatMap(([x, z], i) => {
  const [a, b] = trench[i],
    [u, v] = trench[i + 2];
  const dx = u - a,
    dz = v - b,
    d = Math.hypot(dx, dz);
  return [-1, 1].map(
    (side) =>
      [x + ((side * dz) / d) * 4.1, z - ((side * dx) / d) * 4.1] as const,
  );
});
export const reef: Region = {
  id: "reef",
  name: "海底地圖",
  layer: "underwater",
  biome: "ocean",
  x: 0,
  z: -inlet,
  r: reefRadius,
  palette: ["#eddcb7", "#84c8bf", "#33899b"],
  trailColors: ["#6ab2ae", "#f9e5bb"],
  forest: { trees: "broadleaf", count: 0, seed: 940 },
  elevation: seafloor,
  blockers: [
    { x: 0, z: pz(-8), r: 6.1 * scale },
    { x: 0, z: pz(-1.8), r: 2.35 * scale },
    ...[-1, 1].flatMap((s) => [
      { x: px(s * 7), z: pz(-6.1), r: 3.4 * scale },
      { x: px(s * 12.7), z: pz(-9.3), r: 2.25 * scale },
      { x: px(s * 5), z: pz(1.2), r: 0.65 * scale },
      { x: px(s * 5), z: pz(6.7), r: 0.65 * scale },
      ...Array.from({ length: 1 }, (_, i) => ({
        x: px(s * (12.9 + i * 4.4)),
        z: pz(-11.8),
        r: 0.42 * scale,
      })),
    ]),
    ...streets.flatMap((s) => s.lots),
    ...gates.flatMap((g) => g.posts),
    ...ledges,
    ...coralBeds.map(([x, z]) => ({ x, z, r: 1.68 })),
  ],
  tracks: [
    [[3.7, inlet + 22.3], ...trench],
    promenade(outer + 3),
    ...streets.map((s) => s.line),
    promenade(inner - 1),
    [
      [0, 4],
      [0, pz(1)],
    ],
  ],
  notebook: { draw, color: "#79bcbf", anchor: [0, pz(-7)], reveal: [0, pz(4)] },
  highlights: [
    { name: "海底皇宮", at: [0, pz(-8)] },
    { name: "深海峽谷", at: [10, inlet - 12] },
    { name: "珊瑚花園", at: [-11, inlet + 5] },
    { name: "浮上海面", at: [3.7, inlet + 22.3] },
    ...streets.map((s) => ({ name: s.name, at: s.line[0] })),
  ],
};
