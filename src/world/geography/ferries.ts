import { deckHeight, passengerZ } from "../../vehicles/sailboat/layout";
import { MathUtils, Vector3, Euler } from "three";
import type { Region } from "../regions/types";
import { seaRoutes, type Port } from "./plan";

// The same berth endpoints drive both directions, the painted course and
// the live hull. There is never a walkable shortcut through the straits.
const legs = seaRoutes.flatMap(({ from, to, seconds }) => [
  { from, to, seconds },
  { from: to, to: from, seconds },
]);
export function berth(x: number, z: number) {
  return legs.find(
    ({ from }) => Math.hypot(x - from.at[0], z - from.at[1]) <= 6.65,
  );
}
export function embark(leg: (typeof legs)[number]) {
  const { from, to, seconds } = leg;
  const dx = to.sea[0] - from.sea[0],
    dz = to.sea[1] - from.sea[1],
    len = Math.hypot(dx, dz);
  let elapsed = 0;
  return {
    from,
    to,
    position: new Vector3(),
    yaw: Math.atan2(dx, dz),
    rotation: new Euler(0, Math.atan2(dx, dz), 0, "YXZ"),
    passenger: new Vector3(),
    speed: 0,
    update(dt: number) {
      elapsed += dt;
      const t = MathUtils.smoothstep(elapsed, 0, seconds);
      const arc = 5 * Math.sin(Math.PI * t) ** 2;
      this.position.set(
        from.sea[0] + t * dx + (dz * arc) / len,
        0.22 + Math.sin(elapsed * 1.96) * 0.064,
        from.sea[1] + t * dz - (dx * arc) / len,
      );
      const bend = (5 * Math.PI * Math.sin(t * Math.PI * 2)) / len;
      this.yaw = Math.atan2(dx, dz) + Math.atan(bend);
      this.speed = Math.sin(Math.min(1, elapsed / seconds) * Math.PI);
      this.rotation.set(
        0.016 * Math.cos(elapsed * 1.96),
        this.yaw,
        0.029 * Math.sin(elapsed * 1.47),
        "YXZ",
      );
      this.passenger
        .set(0, deckHeight, passengerZ)
        .applyEuler(this.rotation)
        .add(this.position);
      this.passenger.y -= deckHeight;
      return elapsed >= seconds;
    },
  };
}
export function landingAt(p: Port, region: Region): [number, number] {
  return [
    p.at[0] - region.x + (p.at[0] - p.sea[0]) * 0.79,
    p.at[1] - region.z + (p.at[1] - p.sea[1]) * 0.79,
  ];
}
