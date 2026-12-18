import * as T from "three";
import { noise } from "./weather";

// Sample a continuous grain in object space, without requiring UVs on cut edges.
export function texture(
  color: T.ColorRepresentation,
  roughness = 0.77,
  amount = 0.3,
  frequency = 1,
) {
  const mat = new T.MeshStandardMaterial({ color, roughness });
  mat.onBeforeCompile = (s) => {
    s.uniforms.grain = { value: noise };
    s.uniforms.finish = { value: new T.Vector2(amount, frequency) };
    s.vertexShader =
      "varying vec3 localPoint;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nlocalPoint=position;",
      );
    s.fragmentShader =
      "uniform sampler2D grain;uniform vec2 finish;varying vec3 localPoint;\n" +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
 #include <color_fragment>
 vec2 q=vec2(localPoint.x+localPoint.z*.61,localPoint.y-localPoint.z*.88)*finish.y;
 vec3 grit=texture2D(grain,q).rgb-.5;
 float flecks=texture2D(grain,q*.175).r-.5;
 diffuseColor.rgb*=1.+finish.x*(grit.x+grit.y*.7+flecks*.85);
 `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
 #include <normal_fragment_maps>
 normal=normalize(normal+grit*finish.x*.58);
 `,
        );
  };
  mat.customProgramCacheKey = () => "grain-v1";
  return mat;
}
