import * as T from "three";
import { ascentOffset, starlightPath } from "./starlight";
import { focus } from "../../render/weather";
import { group } from "../../core/shapes";
import { Bricks, pi, sides } from "../buildings/kit";
import { world } from "../regions";
import { cloudPassage, passages } from "../regions/passages";
import type { Layer } from "../regions/types";
import {
  gold,
  teal,
  marble,
  ribbon,
  gem,
  lightGem,
  lightTile,
  glowAt,
  shaft,
} from "./studio";
import { padPosition } from "./landing";

// Keep a fixed takeoff centre while individual stars drift away from it.
// Ground, ascent and sky glints share a single draw call.
function meadowStars(frame: T.Group) {
  const light = group(frame);
  light.name = "starlight-beam";
  const spot = new T.PointLight(0xffd584, 6, 5.2);
  spot.position.y = 1.2;
  light.add(spot);
  const haze = glowAt(light, 0, 0.42, 0, 0xffdc87, 3.7);
  const quad = new T.PlaneGeometry();
  const field = new T.InstancedBufferGeometry();
  field.setIndex(quad.index);
  field.setAttribute("position", quad.attributes.position);
  const ground = 58,
    companions = 38;
  field.instanceCount = ground + companions + 440;
  const path = starlightPath(0);
  const material = new T.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      lift: { value: new T.Vector3() },
      visibility: { value: 1 },
      path: { value: path },
    },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
      uniform float time,visibility;
      uniform vec3 lift,path[${path.length}];
      varying vec2 q;
      varying float glow;
      varying vec3 tint;
      float hash(float x){return fract(sin(x*37.713)*19485.13);}
      void main(){
        float i=float(gl_InstanceID)+1.;
        float seed=hash(i),phase=6.283185*seed;
        float flicker=.5+.5*sin(time*(1.9+2.*hash(i+42.))+phase*3.);
        glow=.08+1.2*flicker*flicker;
        tint=mix(vec3(1.,.6,.16),vec3(1.,.98,.78),hash(i+17.));
        float size=(.22+.39*hash(i+31.))*(.64+.55*flicker);
        float a=i*2.4+.48*sin(time*.67+phase);
        vec3 p;
        if(i>${ground + companions}.){
          float u=fract(seed+time*(.014+.016*hash(i+111.)));
          float sampleAt=u*${path.length - 1}.;
          int k=int(sampleAt);
          p=mix(path[k],path[k+1],fract(sampleAt));
          float y=p.y;
          float bend=log(1.+y*.12);
          float spread=(1.-u)*(1.25+.19*y);
          vec2 drift=vec2(cos(a+bend),sin(a+bend))*sqrt(hash(i+79.));
          p.xz+=spread*drift;
          float farSky=smoothstep(.35,.97,u);
          size*=(.71+y*mix(.042,.012,farSky))*(.56+.52*hash(i+503.));
          glow*=smoothstep(0.,.09,u)*(1.-smoothstep(.7,1.,u));
          tint=mix(tint,vec3(.77,.88,1.),farSky);
        }else{
          bool high=i>${ground}.;
          float age=fract(seed+time*(.12+.14*hash(i+111.)));
          float y=high ? lift.y+age*8.-3. : .08+age*(1.1+4.3*hash(i+220.));
          float radius=sqrt(hash(i+79.))*(1.28+.18*age);
          a+=.45*age;
          p=vec3(radius*cos(a)+.26*sin(y*1.7+time*.57),y,
                 radius*sin(a)+.17*cos(time*.73+phase));
          glow*=smoothstep(0.,.13,age)*(1.-smoothstep(.56,1.,age));
          if(high){
            p.xz+=lift.xz;
            glow*=smoothstep(.2,3.,lift.y);
          }
        }
        // Keep the plush silhouette clear as it leaves the meadow.
        float takeoff=smoothstep(0.,1.,lift.y)*(1.-smoothstep(5.,15.,lift.y));
        size*=1.-.31*takeoff*(1.-smoothstep(1.5,4.,distance(p,lift)));
        vec4 eye=modelViewMatrix*vec4(p,1.);
        glow*=visibility*smoothstep(.6,2.7,-eye.z);
        eye.xy+=position.xy*size;
        gl_Position=projectionMatrix*eye;
        // Beyond the camera far plane use the sky depth, still behind terrain.
        gl_Position.z=min(gl_Position.z,gl_Position.w);
        q=position.xy*2.;
      }
    `,
    fragmentShader: `
      varying vec2 q;
      varying float glow;
      varying vec3 tint;
      void main(){
        float r=length(q);
        float glint=exp(-abs(q.x*q.y)*115.-r*3.6);
        float alpha=(.3*exp(-r*r*5.)+1.8*glint+exp(-r*r*220.))*glow;
        gl_FragColor=vec4(tint,min(1.,alpha)*(1.-smoothstep(.75,1.,r)));
        #include <colorspace_fragment>
      }
    `,
  });
  const stars = new T.Mesh(field, material);
  stars.frustumCulled = false;
  light.add(stars);
  return (time: number, minutes: number) => {
    const distance = Math.hypot(
      focus.value.x - frame.position.x,
      focus.value.z - frame.position.z,
    );
    light.visible = minutes < 360 && distance < 140;
    if (!light.visible) return;
    material.uniforms.visibility.value =
      1 - T.MathUtils.smoothstep(distance, 45, 140);
    material.uniforms.time.value = time;
    material.uniforms.path.value = starlightPath(time);
    ascentOffset(
      time,
      Math.max(0, focus.value.y - frame.position.y),
      material.uniforms.lift.value,
    );
    const pulse =
      0.5 + 0.32 * Math.sin(time * 1.74) + 0.18 * Math.sin(time * 2.81);
    haze.material.opacity = 0.16 + 0.39 * pulse;
    spot.intensity = 3.5 + 5 * pulse;
  };
}

export function portals(scene: T.Scene, layer: Layer) {
  const pads = passages
    .filter(
      (p) =>
        world.get(p.from).layer === layer &&
        !cloudPassage(p) &&
        p.via !== "dive",
    )
    .map((p) => {
      const starlight = p.via === "starlight",
        back = p.via === "return";
      const center = padPosition(p);
      const frame = group(
        scene,
        center.x,
        center.y + (starlight ? 0 : 0.065),
        center.z,
      );
      frame.name = "gate-" + p.from;
      const accent = 0xffdb78;
      if (starlight) return meadowStars(frame);
      const base = new Bricks();
      const disc = base.at(0, -0.06, 0);
      disc.post(teal, 0, -0.088, 0, 1.82, 0.223);
      disc.post(marble, 0, 0.036, 0, 1.66, 0.071);
      ribbon(disc, gold, 1.72, 0.046, 0.076, 56);
      for (let j = 0; j < 16; j++) {
        const a = disc.at(0, 0, 0, (pi * j) / 8);
        a.part(
          layer === "underwater" ? gem : lightGem,
          gold,
          0,
          0.083,
          1.49,
          0.073,
          0.036,
          0.124,
        );
        if (j % 2 === 0) a.box(gold, 0, 0.085, 0.55, 0.076, 0.04, 1.05);
      }
      base.finish(frame);
      if (layer === "underwater") {
        // The brass return compass is lit only by the surrounding water.
        return () => {};
      }
      const shine = group(frame);
      const guide = back ? group(shine, 0, 0.12, 0) : undefined;
      const k = new Bricks();
      for (const d of [1.14, 1.29])
        ribbon(k, accent, d, 0.117, 0.051, 56, pi * 2, true);
      for (let j = 0; j < 6; j++) {
        const a = k.at(0, 0.132, 0, (j * pi) / 3);
        a.part(lightGem, accent, 0, 0, 0.61, 0.1, 0.029, 0.58);
      }
      k.finish(shine);
      shaft(guide ?? shine, 0, 2.28, 0, 5, 1.29, accent, 0.039);
      if (guide) {
        const pointer = new Bricks();
        const arrow = pointer.at(0, 2.1, 0);
        arrow.part(lightTile, accent, 0, 0.37, 0, 0.145, 0.96, 0.15);
        for (const s of sides)
          arrow
            .at(s * 0.242, 0.21, 0, 0, (-s * pi) / 4)
            .part(lightTile, accent, 0, 0, 0, 0.15, 0.77, 0.145);
        pointer.finish(guide);
      }
      const halo = glowAt(shine, 0, 0.28, 0, accent, 4.4);
      const sparkles = Array.from({ length: 21 }, () => {
        const t = new T.Sprite(halo.material);
        shine.add(t);
        return t;
      });
      return (time: number) => {
        // Keep the compass full size. Lower the guide as the plush approaches
        // so it never covers the character in the default arrival view.
        if (guide) {
          const distance = Math.hypot(
            focus.value.x - center.x,
            focus.value.z - center.z,
          );
          const scale = T.MathUtils.smoothstep(
            distance,
            p.entrance.r + 0.3,
            6.2,
          );
          guide.visible = scale > 0.01;
          guide.scale.setScalar(scale);
        }
        halo.material.opacity = 0.74 + 0.19 * Math.sin(time * 2.6);
        sparkles.forEach((s, i) => {
          const a = time * 0.68 + i * 2.4,
            u = (i / 21 + time * 0.28) % 1;
          s.scale.setScalar(0.47 * Math.sin(u * pi));
          s.position.set(
            Math.sin(a) * 1.1,
            0.2 + u * (guide ? 0.65 + 3.05 * guide.scale.y : 3.7),
            Math.cos(a) * 1.1,
          );
        });
      };
    });
  return (t: number, m: number) => {
    for (const animate of pads) animate(t, m);
  };
}
