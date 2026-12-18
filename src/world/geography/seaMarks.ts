import { Color } from "three";
import { sequence } from "../../core/sequence";
import { coastAt, coastGrid, index, sample } from "./field";
import { bounds } from "./plan";
import { seaCourses } from "./seaCourse";
export type Mark = [
  x: number,
  z: number,
  r: number,
  kind: "basalt" | "ice" | "sand",
];
export const reefs: Mark[] = [
  [-333, -81, 6, "basalt"],
  [-356, -124, 9, "basalt"],
  [-390, -85, 7, "basalt"],
  [-419, -74, 3, "basalt"],
  [-485, -126, 11, "basalt"],
  [-496, -137, 5, "basalt"],
  [-526, -92, 5, "basalt"],
  [-436, -194, 13, "basalt"],
  [-417, -218, 5, "basalt"],
  [-452, -206, 8, "basalt"],
  [-506, -333, 10, "basalt"],
  [-527, -349, 7, "basalt"],
  [-368, -379, 9, "basalt"],
  [-313, -341, 13, "basalt"],
  [-272, -375, 7, "basalt"],
  [-282, -361, 5, "basalt"],
  [-210, -433, 10, "ice"],
  [-174, -455, 16, "ice"],
  [-144, -444, 6, "ice"],
  [-72, -415, 11, "ice"],
  [9, -400, 7, "ice"],
  [64, -388, 12, "ice"],
  [16, -439, 9, "ice"],
  [48, -452, 4, "ice"],
  [123, -388, 8, "ice"],
  [177, -437, 12, "ice"],
  [212, -404, 7, "ice"],
  [255, -431, 14, "ice"],
  [298, -534, 13, "ice"],
  [286, -491, 6, "ice"],
  [330, -461, 9, "ice"],
  [-422, 26, 8, "basalt"],
  [-457, -3, 14, "basalt"],
  [-475, 24, 5, "basalt"],
  [-348, 127, 9, "sand"],
  [-304, 112, 7, "sand"],
  [-244, 138, 13, "sand"],
  [-197, 119, 5, "sand"],
  [-85, 138, 9, "sand"],
  [-42, 149, 8, "sand"],
  [4, 126, 6, "sand"],
  [105, 135, 9, "sand"],
  [143, 122, 12, "sand"],
  [156, 83, 6, "sand"],
  [197, 61, 6, "sand"],
  [226, 37, 15, "sand"],
  [243, 45, 5, "sand"],
  [211, -16, 5, "basalt"],
  [273, -21, 9, "basalt"],
  [322, -63, 7, "basalt"],
  [246, 92, 7, "sand"],
  [259, 80, 5, "basalt"],
  [291, 56, 7, "sand"],
  [311, 49, 10, "basalt"],
  [353, 42, 5, "sand"],
  [367, 62, 7, "basalt"],
  [234, 117, 4, "basalt"],
  [220, 161, 7, "sand"],
  [261, 173, 5, "sand"],
  [191, 107, 6, "sand"],
];

// The hull, swimmers and auto-navigation share the same clear passage.
function scatterRocks() {
  const rand = sequence(889);
  const rocks = [];
  const dunes = [];
  for (const [x, z, r, kind] of reefs) {
    const ice = kind === "ice",
      sand = kind === "sand";
    for (let i = 0; i < 19; i++) {
      const a = rand() * 6.28,
        d = i ? rand() * r * 1.61 : 0;
      const w = i ? r * (0.13 + rand() * 0.46) : r;
      const u = x + Math.cos(a) * d,
        v = z + Math.sin(a) * d * 0.7;
      if (coastAt(u, v) > -w - 4) continue;
      if (
        seaCourses.some(({ trace }) =>
          trace.some(([x, z]) => Math.hypot(u - x, v - z) < w + 9),
        )
      )
        continue;
      if (sand) {
        dunes.push({ x: u, z: v, r: w, angle: a });
        rand(); // Preserve the colour draw so the next reef stays in place.
        continue;
      }
      rocks.push({
        x: u,
        z: v,
        r: w,
        angle: a,
        tilt: rand() * 0.26,
        height: w * (ice ? 0.23 + rand() * 0.61 : 0.47 + rand() * 1.51),
        color: new Color(ice ? 0xb3dfed : 0x504744).multiplyScalar(
          0.72 + rand() * 0.55,
        ),
      });
    }
  }
  return { rocks, dunes };
}
export const { rocks: offshoreRocks, dunes: sandbars } = scatterRocks();

// Include offshore sand in the tidal shoreline, keeping the original coast
// for mainland vegetation and roads. Overlapping banks form a single beach.
export const shoreGrid = coastGrid.slice();
for (const { x, z, r, angle } of sandbars) {
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const reach = r + 8;
  for (
    let v = Math.max(bounds.north, Math.floor(z - reach));
    v <= Math.min(bounds.south, z + reach);
    v++
  )
    for (
      let u = Math.max(bounds.west, Math.floor(x - reach));
      u <= Math.min(bounds.east, x + reach);
      u++
    ) {
      const dx = u - x,
        dz = v - z;
      const along = dx * c - dz * s,
        across = dx * s + dz * c;
      const d = r - Math.hypot(along, across / 0.81);
      const k = index(u, v);
      shoreGrid[k] = Math.max(shoreGrid[k], d);
    }
}
export const shoreAt = (x: number, z: number) => sample(shoreGrid, x, z, -32);
