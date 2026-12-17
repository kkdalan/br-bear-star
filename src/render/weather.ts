import * as T from "three";

// Shared simulation time, independent of wall-clock time and menu pauses.
export const viewpoint = new T.Vector3();
export const seconds = { value: 0 };
export const focus = { value: new T.Vector3() };
export const paws = {
  value: [new T.Vector3(), new T.Vector3(), new T.Vector3()],
};

// Four independent, smoothly filtered noise channels. Derivatives use the
// mip chain, which keeps fine eddies stable all the way to the horizon.
let seed = 90847;
const pixels = Uint8Array.from(
  { length: 256 * 256 * 4 },
  () => ((seed = (seed * 16807) % 2147483647) >>> 10) & 255,
);
export const noise = new T.DataTexture(pixels, 256, 256);
noise.wrapS = noise.wrapT = T.RepeatWrapping;
noise.generateMipmaps = true;
noise.minFilter = T.LinearMipmapLinearFilter;
noise.magFilter = T.LinearFilter;
noise.needsUpdate = true;

export const air = `
uniform float seconds;
uniform sampler2D turbulence;
float eddy(vec2 p){
  vec2 a=floor(p), f=fract(p);
  return texture2D(turbulence,(a+f*f*(3.-2.*f)+.5)/256.).r;
}
float billow(vec2 p){
  mat2 spin=mat2(1.77,1.07,-1.07,1.77);
  float a=eddy(p)*.52; p=spin*p;
  a+=eddy(p)*.254; p=spin*p;
  a+=eddy(p)*.128; p=spin*p;
  a+=eddy(p)*.064; p=spin*p;
  return a+eddy(p)*.034;
}
`;
export const weather = { seconds, turbulence: { value: noise } };

export const breeze = `
vec2 wind(vec3 p,float t){
 float gust=sin(dot(p.xz,vec2(.72,.33))-t*1.78)+.38*sin(p.z*1.45+t*2.44);
 return vec2(.46+gust*.59+.19*sin(p.z*4.7-t*4.12),.23+.39*sin(.67*p.x+t*1.6));
}
`;

// Convert wind in world metres back through each rotated, scaled instance.
// Bending is proportional to distance from the stem, including in shadow passes.
export function flexible<TMat extends T.Material>(
  material: TMat,
  amount: string,
  id: string,
) {
  const old = material.onBeforeCompile.bind(material);
  const key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + "-" + id;
  material.onBeforeCompile = (s, renderer) => {
    old(s, renderer);
    s.uniforms.seconds = seconds;
    s.vertexShader =
      "uniform float seconds;\n" +
      breeze +
      s.vertexShader.replace(
        "#include <project_vertex>",
        `
      mat4 plant=modelMatrix;
      #ifdef USE_INSTANCING
        plant=plant*instanceMatrix;
      #endif
      vec3 wp=(plant*vec4(transformed,1.)).xyz;
      vec2 gust=wind(wp,seconds)*(${amount});
      mat3 m=mat3(plant);
      vec3 scale2=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
      transformed+=transpose(m)*vec3(gust.x,-.09*abs(gust.x),gust.y)/max(scale2,vec3(.00001));
      #include <project_vertex>`,
      );
  };
  return material;
}
