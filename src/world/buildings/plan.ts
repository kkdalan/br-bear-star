// Local +Z faces the street. The widest ears span about 1.7 m in the world.
// Keep the usable opening, facade and collision jambs in the same coordinates.
export const shopPlan = {
  widthScale: 1.36,
  heightScale: 1.62,
  depthScale: 1.26,
  doorCenter: 0.9,
  doorScale: 1.82,
  halfWidth: 3.04,
  halfDepth: 2.29,
};
export const doorX = shopPlan.doorCenter * shopPlan.widthScale;
export const opening = 1.127 * shopPlan.doorScale * shopPlan.widthScale;
export const doorHeight = 2.465 * shopPlan.heightScale;
export function shopWalls(x: number, z: number, face: number) {
  const parts: { x: number; z: number; r: number }[] = [];
  const { halfWidth: w, halfDepth: d } = shopPlan;
  const wall = (a: number, b: number, u: number, v: number, r = 0.31) => {
    const n = Math.max(1, Math.ceil(Math.hypot(a - u, b - v) / 0.53));
    for (let j = 0; j <= n; j++)
      parts.push({
        x: x + face * (a + ((u - a) * j) / n),
        z: z + face * (b + ((v - b) * j) / n),
        r,
      });
  };
  for (const side of [-1, 1]) wall(w * side, -d, w * side, d);
  wall(-w, -d + 0.17, w, -d + 0.17, 0.48);
  wall(-w, d + 0.13, doorX - opening / 2 - 0.24, d + 0.13);
  wall(doorX + opening / 2 + 0.24, d + 0.13, w, d + 0.13);
  return parts;
}
