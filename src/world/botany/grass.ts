import * as T from "three";
import { containsShop } from "../buildings/dimensions";
import { heightAt, radius, shops, inPalace } from "../layout";
import { focus, paws, seconds, breeze } from "../../render/weather";

// The blades belong to fixed cells in the landscape. The finite drawing
// window follows the walker, so a long hike never allocates more blades.
function blades() {
  const g = new T.InstancedBufferGeometry();
  const p: number[] = [],
    c: number[] = [],
    n: number[] = [],
    idx: number[] = [];
  for (let i = 0; i < 8; i++) {
    const angle = i * 2.39,
      x = Math.cos(angle),
      z = Math.sin(angle);
    const h = 0.49 + 0.51 * (0.5 + 0.5 * Math.sin(i * 8.2 + 1.7));
    const span = 0.012,
      spread = 0.034 + (0.05 * (i % 3)) / 2;
    const start = p.length / 3;
    for (const t of [0, 0.51, 1]) {
      const u = spread + 0.085 * t * t,
        width = span * (1 - t * 0.925);
      for (const side of [-1, 1]) {
        p.push(
          x * u - z * side * width,
          h * t - 0.073 * (1 - t),
          z * u + x * side * width,
        );
        n.push(x * 0.39, 0.91, z * 0.39);
        c.push(0.29 + 1.21 * t, 0.39 + 0.89 * t, 0.31 + 0.46 * t);
      }
    }
    for (const v of [start, start + 2])
      idx.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
  }
  for (const [key, data] of Object.entries({
    position: p,
    color: c,
    normal: n,
  }))
    g.setAttribute(key, new T.Float32BufferAttribute(data, 3));
  g.setIndex(idx);
  g.instanceCount = 178 * 178;
  return g;
}
const tuft = blades();

export function grassField(
  scene: T.Scene,
  canvas: HTMLCanvasElement,
  x: number,
  z: number,
  r: number,
  ground: (x: number, z: number) => number,
  tile = false,
) {
  // Sample the actual painted verge and paths once, and pack heights into
  // two bytes (0.5 mm steps) for stable interpolation on mobile GPUs.
  const size = tile ? 192 : 320,
    mask = document.createElement("canvas");
  mask.width = mask.height = size;
  const c = mask.getContext("2d")!;
  c.drawImage(canvas, 0, 0, size, size);
  const paint = c.getImageData(0, 0, size, size).data;
  const stores = shops.filter(
    (s) => Math.abs(s.x - x) < r + 6 && Math.abs(s.z - z) < r + 7,
  );
  const data = new Uint8Array(size * size * 4);
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++) {
      const u = (((i + 0.5) / size) * 2 - 1) * r,
        v = (((j + 0.5) / size) * 2 - 1) * r;
      const k = (j * size + i) * 4;
      const h = Math.max(
        0,
        Math.min(65535, Math.round((ground(u, v) + 5) * (tile ? 680 : 2040))),
      );
      data[k] = h >> 8;
      data[k + 1] = h & 255;
      data[k + 2] =
        tile || Math.hypot(u, v) < r - 1
          ? Math.max(0, Math.min(255, (paint[k + 1] - paint[k] - 2) * 13))
          : 0;
      if (
        inPalace(u + x, v + z) ||
        (stores.length &&
          stores.some((s) =>
            containsShop(s, u + x, v + z, 0.24 + (2 * r) / size),
          ))
      )
        data[k + 2] = 0;
      data[k + 3] = paint[k + 1];
    }
  const chart = new T.DataTexture(data, size, size);
  chart.minFilter = chart.magFilter = T.LinearFilter;
  chart.needsUpdate = true;
  const mat = new T.MeshLambertMaterial({
    side: T.DoubleSide,
    vertexColors: true,
  });
  mat.customProgramCacheKey = () => (tile ? "square-verge" : "round-verge");
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, {
      seconds,
      focus,
      paws,
      chart: { value: chart },
      bounds: { value: new T.Vector3(x, z, r) },
    });
    s.vertexShader =
      breeze +
      `
    uniform vec3 focus, bounds, paws[3];
    uniform sampler2D chart;
    uniform float seconds;
    vec3 dice(vec2 p){
      vec3 d=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      d+=dot(d,d.yzx+33.33);
      return fract((d.xxy+d.yzz)*d.zyx);
    }
    ` +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
      vec2 cell=vec2(gl_InstanceID%178,gl_InstanceID/178)-89.+floor(focus.xz/.137);
      vec3 a=dice(cell+1001.);
      vec2 point=(cell+a.xy)*.137;
      vec2 coord=(point-bounds.xy)/(bounds.z*2.)+.5;
      vec4 patchInfo=texture2D(chart,coord);
      float meadow=patchInfo.b*(1.-smoothstep(8.3,12.,distance(point,focus.xz)));
      float soil=dot(patchInfo.rg,vec2(32.,.125))*${tile ? "3." : "1."}-5.;
      ${tile ? "if(any(lessThan(coord,vec2(0.)))||any(greaterThanEqual(coord,vec2(1.))))meadow=0.;" : ""}
      vec3 root=vec3(point.x,soil,point.y);
      vec2 lean=vec2(0.);
      float contact=1.;
      for(int j=0;j<3;j++){
        vec2 outwards=point-paws[j].xz;
        float weight=(1.-smoothstep(.19,.86,length(outwards)))*(1.-smoothstep(.38,1.46,abs(paws[j].y-soil)));
        meadow*=1.-weight*.81;
        contact*=1.-weight*.72;
        lean+=weight*outwards*.46;
      }
      float damp=.48+.26*sin(.84*point.x+.44*point.y)+.19*cos(point.y*2.16+.3*sin(point.x));
      float height=(.095+.165*a.z)*(.64+.68*damp)*meadow;
      float tip=max(0.,position.y);
      vec2 offset=mat2(a.x,a.y,-a.y,a.x)*position.xz;
      vec3 transformed=root+vec3(offset.x,position.y*height-.021,offset.y);
      transformed.xz+=(wind(root,seconds)*height*.41*tip+lean)*tip;
      if(height<.007)transformed=root-vec3(0.,2.,0.);
      vColor*=contact*mix(vec3(.055,.155,.028),vec3(.41,.587,.085),clamp(a.y*.44+.68*damp-.17,0.,1.))*(.55+patchInfo.a*.75);
    `,
      );
    s.fragmentShader = s.fragmentShader.replace(
      "#include <normal_fragment_begin>",
      "#include <normal_fragment_begin>\n normal *= faceDirection;",
    );
  };
  const lawn = new T.Mesh(tuft, mat);
  lawn.name = "meadow-grass";
  lawn.receiveShadow = true;
  // Each island shares blade geometry. Skip a field completely outside
  // the local window, including when viewing a distant island from a bridge.
  lawn.frustumCulled = false;
  scene.add(lawn);
  return () => {
    lawn.visible =
      (tile ? Math.max : Math.hypot)(
        Math.abs(focus.value.x - x),
        Math.abs(focus.value.z - z),
      ) <
      r + 12;
  };
}
export function plantTurf(scene: T.Scene, map: HTMLCanvasElement) {
  return grassField(scene, map, 0, 0, radius, heightAt);
}
