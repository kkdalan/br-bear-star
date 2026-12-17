import { MathUtils, Vector3 } from "three";
import { pathTo } from "./path";
import { pines } from "../world/regions/pines";
import { bankX, foot, skyX, trail } from "../world/regions/heaven/route";

// There is still ordinary forest beneath the floating path. Only its low,
// misty end can be boarded. A walker below the upper bend stays on land.
export function onBank(p: Pick<Vector3, "x" | "z">, alreadyOn: boolean) {
  const z = p.z - pines.z;
  const d = trail.approachStart - z;
  if (d < 0 || z < trail.approachEnd - 6 || (!alreadyOn && d > 1.8))
    return false;
  return (
    Math.abs(p.x - pines.x - bankX(z)) <=
    trail.halfWidth + (alreadyOn ? 0.18 : 0.08)
  );
}

export function bankContains(x: number, z: number) {
  return onBank({ x, z }, true);
}

// The surface notebook records the forest trail leading into the clouds.
// Do not explore islands below it or move the pin into the open ocean.
const forestPin = new Vector3(
  pines.x + bankX(trail.forestEnd),
  0,
  pines.z + trail.forestEnd,
);
export function bankPin(p: Vector3) {
  return p.z < forestPin.z ? forestPin : p;
}

export function keepOnBank(p: Vector3, delta: Vector3) {
  // A running jump can cross the seam before landing. Reserve enough
  // cloud beyond it for the landing and the two-way fade.
  delta.z = Math.max(delta.z, pines.z + trail.approachEnd - 5.5 - p.z);
  const z = p.z + delta.z - pines.z;
  if (z > trail.approachStart - 1.8) return;
  const x = pines.x + bankX(z);
  delta.x =
    MathUtils.clamp(p.x + delta.x - x, -trail.halfWidth, trail.halfWidth) +
    x -
    p.x;
  return bankContains;
}

// A click may be beyond the fog or on the hillside under the clouds.
// Enter and leave by the foot so shortcuts never cut through the air.
export function cloudRoute(
  from: Vector3,
  onCloud: boolean,
  point: Vector3,
  toCloud: boolean,
  others: readonly Vector3[],
) {
  const entry = new Vector3(
    pines.x + trail.approachX,
    0,
    pines.z + trail.approachStart + 0.55,
  );
  const route = onCloud ? [] : pathTo(from, entry, others);
  if (!onCloud && !route.length) return [];
  const a = (onCloud ? from : entry).z - pines.z;
  const b = toCloud
    ? Math.max(point.z - pines.z, trail.approachEnd - 0.65)
    : entry.z - pines.z;
  const count = Math.max(1, Math.ceil(Math.abs(b - a) / 1.4));
  for (let i = 1; i <= count; i++) {
    const z = MathUtils.lerp(a, b, i / count);
    route.push(new Vector3(pines.x + bankX(z), 0, pines.z + z));
  }
  if (!toCloud) return route.concat(pathTo(entry, point, others));
  if (point.z >= pines.z + trail.approachEnd)
    route[route.length - 1].x = point.x;
  return route;
}

// Holding forward follows a bend. A lateral input still lets the player
// choose a side of the path, turn around, or stop to enjoy the view.
export function followBend(p: Vector3, dir: Vector3, bank: boolean) {
  const z = bank ? p.z - pines.z : p.z;
  if ((!bank && (z < 9 || z > foot + 3)) || Math.abs(dir.z) < 0.1) return;
  const curve = bank ? bankX : skyX;
  const speed = dir.length();
  const offset = p.x - (bank ? pines.x : 0) - curve(z);
  const slope = (curve(z + 0.3) - curve(z - 0.3)) / 0.6;
  const forward = 1 - MathUtils.smoothstep(Math.abs(dir.x) / speed, 0.15, 0.67);
  dir.x += forward * (dir.z * slope - offset * 1.35);
  dir.setLength(speed);
}
