import { glide } from "./glide";
import { foot, footReach } from "../characters/feet";
import { Stuffing } from "./stuffing";
import type { Friend } from "../characters/friends";
import { MathUtils } from "three";
const sizes = {
  bear: [0.85, 1.13, 1.2, 1.15, 1.1, 1.385, 1.05, 0.325, 0.085],
  dog: [0.835, 1.02, 1.2, 1.05, 1.04, 1.13, 1.05, 0.309, 0.085],
  cat: [0.725, 0.764, 1.24, 0.84, 0.81, 1.79, 0.85, 0.209, -0.025],
};
// Without boots, avoid stretching the plush paws into long columns.
const casualCat = [0.725, 0.79, 1.22, 0.86, 0.745, 1.56, 0.89, 0.222, -0.025];
const young = [1, 1, 1, 1, 1, 1, 1, foot.halfStance, 0];
export class Pose {
  stuffing = new Stuffing();
  private quiet = 0;
  private relax = 0;
  private drive = 0;
  phase = 0;
  stride = 0;
  sit = 0;
  recline = 0;
  private restProgress = 0;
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
    verticalSpeed: number,
    atRest = true,
    flying = false,
    crouch = 0,
    lying = false,
    bedLean?: number,
  ) {
    const grown = f.wardrobe.current.grown;
    const grownCat = grown && f.spec.id === "cat";
    const [
      headScale,
      width,
      heightScale,
      depth,
      legWidth,
      length,
      legDepth,
      stance,
      headLift,
    ] =
      grownCat && !f.wardrobe.hasBoots
        ? casualCat
        : grown
          ? (sizes[f.spec.id as keyof typeof sizes] ?? young)
          : young;
    const torsoWidth = (f.spec.torsoWidth ?? 1) * width;
    const shoulder = (grownCat ? 0.405 : 0.456) * torsoWidth;
    f.head.scale.setScalar(headScale);
    f.torso.scale.set(torsoWidth, heightScale, depth);
    f.torso.position.y = 0;
    const smooth = (a: number, b: number) => MathUtils.damp(a, b, 12, dt);
    this.phase += dt * (6 + speed * 1.37);
    this.stride = smooth(this.stride, flying ? 0 : Math.min(speed / 3, 1.34));
    this.drive = flying
      ? MathUtils.damp(this.drive, Math.min(1, speed / 11), 7, dt)
      : 0;
    this.restProgress =
      bedLean ??
      MathUtils.clamp(
        this.restProgress + dt * (lying ? 1.85 : seated ? -3 : -5),
        0,
        1,
      );
    this.recline = MathUtils.smoothstep(this.restProgress, 0, 1);
    this.sit = smooth(this.sit, +seated);
    this.air = MathUtils.smoothstep(height, 0, 0.32);
    this.wave = smooth(this.wave, +waving);
    const { phase: p, sit: s, wave: w, air: a } = this;
    // Tuck on the way up, extend the legs and look down before contact.
    const jump = flying ? 0 : a;
    const tuck = jump * MathUtils.smoothstep(verticalSpeed, -3.2, -0.45);
    const k = this.stride * (1 - a);
    this.quiet =
      seated && atRest && !waving && speed < 0.08 ? this.quiet + dt : 0;
    this.relax = MathUtils.damp(
      this.relax,
      this.quiet > 2 ? 1 : 0,
      this.quiet ? 1.7 : 10,
      dt,
    );
    const rest = this.relax;
    const sigh = rest * MathUtils.smoothstep(Math.cos(t * 0.72), 0.13, 0.96);
    const breath = MathUtils.lerp(
        Math.sin(t * 2.6),
        Math.sin(t * 1.44) * 1.46,
        rest,
      ),
      step = Math.sin(p) * k;
    const {
      pressure: basePressure,
      pitch,
      roll,
      pet,
    } = this.stuffing.update(dt, speed, step);
    const pressure = basePressure + 0.135 * crouch;
    f.body.scale.set(1 + pressure * 0.43, 1 - pressure, 1 + pressure * 0.43);
    f.head.position.y =
      headLift + f.spec.headHeight - pressure * 0.18 - 0.04 * sigh;
    f.head.position.z = 0.02;
    f.body.position.z = 0;
    f.body.position.y =
      (length - 1) * (foot.drop + foot.height) * (1 - s) +
      0.005 -
      0.14 * crouch +
      0.006 * breath +
      0.032 * k * Math.cos(p * 2) -
      s * 0.285 +
      (1 - s) * (foot.drop + foot.height - foot.hip);
    f.body.rotation.y = 0;
    f.body.rotation.z = 0.059 * step + 0.012 * Math.sin(t * 1.7);
    f.body.rotation.x = 0.072 * k - 0.07 * s + 0.12 * crouch;
    f.head.rotation.set(
      pitch -
        0.035 +
        0.018 * breath +
        0.16 * sigh -
        0.12 * tuck +
        0.1 * (jump - tuck),
      f.spec.look * (1 - Math.min(1, k)) - 0.042 * Math.sin(t * 1.6),
      roll +
        0.037 * Math.sin(t * 1.9) +
        0.073 * rest * Math.cos(t * 0.71) +
        w * 0.08,
    );
    for (let i = 0; i < 2; i++) {
      const side = i * 2 - 1,
        raised = i === 0 ? w : 0;
      f.legs[i].scale.set(legWidth, length, legDepth);
      f.legs[i].position.x = side * stance;
      f.arms[i].scale.set(width, grownCat ? 1.02 : heightScale, width);
      f.arms[i].position.x = side * shoulder;
      f.arms[i].position.y = 1.03 + 0.67 * (heightScale - 1);
      f.legs[i].position.z = s * (f.spec.sitOffset ?? 0.23);
      // Counter the body's roll on the planted side. Seated feet rest on
      // the rounded heel as their soles turn towards the camera.
      const swing = side * 0.71 * step;
      const lift = 0.122 * k * Math.max(0, -side * Math.cos(p));
      const sway = side * stance * Math.sin(f.body.rotation.z);
      f.legs[i].position.y =
        foot.hip +
        0.024 * s -
        sway * (1 - a) +
        0.07 * tuck +
        0.11 * crouch +
        (1 - s) *
          (1 - a) *
          (lift +
            footReach(swing + f.body.rotation.x, length, legDepth) -
            length * (foot.drop + foot.height) -
            0.032 * k * Math.cos(p * 2));
      f.legs[i].rotation.x =
        swing - s * 1.49 - 0.72 * crouch - tuck * (0.34 + 0.3 * side);
      f.arms[i].position.z = 0.17 * raised;
      f.paws[i].rotation.x = raised * (0.76 + 0.3 * s);
      f.paws[i].rotation.y = side * Math.PI * (0.5 + 0.5 * raised);
      f.arms[i].rotation.set(
        -side * 0.65 * step -
          0.3 * s -
          0.76 * raised -
          0.45 * pet -
          0.33 * rest,
        0,
        side *
          (0.29 +
            0.035 * breath +
            0.53 * jump +
            0.27 * tuck -
            0.42 * crouch +
            raised * (1.91 + 0.31 * Math.sin(t * 14))),
        "ZXY",
      );
      f.ears[i].rotation.z =
        side * f.spec.earAngle +
        roll * 0.23 +
        side * pressure * 0.78 +
        step * 0.088;
      f.ears[i].rotation.x = -pitch * 0.7 - 0.15 * k + 0.08 * step;
      const openness =
        (1 - 0.987 * sigh) *
        (1 - 0.76 * pet) *
        (1 - 0.96 * Math.pow(Math.max(0, Math.cos(t * 1.7)), 180));
      const closed =
        this.recline > 0.68 ||
        sigh > 0.77 ||
        pet >= 0.58 ||
        openness < (f.spec.blinkThreshold ?? 0);
      f.eyes[i].visible = !closed;
      f.lids[i].visible = closed;
      f.eyes[i].scale.y = openness;
    }
    f.wardrobe.pose(atRest, step);
    f.spec.animate?.(f, {
      time: t,
      phase: p,
      stride: k,
      step,
      pet,
      air: a,
      wave: w,
      pressure,
    });
    if (this.recline > 0) {
      // Roll back around the hips while the feet uncurl toward the ground.
      const r = this.recline;
      const blend = (from: number, to: number) => MathUtils.lerp(from, to, r);
      const lean = 1.36;
      const hipHeight = 0.51 + 0.035 * (depth - 1);
      f.body.rotation.x = blend(f.body.rotation.x, -lean + breath * 0.009);
      f.body.position.z = r * 0.55;
      f.body.position.y = blend(
        f.body.position.y,
        hipHeight - foot.hip * Math.cos(lean),
      );
      f.head.rotation.x = blend(f.head.rotation.x, 0.36 + 0.018 * breath);
      f.head.rotation.z += 0.105 * r;
      if (f.spec.id === "cat" || f.spec.id === "dog")
        f.tail.rotation.y = blend(
          f.tail.rotation.y,
          -1.69 + 0.06 * Math.sin(t * 1.6),
        );
      for (const [i, leg] of f.legs.entries()) {
        const side = i * 2 - 1;
        leg.rotation.x = blend(leg.rotation.x, -0.01);
        leg.position.z = blend(leg.position.z, 0);
        leg.position.x += side * 0.055 * r;
        f.arms[i].rotation.z = blend(f.arms[i].rotation.z, side * 0.71);
        f.arms[i].rotation.x = blend(f.arms[i].rotation.x, 0.14);
      }
    }
    if (flying) glide(f, t, height, verticalSpeed, this.drive, w);
    f.torso.position.y -= 0.36 * (heightScale - 1);
  }
}
