import * as T from "three";
import { focus } from "../../../render/weather";
import { deepWater } from "./profile";

// Light filters through a moving surface above the reef. The backdrop uses
// viewing direction, so it never meets the far edge of the playable sea floor.
export function canopy(scene: T.Scene) {
  const clock = { value: 0 };
  const water = new T.ShaderMaterial({
    depthWrite: false,
    side: T.BackSide,
    uniforms: { time: clock, depth: { value: 0 } },
    vertexShader: `varying vec3 ray;
    void main(){
      ray=position;
      gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position.z=gl_Position.w;
    }`,
    fragmentShader: `varying vec3 ray;uniform float time,depth;
     void main(){
       vec3 v=normalize(ray);
       float h=clamp(v.y,0.,1.);
       vec2 t=v.xz/(h+.06)*5.;
       vec2 q=t+1.2*sin(t.yx*.55+time*.4)+.38*sin(1.73*t.xy-time*.33);
       float ripple=sin(q.x)*sin(q.y)+sin(q.x*.56+q.y*.72)*.48;
       float ceiling=smoothstep(.05,.93,h);
       vec3 base=mix(vec3(.003,.043,.111),vec3(.005,.379,.48),smoothstep(-.14,.55,v.y));
       float light=pow(max(0.,dot(v,normalize(vec3(-.58,.64,-1.)))),7.);
       base+=vec3(.20,.82,.88)*(ceiling*(.23+.18*ripple+.24*pow(max(0.,1.-abs(ripple)),6.))+.39*light);
       base*=vec3(.21,.45,.55); base=mix(base,base*vec3(.041,.062,.118),depth);
       gl_FragColor=vec4(base,1.);
       #include <colorspace_fragment>
     }`,
  });
  const dome = new T.Mesh(new T.SphereGeometry(1, 32, 16), water);
  dome.frustumCulled = false;
  dome.renderOrder = 10;
  scene.add(dome);
  return (t: number) => {
    clock.value = t;
    water.uniforms.depth.value = deepWater(focus.value.z, focus.value.y);
  };
}
