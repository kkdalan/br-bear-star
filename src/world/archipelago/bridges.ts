import { MathUtils } from "three";
import { surface } from "../regions";

// The deck supports the entire board. The narrower centre lane leaves room
// for ears beside the lanterns and the plank overhang outside each rail.
export const bridgeShape = {
  halfWidth: 2.725,
  railOffset: 2.48,
  lampRadius: 0.2,
  landingDepth: 3.25,
};
const { halfWidth, railOffset, lampRadius, landingDepth } = bridgeShape;
const clearance = 1.12;
export const railRadius =
  clearance + Math.max(halfWidth - railOffset, lampRadius);
export const railLimit = railOffset - railRadius;

export const bridges = surface.connections.map(([from, to]) => {
  const dx = to.x - from.x,
    dz = to.z - from.z;
  const span = Math.hypot(dx, dz);
  const u = dx / span,
    v = dz / span,
    entry = from.r - landingDepth;
  return {
    from,
    to,
    u,
    v,
    x: from.x + u * entry,
    z: from.z + v * entry,
    length: span - entry - to.r + landingDepth,
  };
});
export type Bridge = (typeof bridges)[number];
export function bridgeAt(x: number, z: number, extra = 1e-7) {
  for (const b of bridges) {
    const dx = x - b.x,
      dz = z - b.z;
    const along = dx * b.u + dz * b.v;
    if (
      along >= -extra &&
      along <= b.length + extra &&
      Math.abs(dx * b.v - dz * b.u) <= halfWidth + extra
    )
      return b;
  }
}
export function deckHeight(b: Bridge, x: number, z: number) {
  const t = MathUtils.clamp(
    ((x - b.x) * b.u + (z - b.z) * b.v) / b.length,
    0,
    1,
  );
  return 0.04 + Math.sin(Math.PI * t) * Math.min(0.85, b.length * 0.043);
}
