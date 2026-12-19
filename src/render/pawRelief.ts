import { Vector4 } from "three";
export const limit = 24;
const marks = Array.from({ length: limit }, () => new Vector4());
const strength = new Float32Array(limit);
const bounds = new Vector4();
const count = { value: 0 };
export const printUniforms = {
  printCount: count,
  printBounds: { value: bounds },
  prints: { value: marks },
  printWeight: { value: strength },
};

// Uniforms use world coordinates so a print spans slopes and tile seams.
export const printShader = `
  uniform int printCount;
  uniform vec4 printBounds, prints[${limit}];
  uniform float printWeight[${limit}];
  float indentation(vec2 xz){
    if(printCount==0 || any(lessThan(xz,printBounds.xy)) || any(greaterThan(xz,printBounds.zw))) return 0.;
    float depth=0.;
    for(int i=0;i<printCount;i++){
      vec4 m=prints[i];
      vec2 d=xz-m.xy;
      if(dot(d,d)>.16) continue;
      vec2 p=vec2(dot(d,vec2(m.z,-m.w)),dot(d,m.wz));
      p.x=abs(p.x);
      float pad=length((p-vec2(0.,-.072))*vec2(.8,1.))-.145;
      float toe=length((p-vec2(.066,.165))*vec2(1.,.78))-.054;
      float outer=length((p-vec2(.19,.098))*vec2(1.,.86))-.05;
      float cut=min(smoothstep(-.039,.008,pad),smoothstep(-.025,.008,min(toe,outer)));
      depth=max(depth,(1.-cut)*printWeight[i]);
    }
    return depth;
  }
`;
