import * as T from "three";
import { flexible } from "../../render/weather";

// Thin layers scatter some of the light striking their backs. RE_Direct receives
// the shadowed light from Three, so hidden leaves do not glow through a canopy.
const scatter = `
#include <lights_physical_pars_fragment>
void lightPetal(const in IncidentLight light, const in vec3 p, const in vec3 n,
  const in vec3 view, const in vec3 coatN, const in PhysicalMaterial surface,
  inout ReflectedLight reflected) {
  RE_Direct_Physical(light, p, n, view, coatN, surface, reflected);
  float behind = max(0., -dot(light.direction, n));
  float towardEye = max(0., -dot(light.direction, view));
  vec3 filtered = mix(surface.diffuseColor, sqrt(surface.diffuseColor), .23);
  float through = behind * (.31 + .40 * towardEye * towardEye);
  reflected.directDiffuse += light.color * BRDF_Lambert(filtered) * through;
}
#undef RE_Direct
#define RE_Direct lightPetal
`;

// The unscaled local blade is one unit long, from petiole to tip.
const leafDetail = `
  float along = vPart.z;
  float across = abs(vPart.x);
  float vein = 1. - smoothstep(.003, .022, across);
  float rib = abs(fract((along - .56 * across) * 7.) - .5);
  float detail = 1. - smoothstep(.012, .064, fwidth(along));
  float fine = (1. - smoothstep(.01, .095, rib)) * (1. - smoothstep(.10, .40, across));
  diffuseColor.rgb *= 1. + detail * (.14 * vein + .085 * fine);
`;

// Soft streaks run radially outwards from the darker heart of each blossom.
const flowerDetail = `
  float r = length(vPart.xz);
  float fibres = sin(atan(vPart.x + .0001, vPart.z) * 35. + 2. * r);
  float edge = smoothstep(.25, .97, r);
  diffuseColor.rgb *= mix(vec3(.82,.58,.51),vec3(1.08,1.05,1.04),edge);
  diffuseColor.rgb *= 1. + .047 * fibres * edge * (1. - smoothstep(.02,.11,fwidth(r)));
`;

function foliage(kind: "leaf" | "petal" | "blossom") {
  const mat = new T.MeshStandardMaterial({
    roughness: kind === "leaf" ? 0.62 : 0.78,
    vertexColors: kind !== "blossom",
    side: kind === "blossom" ? T.DoubleSide : T.FrontSide,
  });
  mat.customProgramCacheKey = () => "garden-" + kind;
  mat.onBeforeCompile = (shader) => {
    const vars = "varying vec3 vPart;\n";
    shader.vertexShader =
      vars +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n vPart = position;",
      );
    shader.fragmentShader =
      vars +
      shader.fragmentShader
        .replace("#include <lights_physical_pars_fragment>", scatter)
        .replace(
          "#include <color_fragment>",
          "#include <color_fragment>\n" +
            (kind === "leaf"
              ? leafDetail
              : kind === "blossom"
                ? flowerDetail
                : ""),
        );
  };
  return bend(mat, kind);
}

// A small, seamless relief map shared by the large and miniature tree trunks.
// The dark fibres follow the axis of each individual branch.
function bark() {
  const size = 256,
    data = new Uint8Array(size * size);
  for (let y = 0; y < size; y++) {
    const t = (y * Math.PI * 2) / size;
    for (let x = 0; x < size; x++) {
      const a = (x * Math.PI * 2) / size;
      const crooked =
        a + 0.022 * Math.sin(t + 5 * a) + 0.012 * Math.sin(2 * t - 9 * a);
      const furrow = Math.sin(
        31 * crooked + 2.7 * Math.sin(7 * a + t) + 0.29 * Math.cos(4 * t),
      );
      const fleck = Math.sin(83 * crooked - 3 * Math.sin(7 * t + a));
      data[y * size + x] =
        211 +
        14 * Math.sin(9 * crooked + t) +
        13 * fleck -
        51 * Math.pow(Math.max(0, furrow), 4);
    }
  }
  const relief = new T.DataTexture(data, size, size, T.RedFormat);
  relief.generateMipmaps = true;
  relief.wrapS = relief.wrapT = T.RepeatWrapping;
  relief.magFilter = T.LinearFilter;
  relief.minFilter = T.LinearMipmapLinearFilter;
  relief.needsUpdate = true;
  const wood = new T.MeshStandardMaterial({
    roughness: 0.94,
    bumpMap: relief,
    bumpScale: 0.011,
  });
  wood.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <color_fragment>",
      "#include <color_fragment>\n diffuseColor.rgb *= .27 + .91 * texture2D(bumpMap, vBumpMapUv).r;",
    );
  };
  return wood;
}

// All parts of a head sample the same wind, with extra flutter at leaf tips.
function bend(mat: T.MeshStandardMaterial, kind: string) {
  const curl =
    kind === "leaf" ? "+.102*max(0.,position.z)*length(plant[2].xyz)" : "";
  return flexible(mat, ".075*clamp(wp.y,0.,.85)" + curl, kind);
}
const matte = new T.MeshStandardMaterial({ roughness: 0.76 });
export const materials = {
  leaf: foliage("leaf"),
  petal: foliage("petal"),
  blossom: foliage("blossom"),
  limb: bark(),
  brick: matte,
  joint: matte,
  stem: bend(matte.clone(), "stem"),
  stud: bend(
    new T.MeshStandardMaterial({ roughness: 0.91, vertexColors: true }),
    "pollen",
  ),
  vessel: new T.MeshStandardMaterial({ roughness: 0.36 }),
};
