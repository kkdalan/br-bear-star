import * as T from "three";
import { ball, line, shape, type Paint, type Point } from "../core/shapes";
import { fabric, seam } from "../characters/textiles";
import { metal } from "./materials";

const styles = {
  galaBoutique: [0x233763, 0x10182e, 0xb91d42],
  duffleBoutique: [0xe0ad6d, 0x633627, 0x93233e],
  captainBoutique: [0xfff4da, 0x182f55, 0xe0a442],
} as const;
export type Jacket = keyof typeof styles;
export function isJacket(id: string): id is Jacket {
  return Object.hasOwn(styles, id);
}
const gold = metal(0xffc75b, 0.39);
function wool(color: number, sleeve: boolean, plaid: boolean) {
  const cloth = fabric(color, sleeve ? 68 : 166, sleeve ? 28 : 69);
  if (plaid) {
    const tile = document.createElement("canvas");
    tile.width = tile.height = 128;
    const c = tile.getContext("2d")!;
    c.fillStyle = "#f7e5ca";
    c.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 2; i++) {
      c.fillStyle = "#562a2490";
      c.fillRect(24, 0, 28, 128);
      c.fillStyle = "#fff6d2";
      c.fillRect(33, 0, 4, 128);
      c.fillStyle = "#95203c";
      c.fillRect(93, 0, 4, 128);
      c.translate(128, 0);
      c.rotate(Math.PI / 2);
    }
    const map = new T.CanvasTexture(tile);
    map.colorSpace = T.SRGBColorSpace;
    map.wrapS = map.wrapT = T.RepeatWrapping;
    map.repeat.set(sleeve ? 5 : 13, sleeve ? 2 : 3.6);
    cloth.map = map;
  }
  return cloth;
}

function panel(
  parent: T.Group,
  cloth: Paint,
  rings: number[][],
  depth: number,
) {
  const mesh = shape(
    parent,
    new T.LatheGeometry(
      rings.map(([r, y]) => new T.Vector2(r, y)),
      72,
    ),
    cloth,
  );
  mesh.scale.z = depth;
  const { position, uv } = mesh.geometry.attributes;
  const min = rings[0][1],
    height = rings[rings.length - 1][1] - min;
  for (let i = 0; i < uv.count; i++)
    uv.setY(i, (position.getY(i) - min) / height);
}

export function jacket(id: Jacket) {
  const [color, contrast, accent] = styles[id];
  const plaid = id === "duffleBoutique",
    formal = id === "galaBoutique";
  const body = new T.Group(),
    arm = new T.Group();
  const facing = fabric(contrast, 50, 24, !plaid);
  const silk = fabric(accent, 38, 22, true);
  const linen = fabric(0xfffaee, 38, 28);
  const hem = plaid ? 0.299 : formal ? 0.38 : 0.346;
  const radius = (y: number) =>
    0.57 +
    (plaid ? 0.044 : 0.016) * (1 - T.MathUtils.smoothstep(y, hem, 0.65)) -
    0.196 * Math.pow(Math.max(0, (y - 0.73) / 0.48), 2);
  const outline = Array.from({ length: 22 }, (_, i) => {
    const y = T.MathUtils.lerp(hem + 0.022, 1.21, i / 21);
    return [radius(y), y];
  });
  panel(
    body,
    wool(color, false, plaid),
    [[0, hem], [radius(hem) - 0.02, hem], ...outline, [0, 1.22]],
    0.89,
  );
  seam(
    body,
    hem + 0.041,
    radius(hem) + 0.001,
    80,
    plaid ? 0x794226 : formal ? 0x8692b1 : 0xb88850,
  );
  panel(
    arm,
    wool(color, true, plaid),
    [
      [0, -0.32],
      [0.183, -0.32],
      [0.204, -0.27],
      [0.22, -0.12],
      [0.215, -0.024],
      [0.172, 0.065],
      [0.094, 0.104],
      [0, 0.126],
    ],
    0.96,
  );
  panel(
    arm,
    formal ? linen : facing,
    [
      [0.166, -0.342],
      [0.196, -0.342],
      [0.209, -0.309],
      [0.212, -0.247],
      [0.2, -0.232],
    ],
    0.96,
  );
  for (const y of formal ? [-0.263] : [-0.312, -0.263])
    panel(
      arm,
      formal ? facing : gold,
      [
        [0.212, y],
        [0.215, y + 0.012],
      ],
      0.96,
    );

  // Cut each lapel into horizontal strips to follow the rounded chest.
  function front(x: number, y: number, lift: number): Point {
    return [x, y, 0.89 * Math.sqrt(Math.max(0, radius(y) ** 2 - x * x)) + lift];
  }
  function inset(
    cloth: Paint,
    side: number,
    lift: number,
    ...rows: [number, number, number][]
  ) {
    const vertices: number[] = [],
      uv: number[] = [],
      indices: number[] = [];
    for (const [j, [y, a, b]] of rows.entries()) {
      for (let i = 0; i <= 12; i++) {
        const x = T.MathUtils.lerp(a, b, i / 12) * side;
        vertices.push(...front(x, y, lift));
        uv.push(x * 2, y * 2);
        const n = j * 13 + i;
        if (i && j) indices.push(n - 14, n - 13, n, n - 14, n, n - 1);
      }
    }
    if (side < 0) indices.reverse();
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    shape(body, geo, cloth);
  }
  function stud(x: number, y: number) {
    const pin = ball(body, gold, ...front(x, y, 0.018), 0.037, 0.037, 0.019);
    pin.rotation.y = x * 1.7;
    ball(body, 0xffe6a3, ...front(x, y, 0.035), 0.019, 0.019, 0.006);
  }
  if (!plaid) {
    inset(
      linen,
      1,
      0.014,
      [0.659, -0.015, 0.015],
      [0.82, -0.14, 0.14],
      [0.98, -0.216, 0.216],
      [1.11, -0.22, 0.22],
      [1.185, -0.19, 0.19],
    );
    if (!formal) {
      for (const y of [0.823, 0.903, 0.983, 1.063]) {
        const x = Math.min(0.191, (y - 0.64) * 0.63);
        inset(facing, 1, 0.023, [y, -x, x], [y + 0.026, -x, x]);
      }
      inset(
        silk,
        1,
        0.038,
        [0.701, -0.004, 0.004],
        [0.815, -0.073, 0.073],
        [0.989, -0.028, 0.028],
        [1.05, -0.061, 0.061],
      );
      ball(arm, facing, 0, 0.064, 0, 0.184, 0.064, 0.162);
      ball(arm, gold, 0, 0.112, 0, 0.051, 0.024, 0.051);
    }
  }
  for (const s of [-1, 1]) {
    const y = hem + (plaid ? 0.185 : 0.163);
    inset(
      facing,
      s,
      0.014,
      [y - 0.032, 0.211, 0.408],
      [y + 0.013, 0.192, 0.424],
      [y + 0.032, 0.192, 0.42],
    );
    if (plaid) {
      const collar = ball(
        body,
        linen,
        s * 0.231,
        1.013,
        0.41,
        0.185,
        0.101,
        0.071,
      );
      collar.rotation.set(0, s * 0.44, s * 0.52);
      continue;
    }
    inset(
      facing,
      s,
      0.034,
      [0.613, 0, 0.006],
      [0.739, 0.065, 0.164],
      [0.903, 0.148, 0.368],
      [0.927, 0.16, 0.308],
      [0.978, 0.188, 0.392],
      [1.079, 0.202, 0.282],
      [1.12, 0.184, 0.237],
      [1.178, 0.173, 0.204],
    );
    if (formal) {
      inset(
        linen,
        s,
        0.04,
        [0.929, 0.133, 0.139],
        [1.059, 0.02, 0.204],
        [1.145, 0.006, 0.16],
      );
      line(
        body,
        0xbbc6d5,
        0.006,
        front(0.015 * s, 1.091, 0.054),
        front(0.134 * s, 0.932, 0.056),
        front(0.197 * s, 1.066, 0.052),
      );
      ball(
        body,
        silk,
        0.099 * s,
        0.932,
        0.531,
        0.102,
        0.071,
        0.046,
      ).rotation.z = s * 0.25;
    } else {
      line(
        body,
        gold,
        0.009,
        front(0, 0.623, 0.046),
        front(s * 0.158, 0.748, 0.046),
        front(s * 0.351, 0.901, 0.046),
      );
      for (const h of [0.45, 0.56, 0.67]) stud(s * 0.133, h);
    }
  }
  if (formal) {
    ball(body, silk, 0, 0.93, 0.561, 0.051, 0.057, 0.039);
    stud(0, 0.56);
    stud(0, 0.442);
    inset(
      silk,
      1,
      0.023,
      [0.735, 0.254, 0.388],
      [0.801, 0.334, 0.364],
      [0.822, 0.361, 0.362],
    );
    inset(facing, 1, 0.032, [0.703, 0.229, 0.399], [0.743, 0.23, 0.4]);
  } else if (plaid) {
    inset(
      silk,
      1,
      0.061,
      [0.791, 0.022, 0.185],
      [0.954, -0.119, 0.067],
      [1.13, -0.178, 0.043],
    );
    inset(
      silk,
      1,
      0.086,
      [0.843, -0.151, -0.007],
      [0.961, -0.086, 0.098],
      [1.13, -0.021, 0.183],
    );
    for (const x of [0.037, 0.079, 0.121, 0.163])
      line(
        body,
        silk,
        0.012,
        front(x, 0.799, 0.063),
        front(x - 0.008, 0.756, 0.068),
      );
    for (const y of [0.425, 0.561, 0.697]) {
      for (const s of [-1, 1]) {
        ball(body, facing, ...front(s * 0.134, y, 0.014), 0.064, 0.034, 0.019);
        line(
          body,
          0xffdf9d,
          0.012,
          front(0, y - 0.032, 0.042),
          front(s * 0.123, y, 0.035),
          front(0, y + 0.032, 0.042),
        );
      }
      ball(body, 0x5d3022, 0, y, 0.571, 0.024, 0.058, 0.026).rotation.z = -0.19;
    }
  }
  return { body, arm, boot: undefined, hat: undefined };
}
