import { Vector2 } from "three";
import {
  bridges,
  regions,
  home,
  tracks,
  type Point,
  type Region,
} from "../../world/archipelago/regions";
import { trees as wildTrees } from "../../world/geography/groves";
import { woodland, sequence } from "../../world/archipelago/sites";
import { oceanChart } from "./ocean";
import { paintSurface, surfaceLandmarks } from "./landscape";
import { inkReady, stamps } from "./stamps";
import OverviewWorker from "./overview.worker?worker&inline";

export type Page = Region | undefined;
// Leave room for the coast, pencil labels and the page heading as the world grows.
export function overview(lands: readonly Region[]) {
  const left = Math.min(...lands.map((r) => r.x - r.r)),
    right = Math.max(...lands.map((r) => r.x + r.r));
  const top = Math.min(...lands.map((r) => r.z - r.r)),
    bottom = Math.max(...lands.map((r) => r.z + r.r));
  const scale = Math.min(5.31, 1408 / (right - left), 824 / (bottom - top));
  return {
    scale,
    cx: 768 - ((right + left) * scale) / 2,
    cy: 513 - ((top + bottom) * scale) / 2,
  };
}
import { survey } from "./plates";
export function sheet(page: Page) {
  if (!page) return survey;
  // A long climb and an asymmetric constellation need the paper centred
  // on the actual path, not on the bounding circle used by physics.
  const discs = page?.platforms?.islands;
  const top = discs ? Math.min(...discs.map((p) => p.z - p.r)) : 0;
  const bottom = discs ? Math.max(...discs.map((p) => p.z + p.r)) : 0;
  const scale = discs
    ? Math.min(
        824 / (bottom - top),
        660 / Math.max(...discs.map((p) => Math.abs(p.x) + p.r)),
      )
    : page
      ? (page.layer === "surface" ? 382 : 432) / page.r
      : survey.scale;
  const cx = page ? 768 - page.x * scale : 768,
    cy = page ? 526 - (page.z + (top + bottom) / 2) * scale : 526;
  return {
    scale,
    paper: (x: number, z: number) =>
      new Vector2(cx + x * scale, cy + z * scale),
    world: (u: number, v: number) =>
      [(u - cx) / scale, (v - cy) / scale] as Point,
  };
}
export interface Landmark {
  royal?: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  world: Point;
  href: string;
}
const cache = new Map<
  Page,
  { art: string; draft: string; landmarks: Landmark[] }
>();
// Send only plain chart geometry. The full region objects reference scene
// builders and texture loaders that require the main window.
export function surfaceData(page?: Page) {
  return {
    regions: regions.map(({ id, x, z, r, notebook }) => ({
      x,
      z,
      r,
      color: notebook.color,
      paths: [...tracks[id], ...(notebook.paths ?? [])],
    })),
    bridges: bridges.map(({ x, z, u, v, length }) => ({ x, z, u, v, length })),
    wildTrees,
    woodland: page ? woodland : [],
  };
}

// Paint just the static overview in parallel with the 3D scene. If workers
// are unavailable or the map opens first, drawings() still works synchronously.
export async function prepareOverview() {
  if (
    typeof OffscreenCanvas === "undefined" ||
    typeof createImageBitmap === "undefined"
  )
    return;
  let worker: Worker | undefined;
  try {
    await inkReady;
    const bitmap = await createImageBitmap(stamps);
    worker = new OverviewWorker();
    worker.onerror = () => worker?.terminate();
    worker.onmessage = ({
      data,
    }: MessageEvent<{ art: string; draft: string } | null>) => {
      worker?.terminate();
      if (!data || cache.has(undefined)) return;
      // Warm the browser's image cache before the SVG first becomes visible.
      for (const src of [data.art, data.draft]) {
        const image = new Image();
        image.src = src;
        void image.decode().catch(() => undefined);
      }
      cache.set(undefined, {
        ...data,
        landmarks: surfaceLandmarks(undefined, survey, stamps, regions),
      });
    };
    worker.postMessage({ bitmap, geometry: surfaceData() }, [bitmap]);
  } catch {
    worker?.terminate();
  }
}

// Crayon strokes use a stable seed so turning the page never moves a coast or tree.
export function drawings(page: Page) {
  const old = cache.get(page);
  if (old) return old;
  if (page?.id === "reef") {
    const result = oceanChart(sheet(page));
    cache.set(page, result);
    return result;
  }
  if (!page || page.layer === "surface") {
    const result = paintSurface(
      page,
      sheet(page),
      stamps,
      surfaceData(page),
      regions,
    );
    cache.set(page, result);
    return result;
  }
  const canvas = document.createElement("canvas");
  canvas.width = 1536;
  canvas.height = 1024;
  let c = canvas.getContext("2d")!;
  const rand = sequence(17258);
  const landmarks: Landmark[] = [];
  const { scale, paper } = sheet(page);
  const ink = "#78634f",
    red = "#bd7356",
    pine = "#608465",
    blue = "#7292a8",
    gold = "#e4b367";
  c.lineJoin = c.lineCap = "round";
  c.fillStyle = "#fff9ee";
  c.fillRect(0, 0, 1536, 1024);
  // A seeded pair of broken lines keeps the notebook sketch stable on reload.
  function stroke(points: Point[], color: string, width = 5, fill?: string) {
    for (let k = 0; k < 3; k++) {
      c.beginPath();
      for (let j = 0; j < points.length; j++) {
        const [x, y] = points[j];
        if (j) {
          const [u, v] = points[j - 1];
          const count = Math.min(50, Math.ceil(Math.hypot(x - u, y - v) / 6));
          for (let m = 1; m < count; m++)
            c.lineTo(
              u + ((x - u) * m) / count + (rand() - 0.5) * 3.9,
              v + ((y - v) * m) / count + (rand() - 0.5) * 3.9,
            );
        }
        c.lineTo(x + (rand() - 0.5) * 3, y + (rand() - 0.5) * 3);
      }
      if (!k && fill) {
        c.fillStyle = fill;
        c.fill();
      }
      c.globalAlpha = k ? 0.28 : 0.79;
      c.strokeStyle = color;
      c.lineWidth = width * (k ? 0.6 : 1);
      c.stroke();
    }
    c.globalAlpha = 1;
  }
  function oval(
    x: number,
    y: number,
    w: number,
    h: number,
    col: string,
    fill: string,
  ) {
    const points: Point[] = [];
    for (let i = 0; i <= 19; i++)
      points.push([x + w * Math.sin(i * 0.331), y + h * Math.cos(i * 0.331)]);
    stroke(points, col, 4, fill);
  }
  const lands = page ? [page] : regions;
  function coast(r: Region) {
    const p = paper(r.x, r.z),
      rad = r.r * scale;
    const shore: Point[] = [];
    for (let j = 0; j <= 112; j++) {
      const a = (j * Math.PI) / 56;
      const d =
        rad *
        (1 +
          0.041 * Math.cos(7 * a + r.r) +
          0.046 * Math.cos(3 * a) +
          0.019 * Math.sin(17 * a) +
          0.025 * Math.sin(5 * a - r.x));
      shore.push([p.x + Math.cos(a) * d, p.y + Math.sin(a) * d]);
    }
    return shore;
  }
  function waves(color = blue) {
    for (const [x, y] of [
      [92, 208],
      [271, 145],
      [970, 176],
      [1210, 272],
      [1392, 143],
      [830, 817],
      [1056, 920],
      [1384, 804],
      [596, 905],
      [82, 729],
      [260, 897],
      [1364, 431],
      [918, 332],
      [669, 106],
    ]) {
      if (page?.platforms) {
        const tint = color === blue ? gold : color;
        if (page.layer === "sky") {
          oval(x, y, 35, 13, tint, "#fffdf6");
          oval(x - 10, y - 7, 17, 12, tint, "#fffdf6");
        } else
          stroke(
            [
              [x, y - 12],
              [x + 3, y - 3],
              [x + 13, y],
              [x + 3, y + 3],
              [x, y + 12],
              [x - 3, y + 3],
              [x - 13, y],
              [x - 3, y - 3],
              [x, y - 12],
            ],
            tint,
            2,
            tint,
          );
        continue;
      }
      if (
        lands.some(
          (r) =>
            paper(r.x, r.z).distanceTo(new Vector2(x, y)) < r.r * scale + 60,
        )
      )
        continue;
      stroke(
        [
          [x - 42, y + 1],
          [x - 25, y - 9],
          [x - 6, y + 2],
          [x + 10, y - 6],
          [x + 25, y + 1],
          [x + 42, y - 4],
        ],
        color,
        4,
      );
    }
  }
  function routes(draft: boolean) {
    for (const b of bridges) {
      if (page && page !== b.to && page !== b.from) continue;
      const a = paper(b.x, b.z),
        d = paper(b.x + b.u * b.length, b.z + b.v * b.length);
      stroke(
        [
          [a.x, a.y],
          [d.x, d.y],
        ],
        draft ? "#c5c0b6" : "#986842",
        scale * 3.5,
      );
      stroke(
        [
          [a.x, a.y],
          [d.x, d.y],
        ],
        draft ? "#e0dad0" : "#e8ba7b",
        scale * 2.25,
      );
      if (!draft)
        for (let i = 0; i < b.length; i += 1.4) {
          const p = paper(b.x + i * b.u, b.z + i * b.v);
          stroke(
            [
              [p.x + b.v * scale * 1.52, p.y - b.u * scale * 1.52],
              [p.x - b.v * scale * 1.52, p.y + b.u * scale * 1.52],
            ],
            "#ab7b53",
            2,
          );
        }
    }
  }
  function platforms(r: Region, draft: boolean) {
    const plan = r.platforms!;
    const shadow = draft ? "#cdc7bc" : r.notebook.color;
    for (const [i, j, bends] of plan.lanes) {
      const ends = [i, j].map(
        (id) =>
          paper(
            plan.islands[id].x + r.x,
            plan.islands[id].z + r.z,
          ).toArray() as Point,
      );
      if (r.layer === "stars") {
        const [[ax, ay], [bx, by]] = ends;
        const n = Math.ceil(Math.hypot(bx - ax, by - ay) / 11);
        for (let k = 0; k < n; k++)
          oval(
            ax + ((bx - ax) * k) / n,
            ay + ((by - ay) * k) / n,
            2.55,
            2.55,
            shadow,
            draft ? "#ece9de" : gold,
          );
        continue;
      }
      if (bends)
        ends.splice(
          1,
          0,
          ...bends.map(([x, z]) => paper(x + r.x, z + r.z).toArray() as Point),
        );
      stroke(ends, shadow, plan.halfWidth * scale * 2);
      stroke(ends, draft ? "#f0ece4" : "#ffdea1", plan.halfWidth * scale * 1.5);
    }
    for (const island of plan.islands) {
      const { x, y } = paper(island.x + r.x, island.z + r.z),
        size = island.r * scale;
      oval(
        x,
        y,
        size,
        size,
        shadow,
        draft ? "#efede7" : r.layer === "sky" ? "#fff1cb" : "#dfdaed",
      );
      oval(
        x,
        y,
        size * 0.89,
        size * 0.89,
        shadow,
        draft ? "#f3f1ed" : r.layer === "sky" ? "#fffdfa" : "#ede7f9",
      );
    }
  }
  waves("#d4d3cc");
  for (const r of lands) {
    if (r.platforms) {
      platforms(r, true);
      continue;
    }
    const shore = coast(r);
    stroke(shore, "#e2dfd6", 13);
    stroke(shore, "#b4ad9f", 4, "#f1eee6");
    c.save();
    c.clip();
    const p = paper(r.x, r.z),
      rad = r.r * scale;
    for (let i = -2 * rad; i < rad * 2; i += 7) {
      stroke(
        [
          [p.x - rad, p.y + rad * 0.62 + i],
          [p.x + rad, p.y - rad * 0.62 + i + rand() * 9],
        ],
        "#e9e6df",
        2,
      );
    }
    c.restore();
    // A few faint guide marks before the page has been inked in.
    for (const trail of tracks[r.id]) {
      stroke(
        trail.map(([x, z]) => paper(r.x + x, r.z + z).toArray() as Point),
        "#ddd9cf",
        Math.max(3, scale * 0.43),
      );
    }
  }
  routes(true);
  const draft = canvas.toDataURL("image/webp", 0.9);
  c.fillStyle = "#fff9ee";
  c.fillRect(0, 0, 1536, 1024);
  waves();
  for (const r of lands) {
    if (r.platforms) {
      platforms(r, false);
      continue;
    }
    const center = paper(r.x, r.z),
      boundary = coast(r),
      rad = r.r * scale;
    const color = r.notebook.color;
    stroke(boundary, "#a1a875", 6, "#f4e7c4");
    c.save();
    c.clip();
    c.globalAlpha = 0.56;
    for (let j = -rad * 2; j < rad * 2; j += 5) {
      c.strokeStyle = rand() > 0.25 ? color : "#ddd1a6";
      c.lineWidth = 2 + rand() * 5;
      c.beginPath();
      c.moveTo(center.x - rad, center.y + rad * 0.69 + j);
      c.lineTo(center.x + rad, center.y - rad * 0.69 + j + 12 * rand());
      c.stroke();
    }
    c.restore();
    const paths = [...tracks[r.id], ...(r.notebook.paths ?? [])];
    for (const path of paths) {
      const line = path.map(
        ([x, z]) => paper(r.x + x, r.z + z).toArray() as Point,
      );
      stroke(line, "#fff2c9", scale * 2.94);
      stroke(line, "#dab16f", scale * 1.42);
    }
    if (r.biome === "lagoon") {
      const p = paper(r.x, r.z - 7);
      stroke(
        [
          [p.x, p.y],
          [p.x + 10 * scale, p.y - scale],
          [p.x + 19 * scale, p.y - 4 * scale],
        ],
        blue,
        scale * 4,
      );
      oval(p.x, p.y, scale * 8, scale * 7, blue, "#a6cacf");
    }
  }
  routes(false);
  function tree(x: number, y: number, r: Region, size: number) {
    c.save();
    c.translate(x, y);
    c.scale(size, size);
    stroke(
      [
        [0, -20],
        [0, 9],
      ],
      ink,
      5,
    );
    if (r.forest.trees === "fir") {
      stroke(
        [
          [-16, -6],
          [0, -44],
          [17, -6],
          [-16, -6],
        ],
        pine,
        4,
        "#95b689",
      );
      stroke(
        [
          [-10, -12],
          [5, -20],
          [-4, -22],
          [1, -30],
        ],
        pine,
        3,
      );
    } else {
      const col =
        r.forest.trees === "maple"
          ? rand() > 0.48
            ? red
            : "#dd944c"
          : r.forest.trees === "orchard"
            ? "#96a15e"
            : pine;
      oval(
        0,
        -19,
        16,
        15,
        col,
        r.forest.trees === "maple" ? "#f2bd79" : "#c2cd88",
      );
      stroke(
        [
          [-12, -14],
          [4, -26],
          [-2, -14],
          [10, -22],
        ],
        col,
        4,
      );
    }
    c.restore();
  }
  for (const r of lands) {
    const pos = (x: number, z: number) => paper(r.x + x, r.z + z);
    if (page) {
      for (const t of woodland.filter((t) => t.region === r)) {
        const p = paper(t.x, t.z);
        tree(p.x, p.y, r, 1.1 + rand() * 0.7);
      }
    } else if (!r.biome)
      for (const [x, z] of [
        [-11, 6],
        [12, 9],
        [8, -11],
        [-12, -8],
      ]) {
        const p = pos(x, z);
        tree(p.x, p.y, r, 0.82);
      }
    const p = pos(...r.notebook.anchor);
    // A landmark is drawn as a whole once its foot is reached. Keep the
    // tall skyline separate from the mask that reveals the trail underneath.
    const base = c;
    const icon = document.createElement("canvas");
    icon.width = 448;
    icon.height = 384;
    c = icon.getContext("2d")!;
    c.lineJoin = c.lineCap = "round";
    c.translate(224, 288);
    c.scale(2, 2);
    const s = page ? 1.54 : (0.88 * scale) / 5.31;
    function house(x: number, y: number, col: string) {
      stroke(
        [
          [x - 24, y],
          [x - 24, y - 37],
          [x + 24, y - 37],
          [x + 24, y],
          [x - 24, y],
        ],
        ink,
        4,
        "#fff7db",
      );
      stroke(
        [
          [x - 30, y - 38],
          [x, y - 62],
          [x + 30, y - 38],
          [x - 30, y - 38],
        ],
        col,
        5,
        col,
      );
      stroke(
        [
          [x - 6, y],
          [x - 6, y - 20],
          [x + 7, y - 20],
          [x + 7, y],
          [x - 6, y],
        ],
        ink,
        4,
        "#dfb87b",
      );
      for (const i of [-1, 1])
        stroke(
          [
            [x + i * 16, y - 26],
            [x + i * 16, y - 17],
          ],
          gold,
          6,
        );
    }
    r.notebook.draw({
      stroke,
      oval,
      house,
      tree: (x, y, size) => tree(x, y, r, size),
      ink,
      red,
      pine,
      blue,
      gold,
    });
    c = base;
    const [dx, dz] = r.notebook.reveal ?? r.notebook.anchor;
    const world: Point = [r.x + dx, r.z + dz];
    landmarks.push({
      href: icon.toDataURL(),
      x: p.x - 112 * s,
      y: p.y - 144 * s,
      width: 224 * s,
      height: 192 * s,
      world,
    });
  }
  const art = canvas.toDataURL("image/webp", 0.9);
  const result = { art, draft, landmarks };
  cache.set(page, result);
  return result;
}
