import { Bricks, brass, iron, milk, pi, sides, walnut } from "../buildings/kit";
export function lodge(b: Bricks, barn: boolean) {
  const cladding = barn ? 0xcf5340 : 0x935e40,
    roof = barn ? 0x415261 : 0x325c54;
  const w = barn ? 6.2 : 5.57;
  b.box(walnut, 0, 1.74, 0, w, 4.95, 4.68);
  for (const s of sides) {
    const end = b.at(0, 0, s * 2.32, s < 0 ? pi : 0);
    for (let i = 0; i < 15; i++)
      end.box(
        cladding,
        ((i - 7) * w) / 15,
        1.82,
        0,
        w / 15 - 0.018,
        4.75,
        0.19,
      );
    for (let j = 0; j < 11; j++)
      end.box(
        cladding,
        0,
        4.22 + j * 0.233,
        0,
        (w * (11 - j)) / 11,
        0.235,
        0.2,
      );
    end.box(milk, 0, 4.17, 0.16, w + 0.18, 0.18, 0.22);
    end.box(iron, 0, 1.89, 0.13, 3.22, 3.96, 0.15);
    end.disc(milk, 0, 5.17, 0.17, 0.62, 0.17);
    end.disc(0x42728a, 0, 5.17, 0.27, 0.47, 0.12);
    end.box(milk, 0, 5.17, 0.37, 0.09, 0.96, 0.084);
    end.box(milk, 0, 5.17, 0.37, 0.96, 0.09, 0.084);
    for (const k of sides) {
      const d = end.at(0.745 * k, 0, 0.22);
      d.box(barn ? 0x9c3931 : 0x3a6958, 0, 1.82, 0.03, 1.47, 3.83, 0.16);
      for (const j of sides) {
        d.at(0, 1.83, 0.18, 0, j * 0.34).box(milk, 0, 0, 0, 0.106, 3.73, 0.093);
        d.box(milk, j * 0.68, 1.84, 0.16, 0.12, 3.96, 0.156);
      }
      d.disc(brass, -k * 0.46, 1.7, 0.27, 0.098, 0.08);
      end.box(milk, k * (w / 2 - 0.12), 1.87, 0.14, 0.22, 4.7, 0.22);
    }
    const side = b.at((w / 2) * s, 0, 0, (s * pi) / 2);
    for (let j = 0; j < 12; j++)
      side.box(cladding, 0, j * 0.37 + 0.03, 0, 4.65, 0.36, 0.19);
    for (const k of sides) {
      const f = side.at(k * 1.02, 2.22, 0.16);
      f.box(milk, 0, 0, 0, 1.43, 1.83, 0.14);
      f.glass(0x4e8196, 0, 0, 0.13, 1.18, 1.56);
      f.box(milk, 0, 0, 0.18, 1.23, 0.085, 0.09);
      f.box(milk, 0, 0, 0.18, 0.085, 1.61, 0.09);
    }
    const slope = b.at(s * w * 0.266, 5.37, 0, 0, -s * Math.atan(5.06 / w));
    for (let j = -6; j <= 6; j++) {
      slope.box(
        roof,
        0,
        0.11,
        j * 0.448,
        Math.hypot(w * 0.5, 2.53) + 0.96,
        0.26,
        0.451,
      );
      slope.box(
        iron,
        0,
        0.26,
        j * 0.448,
        Math.hypot(w * 0.5, 2.53) + 0.9,
        0.081,
        0.058,
      );
    }
  }
  if (barn) {
    b.post(0xe3ddd0, -3.8, 2.6, -0.9, 1.25, 6.57);
    b.dome(roof, -3.8, 5.77, -0.9, 1.27, 1.05, 1.27);
    for (let i = 0; i < 4; i++)
      b.post(iron, -3.8, i * 1.47 + 0.7, -0.9, 1.29, 0.09);
  } else b.box(0xa7634b, 1.56, 5.63, -1.56, 0.66, 2.81, 0.81);
}
