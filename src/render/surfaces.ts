import { printShader, printUniforms } from "./pawRelief";
import * as T from "three";
import { seaLevel } from "../world/regions/lagoon/basin";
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

export function terrainMaterial(
  map: T.Texture,
  biome = "green",
  coastal = false,
) {
  const volcanic = biome === "lava",
    reef = biome === "ocean",
    snow = biome === "snow",
    dunes = coastal && biome === "green";
  const mat = new T.MeshStandardMaterial({
    map,
    roughness: snow ? 0.79 : 0.97,
  });
  mat.customProgramCacheKey = () => "soil-" + biome + (coastal ? "-coast" : "");
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, weather, printUniforms, {
      bedrock: { value: textures.rock },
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
    const v = "varying vec3 soil;\n" + (coastal ? "varying vec2 shore;\n" : "");
    s.vertexShader =
      (coastal ? "attribute vec2 coast;\n" : "") +
      v +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      ${coastal ? "shore=coast;" : ""}
      soil=position.xzy*vec3(1.,1.,-1.);
    `,
      );
    s.fragmentShader =
      v +
      air +
      printShader +
      "uniform sampler2D fertile, dry, grains, bedrock;\n" +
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
      ${
        dunes
          ? `
      float bank=shore.x;
      float drift=eddy(xz*.52);
      float drySand=smoothstep(.055,.42,soil.y-(${seaLevel})+.14*(drift-.5)+.07*distortion.x);
      float wind=dot(xz,vec2(19.,8.))+2.2*sin(.87*xz.y+.26*xz.x)+drift*5.+distortion.y*.85;
      float ripple=sin(wind+.32*sin(wind))*(1.-smoothstep(.6,2.8,fwidth(wind)));
      ripple*=smoothstep(.1,.72,drift);
      vec3 tint=mix(vec3(.56,.48,.41),vec3(1.16,1.12,1.01),drySand);
      diffuseColor.rgb=mix(diffuseColor.rgb,sand*tint*(.85+.19*mottling+.12*drift+.04*ripple*drySand),bank);
      relief+=bank*drySand*.12*ripple;
      `
          : ""
      }
      `
      }
      ${
        coastal
          ? `
      float tide=soil.y-(${seaLevel})+.09*(mottling-.5)+.075*distortion.y;
      float wet=1.-smoothstep(.04,.52,tide);
      vec3 facing=abs(normalize(cross(dFdx(soil),dFdy(soil))));
      vec3 weights=pow(facing,vec3(4.));
      weights/=max(.001,dot(weights,vec3(1.)));
      vec3 stone=texture2D(bedrock,soil.zy*.25).rgb*weights.x+
                 texture2D(bedrock,soil.xz*.25).rgb*weights.y+
                 texture2D(bedrock,soil.xy*.25).rgb*weights.z;
      float strataPhase=soil.y*6.4+.51*xz.x+.24*xz.y+1.9*mottling+.46*distortion.x;
      float strata=smoothstep(-.99,-.69,sin(strataPhase));
      float outcrop=smoothstep(.08,.81,shore.y+.24*(mottling-.5));
      vec3 strataTint=${volcanic ? "vec3(.35,.39,.44)" : snow ? "vec3(.65,.84,1.15)" : "vec3(.86,.9,.94)"};
      vec3 cliff=(stone+.053)*strataTint*(.63+.37*strata);
      cliff*=mix(vec3(1.),vec3(.44,.56,.52),wet);
      diffuseColor.rgb=mix(diffuseColor.rgb,cliff,outcrop);
      relief=mix(relief,stone.g*3.1+.21*strata,outcrop);
      `
          : ""
      }
      float pressed=indentation(xz);
      diffuseColor.rgb*=mix(vec3(1.),${snow ? "vec3(.43,.59,.74)" : "vec3(.58,.45,.32)"},pressed);
      relief-=pressed*1.65;
    `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `#include <roughnessmap_fragment>
          ${coastal ? "roughnessFactor=mix(roughnessFactor,.5,wet*max(outcrop,shore.x));" : ""}`,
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
