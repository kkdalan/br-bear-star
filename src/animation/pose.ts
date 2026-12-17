import { Stuffing } from "./stuffing";
import type { Friend } from "../characters/friends";
import { MathUtils } from "three";
export class Pose {
  stuffing = new Stuffing();
  phase = 0;
  stride = 0;
  sit = 0;
  wave = 0;
  air = 0;
  update(
    f: Friend,
    t: number,
    dt: number,
    speed: number,
    seated: boolean,
    waving: boolean,
    height: number,
  ) {
    const smooth = (a: number, b: number) => MathUtils.damp(a, b, 12, dt);
    this.phase += dt * (6 + speed * 1.37);
    this.stride = smooth(this.stride, Math.min(speed / 3, 1.34));
    this.sit = smooth(this.sit, +seated);
    this.air = smooth(this.air, Math.min(height * 5, 1));
    this.wave = smooth(this.wave, +waving);
    const { phase: p, stride: k, sit: s, wave: w, air: a } = this;
    const breath = Math.sin(t * 2.6),
      step = Math.sin(p) * k;
    const { pressure, pitch, roll, pet } = this.stuffing.update(
      dt,
      speed,
      step,
      height,
    );
    f.body.scale.set(1 + pressure * 0.43, 1 - pressure, 1 + pressure * 0.43);
    f.head.position.y = (f.cat ? 1.863 : 1.856) - pressure * 0.18;
    f.body.position.y =
      0.005 + 0.006 * breath + 0.032 * k * Math.cos(p * 2) - s * 0.285;
    f.body.rotation.z = 0.059 * step + 0.012 * Math.sin(t * 1.7);
    f.body.rotation.x = 0.072 * k - 0.07 * s;
    f.head.rotation.set(
      pitch - 0.035 + 0.018 * breath - 0.12 * a,
      (f.cat ? -0.072 : 0.072) * (1 - Math.min(1, k)) -
        0.042 * Math.sin(t * 1.6),
      roll + 0.037 * Math.sin(t * 1.9) + w * 0.08,
    );
    if (f.cat) {
      f.tail.rotation.y = -0.25 + 0.36 * Math.sin(t * 2.4) + 0.09 * step;
      f.tail.rotation.z = 0.25 * pet + 0.1 * Math.cos(t * 3.2) + 0.19 * a;
    }
    for (let i = 0; i < 2; i++) {
      const side = i * 2 - 1,
        raised = i === 0 ? w : 0;
      f.legs[i].position.z = s * (f.cat ? 0.255 : 0.23);
      // Lower the planted foot as the hip swings. Lift only the returning foot.
      const swing = side * 0.71 * step;
      const lift = 0.122 * k * Math.max(0, -side * Math.cos(p));
      f.legs[i].position.y =
        0.482 +
        (1 - s) *
          (1 - a) *
          (lift - 0.216 * (1 - Math.cos(swing)) - 0.032 * k * Math.cos(p * 2));
      f.legs[i].rotation.x = swing - s * 1.49 - a * (0.27 + 0.34 * side);
      f.arms[i].position.z = 0.17 * raised;
      f.paws[i].rotation.x = raised * (0.76 + 0.3 * s);
      f.paws[i].rotation.y = side * Math.PI * (0.5 + 0.5 * raised);
      f.arms[i].rotation.set(
        -side * 0.65 * step - 0.3 * s - 0.76 * raised - 0.45 * pet,
        0,
        side *
          (0.29 +
            0.035 * breath +
            0.8 * a +
            raised * (1.91 + 0.31 * Math.sin(t * 14))),
        "ZXY",
      );
      f.ears[i].rotation.z =
        side * (f.cat ? -0.52 : 0.05) +
        roll * 0.23 +
        side * pressure * 0.78 +
        step * 0.088 +
        (f.cat ? 0.026 * Math.sin(t * 3 + i) : 0);
      f.ears[i].rotation.x = -pitch * 0.7 - 0.15 * k + 0.08 * step;
      const openness =
        (1 - 0.76 * pet) *
        (1 - 0.96 * Math.pow(Math.max(0, Math.cos(t * 1.7)), 180));
      const closed = pet >= 0.58 || (f.cat && openness < 0.32);
      f.eyes[i].visible = !closed;
      f.lids[i].visible = closed;
      f.eyes[i].scale.y = openness;
    }
  }
}
