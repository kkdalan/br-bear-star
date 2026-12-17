import * as T from "three";
import { textures } from "./surfaces";
import { weather } from "./weather";

export function boulder() {
  const g = new T.IcosahedronGeometry(1, 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const rough =
      1 +
      0.15 * Math.sin(4 * x + 2 * z) * Math.cos(5 * y - z) +
      0.087 * Math.sin(z * 7 + x * 4 + y * 9);
    p.setXYZ(
      i,
      x * rough + 0.163 * y,
      0.6 * y * rough + 0.063 * z + 0.04 * Math.sin(8 * x + z),
      z * (rough - 0.132 * y),
    );
  }
  g.computeVertexNormals();
  return g;
}

// Local metre projections preserve the grain on arched walls, planks, and
// the split faces of a cliff even when many finishes share one draw.
export function masonry(crag = false) {
  const mat = new T.MeshStandardMaterial({ roughness: crag ? 0.97 : 0.84 });
  mat.customProgramCacheKey = () => (crag ? "cliff" : "weathered");
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, {
      cliff: { value: textures.rock },
      cedar: { value: textures.cedar },
      turbulence: weather.turbulence,
    });
    const common = "varying vec3 vStone, vFacing;\n";
    s.vertexShader =
      common +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      vStone=vec3(instanceMatrix*vec4(position,1.));
      vFacing=mat3(instanceMatrix)*(normal/vec3(
        dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),
        dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),
        dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz)));
    `,
      );
    s.fragmentShader =
      common +
      "uniform sampler2D cliff,cedar,turbulence;\n" +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
      #include <color_fragment>
      vec3 nStone=abs(normalize(vFacing));
      vec2 uvRock=nStone.y>max(nStone.x,nStone.z)?vStone.xz:nStone.x>nStone.z?vStone.zy:vStone.xy;
      vec3 mineral=texture2D(cliff,uvRock*.294).rgb;
      float veins=texture2D(turbulence,uvRock*.056).x;
      float relief;
      ${
        crag
          ? `
        diffuseColor.rgb*=.45+2.26*min(vec3(.61),mineral);
        diffuseColor.rgb*=.73+.34*smoothstep(-.52,.42,vStone.y);
        relief=mineral.g*1.4;
      `
          : `
        float timber=(1.-smoothstep(.26,.62,diffuseColor.r))*smoothstep(.033,.10,diffuseColor.r-diffuseColor.g);
        vec3 board=texture2D(cedar,uvRock*vec2(.46,.52)).rgb;
        float grain=mix(.84+mineral.g*.61,.49+board.r*2.,timber);
        float contact=.72+.28*smoothstep(-.12,.57,vStone.y);
        diffuseColor.rgb*=contact*grain*(.939+.117*veins);
        relief=.24*mineral.r+.083*veins+timber*board.r*.55;
      `
      }
    `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
      #include <normal_fragment_maps>
      vec3 r1=cross(dFdy(-vViewPosition),normal),r2=cross(normal,dFdx(-vViewPosition));
      float det=dot(dFdx(-vViewPosition),r1);
      normal=normalize(normal-sign(det)*${crag ? ".14" : ".034"}*(dFdx(relief)*r1+dFdy(relief)*r2)/max(abs(det),1e-7));
    `,
        );
  };
  return mat;
}
