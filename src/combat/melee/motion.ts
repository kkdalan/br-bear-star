import * as T from "three";
import type { Friend } from "../../characters/friends";
import { Pose } from "../../animation/pose";
import { tailRig } from "./tailStrike";
import { armAt, stepFeet } from "./rig";
import { bladeSweep } from "./sword";
import type { swingTrail } from "./trail";

const S = T.MathUtils.smoothstep;
export type SwingFrame = {
  aimReach: number;
  mode: number;
  strike: number;
  index: number;
  life: number;
  link: boolean;
  sword?: T.Object3D;
  restGrip?: T.Quaternion;
  reach: number;
};
export type ContactSampler = {
  base: T.Vector3;
  tip: T.Vector3;
  history: ReturnType<typeof swingTrail>["history"];
  check: (a: T.Vector3, b: T.Vector3, r: number) => void;
};
export function meleeMotion(
  f: Friend,
  history: ContactSampler["history"],
  check: ContactSampler["check"],
) {
  const scene = f.root,
    pose = new Pose(),
    base = new T.Vector3(),
    tip = new T.Vector3();
  const tailMotion = f.spec.id === "cat" ? tailRig(f.tail) : undefined;
  const cut = bladeSweep({ history, check, base, tip });
  function move(
    frame: SwingFrame,
    dt: number,
    t: number,
    at: number,
    rest: number,
  ) {
    const { mode, strike, index, life } = frame;
    const finish = strike === 3,
      back = strike === 2;
    const pupSword = mode && index === 2,
      catSword = mode && index === 1;
    const dog = finish && !mode && index === 2,
      cat = finish && !mode && index === 1,
      bear = finish && !mode && index === 0;
    const action = S(t, 0, at * 0.5) * (1 - S(t, at + rest * 0.48, at + rest));
    const wind = S(t, 0, at * 0.5) * (1 - S(t, at * 0.5, at * 0.9));
    const drive =
      S(t, mode ? at * 0.43 : at * 0.53, mode ? at + 0.012 : at) *
      (1 - S(t, at + rest * 0.26, at + rest));
    const follow =
      S(t, at * 0.62, at + rest * 0.32) *
      (1 - S(t, at + rest * 0.32, at + rest));
    const stepping =
      S(t, at * 0.11, at * 0.85) * (1 - S(t, at + rest * 0.52, at + rest));
    const shift =
      S(t, at * 0.64, at + 0.079) *
      (1 - S(t, at + rest * 0.27, at + rest * 0.89));
    const lead = pupSword ? 1 : -1,
      side = pupSword ? -1 : mode ? (back ? -1 : 1) : back || dog ? 1 : -1;
    // Spring off the hind paws. The shoulders lead the tail around by a fraction of a turn.
    const spin = cat
      ? -Math.PI * 2 * S(t, 0.054, 0.346)
      : catSword && finish
        ? Math.PI * 2 * S(t, 0.035, at + 0.083)
        : 0;
    const yaw =
      side *
      ((mode ? (finish ? 0.51 : 0.77) : cat ? -0.48 : bear ? 0.12 : 0.59) *
        wind -
        (bear
          ? 0.066
          : cat
            ? 0.07
            : dog
              ? 0.93
              : mode
                ? 0.39
                : back
                  ? 0.74
                  : 0.52) *
          drive -
        (mode ? (finish ? 0.21 : 0.54) : 0.083) * follow);
    const lean =
      (cat
        ? 0.016
        : dog
          ? 0.36
          : bear
            ? 0.267
            : finish
              ? mode
                ? 0.263
                : 0.145
              : mode
                ? 0.169
                : 0.19) *
        drive -
      (mode ? 0.157 : 0.102) * wind +
      (mode ? 0.075 : 0.035) * follow;
    const leap =
      pupSword && finish
        ? 0.205 * Math.sin(Math.PI * S(t, at * 0.35, at + 0.027))
        : 0;
    const air =
      leap +
      (cat
        ? 0.17 * Math.sin(Math.PI * S(t, 0.081, 0.345))
        : dog
          ? 0.298 * Math.sin(Math.PI * S(t, at * 0.45, at + 0.189))
          : 0);
    const landing =
      pupSword && finish
        ? S(t, at, at + 0.073) * (1 - S(t, at + 0.073, at + rest))
        : dog || cat
          ? S(t, at + 0.135, at + 0.205) * (1 - S(t, at + 0.205, at + rest))
          : 0;
    const compress =
      (finish && !mode ? 0.154 : finish ? 0.089 : 0.048) * wind +
      0.074 * landing +
      (mode && finish ? 0.088 : 0.022) * follow;
    const moveZ =
      (mode
        ? finish
          ? 0.35
          : 0.26
        : dog
          ? 0.625
          : cat
            ? 0.055
            : bear
              ? 0.415
              : 0.292) *
        drive -
      (mode ? 0.084 : finish ? 0.149 : 0.1) * wind;
    const body = f.body;
    pose.update(f, life + 1.02, dt, 0, false, false, 0, 0);
    body.position.z = moveZ;
    body.rotation.set(
      lean,
      spin + yaw,
      side * ((mode ? 0.091 : 0) * wind - (mode ? 0.104 : 0.062) * drive),
      "YXZ",
    );
    body.position.y += air - 0.074 * compress;
    f.torso.scale.y *= 1 - compress;
    f.torso.scale.x *= 1 + 0.47 * compress;
    f.torso.position.y += 0.23 * compress;
    f.head.position.y -= compress * 1.18;
    f.head.position.z -= (dog ? 0.218 : mode || cat ? 0.07 : 0.19) * drive;
    f.head.rotation.x += 0.12 - 0.9 * lean + 0.09 * wind + 0.04 * follow;
    f.head.rotation.y += 0.17 - 0.84 * yaw + 0.083 * drive;
    f.head.rotation.z += 0.08 * side * wind;
    if (index === 1) tailMotion?.bend(cat ? t : 0);
    if (cat) {
      // Counter-rotate in the wind-up, whip past centre, then let the tail settle.
      f.tail.rotation.y +=
        0.91 * S(t, 0.055, 0.149) -
        1.77 * S(t, 0.163, 0.239) +
        0.86 * S(t, 0.239, 0.476);
      f.tail.rotation.x += 0.14 * wind - 0.068 * drive + 0.18 * landing;
      f.head.rotation.y -= 0.48 * wind + 0.42 * drive - 0.38 * follow;
    } else if (index === 1) f.tail.rotation.y -= 0.52 * yaw;
    if (index === 2)
      f.ears.forEach((ear, k) => {
        ear.rotation.x += 0.66 * drive - 0.42 * follow - 0.47 * landing;
        ear.rotation.z +=
          (2 * k - 1) * (0.65 * air + 0.16 * wind - 0.18 * landing);
      });
    stepFeet(
      mode,
      f,
      lead,
      cat ? 0.23 * stepping : stepping,
      cat ? 0.2 * shift : shift,
      spin,
      air,
      landing,
      dog
        ? S(t, at * 0.27, at * 0.73) * (1 - S(t, at + 0.084, at + 0.22))
        : pupSword && finish
          ? 0.87 * S(leap, 0, 0.15)
          : 0,
    );
    for (let k = 0; k < 2; k++) {
      const arm = f.arms[k],
        dir = k * 2 - 1,
        leading = side === dir;
      arm.position.y -= compress * 0.81;
      if (mode) continue;
      if (cat) {
        // Keep the paws tucked and clear. Only the tail makes contact.
        armAt(
          arm,
          dir * (0.29 + 0.41 * wind - 0.52 * drive),
          -1 + 0.58 * drive,
          0.24 + 0.83 * action,
        );
      } else if (dog) {
        armAt(
          arm,
          dir * (0.29 + 0.62 * drive),
          -1 + 0.71 * drive,
          0.25 + 0.82 * wind - 1.18 * drive,
        );
      } else if (bear || leading) {
        const hook = back ? 0.7 : 0;
        arm.position.z += 0.066 * drive - 0.058 * wind;
        armAt(
          arm,
          dir *
            (0.29 +
              (0.61 + hook) * wind -
              (0.58 + hook) * drive -
              0.19 * follow),
          -1 + (1.14 + hook * 0.17) * drive + 0.59 * wind,
          0.24 - 0.86 * wind + 0.97 * drive,
        );
      } else {
        armAt(
          arm,
          dir * (0.29 - 0.46 * action),
          -1 + 0.91 * action,
          0.24 + 0.83 * action - 0.61 * drive,
        );
      }
    }

    if (mode) cut(frame, f, t, at, rest, wind, drive);
    else if (cat && tailMotion) {
      scene.worldToLocal(tailMotion.cap.getWorldPosition(tip));
      scene.worldToLocal(f.tail.getWorldPosition(base));
      if (t > 0.128 && t < 0.301) {
        history.push({ a: base.clone(), b: tip.clone(), time: life });
        check(base, tip, 0.18);
      }
    } else if (t > at * 0.72 && t < at + 0.064) {
      const k = back || dog ? 1 : 0;
      scene.worldToLocal(f.arms[k].getWorldPosition(base));
      scene.worldToLocal(f.paws[k].getWorldPosition(tip));
      if (!dog) history.push({ a: base.clone(), b: tip.clone(), time: life });
      if (dog || bear) {
        base.set(0, 0.72, body.position.z + 0.25);
        tip.set(0, 1.12, body.position.z + 0.87);
      }
      check(base, tip, dog || bear ? 0.45 : 0.31);
    }
  }
  return { move, tailMotion };
}
