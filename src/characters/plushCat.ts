import {
  CatmullRomCurve3,
  Group,
  MathUtils,
  Mesh,
  SphereGeometry,
  Vector3,
} from "three";
import { ball } from "../core/shapes";
import { groom } from "./groom";

// Cross sections from hip to sole: height, side radius, depth and forward offset.
const sections = [
  [0.076, 0, 0, 0],
  [0.04, 0.16, 0.15, 0],
  [-0.07, 0.232, 0.212, 0],
  [-0.2, 0.211, 0.19, 0],
  [-0.288, 0.205, 0.19, 0.012],
  [-0.335, 0.24, 0.258, 0.066],
  [-0.408, 0.278, 0.325, 0.117],
  [-0.49, 0.255, 0.302, 0.13],
  [-0.546, 0.167, 0.21, 0.12],
  [-0.564, 0, 0, 0.11],
];
function pawShape() {
  const geo = new SphereGeometry(1, 56, 48);
  const p = geo.attributes.position;
  const contour = new CatmullRomCurve3(
    sections.map(([y, w, d]) => new Vector3(w, y, d)),
  );
  const offset = new CatmullRomCurve3(
    sections.map(([y, , , z]) => new Vector3(0, y, z)),
  );
  for (let i = 0; i < p.count; i++) {
    const t = Math.acos(p.getY(i)) / Math.PI;
    const { x, y, z } = contour.getPoint(t);
    const a = Math.atan2(p.getX(i), p.getZ(i));
    p.setXYZ(i, x * Math.sin(a), y, z * Math.cos(a) + offset.getPoint(t).z);
  }
  geo.computeVertexNormals();
  return geo;
}
export function plushCatParts(torso: Group, arms: Group[], legs: Group[]) {
  const originals = [torso, ...arms].map(
    (g) => g.children.find((c) => c.name === "natural-coat") as Mesh,
  );
  const body = originals.map((source, index) => {
    const m = source.clone(false);
    m.geometry = new SphereGeometry(1, 56, 44);
    const p = m.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i),
        x = p.getX(i),
        z = p.getZ(i);
      const seam = Math.exp(-((x * 27) ** 2)) * 0.017;
      const swell =
        (index ? 1 - 0.28 * y : 1 - 0.25 * y + 0.14 * y * y) * (1 - seam);
      if (index) {
        p.setXYZ(i, x * swell, y, z * swell - 0.16 * y);
      } else {
        // Taper the tummy below the chest, keeping the back at the tail intact.
        const belly = Math.exp(-(((y + 0.26) / 0.64) ** 2));
        const shoulder = MathUtils.smoothstep(y, 0.05, 0.65);
        const front = z * (1 - 0.12 * belly * Math.max(0, z));
        p.setXYZ(
          i,
          x * swell * (1 - 0.075 * belly - 0.085 * shoulder),
          y,
          front * swell + 0.07 * (1 - y * y),
        );
      }
    }
    m.geometry.computeVertexNormals();
    if (index) {
      m.scale.set(0.19, 0.303, 0.19);
      m.position.y = -0.174;
    } else {
      m.scale.set(0.562, 0.51, 0.475);
      m.position.y = 0.795;
    }
    groom(m, index ? 3900 : 15600, index ? 0.13 : 0.072, false);
    source.parent!.add(m);
    return m;
  });
  const geo = pawShape();
  const feet = legs.map((leg) => {
    const fur = (leg.getObjectByName("plush-foot") as Mesh).material;
    const paw = new Mesh(geo, fur);
    leg.add(paw);
    groom(paw, 7300, 0.024, false);
    for (const s of [-1, 1])
      ball(paw, 0xe89498, s * 0.059, -0.424, 0.435, 0.009, 0.016, 0.009);
    ball(paw, 0xffa6b3, 0, -0.554, 0.09, 0.105, 0.018, 0.102);
    for (const toe of [-1, 0, 1])
      ball(
        paw,
        0xffb1bb,
        toe * 0.105,
        -0.545,
        0.256 - 0.03 * Math.abs(toe),
        0.042,
        0.02,
        0.047,
      );
    return paw;
  });
  return { body, feet, originals };
}
