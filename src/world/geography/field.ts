import { bounds, shores, roads, landmass } from "./plan";
import type { Point } from "../regions/types";
const { west, north, east, south } = bounds;
export const stride = east - west + 1,
  rows = south - north + 1;
export const index = (x: number, z: number) => (z - north) * stride + x - west;

// Rasterise once in metres. A signed distance band gives smooth surf, beaches
// and an inexpensive collision query even on a coast with thousands of bends.
function distances(paths: Point[][], closed: boolean, limit: number) {
  const field = new Float32Array(stride * rows).fill(limit);
  const scan: number[][] = Array.from({ length: rows }, () => []);
  for (const line of paths) {
    for (let i = 0; i < line.length - (closed ? 0 : 1); i++) {
      const [x, z] = line[i],
        [u, v] = line[(i + 1) % line.length],
        dx = u - x,
        dz = v - z;
      const len = dx * dx + dz * dz || 1;
      const left = Math.max(west, Math.floor(Math.min(x, u) - limit)),
        right = Math.min(east, Math.ceil(Math.max(x, u) + limit));
      if (closed)
        for (let j = Math.ceil(Math.min(z, v)); j < Math.max(z, v); j++)
          scan[j - north].push(x + ((j - z) * dx) / dz);
      const end = Math.min(south, Math.ceil(Math.max(z, v) + limit));
      for (
        let j = Math.max(north, Math.floor(Math.min(z, v) - limit));
        j <= end;
        j++
      ) {
        for (let a = left, k = index(a, j); a <= right; a++, k++) {
          const t = Math.max(
            0,
            Math.min(1, ((a - x) * dx + (j - z) * dz) / len),
          );
          const d = (a - x - t * dx) ** 2 + (j - z - t * dz) ** 2;
          if (d < field[k] ** 2) field[k] = Math.sqrt(d);
        }
      }
    }
  }
  if (closed)
    for (let j = 0; j < rows; j++) {
      const row = scan[j].sort((a, b) => a - b);
      let i = 0;
      for (let a = 0; a < stride; a++) {
        while (i < row.length && a + west >= row[i]) i++;
        if (!(i & 1)) field[j * stride + a] *= -1;
      }
    }
  return field;
}
export const coastGrid = distances(shores, true, 32);
const roadsGrid = distances(roads, false, 12);
export function sample(grid: Float32Array, x: number, z: number, out: number) {
  if (x < west || x >= east || z < north || z >= south) return out;
  const a = Math.floor(x),
    b = Math.floor(z),
    i = index(a, b),
    u = x - a,
    v = z - b;
  return (
    (grid[i] * (1 - u) + grid[i + 1] * u) * (1 - v) +
    (grid[i + stride] * (1 - u) + grid[i + stride + 1] * u) * v
  );
}
export const coastAt = (x: number, z: number) => sample(coastGrid, x, z, -32);
export const roadAt = (x: number, z: number) => sample(roadsGrid, x, z, 12);
export function district(x: number, z: number) {
  const land = landmass(x, z);
  if (land === "ember") return "黑岩海岸";
  if (land === "frost") return "北境雪原";
  if (z < -290) return "望雪隘口";
  if (x < -175 && z > -149) return "暮潮原野";
  if (x < -80 && z < -135) return "風鈴谷";
  if (z < -198) return "王城山道";
  if (x > 115 && z < -55) return "楓林山徑";
  if (z < -90) return "白樺湖畔";
  return z > 35 ? "南岬海岸" : "蜜灣原野";
}
