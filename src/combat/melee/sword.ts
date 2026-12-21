import * as T from "three";
import type { Friend } from "../../characters/friends";
const V = T.Vector3,
  Q = T.Quaternion,
  S = T.MathUtils.smoothstep,
  mix = T.MathUtils.lerp;
import { armAt } from "./rig";
import type { SwingFrame, ContactSampler } from "./motion";
export function bladeSweep({ base, tip, check, history }: ContactSampler) {
  const edge = new V();
  // Wind up outside the head. The hips lead, the forepaw follows, and the blade sweeps
  // across the target then travels beyond it before returning to guard.
  return function cut(
    frame: SwingFrame,
    f: Friend,
    t: number,
    at: number,
    recovery: number,
    wind: number,
    drive: number,
  ) {
    const { sword, reach, restGrip, mode, strike, link, index, life } = frame;
    const scene = f.root;
    if (!sword?.parent) return;
    const heavy = mode === 2,
      over = strike === 3,
      back = strike === 2;
    const before = (over ? 0.09 : 0.083) * (heavy ? 1 : 0.82),
      after = (over ? 0.093 : 0.078) * (heavy ? 1 : 0.82);
    const phase = S(t, at - before, at + after),
      load = link ? 1 : S(t, 0, at - before);
    const release = S(t, at + after, at + recovery);
    const held = load * (1 - release);
    const pup = index === 2,
      kit = index === 1,
      hand = pup ? -1 : 1;
    const lift = pup && strike === 1,
      flat = pup && back,
      round = kit && over;
    const angle = back ? -1 : 1;
    const sweep = (1 - 2 * phase) * angle;
    const turn = back ? phase : 1 - phase;
    const upper = over ? 1 - phase : turn;
    const arm = sword.parent;
    const extension = Math.sin(phase * Math.PI);
    // Lead with the shoulder; the wrist reaches beyond the outside ear on the backswing.
    const dx = mix(
      0.52,
      over ? 0.88 * upper - 0.18 * phase : 1.13 * sweep,
      held,
    );
    const dy = mix(
      -0.5,
      over ? 0.95 * upper - 0.67 * phase : 0.76 * upper - 0.67 * (1 - upper),
      held,
    );
    const dz = mix(0.76, 0.24 + 0.92 * extension + 0.21 * (1 - upper), held);
    if (lift)
      armAt(
        arm,
        -mix(0.56, 0.8 - 0.68 * extension + 0.23 * phase, held),
        mix(-0.67, -0.89 + 1.82 * phase, held),
        0.53 + extension * 0.48,
      );
    else if (flat)
      armAt(
        arm,
        -mix(0.56, 0.98 - 1.87 * phase, held),
        mix(-0.67, 0.21 - 0.32 * phase, held),
        0.63 + extension * 0.31,
      );
    else if (round)
      armAt(arm, 0.56 + held, -0.5 + 0.44 * held, 0.76 - 0.54 * held);
    else armAt(arm, hand * dx, dy - (pup ? 0.17 * (1 - held) : 0), dz);
    arm.position.z += 0.085 * drive;
    arm.position.x += hand * held * (0.079 * upper - 0.07 * (1 - upper));
    arm.position.y += held * (0.084 * upper - 0.061 * (1 - upper));
    armAt(
      f.arms[pup ? 1 : 0],
      -hand * 0.38,
      -0.91 + 0.65 * wind,
      0.38 + 0.76 * wind - 1.16 * drive,
    );
    // Local +Y runs down the steel. +X is the sharpened edge, tangent to the arc.
    scene.worldToLocal(sword.getWorldPosition(base));
    const aim = new V(
      hand * 0.09,
      over ? 1.16 : back ? 0.91 : 1.02,
      frame.aimReach,
    )
      .sub(base)
      .normalize();
    const plane = mix(
      0.68,
      lift
        ? 0.48 + 0.26 * phase
        : flat
          ? 1.49
          : round
            ? 1.53
            : pup
              ? 0.85 + 0.38 * phase
              : kit
                ? back
                  ? -0.68
                  : 1.18
                : over
                  ? 0.26 + 0.28 * phase
                  : 1.45 - 0.72 * upper,
      held,
    );
    const tangent = new V(hand * Math.sin(plane), Math.cos(plane), 0);
    tangent.addScaledVector(aim, -aim.dot(tangent)).normalize();
    const delta = phase - S(at, at - before, at + after);
    const theta = lift
      ? delta * 3.27
      : flat
        ? -delta * 3.28
        : round
          ? Math.PI * 2 * (S(t, 0.035, at + 0.083) - S(at, 0.035, at + 0.083)) +
            1.14 * S(t, at, at + 0.086)
          : (back ? delta : -delta) * (over ? 4.83 : heavy ? 3.92 : 3.55);
    const follow = round
      ? Math.PI * 2
      : lift
        ? 0.82
        : over
          ? pup
            ? 1.28
            : 0.41
          : 1.6;
    // The last part of the downward swing rolls outward just above the ground.
    const swing = theta >= 0 ? theta : Math.max(theta, -follow);
    const v = aim
      .clone()
      .multiplyScalar(Math.cos(swing))
      .addScaledVector(tangent, Math.sin(swing));
    if (over && !round && theta < -follow)
      v.x -= hand * (Math.abs(theta) - follow) * 0.43;
    const idle = pup
      ? new V(-0.32, 0.88, 0.37).normalize()
      : new V(-0.11, heavy ? 0.42 : 0.53, 0.91).normalize();
    v.lerp(idle, 1 - held).normalize();
    let length = reach * sword.scale.y;
    if (sword.name === "held-roseWhip") {
      const extend =
        S(t, at - before - 0.09, at - before) *
        (1 - S(t, at + after, at + after + 0.1));
      const lash = sword.getObjectByName("rose-lash")!;
      lash.visible = extend > 0.04;
      lash.scale.y = extend;
      sword.getObjectByName("rose-coil")!.visible = extend < 0.22;
      length += 4.65 * extend * sword.scale.y;
    }
    const low = (0.12 - base.y) / length;
    if (v.y < low) {
      const floor = Math.sqrt(1 - low * low) / Math.hypot(v.x, v.z);
      v.set(v.x * floor, low, v.z * floor);
    }
    // The sweep plane also defines the edge when the sword passes perpendicular to the aim.
    const normal = new V().crossVectors(tangent, aim).normalize();
    edge.crossVectors(v, normal).normalize();
    normal.crossVectors(edge, v);
    const basis = new T.Matrix4().makeBasis(edge, v, normal);
    const world = new Q().setFromRotationMatrix(basis);
    sword.quaternion
      .copy(arm.getWorldQuaternion(new Q()).invert())
      .multiply(scene.getWorldQuaternion(new Q()))
      .multiply(world);
    if (restGrip) sword.quaternion.slerp(restGrip, 1 - held);
    tip.copy(base).addScaledVector(v, length);
    if (t > at - before && t < at + after)
      history.push({ a: base.clone(), b: tip.clone(), time: life });
    if (t > at - before && t < at + after) {
      const guard = base.clone().lerp(tip, 0.25 / length);
      check(guard, tip, 0.13);
    }
  };
}
