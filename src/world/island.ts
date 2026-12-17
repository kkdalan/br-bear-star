import { cherry, heightAt, trees } from "./layout";
import { createGround } from "./ground";
import { landmarks } from "./landmarks";
import * as T from "three";
import { ball, box, group, shape } from "../core/shapes";
const lowSphere = new T.SphereGeometry(1, 20, 14);
const rippleSphere = new T.SphereGeometry(1, 8, 4);
const rng = T.MathUtils.seededRandom;

function cylinder(
  p: T.Object3D,
  c: number,
  x: number,
  y: number,
  z: number,
  a: number,
  b: number,
  h: number,
) {
  return shape(p, new T.CylinderGeometry(a, b, h, 48), c, x, y, z);
}
export function island(scene: T.Scene) {
  rng(18);
  const water = cylinder(scene, 0x5bcad3, 0, -1.08, 0, 165, 165, 0.8);
  water.receiveShadow = false;
  const { grass, isMeadow } = createGround(scene);
  rng(18);
  const sky = shape(
    scene,
    new T.SphereGeometry(145, 40, 30),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 v;void main(){float h=normalize(v).y;gl_FragColor=vec4(mix(vec3(.99,.91,.69),vec3(.23,.71,1.),smoothstep(-.09,.24,h)),1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  sky.castShadow = false;
  const clouds = group(scene);
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4,
      g = group(clouds, 89 * Math.sin(a), 6 + rng() * 19, 89 * Math.cos(a));
    g.rotation.y = a;
    for (let j = -2; j <= 2; j++)
      ball(g, 0xfffdf2, j * 3, 0, 0, 4, 1 + rng() * 3, 3).castShadow = false;
  }
  for (let i = 0; i < 22; i++) {
    const a = i * 0.87,
      d = 58 + rng() * 36;
    ball(
      scene,
      i % 2 ? 0x76baa7 : 0x73adb0,
      Math.sin(a) * d,
      -3,
      Math.cos(a) * d,
      9 + rng() * 13,
      4 + rng() * 9,
      11,
    );
  }
  const foam = group(scene);
  for (let i = 0; i < 500; i++) {
    const a = rng() * 6.28,
      d = 29 + rng() * 46;
    ball(
      foam,
      0xb9f9ee,
      Math.sin(a) * d,
      -0.673,
      Math.cos(a) * d,
      0.3 + rng() * 1.5,
      0.012,
      0.09,
    ).rotation.y = a;
  }
  for (const [x, z] of [
    [-10, -42],
    [33, 15],
    [-37, 5],
  ]) {
    const g = group(scene, x, 0, z);
    g.scale.setScalar(0.855);
    ball(g, 0x8cbe76, 0, -1, 0, 5, 2, 4);
    cylinder(g, 0xfff6db, 0, 4, 0, 1, 1.6, 7);
    cylinder(g, 0xe7614c, 0, 5, 0, 1.18, 1.31, 1.36);
    cylinder(g, 0x425961, 0, 7.5, 0, 1.44, 1.44, 0.26);
    cylinder(g, 0xffdc81, 0, 8.23, 0, 0.88, 0.88, 1.3);
    for (let i = 0; i < 8; i++)
      cylinder(
        g,
        0x455563,
        Math.sin(i * 0.785) * 0.9,
        8.23,
        Math.cos(i * 0.785) * 0.9,
        0.055,
        0.055,
        1.3,
      );
    cylinder(g, 0xdf543c, 0, 9.34, 0, 0.13, 1.33, 1);
    ball(g, 0xf5ab36, 0, 9.94, 0, 0.2);
    for (let i = 0; i < 3; i++)
      box(
        g,
        0x466574,
        0,
        2.1 + i * 2,
        1.49 - i * 0.175,
        0.41,
        0.73,
        0.13,
        0.06,
      );
  }
  for (const [x, z] of trees) {
    const g = group(scene, x, heightAt(x, z), z);
    g.name = "tree";
    g.userData.occluder = { radius: 2.85, base: 2.03, trunk: 0.81, top: 6.35 };
    cylinder(g, 0x956041, 0, 1.7, 0, 0.25, 0.46, 3.4);
    for (let i = -1; i <= 1; i += 2)
      cylinder(g, 0x956041, i * 0.55, 2.32, 0, 0.135, 0.21, 1.9).rotation.z =
        -i * 0.76;
    const pink = cherry(x, z);
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4,
        r = i < 10 ? 1.54 : 0.74;
      ball(
        g,
        pink
          ? [0xffa2b4, 0xffbfd0, 0xffccd2][i % 3]
          : [0x7bc454, 0x9ed654, 0x64b75e][i % 3],
        Math.sin(a) * r,
        3.58 + rng() * 0.8 + (i >= 10 ? 1 : 0),
        Math.cos(a) * r,
        1.48,
        1.36,
        1.54,
      );
    }
  }
  for (let i = 0; i < 65; i++) {
    const a = rng() * 6.28,
      r = 15 + rng() * 10,
      x = Math.sin(a) * r,
      z = Math.cos(a) * r;
    if (!isMeadow(x, z) || (z > 6 && x > 0 && z < 20)) continue;
    ball(
      scene,
      i % 2 ? 0x75bd61 : 0x92d14d,
      x,
      heightAt(x, z),
      z,
      0.5 + rng(),
      rng() * 0.83 + 0.26,
      0.88,
    );
  }
  // Batch the meadow into a single draw call.
  const blades = new T.InstancedMesh(
    new T.SphereGeometry(1, 5, 3),
    new T.MeshLambertMaterial(),
    35000,
  );
  const obj = new T.Object3D();
  let n = 0;
  function dot(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    a: number,
    col: number,
  ) {
    obj.position.set(x, y + heightAt(x, z), z);
    obj.scale.set(w, h, d);
    obj.rotation.z = a;
    obj.updateMatrix();
    blades.setMatrixAt(n, obj.matrix);
    blades.setColorAt(n++, new T.Color(col));
  }
  for (let i = 0; i < 5300; i++) {
    const a = rng() * 6.28,
      r = Math.sqrt(rng()) * 27,
      x = r * Math.sin(a),
      z = r * Math.cos(a);
    if (!isMeadow(x, z) || (Math.abs(x) < 2 && Math.abs(z) < 1.2)) continue;
    for (let j = -1; j <= 1; j++)
      dot(
        x + j * 0.052,
        0.045,
        z,
        0.024,
        0.06 + rng() * 0.088,
        0.021,
        -j * 0.58,
        i % 2 ? 0x83bc43 : 0xc2e666,
      );
    if (i % 5 === 0) {
      const y = 0.19 + rng() * 0.18;
      dot(x, y / 2, z, 0.016, y / 2, 0.016, 0, 0x66aa3d);
      const color = [0xfffdf2, 0xffbc25, 0xff8c98, 0xfffdf2][i % 4];
      for (let j = 0; j < 5; j++) {
        const b = j * 1.257;
        dot(
          x + 0.064 * Math.sin(b),
          y + 0.064 * Math.cos(b),
          z,
          0.048,
          0.061,
          0.041,
          -b,
          color,
        );
      }
      dot(x, y, z, 0.051, 0.05, 0.052, 0, 0xffa821);
    }
  }
  blades.count = n;
  blades.receiveShadow = true;
  scene.add(blades);
  scene.traverse((m) => {
    if (
      m instanceof T.Mesh &&
      m.geometry.type === "SphereGeometry" &&
      m !== sky &&
      !(m instanceof T.InstancedMesh)
    ) {
      m.geometry = m.parent === foam ? rippleSphere : lowSphere;
      if (m.parent === foam || m.position.length() > 35) m.castShadow = false;
    }
  });
  const petals = new T.InstancedMesh(
    new T.SphereGeometry(1, 5, 3),
    new T.MeshBasicMaterial({ color: 0xffbdcb }),
    130,
  );
  scene.add(petals);
  const starts = Array.from({ length: 130 }, () => [
    rng() * 28 - 14,
    rng() * 9,
    rng() * 28 - 14,
  ]);
  const updateLandmarks = landmarks(scene);
  const animateWorld = (t: number) => {
    updateLandmarks(t);
    clouds.rotation.y = t * 0.002;
    foam.rotation.y = t * 0.006;
    starts.forEach(([x, y, z], i) => {
      obj.position.set(
        x + Math.sin(i + t) * 0.8,
        (y + 9 - ((t * 0.45) % 9)) % 9,
        z + Math.cos(t + i),
      );
      obj.rotation.set(t + i, t * 2, i);
      obj.scale.set(0.068, 0.034, 0.012);
      obj.updateMatrix();
      petals.setMatrixAt(i, obj.matrix);
    });
    petals.instanceMatrix.needsUpdate = true;
  };
  return { animateWorld, grass };
}
