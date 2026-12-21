import * as T from "three";
import { ball, line, shape } from "../core/shapes";
import { sequence } from "../core/sequence";
import { texture } from "../render/grain";
import { metal } from "../items/materials";

const ivory = texture(0xe0cbaa, 0.62, 0.16);
const bronze = metal(0xb47a3c);
const ink = new T.MeshStandardMaterial({ color: 0x261826, roughness: 0.22 });
export function whiskers(head: T.Group, y: number, z: number) {
  for (const s of [-1, 1])
    for (let i = -1; i <= 1; i++) {
      const x = s * (0.28 + i * 0.04);
      ball(head, ink, x, y + i * 0.052, z, 0.014);
      line(
        head,
        ivory,
        0.005,
        [x, y + i * 0.052, z],
        [s * 0.52, y + 0.03 + i * 0.09, z + 0.046],
        [s * (0.87 - 0.05 * i), y - 0.084 + i * 0.157, z - 0.14],
      );
    }
}
// Individually tinted, overlapping feather tips with a bowed central vane.
export function plumage(parent: T.Group) {
  const geo = new T.SphereGeometry(1, 12, 10),
    p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i),
      x = p.getX(i);
    p.setXYZ(
      i,
      x * (1 + 0.32 * y),
      y,
      p.getZ(i) + 0.39 * Math.abs(x) + 0.48 * y * y,
    );
  }
  geo.computeVertexNormals();
  const quills = new T.InstancedMesh(geo, texture(0xffffff, 0.87, 0.29), 40);
  const pose = new T.Object3D();
  let n = 0;
  for (const s of [-1, 1])
    for (let i = 0; i < 4; i++)
      for (let j = -2; j <= 2; j++) {
        const a = 0.39 * j;
        pose.position.set(
          s * (0.64 + 0.22 * Math.sin(a) + i * 0.036),
          1.38 - 0.21 * i - 0.045 * Math.abs(j),
          0.14 + 0.31 * Math.cos(a) - 0.014 * i * i,
        );
        pose.scale.set(0.077, 0.216, 0.043);
        pose.rotation.set(0.29, a * s, s * 0.19);
        pose.updateMatrix();
        quills.setMatrixAt(n, pose.matrix);
        quills.setColorAt(
          n++,
          new T.Color(
            [0xb97c45, 0x986039, 0x7a4d32, 0x59362a][i],
          ).multiplyScalar(1 + 0.14 * Math.sin(j * 8)),
        );
      }
  quills.castShadow = quills.receiveShadow = true;
  parent.add(quills);
}
export function scales() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const c = canvas.getContext("2d")!,
    rand = sequence(421);
  for (let j = -1; j <= 16; j++)
    for (let i = -1; i <= 16; i++) {
      const x = i * 32 + (j % 2) * 16,
        y = j * 32;
      const grad = c.createLinearGradient(x, y - 21, x, y + 24);
      grad.addColorStop(0, "#43796a");
      grad.addColorStop(0.64, rand() > 0.5 ? "#9dcabb" : "#83b4a7");
      grad.addColorStop(0.92, "#e6e9bd");
      grad.addColorStop(1, "#30493a");
      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(x - 16, y - 24);
      c.lineTo(x + 16, y - 24);
      c.quadraticCurveTo(x + 18, y + 16, x, y + 24);
      c.quadraticCurveTo(x - 18, y + 16, x - 16, y - 24);
      c.fill();
    }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(2, 1);
  map.anisotropy = 4;
  const m = metal(0x5cbb99, 0.21);
  m.bumpMap = m.map = map;
  m.bumpScale = 0.019;
  return m;
}
export function gorget(body: T.Group) {
  for (let j = 0; j < 3; j++) {
    const y = 1.26 + j * 0.102;
    line(
      body,
      bronze,
      0.019,
      [-0.59, y + 0.13, 0.32],
      [-0.33, y, 0.523],
      [0, y - 0.14, 0.605],
      [0.33, y, 0.523],
      [0.59, y + 0.13, 0.32],
    );
  }
  for (const s of [-1, 1])
    for (let j = 0; j < 3; j++)
      ball(body, bronze, s * 0.52, 0.95 + j * 0.105, 0.393, 0.034);
  shape(body, new T.OctahedronGeometry(0.098), metal(0x4c8f97), 0, 1.23, 0.624);
}
export function wingVeins(wing: T.Group, s: number) {
  const vein = texture(0x79755f, 0.66, 0.27);
  for (const i of [-1, 0, 1]) {
    line(
      wing,
      vein,
      0.008,
      [0, 0.047, 0],
      [s * 0.35, 0.101, -0.09 + i * 0.089],
      [s * 0.76, 0.09, -0.1 + i * 0.179],
      [s * 0.983, 0.069, -0.1 + i * 0.092],
    );
  }
}
export function lichens(
  g: T.Group,
  x: number,
  y: number,
  z: number,
  size: number,
) {
  const growth = new T.InstancedMesh(
      new T.SphereGeometry(1, 9, 6),
      texture(0xffffff, 0.94, 0.65),
      36,
    ),
    rand = sequence(301 + Math.round(100 * x));
  const t = new T.Object3D();
  for (let j = 0; j < 36; j++) {
    const r = size * (0.07 + 0.21 * rand());
    t.position.set(
      x + size * (rand() - 0.5),
      y + size * (rand() - 0.5),
      z + 0.1 * r,
    );
    t.rotation.set(0.5 * rand(), 0.5 * rand(), rand() * 3);
    t.scale.set(r, r * 0.62, r * 0.49);
    t.updateMatrix();
    growth.setMatrixAt(j, t.matrix);
    growth.setColorAt(
      j,
      new T.Color([0x566532, 0x858948, 0x454f29, 0x999e60][j % 4]),
    );
  }
  growth.receiveShadow = true;
  g.add(growth);
}
