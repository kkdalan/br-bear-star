import { Bricks, brass, iron, milk, pi, porcelain, sides, walnut } from "./kit";
import type { Style } from "./styles";
const colors = [0xd95645, 0xf2af40, 0x699376, 0x4285a3, 0xac6174, 0xf49872];
type Motif = Style["motif"];

function cup(b: Bricks, c: number) {
  b.post(porcelain, 0, 0, 0, 0.168, 0.03);
  b.post(c, 0, 0.114, 0, 0.118, 0.191);
  b.post(walnut, 0, 0.21, 0, 0.096, 0.016);
  b.hoop(c, 0.136, 0.12, 0, 0.084);
}
function present(b: Bricks, c: number) {
  b.box(c, 0, 0.112, 0, 0.263, 0.228, 0.22);
  b.box(c, 0, 0.23, 0, 0.291, 0.057, 0.24);
  b.box(milk, 0, 0.13, 0.007, 0.053, 0.268, 0.239);
  for (const side of sides)
    b.at(side * 0.047, 0.294, 0, 0, side * -0.49).hoop(brass, 0, 0, 0, 0.059);
}
function loaf(b: Bricks) {
  b.dome(0xc77129, 0, 0.074, 0, 0.19, 0.109, 0.131);
  for (let i = -1; i <= 1; i++)
    b.at(i * 0.09, 0.145, 0.046, -0.28).dome(
      0xffc765,
      0,
      0,
      0,
      0.019,
      0.024,
      0.074,
    );
}
function honey(b: Bricks) {
  b.post(0xe89123, 0, 0.125, 0, 0.112, 0.244);
  b.post(0xffdb61, 0, 0.247, 0, 0.092, 0.057);
  b.post(0xcc6343, 0, 0.286, 0, 0.118, 0.05);
  b.box(milk, 0, 0.12, 0.105, 0.14, 0.107, 0.024);
  b.disc(brass, 0, 0.12, 0.125, 0.04, 0.016);
}
function flowers(b: Bricks, shade: number) {
  b.post(0xc86c48, 0, 0.079, 0, 0.11, 0.16);
  for (let i = -1; i <= 1; i++) {
    const stalk = b.at(0, 0.14, 0, 0, i * 0.53);
    stalk.post(0x4d9043, 0, 0.09, 0, 0.016, 0.189);
    stalk.dome(i === 0 ? 0xffc34d : shade, 0, 0.186, 0, 0.078, 0.085, 0.068);
    stalk.disc(0xffe77b, 0, 0.184, 0.061, 0.029, 0.032);
  }
}
function book(b: Bricks, c: number, h: number) {
  b.box(c, 0, h / 2, 0, 0.114, h, 0.222);
  for (const y of [h * 0.21, h * 0.82])
    b.box(brass, 0, y, 0.115, 0.109, 0.019, 0.013);
}

export function display(b: Bricks, motif: Motif) {
  for (let j = 0; j < 2; j++) {
    const y = 0.713 + j * 0.59;
    b.box(walnut, 0, y - 0.055, 0.02, 2.32, 0.105, 0.38);
    b.box(brass, 0, y - 0.05, 0.207, 2.32, 0.025, 0.025);
    for (let i = -2; i <= 2; i++) {
      const g = b.at(i * 0.443, y, 0.021);
      const col = colors[i + 2 + j];
      if (motif === "book") {
        for (let k = -1; k <= 1; k++)
          book(
            g.at(k * 0.135, 0, 0),
            colors[(i + 3 + k + j) % 6],
            0.26 + ((i + j + 3 + k) % 3) * 0.056,
          );
      } else if (motif === "flower") flowers(g, col);
      else if (motif === "bread") loaf(g);
      else if (motif === "coffee") cup(g, j ? porcelain : col);
      else if (motif === "bee") honey(g);
      else present(g, col);
    }
  }
  for (const side of sides) {
    const x = 0.599 * side;
    b.post(iron, x, 2.205, 0.023, 0.016, 0.304);
    b.dome(0xffdd7b, x, 2.003, 0.023, 0.097, 0.12, 0.095);
    b.spire(brass, x, 2.104, 0.023, 0.151, 0.122);
  }
}

// Chunky silhouettes are readable even looking along the street at a grazing angle.
export function badge(b: Bricks, motif: Motif) {
  if (motif === "flower") {
    for (let j = 0; j < 7; j++)
      b.at(0, 0, 0, 0, (j * 2 * pi) / 7).dome(
        0xff91ac,
        0,
        0.165,
        0,
        0.094,
        0.148,
        0.068,
      );
    b.disc(0xffc236, 0, 0, 0.058, 0.126, 0.098);
  } else if (motif === "bread") {
    for (const side of sides) {
      b.at(side * 0.114, 0.048, 0, 0, side * 0.53).hoop(
        0xf9a63b,
        0,
        0,
        0,
        0.169,
      );
      b.at(0, -0.074, 0.023, 0, side * 0.512).box(
        0xffbb50,
        0,
        0,
        0,
        0.438,
        0.079,
        0.056,
      );
    }
    b.dome(brass, 0, -0.159, 0, 0.242, 0.061, 0.055);
  } else if (motif === "book") {
    for (const side of sides) {
      const book = b.at(side * 0.131, 0, 0, 0, side * 0.21);
      book.box(0xf1ad36, 0, -0.029, 0, 0.276, 0.357, 0.042);
      book.box(porcelain, 0, 0.001, 0.03, 0.234, 0.309, 0.032);
      for (const y of [0, 0.055, 0.11])
        book.box(0x977058, 0, y - 0.022, 0.049, 0.144, 0.015, 0.012);
    }
    b.box(0xdf5034, 0.081, -0.131, 0.072, 0.044, 0.158, 0.014);
  } else if (motif === "bee") {
    for (const side of sides)
      b.dome(porcelain, side * 0.073, 0.129, 0, 0.087, 0.125, 0.054);
    b.dome(0xffbf2a, 0, -0.065, 0.044, 0.222, 0.14, 0.086);
    for (const x of [-0.075, 0.02])
      b.dome(0x382729, x, -0.063, 0.083, 0.033, 0.132, 0.071);
    b.disc(0x362923, 0.138, -0.034, 0.119, 0.027, 0.033);
  } else if (motif === "coffee") {
    cup(b.at(-0.027, -0.132, 0), milk);
    for (const x of [-0.095, 0.024])
      b.at(x, 0.159, 0, 0, -0.3).box(milk, 0, 0, 0, 0.035, 0.125, 0.04);
  } else present(b.at(0, -0.18, 0), 0xe75d51);
}
