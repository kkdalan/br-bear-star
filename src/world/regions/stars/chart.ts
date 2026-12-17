// The overhead pattern and legacy save conversion use the original chart.
// Only inter-node distances are scaled. Paths stop at the edge of each star.
export const chart = [
  { x: 0, z: 23, r: 5.5 },
  { x: 0, z: 6, r: 7 },
  { x: -16, z: -1, r: 4.7 },
  { x: -13, z: -18, r: 6 },
  { x: 4, z: -16, r: 9 },
  { x: 20, z: -4, r: 6 },
  { x: 22, z: 13, r: 4.3 },
];
export const spacing = 3.5;
export const nodes = chart.map(({ x, z, r }) => ({
  x: x * spacing,
  z: chart[0].z + (z - chart[0].z) * spacing,
  r,
}));
// One centre for the engraved star, return light, trigger and notebook.
export const starGate = { x: nodes[0].x, z: nodes[0].z, r: 1.29 };
export const links: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [1, 4],
  [1, 5],
  [5, 6],
];
export const starWidth = 1.58;
export const lanes = links.map(([i, j]) => {
  const a = nodes[i],
    b = nodes[j],
    dx = b.x - a.x,
    dz = b.z - a.z;
  const length = Math.hypot(dx, dz);
  return { a, b, length, u: dx / length, v: dz / length };
});
