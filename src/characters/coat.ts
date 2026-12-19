import * as T from "three";

export const muzzleCream = 0xfff7f1;

// Object-space noise keeps the nap attached to each moving piece of plush.
const noise = `
float hashFur(vec3 p) {
  p = fract(p * .1031);
  p += dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float nap(vec3 p) {
  vec3 i=floor(p), u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(
    mix(mix(hashFur(i),hashFur(i+vec3(1.,0.,0.)),u.x),
        mix(hashFur(i+vec3(0.,1.,0.)),hashFur(i+vec3(1.,1.,0.)),u.x),u.y),
    mix(mix(hashFur(i+vec3(0.,0.,1.)),hashFur(i+vec3(1.,0.,1.)),u.x),
        mix(hashFur(i+vec3(0.,1.,1.)),hashFur(i+1.),u.x),u.y),u.z);
}
`;

const patterns = {
  puppy: `
    float socket=length(vec2(abs(p.x)-.41,p.y-.04));
    float muzzle=length((p.xy-vec2(0.,-.33))*vec2(1.96,2.24));
    float seam=1.-smoothstep(.001,.024,abs(p.x));
    float shade=.48*(1.-smoothstep(.03,.2,socket))+.27*(1.-smoothstep(.83,1.18,muzzle));
    diffuseColor.rgb*=1.-shade*smoothstep(.38,.72,p.z)-.11*seam;
  `,
  belly: `
    float belly = length((p.xy + vec2(0., .14)) / vec2(.59, .68));
    float white = (1. - smoothstep(.96, 1.04, belly)) * smoothstep(.1, .35, p.z);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${new T.Color(muzzleCream).toArray().join(",")}), white);
  `,
  bearFace: `
    float d=distance(vec2(abs(p.x),p.y),vec2(.388,.10));
    float muzzle=length((p.xy-vec2(0.,-.32))*vec2(1.86,2.54));
    float seam=1.-smoothstep(.002,.028,abs(p.x));
    float occlusion=.52*(1.-smoothstep(.035,.191,d))+.32*(1.-smoothstep(.89,1.16,muzzle));
    diffuseColor.rgb*=1.-occlusion*smoothstep(.3,.75,p.z)-.13*seam;
  `,
  teddy: `
    float curls = nap(p*24. + 3.*nap(p*11.));
    float tufts = nap(p*51.+curls*3.);
    diffuseColor.rgb *= .51+.63*curls+.28*tufts;
  `,
  cream: "",
  tail: `
    float band = smoothstep(.2,.8,cos(vUvCoat.x*21. + nap(p*50.)*.6));
    diffuseColor.rgb *= 1.-.44*band;
  `,
  kitten: `
    float fuzz = (nap(p*vec3(77.,23.,50.))-.5)*.052;
    float x = abs(p.x)+fuzz, y=p.y+fuzz;
    float face = smoothstep(.08,.58,p.z);
    float blaze = 1.-smoothstep(.02,.17, x+.52*y-.252);
    float chin = 1.-smoothstep(-.34,-.08,y+.085*x*x);
    float white = max(chin,blaze)*smoothstep(-.32,.42,p.z);
    float stripe = 1.-smoothstep(.008,.106,abs(x-.36+.15*y));
    stripe = max(stripe,1.-smoothstep(.01,.094,abs(x-.06-.05*y)));
    stripe *= smoothstep(.27,.77,y);
    float cheeks = smoothstep(.63,.91,x)*smoothstep(-.15,.35,p.z)*(1.-smoothstep(.02,.11,abs(y+.24-.14*x)));
    float back = smoothstep(.36,.85,-p.z) * smoothstep(.43,.94,cos(x*17.+y*1.6));
    vec3 gray = diffuseColor.rgb*(1.-.47*max(max(stripe,cheeks),back));
    diffuseColor.rgb = mix(gray,vec3(1.,.979,.963),white);
    float socket=distance(vec2(x,y),vec2(.371,-.14));
    diffuseColor.rgb*=1.-.44*face*(1.-smoothstep(.125,.262,socket));
    float pink = length((vec2(x,y)-vec2(.56,-.335))*vec2(4.1,8.3));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.315,.37),face*.68*(1.-smoothstep(.05,1.,pink)));
  `,
};

const coats = { ...patterns, kittenBelly: patterns.belly };

export function coat(color: number, pattern: keyof typeof coats = "cream") {
  const mat = new T.MeshStandardMaterial({ color, roughness: 1 });
  mat.customProgramCacheKey = () => pattern;
  mat.onBeforeCompile = (shader) => {
    const vars = "varying vec3 vCoat; varying vec2 vUvCoat;\n";
    shader.vertexShader =
      vars +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n vCoat=position; vUvCoat=uv;",
      );
    shader.fragmentShader =
      vars +
      noise +
      shader.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
 #include <color_fragment>
 vec3 p=vCoat;
 ${pattern === "bearFace" || pattern === "belly" || pattern === "puppy" ? patterns.teddy : ""}
 ${coats[pattern]}
 float fluff=nap(p*vec3(240.,141.,180.));
 diffuseColor.rgb*=.89+.22*fluff;
 `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
 float sheen=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.45);
 outgoingLight+=vec3(.32,.25,.20)*sheen*(.5+fluff);
 outgoingLight*=.93+.12*fluff;
 #include <opaque_fragment>`,
        );
  };
  return mat;
}
