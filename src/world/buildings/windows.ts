import { Bricks, brass, iron, milk, pi, porcelain, sides, sill } from "./kit";
import type { Style } from "./styles";

// Windows are constructed facing local +Z, with the bottom of the sill at Y=0.
export function arch(b: Bricks, s: Style, radius: number) {
  b.fan(s.sash, 0, 0, 0.103, radius, 0.14);
  b.fan(0x4b8495, 0, 0, 0.18, radius - 0.054, 0.04);
  for (let i = -4; i <= 4; i++) {
    const part = b.at(0, 0, 0, 0, (i * pi) / 9);
    const c = i === 0 ? milk : i % 2 === 0 ? 0xffebcc : porcelain;
    part.box(
      c,
      0,
      radius + 0.042,
      0.17,
      2 * (radius + 0.048) * Math.tan(pi / 18) - 0.008,
      i === 0 ? 0.207 : 0.142,
      i === 0 ? 0.29 : 0.21,
    );
    if (i % 2 === 0 && Math.abs(i) < 4)
      part.box(milk, 0, radius * 0.47, 0.207, 0.032, radius * 0.91, 0.04);
  }
  b.disc(brass, 0, 0.015, 0.24, 0.078, 0.055);
}

export function blooms(b: Bricks, c: number) {
  b.box(iron, 0, 0, 0.24, 1.11, 0.105, 0.31);
  b.box(c, 0, 0.089, 0.29, 1.04, 0.16, 0.26);
  b.box(0x413729, 0, 0.18, 0.29, 0.98, 0.035, 0.205);
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.196,
      y = 0.33 + 0.042 * Math.cos(i * 2);
    b.post(0x35703d, x, 0.245, 0.29, 0.025, 0.18);
    for (const sign of sides)
      b.at(x, 0.26, 0.29, 0, sign * 0.95).dome(
        i % 2 ? 0x73a83c : 0x43854c,
        0,
        0.065,
        0,
        0.054,
        0.131,
        0.057,
      );
    const f = b.at(x, y, 0.37, 0, i * 0.5);
    for (let p = 0; p < 5; p++)
      f.at(0, 0, 0, 0, (p * 2 * pi) / 5).dome(
        i % 2 ? 0xfff1e6 : 0xf45169,
        0,
        0.054,
        0,
        0.044,
        0.052,
        0.04,
      );
    f.disc(0xffc537, 0, 0, 0.028, 0.043, 0.067);
  }
}

export function windowBay(
  b: Bricks,
  s: Style,
  arched: boolean,
  flower: boolean,
  shutters = false,
) {
  const h = arched ? 1.1 : 1.43;
  b.box(s.sash, 0, h / 2 + 0.11, 0.067, 1.05, h + 0.12, 0.13);
  b.glass(0x5598ae, 0, h / 2 + 0.13, 0.146, 0.96, h - 0.03);
  for (const side of sides) {
    b.box(porcelain, side * 0.519, h * 0.5 + 0.12, 0.16, 0.125, h + 0.14, 0.2);
    b.box(sill, side * 0.52, h + 0.1, 0.17, 0.189, 0.095, 0.22);
    if (shutters) {
      b.box(s.trim, side * 0.755, 0.82, 0.1, 0.265, 1.38, 0.107);
      for (let n = 0; n < 9; n++)
        b.at(side * 0.755, 0.24 + n * 0.138, 0.171, 0, 0, -0.18).box(
          s.roof,
          0,
          0,
          0,
          0.235,
          0.102,
          0.05,
        );
    }
  }
  b.box(milk, 0, 0.11 + h / 2, 0.19, 0.055, h, 0.062);
  b.box(milk, 0, 0.11 + h * 0.64, 0.193, 0.96, 0.057, 0.067);
  b.box(porcelain, 0, h + 0.115, 0.18, 1.08, 0.082, 0.159);
  b.box(sill, 0, 0.039, 0.145, 1.18, 0.08, 0.28);
  b.box(porcelain, 0, 0.126, 0.164, 1.29, 0.114, 0.353);
  if (arched) arch(b.at(0, h + 0.133, 0), s, 0.49);
  else {
    b.box(milk, 0, 1.649, 0.148, 1.29, 0.163, 0.29);
    b.box(s.trim, 0, 1.754, 0.194, 1.37, 0.075, 0.314);
    b.disc(brass, 0, 1.641, 0.31, 0.057, 0.04);
  }
  if (flower) blooms(b.at(0, 0.185, 0.045), s.trim);
}

export function balcony(b: Bricks, width: number) {
  b.box(sill, 0, 0, 0.356, width - 0.08, 0.111, 0.685);
  b.box(porcelain, 0, 0.075, 0.367, width, 0.099, 0.724);
  for (const side of sides) {
    const x = side * (width / 2 - 0.08);
    b.box(milk, x, -0.12, 0.26, 0.17, 0.25, 0.37);
    b.post(iron, x, 0.45, 0.657, 0.052, 0.69);
    b.dome(brass, x, 0.823, 0.657, 0.067);
    for (const y of [0.24, 0.707]) b.box(iron, x, y, 0.37, 0.061, 0.069, 0.589);
  }
  for (const y of [0.216, 0.69])
    b.box(iron, 0, y, 0.659, width - 0.08, 0.066, 0.074);
  const count = Math.floor(width / 0.17);
  for (let i = 1; i < count; i++) {
    const x = (i / count - 0.5) * (width - 0.16);
    b.post(iron, x, 0.447, 0.66, 0.023, 0.487);
    if (i % 2) b.dome(iron, x, 0.46, 0.659, 0.048);
  }
  b.box(0x906044, 0, 0.741, 0.66, width - 0.075, 0.055, 0.093);
}

// Alternating deep and shallow courses create real joint shadows, including on alley walls.
export function masonry(
  b: Bricks,
  s: Style,
  width: number,
  height: number,
  columns: number,
) {
  const rows = Math.round(height / 0.29),
    dy = height / rows,
    dx = width / columns;
  b.box(s.joint, 0, height / 2, -0.095, width, height, 0.16);
  for (let j = 0; j < rows; j++) {
    const shift = (j % 2) * 0.5;
    for (let i = 0; i < columns + shift; i++) {
      const l = Math.max(0, i - shift),
        r = Math.min(columns, i + 1 - shift);
      b.box(
        (i + 3 * j) % 5 === 1 ? s.light : s.wall,
        ((l + r) / 2 - columns / 2) * dx,
        (j + 0.5) * dy,
        -0.039,
        (r - l) * dx - 0.014,
        dy - 0.014,
        0.127 + ((i + j) % 3) * 0.006,
      );
    }
  }
}

export function cornice(b: Bricks, s: Style, y: number, studs = true) {
  b.box(s.sash, 0, y - 0.17, 0, 4.59, 0.123, 3.77);
  b.box(milk, 0, y, 0, 4.72, 0.15, 3.97);
  b.box(porcelain, 0, y + 0.156, 0, 4.89, 0.112, 4.078);
  for (const sign of sides) {
    for (let i = -6; i <= 6; i++) {
      const x = i * 0.354;
      b.box(milk, x, y - 0.116, sign * 1.902, 0.182, 0.22, 0.215);
      if (studs) b.stud(milk, x, y + 0.212, sign * 1.87, 0.098, 0.083);
    }
    for (let i = -4; i <= 4; i++) {
      b.box(milk, sign * 2.314, y - 0.116, i * 0.359, 0.203, 0.204, 0.18);
      if (studs) b.stud(milk, sign * 2.281, y + 0.212, i * 0.359, 0.099, 0.083);
    }
  }
}
