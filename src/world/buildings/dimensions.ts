import { shops } from "../regions/honey-bay/plan";
export type Shop = (typeof shops)[number];
export const facing = (s: Shop) => ("north" in s ? -1 : 1);
// Shop coordinates refer to the original entrance bay. Expand towards the back
// of each lot, keeping every door at the same distance from the main street.
export const front = 2.29,
  ceiling = 4.65;
export const tables = [
  { x: -3.06, z: 0.08 },
  { x: 3.61, z: 0.08 },
  { x: -3.06, z: -3.91 },
  { x: 3.61, z: -3.91 },
];
export const chairOffset = 1.08;
export const seats = tables.flatMap((t) =>
  [-1, 1].map((direction) => ({
    x: t.x,
    z: t.z - direction * chairOffset,
    direction,
  })),
);
const regular = { w: 3.92, back: 4.98 },
  dining = { w: 5.32, back: 6.82 };
export function lot(kind: string) {
  return kind === "kitchen" ? dining : regular;
}
export function containsShop(s: Shop, x: number, z: number, padding = 0) {
  const p = lot(s.kind),
    v = (z - s.z) * facing(s);
  return (
    Math.abs(x - s.x) < p.w + padding &&
    v < front + padding &&
    v > -p.back - padding
  );
}
export function shopAt(x: number, z: number) {
  return shops.find((s) => containsShop(s, x, z));
}
export function nearClerk(shop: Shop, px: number, pz: number) {
  const direction = facing(shop),
    x = (px - shop.x) * direction,
    z = (pz - shop.z) * direction;
  // The counter and the player's radius take up 2.3 m even at contact.
  const reach = shop.kind === "salon" ? 2.22 : 2.9;
  return staffSpots(shop.kind).some(
    (person) => Math.hypot(x - person.x, z - person.z) <= reach,
  );
}
export function staffSpots(kind: string) {
  if (kind === "home") return [];
  if (kind === "kitchen")
    return [
      { x: -0.86, z: -5.35, female: true },
      { x: 0.56, z: -5.35, female: false },
    ];
  if (kind === "salon") return [{ x: -1.43, z: -2.03, female: true }];
  return [
    { x: -1.58, z: -2.81, female: kind === "fashion" || kind === "book" },
  ];
}
