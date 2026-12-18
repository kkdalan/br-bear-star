import { metal as plate } from "./materials";
import * as T from "three";
import { ball, line, shape, type Paint } from "../core/shapes";
import { fabric, seam, polish } from "../characters/textiles";

const cream = 0xfff2cd,
  navy = 0x20365b,
  gold = 0xffbd45;
const palettes = {
  sailor: [cream, navy, navy],
  ranger: [0x27614f, 0x53965e, 0xe6bf73],
  berry: [0xe7435e, 0xffe6ce, 0xffc6bd],
  varsity: [0xb6273a, cream, navy],
  moon: [0x422870, 0x623ba2, gold],
  bee: [0xffb512, 0x442739, 0x442739],
  tux: [0x262139, 0x262139, 0x111023],
  festival: [0x1b6187, 0x1b6187, 0xf39877],
  denim: [0x295585, 0xef8c34, 0xa3c5df],
  armor: [0x6084a2, 0x374360, gold],
} as const;
export type Suit = keyof typeof palettes;
const suits = new Map<Suit, ReturnType<typeof tailor>>();

function band(p: T.Group, c: Paint, y: number, r: number, width: number) {
  const obj = shape(p, new T.TorusGeometry(r, width, 8, 56), c, 0, y);
  obj.rotation.x = Math.PI / 2;
  obj.scale.y = 0.89;
}
function shell(p: T.Group, c: Paint, profile: number[][]) {
  const cloth = c instanceof T.MeshPhysicalMaterial;
  const section = profile.map(([r, y]) => new T.Vector2(r, y));
  const mesh = shape(p, new T.LatheGeometry(section, cloth ? 96 : 56), c);
  if (cloth) {
    const pos = mesh.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i),
        z = pos.getZ(i),
        a = Math.atan2(x, z);
      const folds = Math.sin(13 * a + 3 * y) + 0.49 * Math.cos(19 * a - 6 * y);
      const volume = 1 + folds * 0.011 * Math.min(1, Math.abs(x) * 2.5);
      pos.setX(i, x * volume);
      pos.setZ(i, z * volume);
    }
    mesh.geometry.computeVertexNormals();
  }
  mesh.scale.z = 0.89;
  return mesh;
}
// Appliqués follow the curve of the front panel.
function patch(p: T.Group, c: Paint, outline: number[][], offset = 0) {
  const path = new T.Shape(outline.map(([x, y]) => new T.Vector2(x, y)));
  const geo = new T.ExtrudeGeometry(path, {
    depth: 0.012,
    bevelSize: 0.006,
    bevelThickness: 0.006,
    bevelSegments: 2,
  });
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i);
    pos.setZ(
      i,
      pos.getZ(i) +
        0.505 +
        offset -
        0.86 * x * x -
        Math.max(0, y - 0.85) * 0.24,
    );
  }
  geo.computeVertexNormals();
  shape(p, geo, c);
}
function tailor(id: Suit) {
  const [color, accent, trim] = palettes[id],
    metal = id === "armor";
  const main = metal ? plate(color) : fabric(color, 162, 65),
    sleeve = metal ? plate(accent) : fabric(accent, 62, 40);
  const body = new T.Group(),
    arm = new T.Group();
  const flared = id === "berry" || id === "moon" || id === "festival";
  const edge = flared ? 0.633 : 0.552,
    bottom = flared ? 0.283 : 0.375;
  shell(body, main, [
    [0, bottom],
    [edge - 0.028, bottom],
    [edge, bottom + 0.024],
    [edge, bottom + 0.06],
    [0.565, 0.59],
    [0.558, 0.803],
    [0.52, 0.963],
    [0.416, 1.15],
    [0, 1.19],
  ]);
  band(body, trim, bottom + 0.035, edge, 0.015);
  seam(body, bottom + 0.065, edge, 68, cream);
  const wide = id === "festival" || id === "moon";
  shell(arm, sleeve, [
    [0, -0.304],
    [wide ? 0.249 : 0.171, -0.304],
    [wide ? 0.25 : 0.193, -0.282],
    [0.221, -0.126],
    [0.212, -0.02],
    [0.171, 0.073],
    [0.096, 0.118],
    [0, 0.124],
  ]);
  band(arm, trim, -0.279, wide ? 0.248 : 0.186, 0.02);
  band(arm, metal ? gold : cream, -0.23, wide ? 0.24 : 0.207, 0.009);
  const dot = (x: number, y: number, c: Paint, r = 0.026, z = 0.514) =>
    ball(body, c, x, y, z - 0.86 * x * x, r, r, r * 0.55);
  const lapels = (c: Paint, depth = 0) => {
    for (const s of [-1, 1]) {
      line(
        body,
        c,
        0.047,
        [s * 0.38, 1.08, 0.284],
        [s * 0.265, 0.976, 0.424 + depth],
        [s * 0.135, 0.875, 0.5 + depth],
        [0, 0.78, 0.516 + depth],
      );
    }
  };
  const tie = (c: number) => {
    for (const s of [-1, 1])
      ball(body, c, s * 0.093, 0.872, 0.564, 0.099, 0.076, 0.04).rotation.z =
        s * 0.25;
    ball(body, c, 0, 0.872, 0.588, 0.05, 0.055, 0.04);
  };
  switch (id) {
    case "sailor":
      lapels(navy);
      for (const s of [-1, 1]) {
        line(
          body,
          0xd3343e,
          0.033,
          [0, 0.8, 0.56],
          [s * 0.03, 0.693, 0.537],
          [s * 0.08, 0.609, 0.52],
        );
        dot(s * 0.19, 0.586, gold);
      }
      dot(0, 0.795, 0xd3343e, 0.056, 0.568);
      band(body, navy, 0.49, 0.562, 0.015);
      break;
    case "ranger":
      shell(body, sleeve, [
        [0, 0.711],
        [0.63, 0.704],
        [0.651, 0.735],
        [0.602, 0.89],
        [0.47, 1.092],
        [0, 1.17],
      ]);
      band(body, trim, 0.735, 0.65, 0.016);
      ball(body, main, 0, 1.014, -0.38, 0.52, 0.33, 0.28);
      for (const s of [-1, 1])
        ball(
          body,
          0xa3cf6b,
          s * 0.075,
          0.84,
          0.554,
          0.052,
          0.115,
          0.027,
        ).rotation.z = -s * 0.75;
      dot(0, 0.77, gold, 0.055, 0.585);
      break;
    case "berry":
      for (let i = 0; i < 22; i++) {
        const a = (i * Math.PI) / 11;
        ball(
          body,
          cream,
          0.602 * Math.sin(a),
          0.313,
          0.54 * Math.cos(a),
          0.097,
          0.058,
          0.076,
        );
        dot(0.49 * Math.sin(a), 0.454 + 0.045 * (i % 2), cream, 0.019, 0.547);
      }
      for (const s of [-1, 1])
        ball(
          body,
          cream,
          s * 0.133,
          0.964,
          0.441,
          0.168,
          0.118,
          0.067,
        ).rotation.z = s * 0.24;
      ball(body, 0xffa1ad, 0, 0.75, 0.509, 0.139, 0.155, 0.044);
      for (const s of [-1, 0, 1]) {
        ball(
          body,
          0x487a46,
          s * 0.054,
          0.881,
          0.54,
          0.035,
          0.072,
          0.021,
        ).rotation.z = -s * 0.82;
        dot(0.051 * s, 0.746 - 0.056 * (1 - Math.abs(s)), cream, 0.012, 0.556);
      }
      break;
    case "varsity":
      band(body, navy, 0.457, 0.557, 0.032);
      band(body, cream, 0.46, 0.588, 0.009);
      line(
        body,
        cream,
        0.012,
        [0, 0.43, 0.504],
        [0, 0.807, 0.51],
        [0, 1.055, 0.445],
      );
      for (let i = 0; i < 5; i++) dot(0.044, 0.534 + i * 0.091, cream, 0.018);
      patch(
        body,
        cream,
        [
          [0.1, 0.9],
          [0.16, 0.7],
          [0.234, 0.7],
          [0.312, 0.9],
          [0.248, 0.9],
          [0.198, 0.76],
          [0.159, 0.9],
        ],
        0.012,
      );
      break;
    case "moon":
      lapels(gold);
      ball(body, sleeve, 0, 0.712, 0.514, 0.171, 0.171, 0.04);
      dot(-0.02, 0.715, gold, 0.124, 0.551);
      dot(0.026, 0.743, accent, 0.107, 0.56);
      for (const s of [-1, 1]) {
        dot(s * 0.22, 0.66, cream, 0.022);
        dot(s * 0.31, 0.558, gold, 0.029);
        dot(s * 0.14, 0.497, gold, 0.02, 0.536);
      }
      band(body, gold, 0.39, 0.625, 0.012);
      break;
    case "bee":
      for (const y of [0.52, 0.746])
        shell(body, sleeve, [
          [0.548, y - 0.067],
          [0.574, y - 0.062],
          [0.574, y + 0.058],
          [0.546, y + 0.067],
        ]);
      for (const s of [-1, 1])
        ball(
          body,
          0xe8f7ff,
          s * 0.31,
          0.889,
          -0.491,
          0.225,
          0.405,
          0.113,
        ).rotation.z = -s * 0.58;
      tie(0x4b2833);
      break;
    case "tux":
      patch(
        body,
        cream,
        [
          [-0.245, 1.034],
          [0, 0.544],
          [0.245, 1.034],
        ],
        0.008,
      );
      lapels(0x555065, 0.018);
      tie(0xc81e36);
      for (let i = 0; i < 3; i++) dot(0, 0.751 - i * 0.076, navy, 0.019, 0.54);
      patch(
        body,
        cream,
        [
          [0.216, 0.704],
          [0.245, 0.761],
          [0.269, 0.725],
          [0.312, 0.751],
          [0.328, 0.704],
        ],
        0.014,
      );
      break;
    case "festival":
      for (const s of [-1, 1])
        line(
          body,
          cream,
          0.039,
          [s * 0.31, 1.05, 0.379],
          [s * 0.14, 0.893, 0.492],
          [0, 0.789, 0.513],
          [-s * 0.254, 0.61, 0.46],
        );
      shell(body, sleeve, [
        [0.55, 0.55],
        [0.583, 0.55],
        [0.583, 0.695],
        [0.55, 0.696],
      ]);
      band(body, trim, 0.63, 0.588, 0.059);
      band(body, gold, 0.63, 0.648, 0.009);
      for (const [x, y] of [
        [-0.251, 0.79],
        [0.286, 0.846],
        [0.1, 0.462],
        [-0.322, 0.411],
      ]) {
        for (let i = 0; i < 5; i++)
          dot(
            x + 0.05 * Math.cos(i * 1.257),
            y + 0.05 * Math.sin(i * 1.257),
            cream,
            0.032,
            y < 0.5 ? 0.55 : 0.511,
          );
        dot(x, y, gold, 0.031, y < 0.5 ? 0.552 : 0.52);
      }
      break;
    case "denim":
      shell(body, sleeve, [
        [0.552, 0.752],
        [0.57, 0.76],
        [0.559, 0.858],
        [0.509, 1],
        [0.37, 1.16],
        [0, 1.18],
      ]);
      for (const s of [-1, 1]) {
        line(
          body,
          main,
          0.055,
          [s * 0.292, 1.059, 0.402],
          [s * 0.24, 0.931, 0.472],
          [s * 0.211, 0.754, 0.487],
        );
        dot(s * 0.205, 0.798, gold, 0.037, 0.565);
      }
      patch(
        body,
        main,
        [
          [-0.249, 0.814],
          [-0.236, 0.578],
          [0, 0.51],
          [0.236, 0.578],
          [0.249, 0.814],
        ],
        0.023,
      );
      line(
        body,
        trim,
        0.008,
        [-0.136, 0.718, 0.529],
        [0, 0.718, 0.55],
        [0.136, 0.718, 0.529],
      );
      break;
    case "armor":
      for (const y of [0.504, 0.619, 0.734])
        band(body, accent, y, 0.568, 0.031);
      shell(body, plate(0xb6c5d0), [
        [0, 0.692],
        [0.58, 0.722],
        [0.611, 0.84],
        [0.544, 1.011],
        [0.409, 1.13],
        [0, 1.136],
      ]);
      band(body, gold, 0.727, 0.581, 0.022);
      for (const s of [-1, 1])
        line(
          body,
          gold,
          0.022,
          [s * 0.38, 1.016, 0.365],
          [s * 0.28, 0.912, 0.473],
          [0, 0.798, 0.568],
        );
      shape(
        body,
        new T.OctahedronGeometry(0.115),
        polish(0x13a7b7),
        0,
        0.844,
        0.567,
      );
      for (const s of [-1, 1])
        for (let i = 0; i < 3; i++) {
          const x = s * (0.145 + i * 0.111);
          dot(x, 0.765, plate(0xd19746), 0.019, 0.542);
        }
      ball(arm, plate(0xa9bace), 0, -0.046, 0, 0.262, 0.207, 0.26);
      band(arm, plate(0xd19746), -0.104, 0.257, 0.019);
      for (let i = -1; i <= 1; i++)
        ball(
          arm,
          plate(0xd19746),
          i * 0.114,
          -0.084,
          0.259 - 0.028 * Math.abs(i),
          0.022,
        );
  }
  return { body, arm };
}

export function garment(id: Suit) {
  if (!suits.has(id)) suits.set(id, tailor(id));
  return suits.get(id)!;
}
export function outfitModel(id: Suit) {
  const { body, arm } = garment(id),
    outfit = body.clone();
  for (const side of [-1, 1]) {
    const sleeve = arm.clone();
    sleeve.position.set(0.472 * side, 1, 0);
    sleeve.rotation.z = 0.45 * side;
    outfit.add(sleeve);
  }
  return outfit;
}
