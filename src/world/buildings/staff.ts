import * as T from "three";
import { box, group, line, lathe, shape } from "../../core/shapes";
import { fabric } from "../../characters/textiles";
import { brass, milk, sides } from "./kit";
import type { SalonChair } from "./furniture";
import { staffSpots } from "./dimensions";
import type { Style } from "./styles";
import { face, oval, profiles, type Job } from "./faces";

function uniform(
  person: T.Group,
  chest: T.Group,
  job: Job,
  s: Style,
  female: boolean,
) {
  const lead =
    job === "item"
      ? s.wall
      : job === "fashion"
        ? s.trim
        : job === "chef"
          ? milk
          : s.stripe;
  const coat = fabric(lead, 109, 48),
    dark = fabric(s.sash, 75, 32),
    ribbon = fabric(
      job === "fashion" || job === "item" ? s.stripe : s.trim,
      32,
      18,
      true,
    );
  for (const j of sides) {
    oval(person, 0x3c2923, j * 0.143, 0.091, 0.061, 0.121, 0.091, 0.186);
    oval(person, dark, j * 0.143, 0.212, 0, 0.099, 0.174, 0.096);
    if (!female) oval(person, dark, j * 0.143, 0.587, 0, 0.135, 0.498, 0.142);
  }
  if (female) {
    const skirt = group(person);
    skirt.scale.z = 0.83;
    lathe(skirt, coat, [
      [0, 0.227],
      [0.411, 0.231],
      [0.419, 0.271],
      [0.372, 0.561],
      [0.254, 1.032],
      [0, 1.084],
    ]);
    lathe(skirt, dark, [
      [0.418, 0.245],
      [0.421, 0.267],
      [0.419, 0.302],
    ]);
    for (const j of sides)
      line(
        skirt,
        milk,
        0.012,
        [0.055 * j, 0.312, 0.409],
        [0.05 * j, 0.56, 0.371],
        [0.046 * j, 0.995, 0.263],
      );
  }
  lathe(chest, coat, [
    [0, -0.334],
    [0.292, -0.32],
    [0.252, -0.215],
    [0.306, 0.166],
    [0.288, 0.26],
    [0.147, 0.322],
    [0, 0.319],
  ]).scale.z = 0.744;
  lathe(chest, dark, [
    [0.267, -0.277],
    [0.27, -0.25],
    [0.261, -0.214],
  ]).scale.z = 0.8;
  box(chest, brass, 0, -0.243, 0.223, 0.119, 0.067, 0.026, 0.008);
  const apron = job === "weapon" || job === "kitchen" || job === "chef";
  if (apron) {
    const color = job === "weapon" ? 0x7b4227 : job === "chef" ? s.trim : milk;
    for (const j of sides)
      line(
        chest,
        color,
        0.025,
        [0.183 * j, 0.245, 0.109],
        [0.164 * j, 0.163, 0.203],
        [0.125 * j, 0.091, 0.241],
      );
    box(chest, color, 0, -0.134, 0.235, 0.344, 0.511, 0.049, 0.028);
    box(chest, s.sash, 0, -0.182, 0.266, 0.258, 0.147, 0.015, 0.014);
    box(chest, brass, 0, -0.107, 0.275, 0.259, 0.008, 0.008, 0.002);
    for (const j of sides) oval(chest, brass, j * 0.127, 0.081, 0.265, 0.017);
  } else {
    for (const y of [-0.156, -0.049, 0.058, 0.165])
      oval(chest, brass, 0, y, 0.239 + 0.114 * y, 0.022);
    for (const j of sides)
      line(
        chest,
        milk,
        0.009,
        [0.108 * j, 0.228, 0.202],
        [0.095 * j, 0.08, 0.213],
        [0.094 * j, -0.208, 0.183],
      );
  }
  for (const j of sides) {
    oval(chest, milk, j * 0.084, 0.251, 0.17, 0.138, 0.063, 0.061).rotation.z =
      j * 0.53;
    oval(
      chest,
      ribbon,
      j * 0.064,
      0.216,
      0.232,
      0.074,
      0.043,
      0.03,
    ).rotation.z = 0.32 * j;
  }
  oval(chest, brass, 0, 0.216, 0.257, 0.027);
  const pin = group(chest, 0.191, 0.121, 0.176);
  pin.rotation.y = 0.58;
  if (job === "salon") {
    for (const j of sides) {
      shape(
        pin,
        new T.TorusGeometry(0.025, 0.007, 6, 22),
        brass,
        j * 0.027,
        0.046,
        0.012,
      );
      line(
        pin,
        brass,
        0.007,
        [j * 0.028, 0.025, 0.012],
        [0, 0, 0.012],
        [-j * 0.03, -0.068, 0.012],
      );
    }
  } else if (job === "fashion") {
    line(
      chest,
      0xffdc84,
      0.022,
      [0.183, 0.279, 0.121],
      [0.199, 0.111, 0.177],
      [0.173, -0.042, 0.19],
      [0.174, -0.29, 0.198],
    );
    for (let j = 0; j < 11; j++)
      box(
        chest,
        0x613626,
        0.174,
        0.027 - 0.028 * j,
        0.209,
        j % 3 === 0 ? 0.035 : 0.018,
        0.004,
        0.008,
        0.001,
      );
  } else {
    box(pin, brass, 0, 0, 0, 0.124, 0.06, 0.018, 0.009);
    box(pin, milk, 0, 0, 0.01, 0.101, 0.04, 0.01, 0.004);
    box(pin, s.sash, 0, 0, 0.016, 0.07, 0.008, 0.007, 0.002);
  }
  return { coat, dark };
}
function sleeve(
  chest: T.Group,
  j: number,
  skin: number,
  cloth: ReturnType<typeof uniform>,
) {
  const arm = group(chest, 0.284 * j, 0.213, 0);
  const upper = group(arm);
  oval(upper, cloth.coat, 0, -0.132, 0, 0.106, 0.216, 0.107);
  const elbow = group(upper, 0, -0.294, 0);
  const lower = group(elbow);
  oval(lower, cloth.coat, 0, -0.103, 0, 0.087, 0.178, 0.089);
  oval(lower, cloth.dark, 0, -0.218, 0, 0.087, 0.042, 0.089);
  oval(lower, brass, -0.033, -0.22, 0.082, 0.012);
  const hand = group(lower, 0, -0.252, 0);
  oval(hand, skin, 0, -0.056, 0, 0.071, 0.087, 0.044);
  oval(hand, skin, -j * 0.064, -0.065, 0.021, 0.032, 0.057, 0.028).rotation.z =
    -j * 0.492;
  for (let k = 0; k < 4; k++) {
    const finger = group(hand, (k - 1.5) * 0.031, -0.094, 0);
    finger.rotation.z = (k - 1.5) * 0.089;
    oval(finger, skin, 0, -0.039, 0, 0.019, k === 3 ? 0.043 : 0.057, 0.021);
    oval(
      finger,
      skin,
      0,
      k === 3 ? -0.071 : -0.087,
      0.009,
      0.017,
      0.029,
      0.017,
    );
  }
  const axis = new T.Vector3(0, -1, 0),
    reach = new T.Vector3();
  return (t: number, wave: number, grip?: T.Vector3) => {
    if (j === 1 && grip) {
      // Solve the elbow in the shoulder's local plane, with the fingers on the rings.
      chest.worldToLocal(reach.copy(grip)).sub(arm.position);
      const length = reach.length();
      // Fixed shoulder-to-elbow and elbow-to-palm lengths.
      const distance = T.MathUtils.clamp(length, 0.019, 0.606);
      const bend = Math.acos(T.MathUtils.clamp(
        (distance ** 2 + 0.294 ** 2 - 0.312 ** 2) / (2 * distance * 0.294), -1, 1,
      ));
      const flex = Math.acos(T.MathUtils.clamp(
        (distance ** 2 - 0.294 ** 2 - 0.312 ** 2) / (2 * 0.294 * 0.312), -1, 1,
      ));
      arm.quaternion.setFromUnitVectors(axis, reach.normalize());
      arm.rotateX(bend);
      elbow.rotation.set(-flex, 0, 0);
      hand.rotation.set(0, 0, 0);
      return hand.localToWorld(reach.set(0, -0.06, 0));
    }
    arm.rotation.y = 0;
    const hi = j === 1 ? wave : 0;
    arm.rotation.z = j * (0.212 + 0.029 * Math.sin(2.8 * t) + hi * 0.98);
    arm.rotation.x = -0.136 - 0.3 * hi;
    elbow.rotation.z = hi * (1.39 + 0.17 * Math.sin(t * 11));
    elbow.rotation.x = -0.176;
    hand.rotation.z = hi * (0.22 + 0.26 * Math.sin(t * 11 + 0.47));
  };
}
export function staff(room: T.Group, s: Style, chair?: SalonChair) {
  const team = staffSpots(s.motif).map(({ x, z, female }, i) => {
    const job: Job = s.motif === "kitchen" && !female ? "chef" : s.motif;
    const { skin, stature } = profiles[job];
    const person = group(room, x, 0.022, z);
    person.scale.setScalar(stature);
    person.name = female ? "clerk-female" : "clerk-male";
    person.userData.role = job;
    const chest = group(person, 0, 1.276, 0);
    const head = group(chest, 0, 0.673, 0);
    oval(chest, skin, 0, 0.338, 0, 0.128, 0.171, 0.12);
    const blink = face(head, job, s, female);
    const cloth = uniform(person, chest, job, s, female);
    const arms = sides.map((j) => sleeve(chest, j, skin, cloth));
    const shoulder = new T.Vector3(), reachPoint = new T.Vector3();
    let age = 0;
    return (dt: number, px: number, pz: number, entered: boolean) => {
      if (entered) age = 0;
      age += dt;
      const t = age + i * 0.43;
      const nod =
        T.MathUtils.smoothstep(t, 0, 0.39) *
        (1 - T.MathUtils.smoothstep(t, 1.15, 1.78));
      const greet =
        T.MathUtils.smoothstep(t, 0, 0.55) *
        (1 - T.MathUtils.smoothstep(t, 1.7, 2.26));
      const grip = chair?.grip;
      person.position.set(x - (grip ? 0.49 : 0), 0.022, z + (grip ? 0.22 : 0));
      const yaw = grip
        ? 0.22
        : T.MathUtils.clamp(
            Math.atan2(px - x, Math.max(0.1, pz - z)),
            -1.24,
            1.24,
          );
      person.rotation.y = T.MathUtils.damp(
        person.rotation.y,
        yaw * 0.61,
        8,
        dt,
      );
      head.rotation.y = yaw * 0.39;
      head.rotation.x = 0.073 + 0.074 * nod;
      head.rotation.z = 0.023 * Math.sin(t * 2.1) + 0.091 * greet;
      chest.position.y = 1.276 + 0.007 * Math.sin(t * 3.1);
      chest.rotation.x = 0.055 * nod;
      if (grip) {
        head.rotation.x = T.MathUtils.clamp(
          (2.13 - grip.y) * 0.45,
          -0.32,
          0.43,
        );
        chest.position.y += T.MathUtils.clamp(
          (grip.y - 1.9) * 0.15,
          -0.067,
          0.054,
        );
        chest.rotation.x = 0.025;
        // Step toward the rings when the crown is beyond normal reach.
        chest.localToWorld(shoulder.set(0.284, 0.213, 0));
        room.worldToLocal(shoulder);
        const dz = room.worldToLocal(reachPoint.copy(grip)).z - shoulder.z;
        const dy = reachPoint.y - shoulder.y;
        const dx = reachPoint.x - shoulder.x;
        const forward = Math.sqrt(Math.max(0.085, (0.59 * stature) ** 2 - dy * dy - dx * dx));
        // Leave clearance for the customer's head even during the final stroke.
        person.position.z += T.MathUtils.clamp(dz - forward, 0, 0.24);
        chest.position.y += Math.sign(dy) * Math.max(0, Math.abs(dy) - 0.51) / stature;
      }
      blink(t + stature, grip ? 0 : nod);
      for (const animate of arms) {
        const palm = animate(t, greet, grip);
        if (palm && grip && chair?.scissors) {
          // The trim prop uses world coordinates. Keep the rings in the palm
          // even when a taller customer's head is beyond the arm's reach.
          chair.scissors.position.add(palm.sub(grip));
        }
      }
    };
  });
  return (dt: number, x: number, z: number, entered: boolean) =>
    team.forEach((greet) => greet(dt, x, z, entered));
}
