import * as T from "three";
import { Bricks, pi } from "../../buildings/kit";
import {
  studio,
  star,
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
import { deck, dais } from "../../journeys/decks";
import { constellations, starDrawing } from "../../../render/constellations";
import { nodes } from "./chart";
import { stardust } from "./stardust";
import type { Region } from "../types";

function starscape(scene: T.Scene) {
  const uniforms = { time: { value: 0 }, constellations };
  const shader = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms,
    vertexShader: `varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w;}`,
    fragmentShader:
      starDrawing +
      `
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
   vec3 col=mix(vec3(.0008,.0014,.0068),vec3(.0033,.006,.021),exp(-abs(v.y)*3.4));
   col+=mix(vec3(.014,.004,.036),vec3(.002,.036,.071),n)*milky*n;
   col+=vec3(.032,.012,.037)*smoothstep(.46,.83,n)*milky;
   for(int i=0;i<3;i++){
    vec3 q=v*(90.+75.*float(i));float seed=hash(floor(q));
    vec3 jitter=vec3(hash(floor(q)+1.17),hash(floor(q)+21.32),hash(floor(q)+7.4));
    float d=length(fract(q)-.5-(jitter-.5)*.62);
    float spark=smoothstep(.76,1.,seed)*(.72+.28*sin(seed*262.+time*1.4));
    col+=vec3(1.,.945,.855)*spark*((1.-smoothstep(0.,.18,d))+.11*(1.-smoothstep(.0,.32,d)));
   }
   col+=starFigures(v,1.,time);
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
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
  stardust(scene, targets, rand);
  const orrery = nodes[4];
  // A moving orrery at the heart of the constellation.
  const core = new T.Group();
  root.add(core);
  core.position.set(orrery.x, 4.9, orrery.z);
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
      orrery.x,
      0.24 + j * 0.32,
      orrery.z,
      2.45 - j * 0.37,
      0.38,
    );
  b.post(gold, orrery.x, 2, orrery.z, 0.26, 1.9);
  for (const [x, z, w] of [
    [nodes[3].x, nodes[3].z, 1.15],
    [nodes[5].x, nodes[5].z, 1],
    [35, -175, 5.13],
    [-94, -72, 7.12],
    [-32, 46, 4.1],
  ]) {
    const k = b.at(x, w > 2 ? w * 2.41 : 2.6, z).stretch(w, w, w);
    if (x === nodes[3].x) {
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
  ticks.push(drift(root, rand, 2300, 141, 30, 0.38, 0xffdc83, 0.29, true));
  return finish();
}
