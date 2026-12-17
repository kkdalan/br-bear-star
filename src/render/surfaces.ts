import * as T from "three";
import grass from "./maps/grass_path_2.jpg";
import sand from "./maps/coast_sand_01.jpg";
import grit from "./maps/gravelly_sand.jpg";
import rock from "./maps/rock_face_03.jpg";
import wood from "./maps/brown_planks_03.jpg";
import bark from "./maps/bark_willow_02.jpg";
import snow from "./maps/snow_02.jpg";
import { air, weather } from "./weather";

const pending: Promise<void>[] = [];
function tile(url: string) {
  let complete!: () => void;
  pending.push(new Promise<void>((done) => (complete = done)));
  const map = new T.TextureLoader().load(url, complete, undefined, complete);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
export const textures = {
  meadow: tile(grass),
  beach: tile(sand),
  scree: tile(grit),
  rock: tile(rock),
  cedar: tile(wood),
  bark: tile(bark),
  snow: tile(snow),
};
export const mapsReady = Promise.all(pending);

export function terrainMaterial(map: T.Texture, biome = "green") {
  const volcanic = biome === "lava",
    reef = biome === "ocean",
    snow = biome === "snow";
  const mat = new T.MeshStandardMaterial({
    map,
    roughness: snow ? 0.79 : 0.97,
  });
  mat.customProgramCacheKey = () => "soil-" + biome;
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, weather, {
      fertile: {
        value: snow
          ? textures.snow
          : volcanic
            ? textures.rock
            : reef
              ? textures.beach
              : textures.meadow,
      },
      dry: { value: volcanic ? textures.scree : textures.beach },
      grains: { value: textures.scree },
    });
    const v = "varying vec3 soil;\n";
    s.vertexShader =
      v +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      soil=position.xzy*vec3(1.,1.,-1.);
    `,
      );
    s.fragmentShader =
      v +
      air +
      "uniform sampler2D fertile, dry, grains;\n" +
      s.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
      vec2 xz=soil.xz;
      vec2 distortion=texture2D(turbulence,xz*.008).rg-.5;
      vec2 uv0=vMapUv+distortion*.0009;
      diffuseColor*=texture2D(map,uv0);
      vec2 q=xz+.07*distortion;
      vec3 a=texture2D(fertile,q*.318).rgb;
      vec3 b=texture2D(dry,xz*.246).rgb;
      vec3 c=texture2D(grains,mat2(.47,.32,-.32,.47)*q).rgb;
      float mottling=texture2D(turbulence,xz*.0016).b;
      float relief;
      ${
        volcanic
          ? `
      float radius=length(xz-vec2(-629.,-110.));
      float ash=1.-smoothstep(17.,27.,radius+3.8*(mottling-.5));
      diffuseColor.rgb=mix((b*.65+c*.35)*vec3(.54,.35,.26),a*vec3(.44,.33,.30),ash);
      float charred=billow(xz*.87+distortion*.2);
      float seam=1.-smoothstep(.009,.035,abs(charred-.48));
      diffuseColor.rgb*=.53+charred*.81;
      totalEmissiveRadiance+=vec3(1.32,.117,.003)*pow(ash,2.)*(seam*(.68+.24*sin(seconds*2.+14.*mottling))+.038);
      relief=dot(a+b,vec3(.32))-.08*seam;
      `
          : reef
            ? `
      float caustic=billow(xz*.53+vec2(seconds*.27,seconds*.066));
      vec2 ca=xz*1.64+.71*sin(xz.yx+seconds*.75)+caustic*2.;
      float line=abs(sin(ca.x)+.7*cos(ca.y+seconds*.7)+.38*sin(ca.y-ca.x));
      float street=smoothstep(.03,.22,diffuseColor.r-diffuseColor.b);
      diffuseColor.rgb=(b*.72+c*.28)*mix(diffuseColor.rgb,vec3(.31,.66,.7),.39);
      diffuseColor.rgb*=mix(vec3(.73,.86,.94),vec3(1.83,1.68,1.49),street);
      diffuseColor.rgb*=.87+.68*exp(-line*11.)*(.44+caustic)*(1.-.76*smoothstep(0.,36.,110.-xz.y));
      relief=dot(b+c,vec3(.24));
      `
            : snow
              ? `
      diffuseColor.rgb*=vec3(.84,.9,1.)*(.52+a*.79)*(.94+.13*mottling);
      relief=a.r;
      `
              : `
      float meadow=smoothstep(.002,.093,diffuseColor.g-diffuseColor.r);
      vec3 turf=diffuseColor.rgb*clamp(.34+a*3.34+vec3(.01,.12,.04),.24,1.72);
      vec3 sand=diffuseColor.rgb*(.39+.80*b+.38*c);
      diffuseColor.rgb=mix(sand,turf,meadow)*(.84+.27*mottling);
      relief=mix(dot(b+c,vec3(.23)),a.g*1.65,meadow);
      `
      }
    `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
      #include <normal_fragment_maps>
      vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
      vec3 R1=cross(dy,normal), R2=cross(normal,dx);
      float denom=dot(dx,R1);
      vec3 grad=(dFdx(relief)*R1+dFdy(relief)*R2);
      normal=normalize(normal-sign(denom)*grad*${volcanic ? ".087" : ".018"}/max(.0000001,abs(denom)));
    `,
        );
  };
  return mat;
}
