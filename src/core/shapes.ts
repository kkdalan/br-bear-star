import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export type Paint = number | T.Material;
const mats = new Map<number, T.MeshStandardMaterial>();
export function material(c: Paint) {
  if (typeof c !== "number") return c;
  if (!mats.has(c))
    mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.8 }));
  return mats.get(c)!;
}
export function group(p: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  p.add(g);
  return g;
}
export function shape(
  p: T.Object3D,
  geo: T.BufferGeometry,
  c: Paint,
  x = 0,
  y = 0,
  z = 0,
) {
  const m = new T.Mesh(geo, material(c));
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  p.add(m);
  return m;
}
const sphere = new T.SphereGeometry(1, 48, 32);
export function ball(
  p: T.Object3D,
  c: Paint,
  x: number,
  y: number,
  z: number,
  a: number,
  b = a,
  d = a,
) {
  const m = shape(p, sphere, c, x, y, z);
  m.scale.set(a, b, d);
  return m;
}
export function box(
  p: T.Object3D,
  c: Paint,
  x: number,
  y: number,
  z: number,
  a: number,
  b: number,
  d: number,
  r: number,
) {
  return shape(p, new RoundedBoxGeometry(a, b, d, 5, r), c, x, y, z);
}
export type Point = [number, number, number];
export function line(p: T.Object3D, c: Paint, r: number, ...v: Point[]) {
  return shape(
    p,
    new T.TubeGeometry(
      new T.CatmullRomCurve3(v.map((q) => new T.Vector3(...q))),
      24,
      r,
      10,
    ),
    c,
  );
}
export function lathe(p: T.Object3D, c: Paint, v: number[][]) {
  return shape(
    p,
    new T.LatheGeometry(
      new T.SplineCurve(v.map(([x, y]) => new T.Vector2(x, y))).getPoints(45),
      64,
    ),
    c,
  );
}
export function flower(
  p: T.Object3D,
  x: number,
  y: number,
  z: number,
  s: number,
) {
  const g = group(p, x, y, z);
  g.scale.setScalar(s);
  for (let i = 0; i < 6; i++) {
    let a = (i * Math.PI) / 3;
    ball(
      g,
      0xfffef1,
      Math.sin(a) * 0.095,
      Math.cos(a) * 0.095,
      0,
      0.052,
      0.09,
      0.04,
    ).rotation.z = -a;
  }
  ball(g, 0xffae27, 0, 0, 0.035, 0.073, 0.073, 0.05);
  return g;
}
// Short velvet nap with grazing-angle highlights and fine, object-space grain.
export function plush(color: number) {
  const m = new T.MeshStandardMaterial({ color, roughness: 1 });
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying vec3 vFuzz;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n vFuzz=position;",
      );
    s.fragmentShader =
      "varying vec3 vFuzz;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
 vec3 seed=fract(floor(vFuzz*320.)*.1031);seed+=dot(seed,seed.yzx+33.33);
 float speck=fract((seed.x+seed.y)*seed.z);
 outgoingLight*=.94+.12*speck;
 outgoingLight+=vec3(.23,.18,.12)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 #include <opaque_fragment>`,
      );
  };
  return m;
}
