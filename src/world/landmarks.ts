import { storefront } from "./buildings";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { group, shape } from "../core/shapes";
import { heightAt, parasols, shops, windmill, radius } from "./layout";

const cream = 0xfff1d3,
  wood = 0x996045;
function trim(
  g: T.Group,
  col: number,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  r = 0.035,
) {
  return shape(g, new RoundedBoxGeometry(w, h, d, 1, r), col, x, y, z);
}
function post(
  g: T.Group,
  col: number,
  x: number,
  y: number,
  z: number,
  rt: number,
  rb: number,
  h: number,
) {
  return shape(g, new T.CylinderGeometry(rt, rb, h, 20), col, x, y, z);
}
// Batch the painted parts of each landmark, leaving signs and moving parts independent.
function batch(g: T.Group) {
  const parts: T.BufferGeometry[] = [];
  for (const child of [...g.children]) {
    if (!(child instanceof T.Mesh) || child.material.map) continue;
    child.updateMatrix();
    const part: T.BufferGeometry = child.geometry.index
      ? child.geometry.toNonIndexed()
      : child.geometry;
    part.applyMatrix4(child.matrix);
    const colors = new Float32Array(part.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3)
      child.material.color.toArray(colors, i);
    part.setAttribute("color", new T.BufferAttribute(colors, 3));
    parts.push(part);
    g.remove(child);
  }
  shape(
    g,
    mergeGeometries(parts),
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.83 }),
  );
}

function mill(scene: T.Scene) {
  const { x, z } = windmill;
  const g = group(scene, x, heightAt(x, z), z);
  g.name = "building";
  g.rotation.y = 1.15;
  g.scale.set(1.57, 1.92, 1.57);
  g.userData.occluder = { radius: 2.83, top: 12.5 };
  post(g, 0xffefce, 0, 1.89, 0, 0.88, 1.34, 4.35);
  post(g, 0xca8059, 0, 0.27, 0, 1.32, 1.44, 0.82);
  post(g, 0xd96951, 0, 4.67, 0, 0.11, 1.23, 1.47);
  post(g, wood, 0, 4, 0, 1.25, 1.25, 0.18);
  trim(g, wood, 0, 0.94, 1.23, 1.7, 1.95, 0.24, 0.12);
  trim(g, 0x6599a5, 0, 2.37, 1.09, 0.55, 0.68, 0.08, 0.04);
  const rotor = group(g, 0, 3.7, 1.56);
  for (let i = 0; i < 4; i++) {
    const blade = group(rotor);
    blade.rotation.z = (i * Math.PI) / 2;
    trim(blade, wood, 0, 1.42, 0, 0.105, 2.84, 0.095);
    trim(blade, cream, 0.27, 1.86, 0, 0.49, 1.88, 0.07);
    trim(blade, 0xf6a74e, 0.27, 2.64, 0, 0.49, 0.2, 0.11);
    for (let j = 0; j < 5; j++)
      trim(blade, wood, 0.27, 1 + j * 0.41, 0.04, 0.52, 0.04, 0.05);
    batch(blade);
  }
  post(rotor, 0xe76d44, 0, 0, 0.09, 0.24, 0.24, 0.31).rotation.x = Math.PI / 2;
  batch(g);
  return rotor;
}
function coast(scene: T.Scene) {
  for (const { x, z, color } of parasols) {
    const g = group(scene, x, heightAt(x, z), z);
    g.rotation.y = Math.atan2(-x, -z);
    g.name = "parasol";
    g.userData.occluder = { radius: 2.05, base: 2.64, trunk: 0.5, top: 4 };
    post(g, wood, 0, 1.68, 0, 0.052, 0.073, 3.38);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const col = i % 2 ? color : cream;
      shape(
        g,
        new T.CylinderGeometry(0.09, 1.85, 0.86, 4, 1, true, a, Math.PI / 6),
        new T.MeshStandardMaterial({ color: col, side: T.DoubleSide }),
        0,
        3.41,
        0,
      );
      shape(
        g,
        new T.CylinderGeometry(1.85, 1.87, 0.17, 4, 1, true, a, Math.PI / 6),
        col,
        0,
        2.9,
        0,
      );
    }
    post(g, 0xffb344, 0, 3.9, 0, 0.11, 0.14, 0.19);
    trim(g, cream, 1.1, 0.018, 0.51, 1.42, 0.035, 2.67);
    for (let i = -2; i <= 2; i++)
      trim(g, color, 1.1, 0.043, 0.51 + i * 0.53, 1.4, 0.011, 0.23);
    batch(g);
    for (const child of g.children)
      if (child instanceof T.Mesh) child.material.side = T.DoubleSide;
  }
  const shells = group(scene);
  const rng = T.MathUtils.seededRandom;
  for (let i = 0; i < 79; i++) {
    const a = rng() * 1.62 - 0.81,
      d = 21.5 + rng() * 5.2;
    const x = Math.sin(a) * d,
      z = -Math.cos(a) * d,
      y = heightAt(x, z);
    if (i % 5 === 0) {
      for (let j = 0; j < 5; j++) {
        const b = j * Math.PI * 0.4 + i;
        trim(
          shells,
          0xfa8655,
          x + Math.sin(b) * 0.115,
          y + 0.035,
          z + Math.cos(b) * 0.115,
          0.12,
          0.085,
          0.28,
        ).rotation.y = b;
      }
    } else {
      const shell = post(
        shells,
        i % 2 ? 0xfff9dc : 0xffbf99,
        x,
        y + 0.018,
        z,
        0.04,
        0.135,
        0.081,
      );
      shell.scale.z = 0.8;
    }
  }
  batch(shells);
  const surf = group(scene, 0, -0.648, 0);
  for (let i = 0; i < 96; i++) {
    const a = (i * Math.PI) / 48;
    shape(
      surf,
      new T.RingGeometry(
        radius - 0.26,
        radius + 0.28 + rng() * 0.47,
        8,
        1,
        a,
        0.052 + rng() * 0.023,
      ),
      0xd3fff8,
    ).rotation.x = -Math.PI / 2;
  }
  batch(surf);
  return surf;
}
export function landmarks(scene: T.Scene) {
  const towers = shops.map((shop) => storefront(scene, shop));
  const rotor = mill(scene),
    surf = coast(scene);
  return (t: number, minutes: number) => {
    for (const update of towers) update?.(minutes);
    rotor.rotation.z = -t * 0.46;
    surf.scale.setScalar(1 + 0.009 * Math.sin(t * 1.4));
    surf.rotation.y = Math.sin(t * 0.21) * 0.03;
  };
}
