import * as T from "three";
import {
  group,
  line,
  lathe,
  shape,
  type Paint,
  type Point,
} from "../../core/shapes";
import { brass, milk, sides } from "./kit";
import type { Style } from "./styles";

export const profiles = {
  fashion: {
    hair: 0x502a22,
    skin: 0xffbea0,
    iris: 0x346958,
    width: 0.95,
    height: 1,
    stature: 1.01,
  },
  book: {
    hair: 0x271b2a,
    skin: 0xffb78d,
    iris: 0x7d402c,
    width: 1,
    height: 0.99,
    stature: 0.99,
  },
  salon: {
    hair: 0x8d3c21,
    skin: 0xe29b6c,
    iris: 0x487048,
    width: 0.94,
    height: 1.06,
    stature: 1.05,
  },
  weapon: {
    hair: 0x341e17,
    skin: 0xc78256,
    iris: 0x69341c,
    width: 1.04,
    height: 1.06,
    stature: 1.09,
  },
  item: {
    hair: 0xb7632d,
    skin: 0xffcba3,
    iris: 0x386688,
    width: 0.96,
    height: 1.04,
    stature: 1,
  },
  kitchen: {
    hair: 0x3a2322,
    skin: 0xeaa27a,
    iris: 0x854725,
    width: 0.97,
    height: 1,
    stature: 0.972,
  },
  chef: {
    hair: 0x534445,
    skin: 0xf2af7a,
    iris: 0x55352b,
    width: 1.08,
    height: 1,
    stature: 1.057,
  },
};
export type Job = keyof typeof profiles;
const orb = new T.SphereGeometry(1, 20, 14);
export function oval(
  p: T.Object3D,
  c: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h = w,
  d = w,
) {
  const m = shape(p, orb, c, x, y, z);
  m.scale.set(w, h, d);
  return m;
}
const glint = new T.MeshBasicMaterial({ color: 0xfffff5 });
const pupil = new T.MeshStandardMaterial({ color: 0x1a1014, roughness: 0.18 });
const shell = new T.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.77,
});

// Tint the cheeks in the face mesh so blush follows the contour in profile.
function cheeks(head: T.Group, skin: number) {
  const g = new T.SphereGeometry(1, 58, 42),
    v = g.attributes.position,
    colors = [];
  for (let i = 0; i < v.count; i++) {
    const x = v.getX(i),
      y = v.getY(i),
      z = v.getZ(i);
    const flush = Math.exp(
      -(((Math.abs(x) - 0.58) / 0.24) ** 2 + ((y + 0.245) / 0.157) ** 2),
    );
    const c = new T.Color(skin).lerp(
      new T.Color(0xe0584e),
      Math.max(0, z) * 0.58 * flush,
    );
    colors.push(c.r, c.g, c.b);
    const jaw = T.MathUtils.smoothstep(-y, 0.21, 0.96);
    v.setXYZ(
      i,
      0.387 * x * (1 - 0.134 * jaw),
      0.398 * y,
      0.368 * z + 0.038 * jaw,
    );
  }
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  shape(head, g, shell, 0, 0, 0);
}

// Taper each sweep of hair toward its tip, with narrower strands along the comb.
function lock(parent: T.Group, hair: Paint, points: Point[], r: number) {
  const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
  const tube = new T.TubeGeometry(path, 16, r, 9);
  const v = tube.attributes.position;
  for (let i = 0; i <= 16; i++) {
    const t = i / 16,
      p = path.getPointAt(t);
    for (let j = 0; j < 10; j++) {
      const n = i * 10 + j;
      const q = new T.Vector3()
        .fromBufferAttribute(v, n)
        .lerp(p, 0.07 + 0.87 * t ** 3);
      v.setXYZ(n, q.x, q.y, q.z);
    }
  }
  tube.computeVertexNormals();
  shape(parent, tube, hair, 0, 0, 0);
}
function coiffure(head: T.Group, job: Job, hair: number, s: Style) {
  const top = new T.MeshStandardMaterial({ color: hair, roughness: 0.58 });
  const shine = new T.Color(hair).lerp(new T.Color(0xffc091), 0.089).getHex();
  oval(head, top, 0, 0.096, -0.082, 0.414, 0.391, 0.386);
  const bob = job === "fashion",
    short = job === "weapon" || job === "chef" || job === "item";
  if (bob) oval(head, top, 0, -0.026, -0.209, 0.438, 0.442, 0.27);
  const split = job === "book" || job === "salon" ? -0.136 : 0.118;
  for (const side of sides) {
    for (let i = 0; i < 4; i++) {
      const tip = short ? -0.03 : bob ? -0.398 : -0.225;
      const points: Point[] = [
        [split, 0.368 + i * 0.015, 0.183 - i * 0.035],
        [0.17 * side, 0.276 + i * 0.027, 0.244 - i * 0.029],
        [side * (0.337 + i * 0.009), 0.142, 0.134 - i * 0.023],
        [side * (0.382 + i * 0.009), tip, -0.04 - i * 0.039],
      ];
      lock(head, top, points, 0.081);
      if (i < 2)
        lock(
          head,
          shine,
          points.map(([x, y, z]) => [x + side * 0.014, y + 0.028, z + 0.065]),
          0.0055,
        );
    }
  }
  if (job === "item" || job === "salon") {
    for (let i = -2; i <= 2; i++)
      lock(
        head,
        top,
        [
          [0.15, 0.392, 0.19],
          [0.095 * i, 0.414, 0.265],
          [-0.12 + 0.09 * i, 0.206, 0.264],
          [-0.192 + 0.078 * i, 0.067 + i * 0.034, 0.234],
        ],
        0.079,
      );
  }
  if (job === "weapon") {
    for (let i = -2; i <= 2; i++)
      lock(
        head,
        top,
        [
          [i * 0.098, 0.25, 0.222],
          [i * 0.103 - 0.038, 0.406, 0.171],
          [i * 0.095 - 0.071, 0.47, -0.049],
          [i * 0.114 - 0.16, 0.36, -0.25],
        ],
        0.09,
      );
    for (const j of sides)
      lock(
        head,
        top,
        [
          [j * 0.362, -0.06, 0.066],
          [j * 0.328, -0.186, 0.114],
          [j * 0.155, -0.313, 0.204],
          [0, -0.34, 0.198],
        ],
        0.054,
      );
  } else if (job === "book" || job === "kitchen") {
    oval(head, top, 0, 0.417, -0.214, 0.204, 0.181, 0.192);
    if (job === "book") {
      for (const j of sides)
        oval(
          head,
          s.stripe,
          j * 0.112,
          0.414,
          0.121,
          0.139,
          0.084,
          0.064,
        ).rotation.z = j * 0.45;
      oval(head, brass, 0, 0.419, 0.177, 0.049);
    } else
      line(
        head,
        milk,
        0.035,
        [-0.384, 0.116, 0.105],
        [-0.275, 0.372, 0.041],
        [0, 0.479, 0.04],
        [0.274, 0.372, 0.041],
        [0.384, 0.116, 0.105],
      );
  } else if (job === "fashion") {
    const hat = group(head, -0.064, 0.378, -0.014);
    hat.rotation.z = 0.22;
    oval(hat, s.stripe, 0, 0.054, 0, 0.424, 0.146, 0.39);
    oval(hat, s.sash, 0, 0.194, 0, 0.046, 0.028, 0.046);
  } else if (job === "salon") {
    const tie = group(head, 0, 0.211, -0.401);
    oval(tie, s.stripe, 0, 0, 0, 0.151, 0.145, 0.103);
    for (let i = -2; i <= 2; i++)
      lock(
        tie,
        top,
        [
          [0, 0.027, 0],
          [0.044 * i, 0.042, -0.156],
          [0.066 * i, -0.277, -0.168],
          [0.056 * i, -0.64, -0.092],
        ],
        0.096,
      );
  } else if (job === "chef") {
    const hat = group(head, 0, 0.313, 0);
    lathe(hat, milk, [
      [0, 0],
      [0.329, 0.006],
      [0.338, 0.146],
      [0.377, 0.238],
      [0, 0.309],
    ]);
    for (let i = 0; i < 9; i++)
      oval(
        hat,
        0xfff8ec,
        0.26 * Math.cos(i * 0.698),
        0.231,
        0.26 * Math.sin(i * 0.698),
        0.134,
        0.144,
        0.131,
      );
    lathe(hat, s.trim, [
      [0.332, 0.029],
      [0.343, 0.043],
      [0.337, 0.062],
    ]);
  }
}

export function face(head: T.Group, job: Job, s: Style, female: boolean) {
  const { skin, hair, width, height, iris } = profiles[job];
  head.scale.set(width, height, 1);
  cheeks(head, skin);
  coiffure(head, job, hair, s);
  const eyes = sides.map((j) => {
    oval(head, skin, j * 0.376, -0.065, 0.004, 0.072, 0.094, 0.055);
    oval(head, 0xd88163, j * 0.393, -0.054, 0.043, 0.032, 0.052, 0.021);
    if (female)
      oval(
        head,
        job === "salon" ? brass : milk,
        j * 0.396,
        -0.141,
        0.031,
        0.024,
      );
    const orbit = group(head, j * 0.153, -0.016, 0.336);
    orbit.rotation.y = j * 0.393;
    const eye = group(orbit);
    eye.scale.set(0.94, 1, 0.21);
    oval(eye, 0xfff4df, 0, 0, 0, 0.077, 0.081, 0.036);
    oval(eye, iris, -j * 0.004, 0, 0.018, 0.063, 0.077, 0.034);
    oval(eye, pupil, -j * 0.004, 0.011, 0.035, 0.051, 0.059, 0.026);
    oval(eye, glint, -0.018, 0.039, 0.059, 0.016);
    oval(eye, glint, 0.023, 0.001, 0.061, 0.006);
    line(
      eye,
      0x3e231e,
      0.007,
      [-0.071, 0.033, 0.003],
      [0, 0.08, 0.011],
      [0.071, 0.03, 0.003],
    );
    if (female)
      line(
        eye,
        hair,
        0.006,
        [j * 0.041, 0.064, 0.005],
        [j * 0.074, 0.056, 0],
        [j * 0.094, 0.07, 0],
      );
    line(
      orbit,
      hair,
      female ? 0.009 : 0.014,
      [-j * 0.062, 0.115, -0.011],
      [j * 0.01, 0.146, -0.016],
      [j * 0.074, 0.123, -0.026],
    );
    const lid = line(
      orbit,
      0x40201b,
      0.01,
      [-0.07, -0.011, 0.003],
      [0, 0.03, 0.011],
      [0.07, -0.011, 0.003],
    );
    if (job === "book" || job === "item") {
      const rim = job === "book" ? 0x612c22 : brass;
      shape(
        orbit,
        new T.TorusGeometry(0.11, job === "book" ? 0.01 : 0.006, 7, 36),
        rim,
        0,
        0,
        0.038,
      );
      line(
        orbit,
        rim,
        0.008,
        [0.103 * j, 0.014, 0.039],
        [0.151 * j, 0.017, 0.019],
        [0.29 * j, 0.014, -0.229],
      );
    }
    return { eye, lid };
  });
  if (job === "book" || job === "item")
    line(
      head,
      brass,
      0.009,
      [-0.039, -0.007, 0.401],
      [0, 0.013, 0.398],
      [0.039, -0.007, 0.401],
    );
  oval(head, skin, 0, -0.069, 0.35, 0.035, 0.061, 0.034);
  oval(head, 0xf19671, 0, -0.093, 0.371, 0.043, 0.028, 0.031);
  line(
    head,
    0x8f392d,
    0.009,
    [-0.08, -0.147, 0.335],
    [0, -0.183, 0.334],
    [0.08, -0.147, 0.335],
  );
  if (job === "chef")
    for (const j of sides)
      oval(
        head,
        hair,
        0.066 * j,
        -0.135,
        0.353,
        0.081,
        0.025,
        0.029,
      ).rotation.z = j * 0.17;
  return (t: number, greeting: number) => {
    const blink = Math.min(1, Math.abs(Math.sin(t * 0.955)) * 14, 1 - greeting);
    for (const { eye, lid } of eyes) {
      eye.scale.y = Math.max(0.04, blink);
      eye.visible = blink > 0.2;
      lid.visible = !eye.visible;
    }
  };
}
