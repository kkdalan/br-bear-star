import * as T from "three";
import type { Shop } from "./dimensions";
import type { Bricks } from "./kit";
export type Home = Extract<Shop, { kind: "home" }>;
export const bedX = -2.43,
  bedZ = -2.36;
export type BedSite = Home | { kind: "guest"; x: number; z: number };
export function byBed(home: BedSite, x: number, z: number) {
  const dx = Math.max(0, Math.abs(x - home.x - bedX) - 1.08);
  const dz = Math.max(0, Math.abs(z - home.z - bedZ) - 1.59);
  return Math.hypot(dx, dz) < 1.26;
}
const palettes = {
  bear: ["#ad4435", "#ef9461", "#ffdaa4"],
  cat: ["#d96695", "#ffaabd", "#fff2df"],
  dog: ["#257b72", "#61b5a4", "#ffe394"],
};
export function quilt(bed: Bricks, room: T.Group, owner: Home["owner"]) {
  const [dark, medium, light] = palettes[owner];
  const cloth = document.createElement("canvas");
  cloth.width = cloth.height = 512;
  const c = cloth.getContext("2d")!;
  c.fillStyle = dark;
  c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 6; j++) {
      const x = (i * 512) / 6,
        y = (j * 512) / 6;
      c.fillStyle = (i + j) % 2 ? medium : dark;
      c.fillRect(x, y, 86, 86);
      c.strokeStyle = light;
      c.setLineDash([4, 4]);
      c.lineWidth = 1.6;
      c.strokeRect(x + 5, y + 5, 75, 75);
      if ((i + j) % 2) continue;
      c.save();
      c.translate(x + 43, y + 43);
      c.fillStyle = light;
      const petals = owner === "cat" ? 5 : owner === "dog" ? 4 : 0;
      if (petals) {
        for (let n = 0; n < petals; n++) {
          c.rotate((Math.PI * 2) / petals);
          c.beginPath();
          c.ellipse(0, 11, 7, 12, 0, 0, Math.PI * 2);
          c.fill();
        }
      } else {
        c.beginPath();
        c.ellipse(0, 7, 14, 11, 0, 0, Math.PI * 2);
        c.fill();
        for (const k of [-1, 1])
          for (const l of [1, 2]) {
            c.beginPath();
            c.arc(
              k * (l === 1 ? 6 : 16),
              l === 1 ? -12 : -6,
              5,
              0,
              Math.PI * 2,
            );
            c.fill();
          }
      }
      c.restore();
    }
  c.fillStyle = light;
  c.fillRect(0, 465, 512, 47);
  c.fillRect(0, 0, 512, 10);
  const map = new T.CanvasTexture(cloth);
  map.colorSpace = T.SRGBColorSpace;
  const geo = new T.PlaneGeometry(1, 1, 72, 72);
  const flat = geo.attributes.position,
    raised = flat.clone(),
    folded = flat.clone(),
    lifted = flat.clone();
  for (let i = 0; i < flat.count; i++) {
    const u = geo.attributes.uv.getX(i),
      v = geo.attributes.uv.getY(i);
    const a = (u - 0.5) * 2,
      edge = Math.max(0, (Math.abs(a) - 0.75) * 4);
    const x = a * 1.36 - Math.sign(a) * 0.19 * edge ** 2;
    const z = 1.52 - 2.19 * v;
    const puff = Math.abs(
      Math.sin(u * Math.PI * 6) * Math.sin(v * Math.PI * 6),
    );
    const y =
      0.87 +
      0.065 * puff +
      0.098 * Math.exp(-((v - 0.947) ** 2) * 800) -
      0.51 * edge ** 2 +
      0.024 * Math.sin(v * 32) * edge;
    flat.setXYZ(i, x, y, z);
    // Keep a broad shoulder span over the paws, tapering toward the feet.
    // The hem stops below the chin and lifts over the knees during a pull.
    const side = 1 - T.MathUtils.smoothstep(Math.abs(x), 0.49, 1.13);
    const foot = T.MathUtils.smoothstep(v, 0.09, 0.46);
    const chest = T.MathUtils.smoothstep(v, 0.46, 1);
    const height = side * foot * (0.585 + 0.15 * chest - 0.085 * x * x);
    folded.setXYZ(i, x, y + 0.11 * v, z + 1.7 * v);
    raised.setXYZ(i, x, y + height, z + 0.71 * v);
    lifted.setXYZ(i, x, y + side * foot * (0.32 + 0.125 * v), z);
  }
  geo.morphAttributes.position = [raised, folded, lifted];
  geo.computeVertexNormals();
  const cover = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ map, side: T.DoubleSide, roughness: 1 }),
  );
  cover.name = "quilt-" + owner;
  cover.receiveShadow = cover.castShadow = true;
  bed.mount(room).add(cover);
  return cover;
}
