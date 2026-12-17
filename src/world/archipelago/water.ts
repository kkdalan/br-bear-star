import * as T from "three";
import type { SkyUniforms } from "../../environment/lighting";
import { lagoon } from "../regions";
import { seaLevel } from "../regions/lagoon/basin";
import { regions } from "./regions";

// Use world coordinates for the shallows so the tidal band stays fixed to each
// beach. Two crossing swells break the sky reflection into patches of light.
export function sea(scene: T.Scene, skyLight: SkyUniforms) {
  const time = { value: 0 };
  const shores = { value: regions.map((r) => new T.Vector3(r.x, r.z, r.r)) };
  const water = new T.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.34,
  });
  water.onBeforeCompile = (s) => {
    s.uniforms.seaTime = time;
    s.uniforms.horizonColor = skyLight.horizonColor;
    s.uniforms.darkness = skyLight.darkness;
    s.uniforms.shores = shores;
    const varying = "varying vec2 seaPoint;\n";
    s.vertexShader =
      varying +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
    #include <begin_vertex>
    seaPoint=(modelMatrix*vec4(position,1.)).xz;
   `,
      );
    s.fragmentShader =
      varying +
      `uniform float seaTime, darkness;
   uniform vec3 horizonColor;
   uniform vec3 shores[${regions.length}];
   float swell(vec2 p,float t){
     return sin(1.19*p.x+.44*p.y+t+sin(p.y*.71-t*.3))*.47
      +sin(1.64*p.y+sin(.89*p.x+t*.62)-t)*.34
      +sin(dot(p,vec2(3.1,-2.14))+t*1.42)*.19;
   }
   ` +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
     #include <color_fragment>
     float d=500.;
     for(int i=0;i<${regions.length};++i)d=min(d,length(seaPoint-shores[i].xy)-shores[i].z);
     vec2 basin=seaPoint-vec2(${lagoon.x.toFixed(2)},${lagoon.z.toFixed(2)});
     float cove=length(vec2(basin.x*.87,basin.y+7.))+.38*sin(basin.x*.76)+.37*sin(basin.y*1.13+basin.x*.41);
     if(cove<8.) d=max(d,7.18-cove);
     float wave=swell(seaPoint,seaTime*.82);
     float small=swell(seaPoint*2.4,-seaTime*.79);
     float crest=wave+.32*small;
     float channel=smoothstep(0.,16.,d+crest*1.08);
     float sky=pow(1.-max(0.,normalize(cameraPosition-vec3(seaPoint.x,-.68,seaPoint.y)).y),3.);
     vec3 sea=mix(vec3(.106,.54,.48),vec3(.022,.201,.293),channel);
     sea+=vec3(.018,.035,.047)*crest;
     sea=mix(sea,vec3(.51,.71,.87),sky*(.64+.13*wave));
     float surf=1.-smoothstep(.08,.43,abs(d-.55-.32*wave-.21*sin(seaTime*1.5)));
     sea+=vec3(.43,.49,.47)*(surf*.65+smoothstep(.85,1.19,crest)*.58);
     diffuseColor.rgb=sea;
     totalEmissiveRadiance+=horizonColor*sky*(.28+.42*darkness+.08*wave);
   `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
     #include <normal_fragment_maps>
     normal=normalize(normal+mat3(viewMatrix)*vec3(.052*small,0.,.067*wave));
   `,
        );
  };
  const mesh = new T.Mesh(new T.PlaneGeometry(900, 900), water);
  mesh.name = "tidal-water";
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = seaLevel;
  mesh.receiveShadow = true;
  scene.add(mesh);
  return (t: number) => {
    time.value = t;
  };
}
