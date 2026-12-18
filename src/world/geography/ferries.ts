import { deckHeight, passengerZ } from "../../vehicles/sailboat/layout";
import { MathUtils, Vector3, Euler } from "three";
import type { Region } from "../regions/types";
import type { Port } from "./plan";
import { seaCourses } from "./seaCourse";

const legs = seaCourses.flatMap((course) => [
  { from: course.from, to: course.to, course, reverse: false },
  { from: course.to, to: course.from, course, reverse: true },
]);
export function berth(x: number, z: number) {
  return legs.find(
    ({ from }) => Math.hypot(x - from.at[0], z - from.at[1]) <= 6.65,
  );
}
export function embark(leg: (typeof legs)[number]) {
  const { from, to, course, reverse } = leg;
  const { seconds } = course;
  const turn = reverse ? Math.PI : 0;
  const heading = course.at(reverse ? 1 : 0).yaw + turn;
  let elapsed = 0;
  return {
    from,
    to,
    position: new Vector3(),
    yaw: heading,
    rotation: new Euler(0, heading, 0, "YXZ"),
    passenger: new Vector3(),
    speed: 0,
    update(dt: number) {
      elapsed += dt;
      const t = MathUtils.smoothstep(elapsed, 0, seconds);
      const {
        point: [x, z],
        yaw,
      } = course.at(reverse ? 1 - t : t);
      this.position.set(x, 0.22 + Math.sin(elapsed * 1.96) * 0.064, z);
      this.yaw = yaw + turn;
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
