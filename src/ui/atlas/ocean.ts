import { sequence } from "../../world/archipelago/sites";
import { coralBeds } from "../../world/regions/reef";
import {
  ledges,
  trench,
  inlet,
  palaceZ,
} from "../../world/regions/reef/profile";
import {
  promenade,
  streets,
  outer,
  inner,
} from "../../world/regions/reef/streets";
import type { Point } from "../../world/regions/types";
import { stamps } from "./stamps";
import { wash, vignette } from "./landscape";
import { palaceMark, rayFish, coral, nautilus } from "./seaInk";
import type { sheet } from "./sketchbook";

// Pale sounding lines describe the terrain before a visit. Stalls, lanes and
// lights live only in the painted layer, beneath the travelled-area mask.
export function oceanChart(view: ReturnType<typeof sheet>) {
  const rand = sequence(1836),
    W = 1536,
    H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  const c = canvas.getContext("2d")!;
  const paper = document.createElement("canvas");
  paper.width = W;
  paper.height = H;
  wash(paper.getContext("2d")!);
  c.scale(2, 2);
  c.drawImage(paper, 0, 0);
  const xy = (a: number, b: number): Point =>
    view.paper(a, b - inlet).toArray() as Point;
  const [mx, my] = xy(0, palaceZ);
  const ink = "#343f3d",
    foam = "#faf4d7";
  c.lineCap = c.lineJoin = "round";
  function line(points: Point[], col: string, w: number, fill?: string) {
    c.beginPath();
    for (const p of points) c.lineTo(...p);
    if (fill) {
      c.closePath();
      c.fillStyle = fill;
      c.fill();
    }
    c.strokeStyle = col;
    c.lineWidth = w;
    c.stroke();
  }
  function oval(
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
    edge?: string,
  ) {
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, 2 * Math.PI);
    c.fillStyle = color;
    c.fill();
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = 0.95;
      c.stroke();
    }
  }
  function isobath(
    x: number,
    y: number,
    rx: number,
    ry: number,
    phase: number,
    n: number,
    shade: string,
  ) {
    for (let j = 0; j < n; j++) {
      const points: Point[] = [];
      for (let i = 0; i <= 164; i++) {
        const a = (i * Math.PI) / 82;
        const v =
          1 +
          0.057 * Math.cos(6 * a + phase) +
          0.108 * Math.cos(3 * a + phase) +
          0.025 * Math.sin(14 * a + phase) +
          0.017 * Math.sin(23 * a + phase);
        points.push([
          x + Math.cos(a) * (rx + j * 7) * v + rand() * 2,
          y + Math.sin(a) * (ry + j * 8) * v + rand() * 2,
        ]);
      }
      if (j % 4 === 3) c.setLineDash([0.7, 4.6]);
      line(
        points,
        j === 0 ? "#35565b89" : "#2b515c45",
        j === 0 ? 1.6 : 0.97,
        j === 0 ? shade : undefined,
      );
      c.setLineDash([]);
    }
  }
  const deep = c.createRadialGradient(mx, my, 25, mx, my, 721);
  deep.addColorStop(0, "#24465a9f");
  deep.addColorStop(0.63, "#47768179");
  deep.addColorStop(1, "#f3e7bd8a");
  c.fillStyle = deep;
  c.fillRect(0, 0, W, H);
  isobath(-30, 450, 380, 275, 3, 9, "#e0d5a463");
  isobath(1430, 250, 279, 270, 1, 8, "#fdf1d052");
  isobath(1190, 966, 245, 221, 1.2, 6, "#a7c5b48b");
  isobath(370, 1005, 277, 218, 4, 7, "#eecc9b46");
  isobath(668, 396, 366, 294, 3.8, 5, "#71889129");
  for (let i = 0; i < 1300; i++) {
    const x = rand() * W,
      y = rand() * H,
      s = rand() * 7;
    line(
      [
        [x, y],
        [x + s, y + 0.66],
        [x + s * 2, y - 0.5],
      ],
      i % 2 ? "#f6e9ca50" : "#19384340",
      0.8,
    );
  }
  function rock(x: number, y: number, r: number) {
    const h = r * (0.56 + rand() * 0.8);
    const u = x + (rand() - 0.5) * r;
    line(
      [
        [x - r, y],
        [u - r * 0.52, y - h * 0.85],
        [u + 0.14 * r, y - h],
        [x + r * 0.81, y - h * 0.41],
        [x + r, y],
        [x, y + 0.18 * r],
      ],
      ink,
      1.1,
      "#b6ac86",
    );
    line(
      [
        [x - r, y],
        [u - r * 0.52, y - h * 0.85],
        [u + 0.09 * r, y - h],
        [x - 0.22 * r, y],
      ],
      "#615c50",
      0.7,
      "#e1c99b",
    );
    for (let i = 0; i < 7; i++) {
      const a = x + i * r * 0.12;
      line(
        [
          [a, y + 0.5],
          [a + r * 0.11, y - h * (0.78 - 0.067 * i)],
        ],
        "#233032ae",
        0.89,
      );
    }
    line(
      [
        [x - r * 0.82, y + 2.6],
        [x + r * 0.39, y + 2],
      ],
      "#ebf9e9a8",
      1,
    );
  }
  function ridge(x: number, y: number, w: number, h: number, amount: number) {
    const rows = Array.from({ length: amount }, () => [
      x + (rand() - 0.5) * w,
      y + (rand() - 0.5) * h,
      5 + rand() * 20,
    ]).sort((a, b) => a[1] - b[1]);
    for (const [a, b, r] of rows) rock(a, b, r);
  }
  ridge(88, 485, 251, 88, 31);
  ridge(644, 48, 155, 52, 15);
  ridge(1231, 122, 220, 67, 29);
  ridge(1390, 459, 280, 96, 35);
  ridge(482, 768, 190, 97, 23);
  ridge(1230, 891, 275, 97, 47);
  for (let i = 0; i < 7; i++) {
    const a = i * 1.28 + 0.27,
      x = mx + Math.sin(a) * 395,
      y = my + Math.cos(a) * 359;
    if (y > 124 && Math.abs(mx - x) > 130) ridge(x, y, 100, 40, 12);
  }
  for (const [x, y, d] of [
    [270, 215, 0.97],
    [1226, 621, 0.65],
    [1389, 364, 0.56],
    [398, 886, 0.54],
  ]) {
    rayFish(c, x, y, d, -0.58);
    rayFish(c, x + 96 * d, y + 54 * d, d * 0.48, -0.51);
    rayFish(c, x + 80 * d, y + 124 * d, d * 0.31, -0.45);
  }
  for (const [x, y] of [
    [70, 560],
    [1235, 157],
    [1357, 490],
    [1208, 942],
    [440, 777],
    [105, 889],
  ]) {
    for (let i = 0; i < 5; i++)
      coral(c, x + i * 21, y + Math.sin(i * 1.73) * 12, rand() * 0.86 + 0.38);
  }
  for (const [x, y] of [
    [480, 228],
    [969, 747],
    [1273, 298],
    [251, 603],
    [840, 118],
    [1448, 691],
    [535, 892],
  ]) {
    for (let j = 0; j < 19; j++) {
      const a = x + rand() * 102 - 51,
        b = y + rand() * 64 - 32,
        s = 0.7 + rand() * 0.81;
      oval(a, b, s * 4, s * 1.62, j % 2 ? "#d6b666" : foam, ink);
      line(
        [
          [a + 4 * s, b],
          [a + 7 * s, b + 2 * s],
          [a + 7 * s, b - 2 * s],
        ],
        ink,
        0.7,
        ink,
      );
    }
  }
  nautilus(c, 1349, 784, 0.83);
  nautilus(c, 229, 711, 0.6);
  vignette(c, stamps, 1, 186, 795, 164);
  // The carved S curve is deliberately readable even in pencil.
  const dive = trench.map((a) => xy(...a));
  line(dive, "#f3d7ab64", 61);
  line(dive, "#f8efca94", 39);
  for (const a of [...ledges].sort((a, b) => a.z - b.z)) {
    const [x, y] = xy(a.x, a.z);
    rock(x, y, a.r * view.scale * 1.07);
  }
  for (const [x, z] of coralBeds) coral(c, ...xy(x, z), 0.24);
  c.setLineDash([1, 6]);
  line(dive, "#284943be", 2.45);
  c.setLineDash([]);
  const [homeX, homeY] = xy(3.7, inlet + 22.3);
  oval(homeX, homeY, 9, 9, foam, ink);
  oval(homeX, homeY, 5, 5, "#bb7147");
  // The sketch describes the current, not the destination. Fine, broken
  // lines remain navigable before an explorer has seen the shop fronts.
  for (let k = 0; k < 3; k++) {
    const path = promenade(outer + 7 + 4 * k).map(([a, b], i) =>
      xy(a + 1.1 * Math.sin(i * 0.8 + k), b + 1.6 * Math.cos(i * 0.62 + k)),
    );
    c.setLineDash([3, 5, 1, 6]);
    line(path, "#e1dcbe80", 1.34);
    c.setLineDash([]);
  }
  for (const street of streets) {
    const course = street.line.map((a) => xy(...a));
    line(course, "#cfd1b954", 10);
    c.setLineDash([1.25, 7.2]);
    line(course, "#203742b8", 1.88);
    c.setLineDash([]);
    for (let i = 1; i < street.line.length - 10; i += 7) {
      const [a, b] = course[i],
        [u, v] = course[i + 1],
        t = Math.atan2(v - b, u - a);
      c.save();
      c.translate(a - 15 * Math.sin(t), b + 15 * Math.cos(t));
      c.rotate(t);
      for (let k = 0; k < 4; k++)
        line(
          [
            [3 * k, -4],
            [3 * k + 3, 4],
          ],
          "#15394673",
          0.81,
        );
      c.restore();
    }
  }
  for (const r of [inner - 1, outer + 3]) {
    const path = promenade(r).map((a) => xy(...a));
    line(path, "#d2d6c071", 7);
    c.setLineDash([2, 5]);
    line(path, "#1836409e", 1.64);
    c.setLineDash([]);
  }
  for (let i = 0; i < 12; i++) {
    const theta = (i * Math.PI) / 6;
    const a = mx + Math.cos(theta) * 319,
      b = my + Math.sin(theta) * 319;
    if (b < 81 || (b > 655 && Math.abs(a - mx) < 120)) continue;
    ridge(a, b, 57, 27, 5);
    coral(c, a - 13, b + 9, 0.34);
    coral(c, a + 24, b + 2, 0.5);
  }
  const texture = c.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = texture.data;
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = 10 * (rand() - 0.5);
    pixels[i] += grain;
    pixels[i + 1] += grain;
    pixels[i + 2] += grain;
  }
  c.putImageData(texture, 0, 0);
  const sketch = document.createElement("canvas");
  sketch.width = canvas.width;
  sketch.height = canvas.height;
  for (let i = 0; i < pixels.length; i += 4) {
    const g = 0.27 * pixels[i] + 0.55 * pixels[i + 1] + 0.18 * pixels[i + 2],
      k = 61 + g * 0.79;
    pixels[i] = k + 2;
    pixels[i + 1] = k + 1;
    pixels[i + 2] = k - 5;
  }
  sketch.getContext("2d")!.putImageData(texture, 0, 0);
  const draft = sketch.toDataURL("image/webp", 0.91);
  for (const trail of [
    promenade(outer + 3),
    promenade(inner - 1),
    ...streets.map((s) => s.line),
  ]) {
    const street = trail.map(([x, z]) => xy(x, z));
    line(street, "#644e38", 15);
    line(street, "#f8dfa7", 12);
    c.setLineDash([1, 7]);
    line(street, "#935239", 2.2);
    c.setLineDash([]);
  }
  for (const street of streets) {
    for (const lot of street.lots) {
      const [x, y] = xy(lot.x, lot.z);
      const w = lot.home ? 7 : 5;
      c.save();
      c.translate(x, y);
      c.rotate(-lot.yaw);
      line(
        [
          [-w, -4],
          [w, -4],
          [w, 5],
          [-w, 5],
        ],
        ink,
        1.2,
        foam,
      );
      line(
        [
          [-w - 1, -3],
          [0, -9],
          [w + 1, -3],
          [w, -1],
          [-w, -1],
        ],
        ink,
        1.2,
        lot.home ? "#56797c" : "#bd6951",
      );
      oval(1, 1.7, 1.4, 2, "#fbbb58", ink);
      c.restore();
    }
  }
  const mark = palaceMark(mx, my + 33, 182, [0, palaceZ - inlet]);
  return {
    draft,
    art: canvas.toDataURL("image/webp", 0.92),
    landmarks: [mark],
  };
}
