import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { group, shape } from "../../core/shapes";
import {
  Bricks,
  finishMould,
  brass,
  lantern,
  pi,
  sides,
} from "../buildings/kit";
import { elevation, type Region } from "../archipelago/regions";
import { sequence } from "../archipelago/sites";

export type Tick = (t: number) => void;
export function studio(scene: T.Scene, r: Region, seed: number) {
  const root = group(scene, r.x, 0, r.z);
  root.name = r.id + "-scenery";
  const parts = new Bricks();
  const rand = sequence(seed);
  const height = (x: number, z: number) => elevation(r, x, z);
  const ticks: Tick[] = [];
  function landmark(
    name: string,
    x: number,
    z: number,
    radius: number,
    top: number,
    build: (kit: Bricks, frame: T.Group) => void,
    base = 0,
  ) {
    const g = group(scene, r.x + x, height(x, z), r.z + z);
    g.name = name;
    const b = new Bricks();
    build(b, g);
    b.finish(g);
    g.userData.occluder = { radius, top, base, trunk: base ? 0.42 : radius };
    return g;
  }
  function finish() {
    parts.finish(root);
    return (t: number) => {
      for (const tick of ticks) tick(t);
    };
  }
  return { root, parts, rand, height, landmark, ticks, finish };
}
export const lightTile = finishMould(
  new RoundedBoxGeometry(1, 1, 1, 1, 0.07),
  new T.MeshBasicMaterial(),
);
export const lightGem = finishMould(
  new T.OctahedronGeometry(1),
  new T.MeshBasicMaterial(),
);
export const lightOrb = finishMould(
  new T.SphereGeometry(1, 12, 8),
  new T.MeshBasicMaterial(),
);
export const gem = finishMould(
  new T.OctahedronGeometry(1),
  new T.MeshStandardMaterial({
    roughness: 0.16,
    metalness: 0.15,
    flatShading: true,
  }),
);
export const prism = finishMould(
  new T.CylinderGeometry(0.15, 1, 1, 6),
  new T.MeshStandardMaterial({
    roughness: 0.19,
    metalness: 0.18,
    flatShading: true,
  }),
);
export const marble = 0xfff8eb,
  gold = 0xe9b657,
  teal = 0x3496a1;
export const pearl = finishMould(
  new T.SphereGeometry(1, 32, 20),
  new T.MeshPhysicalMaterial({
    roughness: 0.22,
    metalness: 0.06,
    clearcoat: 0.76,
    iridescence: 1,
    iridescenceIOR: 1.65,
    iridescenceThicknessRange: [130, 520],
  }),
);
import { boulder, masonry } from "../../render/stone";
import { flexible } from "../../render/weather";
export const stone = finishMould(boulder(), masonry(true));
export const disc = finishMould(
  new T.CylinderGeometry(1, 1, 1, 64),
  new T.MeshStandardMaterial({ roughness: 0.54 }),
);
const dome = finishMould(
  new T.SphereGeometry(1, 40, 16, 0, pi * 2, 0, pi / 2),
  new T.MeshPhysicalMaterial({
    roughness: 0.19,
    metalness: 0.08,
    iridescence: 0.82,
    clearcoat: 0.55,
    iridescenceIOR: 1.64,
    side: T.DoubleSide,
  }),
);
const arc = finishMould(
  new T.TorusGeometry(1, 0.049, 5, 32, pi),
  new T.MeshStandardMaterial({ roughness: 0.3, metalness: 0.28 }),
);
export function arch(
  b: Bricks,
  x: number,
  y: number,
  z: number,
  r: number,
  c = gold,
  depth = 0.2,
) {
  b.part(arc, c, x, y, z, r, r, depth / 0.1);
}
export function crownDome(b: Bricks, r: number, color: number) {
  b.part(dome, color, 0, 0, 0, r, r * 0.94, r);
  for (let i = 0; i < 8; i++)
    b.at(0, 0, 0, (i * pi) / 8).part(
      arc,
      gold,
      0,
      0,
      0,
      r * 1.006,
      r * 0.95,
      r * 0.34,
    );
  for (let i = 0; i < 16; i++) {
    const a = b.at(0, 0, 0, (i * pi) / 8);
    a.dome(gold, 0, 0.06, r, 0.19);
    a.part(lightOrb, 0xffefb9, 0, 0.16, r + 0.06, 0.09, 0.11, 0.09);
  }
  b.post(gold, 0, 0, 0, r * 1.05, 0.21);
  b.post(marble, 0, -0.18, 0, r * 1.094, 0.19);
  b.post(gold, 0, -0.36, 0, r * 1.03, 0.2);
  b.dome(gold, 0, r * 0.95, 0, r * 0.135);
  b.spire(gold, 0, r * 1.08, 0, r * 0.12, r * 0.33);
  b.part(lightGem, 0xffeda4, 0, r * 1.31, 0, r * 0.083, r * 0.16, r * 0.083);
}
export function column(b: Bricks, h: number, r = 0.4, body = marble) {
  b.post(body, 0, h / 2, 0, r, h);
  for (const k of sides) {
    const end = k > 0 ? h : 0;
    b.post(gold, 0, end - k * 0.16, 0, r * 1.48, 0.27);
    b.post(body, 0, end - k * 0.38, 0, r * 1.25, 0.23);
    b.post(gold, 0, end - k * 0.54, 0, r * 1.14, 0.103);
  }
  for (let j = 0; j < 8; j++)
    b.at(0, 0, 0, (j * pi) / 4).post(body, 0, h / 2, r * 0.93, r * 0.16, h - 1);
}
export function lamp(b: Bricks, h = 2.45, colour = 0x42506a) {
  b.post(colour, 0, 0.15, 0, 0.31, 0.3);
  b.post(brass, 0, 0.34, 0, 0.25, 0.09);
  b.post(colour, 0, h * 0.5, 0, 0.12, h);
  b.post(brass, 0, h - 0.12, 0, 0.22, 0.13);
  b.part(lantern, 0xffec9f, 0, h + 0.22, 0, 0.28, 0.58, 0.28);
  b.spire(colour, 0, h + 0.63, 0, 0.44, 0.39);
  b.dome(gold, 0, h + 0.88, 0, 0.087);
  for (const s of sides) b.post(brass, s * 0.255, h + 0.2, 0, 0.032, 0.65);
}
export function ribbon(
  b: Bricks,
  c: number,
  r: number,
  y: number,
  w = 0.11,
  n = 48,
  g = T.MathUtils.degToRad(360),
  glow = false,
) {
  for (let j = 0; j < n; j++) {
    const a = b.at(0, y, 0, (j * g) / n);
    if (glow) a.part(lightTile, c, 0, 0, r, ((r * g) / n) * 1.05, w, w);
    else a.box(c, 0, 0, r, ((r * g) / n) * 1.05, w, w);
  }
}
export function star(
  b: Bricks,
  x: number,
  y: number,
  z: number,
  r: number,
  c: number = 0xffe38a,
) {
  const k = b.at(x, y, z);
  for (let j = 0; j < 4; j++)
    k.at(0, 0, 0, 0, (j * pi) / 4).part(
      lightGem,
      c,
      0,
      0,
      0,
      r * 0.145,
      j % 2 ? r * 0.61 : r,
      r * 0.12,
    );
  k.part(lightOrb, 0xfff4c1, 0, 0, 0, r * 0.19, r * 0.19, r * 0.19);
}
let glow: T.Texture | undefined;
export function aureole() {
  if (!glow) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const c = canvas.getContext("2d")!,
      f = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    f.addColorStop(0, "#fff");
    f.addColorStop(0.1, "#ffffffac");
    f.addColorStop(0.36, "#ffffff40");
    f.addColorStop(1, "#ffffff00");
    c.fillStyle = f;
    c.fillRect(0, 0, 128, 128);
    glow = new T.CanvasTexture(canvas);
  }
  return glow;
}
export function glowAt(
  parent: T.Object3D,
  x: number,
  y: number,
  z: number,
  colour: number,
  size: number,
  opacity = 0.64,
) {
  const light = new T.Sprite(
    new T.SpriteMaterial({
      color: colour,
      map: aureole(),
      depthWrite: false,
      transparent: true,
      opacity,
      blending: T.AdditiveBlending,
    }),
  );
  light.position.set(x, y, z);
  light.scale.setScalar(size);
  parent.add(light);
  return light;
}
export function drift(
  parent: T.Object3D,
  rand: () => number,
  count: number,
  r: number,
  top: number,
  speed: number,
  color: number,
  size: number,
  floating = false,
) {
  const positions = new Float32Array(count * 3),
    base = Array.from({ length: count }, () => [
      (rand() - 0.5) * 2 * r,
      rand() * top,
      (rand() - 0.5) * 2 * r,
      0.52 + rand() * 0.72,
    ]);
  const geo = new T.BufferGeometry(),
    p = new T.BufferAttribute(positions, 3);
  geo.setAttribute("position", p);
  const mat = new T.PointsMaterial({
    size,
    color,
    transparent: true,
    map: aureole(),
    depthWrite: false,
    opacity: 0.96,
    blending: floating ? T.AdditiveBlending : T.NormalBlending,
  });
  const dots = new T.Points(geo, mat);
  dots.frustumCulled = false;
  parent.add(dots);
  return (t: number) => {
    base.forEach(([x, y, z, k], i) => {
      const u = t * speed * k;
      p.setXYZ(
        i,
        x + 0.7 * Math.sin(t * k + i),
        ((floating ? u + y : top - (u % top) + y) % top) - 0.15,
        z + 0.62 * Math.cos(t * k),
      );
    });
    p.needsUpdate = true;
  };
}
function frond() {
  const g = new T.PlaneGeometry(1, 1, 2, 8),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) + 0.5,
      w = p.getX(i) * 2;
    p.setXYZ(
      i,
      w * (0.025 + 0.91 * Math.sin(Math.PI * t)),
      t,
      0.11 * Math.sin(5 * t) - 0.049 * w * w,
    );
  }
  g.computeVertexNormals();
  const m = flexible(
    new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.74 }),
    "position.y*length(plant[1].xyz)*.14",
    "kelp",
  );
  return finishMould(g, m);
}
const botanical = frond();
export function blade(
  b: Bricks,
  x: number,
  y: number,
  z: number,
  a: number,
  len: number,
  width: number,
  color: number,
  tilt = 0.7,
) {
  const k = b.at(x, y, z, a, 0, tilt);
  k.part(botanical, color, 0, 0, 0, width, len, len);
}
export function blossom(
  b: Bricks,
  x: number,
  y: number,
  z: number,
  r: number,
  color: number,
  seed = 0xe9b034,
) {
  const k = b.at(x, y, z, 0, 0, -0.38);
  for (let j = 0; j < 5; j++)
    k.at(0, 0, 0, 0, j * pi * 0.4).dome(
      color,
      0,
      r * 0.57,
      0,
      r * 0.42,
      r * 0.6,
      r * 0.26,
    );
  k.dome(seed, 0, 0, 0.16 * r, 0.4 * r, 0.4 * r, 0.33 * r);
}
// A narrow ray of light fading to nothing at the edges and both ends.
export function shaft(
  parent: T.Object3D,
  x: number,
  y: number,
  z: number,
  length: number,
  radius: number,
  c: number,
  opacity: number,
) {
  const m = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
    uniforms: { tint: { value: new T.Color(c) }, amount: { value: opacity } },
    vertexShader:
      "varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader:
      "varying vec2 v;uniform vec3 tint;uniform float amount;void main(){gl_FragColor=vec4(tint,amount*smoothstep(0.,.14,v.y)*(1.-smoothstep(.76,1.,v.y)));}",
  });
  const ray = shape(
    parent,
    new T.CylinderGeometry(radius * 0.36, radius, length, 24, 1, true),
    m,
    x,
    y,
    z,
  );
  ray.castShadow = ray.receiveShadow = false;
  return ray;
}
