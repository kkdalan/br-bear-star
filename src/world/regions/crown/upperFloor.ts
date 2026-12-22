import type { Vector3 } from "three";
import { bedX, bedZ } from "../../buildings/bed";
export const floorY = 31.12,
  rise = 3.36,
  firstStep = 90.95,
  landing = firstStep + 4.5,
  hallWall = firstStep + 0.45,
  tableX = 83.95,
  tableWidth = 9.28,
  upperHeight = 6.2;
export function palaceFloor(x: number, z: number) {
  if (Math.abs(z + 255) > 1.83) return floorY;
  return (
    floorY +
    rise * Math.min(1, Math.max(0, (x - firstStep) / (landing - firstStep)))
  );
}

// Coordinates in the gallery use world X and signed distance from the grand stair.
// Rooms share the same footprint definitions for their door, walls, bed and camera.
// 0.80 m covers the widest head. Keep room for fur, head sway, door trim and fittings.
export const plushRadius = 0.915,
  doorPost = 1.82,
  doorClear = doorPost - 0.19;
export const upperY = floorY + rise;
export const rooms: {
  x: number;
  z: number;
  nx: number;
  nz: number;
  bed: { kind: "guest"; x: number; z: number };
}[] = [];
function room(x: number, z: number, nx: number, nz: number) {
  const cx = x + nx * 3.2,
    cz = z + nz * 3.2;
  rooms.push({
    x,
    z,
    nx,
    nz,
    bed: {
      kind: "guest",
      x: cx + 2.017 * nz + 0.73 * nx - bedX,
      z: cz - 255 + 1.45 * nx - bedZ,
    },
  });
}
for (const s of [-1, 1]) {
  for (const x of [104.5, 111, 117.5]) {
    room(x, 2.1 * s, 0, s);
    room(x, 19.2 * s, 0, s);
  }
  for (const z of [3.25, 9.75, 16.25]) room(125, z * s, 1, 0);
  room(97, s * 13.5, -1, 0);
}
export const beds = rooms.map((r) => r.bed);
export function roomAt(x: number, z: number) {
  return rooms.findIndex((r) => {
    const along = (x - r.x) * r.nx + (z - r.z) * r.nz;
    return (
      along > 0 &&
      along < 6.4 &&
      Math.abs((x - r.x) * r.nz - (z - r.z) * r.nx) < 3.25
    );
  });
}

// Separate the wall centre line from the inside edge of the moulding.
// Include the folded doors and the reading console in both sight and walking tests.
export function galleryFree(
  x: number,
  worldZ: number,
  r = plushRadius,
  eyeY = upperY,
) {
  const z = worldZ + 255,
    d = Math.abs(z);
  // Let the camera back over the stairs when crossing the landing.
  if (r < 0.45 && x >= firstStep && x < landing && d < 1.12) return true;
  const margin = r + 0.175;
  const inCrossing =
    x >= 97 + margin &&
    x <= 125 - margin &&
    d < 19.2 - margin &&
    (x <= 101.25 - margin || x >= 120.75 + margin || d > 15 + margin);
  if (
    inCrossing ||
    (x >= landing - 0.65 && x <= 125 - margin && d <= 2.1 - margin)
  )
    return true;
  for (const room of rooms) {
    const depth = (x - room.x) * room.nx + (z - room.z) * room.nz;
    const side = (x - room.x) * room.nz - (z - room.z) * room.nx;
    const cross = Math.abs(side);
    if (depth < -margin - 0.01 || depth > 6.4 - margin || cross > 3.25 - margin)
      continue;
    // A camera looking down at the garden can cross the lintel even
    // when both ends of its sight line are well clear of the door.
    if (Math.abs(depth) < 0.18 + r && eyeY + r >= upperY + 3.41) continue;
    // Hold the aperture until the entire head has cleared both door handles.
    if (depth < r + 0.39 && cross > doorClear - r) continue;
    if (
      depth > 2.2 - r &&
      depth < 4.23 + r &&
      side * (room.nx ? -1 : 1) < -2.62 + r
    )
      continue;
    if (depth > 5.79 - r && cross > 2.33 - r) continue;
    if (r > 0.45) {
      const dx = Math.max(0, Math.abs(x - room.bed.x - bedX) - 1.08);
      const dz = Math.max(0, Math.abs(worldZ - room.bed.z - bedZ) - 1.59);
      if (Math.hypot(dx, dz) < r - 0.02) return false;
    }
    return true;
  }
  return false;
}

export function galleryCeiling(x: number, z: number) {
  const nearDoor = rooms.some(
    (room) =>
      Math.abs((x - room.x) * room.nx + (z + 255 - room.z) * room.nz) < 1.15 &&
      Math.abs((x - room.x) * room.nz - (z + 255 - room.z) * room.nx) < 2.51,
  );
  if (nearDoor) return upperY + 3.38;
  // The camera can back over the lower ceiling on the banquet stairs.
  if (x < landing && Math.abs(z + 255) < 2.1) return upperY + 5.2;
  return upperY + upperHeight - 0.35;
}
export function upstairsAt(p: Vector3, wasUpstairs: boolean) {
  if (wasUpstairs)
    return (
      p.x >= 90 &&
      p.x <= 132 &&
      Math.abs(p.z + 255) <= 26 &&
      (p.x >= landing || Math.abs(p.z + 255) > 2)
    );
  return p.x >= landing && p.x < landing + 0.76 && Math.abs(p.z + 255) < 1.28;
}

export function walkGallery(
  p: Vector3,
  delta: Vector3,
  others: readonly Vector3[],
) {
  const n = Math.ceil(delta.length() / 0.12);
  // Recover a save made against an older door jamb without trapping the player.
  if (!galleryFree(p.x, p.z)) {
    let found = false;
    for (let ring = 1; ring <= 18 && !found; ring++)
      for (let i = 0; i < 24; i++) {
        const x = p.x + Math.sin((i * Math.PI) / 12) * ring * 0.08,
          z = p.z + Math.cos((i * Math.PI) / 12) * ring * 0.08;
        if (galleryFree(x, z)) {
          p.x = x;
          p.z = z;
          found = true;
          break;
        }
      }
  }
  const clear = (x: number, z: number) =>
    galleryFree(x, z) &&
    others.every(
      (q) => Math.abs(q.y - upperY) > 2 || Math.hypot(q.x - x, q.z - z) > 1.52,
    );
  for (let i = 0; i < n; i++) {
    const x = p.x + delta.x / n,
      z = p.z + delta.z / n;
    if (clear(x, p.z)) p.x = x;
    if (clear(p.x, z)) p.z = z;
  }
}
