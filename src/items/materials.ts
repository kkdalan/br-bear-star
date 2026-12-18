import * as T from "three";
import { texture } from "../render/grain";
export function hide(color: number) {
  return texture(color, 0.71, 0.48, 1.26);
}
export function timber(color: number) {
  const m = texture(color, 0.595, 0.22, 0.46);
  const grain = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    grain(s, r);
    s.fragmentShader = s.fragmentShader.replace(
      "#include <roughnessmap_fragment>",
      `
 #include <roughnessmap_fragment>
 float rings=sin(localPoint.x*285.+sin(localPoint.y*12.+localPoint.z*42.)*.95+flecks*1.36);
 diffuseColor.rgb*=.94+.12*rings;
 `,
    );
  };
  m.customProgramCacheKey = () => "timber-v1";
  return m;
}
// Broad bands from the sky and ground and a slim moving edge highlight.
// The same brushed metal works in the island scene and the studio preview.
export function metal(color: number, metalness = 0.54) {
  const m = texture(color, 0.315, 0.124, 1.15);
  m.metalness = metalness;
  const grain = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    grain(s, r);
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
 vec3 reflection=reflect(-normalize(vViewPosition),normal);
 float horizon=smoothstep(-.09,.21,reflection.y+.19*reflection.x);
 float glint=pow(max(dot(reflection,normalize(vec3(-.4,.71,.58))),0.),16.);
 float strip=pow(max(0.,1.-abs(reflection.x-.44*reflection.y-.58)),11.);
 vec3 metalTint=mix(vec3(1.),diffuseColor.rgb,.43);
 outgoingLight+=metalTint*(.025+.17*horizon+.37*strip+.55*glint)*metalnessFactor;
 #include <opaque_fragment>
 `,
    );
  };
  m.customProgramCacheKey = () => "brushed-metal-v1";
  return m;
}
