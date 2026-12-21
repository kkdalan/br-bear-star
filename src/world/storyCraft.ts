import * as T from "three";
import { ball, box, group, line, shape, lathe } from "../core/shapes";
import { sequence } from "../core/sequence";
import { hide, metal, timber } from "../items/materials";

const brass = metal(0xc99754),
  iron = metal(0x4e4844),
  oak = timber(0x72422b),
  rope = hide(0xc99b63);
const tau = 2 * Math.PI;
function panel(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext("2d")!;
}
function painted(c: CanvasRenderingContext2D, relief: number) {
  const rand = sequence(385);
  for (let i = 0; i < (c.canvas.width * c.canvas.height) / 7; i++) {
    c.fillStyle = i % 2 ? "#371b1020" : "#fff6da28";
    c.fillRect(
      rand() * c.canvas.width,
      rand() * c.canvas.height,
      1 + rand() * 3,
      1,
    );
  }
  const map = new T.CanvasTexture(c.canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.MeshStandardMaterial({
    map,
    bumpMap: map,
    bumpScale: relief,
    roughness: 0.83,
  });
}
export function strawTarget(g: T.Group) {
  const c = panel(768, 768),
    random = sequence(391);
  c.translate(384, 384);
  for (const [i, col] of [
    "#684227",
    "#f6dfad",
    "#a32c24",
    "#ffebbf",
    "#db8b20",
  ].entries()) {
    c.beginPath();
    c.arc(0, 0, 384 - i * 76, 0, tau);
    c.fillStyle = col;
    c.fill();
  }
  // Wound straw fibres and small dark punctures concentrated near the bullseye.
  for (let i = 0; i < 6500; i++) {
    const r = random() * 383,
      a = random() * tau;
    c.strokeStyle = i % 2 ? "#35170842" : "#fffad34a";
    c.lineWidth = random() * 2.2;
    c.beginPath();
    c.arc(0, 0, r, a, a + random() * 0.28);
    c.stroke();
  }
  for (let i = 0; i < 65; i++) {
    const a = random() * tau,
      r = 320 * random() ** 2;
    c.fillStyle = "#3b1916aa";
    c.beginPath();
    c.ellipse(r * Math.cos(a), r * Math.sin(a), 1 + random() * 4, 2, a, 0, tau);
    c.fill();
  }
  const board = group(g, 0, 1.25, 0.17);
  shape(board, new T.CylinderGeometry(0.77, 0.77, 0.25, 64), oak).rotation.x =
    Math.PI / 2;
  shape(board, new T.CircleGeometry(0.756, 64), painted(c, 0.017), 0, 0, 0.127);
  for (let i = 0; i < 5; i++)
    shape(
      board,
      new T.TorusGeometry(0.77, 0.026, 7, 56),
      rope,
      0,
      0,
      -0.105 + i * 0.054,
    );
  for (let i = 0; i < 8; i++) {
    const a = (i * tau) / 8;
    ball(
      board,
      brass,
      0.71 * Math.sin(a),
      0.71 * Math.cos(a),
      0.133,
      0.023,
      0.023,
      0.012,
    );
  }
  for (const s of [-1, 1])
    box(g, oak, s * 0.33, 0.43, -0.03, 0.093, 0.89, 0.14, 0.017).rotation.z =
      s * 0.69;
}
export function campKit(camp: T.Group) {
  for (const s of [-1, 1]) {
    line(
      camp,
      rope,
      0.017,
      [0, 2.55, s * 1.91],
      [s * 1.11, 1.12, s * 2.13],
      [s * 2.16, 0.09, s * 2.39],
    );
    shape(
      camp,
      new T.CylinderGeometry(0.046, 0.041, 0.47, 8),
      oak,
      s * 2.16,
      0.1,
      s * 2.39,
    ).rotation.z = -s * 0.32;
    const roll = group(camp, s * 0.43, 0.2, 0.42);
    shape(
      roll,
      new T.CylinderGeometry(0.2, 0.2, 1.83, 20),
      hide(s === 1 ? 0xad5734 : 0x53624d),
    ).rotation.x = Math.PI / 2;
    for (const z of [-0.62, 0.62])
      shape(roll, new T.TorusGeometry(0.197, 0.021, 6, 24), rope, 0, 0, z);
  }
  const chest = group(camp, -1.88, 0.02, 1.24);
  chest.rotation.y = 0.31;
  box(chest, oak, 0, 0.35, 0, 1.04, 0.65, 0.71, 0.05);
  box(chest, oak, 0, 0.74, 0, 1.07, 0.15, 0.74, 0.03);
  for (const s of [-1, 1])
    box(chest, iron, s * 0.37, 0.427, 0, 0.068, 0.795, 0.75, 0.015);
  box(chest, brass, 0, 0.635, 0.38, 0.17, 0.23, 0.035, 0.02);
  const c = panel(512, 336);
  c.fillStyle = "#e9cd97";
  c.fillRect(0, 0, 512, 336);
  c.strokeStyle = "#ab8253";
  c.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    c.beginPath();
    c.ellipse(317, 81, 52 + i * 12, 29 + i * 7, 0.44, 0, tau);
    c.stroke();
  }
  c.strokeStyle = "#548893";
  c.lineWidth = 19;
  c.stroke(new Path2D("M70 0 Q300 100 202 173 T320 350"));
  c.setLineDash([12, 9]);
  c.strokeStyle = "#9d3427";
  c.lineWidth = 6;
  c.stroke(new Path2D("M31 287 Q76 158 233 203 T430 62"));
  c.setLineDash([]);
  c.stroke(new Path2D("M412 44 L448 80 M412 80 L448 44"));
  const map = shape(
    chest,
    new T.PlaneGeometry(0.76, 0.5),
    painted(c, 0.003),
    -0.05,
    0.82,
    0,
  );
  map.rotation.x = -Math.PI / 2;
  const pot = group(camp, 1.08, 0.04, 2.76);
  lathe(pot, iron, [
    [0, 0],
    [0.21, 0.025],
    [0.253, 0.19],
    [0.19, 0.323],
    [0.204, 0.345],
    [0.155, 0.37],
    [0, 0.39],
  ]);
  ball(pot, brass, 0, 0.418, 0, 0.047);
  shape(pot, new T.TorusGeometry(0.21, 0.016, 6, 32, Math.PI), iron, 0, 0.3);
  line(pot, iron, 0.051, [0.17, 0.15, 0], [0.31, 0.2, 0], [0.39, 0.32, 0]);
}
export function trialFloor(mat: T.Group) {
  const c = panel(1024, 1024);
  c.translate(512, 512);
  c.fillStyle = "#494351";
  c.fillRect(-512, -512, 1024, 1024);
  const palette = ["#8a7770", "#988477", "#a6907b", "#766967"];
  for (let i = 0; i < 7; i++) {
    const n = (i + 1) * 6;
    for (let j = 0; j < n; j++) {
      const a = ((j + i * 0.5) * tau) / n,
        b = a + tau / n;
      c.beginPath();
      c.arc(0, 0, 71 * (i + 1), a, b);
      c.arc(0, 0, 71 * i + 1, b, a, true);
      c.closePath();
      c.fillStyle = palette[(i * 5 + j * 3) % 4];
      c.fill();
      c.lineWidth = 3;
      c.strokeStyle = "#463937";
      c.stroke();
    }
  }
  c.strokeStyle = "#efd097";
  c.lineWidth = 5;
  for (const r of [143, 153, 404, 414, 488]) {
    c.beginPath();
    c.arc(0, 0, r, 0, tau);
    c.stroke();
  }
  for (let i = 0; i < 8; i++) {
    c.rotate(tau / 8);
    c.fillStyle = i % 2 ? "#294254" : "#1f3446";
    const ray = new Path2D("M-61 -70 L0 -361 L61 -70 L0 0Z");
    c.fill(ray);
    c.stroke(ray);
    c.fillStyle = "#bd8c47";
    c.fill(new Path2D("M0 0 L0 -340 L52 -73Z"));
  }
  shape(
    mat,
    new T.CircleGeometry(2.44, 96),
    painted(c, 0.029),
    0,
    0.024,
  ).rotation.x = -Math.PI / 2;
}
export function bellCord(cord: T.Group) {
  for (let k = 0; k < 3; k++) {
    const curve = Array.from({ length: 97 }, (_, i) => {
      const a = (k * tau) / 3 + (i * tau) / 12;
      return new T.Vector3(0.047 * Math.sin(a), -i / 48, 0.047 * Math.cos(a));
    });
    shape(
      cord,
      new T.TubeGeometry(new T.CatmullRomCurve3(curve), 128, 0.047, 8),
      k === 1 ? hide(0xbe372a) : rope,
    );
  }
  const bell = group(cord, 0, -2.03);
  lathe(bell, brass, [
    [0.049, 0.128],
    [0.104, 0.087],
    [0.128, -0.015],
    [0.182, -0.182],
    [0.246, -0.264],
    [0.238, -0.294],
    [0.198, -0.29],
    [0.104, -0.07],
    [0.02, 0.08],
  ]);
  for (const y of [-0.26, -0.218, -0.076])
    shape(
      bell,
      new T.TorusGeometry(y < -0.2 ? -0.81 * y : 0.145, 0.013, 6, 30),
      iron,
      0,
      y,
    ).rotation.x = Math.PI / 2;
  ball(bell, brass, 0, -0.312, 0, 0.061);
}
export function innCurtain(parent: T.Group, s: number) {
  const cloth = new T.PlaneGeometry(0.99, 1.08, 36, 12);
  const p = cloth.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      a = x * 24;
    p.setXYZ(
      i,
      x,
      y + 0.016 * Math.sin(a),
      (0.052 - 0.028 * y) * Math.sin(a) + 0.018 * Math.cos(2 * a + y),
    );
  }
  cloth.computeVertexNormals();
  const c = panel(384, 416);
  c.fillStyle = "#8b2d32";
  c.fillRect(0, 0, 384, 416);
  c.strokeStyle = "#d9aa67";
  c.lineWidth = 4;
  c.strokeRect(9, 8, 366, 397);
  c.translate(192, 209);
  c.beginPath();
  c.arc(0, 0, 114, 0, tau);
  c.stroke();
  c.fillStyle = "#f9ddaa";
  c.rotate(s * 0.18);
  c.fill(
    new Path2D(
      "M0 -98 L17 -32 L62 -66 L45 -13 L96 -24 L55 18 L67 34 L7 40 L4 88 L-4 88 L-7 40 L-67 34 L-55 18 L-96 -24 L-45 -13 L-62 -66 L-17 -32Z",
    ),
  );
  const m = painted(c, 0.01);
  m.side = T.DoubleSide;
  shape(parent, cloth, m, s * 0.51, 2.61, 2.49);
}
