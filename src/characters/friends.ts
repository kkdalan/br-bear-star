import * as T from "three";
import { ball, group, lathe, line, shape, type Paint } from "../core/shapes";
import { cast } from "../config/settings";
import { coat } from "./coat";
import { groom } from "./groom";
import { bow, hoodie, sleeve } from "./outfits";

import { polish } from "./textiles";
const dark = polish(0x170e13);
const glint = new T.MeshBasicMaterial({ color: 0xfffdfa });
const gray = 0xb5a6ae;
function face(head: T.Group, fur: Paint, cat: boolean) {
  const skull = ball(
    head,
    cat ? coat(gray, "kitten") : coat(cast[0].fur, "bearFace"),
    0,
    0,
    0,
    0.927,
    cat ? 0.754 : 0.79,
    0.77,
  );
  const geo = (skull.geometry = skull.geometry.clone()),
    v = geo.attributes.position;
  for (let i = 0; i < v.count; i++) {
    const y = v.getY(i),
      k = 1 - (cat ? 0.165 : 0.071) * y;
    // Broader, flatter lower cheeks meet the chin just beneath the muzzle.
    const lower = Math.max(0, -y);
    const jaw =
      y * (1.055 - 0.055 * y * y) + lower ** 4 * (cat ? 0.058 : 0.158);
    v.setXYZ(i, v.getX(i) * k, jaw, v.getZ(i) * k);
  }
  geo.computeVertexNormals();
  groom(skull, cat ? 32500 : 42500, cat ? 0.066 : 0.071, !cat, true);
  if (cat) {
    const ribbon = bow(head, 0.604, 0.579, 0.453, 1.22);
    ribbon.rotation.set(-0.28, 0.42, -0.46);
    // Two white cheek pads overlap the mouth, leaving a small open smile.
    ball(head, 0x971e2e, 0, -0.331, 0.726, 0.107, 0.087, 0.041);
    ball(head, 0xff7b86, 0, -0.381, 0.749, 0.064, 0.039, 0.014);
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
        head,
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
  } else {
    groom(
      ball(head, coat(0xfff7f1), 0, -0.235, 0.7, 0.518, 0.34, 0.198),
      5600,
      0.034,
      false,
    );
    ball(head, polish(0x462421), 0, -0.069, 0.875, 0.127, 0.078, 0.061);
    line(
      head,
      0x513129,
      0.006,
      [0, -0.114, 0.887],
      [0, -0.195, 0.898],
      [0, -0.26, 0.898],
      [0, -0.318, 0.894],
    );
  }
}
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

function makeEye(head: T.Group, cat: boolean, s: number) {
  const e = group(
    head,
    s * (cat ? 0.345 : 0.359),
    cat ? -0.103 : 0.078,
    cat ? 0.701 : 0.708,
  );
  e.rotation.y = 0.31 * s;
  if (cat) {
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
  } else {
    ball(e, dark, 0, 0, 0, 0.072, 0.074, 0.061);
    ball(e, glint, -0.023, 0.026, 0.054, 0.009);
  }
  return e;
}
function makeEar(
  head: T.Group,
  s: number,
  fur: Paint,
  cat: boolean,
  inner: number,
) {
  const ear = group(
    head,
    s * (cat ? 0.675 : 0.746),
    cat ? 0.39 : 0.405,
    -0.042,
  );
  if (cat) {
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
    const inset = lathe(ear, coat(inner), [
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
  } else {
    groom(ball(ear, fur, 0, 0.062, 0, 0.293, 0.282, 0.16), 4100, 0.116, true);
    ball(ear, coat(inner, "teddy"), 0, 0.069, 0.067, 0.195, 0.19, 0.108);
  }
  return ear;
}
function makeTail(body: T.Group, cat: boolean, fur: Paint) {
  const tail = group(body, 0, 0.552, -0.404);
  if (cat) {
    const curve = new T.CatmullRomCurve3([
      new T.Vector3(),
      new T.Vector3(0.27, 0.056, -0.332),
      new T.Vector3(0.685, 0.231, -0.512),
      new T.Vector3(0.887, 0.493, -0.453),
    ]);
    const tube = new T.TubeGeometry(curve, 48, 0.145, 20);
    groom(shape(tail, tube, coat(gray, "tail")), 4200, 0.046, false);
    ball(tail, coat(0x93818c), 0.887, 0.493, -0.453, 0.146);
  } else ball(tail, fur, 0, 0, -0.092, 0.159);
  return tail;
}
export function createFriend(scene: T.Scene, index: number) {
  const cfg = cast[index],
    cat = index === 1,
    fur = coat(cfg.fur, cat ? "cream" : "teddy");
  const root = group(scene, cfg.x),
    body = group(root),
    head = group(body, 0, cat ? 1.863 : 1.856, 0.02);
  root.scale.setScalar(cfg.scale);
  const legs = [],
    arms = [],
    ears = [],
    eyes = [],
    lids = [],
    paws = [];
  const { cloth, trim } = hoodie(body, cat);
  const tail = makeTail(body, cat, fur);
  face(head, fur, cat);
  for (const s of [-1, 1]) {
    const leg = group(body, s * 0.246, 0.482, 0);
    legs.push(leg);
    groom(
      ball(leg, fur, 0, -0.216, 0.027, 0.219, 0.269, 0.246),
      3050,
      0.114,
      !cat,
    );
    ball(
      leg,
      cat ? 0xffa6b3 : 0x93592f,
      0,
      -0.46,
      0.027,
      cat ? 0.082 : 0.125,
      0.038,
      cat ? 0.079 : 0.134,
    );
    if (cat)
      for (const toe of [-1, 0, 1])
        ball(
          leg,
          0xffb1bb,
          toe * 0.084,
          -0.433,
          0.146 - 0.03 * Math.abs(toe),
          0.035,
          0.03,
          0.04,
        );
    const arm = group(body, s * 0.456, 1.03, 0);
    arms.push(arm);
    paws.push(sleeve(arm, cloth, trim, fur, cat));
    ears.push(makeEar(head, s, fur, cat, cfg.inner));
    const eye = makeEye(head, cat, s);
    eyes.push(eye);
    const lid = group(head);
    lid.position.copy(eye.position);
    lid.rotation.copy(eye.rotation);
    const width = cat ? 0.156 : 0.095;
    line(
      lid,
      0x331f20,
      0.019,
      [-width, -0.018, cat ? 0.022 : 0.037],
      [0, 0.032, cat ? 0.033 : 0.054],
      [width, -0.018, cat ? 0.022 : 0.037],
    );
    if (cat) {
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
    }
    lids.push(lid);
  }
  return { root, body, head, legs, arms, ears, eyes, lids, paws, tail, cat };
}
export type Friend = ReturnType<typeof createFriend>;
