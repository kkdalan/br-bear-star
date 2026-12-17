import * as T from "three";
import { Bricks, pi, sides } from "../../buildings/kit";
import {
  studio,
  stone,
  lightTile,
  lightOrb,
  glowAt,
  drift,
  lamp,
  gem,
} from "../../journeys/studio";
import type { Region } from "../types";

const rocks = [0x392d3a, 0x594352, 0x3a3644, 0x4c404b, 0x71565c, 0x493545];
function basalt(b: Bricks, rand: () => number, r: number, h: number) {
  const c = rocks[Math.floor(rand() * rocks.length)];
  b.part(stone, c, 0, h * 0.5 - 0.4, 0, r, h + 0.8, r);
  b.part(stone, 0x806063, 0, h + 0.032, 0, r * 0.96, 0.095, r * 0.96);
  if (r > 0.61)
    for (const s of sides)
      b.stud(c, s * r * 0.44, h + 0.083, 0, r * 0.18, 0.072);
}
export function caldera(scene: T.Scene, r: Region) {
  const {
    root,
    parts: b,
    rand,
    height,
    landmark,
    ticks,
    finish,
  } = studio(scene, r, 1437);
  // A terraced cone. The channel order is preserved from the rim to the
  // pools so the lava has a continuous path across the column tops.
  const flow = new T.ShaderMaterial({
    uniforms: { time: { value: 0 } },
    side: T.DoubleSide,
    vertexShader:
      "varying vec2 tex; void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `
 varying vec2 tex;uniform float time;
 void main(){
  vec2 p=tex*vec2(8.,27.);
  float t=time*.85;
  float veins=sin(p.x*1.3+cos(p.y*.93+t)+t*.72)+.52*sin(p.x*4.1+.7*sin(p.y*2.+t*2.));
  float hot=(.74+veins*.2)*smoothstep(.0,.17,tex.x)*(1.-smoothstep(.83,1.,tex.x));
  vec3 col=mix(vec3(.76,.064,.023),vec3(1.,.46,.036),smoothstep(.0,.64,hot));
  col=mix(col,vec3(1.,.96,.48),smoothstep(.67,1.,hot));
  gl_FragColor=vec4(col,1.);
 }`,
  });
  ticks.push((t) => (flow.uniforms.time.value = t));
  const channels = [0, 0.71, -0.75, 1.53, 2.19, 3.14, 4.03, 4.79];
  function radial(a: number, j: number) {
    return (
      11.5 -
      j * 0.54 +
      0.53 * Math.cos(a * 6 + j * 0.18) +
      0.35 * Math.cos(11 * a - j * 0.12)
    );
  }
  landmark("basalt-caldera", 0, -5, 10.9, 21, (k, frame) => {
    for (let j = 0; j < 17; j++) {
      const count = 52 - j * 2;
      const y = 0.18 + j * 0.92;
      for (let i = 0; i < count; i++) {
        const a = (2 * pi * i) / count + 0.02 * (j % 2),
          d = radial(a, j);
        const delta = Math.min(
          ...channels.map((c) => Math.abs(Math.sin((c - a) * 0.5)) * 2 * d),
        );
        const bank = k.at(0, 0, 0, a).at(0, 0, d);
        const w = (2 * pi * d) / count;
        const h = y + (delta < 1.14 ? 0.01 : rand() * 0.65 + 0.29);
        const tone = rocks[Math.floor(rand() * rocks.length)];
        bank.box(tone, 0, h - 0.89, 0, w * 1.1, 1.82, 2.13);
        bank.box(
          delta < 1.2 ? 0xbb4224 : 0x84615c,
          0,
          h + 0.025,
          0,
          w,
          0.09,
          1.65,
        );
        for (const s of sides)
          bank.stud(tone, w * 0.23 * s, h + 0.079, 0.58, 0.155, 0.11);
        if (delta > 1.4 && rand() < 0.44)
          basalt(bank.at(0.17, h, 0.54), rand, 0.45, 0.08 + rand() * 0.7);
      }
    }
    // A glowing crater with a separate eddy at every lava fall.
    k.part(lightOrb, 0xff7317, 0, 15.39, 0, 3.96, 0.41, 3.96);
    glowAt(frame, 0, 16.15, 0, 0xff6b15, 14, 0.9);
    for (const [n, c] of channels.entries()) {
      const points: number[] = [],
        uv: number[] = [],
        indices: number[] = [];
      let row = 0;
      for (let j = 0; j <= 16; j++) {
        const angle = c + 0.038 * Math.sin(j * 0.66 + n * 2);
        const width =
          (0.7 + Math.sin(j * 0.86 + n) * 0.16) * (n === 0 ? 1.65 : 1);
        for (const bottom of [true, false]) {
          const d = radial(angle, j) + (bottom ? 1.23 : 1.19);
          const y = 0.18 + j * 0.92 + (bottom ? -0.12 : 1.08);
          for (const s of sides) {
            const x = Math.sin(angle) * d + s * width * Math.cos(angle);
            const z = Math.cos(angle) * d - s * width * Math.sin(angle);
            points.push(x, y, z);
            uv.push((s + 1) / 2, row / 33);
          }
          const i = row * 2;
          if (row) indices.push(i - 2, i - 1, i, i - 1, i + 1, i);
          row++;
        }
        if (j % 3 === 0) {
          const a = k.at(0, 0, 0, angle);
          for (const s of sides)
            a.part(
              lightTile,
              0xfd6517,
              s * width,
              0.68 + j * 0.92,
              distance(j, angle),
              0.13,
              1.25,
              0.24,
            );
          glowAt(
            frame,
            Math.sin(angle) * (radial(angle, j) + 1.55),
            j * 0.92 + 0.5,
            Math.cos(angle) * (radial(angle, j) + 1.55),
            0xff6121,
            4.9,
            0.48,
          );
        }
      }
      const mesh = new T.BufferGeometry();
      mesh.setAttribute("position", new T.Float32BufferAttribute(points, 3));
      mesh.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      mesh.setIndex(indices);
      frame.add(new T.Mesh(mesh, flow));
    }
    const steam = new T.InstancedMesh(
      new T.IcosahedronGeometry(1, 1),
      new T.MeshStandardMaterial({ roughness: 1, flatShading: true }),
      27,
    );
    const obj = new T.Object3D();
    steam.frustumCulled = false;
    frame.add(steam);
    for (let i = 0; i < 27; i++)
      steam.setColorAt(
        i,
        new T.Color([0x63505d, 0x594651, 0x78667a, 0x9d7e84][i % 4]),
      );
    ticks.push((t) => {
      for (let i = 0; i < 27; i++) {
        const u = (i / 27 + t * 0.071) % 1;
        const s = (0.85 + 2.1 * u) * Math.min(1, 8 * u, 8 * (1 - u));
        obj.scale.set(s, s * 0.8, s);
        obj.rotation.y = i + t * 0.17;
        obj.position.set(
          Math.cos(i * 2.4) * (1.5 + u) + u * u * 6,
          15.2 + u * 10,
          Math.sin(i * 2.4) * 1.8,
        );
        obj.updateMatrix();
        steam.setMatrixAt(i, obj.matrix);
      }
      steam.instanceMatrix.needsUpdate = true;
    });
    const sparks = new T.Group();
    frame.add(sparks);
    sparks.position.y = 14;
    ticks.push(drift(sparks, rand, 240, 3.6, 8, 2.4, 0xffba3f, 0.61, true));
  });
  function distance(i: number, angle: number) {
    return radial(angle, i) + 1.19;
  }
  for (const [x, z, radius] of [
    [-8, 6, 3.5],
    [10.5, 6, 3.4],
    [-18, 10, 2.6],
    [20, 11, 3.35],
  ]) {
    const pool = b.at(x, height(x, z), z);
    pool.part(lightOrb, 0xff5819, 0, 0.05, 0, radius, 0.23, radius);
    for (let i = 0; i < 22; i++) {
      const a = pool.at(0, 0, 0, (i * 2 * pi) / 22);
      basalt(a.at(0, 0, radius - 0.2), rand, 0.5, rand() * 0.55 + 0.08);
      a.part(
        lightTile,
        0xffbc35,
        0,
        0.24,
        rand() * radius * 0.75,
        0.34,
        0.045,
        0.47,
      );
    }
    glowAt(root, x, height(x, z) + 0.4, z, 0xff6720, 6, 0.57);
  }
  for (let j = 0; j < 145; j++) {
    const a = rand() * 2 * pi,
      d = 32.3 + rand() * 2.4,
      x = Math.sin(a) * d,
      z = Math.cos(a) * d;
    if (x > 0 && (Math.abs(z + 0.71 * x) < 5 || Math.abs(z - 0.345 * x) < 5))
      continue;
    basalt(b.at(x, -0.61, z), rand, 0.77 + rand() * 0.66, rand() * 1.74);
  }
  for (const s of sides) {
    for (let i = 0; i < 20; i++) {
      const x = (s < 0 ? -20 : 17) + (rand() - 0.5) * 3.1,
        z = (s < 0 ? -5 : -17) + (rand() - 0.5) * 3.2;
      b.at(x, height(x, z), z, 0, rand() - 0.5).part(
        gem,
        i % 2 ? 0xa4544d : 0xfb884c,
        0,
        0.5 + rand(),
        0,
        0.52,
        rand() * 2 + 0.48,
        0.52,
      );
    }
    for (let j = 0; j < 4; j++) {
      const x = s * (3 + j * 4.5),
        z = 13 + Math.cos(j * 1.5) * 3;
      lamp(b.at(x, height(x, z), z), 1.3, 0x422f39);
    }
  }
  const glows = drift(root, rand, 700, 24, 12, 1.4, 0xff9f43, 0.45, true);
  ticks.push(glows);
  const light = new T.PointLight(0xff6c28, 32, 15);
  light.position.set(0, 3, 8.4);
  root.add(light);
  ticks.push((t) => (light.intensity = 32 + 4 * Math.cos(t * 3.5)));
  return finish();
}
