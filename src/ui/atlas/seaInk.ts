import type { Landmark } from "./sketchbook";
import type { Point } from "../../world/regions/types";

type Pen = CanvasRenderingContext2D;
const nib = "#473c37",
  parchment = "#ffefcb",
  blue = "#31545a";
function stroke(c: Pen, d: string, fill?: string, width = 1.25, col = nib) {
  const path = new Path2D(d);
  if (fill) {
    c.fillStyle = fill;
    c.fill(path);
  }
  c.strokeStyle = col;
  c.lineWidth = width;
  c.stroke(path);
}
function bead(c: Pen, x: number, y: number, r: number, tint: string) {
  c.beginPath();
  c.arc(x, y, r, 0, 2 * Math.PI);
  c.fillStyle = tint;
  c.fill();
  c.strokeStyle = nib;
  c.lineWidth = 0.82;
  c.stroke();
}
// Small natural-history illustrations drawn at a higher density than the page.
// The world and the underwater notebook use the same shell emblem.
let seal: string;
export function palaceMark(
  x: number,
  y: number,
  w: number,
  world: Point,
): Landmark {
  if (!seal) {
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 528;
    const c = canvas.getContext("2d")!;
    c.scale(3, 3);
    c.translate(100, 125);
    c.lineCap = c.lineJoin = "round";
    for (let i = -6; i <= 6; i++) {
      c.save();
      c.rotate(i * 0.188);
      const h = 94 - 1.09 * i * i;
      c.scale(1, h / 94);
      stroke(
        c,
        "M0 4Q-8 -38 -11 -75C-15 -99 14 -99 11 -75Q8 -38 0 4",
        i % 2 ? "#e9b18c" : "#f7ceaa",
        1.4,
      );
      for (let n = -2; n <= 2; n++)
        stroke(
          c,
          "M0 -4 L" + n * 4 + " -82",
          undefined,
          0.65,
          n < 0 ? "#b06d56" : "#fff0cb",
        );
      c.restore();
    }
    function turret(x: number, y: number, s: number, pink: boolean) {
      c.save();
      c.translate(x, y);
      c.scale(s, s);
      stroke(c, "M-15 1 V-49 H15 V1Z", parchment, 1.6);
      stroke(c, "M6 0V-49H15V0", "#cb9b6d", 0.8);
      stroke(
        c,
        "M-17 -50 C-22 -69 -5 -69 0 -82 C5 -69 22 -69 17 -50Z",
        pink ? "#c8766a" : "#47a3a1",
        1.7,
      );
      for (const d of [-1, 1]) {
        c.save();
        c.scale(d, 1);
        stroke(
          c,
          "M0 -80Q9 -66 8 -50M-1 -79Q18 -65 14 -50",
          undefined,
          1.2,
          "#fce4aa",
        );
        c.restore();
      }
      stroke(c, "M0 -78V-93M-5 -88H5", undefined, 1.6);
      bead(c, 0, -84, 2.7, "#ecb44c");
      for (const dy of [-50, -44, -15, -9])
        stroke(c, "M-18 " + dy + "h36v3h-36Z", "#e2b052", 1.1);
      for (const u of [-9, 0, 9]) {
        c.save();
        c.translate(u, 0);
        stroke(c, "M-3 -18V-32Q0 -42 3 -32V-18Z", blue, 1);
        stroke(c, "M-1 -19V-31", undefined, 1, "#ffce75");
        c.restore();
      }
      c.restore();
    }
    turret(-48, 0, 0.62, false);
    turret(48, 0, 0.62, false);
    turret(-28, -3, 0.92, true);
    turret(28, -3, 0.92, true);
    turret(0, 1, 1.3, false);
    stroke(c, "M-65 1 Q-33 -17 0 -8 Q34 -17 65 1L38 17H-38Z", "#d99d5d", 1.6);
    for (let i = -4; i <= 4; i++) {
      c.save();
      c.translate(i * 12, 0);
      stroke(c, "M-4 6V-2Q0 -11 4 -2V6", blue, 1);
      c.restore();
    }
    stroke(
      c,
      "M-81 -1 Q-63 -6 -41 3Q-26 -3 -14 6Q0 -1 14 6Q26 -3 41 3Q61 -5 81 -1 Q36 49 0 31Q-44 47 -81 -1Z",
      "#f8dbbb",
      1.8,
    );
    for (let i = -6; i <= 6; i++)
      stroke(
        c,
        "M" + i * 12 + " 3 Q" + i * 8 + " 20 " + i * 4 + " 30",
        undefined,
        1.2,
        "#b6775d",
      );
    bead(c, 0, -2, 11, "#f7dbb8");
    bead(c, -2, -3, 8.2, "#fff8e3");
    bead(c, -5, -6, 2.9, "#ffffff");
    for (const s of [-1, 1]) {
      c.save();
      c.scale(s, 1);
      coral(c, 74, 17, 0.56);
      for (const [a, b, r] of [
        [61, -50, 3],
        [78, -64, 1.8],
        [76, -42, 2],
        [86, -31, 2.7],
      ])
        bead(c, a, b, r, parchment);
      stroke(
        c,
        "M53 19q12 -4 32 0t12 0M36 26h38M11 35h46M20 40h14",
        undefined,
        1.32,
        blue,
      );
      c.restore();
    }
    seal = canvas.toDataURL();
  }
  return {
    x: x - w / 2,
    y: y - w * 0.72,
    width: w,
    height: w * 0.88,
    href: seal,
    world,
    royal: true,
  };
}

export function coral(c: Pen, x: number, y: number, s: number) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  const stem =
    "M0 1Q5 -26 -2 -53 M2 -15Q-20 -19 -18 -42 M-15 -27L-26 -35 M1 -20Q21 -27 17 -46 M10 -28Q22 -23 27 -39 M0 -36Q-9 -42 -10 -51 M-2 -43L7 -55";
  for (const [width, tint] of [
    [6, nib],
    [4, "#c66f58"],
    [1, "#ffcf97"],
  ] as const)
    stroke(c, stem, undefined, width, tint);
  for (let i = 0; i < 5; i++)
    bead(c, 7 * i - 14, -Math.sin(i) * 3, 3 + (i % 3), "#b89a73");
  c.restore();
}
export function rayFish(
  c: Pen,
  x: number,
  y: number,
  scale: number,
  angle: number,
) {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  c.rotate(angle);
  stroke(c, "M-8 8 Q-27 44 -53 52T-95 87", undefined, 3, blue);
  stroke(
    c,
    "M0 -29Q11 -39 16 -32L11 -25Q43 -23 81 -50 Q65 -26 57 -6 C41 28 14 9 0 25 C-18 13 -48 30 -59 0 L-81 -46Q-41 -19 -12 -25L-18 -34Q-12 -39 0 -29Z",
    "#466b71",
    2,
    blue,
  );
  stroke(
    c,
    "M-77 -42 Q-45 -9 -13 -21Q-8 -3 0 17 Q-22 2 -42 9 Q-24 -2 -53 -7Z",
    "#8faca5",
    0.8,
    parchment,
  );
  for (const d of [-1, 1]) {
    c.save();
    c.scale(d, 1);
    bead(c, 11, -22, 2.4, parchment);
    for (let i = 0; i < 20; i++)
      stroke(
        c,
        "M" +
          (14 + i * 2.9) +
          " -20l" +
          (-4 - i * 0.35) +
          " " +
          (28 - i * 0.94),
        undefined,
        0.72,
        "#263e4c99",
      );
    for (let i = 0; i < 11; i++)
      bead(
        c,
        5 + Math.sin(i * 1.13) ** 2 * 39,
        Math.cos(i * 0.92) * 13 - 6,
        1.25,
        parchment,
      );
    c.restore();
  }
  c.restore();
}
export function nautilus(c: Pen, x: number, y: number, s: number) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  stroke(
    c,
    "M-4 18 Q17 24 22 8 Q32 -29 0 -31 Q-38 -36 -46 -4 Q-59 34 -19 46 Q15 59 50 29 L37 -25 Q36 17 -4 18Z",
    "#f2d7ae",
    2,
  );
  c.beginPath();
  for (let i = 0; i < 300; i++) {
    const t = i * 0.046,
      r = 2.35 * Math.exp(0.22 * t);
    c.lineTo(r * Math.cos(t) - 4, r * Math.sin(t) - 4);
  }
  c.lineWidth = 2;
  c.strokeStyle = nib;
  c.stroke();
  for (let i = 0; i < 17; i++) {
    c.save();
    c.rotate(-0.7 - i * 0.25);
    c.scale(1 - i * 0.037, 1 - i * 0.037);
    stroke(c, "M21 0Q30 -5 39 -3L42 2Q32 0 21 0", "#c48258", 0.67);
    c.restore();
  }
  c.restore();
}
