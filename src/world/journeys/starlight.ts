import { MathUtils, Vector3 } from "three";
import { gateSlope } from "../../render/constellations";

// More samples near the meadow, then space them farther apart until the
// bends are indistinguishable from the destination star on the sky dome.
const path = Array.from({ length: 65 }, (_, i) => {
  const u = i / 65;
  return new Vector3(0, (6 * (2 ** (6 * u) - 1)) / (1 - u), 0);
});
const bends = path.map(({ y }, i) => ({
  phase: Math.log1p(y * 0.12),
  width:
    0.57 *
    (1 - i / path.length) *
    (1.25 + 0.19 * y) *
    MathUtils.smoothstep(y, 0, 3),
}));

// The flight camera and the particle shader use the same curve in each frame.
let sampledAt = -1;
export function starlightPath(time: number) {
  if (time !== sampledAt) {
    sampledAt = time;
    path.forEach((p, i) => {
      const { phase, width } = bends[i];
      p.x = p.y * gateSlope.x + width * Math.sin(3.6 * phase + time * 0.24);
      p.z = p.y * gateSlope.y + width * Math.cos(2.6 * phase - time * 0.17);
    });
  }
  return path;
}

export function ascentOffset(time: number, height: number, out: Vector3) {
  const points = starlightPath(time);
  let i = 1;
  while (i < points.length - 1 && points[i].y < height) i++;
  const a = points[i - 1],
    b = points[i];
  return out.lerpVectors(a, b, (height - a.y) / (b.y - a.y));
}
