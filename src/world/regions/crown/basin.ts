import * as T from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { flowingWater } from "./fountain";
import { preference } from "../../../config/preferences";
import { sequence } from "../../../core/sequence";
import { mirrorLayer } from "../../../render/lookingGlass";
import { seconds, noise } from "../../../render/weather";
import { metal } from "../../../items/materials";
import { Bricks, finishMould } from "../../buildings/kit";

const level = 0.51,
  impact = 1.48,
  count = 8;
const gold = metal(0xf6c36c);
const marble = new T.MeshStandardMaterial({ roughness: 0.32 });
marble.onBeforeCompile = (s) => {
  s.uniforms.grain = { value: noise };
  s.vertexShader =
    "varying vec3 stone;\n" +
    s.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nstone=position;",
    );
  s.fragmentShader =
    "uniform sampler2D grain; varying vec3 stone;\n" +
    s.fragmentShader.replace(
      "#include <color_fragment>",
      `
    #include <color_fragment>
    vec2 uvStone=stone.xz + stone.y*vec2(.65,1.2);
    float folds=texture2D(grain,uvStone*.011).r;
    float hair=texture2D(grain,uvStone*.13).g;
    float vein=abs(sin(uvStone.x*6. + 3.*uvStone.y + folds*2.5 + hair*.12));
    diffuseColor.rgb*=.84+.20*folds+.08*hair-.23*(1.-smoothstep(0.,.14,vein));
  `,
    );
};
function turned(points: number[][]) {
  return finishMould(
    new T.LatheGeometry(
      points.map(([x, y]) => new T.Vector2(x, y)),
      80,
    ),
    marble,
  );
}
const basin = turned([
  [0, -0.08],
  [2.21, -0.08],
  [2.21, 0.04],
  [2.18, 0.09],
  [2.1, 0.12],
  [2.08, 0.17],
  [2.08, 0.39],
  [2.16, 0.43],
  [2.19, 0.49],
  [2.2, 0.56],
  [2.17, 0.61],
  [2.11, 0.64],
  [1.98, 0.64],
  [1.93, 0.595],
  [1.91, 0.53],
  [1.91, 0.15],
  [0, 0.15],
]);
const pedestal = turned([
  [0, 0.22],
  [0.56, 0.22],
  [0.56, 0.53],
  [0.51, 0.61],
  [0.39, 0.67],
  [0.33, 0.74],
  [0.31, 0.81],
  [0.235, 0.9],
  [0.21, 1.12],
  [0.26, 1.2],
  [0.38, 1.25],
  [0.43, 1.33],
  [0.71, 1.46],
  [0.8, 1.53],
  [0.805, 1.59],
  [0.835, 1.62],
  [0.835, 1.69],
  [0.79, 1.72],
  [0.71, 1.71],
  [0.65, 1.6],
  [0, 1.55],
]);
const band = finishMould(
  new T.TorusGeometry(1, 0.023, 8, 80).rotateX(Math.PI / 2),
  gold,
);
const bead = finishMould(new T.SphereGeometry(1, 12, 8), gold);
const bronze = finishMould(
  new T.CylinderGeometry(1, 1, 1, 64),
  metal(0x457573, 0.33),
);

function poolSurface(root: T.Group) {
  const surface = new Reflector(new T.CircleGeometry(1.92, 80), {
    textureWidth: 512,
    textureHeight: 320,
    multisample: 0,
    clipBias: 0.0001,
  });
  surface.name = "garden-water";
  surface.position.y = level;
  surface.rotation.x = -Math.PI / 2;
  surface.layers.set(mirrorLayer);
  root.add(surface);
  // The reflected image stays in the projection of the last capture; small
  // ripples and highlights still move every frame, even on low quality.
  const capture = surface.onBeforeRender;
  let last = -Infinity;
  const center = new T.Vector3();
  const mat = surface.material as T.ShaderMaterial;
  const reflection = { value: 0 };
  Object.assign(mat.uniforms, {
    seconds,
    reflection,
    turbulence: { value: noise },
  });
  surface.onBeforeRender = function (...args) {
    const [renderer, , camera] = args;
    const near =
      center
        .setFromMatrixPosition(surface.matrixWorld)
        .distanceToSquared(camera.position) <
      15 * 15;
    reflection.value = near && preference("quality") ? 1 : 0;
    if (!reflection.value || seconds.value - last < 0.1) return;
    if (!renderer.extensions.has("EXT_color_buffer_float"))
      surface.getRenderTarget().texture.type = T.UnsignedByteType;
    capture.apply(surface, args);
    last = seconds.value;
  };
  mat.vertexShader = `
    uniform mat4 textureMatrix;
    varying vec4 reflected;
    varying vec2 point;
    varying vec3 eye;
    void main(){
      reflected=textureMatrix*vec4(position,1.);
      point=position.xy;
      eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`;
  mat.fragmentShader = `
    uniform sampler2D tDiffuse,turbulence;
    uniform float seconds,reflection;
    varying vec4 reflected;
    varying vec2 point;
    varying vec3 eye;
    void main(){
      vec2 p=point;
      float t=seconds;
      float radius=length(p);
      vec2 wind=texture2D(turbulence,p*.019+vec2(.004,.007)*t).rg-.5;
      vec2 fine=texture2D(turbulence,p*.071-vec2(.008,.012)*t).gb-.5;
      vec2 slope=wind*.115+fine*.044;
      float white=0.;
      #ifdef UPPER_BOWL
      // Small outward waves around the lotus feed the spouts.
      slope+=p/max(.001,radius)*sin(radius*39.-t*5.)*.055;
      #else
      // Fold the eight jets into a single sector to find the nearest impact.
      float sector=6.2831853/${count}.;
      float a=floor(atan(p.y,p.x)/sector+.5)*sector;
      vec2 d=p-vec2(cos(a),sin(a))*${impact};
      float r=length(d);
      float wave=sin(r*46.-10.*t+wind.x*2.);
      slope+=d/max(.001,r)*wave*.18*exp(-r*2.8);
      white+=pow(max(0.,wave),6.)*.44*exp(-r*3.);
      white+=(1.-smoothstep(.02,.19,r+.095*fine.x))*(.8+.5*wind.x);
      #endif
      vec3 n=normalize(vec3(slope.x,1.,-slope.y));
      vec3 v=normalize(eye);
      vec3 ray=reflect(-v,n);
      float fresnel=pow(1.-max(0.,dot(v,n)),3.);
      // Refracted turquoise tiles with pale moving caustics.
      vec2 uv=p+slope*.24;
      vec2 seam=abs(fract(uv*8.)-.5);
      float grout=smoothstep(.445,.50,max(seam.x,seam.y));
      float tile=texture2D(turbulence,(floor(uv*8.)+.5)/256.).r;
      vec3 bed=mix(vec3(.013,.136,.156),vec3(.042,.35,.35),tile);
      bed+=vec3(.07,.10,.09)*grout;
      float lace=abs(sin(16.*uv.x+sin(uv.y*9.+t))+cos(15.*uv.y+.8*t+sin(uv.x*10.)));
      bed+=vec3(.09,.22,.2)*(1.-smoothstep(.02,.33,lace));
      #ifdef UPPER_BOWL
      bed*=smoothstep(.09,.25,radius)*(1.-.62*smoothstep(.54,.7,radius));
      #else
      bed*=smoothstep(.38,.88,radius)*(1.-.66*smoothstep(1.72,1.94,radius));
      #endif
      vec3 color=bed;
      if(reflection>0. && reflected.w>0.){
        vec2 uvMirror=reflected.xy/reflected.w+slope*.17;
        vec3 room=texture2D(tDiffuse,clamp(uvMirror,.001,.999)).rgb;
        color=mix(color,room,.22+.52*fresnel);
      }
      float shine=pow(max(0.,ray.y),85.);
      color+=vec3(1.,.82,.5)*shine+vec3(.65,.85,.89)*white;
      gl_FragColor=vec4(color,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;
  // Reuse the moving surface without a second reflection camera.
  const bowl = new T.Mesh(
    new T.CircleGeometry(0.7, 64),
    new T.ShaderMaterial({
      defines: { UPPER_BOWL: 1 },
      uniforms: {
        ...mat.uniforms,
        reflection: { value: 0 },
        tDiffuse: { value: null },
      },
      vertexShader: mat.vertexShader,
      fragmentShader: mat.fragmentShader,
    }),
  );
  bowl.rotation.x = -Math.PI / 2;
  bowl.position.y = 1.671;
  root.add(bowl);
}

// Follow a parabolic arc from each spout to the same point used by the
// ripple shader. The jet narrows as its downward velocity increases.
function waterArc() {
  const path = new T.CatmullRomCurve3(
    Array.from({ length: 24 }, (_, i) => {
      const t = i / 23;
      return new T.Vector3(
        0,
        1.66 + 0.75 * t + (level - 1.66 - 0.75) * t * t,
        0.8 + (impact - 0.8) * t,
      );
    }),
  );
  const tube = new T.TubeGeometry(path, 28, 0.032, 7);
  const p = tube.attributes.position;
  for (let i = 0; i <= 28; i++) {
    const at = path.getPointAt(i / 28);
    for (let k = 0; k <= 7; k++) {
      const j = i * 8 + k;
      const v = new T.Vector3()
        .fromBufferAttribute(p, j)
        .lerp(at, (0.49 * i) / 28);
      p.setXYZ(j, v.x, v.y, v.z);
    }
  }
  return finishMould(tube, flowingWater());
}
const arc = waterArc();
const spray = new T.MeshBasicMaterial({
  color: 0xe3f8ff,
  transparent: true,
  opacity: 0.72,
  depthWrite: false,
});
spray.onBeforeCompile = (s) => {
  s.uniforms.clock = seconds;
  s.vertexShader =
    "uniform float clock;\n" +
    s.vertexShader.replace(
      "#include <project_vertex>",
      `
    float phase=fract(clock*(2.3+.5*sin(float(gl_InstanceID)))+float(gl_InstanceID)*.618);
    transformed*=1.-phase*.63;
    #include <project_vertex>
    vec3 kick=vec3(phase*.21,.57*phase*(1.-phase),0.);
    vec3 dir=normalize(instanceMatrix[0].xyz);
    mvPosition.xyz+=mat3(modelViewMatrix)*(dir*kick.x+vec3(0.,kick.y,0.));
    gl_Position=projectionMatrix*mvPosition;`,
    );
};
const drop = finishMould(new T.OctahedronGeometry(1), spray);
export function gardenFountain(garden: Bricks, parent: T.Group) {
  const ivory = 0xf6ddbb;
  garden.part(basin, ivory, 0, 0, 0, 1, 1, 1);
  garden.part(pedestal, ivory, 0, 0, 0, 1, 1, 1);
  garden.part(bronze, 0xffffff, 0, 0.29, 0, 2.085, 0.19, 2.085);
  for (const [r, y] of [
    [2.077, 0.185],
    [2.077, 0.395],
    [2.15, 0.535],
    [1.948, 0.606],
    [0.5, 0.602],
    [0.326, 0.804],
    [0.275, 1.19],
    [0.803, 1.608],
    [0.81, 1.697],
  ])
    garden.part(band, 0xffe4b2, 0, y, 0, r, 0.82, r);
  for (let i = 0; i < 48; i++) {
    const face = garden.at(0, 0, 0, (i * Math.PI) / 24);
    face.part(bead, 0xffde99, 0, 0.29, 2.08, 0.045, 0.063, 0.028);
    if (i % 3 === 0) {
      face
        .at(0, 1.42, 0.545, 0, 0, -0.42)
        .part(bead, 0xffd999, 0, 0, 0, 0.063, 0.051, 0.262);
      face.part(bead, 0xffe0af, 0, 0.974, 0.23, 0.026, 0.217, 0.025);
    }
  }
  garden.part(bead, 0xffe4ac, 0, 1.79, 0, 0.112, 0.28, 0.112);
  const rand = sequence(39814);
  for (let i = 0; i < count; i++) {
    const nozzle = garden.at(0, 0, 0, (i * 2 * Math.PI) / count);
    nozzle
      .at(0, 1.8, 0.13, 0, 0, 0.51)
      .part(bead, 0xffe5a1, 0, 0, 0, 0.066, 0.19, 0.054);
    nozzle.part(bead, 0xffdd9b, 0, 1.656, 0.805, 0.074, 0.074, 0.061);
    nozzle.part(arc, 0xffffff, 0, 0, 0, 1, 1, 1);
    for (let j = 0; j < 17; j++) {
      const size = 0.008 + 0.013 * rand();
      nozzle
        .at(
          (rand() - 0.5) * 0.097,
          level + 0.008,
          impact + (rand() - 0.5) * 0.085,
          rand() * Math.PI * 2,
        )
        .part(drop, 0xffffff, 0, 0, 0, size, size * 1.42, size);
    }
  }
  poolSurface(garden.mount(parent));
}
