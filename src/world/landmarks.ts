import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { group, shape } from "../core/shapes";
import { heightAt, parasols, shops, windmill, radius } from "./layout";

const cream = 0xfff1d3,
  wood = 0x996045,
  glass = 0x89c7cd;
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

function storefront(scene: T.Scene, shop: (typeof shops)[number]) {
  const { x, z, color, name, floors } = shop;
  const g = group(scene, x, 0, z);
  g.rotation.y = z < 13 ? 0 : Math.PI;
  g.name = "building";
  const h = floors === 2 ? 4.85 : 3.41;
  g.userData.occluder = { radius: 2.93, top: h + 1.4 };
  trim(g, 0xffe5ba, 0, h / 2, 0, 4.45, h, 3.56, 0.11);
  trim(g, 0xd09c78, 0, 0.22, 0, 4.56, 0.44, 3.65);
  for (const s of [-1, 1]) {
    trim(g, wood, 2.15 * s, h / 2, 1.75, 0.15, h, 0.15);
    // Pitched tiled roof and a cream gable on each short end.
    const roof = group(g, 0, h + 1.06, 0);
    roof.rotation.z = -s * 0.425;
    trim(roof, color, s * 1.37, 0, 0, 2.78, 0.24, 4.25, 0.09);
    for (let i = -6; i <= 6; i++)
      trim(roof, color, s * 1.37, 0.12, i * 0.33, 2.78, 0.065, 0.11);
    batch(roof);
    trim(g, wood, 0, h - 0.06, 1.77 * s, 4.67, 0.14, 0.2);
    trim(g, wood, 2.224 * s, 1.83, 0, 0.14, 1.36, 1.64);
    trim(g, glass, 2.244 * s, 1.83, 0, 0.15, 1.18, 1.44);
    trim(g, cream, 2.28 * s, 1.83, 0, 0.12, 1.22, 0.07);
    trim(g, wood, 0, 1.65, -1.79, 2.52, 1.36, 0.12);
    trim(g, glass, 0, 1.65, -1.82, 2.31, 1.16, 0.14);
    trim(g, cream, s * 0.42, 1.65, -1.88, 0.06, 1.25, 0.09);
    if (floors === 2) {
      trim(g, wood, s * 1.02, 4, 1.78, 1.45, 1.13, 0.17);
      trim(g, glass, s * 1.02, 4, 1.817, 1.3, 1, 0.18);
      trim(g, cream, s * 1.02, 4, 1.92, 0.065, 1.04, 0.05);
      trim(g, wood, s * 1.02, 3.44, 1.93, 1.61, 0.09, 0.28);
    }
  }
  const gable = new T.Shape();
  gable.moveTo(-2.21, 0);
  gable.lineTo(2.21, 0);
  gable.lineTo(0, 1.05);
  gable.closePath();
  shape(
    g,
    new T.ExtrudeGeometry(gable, { depth: 3.53, bevelEnabled: false }),
    0xffe5ba,
    0,
    h - 0.015,
    -1.765,
  );
  trim(g, color, 0, h + 1.09, 0, 0.28, 0.26, 4.39, 0.12);
  trim(g, 0xc57a59, 1.38, h + 0.87, -0.86, 0.62, 1.28, 0.65);
  trim(g, 0xffd7ae, 1.38, h + 1.55, -0.86, 0.76, 0.18, 0.8);
  // Recessed door and glazed display with a painted striped fabric awning.
  trim(g, wood, 1.27, 1.22, 1.82, 1.31, 2.45, 0.19);
  trim(g, color, 1.27, 1.17, 1.9, 1.1, 2.34, 0.1);
  trim(g, glass, 1.27, 1.51, 1.96, 0.86, 1.18, 0.05);
  trim(g, 0xffbf54, 0.93, 1.04, 2.04, 0.1, 0.27, 0.11);
  trim(g, wood, -0.77, 1.52, 1.82, 2.45, 1.72, 0.17);
  trim(g, glass, -0.77, 1.52, 1.89, 2.27, 1.57, 0.09);
  for (let i = 0; i < 2; i++)
    trim(g, cream, -1.16 + i * 0.78, 1.54, 1.944, 0.075, 1.55, 0.055);
  trim(g, cream, -0.77, 1.85, 1.944, 2.34, 0.065, 0.05);
  trim(g, wood, -0.77, 0.66, 2, 2.65, 0.14, 0.45);
  for (let i = -5; i <= 5; i++) {
    const col = i % 2 ? color : cream;
    trim(g, col, i * 0.388, 2.63, 2.135, 0.39, 0.13, 1.04).rotation.x = 0.31;
    trim(g, col, i * 0.388, 2.39, 2.61, 0.388, 0.3, 0.12, 0.056);
  }
  trim(g, wood, 0, 3.1, 1.88, 2.96, 0.62, 0.2, 0.08);
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 96;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#fff2c9";
  c.fillRect(0, 0, 512, 96);
  c.fillStyle = "#72402e";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = 'bold 67px "PingFang TC", sans-serif';
  c.fillText(name, 256, 52);
  const sign = new T.CanvasTexture(canvas);
  sign.colorSpace = T.SRGBColorSpace;
  shape(
    g,
    new T.PlaneGeometry(2.81, 0.49),
    new T.MeshBasicMaterial({ map: sign }),
    0,
    3.1,
    1.99,
  );
  for (const i of [-1, 0, 1]) {
    const x = i * 0.67 - 0.77;
    post(g, 0xca7956, x, 0.33, 2.22, 0.27, 0.18, 0.57);
    post(g, 0x6da853, x, 0.67, 2.22, 0.27, 0.19, 0.25);
    for (let j = -1; j <= 1; j++)
      trim(
        g,
        [0xffadc0, 0xffc13e, 0xfff2c7][i + 1],
        x + j * 0.15,
        0.84 - 0.088 * Math.abs(j),
        2.26,
        0.2,
        0.22,
        0.22,
        0.095,
      );
  }
  batch(g);
}
function mill(scene: T.Scene) {
  const { x, z } = windmill;
  const g = group(scene, x, heightAt(x, z), z);
  g.name = "building";
  g.rotation.y = 1.15;
  g.userData.occluder = { radius: 1.84, top: 6.98 };
  post(g, 0xffefce, 0, 1.89, 0, 0.88, 1.34, 4.35);
  post(g, 0xca8059, 0, 0.27, 0, 1.32, 1.44, 0.82);
  post(g, 0xd96951, 0, 4.67, 0, 0.11, 1.23, 1.47);
  post(g, wood, 0, 4, 0, 1.25, 1.25, 0.18);
  trim(g, wood, 0, 0.85, 1.23, 0.94, 1.74, 0.24, 0.12);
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
  shops.forEach((shop) => storefront(scene, shop));
  const rotor = mill(scene),
    surf = coast(scene);
  return (t: number) => {
    rotor.rotation.z = -t * 0.46;
    surf.scale.setScalar(1 + 0.009 * Math.sin(t * 1.4));
    surf.rotation.y = Math.sin(t * 0.21) * 0.03;
  };
}
