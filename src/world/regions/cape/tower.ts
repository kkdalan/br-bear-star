import {
  Bricks,
  lantern,
  brass,
  iron,
  pi,
  porcelain,
} from "../../buildings/kit";
export function tower(t: Bricks) {
  for (let j = 0; j < 6; j++) {
    const y = j * 1.55;
    t.post(
      j % 2 ? 0xcd4637 : porcelain,
      0,
      y + 0.78,
      0,
      1.82 - j * 0.117,
      1.62,
    );
    if (j < 2) continue;
    t.disc(iron, 0, y + 0.77, 1.81 - j * 0.117, 0.33, 0.18);
    t.disc(0xffdb89, 0, y + 0.77, 1.91 - j * 0.117, 0.23, 0.1);
  }
  t.box(iron, 0, 1.03, 1.65, 1.93, 2.18, 0.58);
  t.box(0x86412a, 0, 1, 1.96, 1.67, 2, 0.07);
  t.dome(brass, 0.55, 0.92, 2.05, 0.09);
  t.post(iron, 0, 9.48, 0, 1.96, 0.38);
  t.part(lantern, 0xffe696, 0, 10.66, 0, 1.08, 2.07, 1.08);
  t.spire(0xce483a, 0, 12.21, 0, 1.78, 1.2);
  t.dome(brass, 0, 12.93, 0, 0.22);
  for (let i = 0; i < 12; i++) {
    const f = t.at(0, 0, 0, (i * pi) / 6);
    f.post(iron, 0, 10.65, 1.11, 0.068, 2.16);
    f.post(iron, 0, 10.15, 1.82, 0.042, 1.02);
    f.box(iron, 0, 10.58, 1.82, 1.04, 0.08, 0.08);
  }
}
