import { MathUtils } from "three";

// Temple plans use the dimensions of the original arcade. The foundations,
// collision circles, glowing windows and atlas all use this survey.
export const scale = 1.78;
export const inlet = 110;
export const palaceZ = -32;
export const px = (x: number) => x * scale;
export const pz = (z: number) => palaceZ + (z + 8) * scale;
export const deepWater = (z: number, altitude: number) =>
  0.62 * MathUtils.smoothstep(14 - z, 0, 48) +
  0.38 * MathUtils.smoothstep(1 - altitude, 0, 12);
export function seafloor(x: number, z: number) {
  z -= inlet;
  const shelf = MathUtils.smoothstep(14 - z, 0, 49);
  const bank = MathUtils.smoothstep(Math.abs(x), 4, 21);
  const slope = 1 - MathUtils.smoothstep(-z, 27, 39);
  return (
    -12 * shelf -
    4 * MathUtils.smoothstep(-z, 40, 101) +
    slope *
      (0.26 * Math.sin(z * 0.38) * Math.cos(x * 0.41) +
        bank *
          (2.6 +
            1.09 * Math.cos(x * 0.36 + z * 0.34) +
            1.7 * Math.sin(z * 0.53)))
  );
}

// The rock instances and swimming clearances use the same ledges.
let seed = 54662;
function rand() {
  return (seed = (seed * 16807) % 2147483647) / 2147483647;
}
export const ledges = Array.from({ length: 152 }, (_, i) => {
  const z = 24 - rand() * 65;
  const x =
    (i % 2 ? 1 : -1) *
    (12 + rand() * 18 + Math.sin(z * 0.18) * 3 + Math.max(0, -27 - z) * 1.6);
  const r = 1.28 + rand() * 3.47;
  return { x, z: z + inlet, r, height: 2 + rand() * 8, yaw: rand() * Math.PI };
}).filter(
  (a) =>
    Math.abs(a.x) > a.r + 7 &&
    Math.hypot(a.x - 3.7, a.z - inlet - 22.3) > a.r + 4,
);
