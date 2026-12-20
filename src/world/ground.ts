import { paintLawn } from "./botany/turf";
import * as T from "three";

import { containsShop } from "./buildings/dimensions";
import { grassEdge, heightAt, radius, street, trail, shops } from "./layout";

export function paintVillage() {
  const rng = T.MathUtils.seededRandom;
  const turf = document.createElement("canvas");
  turf.width = turf.height = 2048;
  const c = turf.getContext("2d")!;
  const scale = turf.width / (2 * radius);
  c.scale(scale, scale);
  c.translate(radius, radius);
  c.fillStyle = "#ffe2a5";
  c.fillRect(-radius, -radius, radius * 2, radius * 2);
  const lawn = new Path2D();
  for (const [x, z] of grassEdge) lawn.lineTo(x, z);
  lawn.closePath();
  c.strokeStyle = "#edc989";
  c.lineWidth = 0.36;
  c.stroke(lawn);
  paintLawn(c, lawn);
  c.lineJoin = c.lineCap = "round";
  const path = new Path2D(trail);
  const road = new Path2D(street);
  for (const [width, color] of [
    [1.87, "#d4ba83"],
    [1.61, "#e9cb94"],
  ] as const) {
    c.lineWidth = width;
    const pathColor = c.createRadialGradient(0, 0, 2.8, 0, 0, 5.3);
    pathColor.addColorStop(0, color + "00");
    pathColor.addColorStop(1, color);
    c.strokeStyle = pathColor;
    c.stroke(path);
  }
  // Fade the trail where it meets the sandy shore.
  const shore = c.createLinearGradient(0, -21, 0, -17.5);
  shore.addColorStop(0, "#ffe2a5");
  shore.addColorStop(1, "#ffe2a500");
  c.fillStyle = shore;
  c.fillRect(-2, -23, 7, 5.5);
  c.lineWidth = 5.7;
  c.strokeStyle = "#efcd9b";
  c.stroke(road);
  c.save();
  const pavers = new Path2D();
  pavers.roundRect(-12.22, 10.22, 34, 5.56, 2.78);
  c.clip(pavers);
  for (let row = 0; row < 14; row++) {
    for (let col = -16; col < 30; col++) {
      c.fillStyle = ["#ffe5bb", "#f9dcb1", "#ffe3b6", "#f6d7a8"][
        Math.floor(rng() * 4)
      ];
      c.beginPath();
      c.roundRect(
        col * 0.8 + 0.4 * (row % 2),
        10.2 + row * 0.4,
        0.77,
        0.37,
        0.05,
      );
      c.fill();
    }
  }
  c.restore();
  c.beginPath();
  c.arc(0, 0, 27.5, 0, Math.PI * 2);
  c.strokeStyle = "#f4cd93";
  c.lineWidth = 0.77;
  c.stroke();
  // Fine flecks in the sand and soft patches of light across the lawn.
  for (let i = 0; i < 82000; i++) {
    c.fillStyle = i < 3000 ? "#44682e0b" : i % 2 ? "#523c1f16" : "#fffdd028";
    c.beginPath();
    c.ellipse(
      (rng() - 0.5) * radius * 2,
      (rng() - 0.5) * radius * 2,
      i < 3000 ? 0.62 : 0.04,
      i < 3000 ? 0.4 : 0.022,
      rng() * 3,
      0,
      7,
    );
    c.fill();
  }
  c.resetTransform();
  function isMeadow(x: number, z: number) {
    if (shops.some((s) => containsShop(s, x, z, 0.53))) return false;
    if (!c.isPointInPath(lawn, x, z)) return false;
    if (Math.hypot(x, z) < 3.8) return true;
    c.lineWidth = 1.88;
    if (c.isPointInStroke(path, x, z)) return false;
    c.lineWidth = 5.95;
    return !c.isPointInStroke(road, x, z);
  }
  // Bake contact shadows into the turf once before the first texture upload.
  function shade(x: number, z: number, size: number) {
    const u = (x + radius) * scale,
      v = (z + radius) * scale,
      r = size * scale;
    const shadow = c.createRadialGradient(u, v, 0, u, v, r);
    shadow.addColorStop(0, "#142f2b85");
    shadow.addColorStop(0.49, "#1c402c3c");
    shadow.addColorStop(1, "#31533900");
    c.fillStyle = shadow;
    c.fillRect(u - r, v - r, 2 * r, 2 * r);
  }
  return { turf, isMeadow, shade };
}
