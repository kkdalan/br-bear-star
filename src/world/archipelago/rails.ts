import { MathUtils, type Vector3 } from "three";
import { bridges, bridgeShape, railLimit, railRadius } from "./bridges";

// Both ends of every bridge overlap the walkable beach. Treat each continuous
// railing as a capsule, including the round clearance around the end posts.
// Coordinates below are in metres along and across the bridge.
const { railOffset, halfWidth } = bridgeShape;
const limit2 = (railRadius - 1e-7) ** 2;
function gap(t: number, length: number) {
  return t - MathUtils.clamp(t, 0, length);
}
function railContact(x: number, z: number, correct?: Vector3) {
  for (const b of bridges) {
    const dx = x - b.x,
      dz = z - b.z;
    const lateral = dx * b.v - dz * b.u;
    const side = Math.abs(lateral) - railOffset;
    if (Math.abs(side) >= railRadius) continue;
    const along = gap(dx * b.u + dz * b.v, b.length);
    const d2 = along * along + side * side;
    if (d2 >= limit2) continue;
    if (correct) {
      // A click on a board or an old save inside a post belongs on deck.
      // Approaching from the water keeps the walker outside the overhang.
      const sign = Math.sign(lateral);
      let offset: number, advance: number;
      if (Math.abs(along) < 1e-7) {
        const edge =
          Math.abs(lateral) <= halfWidth ? railLimit : railOffset + railRadius;
        offset = sign * edge - lateral;
        advance = 0;
      } else {
        const k = railRadius / Math.sqrt(d2) - 1;
        offset = sign * side * k;
        advance = along * k;
      }
      correct.x += advance * b.u + offset * b.v;
      correct.z += advance * b.v - offset * b.u;
    }
    return true;
  }
  return false;
}
export function touchesRail(x: number, z: number) {
  return railContact(x, z);
}
export function resolveRailContact(p: Vector3) {
  railContact(p.x, p.z, p);
}

// Two endpoints can both be on the same beach yet have a rail between them.
// Test the whole shortcut against the rail axis and its two round caps.
export function crossesRail(a: Vector3, b: Vector3) {
  for (const bridge of bridges) {
    const { u, v, length, x, z } = bridge;
    const ax = a.x - x,
      az = a.z - z,
      bx = b.x - x,
      bz = b.z - z;
    const sa = ax * v - az * u,
      sb = bx * v - bz * u;
    if (Math.max(Math.abs(sa), Math.abs(sb)) <= railLimit + 1e-7) continue;
    const ta = ax * u + az * v,
      tb = bx * u + bz * v;
    if (
      Math.max(ta, tb) < -railRadius ||
      Math.min(ta, tb) > length + railRadius
    )
      continue;
    const dt = tb - ta,
      ds = sb - sa;
    for (const sign of [-1, 1]) {
      const ya = sa - sign * railOffset,
        yb = sb - sign * railOffset;
      if (Math.min(ya, yb) > railRadius || Math.max(ya, yb) < -railRadius)
        continue;
      // The shortest distance between two segments occurs at an endpoint
      // unless their interiors intersect.
      if (
        gap(ta, length) ** 2 + ya * ya < limit2 ||
        gap(tb, length) ** 2 + yb * yb < limit2
      )
        return true;
      if (ya * yb <= 0 && ds !== 0) {
        const t = ta - (dt * ya) / ds;
        if (t >= 0 && t <= length) return true;
      }
      const len2 = dt * dt + ds * ds;
      if (!len2) continue;
      for (const cap of [0, length]) {
        const k = MathUtils.clamp(((cap - ta) * dt - ya * ds) / len2, 0, 1);
        if ((ta + k * dt - cap) ** 2 + (ya + k * ds) ** 2 < limit2) return true;
      }
    }
  }
  return false;
}
