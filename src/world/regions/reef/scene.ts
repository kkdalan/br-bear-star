import * as T from "three";
import { Bricks, pi, sides } from "../../buildings/kit";
import {
  studio,
  arch,
  blade,
  marble,
  gold,
  teal,
  crownDome,
  pearl,
  column,
  lightOrb,
  glowAt,
  shaft,
  lightTile,
} from "../../journeys/studio";
import { shell } from "../../journeys/shells";
import { coralBeds } from "./index";
import type { Region } from "../types";

function rotunda(b: Bricks, r: number, h: number, tint: number) {
  b.post(teal, 0, h * 0.5 - 0.49, 0, r, h + 1);
  for (const y of [0.24, h * 0.38, h - 0.6, h - 0.31])
    b.post(y === 0.24 ? gold : marble, 0, y, 0, r * 1.08, 0.25);
  const count = r > 3 ? 14 : 10;
  for (let j = 0; j < count; j++) {
    const a = b.at(0, 0, 0, (j * 2 * pi) / count);
    const w = (pi * r) / count;
    const window = a.at(0, 0, r);
    window.box(0x1d727e, 0, h * 0.61, 0.022, 1.46 * w, h * 0.48, 0.18);
    window.glass(0x7ecdc7, 0, h * 0.591, 0.14, w * 1.1, h * 0.38);
    window.box(gold, 0, h * 0.62, 0.18, 0.077, h * 0.42, 0.075);
    window.box(gold, 0, h * 0.62, 0.18, w * 1.19, 0.066, 0.075);
    arch(window, 0, h * 0.78, 0.21, w * 0.6, gold, 0.147);
    window.box(marble, 0, h * 0.39, 0.05, w * 1.57, 0.19, 0.37);
    const pillar = a.at(0, 0, 0, pi / count).at(0, 0, r + 0.12);
    column(pillar, h - 0.53, 0.054 * r + 0.09);
  }
  crownDome(b.at(0, h + 0.13, 0), r * 1.18, tint);
}
function coral(b: Bricks, h: number, c: number, rand: () => number) {
  // Curved branches fork from the end of the parent, never separate balls.
  function branch(p: Bricks, l: number, w: number, n: number) {
    p.post(c, 0, l * 0.5, 0, w, l);
    p.dome(c, 0, l, 0, w * 1.13);
    if (!n) {
      p.stud(0xffd8a5, 0, l + w * 0.86, 0, w * 0.69, w * 0.66);
      return;
    }
    for (const s of sides)
      branch(
        p.at(0, l, 0, rand() * 1.12, s * (0.23 + rand() * 0.56)),
        l * (0.58 + 0.34 * rand()),
        w * 0.72,
        n - 1,
      );
  }
  for (const s of sides)
    branch(b.at(0, 0, 0, s * 0.5, s * 0.41), h * 0.34, h * 0.068, 3);
}
function fish(k: Bricks, tone: number) {
  k.dome(tone, 0, 0, 0, 0.67, 0.32, 0.21);
  for (const x of [-0.32, 0.21]) {
    k.dome(0x233d50, x, 0, 0, 0.13, 0.306, 0.226);
    k.dome(0xfff6d9, x, 0, 0, 0.093, 0.333, 0.232);
  }
  for (const side of sides) {
    k.at(-0.7, side * 0.107, 0, 0, side * -0.72).dome(
      tone,
      0,
      0,
      0,
      0.29,
      0.109,
      0.064,
    );
    k.dome(0x142d43, 0.437, 0.067, side * 0.156, 0.066, 0.075, 0.045);
    k.dome(marble, 0.451, 0.087, side * 0.202, 0.017);
    k.dome(tone, -0.06, -0.061, side * 0.222, 0.15, 0.066, 0.09);
  }
  k.dome(tone, -0.07, 0.256, 0, 0.24, 0.126, 0.06);
}
export function pearlReef(scene: T.Scene, r: Region) {
  const {
    root,
    parts: b,
    height,
    rand,
    landmark,
    ticks,
    finish,
  } = studio(scene, r, 2851);
  landmark("pearl-palace", 0, -8, 5.94, 17, (k, g) => {
    rotunda(k, 4.95, 8.84, 0xfbd6df);
    const lantern = new T.PointLight(0xffb749, 33, 14);
    lantern.position.set(0, 3.9, 9.03);
    g.add(lantern);
    for (const s of sides) {
      const light = new T.PointLight(0xffb86b, 58, 16);
      light.position.set(s * 7, 5, 7.68);
      g.add(light);
    }
    for (const s of sides) {
      rotunda(k.at(3.63 * s, 0, 3.5), 1.21, 6.02, 0xffb9a3);
      for (let i = 0; i < 13; i++) {
        const a = i * 0.258;
        k.at(0, 3.5, 5.39, 0, a + 0.038).box(
          gold,
          0,
          2.99,
          0,
          0.24,
          0.31,
          0.55,
        );
      }
    }
    arch(k, 0, 3.4, 5.14, 3.28, marble, 1.02);
    shell(k.at(0, 0.8, 6.74), 3.33);
    glowAt(g, 0, 1.92, 8.1, 0xffdea8, 5, 0.99);
  });
  for (const s of sides) {
    landmark("pearl-annex", s * 7, -6.1, 3.33, 12, (k) =>
      rotunda(k, 2.72, 6.1, 0x98d9df),
    );
    landmark("tide-tower", s * 12.7, -9.3, 2.23, 14, (k) =>
      rotunda(k, 1.86, 8.9, 0xcebad8),
    );
    for (const z of [1.2, 6.7]) {
      const a = b.at(5 * s, height(5 * s, z), z);
      column(a, 3.26);
      a.part(pearl, 0xffe3d8, 0, 3.54, 0, 0.53, 0.53, 0.53);
      a.post(gold, 0, 3.17, 0, 0.59, 0.16);
      glowAt(root, 5 * s, height(5 * s, z) + 3.67, z, 0xffd694, 2.6, 0.59);
    }
    for (let i = 0; i < 4; i++) {
      const k = b.at(s * (12.9 + i * 4.4), -1, -11.8);
      column(k, 4, 0.35);
      arch(k, s * 2.2, 3.98, 0, 2.21, marble, 0.466);
    }
  }
  for (let i = 0; i < 11; i++) {
    const z = 0.92 + i * 0.547;
    b.box(
      i % 2 ? 0xffe8bd : marble,
      0,
      height(0, z) - 0.16,
      z,
      5 + i * 0.234,
      0.38,
      0.54,
    );
    for (const s of sides)
      b.stud(
        gold,
        (2.34 + i * 0.117) * s,
        height(0, z) + 0.034,
        z,
        0.11,
        0.051,
      );
  }
  const hues = [0xf8665d, 0xf88d74, 0xc568ac, 0xe54658, 0xf69ec8];
  for (const [i, [x, z]] of coralBeds.entries()) {
    const h = height(x, z);
    const group = b.at(x, h, z, rand() * 2 * pi);
    for (let j = 0; j < 17; j++) {
      const a = rand() * 2 * pi,
        d = rand() * 2.3;
      const t = group.at(Math.sin(a) * d, 0, Math.cos(a) * d);
      t.post(
        j % 2 ? 0x417f8f : 0x609c9c,
        0,
        0.021,
        0,
        0.29 + rand() * 0.49,
        0.37 + rand() * 0.5,
      );
      t.stud(0x8ac1b0, 0, 0.38, 0, 0.17);
    }
    coral(group, 0.98 + rand() * 3.3, hues[i % hues.length], rand);
    for (let j = 0; j < 8; j++)
      blade(
        group,
        1.1,
        0.21,
        0.44,
        j * 1.63,
        1.12 + rand() * 2.12,
        0.17,
        j % 2 ? 0x1a8879 : 0x39976f,
        0.17 + rand() * 0.52,
      );
    shell(group.at(-1.1, 0.41, 0.91, 0, 0, -0.28), 0.56);
    for (let a = 0; a < 5; a++) {
      const sponge = group.at(
        0.43 * rand(),
        0.64,
        1.35 + rand() * 0.5,
        0,
        (rand() - 0.5) * 0.51,
      );
      sponge.post(0xe3a01b, 0, 0, 0, 0.136, 0.76);
      sponge.stud(0xffcf5f, 0, 0.369, 0, 0.142);
      sponge.stud(0xb05d15, 0, 0.43, 0, 0.09, 0.021);
    }
  }
  // Fish are batched by shoal, with alternating turns and buoyant movement.
  for (let i = 0; i < 8; i++) {
    const g = new T.Group(),
      k = new Bricks();
    root.add(g);
    const size = 0.45 + rand() * 0.61;
    for (let j = 0; j < 4 + (i % 4); j++)
      fish(
        k
          .at((rand() - 0.5) * 6, rand() * 2.1, (rand() - 0.5) * 4)
          .stretch(size, size, size),
        [0xfe932e, 0x4b8edf, 0xffce48][i % 3],
      );
    k.finish(g);
    ticks.push((t) => {
      const a = t * (0.109 + i * 0.006) + i * 2.4;
      g.position.set(
        Math.sin(a) * (14 + i * 0.86),
        3.7 + (i % 4) * 1.9 + 0.37 * Math.sin(2 * a),
        5 + Math.cos(a) * 13,
      );
      g.rotation.y = a;
      g.rotation.z = 0.06 * Math.sin(t * 2 + i);
    });
  }
  const bubbles = new T.InstancedMesh(
    new T.SphereGeometry(1, 9, 6),
    new T.MeshPhongMaterial({
      color: 0xd5ffff,
      specular: 0xf9ffff,
      shininess: 18,
      transparent: true,
      opacity: 0.27,
      depthWrite: false,
    }),
    320,
  );
  bubbles.frustumCulled = false;
  root.add(bubbles);
  const seeds = Array.from({ length: 320 }, (_, i) => [
    ...coralBeds[i % coralBeds.length],
    rand() * 17,
    rand() * 0.108 + 0.042,
  ]);
  const dummy = new T.Object3D();
  ticks.push((t) => {
    seeds.forEach(([x, z, y, s], i) => {
      dummy.position.set(
        x + Math.sin(t + i) * 0.54,
        (y + t * (s * 5 + 0.62)) % 17,
        z + 0.7 * Math.sin(i * 0.73 + t),
      );
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      bubbles.setMatrixAt(i, dummy.matrix);
    });
    bubbles.instanceMatrix.needsUpdate = true;
  });
  for (let j = 0; j < 28; j++) {
    const ray = shaft(
      root,
      (rand() - 0.5) * 72,
      16,
      (rand() - 0.5) * 55,
      36,
      0.64 + rand() * 2,
      0xabf8ff,
      0.021,
    );
    ray.rotation.z = -0.39;
  }
  // Animated caustics on the actual landscape. Fade away in deep water.
  const seabed = scene.getObjectByName("land-reef") as T.Mesh<
    T.BufferGeometry,
    T.MeshStandardMaterial
  >;
  const time = { value: 0 };
  seabed.material.onBeforeCompile = (shader) => {
    shader.uniforms.tide = time;
    shader.vertexShader =
      "varying vec2 floorXZ;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n floorXZ=position.xy;",
      );
    shader.fragmentShader =
      "varying vec2 floorXZ; uniform float tide;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
   #include <color_fragment>
   vec2 p=floorXZ*1.7;
   float t=tide*.64;
   p+=sin(p.yx*1.28+t)*.61+sin(p.xy*.53-t);
   float d=abs(.43*sin(p.x+t)+.46*cos(p.y-t)+.27*sin(p.x-p.y));
   diffuseColor.rgb+=vec3(.14,.39,.36)*pow(max(0.,1.-d),15.);
  `,
      );
  };
  ticks.push((t) => (time.value = t));
  for (let i = 0; i < 300; i++) {
    const a = rand() * pi * 2,
      d = 37 + rand() * 13;
    b.post(
      i % 2 ? 0x1d5b71 : 0x326b81,
      d * Math.sin(a),
      -1,
      d * Math.cos(a),
      1 + rand() * 3,
      3 + rand() * 17,
    );
  }
  b.part(lightTile, 0xffffbe, 0, 2.24, -1.1, 0.12, 0.89, 0.25);
  b.part(lightOrb, 0xffffff, 0, 2.9, -1, 0.24, 0.24, 0.29);
  return finish();
}
