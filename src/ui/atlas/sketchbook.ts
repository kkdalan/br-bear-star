import { Vector2 } from "three";
import {
  bridges,
  regions,
  home,
  crown,
  maple,
  farm,
  pines,
  cape,
  tracks,
  type Point,
  type Region,
} from "../../world/archipelago/regions";
import { woodland, sequence } from "../../world/archipelago/sites";
import { onPaper } from "./projection";

export type Page = Region | undefined;
export function sheet(page: Page) {
  const scale = page ? 432 / page.r : 5.31;
  const cx = page ? 768 - page.x * scale : 540,
    cy = page ? 526 - page.z * scale : 553;
  return {
    scale,
    paper: (x: number, z: number) =>
      page === home
        ? onPaper(x, z)
        : new Vector2(cx + x * scale, cy + z * scale),
    world: (u: number, v: number) =>
      [(u - cx) / scale, (v - cy) / scale] as Point,
  };
}
export interface Landmark {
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
// Crayon strokes use a stable seed so turning the page never moves a coast or tree.
export function drawings(page: Page) {
  const old = cache.get(page);
  if (old) return old;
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
  waves("#d4d3cc");
  for (const r of lands) {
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
    const center = paper(r.x, r.z),
      boundary = coast(r),
      rad = r.r * scale;
    const color =
      r === farm
        ? "#dbc47e"
        : r === maple
          ? "#d1aa77"
          : r === cape
            ? "#ddc992"
            : "#a3b982";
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
    const paths =
      r === home
        ? ([
            ...tracks.home,
            [
              [0, -21],
              [1, -14],
              [-2, -5],
              [0, 0],
              [-13, 8],
              [0, 13],
              [18, 13],
            ],
            [
              [0, 0],
              [0, 13],
            ],
          ] as Point[][])
        : tracks[r.id];
    for (const path of paths) {
      const line = path.map(
        ([x, z]) => paper(r.x + x, r.z + z).toArray() as Point,
      );
      stroke(line, "#fff2c9", scale * 2.94);
      stroke(line, "#dab16f", scale * 1.42);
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
    if (r === pines || r === crown) {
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
        r === maple
          ? rand() > 0.48
            ? red
            : "#dd944c"
          : r === farm
            ? "#96a15e"
            : pine;
      oval(0, -19, 16, 15, col, r === maple ? "#f2bd79" : "#c2cd88");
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
    } else
      for (const [x, z] of [
        [-11, 6],
        [12, 9],
        [8, -11],
        [-12, -8],
      ]) {
        const p = pos(x, z);
        tree(p.x, p.y, r, 0.82);
      }
    const p =
      r === cape
        ? pos(-5, -3)
        : r === farm
          ? pos(-6, -2)
          : r === pines
            ? pos(-5, -5)
            : r === maple
              ? pos(2, -5)
              : r === crown
                ? pos(4, 0)
                : pos(6, 8);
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
    const s = page ? 1.54 : 0.88;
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
    if (r === crown) {
      stroke(
        [
          [-95, 32],
          [-42, -42],
          [-9, -16],
          [24, -52],
          [101, 32],
        ],
        "#8d998d",
        5,
        "#c8cbbb",
      );
      for (const [x, y] of [
        [0, -100],
        [-43, -62],
        [43, -62],
      ]) {
        stroke(
          [
            [x - 16, 22],
            [x - 16, y + 31],
            [x + 16, y + 31],
            [x + 16, 22],
            [x - 16, 22],
          ],
          ink,
          4,
          "#fff2ce",
        );
        stroke(
          [
            [x - 21, y + 29],
            [x, y - 15],
            [x + 21, y + 29],
            [x - 21, y + 29],
          ],
          blue,
          4,
          "#819dbb",
        );
        stroke(
          [
            [x, y - 13],
            [x, y - 32],
            [x + 21, y - 26],
            [x, y - 21],
          ],
          red,
          3,
          red,
        );
        stroke(
          [
            [x, y + 54],
            [x, y + 45],
          ],
          blue,
          5,
        );
      }
      stroke(
        [
          [-48, 23],
          [-48, -17],
          [-17, -17],
          [0, -30],
          [17, -17],
          [48, -17],
          [48, 23],
          [-48, 23],
        ],
        ink,
        4,
        "#f6dfad",
      );
      stroke(
        [
          [-10, 22],
          [-10, 4],
          [0, -5],
          [10, 4],
          [10, 22],
        ],
        ink,
        4,
        blue,
      );
    } else if (r === maple) {
      for (const x of [-31, 31])
        stroke(
          [
            [x, 19],
            [x, -53],
          ],
          red,
          9,
        );
      stroke(
        [
          [-54, -51],
          [54, -51],
        ],
        red,
        11,
      );
      stroke(
        [
          [-44, -30],
          [44, -30],
        ],
        red,
        7,
      );
      stroke(
        [
          [-61, -62],
          [-43, -57],
          [42, -57],
          [61, -62],
        ],
        ink,
        6,
      );
    } else if (r === cape) {
      stroke(
        [
          [-19, 24],
          [-12, -41],
          [12, -41],
          [19, 24],
          [-19, 24],
        ],
        ink,
        5,
        "#ffefd8",
      );
      stroke(
        [
          [-14, -13],
          [14, -13],
        ],
        red,
        13,
      );
      stroke(
        [
          [-14, -41],
          [14, -41],
        ],
        red,
        7,
      );
      stroke(
        [
          [-15, -44],
          [-15, -65],
          [15, -65],
          [15, -44],
        ],
        ink,
        4,
        "#f6d487",
      );
      stroke(
        [
          [-23, -64],
          [0, -82],
          [23, -64],
          [-23, -64],
        ],
        red,
        4,
        red,
      );
    } else if (r === pines) {
      house(0, 15, red);
      tree(-45, 24, r, 1.35);
      tree(35, 22, r, 1.64);
    } else if (r === farm) {
      house(0, 16, red);
      for (const x of [-52, 46, 68]) {
        stroke(
          [
            [x, -16],
            [x, 18],
          ],
          pine,
          4,
        );
        oval(x, -16, 11, 11, gold, "#e8bb50");
        oval(x, -16, 4, 4, ink, ink);
      }
    } else {
      house(0, 8, red);
      house(46, 20, blue);
      stroke(
        [
          [-68, 6],
          [-58, -39],
          [-48, -39],
          [-37, 6],
          [-68, 6],
        ],
        ink,
        4,
        "#fff1d5",
      );
      stroke(
        [
          [-75, -66],
          [-31, -21],
        ],
        red,
        8,
      );
      stroke(
        [
          [-31, -66],
          [-75, -21],
        ],
        red,
        8,
      );
    }
    c = base;
    const world = sheet(page).world(p.x, p.y);
    if (r === crown) world[0] = r.x - 4;
    if (r === home) {
      world[0] = 0;
      world[1] = 0;
    }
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
