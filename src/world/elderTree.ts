import * as T from "three";
import { ball, group, line, shape } from "../core/shapes";
import { sequence } from "../core/sequence";
import { lichens } from "./creatureDetail";
import { rose } from "../items/rose";
import { sprays } from "./botany/canopy";
import { bark } from "./forestDetail";
import { chapter, guardian, faceFallSeconds, faceFallTime } from "./chapter";
import { heightAt } from "./layout";
import { audio } from "../audio/gameAudio";

// The bark plates fill the opening in the trunk. Their shared cut edges meet
// at the mouth. On defeat each facial feature travels with its own plate.
export function elderTree(tree: T.Group) {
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
    for (let j = 0; j < 3; j++) {
      const arm = group(tree, s * 3.28, 5 + j * 0.86, -0.56);
      line(
        arm,
        bark,
        0.53,
        [0, 0, 0],
        [s * 1.55, -0.16, 0],
        [s * (2.6 + j * 0.63), 0.6, 0.56],
        [s * (3 + j * 0.49), 2.45, 0.28],
      );
      for (let k = 0; k < 3; k++)
        line(
          arm,
          wood,
          0.16,
          [s * (2.6 + j * 0.63), 0.6, 0.54],
          [s * (3.3 + k * 0.46), 1.42, 0.49],
          [s * (3.51 + k * 0.7), 2.35 + 0.7 * rand(), 1.23],
        );
    }
  }
  const leaves = sprays(tree, 1080),
    dummy = new T.Object3D();
  for (let i = 0; i < leaves.count; i++) {
    const a = i * 2.4,
      r = Math.sqrt(rand());
    dummy.position.set(
      Math.cos(a) * r * 7.64,
      8.2 + rand() * 2.36 - r * r * 1.35,
      Math.sin(a) * r * 4.21,
    );
    dummy.rotation.set(rand() * 2 - 1, a, rand() * 3 - 1.5);
    dummy.scale.setScalar(1.7 + rand() * 1.6);
    dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix);
    leaves.setColorAt(
      i,
      new T.Color().setHSL(0.19 + rand() * 0.08, 0.46, 0.61 + rand() * 0.34),
    );
  }
  for (let i = 0; i < 21; i++) {
    const a = i * 2.4;
    line(
      tree,
      bark,
      0.21,
      [Math.cos(a) * 2.6, 6, 0.4],
      [Math.cos(a) * 4, 7.64, Math.sin(a) * 2],
      [Math.cos(a) * 7, 8.2 + rand(), Math.sin(a) * 3.71],
    );
  }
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
  const eyes = new T.MeshBasicMaterial({ color: 0xf44521 });
  const features: T.Group[] = [];
  for (const s of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const x = s * (2.94 + 0.35 * Math.sin(j * 3)),
        y = 1.16 + j * 1.06;
      lichens(tree, x, y, 2.27, 0.75);
      const shelf = ball(tree, wood, x, y, 2.31, 0.46, 0.107, 0.3);
      shelf.rotation.z = s * 0.14;
      ball(tree, 0xcdad83, x, y - 0.054, 2.32, 0.43, 0.072, 0.29).rotation.z =
        s * 0.14;
    }
    const eye = group(face, 1.14 * s, 3.77, 2.38);
    features.push(eye);
    eye.rotation.z = 0.418 * s;
    ball(eye, dark, 0, 0, 0, 0.86, 0.62, 0.31);
    ball(eye, eyes, 0, 0, 0.24, 0.734, 0.265, 0.24);
    for (let i = 0; i < 3; i++) {
      const y = 0.38 + i * 0.09;
      line(
        eye,
        wood,
        0.113,
        [-0.88 * s, y - 0.32, 0.38],
        [0.11 * s, y, 0.45],
        [1.32 * s, y + 0.18 * i, 0.14],
      );
      line(
        eye,
        eyes,
        0.019,
        [0.48 * s, -0.19, 0.314],
        [0.69 * s, -0.45, 0.192],
        [0.94 * s, -0.51, 0.176],
        [1.11 * s, -0.84, 0.076],
      );
    }
    ball(eye, 0xff9d19, 0, 0, 0.462, 0.122, 0.22, 0.03);
    for (let j = -2; j <= 2; j++) {
      line(
        eye,
        wood,
        0.044,
        [0.71 * s, 0.31 + j * 0.093, 0.14],
        [1.16 * s, 0.28 + j * 0.174, 0.117],
        [1.37 * s, 0.36 + j * 0.24, 0.024],
      );
    }
    ball(eye, 0x31121b, 0, 0, 0.483, 0.064, 0.241, 0.031);
    ball(eye, 0xffebad, -0.15, 0.19, 0.46, 0.075);
    line(
      eye,
      wood,
      0.22,
      [-0.99 * s, 0.29, 0.33],
      [0.13 * s, 0.53, 0.28],
      [1.17 * s, 0.32, 0.15],
    );
    line(
      eye,
      wood,
      0.12,
      [-0.82 * s, -0.1, 0.19],
      [0.12 * s, -0.58, 0.15],
      [1 * s, -0.32, 0.11],
    );
  }
  const mouth = group(face, 0, 1.9, 2.45);
  features.push(mouth);
  ball(mouth, dark, 0, 0, 0.03, 1.49, 0.61, 0.16);
  for (let i = -4; i <= 4; i++) {
    let x = i * 0.297,
      y = -0.452 + 0.021 * i * i;
    shape(
      mouth,
      new T.ConeGeometry(0.139, 0.24 + 0.16 * Math.cos(i * 4), 7),
      0x96613c,
      x,
      y,
      0.197,
    ).rotation.z = 0.19 * Math.sin(i);
    line(
      mouth,
      eyes,
      0.024,
      [x, y, 0.148],
      [x + 0.14, y - 0.26, 0.173],
      [x + 0.05, y - 0.46, 0.135],
    );
  }
  for (const s of [-1, 1])
    line(
      mouth,
      wood,
      0.13,
      [-1.47, 0, 0.12],
      [0, s * 0.57, 0.1],
      [1.47, 0, 0.12],
    );
  for (let i = -3; i <= 3; i++)
    shape(
      mouth,
      new T.ConeGeometry(0.172, 0.42 + 0.29 * Math.sin(i * 2.4), 7),
      0xc88a54,
      i * 0.29,
      0.28 - 0.015 * i * i,
      0.219,
    ).rotation.z = Math.PI + 0.17 * Math.cos(i * 3);
  const bloom = rose(tree, 0, 6.45, 2.79, 0.64);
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
    eyes.color.setHex(chapter.step === 6 ? 0xff240c : 0x513b2a);
    face.visible = t < faceFallSeconds;
    seam.visible = t > 0 && t < 0.45;
    tunnel.visible = t > 0.45;
    bloom.visible = t < 1.55;
    bloom.rotation.z = 0.13 * Math.sin(time * 2);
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
