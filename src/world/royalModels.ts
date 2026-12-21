import * as T from "three";
import { ball, group, line, shape, type Paint } from "../core/shapes";
import { groom } from "../characters/groom";
import { whiskers, scales, plumage, gorget } from "./creatureDetail";
import { texture } from "../render/grain";
import { coat } from "../characters/coat";
import { metal, hide } from "../items/materials";
import type { Trial } from "./royalRoad";

const dark = 0x291929,
  cream = 0xffedcc;
export const gold = metal(0xffc34e);
const gem = metal(0x2fc1b9);
const silk = hide(0x922842);
const glow = new T.MeshBasicMaterial({ color: 0xffca58 });
function ring(g: T.Group, r: number, y: number, m: Paint = gold, w = 0.055) {
  return (shape(g, new T.TorusGeometry(r, w, 8, 32), m, 0, y).rotation.x =
    Math.PI / 2);
}
function crown(g: T.Group, y: number, r: number) {
  const c = group(g, 0, y);
  shape(c, new T.CylinderGeometry(r, r * 0.9, 0.23, 24), gold);
  ring(c, r, -0.11, gold, 0.04);
  ring(c, r, 0.103, gold, 0.018);
  ring(c, r * 0.99, -0.067, metal(0x86461a), 0.012);
  for (let i = 0; i < 8; i++) {
    const k = group(c);
    k.rotation.y = (i * Math.PI) / 4;
    shape(
      k,
      new T.ConeGeometry(r * 0.36, i % 2 ? 0.31 : 0.49, 4),
      gold,
      0,
      0.22,
      r * 0.84,
    );
    ball(k, i % 2 ? gem : 0xd13255, 0, 0.02, r, 0.07, 0.095, 0.04);
    ball(k, gold, 0, i % 2 ? 0.35 : 0.46, r * 0.84, 0.044);
  }
}
function eyes(
  g: T.Group,
  x: number,
  y: number,
  z: number,
  ink: Paint,
  scale = 1,
) {
  for (const s of [-1, 1]) {
    const e = group(g, s * x, y, z);
    e.scale.setScalar(scale);
    if (ink !== 0xe49326) {
      e.scale.y *= 0.67;
      e.rotation.z = s * 0.32;
      ball(e, dark, 0, 0.149, 0.058, 0.27, 0.076, 0.088).rotation.z = s * 0.18;
    }
    ball(e, dark, 0, 0, 0, 0.174, 0.153, 0.089);
    ball(e, 0xffe1a2, 0, -0.012, 0.044, 0.143, 0.127, 0.061);
    ball(e, ink, 0, -0.01, 0.052, 0.132, 0.117, 0.077);
    ball(e, dark, 0, 0, 0.123, 0.064, 0.103, 0.034);
    ball(e, 0xffffff, -0.037, 0.053, 0.156, 0.027);
    ball(e, dark, 0, 0.147, 0.018, 0.219, 0.045, 0.06).rotation.z = s * 0.33;
  }
}
export function monarch(g: T.Group) {
  // The owl's mantle and folded wings frame the royal star.
  plumage(g);
  const down = coat(0x97603c),
    ivory = coat(cream);
  for (const s of [-1, 1]) {
    ball(g, 0xe09831, s * 0.29, 0.16, 0.18, 0.25, 0.13, 0.32);
    ball(g, silk, s * 0.38, 0.84, -0.2, 0.51, 0.84, 0.53).rotation.z = s * 0.24;
    ball(g, down, s * 0.62, 1.03, 0.12, 0.25, 0.59, 0.35).rotation.z = s * 0.29;
  }
  ball(g, 0x244369, 0, 1, 0, 0.63, 0.83, 0.57);
  for (let i = -5; i <= 5; i++)
    ball(
      g,
      ivory,
      0.68 * Math.sin(i * 0.28),
      1.25 + 0.025 * i * i,
      0.61 * Math.cos(i * 0.28),
      0.15,
    );
  shape(g, new T.OctahedronGeometry(0.21), gold, 0, 1.13, 0.69);
  const head = group(g, 0, 2.04);
  groom(ball(head, down, 0, 0, 0, 0.93, 0.78, 0.75), 9600, 0.054, false);
  for (const s of [-1, 1]) {
    shape(
      head,
      new T.ConeGeometry(0.28, 0.62, 12),
      down,
      s * 0.65,
      0.57,
      0,
    ).rotation.z = -s * 0.62;
    ball(head, ivory, s * 0.35, -0.015, 0.48, 0.474, 0.48, 0.259);
    shape(
      head,
      new T.TorusGeometry(0.262, 0.027, 8, 32),
      gold,
      s * 0.335,
      0,
      0.763,
    );
  }
  eyes(head, 0.335, -0.03, 0.713, 0xe49326, 1.16);
  shape(
    head,
    new T.ConeGeometry(0.138, 0.32, 8),
    gold,
    0,
    -0.177,
    0.81,
  ).rotation.x = Math.PI;
  crown(head, 0.76, 0.49);
  shape(
    g,
    new T.CylinderGeometry(0.038, 0.057, 2.3, 12),
    gold,
    0.86,
    1.21,
    0.56,
  );
  shape(g, new T.OctahedronGeometry(0.18), gem, 0.86, 2.43, 0.56);
  shape(g, new T.TorusGeometry(0.24, 0.036, 8, 28), gold, 0.86, 2.43, 0.56);
  return head;
}
export function trialModel(body: T.Group, kind: Trial["kind"]) {
  const head = group(body);
  const limbs: T.Group[] = [];
  const tails: T.Group[] = [];
  let paper: T.MeshStandardMaterial | undefined;
  if (kind === "lamp") {
    head.position.y = 1.38;
    paper = texture(0xe36b36, 0.84, 0.62, 1.4);
    paper.emissive.setHex(0xff3606);
    paper.emissiveIntensity = 0.52;
    ball(head, paper, 0, 0, 0, 0.74, 0.83, 0.74);
    for (let i = -4; i <= 4; i++)
      ring(
        head,
        0.74 * Math.sqrt(1 - (i * 0.2) ** 2),
        i * 0.166,
        0x8a301e,
        0.02,
      );
    for (const s of [-1, 1])
      shape(
        head,
        new T.CylinderGeometry(0.42, 0.42, 0.15, 24),
        dark,
        0,
        0.76 * s,
      );
    shape(head, new T.TorusGeometry(0.31, 0.032, 8, 28), gold, 0, 0.92);
    eyes(head, 0.255, 0.08, 0.68, glow);
    ball(head, dark, 0, -0.27, 0.685, 0.25, 0.155, 0.055);
    for (let i = -1; i <= 1; i++)
      shape(
        head,
        new T.ConeGeometry(0.054, 0.17, 7),
        cream,
        0.127 * i,
        -0.218,
        0.744,
      ).rotation.x = Math.PI;
    for (let i = -2; i <= 2; i++) {
      const sash = group(head, i * 0.133, -0.83, 0);
      tails.push(sash);
      shape(
        sash,
        new T.BoxGeometry(0.09, 0.48, 0.023),
        i % 2 ? gold : silk,
        0,
        -0.24,
      );
    }
  } else if (kind === "cobra") {
    const jade = scales();
    for (let i = 0; i < 3; i++)
      ring(body, 0.86 - i * 0.16, 0.2 + 0.24 * i, jade, 0.235);
    line(
      body,
      jade,
      0.32,
      [0, 0.52, 0],
      [-0.19, 1.2, -0.16],
      [0.1, 1.85, 0.15],
      [0, 2.13, 0.34],
    );
    for (let i = 0; i < 8; i++)
      ball(
        body,
        0xffdf97,
        0,
        0.69 + i * 0.18,
        0.22 + Math.cos(i * 0.8) * 0.11,
        0.245,
        0.14,
        0.12,
      );
    head.position.set(0, 2.21, 0.22);
    for (const s of [-1, 1]) {
      ball(head, jade, s * 0.46, -0.25, -0.25, 0.654, 1.03, 0.21).rotation.z =
        -s * 0.46;
      for (let i = 0; i < 3; i++)
        ball(
          head,
          gold,
          s * (0.76 - 0.12 * i),
          -0.09 - i * 0.24,
          -0.056,
          0.16,
          0.056,
          0.034,
        ).rotation.z = s * 0.45;
    }
    ball(head, jade, 0, 0, 0.25, 0.685, 0.477, 0.6);
    ball(head, 0xf0cd8b, 0, -0.17, 0.51, 0.53, 0.245, 0.401);
    eyes(head, 0.315, 0.061, 0.714, glow);
    for (const s of [-1, 1])
      shape(
        head,
        new T.ConeGeometry(0.067, 0.27, 10),
        cream,
        s * 0.215,
        -0.38,
        0.792,
      ).rotation.x = Math.PI;
    for (const s of [-1, 1]) {
      ball(head, dark, s * 0.153, -0.042, 0.86, 0.04, 0.019, 0.022).rotation.z =
        s * 0.41;
      line(
        head,
        silk,
        0.012,
        [0, -0.25, 0.912],
        [0, -0.36, 0.994],
        [s * 0.068, -0.422, 1.086],
      );
    }
    crown(head, 0.42, 0.33);
  } else {
    const fox = kind === "fox",
      lion = kind === "lion";
    const fur = coat(fox ? 0xc94828 : lion ? 0xd88c39 : 0xe79035),
      pale = coat(0xffedcd),
      mane = coat(0x873d27);
    const armor = metal(lion ? 0xb44028 : 0x315678);
    const stripe = coat(0x39232a);
    for (let i = 0; i < (fox ? 3 : 1); i++) {
      const tail = group(body, 0, 0.64, -0.2);
      tails.push(tail);
      tail.rotation.y = (i - 1) * 0.84;
      if (fox) {
        ball(tail, fur, 0, 0.48, -0.71, 0.29, 0.34, 0.87).rotation.x = 0.57;
        ball(tail, pale, 0, 0.94, -1.37, 0.188, 0.213, 0.41).rotation.x = 0.65;
      } else {
        line(
          tail,
          fur,
          0.092,
          [0, 0, 0],
          [0.18, 0.18, -0.75],
          [0.51, 0.64, -0.98],
        );
        ball(tail, mane, 0.51, 0.64, -0.98, 0.14, 0.24, 0.135);
      }
    }
    ball(body, fox ? fur : armor, 0, 1.13, 0, 0.73, 0.83, 0.55);
    ball(body, pale, 0, 1.04, 0.38, 0.43, 0.543, 0.22);
    for (const s of [-1, 1]) {
      const foot = group(body, s * 0.41, 0.61, 0);
      limbs.push(foot);
      ball(foot, fur, 0, -0.18, 0, 0.31, 0.44, 0.35);
      ball(foot, fox ? stripe : pale, 0, -0.429, 0.16, 0.325, 0.19, 0.391);
      const arm = group(body, s * 0.69, 1.42, 0);
      limbs.push(arm);
      ball(arm, fur, s * 0.12, -0.26, 0.1, 0.262, 0.47, 0.272);
      ball(
        arm,
        fox ? stripe : armor,
        s * 0.15,
        -0.45,
        0.25,
        0.272,
        0.256,
        0.33,
      );
      ball(arm, fur, s * 0.16, -0.558, 0.43, 0.294, 0.278, 0.273);
      if (!fox) {
        for (let j = -1; j <= 1; j++)
          ball(arm, gold, j * 0.146, 0.071, 0.378 - j * j * 0.032, 0.033);
        ball(arm, gold, 0, 0.01, 0, 0.38, 0.22, 0.39);
        ball(arm, armor, 0, 0.093, 0, 0.38, 0.22, 0.39);
        for (let i = -1; i <= 1; i++)
          shape(
            arm,
            new T.ConeGeometry(0.051, 0.22, 7),
            cream,
            s * 0.16 + 0.123 * i,
            -0.584,
            0.719,
          ).rotation.x = 1.96;
      }
    }
    ring(body, 0.63, 0.827, fox ? silk : gold);
    shape(
      body,
      new T.OctahedronGeometry(0.197),
      fox ? gold : gem,
      0,
      0.848,
      0.645,
    );
    head.position.y = 2.17;
    if (lion)
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8;
        ball(
          head,
          mane,
          Math.sin(a) * 0.855,
          Math.cos(a) * 0.77,
          -0.088,
          0.34,
          0.519,
          0.475,
        ).rotation.z = -a;
      }
    if (!fox) gorget(body);
    whiskers(head, -0.237, 0.91);
    groom(
      ball(head, fox ? pale : fur, 0, 0, 0.093, 0.924, 0.788, 0.748),
      12900,
      0.055,
      false,
    );
    if (lion)
      for (let i = 0; i < 21; i++) {
        const a = (i * 2 * Math.PI) / 21;
        const lock = shape(
          head,
          new T.ConeGeometry(0.28, 1.04 + 0.24 * Math.sin(7 * a), 9),
          i % 3 ? mane : coat(0xb55b2c),
          Math.sin(a) * 0.943,
          Math.cos(a) * 0.855,
          0.184,
        );
        lock.rotation.z = -a + 0.27 + 0.19 * Math.sin(5 * a);
        const tuft = ball(
          head,
          mane,
          Math.sin(a) * 0.86,
          Math.cos(a) * 0.87 - 0.15,
          0.283,
          0.222,
          0.49,
          0.188,
        );
        tuft.rotation.z = -a + 0.33;
        lock.scale.z = 0.74;
      }
    for (const s of [-1, 1]) {
      if (fox) {
        for (const k of [1, 0.63])
          shape(
            head,
            new T.ConeGeometry(0.345 * k, 0.88 * k, 5),
            k === 1 ? pale : silk,
            s * 0.61,
            0.778,
            0.12 + (1 - k) * 0.57,
          ).rotation.z = -s * 0.34;
      } else {
        ball(head, fur, s * 0.69, 0.56, 0.01, 0.31, 0.325, 0.19);
        ball(head, mane, s * 0.69, 0.56, 0.16, 0.182, 0.189, 0.063);
      }
      if (!lion)
        for (let i = 0; i < 3; i++)
          ball(
            head,
            fox ? silk : stripe,
            s * (0.739 - 0.036 * i),
            0.18 - 0.177 * i,
            0.542,
            0.205,
            0.059,
            0.055,
          ).rotation.z = s * 0.39;
      ball(head, pale, s * 0.179, -0.23, 0.749, 0.303, 0.228, 0.193);
      if (!fox)
        shape(
          head,
          new T.ConeGeometry(0.082, 0.347, 9),
          cream,
          s * 0.25,
          -0.477,
          0.859,
        ).rotation.x = Math.PI;
    }
    ball(head, dark, 0, -0.368, 0.714, 0.354, 0.172, 0.096);
    for (const s of [-1, 1]) {
      ball(
        head,
        fox ? silk : mane,
        s * 0.402,
        0.222,
        0.762,
        0.321,
        0.086,
        0.097,
      ).rotation.z = s * 0.431;
      for (let i = 0; i < 3; i++)
        ball(
          head,
          stripe,
          s * (0.168 + i * 0.058),
          -0.222 + 0.025 * i,
          0.94 - 0.016 * i,
          0.017,
        );
    }
    if (kind === "tiger")
      for (let i = 0; i < 3; i++)
        ball(
          head,
          stripe,
          0,
          0.388 + 0.131 * i,
          0.727 - 0.111 * i,
          0.255 - i * 0.049,
          0.038,
          0.045,
        );
    eyes(head, 0.353, 0.043, 0.77, fox ? 0xff4937 : 0x6ac7c2, 1.21);
    ball(head, dark, 0, -0.112, 0.936, 0.144, 0.105, 0.081);
    if (fox)
      shape(head, new T.OctahedronGeometry(0.159), silk, 0, 0.436, 0.737);
    else crown(head, lion ? 1.035 : 0.764, 0.384);
    if (fox) head.scale.setScalar(0.94);
  }
  return (time: number, moving: boolean, wind: number, strike: number) => {
    if (paper)
      paper.emissiveIntensity = 0.52 + 0.11 * Math.sin(time * 13) + 0.6 * wind;
    head.rotation.z = 0.05 * Math.sin(2.9 * time);
    head.rotation.x = 0.13 * wind - 0.19 * strike;
    limbs.forEach(
      (l, i) =>
        (l.rotation.x =
          (moving
            ? 0.46 * Math.sin(11 * time) * (i === 0 || i === 3 ? 1 : -1)
            : 0) + (i % 2 ? 1.52 * strike + 0.49 * wind : 0)),
    );
    tails.forEach((l, i) => (l.rotation.z = 0.28 * Math.sin(time * 3 + i)));
    body.position.y =
      (kind === "lamp"
        ? 0.24 * Math.sin(time * 3.7)
        : 0.038 * Math.sin(time * 4)) -
      0.18 * wind;
  };
}
