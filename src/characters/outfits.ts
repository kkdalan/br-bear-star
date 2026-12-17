import * as T from "three";
import { ball, group, lathe, line, shape, type Paint } from "../core/shapes";

import { fabric, seam } from "./textiles";
import { groom } from "./groom";
const satin = fabric(0xff849e, 48, 24, true);
export function bow(
  parent: T.Group,
  x: number,
  y: number,
  z: number,
  scale: number,
) {
  const knot = group(parent, x, y, z);
  knot.scale.setScalar(scale);
  for (const side of [-1, 1]) {
    const wing = ball(knot, satin, side * 0.121, 0, 0, 0.119, 0.12, 0.063);
    const geo = (wing.geometry = wing.geometry.clone()),
      v = geo.attributes.position;
    for (let i = 0; i < v.count; i++) {
      const u = v.getX(i) * side,
        h = v.getY(i);
      v.setY(i, h * (0.85 + 0.57 * u));
      v.setZ(i, v.getZ(i) - 0.33 * Math.exp(-h * h * 24) * (1 - u));
    }
    geo.computeVertexNormals();
  }
  ball(knot, 0xffa2b5, 0, 0, 0.026, 0.052, 0.061, 0.054);
  return knot;
}
function ring(p: T.Group, y: number, r: number, t: number, c: Paint) {
  const m = shape(p, new T.TorusGeometry(r, t, 10, 64), c, 0, y, 0);
  m.rotation.x = Math.PI / 2;
  m.scale.y = 0.89;
  return m;
}
export function hoodie(body: T.Group, cat: boolean) {
  const color = cat ? 0xffabb8 : 0x7fc2fa,
    cloth = fabric(color, 144, 56),
    trim = cat ? 0xee879b : 0x509cd9;
  const top = lathe(body, fabric(color, 160, 78), [
    [0, 0.363],
    [0.494, 0.362],
    [0.557, 0.409],
    [0.561, 0.525],
    [0.55, 0.805],
    [0.501, 1.027],
    [0.398, 1.185],
    [0, 1.215],
  ]);
  top.scale.z = 0.89;
  const geo = top.geometry,
    pos = geo.attributes.position;
  const tones = [];
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i),
      a = Math.atan2(pos.getX(i), pos.getZ(i));
    const crease = Math.sin(10 * a + 5 * y) + 0.42 * Math.cos(16 * a - 4 * y);
    const volume = 1 + 0.019 * crease * Math.exp(-Math.pow((y - 0.62) * 5, 2));
    pos.setX(i, pos.getX(i) * volume);
    pos.setZ(i, pos.getZ(i) * volume);
    const ao =
      1 -
      0.42 * T.MathUtils.smoothstep(y, 0.78, 1.07) -
      0.23 * Math.pow(Math.abs(Math.sin(a)), 8) +
      0.038 * crease;
    tones.push(ao, ao, ao);
  }
  geo.setAttribute("color", new T.Float32BufferAttribute(tones, 3));
  geo.computeVertexNormals();
  (top.material as T.MeshStandardMaterial).vertexColors = true;
  seam(body, 0.403, 0.56, 70, cat ? 0xffdee5 : 0xbce2ff);

  ring(body, 0.425, 0.55, 0.012, trim);
  ring(body, 0.377, 0.536, 0.016, cloth);
  const hood = ball(body, cloth, 0, 1.01, -0.386, 0.552, 0.319, 0.258);
  hood.rotation.x = 0.37;
  line(
    body,
    cloth,
    0.095,
    [-0.222, 1.095, -0.504],
    [-0.449, 1.157, -0.263],
    [-0.473, 1.139, 0.071],
    [-0.292, 1.074, 0.365],
    [0, 1, 0.468],
    [0.292, 1.074, 0.365],
    [0.473, 1.139, 0.071],
    [0.449, 1.157, -0.263],
    [0.222, 1.095, -0.504],
  );
  for (const side of [-1, 1]) {
    line(
      body,
      trim,
      0.011,
      [0, 0.922, 0.502],
      [side * 0.263, 0.983, 0.421],
      [side * 0.47, 1.057, 0.191],
    );
  }
  if (cat) {
    bow(body, 0, 0.965, 0.546, 0.83);
    // Tiny embroidered rabbit motif, with no lettering.
    ball(body, 0xfff7ed, 0, 0.687, 0.494, 0.139, 0.102, 0.024);
    for (const s of [-1, 1]) {
      ball(
        body,
        0xfff7ed,
        s * 0.088,
        0.78,
        0.493,
        0.033,
        0.067,
        0.018,
      ).rotation.z = -s * 0.42;
      ball(body, 0xa46059, s * 0.054, 0.691, 0.517, 0.012);
    }
    ball(body, 0xff8995, 0, 0.67, 0.52, 0.014, 0.01, 0.006);
  } else {
    for (const side of [-1, 1]) {
      line(
        body,
        0xbde1fc,
        0.016,
        [side * 0.12, 0.986, 0.532],
        [side * 0.14, 0.88, 0.511],
        [side * 0.151, 0.762, 0.505],
      );
      ball(body, 0x387bb8, side * 0.151, 0.747, 0.508, 0.021, 0.038, 0.021);
    }
  }
  return { cloth: fabric(color, 64, 36), trim };
}
export function sleeve(
  arm: T.Group,
  cloth: Paint,
  trim: number,
  fur: Paint,
  cat: boolean,
) {
  ball(arm, cloth, 0, -0.146, 0, 0.208, 0.254, 0.217);
  ring(arm, -0.307, 0.158, 0.035, cloth);
  ring(arm, -0.284, 0.175, 0.009, trim);
  const paw = group(arm, 0, -0.438, 0.03);
  seam(arm, -0.311, 0.193, 30, cat ? 0xffdee5 : 0xbce2ff);
  groom(ball(paw, fur, 0, 0, 0, 0.175, 0.192, 0.182), 2550, 0.135, !cat);
  if (cat) {
    ball(paw, 0xff9da8, 0, -0.021, -0.175, 0.073, 0.056, 0.018);
    for (const s of [-1, 0, 1])
      ball(
        paw,
        0xffadba,
        s * 0.083,
        -0.084 + 0.042 * Math.abs(s),
        -0.147,
        0.031,
        0.035,
        0.024,
      );
  }
  return paw;
}
