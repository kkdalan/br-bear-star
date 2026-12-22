import { gardenFountain } from "./basin";
import { roseBeds } from "./roseBeds";
import { conservatoryRoof } from "./chandelier";
import * as T from "three";
import {
  Bricks,
  brass,
  walnut,
  milk,
  lantern,
  sides,
  finishMould,
} from "../../buildings/kit";
import { group } from "../../../core/shapes";
import { quilt, bedX, bedZ } from "../../buildings/bed";
import {
  upperY,
  upperHeight,
  rooms,
  landing,
  galleryFree,
  doorPost,
  galleryCeiling,
} from "./upperFloor";
import type { Orbit } from "../../../camera/orbit";

const wine = 0x891935,
  linen = 0xf8dbae,
  midnight = 0x1d253e;
const glass = finishMould(
  new T.BoxGeometry(),
  new T.MeshPhysicalMaterial({
    color: 0xa5d9fc,
    transparent: true,
    opacity: 0.085,
    depthWrite: false,
    roughness: 0.12,
    metalness: 0.32,
  }),
);
function sconce(b: Bricks) {
  b.post(walnut, 0, 0, 0, 0.117, 0.52);
  b.part(lantern, 0xffd77e, 0, 0.213, 0.136, 0.109, 0.285, 0.109);
  for (const y of [0.058, 0.386]) b.post(brass, 0, y, 0.136, 0.147, 0.065);
}
function panels(b: Bricks, width: number) {
  const height = upperHeight + 0.08;
  b.box(0xa57354, 0, height / 2 - 0.02, 0, width, height, 0.18);
  b.box(walnut, 0, 0.68, 0, width, 1.36, 0.22);
  for (const y of [0.13, 1.36, height - 0.49, height - 0.17])
    b.box(brass, 0, y, 0, width, 0.058, 0.26);
}
function corridor(b: Bricks, length: number, width = 4.2) {
  b.box(0xf8ddb6, 0, -0.102, 0, length, 0.203, width);
  b.box(wine, 0, 0.018, 0, length, 0.036, 2.8);
  const ceiling = b.at(0, upperHeight, 0);
  ceiling.box(midnight, 0, 0.1, 0, length, 0.2, width + 0.01);
  for (const k of sides) {
    b.box(brass, 0, 0.04, 1.27 * k, length, 0.012, 0.046);
    ceiling.box(walnut, 0, -0.14, k * 1.96, length, 0.32, 0.29);
  }
  for (let j = 0; j < length - 1; j += 3.25) {
    const x = j - length / 2 + 1.53;
    b.at(x, 0.041, 0, 0.785).box(brass, 0, 0, 0, 0.18, 0.008, 0.18);
    const p = ceiling.at(x, 0, 0);
    p.box(walnut, 0, -0.085, 0, 0.15, 0.19, width);
    p.post(brass, 0, -0.43, 0, 0.031, 0.79);
    p.part(lantern, 0xffdd93, 0, -0.85, 0, 0.212, 0.39, 0.212);
    for (const y of [-1.07, -0.66]) p.post(brass, 0, y, 0, 0.229, 0.068);
  }
}
function suite(b: Bricks, accent: number) {
  b.box(0xbb8353, 0, -0.11, 3.2, 6.5, 0.21, 6.4);
  const h = upperHeight;
  const windowHeight = h - 0.74;
  b.box(0xffebca, 0, h + 0.09, 3.2, 6.55, 0.18, 6.49);
  b.box(accent, 0, 0.01, 3.2, 5.2, 0.025, 4.71);
  for (const s of sides) {
    b.box(brass, 2.45 * s, 0.026, 3.2, 0.037, 0.007, 4.45);
    b.box(brass, 0, 0.026, 3.2 + s * 2.2, 4.91, 0.007, 0.04);
    panels(b.at(3.25 * s, 0, 3.2, Math.PI / 2), 6.4);
    panels(b.at((3.25 + doorPost) * 0.5 * s, 0, 0), 3.25 - doorPost);
    b.post(walnut, s * doorPost, 1.8, 0, 0.147, 3.6);
    for (const y of [0.18, 3.45])
      b.post(brass, s * doorPost, y, 0, 0.183, 0.27);
    sconce(b.at(2.39 * s, 2.55, -0.12, Math.PI));
    // Open carved double doors folded against the jambs.
    const door = b.at(2.49 * s, 0, 0.19, Math.PI / 2);
    door.box(accent, 0, 1.69, 0, 0.096, 3.38, 1.33);
    for (const y of [0.31, 1.26, 3.14])
      door.box(brass, 0, y, 0, 0.132, 0.047, 1.14);
    for (const k of sides)
      door.box(brass, 0, 1.72, k * 0.55, 0.132, 2.86, 0.041);
    door.dome(brass, -0.096, 1.33, -s * 0.445, 0.09);
    b.box(walnut, 3.03 * s, h / 2, 6.4, 0.44, h + 0.08, 0.28);
    for (let i = 0; i < 5; i++) {
      const x = s * (2.54 + i * 0.104);
      b.dome(
        accent,
        x,
        h / 2,
        6.12,
        0.149,
        h / 2 + 0.02,
        0.159 + 0.035 * (i % 2),
      );
      b.post(brass, x, h * 0.37, 6.12, 0.153, 0.114);
    }
  }
  b.box(walnut, 0, (h + 3.43) / 2, 0, 3.73, h - 3.43 + 0.04, 0.22);
  for (const y of [h - 0.41, h - 0.09])
    b.box(brass, 0, y, 0, 3.76, 0.058, 0.26);
  b.box(brass, 0, 3.48, 0, 3.88, 0.097, 0.33);
  b.at(0, 4, -0.142, 0, 0.785).box(brass, 0, 0, 0, 0.421, 0.421, 0.071);
  b.box(walnut, 0, h - 0.35, 6.4, 6.45, 0.8, 0.28);
  b.part(glass, 0xffffff, 0, windowHeight / 2, 6.4, 5.62, windowHeight, 0.034);
  for (const x of [-2.75, -1.34, 1.34, 2.75])
    b.box(walnut, x, windowHeight / 2, 6.4, 0.074, windowHeight + 0.02, 0.13);
  for (const y of [0.09, windowHeight - 0.9, windowHeight - 0.04])
    b.box(brass, 0, y, 6.4, 5.61, 0.062, 0.17);
  // Balcony outside the full-height glazing.
  b.box(linen, 0, -0.11, 6.91, 6.5, 0.19, 1.14);
  b.box(brass, 0, 0.89, 7.37, 6.5, 0.067, 0.072);
  for (let j = -8; j <= 8; j++)
    b.post(midnight, j * 0.38, 0.425, 7.37, 0.025, 0.857);
}
export function galleries(parent: T.Group) {
  const g = group(parent, -86, upperY - parent.position.y, 0),
    b = new Bricks();

  const covers = rooms.map(({ x, z, nx, nz, bed }, i) => {
    const color = [wine, 0x1c5a54, 0x243b69, 0x643c68][i % 4];
    suite(b.at(x, 0, z, Math.atan2(nx, nz)), color);
    const furniture = b
      .at(x, 0, z, Math.atan2(nx, nz))
      .at(0, 0, nx ? 6.4 : 0, nx ? Math.PI : 0);
    // Brass reading lamp, walnut console and books along the wall opposite the bed.
    furniture.box(walnut, -2.93, 0.71, 3.27, 0.56, 0.16, 1.72);
    for (const end of [-1, 1])
      furniture.box(walnut, -2.93, 0.35, 3.27 + 0.68 * end, 0.49, 0.7, 0.124);
    furniture.post(brass, -2.87, 1.16, 3.57, 0.043, 0.78);
    furniture.post(brass, -2.87, 0.84, 3.57, 0.158, 0.09);
    furniture.spire(linen, -2.87, 1.57, 3.57, 0.285, 0.34);
    furniture.part(lantern, 0xffbe61, -2.87, 1.44, 3.57, 0.082, 0.16, 0.082);
    for (let n = 0; n < 3; n++)
      furniture
        .at(-2.87, 0.843 + 0.109 * n, 2.91, n * 0.17)
        .box([wine, midnight, 0x346550][n], 0, 0, 0, 0.41, 0.105, 0.51);
    const base = b.at(bed.x + bedX, 0, bed.z + bedZ + 255);
    base.box(walnut, 0, 0.32, 0, 2.18, 0.35, 3.22);
    base.box(milk, 0, 0.59, 0, 2.1, 0.29, 3.12);
    base.dome(milk, 0, 0.85, -1.13, 0.84, 0.19, 0.42);
    base.box(walnut, 0, 0.74, -1.61, 2.21, 1.46, 0.138);
    base.box(color, 0, 1.05, -1.56, 2.14, 0.81, 0.084);
    for (const s of sides) {
      base.post(walnut, 1.08 * s, 0.77, -1.61, 0.076, 1.49);
      base.dome(brass, 1.08 * s, 1.55, -1.61, 0.097);
      base.post(walnut, 1.08 * s, 0.37, 1.57, 0.082, 0.75);
      base.dome(brass, 1.08 * s, 0.84, 1.57, 0.086);
    }
    const cover = quilt(base, g, (["bear", "cat", "dog"] as const)[i % 3]);
    cover.name = "guest-cover-" + i;
    return cover;
  });
  corridor(b.at((landing + 125) / 2, 0, 0), 125 - landing);
  for (const s of sides) {
    // Join the cross halls exactly to the room walls and bridge the rounded
    // slab edges with a recessed stone sill at each return.
    for (const x of [99.125, 122.875]) {
      corridor(b.at(x, 0, s * 10.65, Math.PI / 2), 17.1, 4.25);
      b.box(linen, x, -0.14, 2.1 * s, 4.25, 0.18, 0.18);
    }
    for (const x of [101.25, 120.75])
      b.box(linen, x, -0.14, s * 17.1, 0.18, 0.18, 4.2);
    corridor(b.at(111, 0, s * 17.1), 19.5);
    panels(b.at((97 + landing) / 2, 0, 2.1 * s), 97 - landing);
    panels(b.at(97, 0, 6.175 * s, Math.PI / 2), 8.15);
    panels(b.at(97, 0, 17.975 * s, Math.PI / 2), 2.45);
    panels(b.at(99.125, 0, 19.2 * s), 4.25);
    panels(b.at(122.875, 0, 19.2 * s), 4.25);
    for (const z of [3.5, 6.5, 9.5])
      sconce(b.at(97.15, 2.55, z * s, Math.PI / 2));
    // Twin indoor gardens framed by the central rooms and the return galleries.
    const garden = b.at(111, 0, s * 11.75);
    conservatoryRoof(garden.at(0, upperHeight, 0));
    const planting = new Bricks();
    roseBeds(planting, s);
    planting.finish(garden.mount(g));
    for (const k of sides) {
      garden.box(walnut, 9.75 * k, 0.44, 0, 0.14, 0.89, 6.5);
      garden.box(brass, 9.75 * k, 0.91, 0, 0.2, 0.075, 6.5);
    }
    garden.box(walnut, 0, 0.37, 3.25 * s, 19.5, 0.77, 0.16);
    garden.box(brass, 0, 0.784, 3.25 * s, 19.5, 0.072, 0.22);
    gardenFountain(garden, g);
  }
  b.finish(g);
  return covers;
}

// Stop the orbit at walls and door frames but let it look along the whole gallery.
export function galleryView(orbit: Orbit, p: T.Vector3) {
  const dir = new T.Vector3(
    Math.sin(orbit.yaw),
    Math.tan(T.MathUtils.clamp(orbit.pitch, -0.25, 1.04)),
    Math.cos(orbit.yaw),
  );
  const cam = orbit.camera;
  let d = 0.16;
  while (
    d < 4.7 / orbit.zoom &&
    galleryFree(p.x + dir.x * d, p.z + dir.z * d, 0.31, p.y + 1.43 + dir.y * d)
  )
    d += 0.055;
  p.y += d < 2.6 ? 1.02 : 1.43;
  cam.position.copy(p).addScaledVector(dir, d - 0.08);
  cam.position.y = T.MathUtils.clamp(
    cam.position.y,
    upperY + (d < 2.6 ? 3.14 : 0.54),
    Math.min(
      galleryCeiling(p.x, p.z),
      galleryCeiling(cam.position.x, cam.position.z),
    ) - 0.16,
  );
  cam.zoom = d < 2.6 ? 0.34 : 0.47;
  cam.updateProjectionMatrix();
  cam.lookAt(p);
}
