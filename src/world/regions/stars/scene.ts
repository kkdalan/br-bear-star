import * as T from "three";
import { Bricks, pi, sides } from "../../buildings/kit";
import {
  studio,
  star,
  lightTile,
  lightOrb,
  gem,
  pearl,
  gold,
  ribbon,
  glowAt,
  drift,
  blade,
  blossom,
} from "../../journeys/studio";
import { deck, strip, dais } from "../../journeys/decks";
import { nodes, links } from "./index";
import type { Region } from "../types";

function starscape(scene: T.Scene) {
  const uniforms = { time: { value: 0 } };
  const shader = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms,
    vertexShader: `varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w;}`,
    fragmentShader: `
  varying vec3 ray;uniform float time;
  float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  float cloud(vec2 p){
   vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
   return mix(mix(hash(vec3(i,0.)),hash(vec3(i+vec2(1.,0.),0.)),f.x),
   mix(hash(vec3(i+vec2(0.,1.),0.)),hash(vec3(i+1.,0.)),f.x),f.y);
  }
  void main(){
   vec3 v=normalize(ray);
   vec2 p=vec2(v.x+v.z*.41,v.y-v.x*.4+v.z*.14);
   float n=cloud(p*5.)*.48+cloud(p*12.)*.24+cloud(p*26.)*.15+cloud(p*85.)*.092+cloud(p*169.)*.06;
   float milky=exp(-abs(p.y+.03+.13*n)*5.);
   vec3 col=mix(vec3(.029,.035,.139),vec3(.18,.183,.428),exp(-abs(v.y)*3.4));
   col+=mix(vec3(.303,.122,.54),vec3(.085,.52,.91),n)*milky*n;
   col+=vec3(.68,.389,.587)*smoothstep(.45,.78,n)*milky;
   for(int i=0;i<3;i++){
    vec3 q=v*(90.+75.*float(i));float seed=hash(floor(q));
    float d=length(fract(q)-.5);
    float spark=smoothstep(.72,1.,seed)*(.72+.28*sin(seed*262.+time*1.4));
    col+=vec3(1.,.945,.855)*spark*(1.-smoothstep(0.,.16,d));
   }
   gl_FragColor=vec4(col,1.);
  }`,
  });
  const sky = new T.Mesh(new T.SphereGeometry(240, 40, 22), shader);
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  scene.add(sky);
  return (t: number) => (uniforms.time.value = t);
}
export function nightGarden(scene: T.Scene, r: Region, targets: T.Mesh[]) {
  const { root, parts: b, rand, ticks, finish } = studio(scene, r, 9576);
  ticks.push(starscape(scene));
  for (const [i, { x, z, r: radius }] of nodes.entries()) {
    deck(scene, targets, x, 0, z, radius);
    const site = b.at(x, 0, z);
    dais(site, radius, i % 2 ? 0x666eac : 0x67528b, 0xe0ab60);
    ribbon(site, 0xffdb89, radius - 0.58, 0.023, 0.039, 64, 2 * pi, true);
    site
      .at(0, -radius * 0.48 - 0.39, 0, 0, pi)
      .spire(0x453e73, 0, 0, 0, radius * 0.92, radius);
    for (let j = 0; j < 22; j++) {
      const a = (j * 2 * pi) / 22;
      const k = site.at(0, 0, 0, a);
      k.part(
        gem,
        j % 2 ? 0x7390e1 : 0xb584c0,
        0,
        -1.56,
        radius * 0.77,
        0.72,
        1.42 + rand() * 0.57,
        0.98,
      );
      k.part(lightOrb, 0xffedb5, 0, 0.087, radius - 0.34, 0.086, 0.086, 0.086);
      if (j % 3 === 0) {
        const p = k.at(0, 0.02, radius - 0.84);
        for (let m = 0; m < 7; m++)
          blade(
            p,
            0,
            0,
            0,
            m * 0.92,
            0.44 + rand() * 0.53,
            0.112,
            m % 2 ? 0x778be5 : 0x57c3cf,
          );
        blossom(p, 0, 0.32, 0, 0.32, 0xffafd8);
        star(p, 0, 0.85, 0.03, 0.18);
      }
    }
    for (let j = 0; j < 8; j++) {
      const q = site.at(0, 0.024, 0, (j * pi) / 4);
      q.box(gold, 0, 0, radius * 0.22, 0.079, 0.041, radius * 0.48);
      q.part(lightOrb, 0xffd87a, 0, 0, radius * 0.46, 0.122, 0.071, 0.122);
    }
    ribbon(site, gold, radius * 0.35, 0.012, 0.069, 32);
  }
  for (const [i, j] of links) {
    const a = nodes[i],
      c = nodes[j],
      dx = c.x - a.x,
      dz = c.z - a.z,
      dist = Math.hypot(dx, dz),
      yaw = Math.atan2(dx, dz);
    const lane = b.at(a.x, 0, a.z, yaw);
    const length = dist - a.r - c.r + 1.62;
    strip(scene, targets, (a.x + c.x) / 2, 0, (a.z + c.z) / 2, dist, 3.77, yaw);
    const n = Math.ceil(length / 0.48);
    for (let k = 0; k < n; k++) {
      const slab = lane.at(0, -0.108, a.r - 0.81 + (length * (k + 0.5)) / n);
      slab.box(
        k % 2 ? 0x678ace : 0x6f71ba,
        0,
        0,
        0,
        3.65,
        0.2,
        length / n - 0.022,
      );
      for (const s of sides) {
        slab.part(
          lightTile,
          0xffd47c,
          s * 1.8,
          0.117,
          0,
          0.115,
          0.086,
          length / n,
        );
        slab.stud(gold, s * 1.47, 0.101, 0, 0.081, 0.055);
      }
      slab.part(lightTile, 0xffedc0, 0, 0.103, 0, 0.068, 0.024, length / n);
    }
  }
  // A moving orrery at the heart of the constellation.
  const core = new T.Group();
  root.add(core);
  core.position.set(4, 4.9, -16);
  const heart = new Bricks();
  heart.part(pearl, 0xffcb80, 0, 0, 0, 1.81, 1.81, 1.81);
  heart.finish(core);
  glowAt(core, 0, 0, 1.82, 0xffc967, 9, 0.89);
  for (let i = 0; i < 3; i++) {
    const g = new T.Group();
    core.add(g);
    g.rotation.order = "YXZ";
    g.rotation.x = 0.64 + i * 0.59;
    const k = new Bricks(),
      d = 3.13 + i * 0.87;
    ribbon(k, gold, d, 0, 0.141, 96);
    ribbon(k, 0xffdf85, d - 0.106, 0, 0.052, 96, pi * 2, true);
    for (let j = 0; j < 6; j++) {
      const orb = k.at(0, 0, 0, (j * pi) / 3);
      orb.part(
        pearl,
        [0x8bb6f7, 0xffb179, 0xb8f6ff][i],
        0,
        0,
        d,
        0.28,
        0.28,
        0.28,
      );
      star(orb, 0, 0, d + 0.12, 0.39);
    }
    k.finish(g);
    ticks.push((t) => (g.rotation.y = t * (0.21 - 0.058 * i) + i * 2.1));
  }
  for (let j = 0; j < 4; j++)
    b.post(
      j % 2 ? gold : 0x564591,
      4,
      0.24 + j * 0.32,
      -16,
      2.45 - j * 0.37,
      0.38,
    );
  b.post(gold, 4, 2, -16, 0.26, 1.9);
  for (const [x, z, w] of [
    [-13, -18, 1.15],
    [20, -4, 1],
    [26, -61, 5.13],
    [-47, -63, 7.12],
    [-32, 46, 4.1],
  ]) {
    const k = b.at(x, w > 2 ? w * 2.41 : 2.6, z).stretch(w, w, w);
    if (x === -13) {
      for (let j = -11; j <= 11; j++) {
        const q = k.at(0, 0, 0, 0, j * 0.174 + 0.61);
        q.part(
          lightOrb,
          0xffdf83,
          -1.48,
          0,
          0,
          0.54 - Math.abs(j) * 0.042,
          0.224,
          0.32,
        );
      }
      star(k, 0.43, 0.37, 0, 0.65);
    } else {
      k.part(pearl, x < 0 ? 0xe9a18c : 0xa1c7ff, 0, 0, 0, 1.58, 1.58, 1.58);
      const ring = k.at(0, 0, 0, 0, 0.37, 0.29);
      for (let j = 0; j < 3; j++)
        ribbon(
          ring,
          j % 2 ? 0x9ee1fe : 0xffdea1,
          2.04 + j * 0.24,
          0,
          0.108,
          72,
          pi * 2,
          true,
        );
    }
  }
  for (let j = 0; j < 12; j++) {
    const chain = b.at(0, 0, 0, (j * pi) / 6);
    for (let i = 0; i < 6; i++) {
      const q = chain.at(
        i * 5 - 15,
        12 + Math.sin((j + i) * 1.6) * 4 + (j % 4) * 4,
        -65,
      );
      star(q, 0, 0, 0, 0.62 + rand() * 0.81);
      if (i !== 5) {
        const dy = (Math.sin((j + i + 1) * 1.6) - Math.sin((j + i) * 1.6)) * 4;
        q.at(2.5, dy * 0.5, 0, 0, Math.atan2(dy, 5)).part(
          lightTile,
          0xe9c7a4,
          0,
          0,
          0,
          Math.hypot(5, dy),
          0.055,
          0.055,
        );
      }
    }
  }
  ticks.push(drift(root, rand, 1200, 45, 30, 0.38, 0xffdc83, 0.29, true));
  return finish();
}
