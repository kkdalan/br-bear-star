import { materials } from "./materials";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const yAxis = new T.Vector3(0, 1, 0);
export const pos = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export function offset(
  origin: T.Vector3,
  yaw: number,
  dist: number,
  rise: number,
) {
  return pos(
    origin.x + Math.sin(yaw) * dist,
    origin.y + rise,
    origin.z + Math.cos(yaw) * dist,
  );
}
function turn(profile: number[][], sides = 12) {
  return new T.LatheGeometry(
    profile.map(([x, y]) => new T.Vector2(x, y)),
    sides,
  );
}
// A slightly uneven pollen cushion with ochre grains on the exposed side.
function pollen() {
  const g = new T.SphereGeometry(1, 12, 8);
  const p = g.attributes.position,
    col: number[] = [];
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i),
      m = 0.96 + 0.065 * Math.cos(17 * p.getX(i) + 12 * p.getZ(i) + 8 * y);
    p.setXYZ(i, p.getX(i) * m, (y * 0.72 + 0.16) * m, p.getZ(i) * m);
    col.push(0.88 + 0.23 * y, 0.69 + 0.36 * y, 0.42 + 0.26 * y);
  }
  g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}
// Curved blades have a centre ridge and a solid, rounded underside.
// Local +Z points to the tip. The root is attached to a stem, not its centre.
function blade(petal = false) {
  const geom = new T.BufferGeometry(),
    vertices: number[] = [],
    indices: number[] = [];
  const widths = petal
    ? [0.19, 0.36, 0.48, 0.51, 0.39, 0.09]
    : [0.12, 0.35, 0.5, 0.43, 0.26, 0.024];
  const rows = widths.length;
  for (let j = 0; j < rows; j++) {
    const t = j / (rows - 1),
      w = widths[j],
      y = petal
        ? 0.23 * t * t + 0.064 * Math.sin(3.1 * t)
        : 0.16 * Math.sin(t * Math.PI) - 0.19 * t * t;
    const h = petal ? 0.026 : 0.016;
    vertices.push(
      -w,
      y,
      t,
      0,
      y + (petal ? -0.036 : 0.038),
      t,
      w,
      y,
      t,
      0,
      y - h,
      t,
    );
    if (j === 0) continue;
    for (let i = 0; i < 4; i++) {
      const a = (j - 1) * 4 + i,
        b = (j - 1) * 4 + ((i + 1) % 4);
      indices.push(a, a + 4, b, b, a + 4, b + 4);
    }
  }
  const n = (rows - 1) * 4;
  indices.push(0, 1, 2, 0, 2, 3, n, n + 2, n + 1, n, n + 3, n + 2);
  geom.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  // Tightly packed roots receive less skylight than the thin outer edge.
  const tones = [];
  for (let row = 0; row < rows; row++) {
    const t = row / (rows - 1);
    for (let edge = 0; edge < 4; edge++) {
      const exposure = (0.54 + 0.59 * Math.sqrt(t)) * (edge === 3 ? 0.84 : 1);
      tones.push(
        exposure * (0.88 + 0.34 * t),
        exposure,
        exposure * (1.11 - 0.27 * t),
      );
    }
  }
  geom.setAttribute("color", new T.Float32BufferAttribute(tones, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}
// The centre is separate so each species can choose its own pollen colour.
function blossom() {
  const g = new T.BufferGeometry(),
    v: number[] = [],
    ix: number[] = [];
  // Curl the rim of each petal separately so the edges cast small shadows.
  for (let k = 0; k < 7; k++) {
    const a = (k * Math.PI * 2) / 7,
      start = v.length / 3;
    for (let i = 0; i <= 5; i++)
      for (let j = -1; j <= 1; j++) {
        const t = i / 5,
          w =
            j * (0.035 + 0.32 * Math.pow(Math.sin(t * Math.PI * 0.956), 0.62));
        const r = 0.068 + t * (0.9 + 0.081 * Math.sin(3.1 * k)) - 0.05 * j * j;
        v.push(
          r * Math.sin(a) + w * Math.cos(a),
          -0.09 +
            0.27 * t * t +
            0.074 * j * j +
            0.069 * t * Math.sin(k * 2.6) +
            0.034 * j,
          r * Math.cos(a) - w * Math.sin(a),
        );
        if (i > 0 && j > -1) {
          const n = start + i * 3 + j + 1;
          ix.push(n - 4, n - 1, n, n - 4, n, n - 3);
        }
      }
  }
  g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  return g;
}
export const parts = {
  stud: pollen(),
  stem: new T.CylinderGeometry(1, 1, 1, 8),
  joint: new T.SphereGeometry(0.91, 8, 6),
  limb: new T.CylinderGeometry(0.73, 1, 1, 8, 1, false, Math.PI / 8),
  brick: new RoundedBoxGeometry(1, 1, 1, 1, 0.068),
  leaf: blade(),
  petal: blade(true),
  blossom: blossom(),
  vessel: turn(
    [
      [0, 0],
      [0.71, 0],
      [0.79, 0.065],
      [0.91, 0.77],
      [1, 0.8],
      [1, 0.966],
      [0.953, 1],
      [0.83, 1],
      [0.8, 0.85],
      [0, 0.85],
    ],
    20,
  ),
};
type Piece = keyof typeof parts;
// Group repeated parts per tree or meadow tile. The same meshes serve all colours.
export class Kit {
  private groups = new Map<Piece, { matrix: T.Matrix4; color: T.Color }[]>();
  add(
    key: Piece,
    color: number,
    p: T.Vector3,
    w: number,
    h = w,
    d = w,
    rot = new T.Quaternion(),
  ) {
    let group = this.groups.get(key);
    if (!group) {
      group = [];
      this.groups.set(key, group);
    }
    group.push({
      matrix: new T.Matrix4().compose(p, rot, pos(w, h, d)),
      color: new T.Color(color),
    });
  }
  rod(
    a: T.Vector3,
    b: T.Vector3,
    r: number,
    color: number,
    key: Piece = "stem",
  ) {
    const axis = b.clone().sub(a);
    this.add(
      key,
      color,
      a.clone().lerp(b, 0.5),
      r,
      axis.length() + r * 0.16,
      r,
      new T.Quaternion().setFromUnitVectors(yAxis, axis.normalize()),
    );
  }
  leaf(
    origin: T.Vector3,
    yaw: number,
    rise: number,
    len: number,
    width: number,
    color: number,
    roll = 0,
    petal = false,
  ) {
    const q = new T.Quaternion().setFromEuler(
      new T.Euler(-rise, yaw, roll, "YXZ"),
    );
    this.add(petal ? "petal" : "leaf", color, origin, width, len, len, q);
  }
  flower(
    origin: T.Vector3,
    r: number,
    col: number,
    yaw: number,
    tilt: number,
    heart = 0xffb329,
  ) {
    const rot = new T.Quaternion().setFromEuler(
      new T.Euler(tilt, yaw, yaw * 1.27, "YXZ"),
    );
    this.add("blossom", col, origin, r, r, r, rot);
    const cap = pos(0, -r * 0.02, 0)
      .applyQuaternion(rot)
      .add(origin);
    this.add("stud", heart, cap, r * 0.352, r * 0.34, r * 0.352, rot);
  }
  finish(parent: T.Object3D, { shadowStuds = true } = {}) {
    for (const [key, pieces] of this.groups) {
      const batch = new T.InstancedMesh(
        parts[key],
        materials[key],
        pieces.length,
      );
      batch.name = "botany-" + key;
      pieces.forEach(({ matrix, color }, i) => {
        batch.setMatrixAt(i, matrix);
        batch.setColorAt(i, color);
      });
      // Tiny centres in the grass need no separate shadow draw.
      batch.castShadow = shadowStuds || key !== "stud";
      batch.receiveShadow = true;
      parent.add(batch);
    }
    this.groups.clear();
  }
}
