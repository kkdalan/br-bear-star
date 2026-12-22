import { treeIris, treeEye } from "./treeEye";
import * as T from "three";
import { ball, group, line, shape } from "../core/shapes";
import { sequence } from "../core/sequence";
import { lichens } from "./creatureDetail";
import { rose } from "../items/rose";
import { boughs, leafClusters } from "./botany/gnarled";
import type { Point } from "../core/shapes";
import { bark } from "./forestDetail";
import { chapter, guardian, faceFallSeconds, faceFallTime } from "./chapter";
import { heightAt } from "./layout";
import { audio } from "../audio/gameAudio";

export const roseSocket = (side: number): Point => [side * 3.13, 2.64, 2.78];

// The bark plates fill the opening in the trunk. Their shared cut edges meet
// at the mouth. On defeat each facial feature travels with its own plate.
export function elderTree(tree: T.Group, scenery: T.Object3D[]) {
  const rand = sequence(691);
  const dark = 0x321c19,
    amber = 0xe7ae63;
  const wood = new T.MeshStandardMaterial({
    color: 0x9d7152,
    map: bark.map,
    bumpMap: bark.map,
    bumpScale: 0.09,
    roughness: 0.96,
  });
  const face = group(tree);
  face.name = "神木封印";
  const tunnel = group(tree);
  tunnel.name = "神木樹洞";
  const edge: T.Vector2[] = [
    new T.Vector2(-2.56, -1),
    new T.Vector2(-2.63, 1.52),
  ];
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI * (1 - i / 16);
    edge.push(
      new T.Vector2(
        (2.48 + rand() * 0.17) * Math.cos(a),
        2.4 + 3.58 * Math.sin(a) + rand() * 0.16,
      ),
    );
  }
  edge.push(new T.Vector2(2.62, 1.48), new T.Vector2(2.48, -1));
  const outline = new T.Shape(edge);
  for (const [x, y] of [
    [5, -1],
    [4.08, 1.19],
    [3.71, 4.9],
    [4.38, 7.4],
    [3.26, 8.62],
    [0.4, 9.4],
    [-3.78, 8.48],
    [-4.38, 7.6],
    [-3.62, 4.5],
    [-4.24, 1.22],
    [-5, -1],
  ])
    outline.lineTo(x, y);
  outline.closePath();
  const trunk = new T.ExtrudeGeometry(outline, {
    depth: 3.85,
    bevelThickness: 0.22,
    bevelSize: 0.21,
    bevelSegments: 3,
  });
  const uv = trunk.getAttribute("uv");
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, uv.getX(i) / 5.7, uv.getY(i) / 7.6);
  shape(tree, trunk, bark, 0, 0, -1.98);
  const lip = new T.CatmullRomCurve3(
    edge.map((q) => new T.Vector3(q.x, q.y, 2.09)),
  );
  shape(tree, new T.TubeGeometry(lip, 66, 0.23, 9), wood);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const x = s * (2.85 + i * 0.34);
      line(
        tree,
        i % 2 ? wood : bark,
        0.26,
        [s * (3 + i * 0.84), -0.66, 3.8 - i * 0.57],
        [x, 0.96, 2.32 - i * 0.13],
        [s * (2.84 + i * 0.21), 3.6, 2.19],
        [x, 6.4, 1.99],
        [s * (4.55 + i * 0.45), 8 + i * 0.24, 1.57],
      );
    }
  }
  // Fused leaders rise out of the arch. Keep the lower fork clear of the tunnel.
  const crown = group(tree);
  crown.name = "神木樹冠";
  // Only cut away the high crown when it intersects the camera sightline.
  crown.userData.occluder = {
    sightline: true,
    volumes: [
      new T.Box3(
        new T.Vector3(-19, 10.5, -19),
        new T.Vector3(19, 29, 19),
      ).translate(tree.position),
    ],
  };
  scenery.push(crown);
  const limbs = boughs(crown, bark, rand);
  const tips: Point[] = [],
    fringe: Point[] = [];
  limbs.grow(
    3.1,
    0.32,
    [0, 7, 0],
    [-0.55, 10, -0.2],
    [0.72, 15, -1],
    [-0.41, 20, 0],
    [1.1, 25, 1],
  );
  for (let i = 0; i < 32; i++) {
    const a = i * 2.4 + rand() * 0.36,
      spread = i < 16 ? 16 + rand() * 4 : 5 + rand() * 9;
    const h = i < 16 ? 13 + rand() * 5 : 18 + rand() * 6;
    const point = (r: number, y: number, offset = 0): Point => [
      Math.cos(a) * r - Math.sin(a) * offset,
      y,
      Math.sin(a) * r + Math.cos(a) * offset,
    ];
    const bend = rand() * 4 - 2;
    const base = point(1.25, i < 16 ? 7 + rand() * 2 : 12 + rand() * 4);
    const elbow = point(spread * 0.55, h - 3.5, bend);
    const wrist = point(spread * 0.81, h - 1.7, bend * 0.3);
    const end = point(spread, h, rand() * 2);
    limbs.grow(
      i < 16 ? 1.19 : 0.86,
      0.08,
      base,
      point(3.5, base[1] + 1.85, -bend * 0.47),
      elbow,
      wrist,
      end,
    );
    tips.push(end, wrist);
    for (const side of [-1, 1]) {
      const fork = side === 1 ? elbow : wrist;
      const branch = point(
        spread * (side === 1 ? 0.71 : 0.94),
        h + rand() * 3,
        side * (2 + rand() * 3),
      );
      limbs.grow(
        0.38,
        0.025,
        fork,
        point(spread * (side === 1 ? 0.6 : 0.88), h - 1.35, side * 1.95),
        branch,
      );
      tips.push(branch);
    }
  }
  limbs.finish();
  const lower = boughs(tree, bark, rand);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const x = s * (6.6 + rand() * 5.6),
        z = rand() * 9 - 4;
      const joint: Point = [s * (5 + rand() * 2), 5.7 + rand() * 2, z * 0.52];
      const fork: Point = [x, 8.1 + rand() * 2, z];
      lower.grow(
        0.88,
        0.13,
        [s * 3.18, 4.6 + rand() * 2, 0],
        joint,
        [x * 0.92, joint[1] + 0.64, z * 0.88],
        fork,
        [x * 1.19, 12, z - 1],
      );
      const end: Point = [x * 1.34, 7.8 + rand() * 3, z + 1.7];
      lower.grow(0.34, 0.02, fork, [x * 1.2, 8.4, z + 0.85], end);
      fringe.push(fork, end, [x * 0.57, 9 + rand(), z]);
    }
  }
  lower.finish();
  leafClusters(crown, rand, tips, 5300, 4.2);
  leafClusters(tree, rand, fringe, 1350, 2.5);
  const roots = boughs(tree, bark, rand);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const x = s * (3.05 + rand() * 1.26),
        z = rand() * 1.6;
      roots.grow(
        0.06,
        0.62,
        [s * (3.2 + rand() * 4), -0.25, 3.3 + rand() * 1.5],
        [x, 0.54, 2.62],
        [x + s * 0.46, 2.21, 2.09],
        [x, 4.29, 1.92],
        [s * 3.31, 6.5, z],
        [s * (2 + rand() * 4), 8.5, z],
      );
    }
    lichens(tree, s * 3.42, 1.2 + rand(), 2.58, 0.93);
    lichens(tree, s * 3.12, 4.1 + rand(), 2.51, 0.69);
  }
  roots.finish();
  for (let i = 0; i < 29; i++) {
    const p = lip.getPoint(i / 28);
    const tooth = shape(
      tunnel,
      new T.ConeGeometry(0.07 + rand() * 0.11, 0.32 + rand() * 0.36, 6),
      amber,
      p.x,
      p.y,
      p.z - 0.13,
    );
    tooth.rotation.z = Math.atan2(p.x, 2 - p.y);
    if (i % 5 === 2)
      rose(tunnel, p.x * 1.15, p.y + 0.15, p.z + 0.23, 0.2 + rand() * 0.14);
  }
  const plates: T.Group[] = [];
  const center = new T.Vector2(0, 1.91);
  const seam = group(face);
  const crack = new T.MeshBasicMaterial({ color: 0xffbe64 });
  for (let i = 0; i < edge.length; i++) {
    const a = edge[i],
      b = edge[(i + 1) % edge.length];
    const mid = a.clone().lerp(center, 0.57);
    mid.x += rand() * 0.46 - 0.23;
    const origin = a
      .clone()
      .add(b)
      .add(center)
      .multiplyScalar(1 / 3);
    const tile = group(face, origin.x, origin.y, 2.12);
    const panel = new T.Shape([a, b, center].map((p) => p.clone().sub(origin)));
    const geo = new T.ExtrudeGeometry(panel, {
      depth: 0.29,
      bevelEnabled: false,
    });
    const attr = geo.getAttribute("uv");
    for (let k = 0; k < attr.count; k++)
      attr.setXY(
        k,
        (attr.getX(k) + origin.x) / 5,
        (attr.getY(k) + origin.y) / 6,
      );
    shape(tile, geo, i % 4 === 1 ? wood : bark);
    line(
      seam,
      crack,
      0.022,
      [0, 1.91, 2.45],
      [mid.x, mid.y, 2.46],
      [a.x, a.y, 2.45],
    );
    plates.push(tile);
  }
  const eyes = treeIris();
  const features: T.Group[] = [];
  for (const s of [-1, 1]) {
    const eye = group(face, s * 1.06, s === 1 ? 3.86 : 3.79, 2.45);
    features.push(eye);
    eye.rotation.z = s * (s === 1 ? 0.18 : 0.26);
    treeEye(eye, s, wood, rand, eyes);
  }
  const mask = group(face);
  features.push(mask);
  const grain = boughs(mask, bark, rand);
  grain.grow(
    0.31,
    0.04,
    [0.32, 5.76, 2.25],
    [-0.17, 4.71, 2.63],
    [0, 3.58, 2.86],
    [-0.06, 2.98, 3.38],
    [0.06, 2.72, 3.17],
  );
  for (const s of [-1, 1]) {
    grain.grow(
      0.26,
      0.016,
      [0, 3.24, 2.89],
      [0.37 * s, 2.89, 3.12],
      [1.13 * s, 2.68, 2.83],
      [1.91 * s, 2.81, 2.44],
    );
    for (let i = 0; i < 5; i++) {
      grain.grow(
        0.18,
        0.012,
        [s * (0.19 + i * 0.19), 3.89 + i * 0.24, 2.65],
        [s * (0.71 + i * 0.21), 4.36 + i * 0.22, 2.81],
        [s * (1.66 + i * 0.12), 4.81 + i * 0.13, 2.59],
        [s * (2.63 + rand()), 5.9 + rand() * 1.68, 2.39],
      );
      grain.grow(
        0.17,
        0.013,
        [s * (2.17 + rand() * 0.16), 3.92 - i * 0.18, 2.37],
        [s * (1.91 + rand() * 0.26), 3.12 - i * 0.21, 2.64],
        [s * (1.38 + i * 0.13), 2.51 - i * 0.22, 2.71],
        [s * (1.43 + i * 0.24), 1.1 - i * 0.12, 2.49],
      );
    }
    for (let i = 0; i < 6; i++) {
      const x = s * (i + 0.28) * 0.246;
      grain.grow(
        0.18,
        0.009,
        [x, 1.44, 2.4],
        [x * 0.88, 1.16, 2.61],
        [x * 1.1, 0.98, 2.69],
        [x * 0.84, 0.19 + 0.52 * rand(), 2.85],
      );
    }
  }
  // Broken flutes from the forehead to the arch break up the seal's straight rim.
  for (let i = -9; i <= 9; i++) {
    const x = i * 0.23;
    const y = 5.96 - 0.29 * x * x;
    grain.grow(
      0.09 + rand() * 0.11,
      0.01,
      [x, 4.56 - 0.15 * Math.abs(x), 2.38],
      [x * 0.89, y - 0.68, 2.48],
      [x + 0.15 * Math.sin(i), y + 0.24, 2.56],
      [x * 1.36 + rand() * 0.42, y + rand() * 2 + 1, 2.2],
    );
  }
  grain.finish();
  const mouth = group(face, 0, 1.9, 2.45);
  features.push(mouth);
  ball(mouth, dark, 0, 0, 0.03, 1.49, 0.61, 0.16);
  const fangs = boughs(mouth, bark, rand);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const gap = 0.56 + j * 0.102;
      fangs.grow(
        0.15,
        0.033,
        [-1.62, 0.05, 0.03],
        [-0.93, side * gap * 0.73, 0.17],
        [0.1, side * gap, 0.21],
        [1.04, side * gap * 0.61, 0.17],
        [1.61, 0.09, 0.01],
      );
    }
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.292 + rand() * 0.075,
        base = side * (0.62 - 0.018 * i * i);
      const length =
        (0.18 + rand() * 0.22 + (Math.abs(i) === 3 ? 0.16 : 0)) *
        (side > 0 ? 1.15 : 0.79);
      fangs.grow(
        0.114 + rand() * 0.072,
        0.003,
        [x, base, 0.13],
        [x * 0.97, base - side * 0.09, 0.27],
        [x * 0.93, base - side * length * 0.62, 0.312],
        [x * 0.91 + 0.14 * rand() - 0.07, base - side * length, 0.25],
      );
    }
  }
  fangs.finish();
  const bloom = group(tree);
  for (const s of [-1, 1]) {
    const [x, y, z] = roseSocket(s);
    rose(bloom, x, y, z, 0.53);
    const vine = boughs(
      bloom,
      new T.MeshStandardMaterial({ color: 0x416128 }),
      rand,
    );
    vine.grow(
      0.13,
      0.02,
      [x, y, z],
      [s * 3.63, 3.3, 2.78],
      [s * 3.25, 4.69, 2.59],
      [s * 3.89, 5.62, 2.22],
      [s * 3.5, 6.81, 2.34],
    );
    vine.finish();
    rose(bloom, s * 3.47, 3.94, 2.77, 0.29);
    rose(bloom, s * 3.84, 5.43, 2.42, 0.38);
  }
  const crownMoss: Point[] = [];
  for (let i = 0; i < 14; i++) {
    const x = (rand() - 0.5) * 11.4;
    crownMoss.push([x, 7.9 + rand() * 1.62, 2.58 + rand()]);
  }
  leafClusters(tree, rand, crownMoss, 560, 1.69);
  const pieces = [...plates, ...features].map((g, i) => ({
    g,
    origin: g.position.clone(),
    spin: (rand() - 0.5) * 5,
    dx: (g.position.x < 0 ? -1 : 1) * (2.1 + rand() * 2.5),
    dz: rand() * 2.4,
    delay: rand() * 0.21 + (i % 3) * 0.035,
  }));
  let last = -1;
  return (time: number) => {
    if (last === 6 && chapter.step === 7) audio.strike(2, 3);
    last = chapter.step;
    const t = faceFallTime();
    eyes.color.setHex(chapter.step === 6 ? 0xffffff : 0x749280);
    face.visible = t < faceFallSeconds;
    seam.visible = t > 0 && t < 0.45;
    tunnel.visible = t > 0.45;
    bloom.visible = t < 1.55;

    if (t > 0 && t < faceFallSeconds) {
      const u = T.MathUtils.smoothstep(t, 0, 0.45);
      mouth.scale.set(1 + u * 0.63, 1 + u * 1.65, 1);
      crack.color.setRGB(1, u * 0.8, 0.27 * u);
      for (const { g, origin, spin, dx, dz, delay } of pieces) {
        const v = Math.max(0, t - 0.36 - delay);
        g.position.copy(origin);
        g.position.x += dx * v;
        g.position.z += dz * v;
        const ground = heightAt(
          guardian.x + g.position.x,
          guardian.z + g.position.z,
        );
        g.position.y = Math.max(
          ground - tree.position.y - 0.12,
          origin.y + v * 1.29 - 8 * v * v,
        );
        g.rotation.x = spin * v;
        g.rotation.y = spin * 0.6 * v;
        g.scale.setScalar(1 - T.MathUtils.smoothstep(v, 0.56, 1.06));
      }
    }
  };
}
