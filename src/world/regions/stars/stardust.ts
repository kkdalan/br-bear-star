import * as T from "three";
import { focus, seconds } from "../../../render/weather";
import { strip } from "../../journeys/decks";
import { lanes, starWidth } from "./chart";

// One transparent instanced billboard field. The invisible picking surface
// spans the whole stream, including the spaces between the little stars.
export function stardust(
  scene: T.Scene,
  targets: T.Mesh[],
  rand: () => number,
) {
  const positions: number[] = [],
    data: number[] = [];
  for (const { a, b, length, u, v } of lanes) {
    strip(
      scene,
      targets,
      (a.x + b.x) / 2,
      0,
      (a.z + b.z) / 2,
      length,
      starWidth * 2,
      Math.atan2(u, v),
    );
    const span = length - a.r - b.r;
    const count = Math.ceil(span / 0.61);
    for (let i = 0; i <= count; i++) {
      for (let j = -2; j <= 2; j++) {
        const core = j === 0;
        const d = a.r + (span * (i + (core ? 0 : rand() * 0.8))) / count;
        const w = core ? 0 : j * 0.68 + (rand() - 0.5) * 0.41;
        positions.push(
          a.x + d * u + w * v,
          core ? 0.048 : rand() * 0.19 - 0.1,
          a.z + d * v - w * u,
        );
        data.push(d, rand() * 6.28, core ? 1.26 : 0.27 + rand() * 0.56);
      }
    }
  }
  const g = new T.InstancedBufferGeometry();
  const quad = new T.PlaneGeometry(1, 1);
  g.setIndex(quad.index);
  g.setAttribute("position", quad.attributes.position);
  g.setAttribute(
    "site",
    new T.InstancedBufferAttribute(new Float32Array(positions), 3),
  );
  g.setAttribute(
    "speck",
    new T.InstancedBufferAttribute(new Float32Array(data), 3),
  );
  g.instanceCount = positions.length / 3;
  const mat = new T.ShaderMaterial({
    uniforms: { seconds, focus },
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    vertexShader: `attribute vec3 site,speck;uniform float seconds;uniform vec3 focus;
      varying vec2 st;varying float gold,pulse;
      void main(){
        st=position.xy*2.;
        vec3 p=site;
        float nearPaw=1.-smoothstep(.0,3.,length(focus.xz-p.xz));
        float beat=cos(speck.x*.77-seconds*2.4);
        pulse=.71+.16*sin(seconds*2.1+speck.y)+.22*beat+nearPaw*.72;
        gold=step(.94,speck.z);
        p.y+=.054*sin(speck.x*1.8+seconds*2.4+speck.y)+nearPaw*(1.-gold)*.29;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=position.xy*speck.z*(.66+pulse*.32)*clamp(-mv.z*.015,1.,1.28);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: `varying vec2 st;varying float gold,pulse;
      void main(){
        float r=length(st);
        float soft=.40*pow(max(0.,1.-r),2.3);
        float core=1.-smoothstep(.096,.21,r);
        float crossLight=.37*exp(-abs(st.x*st.y)*106.)*(1.-smoothstep(.0,.62,r));
        gl_FragColor=vec4(mix(vec3(.39,.68,1.),vec3(1.,.67,.24),gold)+core*.67,
           pulse*(core+soft+crossLight)*.88);
        #include <colorspace_fragment>
      }`,
  });
  const stream = new T.Mesh(g, mat);
  stream.name = "constellation-lights";
  stream.frustumCulled = false;
  scene.add(stream);
}
