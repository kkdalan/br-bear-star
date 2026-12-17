import { crossings } from "../geography/plan";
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
const { halfWidth, railOffset, lampRadius } = bridgeShape;
const clearance = 1.12;
export const railRadius =
  clearance + Math.max(halfWidth - railOffset, lampRadius);
export const railLimit = railOffset - railRadius;

export const bridges = surface.connections.map(([from, to], i) => {
  const crossing = crossings.find((c) => c.from === from.id && c.to === to.id);
  const slope = Math.atan2(to.z - from.z, to.x - from.x);
  const along = Math.cos(slope),
    across = Math.sin(slope);
  const [x, z] = crossing?.a ?? [
    from.x + along * (from.r - bridgeShape.landingDepth),
    from.z + across * (from.r - bridgeShape.landingDepth),
  ];
  const [u, v] = crossing?.b ?? [
    to.x - along * (to.r - bridgeShape.landingDepth),
    to.z - across * (to.r - bridgeShape.landingDepth),
  ];
  const length = Math.hypot(u - x, v - z);
  return { from, to, x, z, u: (u - x) / length, v: (v - z) / length, length };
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
