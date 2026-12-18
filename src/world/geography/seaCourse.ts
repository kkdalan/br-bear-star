import type { Point } from "../regions/types";
import { seaRoutes } from "./plan";

export const seaCourses = seaRoutes.map((route) => {
  const { from, to, current } = route;
  const [x, z] = from.sea;
  const dx = to.sea[0] - x,
    dz = to.sea[1] - z,
    length = Math.hypot(dx, dz);
  const nx = dz / length,
    nz = -dx / length;

  function at(t: number) {
    // Ease the cross-current in and out so the ship turns clear of the docks.
    const angle = 2 * Math.PI * t;
    const fade = (1 - Math.cos(angle)) / 2;
    const swell = Math.sin(angle);
    const drift = current * (swell + 0.18);
    const offset = fade * drift;
    const slope =
      Math.PI * swell * drift + fade * current * 2 * Math.PI * Math.cos(angle);
    const point: Point = [x + dx * t + nx * offset, z + dz * t + nz * offset];
    return { point, yaw: Math.atan2(dx + nx * slope, dz + nz * slope) };
  }

  const trace = Array.from({ length: 65 }, (_, i) => at(i / 64).point);
  return { ...route, at, trace };
});
