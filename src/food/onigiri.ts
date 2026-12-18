import { texture } from "../render/grain";
import * as T from "three";
import { box, shape } from "../core/shapes";

// Two flat faces with irregular pressed grains. Keep one instanced batch for
// all the grains, including the toasted sesame near the top.
function riceGrains(parent: T.Group) {
  const grains = new T.InstancedMesh(
    new T.SphereGeometry(1, 8, 6),
    texture(0xffffff, 0.39, 0.076, 0.13),
    512,
  );
  grains.name = "rice";
  const grain = new T.Object3D();
  const ivory = new T.Color(0xfffaf0),
    sesame = new T.Color(0x40332c);
  let count = 0;
  for (let row = 0; row < 17; row++) {
    for (let col = -8; col <= 8; col++) {
      const n = row * 17 + col;
      const x = (col + (row % 2) * 0.5) * 0.034 + 0.006 * Math.sin(5.4 * n);
      const y = -0.183 + row * 0.028 + 0.006 * Math.cos(3.7 * n);
      if (Math.abs(x) < 0.11 && y < -0.027) continue;
      if (Math.abs(x) > 0.252 - Math.max(0, y + 0.075) * 0.65) continue;
      if (y > 0.235 || (y < -0.158 && Math.abs(x) > 0.202)) continue;
      const seed = y > 0.065 && y < 0.2 && Math.abs(x) < 0.112 && n % 5 === 1;
      grain.scale.set(seed ? 0.008 : 0.016, seed ? 0.018 : 0.026, 0.01);
      for (const side of [-1, 1]) {
        grain.position.set(
          x,
          y,
          side * (seed ? 0.14 : 0.133 + 0.003 * Math.sin(n)),
        );
        grain.rotation.z = Math.sin(19.1 * n) * 2.4;
        grain.updateMatrix();
        grains.setMatrixAt(count, grain.matrix);
        grains.setColorAt(count++, seed ? sesame : ivory);
      }
    }
  }
  grains.count = count;
  grains.castShadow = grains.receiveShadow = true;
  parent.add(grains);
}

export function onigiri(food: T.Group) {
  const rice = new T.Shape();
  rice.moveTo(-0.19, -0.19);
  rice.quadraticCurveTo(-0.31, -0.19, -0.251, -0.063);
  rice.quadraticCurveTo(-0.146, 0.144, -0.066, 0.219);
  rice.quadraticCurveTo(0, 0.288, 0.066, 0.219);
  rice.quadraticCurveTo(0.146, 0.144, 0.251, -0.063);
  rice.quadraticCurveTo(0.31, -0.19, 0.19, -0.19);
  rice.closePath();
  const mound = new T.ExtrudeGeometry(rice, {
    depth: 0.16,
    bevelThickness: 0.055,
    bevelSize: 0.052,
    bevelSegments: 6,
  });
  shape(food, mound, texture(0xf4e8d2, 0.76, 0.15, 1.45), 0, 0, -0.08);
  riceGrains(food);
  // Fold the nori over the bottom and slightly up the back.
  const nori = texture(0x172621, 0.43, 0.81, 1.26);
  box(food, nori, 0, -0.139, 0, 0.238, 0.228, 0.299, 0.013);
  return { width: 0.294, height: 0.303 };
}
