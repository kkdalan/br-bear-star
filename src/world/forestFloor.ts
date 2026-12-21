import * as T from "three";
import { sprays } from "./botany/canopy";
import { sequence } from "../core/sequence";
import { trees } from "./geography/groves";
import { woodland } from "./archipelago/sites";
import { heightAt } from "./layout";
import { air, weather } from "../render/weather";

export function forestFloor(scene: T.Scene) {
  const rand = sequence(431),
    base = new T.Group();
  base.name = "迷霧之森・林下";
  scene.add(base);
  const sites = [
    ...trees,
    ...woodland.filter((t) => t.region.id === "forest"),
  ].filter((t) => t.z < -113 && t.z > -217 && Math.abs(t.x + 12) < 23);
  const fern = sprays(base, sites.length * 30);
  const pivot = new T.Object3D();
  let n = 0;
  for (const { x, z } of sites) {
    for (let j = 0; j < 5; j++) {
      const a = j * 2.4 + rand(),
        r = 0.63 + rand() * 1.43;
      const px = x + r * Math.cos(a),
        pz = z + r * Math.sin(a);
      const size = 0.34 + rand() * 0.69;
      pivot.position.set(px, heightAt(px, pz) - 0.055, pz);
      for (let k = 0; k < 6; k++) {
        pivot.rotation.set(
          0.52 + rand() * 0.86,
          k * 1.047 + a,
          0.19 * rand(),
          "YXZ",
        );
        pivot.scale.set(size * 0.63, size, size);
        pivot.updateMatrix();
        fern.setMatrixAt(n, pivot.matrix);
        fern.setColorAt(
          n++,
          new T.Color(0x9bb976).multiplyScalar(0.61 + rand() * 0.44),
        );
      }
    }
  }
  // Thin moving pockets of ground mist. The outer edge and near camera fade to clear.
  const haze = new T.ShaderMaterial({
    uniforms: weather,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    vertexShader: `varying vec2 v; varying vec3 world;
 void main(){v=uv;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);world=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:
      air +
      `varying vec2 v;varying vec3 world;
 void main(){
 float edge=max(0.,1.-length(2.*v-1.));
 float d=distance(cameraPosition,world);
 float wisps=billow(world.xz*.24+vec2(seconds*.053,world.y*.65));
 float opacity=.24*edge*smoothstep(.25,.75,wisps)*smoothstep(4.,12.,d)*(1.-smoothstep(34.,54.,d));
 gl_FragColor=vec4(.54,.64,.60,opacity);
 #include <colorspace_fragment>
 }`,
  });
  const veils = new T.InstancedMesh(new T.PlaneGeometry(), haze, 60);
  base.add(veils);
  for (let i = 0; i < 60; i++) {
    const x = -25 + rand() * 31,
      z = -117 - rand() * 96;
    pivot.position.set(x, heightAt(x, z) + 0.7 + rand(), z);
    pivot.rotation.set(0, rand() * Math.PI, 0);
    pivot.scale.set(11 + rand() * 14, 2 + rand() * 2, 1);
    pivot.updateMatrix();
    veils.setMatrixAt(i, pivot.matrix);
  }
  return (p: T.Vector3, surface: boolean) => {
    base.visible =
      surface && Math.abs(p.x + 12) < 78 && p.z < -63 && p.z > -271 && p.y < 50;
  };
}
