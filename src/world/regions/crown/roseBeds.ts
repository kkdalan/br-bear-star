import * as T from "three";
import { sequence } from "../../../core/sequence";
import {
  Bricks,
  brass,
  finishMould,
  lantern,
  sides,
} from "../../buildings/kit";
import { parts } from "../../botany/pieces";

// A folded blade and a cupped, rolled petal share one instance batch per
// shape. The colour at the base darkens where layers shade one another.
const leaf = finishMould(
  parts.leaf.clone(),
  new T.MeshStandardMaterial({
    roughness: 0.52,
    vertexColors: true,
  }),
);
const stem = finishMould(
  new T.CylinderGeometry(0.68, 1, 1, 5),
  new T.MeshStandardMaterial(),
);
function rosePetal() {
  const g = new T.PlaneGeometry(2, 1, 4, 3);
  const p = g.attributes.position,
    colors: number[] = [];
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i),
      t = p.getY(i) + 0.5;
    const w = 0.1 + 0.59 * Math.pow(Math.sin(t * 2.12), 0.82);
    p.setXYZ(
      i,
      w * u,
      t * (1 - 0.22 * u * u) - 0.17 * t ** 4 + 0.045 * Math.sin(5 * u) * t ** 3,
      0.14 * t + 0.52 * t ** 4 - 0.29 * u * u * t,
    );
    const light = 0.36 + 0.78 * t;
    colors.push(light, light * (0.72 + 0.35 * t), light);
  }
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return finishMould(
    g,
    new T.MeshStandardMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      roughness: 0.68,
    }),
  );
}
const petal = rosePetal();
const blooms = [
  [0xa20930, 0xd41b40, 0xfb5062],
  [0xd43958, 0xff7484, 0xffadb1],
  [0xe97d49, 0xffba8c, 0xffe5c4],
  [0xa01c44, 0xd73d75, 0xf887aa],
];
function rose(b: Bricks, shades: number[], bud: boolean) {
  const count = bud ? 7 : 17;
  for (let j = 0; j < count; j++) {
    const t = j / count,
      radius = bud ? 0.15 : 0.07 + 0.34 * t;
    const layer = b
      .at(0, 0, 0, 2.4 * j)
      .at(0, 0, radius, 0, 0, bud ? -0.35 : t * 1.22 - 0.28);
    layer.part(
      petal,
      shades[Math.floor(t * 3)],
      0,
      0,
      0,
      bud ? 0.45 : 0.34 + 0.61 * t,
      0.88 - 0.16 * t,
      bud ? 0.34 : 0.69,
    );
  }
  for (let j = 0; j < 5; j++)
    b.at(0, -0.12, 0, 1.257 * j, 0, -0.32).part(
      leaf,
      0x416825,
      0,
      0,
      0,
      0.33,
      0.46,
      0.56,
    );
}
function gardenLamp(b: Bricks) {
  const bronze = 0x634125;
  b.post(bronze, 0, 0.41, 0, 0.05, 1.02);
  b.post(brass, 0, 0.85, 0, 0.08, 0.12);
  b.part(lantern, 0xffcb74, 0, 1.08, 0, 0.133, 0.33, 0.133);
  for (const y of [0.91, 1.25]) b.post(bronze, 0, y, 0, 0.157, 0.046);
  for (let k = 0; k < 4; k++)
    b.at(0, 0, 0, (k * Math.PI) / 2).post(bronze, 0, 1.08, 0.134, 0.012, 0.34);
  b.spire(bronze, 0, 1.317, 0, 0.177, 0.108);
  b.dome(brass, 0, 1.4, 0, 0.044);
}

export function roseBeds(garden: Bricks, side: number) {
  const rand = sequence(side === 1 ? 8317 : 7291);
  garden.box(0x463c2b, 0, -0.28, 0, 19.5, 0.44, 6.5);
  for (const sign of sides) {
    for (let j = 0; j < 4; j++)
      gardenLamp(
        garden.at(sign * (2.74 + 1.95 * j), 0, side * (j % 2 ? 1.13 : -1.13)),
      );

    // Plant in staggered drifts. Keep leaves inside the balustrades and
    // leave a clear circle around the stone lip and the falling water.
    for (let row = 0; row < 6; row++)
      for (let k = 0; k < 11; k++) {
        const x = sign * (1.64 + k * 0.735 + 0.31 * (row % 2) + rand() * 0.21);
        const z = (row - 2.5) * 1.01 + (rand() - 0.5) * 0.46;
        if (Math.hypot(x, z) < 2.42 || Math.abs(x) > 9.29) continue;
        const plant = garden.at(x, -0.06, z, rand() * Math.PI * 2);
        const height = 0.46 + 0.29 * rand() + 0.14 * Math.sin(1.3 * x + z);
        const shades =
          blooms[(Math.floor(k / 2) + row + Number(sign > 0)) % blooms.length];
        for (let n = 0; n < 12; n++) {
          const len = 0.36 + rand() * 0.32;
          plant
            .at(0, 0, 0, n * 2.4, rand() * 0.4 - 0.2, -(0.3 + rand() * 1.03))
            .part(
              leaf,
              n % 3 ? 0x285035 : 0x49743e,
              0,
              0,
              0,
              len * 0.46,
              len,
              len,
            );
        }
        for (let j = 0; j < 3; j++) {
          const h = height * (0.76 + rand() * 0.54);
          const twig = plant.at(0, 0, 0, j * 2.4, 0, 0.14 + rand() * 0.43);
          twig.part(stem, 0x4c6232, 0, h * 0.5, 0, 0.014, h, 0.014);
          for (let n = 0; n < 7; n++) {
            const t = 0.13 + 0.113 * n;
            const len = (0.37 + rand() * 0.19) * (1 - 0.55 * t);
            const tint =
              n < 3
                ? 0x204e32
                : n < 5
                  ? 0x397139
                  : rand() > 0.5
                    ? 0x56803b
                    : 0x76a047;
            twig
              .at(
                0,
                h * t,
                0,
                2.4 * n,
                rand() * 0.58 - 0.29,
                0.21 - 0.91 * rand(),
              )
              .part(leaf, tint, 0, 0, 0, len * 0.56, len, len);
          }
          const bud = rand() < 0.22;
          const size = bud ? 0.126 : 0.128 + rand() * 0.088;
          rose(
            twig
              .at(
                0,
                h,
                0,
                rand() * 6.28,
                rand() * 0.52 - 0.26,
                0.26 + rand() * 0.53,
              )
              .stretch(size, size, size),
            shades,
            bud,
          );
        }
      }
  }
}
