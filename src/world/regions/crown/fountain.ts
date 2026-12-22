import * as T from "three";
import { seconds } from "../../../render/weather";
import { shape } from "../../../core/shapes";
import { metal } from "../../../items/materials";

export function flowingWater() {
  const water = new T.MeshStandardMaterial({
    color: 0xa9e2e4,
    emissive: 0x234652,
    roughness: 0.14,
    transparent: true,
    opacity: 0.68,
    depthWrite: false,
  });
  water.onBeforeCompile = (s) => {
    s.uniforms.flow = seconds;
    s.vertexShader =
      "varying float along;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nalong=uv.x;\n#ifdef USE_INSTANCING\nalong+=float(gl_InstanceID)*.137;\n#endif",
      );
    s.fragmentShader =
      "uniform float flow;varying float along;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
 float wave=along-.24*flow;
 float glint=.5+.5*sin(41.*wave+2.*sin(24.*wave)+.65*sin(113.*wave));
 float rim=1.-abs(dot(normalize(vViewPosition),normal));
 outgoingLight+=vec3(.47,.65,.69)*(.26*pow(glint,6.)+.75*rim*rim);
 #include <opaque_fragment>`,
      );
  };
  return water;
}

export function fountainWater(g: T.Group) {
  const water = flowingWater();
  const curve = new T.CatmullRomCurve3(
    Array.from({ length: 20 }, (_, i) => {
      const t = i / 19;
      return new T.Vector3(0, 1.95 + 1.06 * t - 2.4 * t * t, 0.19 + t * 1.04);
    }),
  );
  const stream = new T.TubeGeometry(curve, 30, 0.024, 6);
  const trim = metal(0xbb8847);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const jet = shape(g, stream, water);
    jet.rotation.y = a;
    jet.castShadow = false;
    const ripple = shape(
      g,
      new T.TorusGeometry(0.133, 0.009, 5, 24),
      water,
      Math.sin(a) * 1.23,
      0.626,
      Math.cos(a) * 1.23,
    );
    ripple.rotation.x = Math.PI / 2;
    ripple.castShadow = false;
  }
  for (const [y, r] of [
    [0.566, 1.49],
    [1.737, 0.79],
    [1.13, 0.29],
    [0.78, 0.31],
  ]) {
    shape(g, new T.TorusGeometry(r, 0.033, 8, 44), trim, 0, y).rotation.x =
      Math.PI / 2;
  }
}
