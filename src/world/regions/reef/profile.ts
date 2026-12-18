import { channelDistance, ledgeField, ravine } from "../lagoon/channels";
import { above, inlet } from "../../geography/waterCoordinates";
import { diveDepth } from "../../geography/bathymetry";
import { MathUtils } from "three";

// Temple plans use the dimensions of the original arcade. The foundations,
// collision circles, glowing windows and atlas all use this survey.
export const scale = 1.78;
export { inlet };
// The reef has its own vertical datum. The inlet floor is near y = 0.
export const reefWaterline = 18;
export const palaceZ = -32;
export const px = (x: number) => x * scale;
export const pz = (z: number) => palaceZ + (z + 8) * scale;
export const deepWater = (altitude: number) =>
  MathUtils.smoothstep(reefWaterline - altitude, 6, 33);
export function seafloor(x: number, z: number) {
  const distance = Math.hypot(x, z);
  z -= inlet;
  if (distance >= 190) return reefWaterline - diveDepth(...above(x, z));
  const shelf = MathUtils.smoothstep(14 - z, 0, 49);
  const bank =
    z < -45 ? 0 : MathUtils.smoothstep(channelDistance(x, z, ravine), 3, 13);
  const slope = 1 - MathUtils.smoothstep(-z, 27, 39);
  const trenchHeight =
    -12 * shelf -
    4 * MathUtils.smoothstep(-z, 40, 101) +
    slope *
      (0.26 * Math.sin(z * 0.38) * Math.cos(x * 0.41) +
        bank *
          (2.6 +
            1.09 * Math.cos(x * 0.36 + z * 0.34) +
            1.7 * Math.sin(z * 0.53)));
  if (distance < 148) return trenchHeight;
  const sand = reefWaterline - diveDepth(...above(x, z));
  return MathUtils.lerp(
    trenchHeight,
    sand,
    MathUtils.smoothstep(distance, 148, 190),
  );
}

export const ledges = ledgeField(ravine, [-32, -39, 32, 27], 4.1, 54662)
  .filter(
    (a) =>
      Math.hypot(a.x - 3.7, a.z - 22.3) > a.r + 5 &&
      Math.hypot(a.x, a.z + inlet - palaceZ) > 103 + a.r,
  )
  .map((a) => ({ ...a, z: a.z + inlet }));
export const trench = ravine.map(([x, z]): [number, number] => [x, z + inlet]);
export const chamberDistance = (x: number, z: number) =>
  Math.hypot(x, z + inlet - palaceZ);
