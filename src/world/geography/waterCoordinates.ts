import { bounds, centres } from "./plan";
import { pearlLight, ravine } from "../regions/lagoon/channels";
import type { Point } from "../regions/types";
import { inlet } from "../regions/reef/profile";

// Keep the existing reef survey and saves in their local coordinates.
// The luminous pool sits directly over the first bend in the trench.
const dx = centres.shoals[0] + pearlLight.x - ravine[0][0];
const dz = centres.shoals[1] + pearlLight.z - ravine[0][1];
export const above = (x: number, z: number): Point => [x + dx, z + dz];
export const below = (x: number, z: number): Point => [x - dx, z - dz];
export const reefRadius = 151;
export const inReef = (x: number, z: number) =>
  Math.hypot(x, z + inlet) <= reefRadius;

// Include the water over the eastern edge of the palace district.
export const seaBounds = {
  ...bounds,
  east: Math.max(bounds.east, dx + reefRadius),
};
export const bedBounds = {
  west: seaBounds.west - dx,
  east: seaBounds.east - dx,
  north: seaBounds.north - dz,
  south: seaBounds.south - dz,
};
