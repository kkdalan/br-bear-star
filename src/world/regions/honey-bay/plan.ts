import { MathUtils } from "three";
export const radius = 28;
export const hill = { x: -13, z: 8, radius: 10, height: 3.35 };
export const town = { x: 9, z: 13 };
export const places = [
  {
    name: "貝殼海灘",
    x: -4.6,
    z: -20.8,
  },
  {
    name: "風車山丘",
    x: hill.x,
    z: hill.z,
  },
  {
    name: "蜜糖小城",
    ...town,
  },
  { name: "花朵草地", x: 0, z: 0 },
];

export const trees = [
  [6, -7],
  [-5.45, -4.85],
  [10.75, -3.87],
  [-13.1, 14.4],
  [-16, -10],
  [16, -8],
  [-20, 0],
  [-14, 21.8],
  [-14.5, 19.12],
  [19.96, -3.86],
  [22, 8],
  [19.58, 16.83],
  [-19, 12],
  [-10, -13],
  [11, -14],
  [-5.3, 25.07],
  [-21, -5],
];
export function cherry(x: number, z: number) {
  return x === 6 || x === -8 || z === 0 || x === -16 || z === 22 || x === -19;
}
export const shops = [
  {
    x: -5.29,
    z: 7.45,
    style: "florist",
    name: "Br. Fashion",
    kind: "fashion",
    label: "服飾店",
    floors: 1,
  },
  {
    x: 5.37,
    z: 7.45,
    style: "bakery",
    name: "Br. Weapon Shop",
    kind: "weapon",
    label: "武器屋",
    floors: 2,
  },
  {
    x: 15.19,
    z: 7.45,
    style: "books",
    name: "Br. Book Store",
    kind: "book",
    label: "書店",
    floors: 1,
  },
  {
    x: -7.57,
    z: 18.55,
    style: "honey",
    name: "Br. Salon",
    kind: "salon",
    label: "理髮店",
    floors: 2,
  },
  {
    x: 2.44,
    z: 18.55,
    style: "cafe",
    name: "Br. Kitchen",
    kind: "kitchen",
    label: "餐廳",
    floors: 1,
  },
  {
    x: 12.45,
    z: 18.55,
    style: "gifts",
    name: "Br. Item Shop",
    kind: "item",
    label: "道具屋",
    floors: 2,
  },
] as const;
export const parasols = [
  { x: -9, z: -21.5, color: 0xf07966 },
  { x: 6, z: -22, color: 0x61bbbc },
  { x: 14, z: -18.5, color: 0xffaa40 },
];
export const windmill = { x: -16.32, z: 7 };
export function grassRadius(a: number) {
  return (
    26.2 -
    MathUtils.smoothstep(-Math.sin(a), 0.29, 0.97) * 8.4 +
    Math.sin(5 * a) * 0.37 +
    Math.cos(9 * a) * 0.29
  );
}
export const grassEdge = Array.from({ length: 256 }, (_, i) => {
  const a = (i * Math.PI) / 128;
  const r = grassRadius(a);
  return [r * Math.cos(a), r * Math.sin(a)];
});
export function homeElevation(x: number, z: number) {
  const d = Math.hypot(x - hill.x, z - hill.z);
  const mound = 1 - MathUtils.smoothstep(d, 2.4, hill.radius);
  return (
    mound *
    hill.height *
    MathUtils.smoothstep(-x, 10.14, 12.98) *
    (1 - MathUtils.smoothstep(z, 13.4, 15.55))
  );
}
