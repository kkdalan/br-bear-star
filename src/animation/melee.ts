import { rangedAttack } from "./ranged";
import type { Supplies } from "../items/supplies";
import { wandCast } from "./spells";
import * as T from "three";
import type { Friend } from "../characters/friends";
import { attackCost, type Vitals } from "../characters/vitals";
import { Pose } from "./pose";
import { tailRig } from "./tailStrike";
import { footReach } from "../characters/feet";
import { shape } from "../core/shapes";
import { audio } from "../audio/gameAudio";

export type HitTest = (
  from: T.Vector3,
  to: T.Vector3,
  radius: number,
  damage: number,
  stroke: object,
) => boolean;
const V = T.Vector3,
  Q = T.Quaternion,
  S = T.MathUtils.smoothstep,
  mix = T.MathUtils.lerp;
const weapons = [
  { damage: [11, 13, 24], reach: 1.6 },
  { damage: [16, 16, 26], reach: 2.2 },
  { damage: [20, 20, 34], reach: 3.45 },
];

// Only the pose lunges. Movement, collisions and saves keep the actual ground coordinate.
export function melee(f: Friend, vitals: Vitals, supplies: Supplies) {
  const ranged = rangedAttack(f, vitals, supplies);
  const wand = wandCast(f, vitals);
  const scene = f.root,
    pose = new Pose(),
    index = f.spec.id === "dog" ? 2 : f.spec.id === "cat" ? 1 : 0;
  const tailMotion = index === 1 ? tailRig(f.tail) : undefined;
  const down = new V(0, -1, 0),
    tipAxis = new V(0, 1, 0),
    base = new V(),
    tip = new V(),
    edge = new V();
  let mode = 0,
    weapon = weapons[0],
    sword: T.Object3D | undefined,
    reach = 0;
  let strike = 0,
    age = 0,
    gap = 0,
    pending = 0,
    freeze = 0,
    hit = false,
    life = 0;
  let restGrip: T.Quaternion | undefined;
  const snapshot = new Map<T.Object3D, [T.Vector3, T.Quaternion, T.Vector3]>();
  let test: HitTest,
    stroke = {};
  // A short, tapered ribbon follows positions sampled from the actual moving blade.
  const history: { a: T.Vector3; b: T.Vector3; time: number }[] = [],
    ribbon = new T.BufferGeometry(),
    verts = new T.BufferAttribute(new Float32Array(48 * 3 * 3), 3),
    ink = new T.BufferAttribute(new Float32Array(48 * 3 * 4), 4),
    faces = [];
  for (let i = 0; i < 47; i++)
    for (let j = 0; j < 2; j++) {
      const a = i * 3 + j;
      faces.push(a, a + 1, a + 3, a + 3, a + 1, a + 4);
    }
  ribbon.setIndex(faces);
  ribbon.setAttribute("position", verts);
  ribbon.setAttribute("color", ink);
  const trail = shape(
    scene,
    ribbon,
    new T.MeshBasicMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
    }),
    0,
    0,
    0,
  );
  trail.frustumCulled = false;
  trail.castShadow = trail.receiveShadow = trail.visible = false;
  function drawTrail() {
    tailMotion?.update();
    const duration = mode === 2 ? 0.112 : 0.09;
    while (history.length && life - history[0].time > duration) history.shift();
    trail.visible = history.length > 1;
    if (!trail.visible) return;
    for (let i = 0; i < history.length; i++) {
      const { a, b, time } = history[i],
        fade = 1 - (life - time) / duration;
      for (let j = 0; j < 3; j++) {
        const u = [0.99 - 0.61 * fade, 0.965, 1][j],
          id = 3 * i + j;
        verts.setXYZ(id, mix(a.x, b.x, u), mix(a.y, b.y, u), mix(a.z, b.z, u));
        ink.setXYZW(
          id,
          mode ? (j === 1 ? 0.84 : 0.27) : 1,
          mode ? (j === 1 ? 0.99 : 0.82) : j === 1 ? 0.89 : 0.52,
          mode ? 1 : 0.44,
          [0, 0.97, 0.2][j] * fade * fade,
        );
      }
    }
    ribbon.setDrawRange(0, 12 * (history.length - 1));
    verts.needsUpdate = ink.needsUpdate = true;
  }
  // Blend out of the last cut directly into the next wind-up, without snapping to idle.
  let link: [T.Vector3, T.Quaternion, T.Vector3][] | null = null,
    swung = false;
  function links(f: Friend) {
    return [
      f.body,
      f.torso,
      f.head,
      ...f.arms,
      ...f.legs,
      ...f.ears,
      sword,
    ].filter((o): o is T.Object3D => !!o);
  }
  function holdPose(f: Friend) {
    link = links(f).map((o) => [
      o.position.clone(),
      o.quaternion.clone(),
      o.scale.clone(),
    ]);
  }
  function continueFrom(f: Friend, w: number) {
    links(f).forEach((obj, i) => {
      const [p, q, s] = link![i];
      obj.position.lerp(p, w);
      obj.quaternion.slerp(q, w);
      obj.scale.lerp(s, w);
    });
  }
  // Plant the soles in world space. The stuffed hips turn above them without dragging the feet.
  function stepFeet(
    f: Friend,
    lead: number,
    step: number,
    shift: number,
    spin: number,
    air: number,
    landing: number,
    tuck: number,
  ) {
    const body = f.body,
      hip = new V(),
      q = new Q(),
      rotation = new Q();
    body.updateWorldMatrix(true, false);
    q.copy(body.quaternion).invert();
    f.legs.forEach((leg, i) => {
      const s = i * 2 - 1,
        front = s === lead;
      const travel = front ? step : shift;
      const toe = front ? -0.22 * Math.sin(Math.PI * step) : 0.31 * step;
      const high = (front ? 0.099 : 0.054) * Math.sin(Math.PI * travel);
      const extent = mode === 2 ? 0.395 : mode === 1 ? 0.3 : 0.38;
      const x = s * (0.308 + 0.036 * step),
        z = extent * (front ? 1 : 0.53) * travel;
      const bearing = spin + (front ? -0.075 : 0.17) * s * step;
      hip.set(
        x,
        footReach(toe, leg.scale.y, leg.scale.z) + high + air - 0.07 * landing,
        z,
      );
      hip.applyAxisAngle(tipAxis, spin);
      hip.sub(body.position).applyQuaternion(q);
      leg.position.copy(hip);
      rotation.setFromEuler(new T.Euler(toe, bearing, 0, "YXZ"));
      leg.quaternion.copy(q).multiply(rotation);
      // A planted leg can pivot but its hip must stay inside the jacket. Release
      // the ground constraint as the dog leaps, then replant as he touches down.
      const limit = Math.min(
        1,
        0.327 / Math.max(0.001, Math.hypot(hip.x, hip.z)),
      );
      leg.position.set(hip.x * limit, Math.max(0.452, hip.y), hip.z * limit);
      if (tuck) {
        leg.position.lerp(hip.set(s * 0.263, 0.515 + 0.025 * s, -0.017), tuck);
        rotation.setFromEuler(
          new T.Euler(0.53 + 0.23 * s, s * 0.12, s * 0.078, "YXZ"),
        );
        leg.quaternion.slerp(rotation, tuck);
      }
    });
  }
  function armAt(arm: T.Object3D, x: number, y: number, z: number) {
    arm.quaternion.setFromUnitVectors(down, new V(x, y, z).normalize());
  }
  // Wind up outside the head. The hips lead, the forepaw follows, and the blade sweeps
  // across the target then travels beyond it before returning to guard.
  function cut(
    f: Friend,
    t: number,
    at: number,
    recovery: number,
    wind: number,
    drive: number,
  ) {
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
      weapon.reach,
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
    const length = reach * sword.scale.y;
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
  }
  function check(a: T.Vector3, b: T.Vector3, r: number) {
    if (!strike || (hit && !mode)) return;
    // Continue a blade sweep through a cluster, counting each enemy only once.
    const contact = test(
      scene.localToWorld(a.clone()),
      scene.localToWorld(b.clone()),
      r,
      weapon.damage[strike - 1],
      stroke,
    );
    if (contact && !hit) {
      hit = true;
      freeze = strike === 3 ? 0.065 : 0.03;
      audio.strike(mode, strike);
    }
  }
  function move(dt: number) {
    life += dt;

    if (freeze > 0) {
      freeze -= dt;
      return;
    }
    if (gap > 0 && (gap -= dt) <= 0) {
      strike = 0;
      link = null;
    }
    if ((!strike || gap > 0) && pending) {
      // Charge only on the frame a queued swing actually starts.
      if (!vitals.startAttack()) return cancel();
      strike++;
      pending--;
      age = gap = 0;
      hit = swung = false;
      stroke = {};
    }
    const live = strike > 0 && gap <= 0,
      finish = strike === 3,
      back = strike === 2;
    const pupSword = mode && index === 2,
      catSword = mode && index === 1;
    const dog = finish && !mode && index === 2,
      cat = finish && !mode && index === 1,
      bear = finish && !mode && index === 0;
    if (!live) return;
    age += dt;
    const t = live ? age : 0;
    const at = catSword
      ? finish
        ? 0.293
        : mode === 1
          ? 0.139
          : 0.169
      : mode === 2
        ? finish
          ? 0.305
          : link
            ? 0.157
            : 0.202
        : mode === 1
          ? finish
            ? 0.237
            : link
              ? 0.131
              : 0.165
          : finish
            ? cat
              ? 0.206
              : dog
                ? 0.233
                : 0.247
            : back
              ? 0.147
              : 0.124;
    const rest =
      mode === 2
        ? finish
          ? 0.355
          : 0.227
        : mode === 1
          ? finish
            ? 0.275
            : 0.19
          : finish
            ? cat
              ? 0.306
              : 0.279
            : 0.181;
    if (live && !swung && age >= at - (mode === 2 ? 0.074 : 0.063)) {
      audio.swing(mode, strike);
      swung = true;
    }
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

    if (mode) cut(f, t, at, rest, wind, drive);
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
    if (link) {
      const weight = 1 - S(t, 0, at - (mode === 2 ? 0.081 : 0.068));
      if (weight > 0) continueFrom(f, weight);
    }
    if (
      live &&
      !finish &&
      pending &&
      age >= at + (mode === 2 ? 0.081 : mode ? 0.069 : 0.048) &&
      age < at + rest * 0.72
    ) {
      holdPose(f);
      gap = 0.43;
      age = 0;
    } else if (live && age >= at + rest) {
      link = null;
      if (finish) strike = 0;
      else gap = 0.43;
      age = 0;
    }
  }

  // Restoring local transforms first also handles a gear change, a jump or a menu interruption.
  function restore() {
    for (const [node, [p, q, scale]] of snapshot) {
      node.position.copy(p);
      node.quaternion.copy(q);
      node.scale.copy(scale);
    }
  }
  function cancel() {
    ranged.cancel();
    wand.cancel();
    restore();
    snapshot.clear();
    history.length = 0;
    trail.visible = false;
    strike = pending = age = gap = freeze = 0;
    link = null;
    swung = false;
    tailMotion?.bend(0);
    tailMotion?.update();
  }
  return {
    cancel,
    wand,
    ranged,
    get busy() {
      return ranged.busy || wand.busy || !!pending || (!!strike && !gap);
    },
    get step() {
      return strike;
    },
    press() {
      const hand = f.wardrobe.current.hand;
      if (hand && hand !== "sword" && hand !== "longSword") return false;
      if (strike + pending >= 3) return true;
      if (vitals.sp < (pending + 1) * attackCost) return "tired";
      if (!strike && !pending) {
        mode = hand === "longSword" ? 2 : hand ? 1 : 0;
        weapon = weapons[mode];
        sword = hand ? scene.getObjectByName("held-" + hand) : undefined;
        f.wardrobe.restoreGrip();
        restGrip = sword?.quaternion.clone();
        if (sword) {
          const blade = sword.getObjectByName("blade") as T.Mesh;
          blade.geometry.computeBoundingBox();
          reach =
            blade.geometry.boundingBox!.max.y * blade.scale.y +
            blade.position.y;
        }
      }
      pending++;
      return true;
    },
    update(dt: number, hitTest: HitTest) {
      if (ranged.busy) return ranged.update(dt);
      if (wand.busy) return wand.update(dt);
      if (!strike && !pending) {
        if (snapshot.size) cancel();
        return;
      }
      if (gap > 0 && !pending) {
        if ((gap -= dt) <= 0) cancel();
        return;
      }
      if (!snapshot.size)
        for (const o of [...links(f), f.tail, ...f.paws])
          snapshot.set(o, [
            o.position.clone(),
            o.quaternion.clone(),
            o.scale.clone(),
          ]);
      test = hitTest;
      const n = Math.max(1, Math.ceil(dt * 144));
      for (let i = 0; i < n; i++) move(dt / n);
      drawTrail();
      if ((gap > 0 && !pending) || !strike) {
        restore();
        snapshot.clear();
        tailMotion?.bend(0);
        tailMotion?.update();
        history.length = 0;
        trail.visible = false;
      }
    },
  };
}
