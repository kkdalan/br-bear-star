import * as T from "three";
import { group, shape } from "../core/shapes";
import { metal, hide } from "./materials";

const V = T.Vector3,
  up = new V(0, 1, 0);
const bark = hide(0x488335),
  gold = metal(0xe8b455),
  thornMat = hide(0x385929);
const thorn = new T.ConeGeometry(0.025, 0.138, 8);
const petalGeo = new T.PlaneGeometry(2, 2, 12, 10);
const pos = petalGeo.attributes.position;
const colors = [];
for (let i = 0; i < pos.count; i++) {
  const x = pos.getX(i),
    t = (pos.getY(i) + 1) * 0.5;
  const width =
    Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)) * (0.33 + 0.84 * t);
  pos.setXYZ(
    i,
    x * width,
    t * 1.68 - 0.76 - 0.11 * Math.cos(x * Math.PI) * t ** 4,
    0.32 * x * x + 0.29 * (t - 0.42) ** 2 - 0.31 * t ** 5,
  );
  colors.push(
    ...new T.Color(0x9b002a)
      .lerp(new T.Color(0xff2347), t)
      .lerp(new T.Color(0xff89a0), t ** 6 * 0.63)
      .toArray(),
  );
}
petalGeo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
petalGeo.computeVertexNormals();
const silk = new T.MeshStandardMaterial({
  vertexColors: true,
  side: T.DoubleSide,
  roughness: 0.55,
  emissive: 0x48000b,
});
export function petal() {
  return new T.Mesh(petalGeo, silk);
}
function bloom(p: T.Object3D) {
  const flower = group(p, 0, 0.36, 0.07);
  for (let i = 0; i < 24; i++) {
    const t = i / 24,
      a = i * 2.4,
      r = 0.165 * (1 - t);
    const leaf = petal();
    leaf.position.set(-Math.sin(a) * r, Math.cos(a) * r, t * 0.115);
    leaf.rotation.set(0.38 + t * 0.95, 0.3, a, "ZXY");
    leaf.scale.setScalar(0.148 - 0.072 * t);
    flower.add(leaf);
  }
  for (const side of [-1, 1]) {
    const leaf = shape(flower, petalGeo, bark, side * 0.22, -0.082, -0.055);
    leaf.scale.set(0.1, 0.175, 0.1);
    leaf.rotation.z = -side * 2;
  }
}
function ornament(p: T.Group, i: number, size: number) {
  const side = i % 2 ? 1 : -1;
  const spike = shape(
    p,
    thorn,
    thornMat,
    side * 0.078 * size,
    -0.025 * size,
    0,
  );
  spike.scale.setScalar(size);
  spike.rotation.z = -side * 1.97;
  if (i % 4 === 1 || i % 7 === 0) {
    const leaf = petal();
    p.add(leaf);
    leaf.position.set(-side * 0.066, 0.025, 0.022);
    leaf.scale.setScalar(0.084 * size);
    leaf.rotation.set(
      0.24 * Math.sin(i),
      0.54 * Math.cos(i),
      side * (0.54 + (i % 3) * 0.36),
    );
  }
}
export function roseWhip(p: T.Group) {
  const handle = shape(
    p,
    new T.CylinderGeometry(0.064, 0.048, 0.56, 16),
    hide(0x482237),
    0,
    0.08,
  );
  handle.name = "blade";
  for (const y of [-0.2, -0.15, 0.23, 0.29])
    shape(p, new T.CylinderGeometry(0.073, 0.072, 0.032, 20), gold, 0, y);
  for (let i = 0; i < 6; i++)
    shape(
      p,
      new T.TorusGeometry(0.058, 0.008, 6, 18),
      0x8b3541,
      0,
      -0.1 + 0.05 * i,
    ).rotation.x = 1.29;
  bloom(p);
  const coil = group(p, 0, 0.36);
  coil.name = "rose-coil";
  const vine = new T.TubeGeometry(path, 128, 0.035, 10, false);
  const pts = vine.attributes.position;
  for (let i = 0; i <= 128; i++) {
    const u = i / 128,
      c = path.getPointAt(u);
    for (let j = 0; j <= 10; j++) {
      const n = i * 11 + j,
        v = new V().fromBufferAttribute(pts, n).lerp(c, 0.84 * u ** 3);
      pts.setXYZ(n, v.x, v.y, v.z);
    }
  }
  shape(coil, vine, bark);
  for (let i = 1; i <= 35; i++) {
    const t = i / 36,
      node = group(coil);
    node.position.copy(path.getPointAt(t));
    node.quaternion.setFromUnitVectors(up, path.getTangentAt(t));
    ornament(node, i, 1.05 - 0.45 * t ** 3);
  }
}
const path = new T.CatmullRomCurve3(
  [
    [0, 0, 0],
    [0.18, 0.48, 0],
    [0.79, 0.71, -0.06],
    [1.53, 0.57, 0.09],
    [1.89, 0.85, 0.16],
    [1.73, 1.21, 0.06],
    [1.06, 1.41, -0.11],
    [0.4, 1.61, 0],
    [0.28, 1.98, 0.1],
    [0.86, 2.19, 0],
    [1.65, 2.03, -0.12],
    [2.05, 2.28, 0],
  ].map(([x, y, z]) => new V(x, y, z)),
);
const count = 28,
  idleScale = 0.39;
export const restVine = Array.from({ length: count }, (_, i) =>
  path.getPointAt((i + 1) / count).multiplyScalar(idleScale),
);

export function addLash(p: T.Group) {
  const coil = p.getObjectByName("rose-coil")!;
  coil.scale.setScalar(idleScale);
  const lash = group(p, 0, 0.36);
  lash.name = "rose-lash";
  lash.visible = false;
  for (let i = 0; i < count; i++) {
    const segment = group(lash);
    const r = 0.043 - (0.028 * i) / count;
    shape(
      segment,
      new T.CylinderGeometry(r - 0.001, r, 1.06, 8),
      bark,
      0,
      0.5,
    ).name = "stem";
    ornament(segment, i, 1.15 - (0.38 * i) / count);
  }
}
