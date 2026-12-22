import * as T from "three";
import { ball, shape } from "../core/shapes";
import { sequence } from "../core/sequence";
import { boughs } from "./botany/gnarled";

export function treeIris() {
  const rand = sequence(6381);
  // Deep-set eyes: uneven lids cut into the iris, with the brow casting a permanent shadow.
  const iris = document.createElement("canvas");
  iris.width = iris.height = 256;
  const ctx = iris.getContext("2d")!;
  const color = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [t, c] of [
    [0, "#030b08"],
    [0.36, "#010703"],
    [0.4, "#b0e986"],
    [0.6, "#47b760"],
    [0.86, "#0d6344"],
    [1, "#071812"],
  ] as const)
    color.addColorStop(t, c);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 300; i++) {
    const a = i * 2.4,
      r = 47 + rand() * 37;
    ctx.strokeStyle = i % 3 ? "#051c1780" : "#c7ff8e80";
    ctx.lineWidth = rand() * 2.1;
    ctx.beginPath();
    ctx.moveTo(128 + r * Math.cos(a), 128 + r * Math.sin(a));
    ctx.lineTo(
      128 + 121 * Math.cos(a + 0.015),
      128 + 121 * Math.sin(a + 0.015),
    );
    ctx.stroke();
  }
  const shadow = ctx.createLinearGradient(0, 0, 0, 256);
  shadow.addColorStop(0, "#040a08ed");
  shadow.addColorStop(0.62, "#02060300");
  ctx.fillStyle = shadow;
  ctx.fillRect(0, 0, 256, 256);
  const map = new T.CanvasTexture(iris);
  map.colorSpace = T.SRGBColorSpace;
  return new T.MeshBasicMaterial({ map });
}
export function treeEye(
  eye: T.Group,
  s: number,
  wood: T.Material,
  rand: () => number,
  eyes: T.Material,
) {
  ball(eye, 0x170f09, 0, 0, 0.025, 0.78, 0.51, 0.29);
  ball(eye, 0x4a4935, 0, 0, 0.24, 0.48, 0.275, 0.2);
  const pupil = shape(
    eye,
    new T.CircleGeometry(0.249, 48),
    eyes,
    -s * 0.038,
    -0.04,
    0.45,
  );
  pupil.name = "虹膜";
  const rim = boughs(eye, wood, rand);
  rim.grow(
    0.15,
    0.022,
    [-s * 0.69, -0.04, 0.37],
    [-s * 0.29, 0.12, 0.51],
    [s * 0.17, 0.185, 0.53],
    [s * 0.49, 0.142, 0.37],
    [s * 0.84, 0.037, 0.14],
  );
  rim.grow(
    0.087,
    0.015,
    [-s * 0.57, -0.026, 0.36],
    [-s * 0.19, -0.217, 0.46],
    [s * 0.13, -0.243, 0.46],
    [s * 0.56, -0.077, 0.33],
    [s * 0.79, 0.038, 0.12],
  );
  for (let j = 0; j < 4; j++) {
    const d = j * 0.126 + rand() * 0.062;
    rim.grow(
      0.19,
      0.023,
      [-s * 0.91, 0.016 + d, 0.41],
      [-s * 0.49, 0.24 + d, 0.52 + rand() * 0.09],
      [s * 0.06, 0.38 + d + rand() * 0.11, 0.44 + rand() * 0.11],
      [s * 0.63, 0.33 + d + rand() * 0.2, 0.25 + rand() * 0.15],
      [s * (1.23 + rand() * 0.43), 0.24 + d + rand() * 1.15, -0.09],
    );
    rim.grow(
      0.095 + rand() * 0.03,
      0.009,
      [-s * 0.61, -0.13 - d, 0.18],
      [-s * 0.16, -0.32 - d, 0.31 + rand() * 0.09],
      [s * (0.29 + rand() * 0.31), -0.28 - d * 0.8, 0.22 + rand() * 0.1],
      [s * (0.74 + rand() * 0.51), -0.18 + rand() * 0.43 - d * 1.52, -0.13],
    );
  }
  rim.finish();
}
