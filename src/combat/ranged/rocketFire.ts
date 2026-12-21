import * as T from "three";
import { glow } from "../core/glow";
import { rocket } from "./rocket";

// A shared tile of independent noise channels. Sample progressively finer
// scales in the shader so the hot edges roll and break up as the gas cools.
const noise = new T.DataTexture(
  crypto.getRandomValues(new Uint8Array(128 * 128 * 4)),
  128,
  128,
);
noise.wrapS = noise.wrapT = T.RepeatWrapping;
noise.magFilter = noise.minFilter = T.LinearFilter;
noise.needsUpdate = true;
const plane = new T.PlaneGeometry(2, 2);
const vertexShader = `
varying vec2 p;
void main(){
 p=position.xy;
 vec4 centre=modelViewMatrix[3];
 centre.xy+=p*length(modelViewMatrix[0].xyz);
 gl_Position=projectionMatrix*centre;
}`;
const fragmentShader = `
varying vec2 p;
uniform sampler2D field;
uniform float heat,age,opacity,seed;
void main(){
 float radius=length(p);
 if(radius>1.)discard;
 vec2 q=p*2.3+vec2(seed,-age*2.4);
 vec2 warp=texture2D(field,(q+age)*.0078125).rg-.5;
 q+=warp*.85;
 float n=dot(vec4(texture2D(field,q/128.).r,texture2D(field,(q*2.1-age)/128.).g,
 texture2D(field,(q*4.4+age)/128.).b,texture2D(field,q*9./128.).a),vec4(.48,.28,.16,.08));
 float density=1.-radius+(n-.5)*1.18;
 float a=smoothstep(.04,.56,density)*(1.-smoothstep(.68,1.,radius));
 float temp=heat+.56*(n-.5)-radius*.34;
 vec3 ash=mix(vec3(.032,.026,.024),vec3(.31,.29,.26),clamp(n+p.y*.22,0.,1.));
 vec3 c=mix(ash,vec3(.52,.035,.003),smoothstep(.04,.35,temp));
 c=mix(c,vec3(1.7,.24,.008),smoothstep(.34,.60,temp));
 c=mix(c,vec3(2.5,1.05,.085),smoothstep(.56,.82,temp));
 c=mix(c,vec3(3.2,2.6,1.55),smoothstep(.8,1.09,temp));
 gl_FragColor=vec4(c,a*opacity);
 #include <colorspace_fragment>
}`;
const smooth = T.MathUtils.smoothstep;
export function rocketFire(
  group: T.Group,
  path: (d: number) => T.Vector3,
  scoped: boolean,
) {
  const materials: T.Material[] = [];
  function cloud(i: number) {
    const uniforms = {
      field: { value: noise },
      age: { value: 0 },
      heat: { value: 0 },
      opacity: { value: 0 },
      seed: { value: i * 17.17 },
    };
    const mat = new T.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      uniforms,
    });
    materials.push(mat);
    const mesh = new T.Mesh(plane, mat);
    group.add(mesh);
    return (
      pos: T.Vector3,
      r: number,
      heat: number,
      opacity: number,
      age: number,
    ) => {
      mesh.visible = opacity > 0.005 && r > 0.001;
      if (!mesh.visible) return;
      mesh.position.copy(pos);
      mesh.scale.setScalar(r);
      uniforms.age.value = age;
      uniforms.opacity.value = opacity;
      uniforms.heat.value = heat;
    };
  }
  const exhaust = Array.from({ length: 11 }, (_, i) => cloud(i));
  const smoke = Array.from({ length: 18 }, (_, i) => cloud(i + 11));
  const blast = Array.from({ length: 19 }, (_, i) => {
    const a = i * 2.4,
      r = i === 0 ? 0 : 0.7 + 1.25 * Math.abs(Math.sin(17 * i));
    const delta = new T.Vector3(
      Math.cos(a) * r,
      0.28 + 1.14 * Math.sin(39 * i),
      Math.sin(a) * r,
    );
    return { draw: cloud(i + 29), delta };
  });
  const flare = glow();
  flare.material.color.setHex(0xffae37);
  flare.renderOrder = 1;
  materials.push(flare.material);
  group.add(flare);
  const start = path(0);
  return {
    draw(
      t: number,
      d: number,
      after: number,
      at: T.Vector3,
      axis: T.Vector3,
      nozzle: number,
    ) {
      const length = 1.05 + 0.12 * Math.sin(t * 63) + 0.08 * Math.sin(t * 89);
      const base = at.clone().addScaledVector(axis, -nozzle);
      const pos = new T.Vector3();
      const burn = after
        ? 0
        : smooth(d - start.z, scoped ? 1.1 : 0, scoped ? 2.4 : 1);
      flare.visible = burn > 0;
      flare.position.copy(base).addScaledVector(axis, -0.09);
      flare.scale.setScalar(length * 0.71);
      flare.material.opacity = burn * 0.86;
      exhaust.forEach((draw, i) => {
        const u = i / (exhaust.length - 1);
        pos.copy(base).addScaledVector(axis, -u * length);
        pos.x += u * 0.055 * Math.sin(t * 46 - i * 1.15);
        pos.y += u * (0.05 * Math.cos(t * 53 - i * 0.8) + 0.045 * u);
        const r = 0.125 + 0.09 * Math.sin(u * 3.7) - 0.039 * u;
        draw(
          pos,
          r,
          1.23 - 0.88 * u,
          burn * (1 - 0.75 * u) * (scoped ? smooth(pos.z, 0.7, 1.8) : 1),
          t * 3 - u,
        );
      });
      smoke.forEach((draw, i) => {
        // Leave each puff at its emission point even as the rocket moves on.
        const spacing = 0.34,
          k = Math.floor((d - nozzle - 0.55) / spacing) - i;
        const z = k * spacing,
          age = after + (d - nozzle - z) / rocket.speed;
        const alpha =
          smooth(z - start.z, scoped ? 1.8 : 0, scoped ? 4.3 : 1) *
          (1 - smooth(age, 0.08, 0.55));
        pos.copy(path(z));
        pos.y += age * (0.82 + 0.38 * Math.sin(k * 3));
        pos.x += age * (0.41 + 0.52 * Math.cos(k * 7));
        draw(
          pos,
          0.14 + age * 0.8,
          0.4 - age * 2.3,
          alpha * (scoped ? 0.14 : 0.46),
          age + k * 0.37,
        );
      });
      blast.forEach(({ draw, delta }, i) => {
        const age = Math.max(0, after - (i % 5) * 0.018);
        const spread = 1 - Math.exp(-age * 9);
        pos.copy(at).addScaledVector(delta, spread);
        pos.y += age * age * 2.6;
        const radius = spread * (1.12 + 0.33 * Math.sin(i * 28) + age * 0.53);
        draw(
          pos,
          radius,
          1.08 - 0.12 * Math.sin(i * 8) - smooth(age, 0.04, 0.55) * 1.28,
          0.96 * (1 - smooth(age, 0.28, 1.03)),
          age * 1.6,
        );
      });
    },
    dispose() {
      materials.forEach((m) => m.dispose());
    },
  };
}
