import { grassField, terrainMaterial } from "../botany/turf";
import * as T from "three";
import { Bricks, lantern, brass, iron, milk, walnut } from "../buildings/kit";
import { group, shape } from "../../core/shapes";
import {
  regions,
  type Region,
  type Bridge,
  elevation,
  deckHeight,
  pathData,
} from "./regions";
import { bridgeShape } from "./bridges";
import { sequence, woodland } from "./sites";

export function groundTexture(r: Region) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1536;
  const c = canvas.getContext("2d")!,
    rand = sequence(r.r + 145);
  const scale = canvas.width / (2 * r.r);
  c.scale(scale, scale);
  c.translate(r.r, r.r);
  const palette = r.palette;
  const wash = c.createRadialGradient(0, 0, 0, 0, 0, r.r);
  wash.addColorStop(0, palette[0]);
  wash.addColorStop(0.69, palette[1]);
  wash.addColorStop(0.84, palette[0]);
  wash.addColorStop(0.94, palette[2]);
  wash.addColorStop(1, r.biome ? palette[2] : "#f3d797");
  c.fillStyle = wash;
  c.fillRect(-r.r, -r.r, 2 * r.r, 2 * r.r);
  for (let i = 0; i < 1700; i++) {
    const x = (rand() * 2 - 1) * r.r,
      z = (rand() * 2 - 1) * r.r,
      w = 0.3 + rand() * 2;
    const tint = c.createRadialGradient(x, z, 0, x, z, w);
    tint.addColorStop(0, rand() > 0.54 ? "#f7ec9b40" : "#215b4a26");
    tint.addColorStop(1, "#76884e00");
    c.fillStyle = tint;
    c.fillRect(x - w, z - w, w * 2, w * 2);
  }
  for (const t of woodland)
    if (t.region === r) {
      const x = t.x - r.x,
        z = t.z - r.z;
      const shade = c.createRadialGradient(x, z, 0, x, z, 2.6);
      shade.addColorStop(0, "#233a29aa");
      shade.addColorStop(0.4, "#264d3860");
      shade.addColorStop(1, "#23443200");
      c.fillStyle = shade;
      c.fillRect(x - 3, z - 3, 6, 6);
    }
  const trail = new Path2D(pathData(r));
  c.lineJoin = c.lineCap = "round";
  for (const [w, col] of [
    [3.24, "#75623f4a"],
    [3.05, r.trailColors?.[0] ?? (r.paving ? "#b49881" : "#cca16b")],
    [2.78, r.trailColors?.[1] ?? (r.paving ? "#cbbda6" : "#ddc296")],
  ] as const) {
    c.lineWidth = w;
    c.strokeStyle = col;
    c.stroke(trail);
  }
  if (r.paving) {
    // Stamp staggered stone pavers only inside the mountain paths.
    const mask = document.createElement("canvas");
    mask.width = mask.height = canvas.width;
    const m = mask.getContext("2d")!;
    m.setTransform(c.getTransform());
    m.lineWidth = 2.77;
    m.lineJoin = m.lineCap = "round";
    m.stroke(trail);
    m.globalCompositeOperation = "source-in";
    m.fillStyle = "#b0a18e";
    m.fillRect(-r.r, -r.r, r.r * 2, r.r * 2);
    m.globalCompositeOperation = "source-atop";
    for (let j = -80; j <= 80; j++)
      for (let i = -53; i <= 53; i++) {
        m.fillStyle = ["#ccbfaa", "#c7b7a1", "#d4c7b2", "#ccbcac"][
          Math.floor(rand() * 4)
        ];
        m.beginPath();
        m.roundRect(i * 0.69 + (j % 2) * 0.345, j * 0.45, 0.657, 0.432, 0.048);
        m.fill();
      }
    c.drawImage(mask, -r.r, -r.r, r.r * 2, r.r * 2);
    c.beginPath();
    c.arc(0, 0, 11.8, 0, Math.PI * 2);
    c.fillStyle = "#e1cebd";
    c.fill();
    c.save();
    c.clip();
    for (let j = -23; j <= 23; j++)
      for (let k = -16; k <= 16; k++) {
        c.fillStyle = ["#cdbbaa", "#d6c0ae", "#e4d4c4", "#e7d7bf"][
          Math.floor(rand() * 4)
        ];
        c.fillRect(k * 0.82 + (j % 2) * 0.41, j * 0.54, 0.79, 0.51);
      }
    c.restore();
  }
  for (let i = 0; i < 80000; i++) {
    c.fillStyle = i % 3 ? "#fffcd434" : "#54402515";
    c.fillRect(
      (rand() * 2 - 1) * r.r,
      (rand() * 2 - 1) * r.r,
      0.028 + rand() * 0.097,
      0.025 + rand() * 0.044,
    );
  }
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 6;
  return tex;
}
export function makeLand(scene: T.Scene, r: Region) {
  const geo = new T.RingGeometry(
    0,
    r.r,
    r.biome === "ocean" ? 384 : 180,
    r.biome === "ocean" ? 232 : 92,
  );
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = -p.getY(i),
      a = Math.atan2(z, x),
      d = Math.hypot(x, z);
    const rim = T.MathUtils.smoothstep(d, r.r - 1, r.r);
    const spread =
      1 +
      (rim * (0.75 + 0.43 * Math.sin(5 * a + r.r) + 0.29 * Math.sin(9 * a))) /
        r.r;
    p.setXYZ(i, x * spread, -z * spread, elevation(r, x, z));
  }
  geo.computeVertexNormals();
  const land = shape(
    scene,
    geo,
    terrainMaterial(groundTexture(r), r.biome),
    r.x,
    0.002,
    r.z,
  );
  land.name = "land-" + r.id;
  land.rotation.x = -Math.PI / 2;
  if (!r.biome)
    land.userData.tend = grassField(
      scene,
      (land.material as T.MeshStandardMaterial).map!.image as HTMLCanvasElement,
      r.x,
      r.z,
      r.r,
      (x, z) => elevation(r, x, z),
    );
  return land;
}
export function sign(
  scene: T.Scene,
  x: number,
  y: number,
  z: number,
  yaw: number,
  label: string,
  color: string,
  back = label,
) {
  const g = group(scene, x, y, z);
  g.rotation.y = yaw;
  g.userData.occluder = { radius: 1.47, top: 2.58, base: 1.52, trunk: 0.13 };
  const board = new Bricks();
  board.post(walnut, 0, 1.16, 0, 0.095, 2.62);
  board.box(walnut, 0, 2.05, 0, 2.82, 0.87, 0.16);
  board.box(milk, 0, 2.05, 0.08, 2.73, 0.78, 0.045);
  for (const s of [-1, 1]) board.disc(brass, 1.23 * s, 2.05, 0.12, 0.055, 0.03);
  board.box(milk, 0, 2.05, -0.08, 2.73, 0.78, 0.045);
  for (const s of [-1, 1])
    board.disc(brass, 1.23 * s, 2.05, -0.12, 0.055, 0.03);
  board.finish(g);
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const c = canvas.getContext("2d")!;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = '800 88px "PingFang TC",sans-serif';
  c.fillStyle = color;
  c.fillText(label, 256, 68, 498);
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  const mesh = shape(
    g,
    new T.PlaneGeometry(2.33, 0.59),
    new T.MeshBasicMaterial({ map: tex, transparent: true }),
    0,
    2.05,
    0.109,
  );
  mesh.castShadow = false;
  const reverse = mesh.clone();
  reverse.position.z = -0.109;
  reverse.rotation.y = Math.PI;
  if (back !== label) {
    const side = document.createElement("canvas");
    side.width = 512;
    side.height = 128;
    const ctx = side.getContext("2d")!;
    ctx.fillStyle = color;
    ctx.font = c.font;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(back, 256, 68, 498);
    const ink = new T.CanvasTexture(side);
    ink.colorSpace = T.SRGBColorSpace;
    ink.anisotropy = 4;
    reverse.material = new T.MeshBasicMaterial({ map: ink, transparent: true });
  }
  g.add(reverse);
}
// The same arched height function drives the collision surface, boards and rails.
export function makeBridge(scene: T.Scene, b: Bridge) {
  const root = group(scene, b.x, 0, b.z);
  root.rotation.y = Math.atan2(b.u, b.v);
  root.name = "bridge-" + b.from.id + "-" + b.to.id;
  const t = new Bricks();
  const stone = b.to.paving;
  const length = b.length;
  const h = (d: number) => deckHeight(b, b.x + b.u * d, b.z + b.v * d);
  const n = Math.ceil(length / 0.42),
    step = length / n;
  for (let i = 0; i < n; i++) {
    const d = (i + 0.5) * step,
      slope = (h(d + 0.1) - h(d - 0.1)) * 5;
    const plank = t.at(0, h(d), d, 0, 0, -Math.atan(slope));
    plank.box(
      (stone
        ? [0xd1c4b2, 0xc3b5a5, 0xd9cfc2]
        : [0xb88762, 0xb1794e, 0x9f704d, 0xb68158])[i % (stone ? 3 : 4)],
      0,
      -0.128,
      0,
      bridgeShape.halfWidth * 2,
      0.25,
      step - 0.007,
    );
    for (const s of [-1, 1])
      plank.stud(stone ? 0xb19b83 : 0x77503c, 2.05 * s, 0, 0, 0.04, 0.014);
  }
  const sections = Math.ceil(length / 2.65);
  const rail = stone ? 0x8a7771 : (b.to.rail ?? 0x83462e);
  for (let i = 0; i <= sections; i++) {
    const d = (i * length) / sections;
    for (const s of [-1, 1]) {
      const x = s * bridgeShape.railOffset;
      t.box(rail, x, h(d) - 0.3, d, 0.29, 3.16, 0.31);
      t.box(milk, x, h(d) + 1.27, d, 0.35, 0.11, 0.34);
      t.dome(brass, x, h(d) + 1.39, d, 0.135);
      if (i % 3 === 0) {
        t.post(iron, x, h(d) + 1.58, d, 0.098, 0.52);
        t.part(
          lantern,
          0xffdb8a,
          x,
          h(d) + 1.98,
          d,
          bridgeShape.lampRadius,
          0.45,
          bridgeShape.lampRadius,
        );
        t.spire(iron, x, h(d) + 2.31, d, 0.31, 0.26);
        t.dome(brass, x, h(d) + 2.47, d, 0.066);
      }
      if (i === sections) continue;
      const next = ((i + 1) * length) / sections,
        delta = h(next) - h(d),
        l = next - d;
      const frame = t.at(
        x,
        (h(d) + h(next)) / 2,
        d + l / 2,
        0,
        0,
        -Math.atan2(delta, l),
      );
      for (const y of [0.36, 1.02])
        frame.box(rail, 0, y, 0, 0.156, 0.155, Math.hypot(l, delta) + 0.06);
      if (stone)
        for (let j = -1; j <= 1; j++)
          frame.post(0xf5dfc4, 0, 0.68, (j * l) / 4, 0.117, 0.72);
    }
  }
  t.finish(root);
  for (const s of [-1, 1]) {
    const d = s === 1 ? 0 : length,
      side = 4.05 * s;
    const dest = s === 1 ? b.to : b.from;
    sign(
      scene,
      b.x + d * b.u + b.v * side,
      0,
      b.z + d * b.v - b.u * side,
      Math.atan2(-s * b.u, -s * b.v),
      dest.name,
      dest.signColor ?? "#664327",
      s === 1 ? b.from.name : b.to.name,
    );
  }
  // A single low-poly ribbon is sufficient for pointer picking, including plank gaps.
  const geom = new T.PlaneGeometry(2 * bridgeShape.halfWidth, length, 1, n);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const d = length / 2 - pos.getY(i);
    pos.setXYZ(i, pos.getX(i), h(d), d);
  }
  const pick = new T.Mesh(
    geom,
    new T.MeshBasicMaterial({ visible: false, side: T.DoubleSide }),
  );
  root.add(pick);
  return pick;
}
export function directions(scene: T.Scene) {
  for (const region of regions)
    for (const {
      at: [x, z],
      yaw,
      label,
      color,
    } of region.signs ?? [])
      sign(
        scene,
        region.x + x,
        elevation(region, x, z),
        region.z + z,
        yaw,
        label,
        color,
      );
}
