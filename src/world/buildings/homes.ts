import { quilt, bedX, bedZ } from "./bed";
import { lookingGlass } from "../../render/lookingGlass";
import { damageReceiver } from "../../combat/core/damage";
import { Group, Vector3 } from "three";
import { trainingBag } from "../regions/honey-bay/plan";
import { Bricks, brass, milk, walnut, sides, lantern } from "./kit";
import type { Style, House } from "./styles";
type Owner = Extract<House, { kind: "home" }>["owner"];

export function houseCrest(b: Bricks, s: Style, owner: Owner) {
  b.disc(brass, 0, 0, 0, 0.55, 0.055);
  b.disc(s.sash, 0, 0, 0.035, 0.5, 0.04);
  b.dome(milk, 0, -0.018, 0.076, 0.33, 0.26, 0.05);
  for (const k of sides) {
    if (owner === "cat")
      b.at(k * 0.23, 0.2, 0.08, 0, -k * 0.43).spire(milk, 0, 0, 0, 0.13, 0.31);
    else
      b.dome(
        owner === "dog" ? 0xf7b633 : milk,
        k * 0.282,
        owner === "dog" ? 0.04 : 0.197,
        0.09,
        0.128,
        owner === "dog" ? 0.227 : 0.118,
        0.06,
      );
    b.disc(walnut, k * 0.123, 0.005, 0.128, 0.029, 0.019);
    b.dome(0xf49c90, k * 0.19, -0.078, 0.13, 0.048, 0.023, 0.01);
  }
  b.dome(s.sash, 0, -0.06, 0.14, 0.047, 0.032, 0.02);
  if (owner === "cat") {
    for (const k of sides)
      b.dome(s.stripe, 0.18 + k * 0.079, 0.21, 0.16, 0.084, 0.077, 0.034);
    b.dome(brass, 0.18, 0.21, 0.2, 0.046);
  }
}
export function bedroom(b: Bricks, s: Style, owner: Owner, room: Group) {
  const bed = b.at(bedX, 0, bedZ);
  bed.box(walnut, 0, 0.32, 0, 2.18, 0.35, 3.22);
  bed.box(milk, 0, 0.59, 0, 2.1, 0.29, 3.12);
  quilt(bed, room, owner);
  bed.dome(milk, 0, 0.85, -1.13, 0.84, 0.19, 0.42);
  for (const k of sides) {
    for (const z of sides) {
      bed.post(s.sash, k * 1, 0.52, z * 1.51, 0.085, 1.04);
      bed.dome(brass, k * 1, 1.07, z * 1.51, 0.114);
    }
  }
  if (owner === "dog") houseCrest(b.at(0, 3.42, -4.73), s, owner);
  if (owner === "bear") return;
  const desk = b.at(2.31, 0, -3.14);
  desk.box(walnut, 0, 1, 0, 2.3, 0.14, 1.02);
  for (const k of sides) {
    for (const v of sides) desk.post(s.sash, k * 0.99, 0.5, v * 0.39, 0.067, 1);
    desk.box(s.trim, k * 0.5, 0.826, 0, 0.962, 0.21, 0.85);
    desk.disc(brass, k * 0.5, 0.83, 0.45, 0.052, 0.07);
  }
  if (owner === "cat") {
    const mirror = desk.at(0, 1.85, -0.28).stretch(0.82, 1, 1);
    mirror.disc(brass, 0, 0, 0, 0.745, 0.1);
    lookingGlass(mirror.at(0, 0, 0.061).mount(room), 0.675);
    for (let i = 0; i < 12; i++)
      mirror.part(
        lantern,
        milk,
        0.72 * Math.cos((i * Math.PI) / 6),
        0.72 * Math.sin((i * Math.PI) / 6),
        0.09,
        0.048,
        0.09,
        0.048,
      );
    for (const k of sides) {
      desk.dome(
        k < 0 ? 0xd87099 : 0xab91e0,
        k * 0.8,
        1.23,
        0.2,
        0.149,
        0.17,
        0.12,
      );
      desk.post(brass, k * 0.8, 1.424, 0.2, 0.066, 0.113);
    }
  } else if (owner === "dog") {
    for (const k of sides) {
      const page = desk.at(k * 0.233, 1.15, 0.1, 0, k * 0.18);
      page.box(s.trim, 0, -0.042, 0, 0.5, 0.032, 0.6);
      page.box(milk, 0, 0, 0, 0.45, 0.066, 0.56);
      for (let i = -2; i <= 2; i++)
        page.box(walnut, 0, 0.037, i * 0.073, 0.32, 0.005, 0.012);
    }
    desk.post(brass, 0.79, 1.42, -0.2, 0.043, 0.69);
    desk.dome(s.roof, 0.79, 1.8, -0.2, 0.29, 0.19, 0.26);
    desk.part(lantern, milk, 0.79, 1.68, -0.2, 0.164, 0.13, 0.15);
  }
  return undefined;
}

export function trainingStand(room: Group) {
  const stand = new Group();
  stand.name = "training-stand";
  stand.position.set(trainingBag.x, 0, trainingBag.z);
  room.add(stand);
  const scale = 0.56;
  const b = new Bricks();
  // Mount the padded face at the height of a standing punch.
  b.post(0x93502c, 0, 0.58, 0, 0.186, 1.64);
  for (let i = 0; i < 6; i++)
    b.post(i % 2 ? 0xbc874c : 0xe4b66f, 0, 0.48 + i * 0.064, 0, 0.207, 0.063);
  const post = new Group();
  stand.add(post);
  post.scale.setScalar(scale);
  b.finish(post);
  const body = new Group();
  body.name = "bear-paw-bag";
  stand.add(body);
  const leather = 0xaa3728,
    trim = 0x672619,
    pad = 0xffc478;
  b.dome(trim, 0, 1.42, 0, 0.75, 0.69, 0.389);
  b.dome(leather, 0, 1.42, 0, 0.714, 0.664, 0.418);
  for (const k of sides) {
    for (const j of sides) {
      const inner = j === 1;
      const x = k * (inner ? 0.221 : 0.562),
        y = inner ? 2.086 : 1.908;
      const toe = b.at(x, y, 0, 0, -k * (inner ? 0.137 : 0.42));
      toe.dome(trim, 0, 0, 0, 0.243, 0.341, 0.255);
      toe.dome(leather, 0, 0, 0, 0.222, 0.32, 0.277);
      for (const face of sides)
        toe.dome(pad, 0, 0, face * 0.227, 0.148, 0.225, 0.084);
    }
    b.dome(pad, 0, 1.43, k * 0.395, 0.39, 0.332, 0.082);
    for (const j of sides)
      b.dome(pad, j * 0.223, 1.31, k * 0.37, 0.25, 0.211, 0.086);
    for (let i = 0; i < 30; i++) {
      const a = (i * Math.PI) / 15;
      b.at(0.573 * Math.cos(a), 1.42 + 0.53 * Math.sin(a), k * 0.252, 0, a).box(
        milk,
        0,
        0,
        0,
        0.018,
        0.056,
        0.02,
      );
    }
  }
  b.finish(body);
  body.scale.setScalar(scale);
  const recoil = new Vector3();
  let hitAt = -Infinity,
    now = 0;
  const receiver = damageReceiver({
    root: stand,
    body,
    zones: [
      [1.42, 0.46],
      [1.98, 0.36],
    ],
    awake: () => true,
    alive: () => room.visible,
    recoil,
    onImpact() {
      hitAt = now;
    },
  });
  // The melee sweep arrives in world coordinates. The stand lives inside the room.
  const start = new Vector3(),
    end = new Vector3();
  const hit: typeof receiver.hit = (from, to, r, damage, stroke) =>
    room.visible &&
    receiver.hit(
      room.worldToLocal(start.copy(from)),
      room.worldToLocal(end.copy(to)),
      r,
      damage,
      stroke,
    );
  stand.userData.hit = hit;
  return (time: number) => {
    now = time;
    const age = time - hitAt;
    const swing =
      age < 1 ? Math.sin(age * 18) * Math.exp(-4.8 * age) * 0.32 : 0;
    recoil.normalize();
    body.rotation.set(swing * recoil.z, 0, -swing * recoil.x);
  };
}
