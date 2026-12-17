import * as T from "three";
import { flexible } from "../../render/weather";
import { Pieces, mix, weave, type XYZ } from "./loft";
const linen = weave(false);
const canvas = flexible(
  new T.MeshStandardMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    map: linen,
    bumpMap: linen,
    bumpScale: 0.012,
    roughness: 0.91,
  }),
  "sin(uv.y*3.14159)*sin(uv.x*3.14159)*(.068+.045*sin(seconds*2.1+uv.y*4.))",
  "coastal-canvas",
);
const bunting = flexible(
  new T.MeshStandardMaterial({
    side: T.DoubleSide,
    vertexColors: true,
    map: linen,
    roughness: 0.9,
  }),
  "uv.x*(.26+.16*sin(seconds*5.-uv.x*8.))",
  "coastal-pennant",
);

export function rig(
  root: T.Group,
  wood: Pieces,
  trim: Pieces,
  metal: Pieces,
  accent: number,
) {
  const cloth = new Pieces(),
    flag = new Pieces();
  const brass = 0xe4ae61,
    flax = 0xdfcb97,
    pitch = 0x493429;
  const mast = 0.77;
  wood.rod([0, 0.94, mast], [0, 7.76, mast], 0.103, 0x995b34, 0.052);
  for (const h of [1.05, 1.22, 1.64, 2.71, 4.37, 6.96, 7.44])
    metal.rod(
      [0, h - 0.038, mast],
      [0, h + 0.038, mast],
      0.119 - 0.006 * h,
      brass,
    );
  metal.ellipsoid([0, 7.77, mast], [0.086, 0.09, 0.086], brass);
  const stay: XYZ = [0, 7.36, mast];
  // Three stays and a bowsprit tension the jib. A raised boom leaves the
  // cockpit and the entire swept volume of the plush heads unobstructed.
  wood.rod([0, 1.45, 3.05], [0, 1.84, 4.63], 0.073, 0xa3653a, 0.046);
  trim.rod(stay, [0, 1.83, 4.52], 0.015, pitch);
  trim.rod([0, 1.83, 4.52], [0, 0.34, 3.68], 0.014, pitch);
  for (const s of [-1, 1]) {
    trim.rod(stay, [s * 1.32, 1.24, 0.05], 0.013, 0x342924);
    trim.rod([0, 5.77, mast], [s * 1.19, 1.24, 1.48], 0.012, pitch);
    metal.rod([s * 1.32, 1.21, 0.05], [s * 1.235, 1.68, 0.102], 0.028, brass);
    trim.rod([s * 0.106, 1.1, mast], [s * 0.065, 7.53, mast], 0.013, flax);
    for (let i = 0; i < 6; i++)
      trim.rod(
        [s * 0.098, 1.77 + i * 0.055, mast - 0.066],
        [s * 0.098, 1.79 + i * 0.055, mast + 0.082],
        0.019,
        flax,
      );
  }
  // Curved draft, drawn-in leeches, reinforced corners and stitched panels.
  function sail(
    low: XYZ,
    foot: XYZ,
    high: XYZ,
    peak: XYZ,
    col: number,
    draft: number,
  ) {
    const point = (u: number, t: number): XYZ => {
      const x = mix(mix(low[0], foot[0], u), mix(high[0], peak[0], u), t);
      const y = mix(mix(low[1], foot[1], u), mix(high[1], peak[1], u), t);
      const z = mix(mix(low[2], foot[2], u), mix(high[2], peak[2], u), t);
      const belly = Math.sin(u * Math.PI) * (1 - t * 0.92);
      return [
        x + draft * belly + 0.04 * Math.sin(t * Math.PI * 5) * belly,
        y + 0.103 * belly,
        z + Math.sign(low[2] - foot[2]) * 0.089 * u * Math.sin(t * Math.PI),
      ];
    };
    cloth.panel(30, 26, col, point);
    const samples = (f: (t: number) => XYZ) =>
      Array.from({ length: 15 }, (_, i) => f(i / 14));
    for (const side of [0, 1]) {
      trim.tube(
        samples((t) => point(side, t)),
        0.017,
        flax,
      );
      trim.tube(
        samples((u) => point(u, side)),
        0.016,
        flax,
      );
    }
    for (const a of [low, foot, high, peak])
      metal.ellipsoid(a, [0.044, 0.044, 0.044], brass);
  }
  const clew: XYZ = [0.97, 4.58, -2.72];
  wood.rod([0, 4.32, 0.75], [1, 4.5, -2.81], 0.058, 0xa86939, 0.045);
  wood.rod([0, 6.84, 0.74], [0.53, 7.36, -1.19], 0.043, 0xb17648, 0.032);
  sail(
    [0.015, 4.405, 0.655],
    clew,
    [0.02, 6.8, 0.67],
    [0.51, 7.3, -1.14],
    0xffe0ac,
    0.41,
  );
  sail(
    [0, 1.84, 0.97],
    [0, 1.94, 4.36],
    [0, 7.03, 0.9],
    [0, 7.03, 0.945],
    0xfff8e1,
    0.48,
  );
  trim.rod([0, 7.43, mast], [0.54, 7.35, -1.18], 0.014, flax);
  trim.rod(clew, [1.01, 1.46, -3.05], 0.014, flax);
  trim.rod([0, 1.84, 0.97], [0.94, 1.32, 1.49], 0.015, flax);
  for (let j = 0; j < 9; j++) {
    const h = 4.48 + j * 0.275;
    metal.add(
      new T.TorusGeometry(0.1, 0.011, 5, 14)
        .rotateX(Math.PI / 2)
        .translate(0, h, mast),
      brass,
    );
  }
  flag.panel(20, 5, accent, (u, t) => [
    0.08 * u + 0.068 * u * Math.sin(8 * u),
    7.67 - (0.41 - 0.22 * u) * (1 - t) - 0.11 * u,
    mast - u * (1.35 - 0.33 * (1 - 2 * Math.abs(t - 0.5))),
  ]);
  cloth.finish(root, canvas, "stitched-sails");
  flag.finish(root, bunting, "swallowtail");
}
