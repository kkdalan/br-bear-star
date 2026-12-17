import type { Group } from "three";
import { box, group } from "../../core/shapes";
import { setHands } from "../../environment/clock";
import { Bricks, brass, iron, milk, pi, porcelain, sides, sill } from "./kit";
import { badge } from "./goods";
import type { Style } from "./styles";

import * as T from "three";
import { finishMould } from "./kit";
import { pennant } from "../../render/cloth";
const flag = pennant(false);
const banner = finishMould(flag.g, flag.fabric);
const terracotta = new T.BoxGeometry(1, 1, 9, 1, 2);
const profile = terracotta.attributes.position;
for (let i = 0; i < profile.count; i++) {
  const x = profile.getX(i);
  profile.setY(i, profile.getY(i) * 0.54 + 0.56 * Math.cos(x * 5.41));
}
terracotta.computeVertexNormals();
function chimney(b: Bricks) {
  b.box(0x804635, 0, 0.407, 0, 0.568, 0.833, 0.543);
  for (let i = 0; i < 4; i++) {
    const c = i % 2 ? 0xb85f41 : 0xcd7651;
    b.box(c, 0, 0.12 + i * 0.214, 0, 0.609, 0.206, 0.584);
    const side = i % 2 ? 1 : -1;
    b.box(0xdd9060, side * 0.152, 0.12 + i * 0.214, 0.301, 0.286, 0.203, 0.033);
  }
  b.box(milk, 0, 0.912, 0, 0.737, 0.14, 0.744);
  for (const x of [-0.161, 0.161]) {
    b.post(0xb15937, x, 1.079, 0, 0.128, 0.224);
    b.post(0x733a28, x, 1.2, 0, 0.149, 0.083);
    b.post(iron, x, 1.243, 0, 0.093, 0.017);
  }
}

function clock(b: Bricks, s: Style, parent: Group) {
  b.disc(s.ridge, 0, 0, 0, 0.439, 0.232);
  b.disc(brass, 0, 0, 0.133, 0.389, 0.096);
  b.disc(milk, 0, 0, 0.201, 0.342, 0.059);
  for (let i = 0; i < 12; i++)
    b.at(0, 0, 0, 0, (i * pi) / 6).box(
      iron,
      0,
      0.283,
      0.237,
      0.023,
      0.058,
      0.026,
    );
  b.disc(0xb7452e, 0, 0, 0.302, 0.049, 0.06);
  const face = b.mount(parent);
  face.name = "tower-dial";
  const hour = group(face),
    minute = group(face);
  box(hour, iron, 0, 0.075, 0.25, 0.046, 0.167, 0.022, 0.01);
  box(minute, iron, 0, 0.118, 0.275, 0.033, 0.249, 0.022, 0.01);
  return (minutes: number) => setHands(hour, minute, minutes);
}

function tower(b: Bricks, s: Style, parent: Group) {
  b.post(milk, 0, 0.085, 0, 0.948, 0.187);
  b.post(s.wall, 0, 0.718, 0, 0.858, 1.234);
  for (let i = 0; i < 8; i++) {
    const p = b.at(0, 0, 0, (i * pi) / 4);
    p.post(porcelain, 0.347, 0.692, 0.792, 0.078, 1.131);
    p.box(s.sash, 0, 0.699, 0.838, 0.514, 0.873, 0.095);
    p.glass(0x578aa2, 0, 0.708, 0.925, 0.38, 0.762);
    p.box(milk, 0, 0.704, 0.949, 0.039, 0.813, 0.046);
    p.box(milk, 0, 0.815, 0.95, 0.4, 0.049, 0.056);
  }
  const front = clock(b.at(0, 0.729, 1.012), s, parent);
  const side = clock(b.at(-1.012, 0.729, 0, -pi / 2), s, parent);
  b.post(sill, 0, 1.319, 0, 0.941, 0.125);
  b.post(milk, 0, 1.411, 0, 1.01, 0.12);
  b.post(s.ridge, 0, 1.507, 0, 1.034, 0.133);
  b.spire(s.roof, 0, 2.326, 0, 1.115, 1.643);
  for (let j = 1; j < 5; j++) {
    const radius = 1.174 - j * 0.164;
    b.post(s.ridge, 0, 1.49 + j * 0.337, 0, radius, 0.062);
  }
  b.post(brass, 0, 3.157, 0, 0.313, 0.083);
  b.spire(s.roof, 0, 3.365, 0, 0.319, 0.381);
  b.post(iron, 0, 3.671, 0, 0.044, 0.391);
  b.dome(brass, 0, 3.877, 0, 0.104);
  b.part(banner, 0xb64332, 0.212, 3.709, 0, 0.38, 0.172, 1);
  return (minutes: number) => {
    front(minutes);
    side(minutes);
  };
}

function balustrade(b: Bricks, width: number) {
  b.box(iron, 0, 0.088, 0, width, 0.075, 0.102);
  b.box(iron, 0, 0.473, 0, width, 0.072, 0.092);
  const n = Math.ceil(width / 0.57);
  for (let i = 0; i < n; i++) {
    const section = b.at(width * ((i + 0.5) / n - 0.5), 0.272, 0);
    for (const j of sides)
      section
        .at(0, 0, 0, 0, j * 0.694)
        .box(iron, 0, 0, 0, (width / n) * 1.17, 0.043, 0.058);
    section.post(iron, -width / (2 * n), 0, 0, 0.038, 0.39);
  }
  for (const x of sides) {
    b.box(milk, (x * width) / 2, 0.262, 0, 0.228, 0.534, 0.226);
    b.box(porcelain, (x * width) / 2, 0.557, 0, 0.282, 0.1, 0.28);
    b.stud(brass, (x * width) / 2, 0.619, 0, 0.087);
  }
}

function pitched(b: Bricks, s: Style, steep: boolean) {
  const rise = steep ? 1.424 : 1.057,
    run = steep ? 2.06 : 0.847;
  const slope = Math.atan2(rise, run),
    length = Math.hypot(run, rise);
  const middle = steep ? 0 : 2.039 - run;
  // Overlapping tile courses and a raised cap along the crest.
  if (!steep) b.box(s.ridge, 0, rise * 0.5, 0, 4.54, rise, middle * 2);
  for (const sign of sides) {
    const plane = b.at(0, rise, sign * middle, sign < 0 ? pi : 0, 0, slope);
    plane.box(s.ridge, 0, 0.006, length / 2, 4.728, 0.127, length);
    const rows = steep ? 6 : 4;
    for (let j = 0; j < rows; j++) {
      const v = ((j + 0.5) * length) / rows;
      for (let i = -5; i <= 5; i++) {
        const tile = plane.at(i * 0.434, 0.102, v, 0, 0, -0.076);
        tile.part(
          terracotta,
          (i + j) % 7 ? s.roof : s.ridge,
          0,
          0,
          0,
          0.431,
          0.106,
          length / rows + 0.043,
        );
      }
    }
    for (const edge of sides) {
      plane.box(
        milk,
        edge * 2.366,
        0.01,
        length * 0.5,
        0.126,
        0.21,
        length + 0.08,
      );
    }
    const end = b.at(sign * 2.271, 0, 0, (sign * pi) / 2);
    for (let j = 0; j < 6; j++)
      end.box(
        j % 2 ? s.light : s.wall,
        0,
        ((j + 0.425) * rise) / 6,
        0,
        2 * (middle + run * (1 - j / 6)),
        rise / 6 - 0.011,
        0.154,
      );
    end.disc(s.trim, 0, 0.471, 0.097, 0.367, 0.136);
    end.disc(0x468093, 0, 0.471, 0.177, 0.278, 0.062);
    end.box(milk, 0, 0.471, 0.218, 0.555, 0.045, 0.058);
    end.box(milk, 0, 0.471, 0.218, 0.045, 0.555, 0.058);
  }
  b.box(
    s.ridge,
    0,
    rise + 0.112,
    0,
    4.89,
    0.162,
    Math.max(0.264, middle * 2 + 0.174),
  );
  if (!steep)
    for (let i = -6; i <= 6; i++) {
      b.box(s.roof, i * 0.353, rise + 0.208, 0, 0.343, 0.055, 2.142);
      for (const z of [-0.783, 0.783])
        b.stud(s.roof, i * 0.353, rise + 0.236, z, 0.085, 0.065);
    }
  if (steep) {
    for (let i = -6; i <= 6; i++)
      b.stud(s.roof, i * 0.371, rise + 0.184, 0, 0.095);
  } else {
    for (const sign of sides)
      balustrade(b.at(0, rise + 0.184, sign * 1.016), 4.32);
    b.box(s.ridge, -0.474, rise + 0.27, 0, 1.742, 0.097, 0.99);
    for (let i = -1; i <= 1; i++)
      b.glass(
        0x7aadb7,
        -0.474 + i * 0.527,
        rise + 0.348,
        0,
        0.481,
        0.088,
        0.824,
      );
  }
  chimney(b.at(1.464, steep ? 0.953 : 0.823, -0.55));
}

function dormer(b: Bricks, s: Style) {
  b.box(milk, 0, 0.318, 0, 1.038, 0.72, 0.69);
  b.fan(milk, 0, 0.63, 0, 0.526, 0.689);
  b.disc(s.trim, 0, 0.52, 0.344, 0.393, 0.111);
  b.disc(0x57889b, 0, 0.52, 0.411, 0.318, 0.071);
  b.box(milk, 0, 0.52, 0.46, 0.047, 0.66, 0.056);
  b.box(milk, 0, 0.52, 0.46, 0.652, 0.045, 0.056);
  b.box(porcelain, 0, 0.04, 0.222, 1.167, 0.105, 0.57);
  for (let i = -4; i <= 4; i++)
    b.at(0, 0.63, 0, 0, (i * pi) / 9).box(
      s.ridge,
      0,
      0.528,
      0,
      0.19,
      0.113,
      0.822,
    );
}

export function roof(b: Bricks, s: Style, parent: Group) {
  b.box(s.ridge, 0, 0.03, 0, 4.51, 0.147, 3.592);
  if (s.roofline === "gable" || s.roofline === "mansard") {
    pitched(b, s, s.roofline === "gable");
    for (const x of [-1.1, 1.1]) dormer(b.at(x, 0.016, 1.723), s);
    return;
  }
  for (let j = -4; j <= 4; j++) {
    b.box(s.roof, 0, 0.115, j * 0.364, 4.398, 0.115, 0.359);
    for (let i = -5; i <= 5; i++)
      if (Math.abs(j) === 4 || Math.abs(i) === 5)
        b.stud(s.roof, i * 0.392, 0.182, j * 0.364, 0.117, 0.072);
  }
  if (s.roofline === "greenhouse") {
    for (let i = -4; i <= 4; i++) {
      const panel = b.at(0, 0.124, 0, 0, 0, (i * pi) / 9);
      panel.glass(0x8ddfd7, 0, 1.129, 0, 3.604, 0.083, 0.401);
      for (let j = -3; j <= 3; j++)
        panel.box(s.ridge, j * 0.6, 1.193, 0, 0.071, 0.072, 0.419);
    }
    for (const x of sides) {
      const end = b.at(1.8 * x, 0.122, 0, (x * pi) / 2);
      end.fan(0x619eaa, 0, 0, 0, 1.131, 0.085);
      for (let i = -2; i <= 2; i++)
        end
          .at(0, 0, 0.058, 0, (i * pi) / 5)
          .box(s.ridge, 0, 0.565, 0, 0.062, 1.121, 0.053);
      end.fan(s.ridge, 0, 0, 0.098, 0.243, 0.061);
    }
  } else if (s.roofline === "tower") {
    balustrade(b.at(1.007, 0.189, 1.574), 2.24);
    chimney(b.at(1.359, 0.181, -0.79));
    balustrade(b.at(0, 0.203, -1.482), 4.017);
    return tower(b.at(-1.227, 0, 0.898), s, parent);
  } else {
    balustrade(b.at(0, 0.17, -1.529), 4.134);
    for (const side of sides)
      balustrade(b.at(side * 2.07, 0.17, 0, pi / 2), 3.018);
    chimney(b.at(-1.393, 0.186, -0.756));
    if (s.roofline === "crown") {
      for (const x of [0.18, 1.16]) {
        const h = b.at(x, 0.191, -0.493);
        for (let i = 0; i < 4; i++)
          h.post(
            i % 2 ? 0xf5b842 : 0xe19a28,
            0,
            0.065 + 0.119 * i,
            0,
            0.353 - i * 0.019,
            0.123,
          );
        h.disc(0x452b1c, 0, 0.175, 0.327, 0.062, 0.029);
        h.post(milk, 0, 0.501, 0, 0.373, 0.093);
        h.stud(brass, 0, 0.566, 0, 0.137, 0.113);
      }
    }
    if (s.roofline === "terrace") {
      balustrade(b.at(0, 0.181, 1.531), 4.132);
      b.box(s.ridge, 0.5, 0.467, -0.47, 1.44, 0.543, 1.07);
      for (const sign of sides)
        b.at(0.5, 0.776, -0.47, 0, 0, sign * 0.253).glass(
          0x88b6c2,
          0,
          0,
          sign * 0.331,
          1.587,
          0.087,
          0.695,
        );
      return;
    }
  }
  if (s.roofline === "greenhouse" || s.roofline === "crown") {
    const face = b.at(0, 0, 1.769);
    face.box(milk, 0, 0.18, 0, 4.4, 0.36, 0.207);
    face.box(milk, 0, 0.401, 0, 2.289, 0.242, 0.211);
    face.box(sill, 0, 0.548, 0, 2.378, 0.099, 0.292);
    face.fan(milk, 0, 0.414, 0, 0.796, 0.333);
    face.disc(s.trim, 0, 0.615, 0.18, 0.492, 0.131);
    face.disc(brass, 0, 0.615, 0.25, 0.422, 0.052);
    face.disc(s.sash, 0, 0.615, 0.28, 0.368, 0.042);
    badge(face.at(0, 0.614, 0.316), s.motif);
    for (const side of sides) {
      face.box(porcelain, side * 1.739, 0.415, 0, 0.49, 0.127, 0.323);
      face.post(s.trim, side * 1.739, 0.56, 0, 0.124, 0.235);
      face.dome(brass, side * 1.739, 0.745, 0, 0.136);
    }
  }
}
