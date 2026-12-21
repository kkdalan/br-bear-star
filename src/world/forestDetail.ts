import * as T from "three";
import { group, shape, ball } from "../core/shapes";
import { textures } from "../render/surfaces";
import { heightAt } from "./layout";
import { guardian } from "./chapter";
import { sprays } from "./botany/canopy";
import { sequence } from "../core/sequence";
export const bark = new T.MeshStandardMaterial({
  color: 0xd5ae90,
  map: textures.bark,
  bumpMap: textures.bark,
  bumpScale: 0.075,
  roughness: 0.96,
});
export const stone = new T.MeshStandardMaterial({
  color: 0xceccc0,
  map: textures.rock,
  bumpMap: textures.rock,
  bumpScale: 0.06,
  roughness: 0.97,
});
export const planks = new T.MeshStandardMaterial({
  color: 0xffd4a0,
  map: textures.cedar,
  bumpMap: textures.cedar,
  bumpScale: 0.035,
  roughness: 0.87,
});
const thorns = new T.MeshStandardMaterial({ color: 0x511e31, roughness: 0.52 });
export function chokePoint(g: T.Group) {
  const rand = sequence(3017);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const points: T.Vector3[] = [];
      for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const x = side * (3.21 + t * 13.64),
          z = 3.25 - j * 0.59 + Math.sin(t * 10 + j) * 0.44;
        const floor =
          heightAt(g.position.x + x, g.position.z + z) - g.position.y;
        const y =
          floor +
          0.32 +
          j * 0.59 +
          Math.sin(t * 11 + j) * 0.52 +
          (1 - t) ** 4 * 2.1 -
          t ** 11 * 4;
        points.push(new T.Vector3(x, y, z));
        if (i > 1 && i < 13 && i % 2 === j % 2) {
          const spike = shape(
            g,
            new T.ConeGeometry(0.21, 0.86 + rand(), 8),
            thorns,
            x,
            y + 0.54,
            z + 0.25,
          );
          spike.rotation.z = side * (0.35 + rand() * 0.7);
          spike.rotation.x = 0.33;
        }
      }
      const geometry = new T.TubeGeometry(
        new T.CatmullRomCurve3(points),
        54,
        0.55 - j * 0.044,
        10,
      );
      const uv = geometry.getAttribute("uv");
      for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 5);
      shape(g, geometry, bark);
    }
    for (let j = 0; j < 13; j++) {
      const x = side * (6 + j * 0.86),
        z = rand() * 3 - 1;
      const floor = heightAt(x + g.position.x, z + g.position.z) - g.position.y;
      const rock = shape(
        g,
        new T.DodecahedronGeometry(1, 1),
        stone,
        x,
        floor + 0.8,
        z,
      );
      rock.scale.set(1.6, 2.6 + rand() * 2, 1.7);
      rock.rotation.set(rand() * 0.31, rand() * 6, rand() * 0.4);
    }
  }
}
export function undergrowth(g: T.Group) {
  const rand = sequence(422);
  const bushes = sprays(g, 440);
  const pivot = new T.Object3D();
  for (let i = 0; i < bushes.count; i++) {
    const x = (i % 2 ? 1 : -1) * (5 + rand() * 9),
      z = rand() * 12;
    const y = heightAt(x + guardian.x, guardian.z + z) - g.position.y;
    pivot.position.set(x, y - 0.1, z);
    pivot.rotation.set(rand() * 0.92, rand() * 6.28, rand() - 0.5);
    pivot.scale.setScalar(0.57 + rand() * 1.42);
    pivot.updateMatrix();
    bushes.setMatrixAt(i, pivot.matrix);
  }
}
export function hearth(camp: T.Group) {
  const pit = group(
    camp,
    0,
    heightAt(camp.position.x, camp.position.z + 3.75) - camp.position.y + 0.05,
    3.75,
  );
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5;
    const rock = shape(
      pit,
      new T.DodecahedronGeometry(0.26, 1),
      stone,
      0.74 * Math.cos(a),
      0.13,
      0.74 * Math.sin(a),
    );
    rock.rotation.set(i, a, i * 0.28);
    rock.scale.set(1, 0.82, 0.84);
  }
  for (let i = 0; i < 6; i++) {
    const log = group(pit);
    log.rotation.y = (i * Math.PI) / 3;
    shape(
      log,
      new T.CylinderGeometry(0.08, 0.12, 0.81, 10),
      bark,
      0,
      0.28,
      0.31,
    ).rotation.x = -0.95;
  }
  const firelight = new T.PointLight(0xff9238, 5, 5);
  firelight.position.y = 0.79;
  pit.add(firelight);
  const fire = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: { time: { value: 0 } },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 v; uniform float time;
 void main(){
 float t=time*5., y=v.y;
 float x=v.x-.5+.10*y*sin(y*7.-t)+.035*sin(16.*y-t*1.3);
 float wick=.12*sin(28.*x+3.*y+t)+.065*sin(19.*x-7.*y-t*.8);
 float heat=1.-length(vec2(x*2.55,y))-.44*y+wick;
 vec3 c=mix(vec3(1.,.18,.013),vec3(1.,.91,.5),smoothstep(.13,.78,heat));
 gl_FragColor=vec4(c,smoothstep(.01,.28,heat)*smoothstep(0.,.08,y));}`,
  });
  for (let i = 0; i < 3; i++) {
    const sheet = shape(pit, new T.PlaneGeometry(1.1, 1.5), fire, 0, 0.89);
    sheet.rotation.y = (i * Math.PI) / 3;
    sheet.castShadow = false;
  }
  const spark = new T.MeshBasicMaterial({ color: 0xffbd5e });
  const embers = Array.from({ length: 16 }, () =>
    ball(pit, spark, 0, 0, 0, 0.014),
  );
  return (t: number) => {
    fire.uniforms.time.value = t;
    firelight.intensity = 5 + Math.sin(t * 8) + 0.41 * Math.sin(t * 19);
    embers.forEach((e, i) => {
      const u = (t * 0.72 + i * 0.319) % 1;
      e.position.set(
        Math.sin(i + t) * 0.29 + u * 0.34,
        0.49 + u * 1.72,
        Math.cos(i * 2.4) * 0.21,
      );
      e.scale.setScalar(0.022 * (1 - u));
    });
  };
}
