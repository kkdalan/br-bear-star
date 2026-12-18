import { texture } from "../render/grain";
import * as T from "three";
import { ball, group, lathe, shape } from "../core/shapes";

export function matcha(food: T.Group) {
  // A slice with a gently curved outer edge and alternating sponge and cream.
  const slice = new T.Shape();
  slice.moveTo(-0.322, 0.118);
  slice.quadraticCurveTo(-0.366, 0.13, -0.328, 0.093);
  slice.lineTo(0.19, -0.25);
  slice.bezierCurveTo(0.31, -0.279, 0.352, 0.106, 0.275, 0.196);
  slice.lineTo(-0.322, 0.118);
  let y = -0.205;
  for (const [thickness, color] of [
    [0.076, 0x84a33f],
    [0.044, 0xfff7df],
    [0.073, 0x94b443],
    [0.044, 0xfff8e5],
    [0.066, 0x87ab3e],
    [0.033, 0xc3db85],
    [0.012, 0x597f2c],
  ]) {
    const layer = new T.ExtrudeGeometry(slice, {
      depth: thickness - 0.006,
      bevelSize: 0.007,
      bevelThickness: 0.004,
      bevelSegments: 3,
    });
    layer.rotateX(Math.PI / 2);
    y += thickness;
    shape(
      food,
      layer,
      texture(
        color,
        thickness > 0.06 ? 0.82 : 0.41,
        thickness > 0.06 ? 0.57 : 0.113,
        1.17,
      ),
      0,
      y,
      0,
    );
  }

  const garnish = group(food, 0.034, y, -0.006);

  const cream = lathe(garnish, 0xfff9e9, [
    [0, 0],
    [0.095, 0],
    [0.109, 0.039],
    [0.074, 0.084],
    [0.061, 0.109],
    [0.029, 0.131],
    [0, 0.158],
  ]);
  const p = cream.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const swirl = 1 + 0.12 * Math.sin(7 * Math.atan2(x, z) + 42 * y);
    p.setXYZ(i, x * swirl - 1.4 * y * y, y, z * swirl);
  }
  cream.geometry.computeVertexNormals();
  const bean = new T.MeshStandardMaterial({ color: 0x852736, roughness: 0.34 });
  for (const i of [0, 1, 2]) {
    ball(
      garnish,
      bean,
      0.061 + i * 0.047,
      0.031,
      0.085 - i * 0.05,
      0.037,
      0.032,
      0.029,
    ).rotation.z = i + 0.4;
  }
  for (const i of [0, 1]) {
    ball(
      garnish,
      i ? 0x66a341 : 0x367942,
      0.081 + i * 0.029,
      0.119 - i * 0.025,
      -0.037,
      0.032,
      0.079,
      0.014,
    ).rotation.z = -0.44 - i * 0.71;
  }
  return { width: 0.294, height: 0.31 };
}
