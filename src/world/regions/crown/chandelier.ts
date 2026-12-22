import * as T from "three";
import {
  Bricks,
  brass,
  walnut,
  finishMould,
  lantern,
} from "../../buildings/kit";
const gold = finishMould(
  new T.TorusGeometry(1, 0.022, 8, 72),
  new T.MeshStandardMaterial({
    color: 0xffd58b,
    metalness: 0.46,
    roughness: 0.21,
    emissive: 0x56320c,
  }),
);
const crystal = finishMould(
  new T.OctahedronGeometry(1),
  new T.MeshPhysicalMaterial({
    flatShading: true,
    roughness: 0.09,
    metalness: 0.21,
    emissive: 0xffbc6d,
    emissiveIntensity: 0.48,
    clearcoat: 0.76,
  }),
);
const opal = finishMould(
  new T.SphereGeometry(1, 16, 12),
  new T.MeshStandardMaterial({ emissive: 0xffcf82, emissiveIntensity: 1.65 }),
);
const filament = finishMould(
  new T.CylinderGeometry(1, 1, 1, 6),
  new T.MeshStandardMaterial({ color: 0xfde79a, roughness: 0.34 }),
);
function pendant(b: Bricks, large: boolean) {
  // A single ceiling rose carries every strand, including the outer spiral.
  b.post(walnut, 0, -0.035, 0, 1.42, 0.082);
  b.at(0, -0.075, 0, 0, 0, Math.PI / 2).part(
    gold,
    brass,
    0,
    0,
    0,
    1.39,
    1.39,
    1,
  );
  b.post(brass, 0, -0.077, 0, 0.7, 0.057);
  b.post(brass, 0, -0.13, 0, 0.49, 0.12);
  b.post(brass, 0, -0.62, 0, 0.039, 0.98);
  b.part(opal, 0xffcf66, 0, -1.35, 0, 0.195, 0.32, 0.195);
  // Elliptical gold orbits crossing around the pendant's milky centre.
  for (let i = 0; i < 3; i++) {
    const ring = b.at(0, -1.29, 0, (i * Math.PI) / 3, 0, Math.PI / 2 + 0.4);
    ring.part(gold, brass, 0, 0, 0, 1.72, 1.01, 1.2);
    ring
      .at(0, 0, 0, 0, Math.PI / 2)
      .part(filament, brass, 0, 0, 0, 0.013, 3.44, 0.013);
    for (let j = 0; j < 12; j++) {
      const a = (j * Math.PI) / 6;
      ring.part(
        opal,
        0xffecaf,
        Math.sin(a) * 1.72,
        Math.cos(a) * 1.01,
        0,
        0.038,
        0.038,
        0.038,
      );
    }
  }
  const count = large ? 42 : 26;
  for (let j = 0; j < count; j++) {
    const phase = j / count,
      a = phase * 3 * Math.PI,
      r = 1.35 * (1 - phase * 0.74);
    const strand = b.at(r * Math.cos(a), 0, r * Math.sin(a), a);
    const length = 1.04 + 1.78 * phase + 0.091 * Math.sin(j * 2.1);
    strand.part(filament, brass, 0, -length / 2, 0, 0.007, length, 0.007);
    strand.part(
      crystal,
      j % 4 ? 0xfff4dc : 0x99ccdf,
      0,
      -length,
      0,
      0.083,
      0.212,
      0.083,
    );
    strand.part(opal, 0xffde9f, 0, -length + 0.15, 0, 0.048, 0.056, 0.048);
  }
  b.part(lantern, 0xffcb65, 0, -1.33, 0, 0.186, 0.21, 0.186);
}
export function conservatoryRoof(garden: Bricks) {
  // Overlap all four neighbouring ceilings, including the corner mouldings.
  garden.box(0x18233d, 0, 0.1, 0, 19.65, 0.2, 6.64);
  for (let j = -3; j <= 3; j++) {
    const truss = garden.at(j * 3.25, 0, 0);
    truss.box(walnut, 0, -0.105, 0, 0.165, 0.242, 6.82);
    truss.box(brass, 0, -0.235, 0, 0.054, 0.026, 6.78);
  }
  for (const s of [-1, 1]) {
    garden.box(walnut, 0, -0.154, s * 3.21, 19.79, 0.304, 0.236);
    garden.box(brass, 0, -0.162, s * 3.045, 19.61, 0.059, 0.086);
    for (let j = -3; j < 3; j++) {
      const c = garden.at(
        j * 3.25 + 1.625,
        -0.016,
        s * 1.56,
        0,
        0,
        Math.PI / 2,
      );
      c.part(gold, brass, 0, 0, 0, 1.21, 1.21, 0.58);
      for (let n = 0; n < 8; n++)
        c.at(0, 0, 0, 0, (n * Math.PI) / 4).part(
          crystal,
          0x856349,
          0,
          0.88,
          0,
          0.064,
          0.262,
          0.046,
        );
    }
  }
  for (let j = -1; j <= 1; j++) {
    const size = j === 0 ? 1 : 0.71;
    pendant(garden.at(j * 6.5, -0.23, 0).stretch(size, size, size), !j);
  }
}
