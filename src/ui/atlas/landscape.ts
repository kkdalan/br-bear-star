import { palaceMark } from "./seaInk";
import { heads } from "../../world/regions/lagoon/shoals";
import { tideway } from "../../world/regions/lagoon/channels";
import { reefs } from "../../world/geography/seaMarks";
import { seaCourses } from "../../world/geography/seaCourse";
import {
  roads,
  seaRoutes,
  shores,
  shoalCoast,
  peaks,
  centres,
} from "../../world/geography/plan";
import { coastAt } from "../../world/geography/field";
import { sequence } from "../../core/sequence";
import { cottages, trees, shops } from "../../world/regions/honey-bay/plan";
import type { Point, Region } from "../../world/regions/types";
import type { Landmark, Page, sheet, surfaceData } from "./sketchbook";

type Pen = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
type Stamps = HTMLImageElement | ImageBitmap;
const artIndex: Record<string, number> = {
  cape: 2,
  home: 3,
  volcano: 4,
  glacier: 5,
  crown: 6,
  maple: 7,
  farm: 8,
  pines: 9,
  summit: 10,
  lagoon: 11,
};
const W = 1536,
  H = 1024;
function pageCanvas(w = W, h = H) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return canvas;
}
// Transparent pen-and-wash miniatures. Ink them as one unit at the footprint
// of the landmark, independent of the soft pencil mask covering the ground.
export function vignette(
  c: Pen,
  stamps: Stamps,
  index: number,
  x: number,
  y: number,
  w: number,
) {
  if (!stamps.width) return;
  const col = index % 4,
    row = Math.floor(index / 4);
  const l = [0, 408, 766, 1138],
    top = [0, 351, 670, 1024];
  const width = (l[col + 1] ?? 1536) - l[col],
    height = top[row + 1] - top[row];
  c.drawImage(
    stamps,
    l[col],
    top[row],
    width,
    height,
    x - w / 2,
    y - w * 0.44,
    w,
    w * 0.88,
  );
}
export function wash(c: Pen) {
  const rng = sequence(7734);
  const lattice = Float32Array.from({ length: 256 * 256 }, () => rng() - 0.5);
  function value(x: number, y: number) {
    const a = Math.floor(x),
      b = Math.floor(y),
      u = x - a,
      v = y - b;
    const at = (i: number, j: number) =>
      lattice[((b + j) & 255) * 256 + ((a + i) & 255)];
    return (
      ((1 - u) * at(0, 0) + u * at(1, 0)) * (1 - v) +
      ((1 - u) * at(0, 1) + u * at(1, 1)) * v
    );
  }
  const paper = c.createImageData(W, H);
  for (let y = 0, i = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const mist =
        40 * value(x / 163, y / 163) +
        29 * value(x / 70, y / 70) +
        17 * value(x / 28, y / 28) +
        9 * value(x / 10, y / 10);
      const grain = 14 * (rng() - 0.5) + 8 * value(x / 3, y / 3);
      const depth =
        0.62 * Math.sin(x / 213 + y / 121) + 0.56 * Math.sin(y / 139 - x / 408);
      const v = mist + grain + depth * 19;
      paper.data[i++] = 144 + v;
      paper.data[i++] = 181 + v * 0.82;
      paper.data[i++] = 189 + v * 0.63;
      paper.data[i++] = 255;
    }
  c.putImageData(paper, 0, 0);
}
export function drawSurface(
  c: Pen,
  stamps: Stamps,
  page: Page,
  view: ReturnType<typeof sheet>,
  { regions, bridges, wildTrees, woodland }: ReturnType<typeof surfaceData>,
) {
  const canvas = c.canvas,
    density = canvas.width / W;
  const rand = sequence(130421);
  const { scale, paper } = view;
  const xy = (x: number, z: number): Point => paper(x, z).toArray() as Point;
  const sight = (x: number, z: number, b = 80) => {
    const [a, d] = xy(x, z);
    return a > -b && a < W + b && d > -b && d < H + b;
  };
  const line = (pts: Point[], col: string, width: number, fill?: string) => {
    c.beginPath();
    for (const a of pts) c.lineTo(...a);
    if (fill) {
      c.closePath();
      c.fillStyle = fill;
      c.fill();
    }
    c.strokeStyle = col;
    c.lineWidth = width;
    c.stroke();
  };
  c.lineCap = c.lineJoin = "round";
  if (density === 1) wash(c);
  else {
    const background =
      typeof document === "undefined"
        ? new OffscreenCanvas(W, H)
        : pageCanvas();
    wash(background.getContext("2d")!);
    c.scale(density, density);
    c.drawImage(background, 0, 0);
  }
  // Outer shoals follow the coastline in both the global and the local charts.
  const land = new Path2D();
  // On the overview the remote shoals are represented by one emblem.
  const coasts = page ? shores : shores.filter((s) => s !== shoalCoast);
  for (const coast of coasts) {
    land.moveTo(...xy(...coast[0]));
    for (const p of coast.slice(1)) land.lineTo(...xy(...p));
    land.closePath();
  }
  for (let i = 7; i > 0; i--) {
    c.strokeStyle = "rgba(232,230,191,.117)";
    c.lineWidth = i * (page ? 22 : 10) + rand() * 3;
    c.stroke(land);
  }
  c.strokeStyle = "#465961ad";
  c.lineWidth = 1.5;
  c.setLineDash([8, 4, 1, 5]);
  for (const s of [1.012, 1.025]) {
    for (const points of coasts) {
      const [x, z] = points[0];
      c.save();
      c.translate(...xy(x, z));
      c.scale(s, s);
      const [a, b] = xy(x, z);
      c.translate(-a, -b);
      if (!page) {
        c.beginPath();
        for (const p of points) c.lineTo(...xy(...p));
        c.closePath();
        c.stroke();
      }
      c.restore();
    }
  }
  c.setLineDash([]);
  for (let i = 0; i < 450; i++) {
    const x = rand() * W,
      y = rand() * H,
      w = 2 + rand() * 11;
    line(
      [
        [x - w, y],
        [x - w * 0.5, y - 1],
        [x, y + 1],
        [x + w * 0.6, y],
        [x + w, y + 1],
      ],
      "#465a615e",
      0.9,
    );
  }
  c.fillStyle = "#f6edd4";
  c.fill(land);
  c.strokeStyle = "#494436";
  c.lineWidth = page ? 3 : 2.2;
  c.stroke(land);
  c.save();
  c.clip(land);
  // Soft graphite on the sparsely hatched coast. Vary the weight by hand.
  for (const boundary of coasts)
    for (const [x, z] of boundary) {
      const [u, v] = xy(x, z);
      for (let j = 0; j < 6; j++) {
        const a = u + rand() * 12 - 6,
          b = v + rand() * 9 - 4.5;
        line(
          [
            [a, b],
            [a + rand() * 4, b + rand() * 6],
          ],
          "#54462e38",
          0.88,
        );
      }
    }
  const clouds = (x: number, y: number, r: number, hue: string) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, hue);
    g.addColorStop(1, hue.slice(0, 7) + "00");
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  };
  for (let i = 0; i < 430; i++)
    clouds(
      rand() * W,
      rand() * H,
      16 + rand() * 90,
      i % 2 ? "#ad936219" : "#84975526",
    );
  for (const r of regions) {
    const [a, b] = xy(r.x, r.z);
    clouds(a, b, r.r * scale * 2.3, r.color + "a3");
  }
  for (const [x, z, h, r] of peaks) {
    if (!sight(x, z, 150)) continue;
    const [u, v] = xy(x, z);
    clouds(u, v, r * scale, "#8e7c5e71");
    if (page) continue;
    for (let i = 0; i < 6; i++) {
      const span =
        (i === 5 ? 1.05 : 0.3 + rand() * 0.46) *
        (0.43 * h + 13) *
        (z < -418 ? 0.67 : x < -440 ? 0.78 : 1.14);
      const a = u + (i === 5 ? 0 : (rand() - 0.5) * r * 1.58),
        b = v + (i === 5 ? 0 : (rand() - 0.5) * r * 0.58);
      const top = a + span * (rand() - 0.6) * 0.48,
        alt = b - span * 1.38;
      line(
        [
          [a - span, b],
          [a - span * 0.7, b - 0.24 * span],
          [a - span * 0.48, b - 0.37 * span],
          [top, alt],
          [a + span * 0.63, b - 0.45 * span],
          [a + span, b],
        ],
        "#4f4b42",
        1.26,
        z < -354 ? "#f6f6e9" : "#e8dcbf",
      );
      for (let j = 1; j <= 13; j++) {
        const t = j / 14,
          m = a + t * span;
        line(
          [
            [top + (m - top) * t * 0.64, alt + (b - alt) * t * 0.67],
            [m, b - rand() * span * 0.33],
          ],
          "#574d40a9",
          0.55 + rand() * 0.8,
        );
      }
      line(
        [
          [top, alt],
          [top - 0.1 * span, alt + 0.47 * span],
          [top - 0.26 * span, alt + 0.58 * span],
          [a - span * 0.41, b - 0.12 * span],
        ],
        "#766950",
        1,
      );
    }
  }
  function pine(x: number, y: number, h: number, evergreen = true) {
    line(
      [
        [x, y],
        [x, y - h * 0.89],
      ],
      "#574d41",
      1.4,
    );
    if (evergreen) {
      for (let i = 0; i < 3; i++) {
        const w = h * (0.26 - i * 0.04),
          v = y - h * (0.12 + i * 0.2);
        line(
          [
            [x - w, v],
            [x - w * 0.3, v - h * 0.29],
            [x, v - h * 0.47],
            [x + w, v - h * 0.03],
            [x, v - h * 0.07],
          ],
          "#3d4b39",
          0.88,
          i % 2 ? "#72805b" : "#8b966f",
        );
      }
    } else {
      for (const dx of [-0.22, 0.19, 0]) {
        c.fillStyle = dx ? "#91a176" : "#b2b989";
        c.strokeStyle = "#4a5138";
        c.lineWidth = 1;
        c.beginPath();
        c.ellipse(
          x + dx * h,
          y - (dx ? 0.48 : 0.71) * h,
          h * 0.22,
          h * 0.29,
          0,
          0,
          7,
        );
        c.fill();
        c.stroke();
      }
    }
  }
  if (page) {
    for (const t of [
      ...woodland,
      ...wildTrees,
      ...trees.map(([x, z]) => ({ x, z })),
    ]) {
      if (sight(t.x, t.z)) pine(...xy(t.x, t.z), 22 + rand() * 23, t.z < -170);
    }
    if (page.id === "home")
      for (const shop of shops) {
        const [x, y] = xy(shop.x, shop.z);
        line(
          [
            [x - 26, y + 9],
            [x - 26, y - 18],
            [x, y - 37],
            [x + 26, y - 18],
            [x + 26, y + 9],
          ],
          "#604e39",
          2.4,
          "#e6b57e",
        );
        line(
          [
            [x - 28, y - 16],
            [x + 28, y - 16],
          ],
          "#884f3d",
          4,
        );
      }
  } else {
    for (const t of wildTrees) {
      if (rand() > 0.35 || coastAt(t.x, t.z) < 7) continue;
      pine(
        ...xy(t.x, t.z),
        6 + rand() * 9,
        t.kind !== "broadleaf" && t.kind !== "maple",
      );
    }
  }
  function trail(path: Point[]) {
    const thick = page ? Math.max(4, scale * 1.45) : 2.9;
    line(path, "#f6e8c5df", thick + 1);
    c.setLineDash(page ? [10, 6] : [2.8, 3.4]);
    line(path, "#825734", page ? Math.max(2, scale * 0.15) : 1.65);
    c.setLineDash([]);
  }
  for (const path of roads) trail(path.map((a) => xy(...a)));
  for (const r of regions) {
    if (!sight(r.x, r.z, r.r * scale)) continue;
    for (const path of r.paths)
      trail(path.map(([x, z]) => xy(r.x + x, r.z + z)));
  }
  const [lx, ly] = xy(centres.lagoon[0], centres.lagoon[1] - 7);
  if (sight(...centres.lagoon, 550)) {
    c.fillStyle = "#9bbebd";
    c.beginPath();
    c.ellipse(lx, ly, 7.9 * scale, 6.8 * scale, 0, 0, Math.PI * 2);
    c.fill();
    line(
      [
        [lx, ly],
        [lx + 24 * scale, ly - 3 * scale],
      ],
      "#9bbebd",
      4.3 * scale,
    );
  }
  if (page?.id === "shoals") {
    const [ox, oz] = centres.shoals;
    const path = tideway.map(([x, z]) => xy(x + ox, z + oz));
    line(path, "#dac799", 15 * scale);
    line(path, "#a9c9c7", 11 * scale);
    line(path, "#799eae", 6 * scale);
    for (const a of heads) {
      const [x, y] = xy(ox + a.x, oz + a.z),
        d = a.r * scale;
      line(
        [
          [x - d, y],
          [x - d * 0.46, y - a.height * 2.8],
          [x + d * 0.43, y - a.height * 2.1],
          [x + d, y],
        ],
        "#534639",
        1.35,
        "#c1ad8f",
      );
      for (let k = 0; k < 5; k++)
        line(
          [
            [x + k * d * 0.17, y],
            [x + k * d * 0.14, y - a.height * (1.92 - 0.31 * k)],
          ],
          "#65503e",
          1,
        );
    }
  }
  c.restore();
  for (const b of bridges) {
    const a = xy(b.x, b.z),
      d = xy(b.x + b.u * b.length, b.z + b.v * b.length);
    c.lineCap = "butt";
    line([a, d], "#594733", Math.max(5, 5.1 * scale));
    line([a, d], "#c3a170", Math.max(3, 3.78 * scale));
    for (let i = 0; i < b.length; i += page ? 1.1 : 4) {
      const [x, y] = xy(b.x + b.u * i, b.z + b.v * i);
      line(
        [
          [x + b.v * 2 * scale, y - b.u * 2 * scale],
          [x - b.v * 2 * scale, y + b.u * 2 * scale],
        ],
        "#674f36",
        page ? 2 : 1,
      );
    }
    c.lineCap = "round";
  }
  for (const { from, to, trace } of seaCourses) {
    c.setLineDash([5, 5]);
    line(
      trace.map(([x, z]) => xy(x, z)),
      "#284c60",
      2.5,
    );
    c.setLineDash([]);
    for (const p of [from, to]) {
      const [a, b] = xy(...p.at);
      c.strokeStyle = "#3b4b52";
      c.lineWidth = 2;
      c.fillStyle = "#fff3cb";
      c.beginPath();
      c.arc(a, b, page ? 10 : 4.6, 0, 7);
      c.fill();
      c.stroke();
    }
  }
  // Ink in distinct flecks of paper grain after the watercolour has dried.
  const raw = c.getImageData(0, 0, canvas.width, canvas.height),
    pix = raw.data;
  for (let i = 0; i < pix.length; i += 4) {
    const g = (rand() - 0.5) * 13;
    pix[i] += g;
    pix[i + 1] += g;
    pix[i + 2] += g;
  }
  c.putImageData(raw, 0, 0);
  for (const [x, z, r, kind] of reefs) {
    if (!sight(x, z)) continue;
    const [a, b] = xy(x, z);
    if (c.isPointInPath(land, a * density, b * density)) continue;
    const ice = kind === "ice",
      sand = kind === "sand";
    const w = r * (page ? scale : 1);
    c.save();
    c.translate(a, b);
    for (let k = 0; k < 6; k++) {
      const u = k === 0 ? 0 : (rand() - 0.5) * w * 3.4,
        v = k === 0 ? 0 : (rand() - 0.5) * w * 1.67;
      const width = k === 0 ? w : w * rand() * 0.61;
      line(
        [
          [u - width * 1.3, v + 2],
          [u - width * 0.55, v + 3.3],
          [u + width, v + 3],
        ],
        "#38596899",
        1.1,
      );
      line(
        [
          [u - width, v],
          [u - width * 0.32, v - width * 0.42],
          [u + width * 0.32, v - width * (sand ? 0.18 : ice ? 0.74 : 1.19)],
          [u + width, v],
          [u + width * 0.3, v + 1],
        ],
        ice ? "#657787" : "#514635",
        0.87,
        ice ? "#f5f6eb" : sand ? "#d8bc7c" : "#756956",
      );
    }
    c.restore();
  }
  if (!page) {
    vignette(c, stamps, 0, 180, 240, 174);
    vignette(c, stamps, 1, 176, 824, 148);
    c.textAlign = "center";
    c.font = '500 22px "PingFang TC", sans-serif';
    c.fillStyle = "#414d4e";
    for (const [x, y, name, a] of [
      [114, 354, "西  風  洋", 0.13],
      [591, 167, "北  風  海  峽", -0.13],
      [1093, 841, "南  方  珊  瑚  海", -0.13],
    ] as const) {
      c.save();
      c.translate(x, y);
      c.rotate(a);
      c.fillText(name, 0, 0);
      c.restore();
    }
  }
  // These landmarks stay at the houses when the character pins move.
  if (!page)
    for (const cottage of cottages) {
      const [x, y] = xy(cottage.x, cottage.z);
      const roof = { bear: "#674738", cat: "#b55d84", dog: "#2f7365" }[
        cottage.owner
      ];
      c.save();
      c.translate(x, y);
      line(
        [
          [-7, 2],
          [-7, -6],
          [0, -12],
          [7, -6],
          [7, 2],
        ],
        "#5d432e",
        1.3,
        "#f3cf90",
      );
      line(
        [
          [-9, -5],
          [0, -13],
          [9, -5],
        ],
        roof,
        3.2,
      );
      c.fillStyle = roof;
      c.fillRect(-2, -4, 4, 6);
      c.fillStyle = "#fff9cf";
      c.fillRect(-5, -4, 2, 2);
      c.fillRect(3, -4, 2, 2);
      c.restore();
    }
}

export function graphiteLayer(c: Pen) {
  const canvas = c.canvas;
  // Unexplored paper retains the graphite relief. Only footsteps restore colour.
  const graphite = c.getImageData(0, 0, canvas.width, canvas.height),
    p = graphite.data;
  for (let i = 0; i < p.length; i += 4) {
    const gray = 0.29 * p[i] + 0.58 * p[i + 1] + 0.13 * p[i + 2];
    const level = gray * 0.8 + 49;
    p[i] = level + 2;
    p[i + 1] = level;
    p[i + 2] = level - 7;
  }
  c.putImageData(graphite, 0, 0);
}

export function paintSurface(
  page: Page,
  view: ReturnType<typeof sheet>,
  stamps: Stamps,
  data: ReturnType<typeof surfaceData>,
  lands: Region[],
) {
  const density = page ? 1 : 2;
  const canvas = pageCanvas(W * density, H * density);
  const c = canvas.getContext("2d")!;
  drawSurface(c, stamps, page, view, data);
  const art = canvas.toDataURL("image/webp", 0.93);
  graphiteLayer(c);
  const draft = canvas.toDataURL("image/webp", 0.92);
  return { art, draft, landmarks: surfaceLandmarks(page, view, stamps, lands) };
}

export function surfaceLandmarks(
  page: Page,
  view: ReturnType<typeof sheet>,
  stamps: Stamps,
  regions: Region[],
) {
  const xy = (x: number, z: number) => view.paper(x, z).toArray();
  const landmarks: Landmark[] = [];
  if (!page) {
    const [x, y] = xy(...centres.shoals);
    landmarks.push(palaceMark(x, y + 9, 181, centres.shoals));
  }
  for (const r of page ? [page] : regions) {
    if (!page && r.id === "shoals") continue;
    const index =
      artIndex[r.id] ??
      (seaRoutes.some((leg) => leg.from.id === r.id || leg.to.id === r.id)
        ? 0
        : r.structures?.some((s) => s.kind === "light")
          ? 2
          : undefined);
    if (index === undefined) continue;
    const [a, b] = r.notebook.anchor,
      [dx, dz] = r.notebook.reveal ?? r.notebook.anchor;
    const [x, y] = xy(r.x + a, r.z + b);
    const w = page
      ? page.id === "home" || page.id === "shoals"
        ? 119
        : 194
      : ((
          {
            north: 39,
            ice: 32,
            west: 39,
            cinder: 34,
            glacier: 86,
            crown: 87,
            volcano: 99,
            home: 71,
            cape: 54,
          } as Record<string, number>
        )[r.id] ?? 71);
    const icon = pageCanvas(384, 338);
    vignette(icon.getContext("2d")!, stamps, index, 192, 169, 380);
    landmarks.push({
      x: x - w / 2,
      y: y - w * 0.72,
      width: w,
      height: w * 0.88,
      world: [r.x + dx, r.z + dz],
      href: icon.toDataURL(),
    });
  }
  return landmarks;
}
