import * as T from "three";
import { ball, group, line, lathe, shape } from "../core/shapes";
import { coat } from "./coat";
import { groom } from "./groom";
import { bow, hoodie, sleeve } from "./outfits";
import { polish } from "./textiles";
import { eyelid, glint, roundedHead, type CharacterSpec } from "./friends";
const dark = polish(0x170e13);
const gray = 0xb5a6ae;
// Follow the kitten's cheek in the eye's local tangent plane.
function catEyeSurface(x: number, y: number) {
  return 0.032 - 0.48 * x * x - 0.56 * y * y - 0.02 * y;
}

function lash(
  eye: T.Group,
  side: number,
  points: [number, number][],
  radius: number,
) {
  const curve = new T.CatmullRomCurve3(
    points.map(
      ([x, y]) => new T.Vector3(side * x, y, catEyeSurface(x, y) + 0.009),
    ),
  );
  const segments = 18,
    sides = 8;
  const tube = new T.TubeGeometry(curve, segments, radius, sides);
  const v = tube.attributes.position;
  const center = new T.Vector3(),
    point = new T.Vector3();
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, center);
    for (let j = 0; j <= sides; j++) {
      const index = i * (sides + 1) + j;
      point.fromBufferAttribute(v, index).lerp(center, t * t);
      v.setXYZ(index, point.x, point.y, point.z);
    }
  }
  tube.computeVertexNormals();
  shape(eye, tube, 0x311921);
}

// Stagger short swishes on the animation clock so pauses freeze the tail too.
function tailSway(time: number) {
  const cycle = Math.floor(time / 8);
  const start = cycle * 8 + 2.8 + 1.25 * Math.sin(cycle * 2.4);
  const phase = (time - start) / 2.35;
  if (phase <= 0 || phase >= 1) return 0;

  // Alternate the leading side and ease to rest on the centreline.
  const swing = cycle % 2 === 0 ? 0.43 : -0.43;
  return swing * Math.sin(Math.PI * phase) * Math.sin(2 * Math.PI * phase);
}

export const kitten: CharacterSpec = {
  id: "cat",
  name: "小貓",
  ratings: {
    attack: 60,
    defense: 50,
    speed: 90,
    intelligence: 65,
    luck: 85,
    immunity: 60,
  },
  displayName: "Br. Cat",
  outfit: "櫻花粉帽 T",
  portrait: `<path fill="#afa0ab" d="M3 20Q-1 -4 13 10Q20 8 27 10Q41 -4 37 20Q41 37 20 37Q-1 37 3 20"/>
  <path fill="#fc9ba8" d="M5 16L4 8L11 12ZM35 16L36 8L29 12Z"/>
  <path fill="#fff8ef" d="M4 28Q15 25 20 14Q25 25 36 28Q33 36 20 36Q7 36 4 28"/>
  <path stroke="#877783" stroke-width="2" d="M15 10l1 5m4-6v3m5-2-1 5"/>
  <g fill="#2d2025"><circle cx="12.5" cy="22" r="3.5"/><circle cx="27.5" cy="22" r="3.5"/></g>
  <g fill="white"><circle cx="11.5" cy="21" r="1"/><circle cx="26.5" cy="21" r="1"/></g>
  <path stroke="#923844" fill="none" d="M17 28q1 1 3-1q2 2 3 1"/>
  <path fill="#fa738b" d="M18 25Q20 23 22 25L20 27Z M29 10Q19 0 21 11Q21 14 29 10Q36 19 36 10Q36 7 29 10"/>
  <circle cx="29" cy="10" r="2" fill="#ffa5b4"/>`,
  spawn: [0, 0],
  scale: 0.94,
  snack: { favorite: "dessert", mouth: [-0.34, 0.769] },
  headHeight: 1.863,
  look: -0.072,
  earAngle: -0.52,
  sitOffset: 0.255,
  blinkThreshold: 0.32,
  curly: false,
  torsoFur: () => coat(gray, "kittenBelly"),
  fur: () => coat(gray),
  face(head) {
    const fur = coat(0xfff9f5);
    groom(
      roundedHead(head, coat(gray, "kitten"), 0.927, 0.754, 0.77, 0.165, 0.058),
      32500,
      0.066,
      false,
      true,
    );
    const ribbon = bow(head, 0.604, 0.579, 0.453, 1.22);
    ribbon.name = "kitten-ribbon";
    ribbon.rotation.set(-0.28, 0.42, -0.46);
    const smile = group(head);
    for (const side of [-1, 1]) {
      const pad = ball(
        head,
        fur,
        side * 0.116,
        -0.234,
        0.683,
        0.157,
        0.094,
        0.121,
      );
      pad.rotation.z = side * 0.11;
      line(
        smile,
        0x9a4049,
        0.0065,
        [0, -0.269, 0.787],
        [side * 0.061, -0.31, 0.757],
        [side * 0.12, -0.32, 0.738],
        [side * 0.178, -0.303, 0.732],
      );
    }
    const nose = ball(head, 0xfa6177, 0, -0.211, 0.801, 0.064, 0.035, 0.034);
    const ng = (nose.geometry = nose.geometry.clone()),
      nv = ng.attributes.position;
    for (let i = 0; i < nv.count; i++)
      nv.setX(i, nv.getX(i) * (1 + 0.3 * nv.getY(i)));
    ng.computeVertexNormals();
    ball(head, glint, -0.017, -0.2, 0.831, 0.012, 0.006, 0.004);
    line(
      head,
      0xbc5260,
      0.006,
      [0, -0.225, 0.801],
      [0, -0.245, 0.792],
      [0, -0.271, 0.785],
    );
    return smile;
  },
  eye(head, s) {
    const e = group(head, s * 0.345, -0.103, 0.701);
    e.rotation.y = 0.31 * s;
    ball(e, 0x311921, 0, 0, 0, 0.185, 0.171, 0.068);
    ball(e, 0xfffaf4, 0, -0.018, 0.009, 0.178, 0.159, 0.067);
    ball(e, 0xeea01e, -s * 0.017, -0.007, 0.037, 0.144, 0.154, 0.067);
    ball(e, dark, -s * 0.017, 0.012, 0.056, 0.137, 0.14, 0.058);
    ball(e, glint, -0.051, 0.081, 0.111, 0.027);
    ball(e, glint, 0.047, 0.036, 0.115, 0.014);
    // Wrap every layer, including the highlights, onto one shallow dome.
    // Keep the glass normals for the original front-facing reflections.
    for (const layer of e.children) {
      const lens = layer as T.Mesh;
      const g = (lens.geometry = lens.geometry.clone()),
        points = g.attributes.position;
      for (let i = 0; i < points.count; i++) {
        const h = points.getY(i);
        if (lens.material !== glint && h < -0.48)
          points.setY(i, h + 0.49 * (h + 0.48) ** 2);
      }
      g.computeVertexNormals();
      for (let i = 0; i < points.count; i++) {
        const x = lens.position.x + points.getX(i) * lens.scale.x;
        const y = lens.position.y + points.getY(i) * lens.scale.y;
        const z = lens.position.z + points.getZ(i) * lens.scale.z;
        points.setZ(
          i,
          (catEyeSurface(x, y) + z * 0.135 - lens.position.z) / lens.scale.z,
        );
      }
    }
    lash(
      e,
      s,
      [
        [0.099, 0.126],
        [0.157, 0.095],
        [0.203, 0.103],
        [0.247, 0.149],
      ],
      0.014,
    );
    lash(
      e,
      s,
      [
        [0.144, 0.097],
        [0.18, 0.12],
        [0.198, 0.146],
      ],
      0.009,
    );

    const lid = eyelid(head, e, 0.156, 0.033);
    lash(
      lid,
      s,
      [
        [0.104, 0.005],
        [0.155, -0.013],
        [0.193, -0.009],
        [0.217, 0.016],
      ],
      0.012,
    );

    return { eye: e, lid };
  },
  ear(head, s) {
    const ear = group(head, s * 0.675, 0.39, -0.042);
    // Tapered ears, with a separate inset lining on the front.
    const outer = lathe(ear, coat(gray), [
      [0, -0.22],
      [0.295, -0.144],
      [0.333, 0.065],
      [0.243, 0.302],
      [0.077, 0.525],
      [0.032, 0.566],
      [0, 0.57],
    ]);
    outer.scale.z = 0.602;
    groom(outer, 3000, 0.031, false);
    const inset = lathe(ear, coat(0xff919c), [
      [0, -0.073],
      [0.224, 0.008],
      [0.213, 0.176],
      [0.128, 0.335],
      [0.036, 0.46],
      [0, 0.466],
    ]);
    inset.position.z = 0.109;
    inset.scale.z = 0.537;
    inset.rotation.x = -0.067;
    ear.rotation.y = s * 0.29;
    ear.scale.x = 1.07;

    return ear;
  },
  tail(body) {
    const tail = group(body, 0, 0.552, -0.404);
    // The resting tail points straight back along local -Z.
    const tip = new T.Vector3(0, 0.247, -1.116);
    const curve = new T.CatmullRomCurve3([
      new T.Vector3(),
      new T.Vector3(0, 0.009, -0.38),
      new T.Vector3(0, 0.074, -0.787),
      tip,
    ]);
    const tube = new T.TubeGeometry(curve, 48, 0.145, 20);
    groom(shape(tail, tube, coat(gray, "tail")), 4830, 0.046, false);
    ball(tail, coat(0x93818c), tip.x, tip.y, tip.z, 0.146);

    return tail;
  },
  dress(body, fur) {
    const { cloth, trim } = hoodie(body, true);
    return (arm) => sleeve(arm, cloth, trim, fur, true);
  },
  toeThread: 0xe89498,
  foot(leg) {
    ball(leg, 0xffa6b3, 0, -0.54, 0.09, 0.108, 0.04, 0.103);
    for (const toe of [-1, 0, 1])
      ball(
        leg,
        0xffb1bb,
        toe * 0.111,
        -0.515,
        0.246 - 0.037 * Math.abs(toe),
        0.044,
        0.042,
        0.052,
      );
  },
  animate({ tail, ears }, { time, step, pet, air }) {
    tail.rotation.y = tailSway(time);
    tail.rotation.x =
      0.028 * Math.sin(time * 2.4) + 0.035 * step + 0.105 * pet + 0.075 * air;
    ears.forEach(
      (ear, i) => (ear.rotation.z += 0.026 * Math.sin(time * 3 + i)),
    );
  },
};
