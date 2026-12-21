import * as T from "three";
import { flexible } from "../../render/weather";
import { textures } from "../../render/surfaces";

type Species =
  | "fir"
  | "snow"
  | "broadleaf"
  | "orchard"
  | "cherry"
  | "maple"
  | "palm";
const twigMaterials = new Map<Species, T.MeshLambertMaterial>();
const wood = new T.MeshStandardMaterial({
  color: 0xb69178,
  map: textures.bark,
  bumpMap: textures.bark,
  bumpScale: 0.019,
  roughness: 0.96,
});
const V = T.Vector3;

// A botanical spray is painted once per species. Each blade has a tip,
// petiole and a lit and shaded side. Branches below place the sprays on
// curved surfaces with fixed orientations, independent of the camera.
function sprig(kind: Species) {
  const cached = twigMaterials.get(kind);
  if (cached) return cached;
  const image = document.createElement("canvas");
  image.width = image.height = 512;
  const c = image.getContext("2d")!;
  let seed = 5287;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  c.lineCap = "round";
  function stroke(
    x: number,
    y: number,
    u: number,
    v: number,
    w: number,
    tone: string,
  ) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.lineWidth = w;
    c.strokeStyle = tone;
    c.stroke();
  }
  function leaf(
    x: number,
    y: number,
    d: number,
    w: number,
    l: number,
    tone: string,
  ) {
    c.save();
    c.translate(x, y);
    c.rotate(d);
    c.fillStyle = tone;
    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(w * s, -0.19 * l, w * s, -0.65 * l, 0, -l);
      c.quadraticCurveTo(w * 0.093, -l * 0.5, 0, 0);
      c.fill();
      c.fillStyle = "rgba(36,31,12,.19)";
    }
    stroke(0, 0, 1, -l * 0.86, 1.3, "#ffe8a632");
    c.restore();
  }
  function blossom(x: number, y: number) {
    const size = 9 + rand() * 11;
    const pink = rand() > 0.52 ? "#ffd9e3" : "#ffacc3";
    for (let i = 0; i < 5; i++)
      leaf(x, y, i * 1.257 + 0.2, size * 0.69, size, i % 2 ? pink : "#ffe8ed");
    c.fillStyle = "#dc6d83";
    c.beginPath();
    c.arc(x, y, 3.2, 0, 6.29);
    c.fill();
  }
  stroke(255, 512, 262, 48, 6, kind === "palm" ? "#bbbd59" : "#544127");
  const pine = kind === "fir" || kind === "snow";
  const colours =
    kind === "maple"
      ? ["#d36227", "#e98631", "#c2401d", "#9e361d", "#ebac40"]
      : pine
        ? ["#396640", "#24523a", "#407943", "#53894c", "#32673b"]
        : [
            "#5d8d38",
            "#699a42",
            "#95af39",
            "#4a752b",
            "#448035",
            "#a9bb51",
            "#67963d",
          ];
  const tint = () => colours[Math.floor(rand() * colours.length)];
  if (kind === "palm") {
    for (let j = 0; j < 49; j++) {
      const t = j / 49;
      for (const s of [-1, 1])
        leaf(
          256,
          506 - 463 * t,
          s * (0.68 + 0.74 * (1 - t)),
          6 + rand() * 9,
          (35 + 174 * Math.pow(Math.sin(0.18 + t * 2.76), 0.51)) *
            (0.88 + 0.21 * rand()),
          tint(),
        );
    }
  } else {
    for (let i = 0; i < 23; i++) {
      const f = i / 23,
        x = 256 + f * 6,
        y = 477 - 391 * f,
        side = i % 2 ? 1 : -1;
      const dx =
        side *
        (0.63 + 0.37 * rand()) *
        (pine ? 214 * (1 - f * 0.77) : 176 * Math.sin(0.76 + f * 2.05));
      const dy = -(42 + rand() * 78) * (1 - f * 0.55);
      stroke(x, y, x + dx, y + dy, 3.2, pine ? "#32462a" : "#63452b");
      for (let j = 0; j < (pine ? 39 : 15); j++) {
        const t = rand(),
          a = x + dx * t,
          b = y + dy * t;
        const d = side * (0.16 + rand() * 2.36);
        if (pine) {
          leaf(a, b, d, 4.6 + 4 * rand(), 39 + rand() * 47, tint());
          if (kind === "snow" && rand() > 0.27)
            leaf(
              a,
              b - 7,
              d * 0.78,
              9 + rand() * 8,
              31 + rand() * 43,
              rand() < 0.45 ? "#bfdbed" : "#f1f9ff",
            );
        } else {
          leaf(
            a,
            b,
            d,
            12 + rand() * 12,
            31 + rand() * 37,
            kind === "cherry" ? "#ac705d" : tint(),
          );
          if (kind === "cherry")
            blossom(a + Math.sin(d) * 28, b - Math.cos(d) * 36);
          if (kind === "orchard" && rand() < 0.021) {
            c.fillStyle = "#ff862e";
            c.beginPath();
            c.arc(a, b, 13, 0, 6.29);
            c.fill();
          }
        }
      }
    }
  }
  const map = new T.CanvasTexture(image);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const mat = new T.MeshLambertMaterial({
    map,
    alphaTest: 0.38,
    side: T.DoubleSide,
    vertexColors: true,
  });
  mat.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      "#include <normal_fragment_begin>",
      `
      #include <normal_fragment_begin>
      normal=normalize(normal*faceDirection*.42+mat3(viewMatrix)*vec3(0.,.88,0.));`,
    );
  };
  flexible(mat, "(.027+.102*uv.y)*min(1.,length(plant[1].xyz))", "canopy");
  twigMaterials.set(kind, mat);
  return mat;
}

const spray = new T.PlaneGeometry(1, 1, 4, 5);
const pos = spray.attributes.position;
const leafTint = [];
for (let i = 0; i < pos.count; i++) {
  const x = pos.getX(i),
    t = pos.getY(i) + 0.5;
  pos.setXYZ(
    i,
    x,
    t,
    0.21 * t * t - 0.48 * x * x + 0.085 * Math.sin(t * 5.1 + x * 3.7),
  );
  const tone = 0.58 + 0.63 * t;
  leafTint.push(tone, tone, tone * 0.93);
}
spray.setAttribute("color", new T.Float32BufferAttribute(leafTint, 3));
spray.computeVertexNormals();

// Share the same leaf cutouts, light response and wind as the forest canopy.
export function sprays(parent: T.Group, count: number) {
  const leaves = new T.InstancedMesh(spray, sprig("broadleaf"), count);
  leaves.receiveShadow = true;
  parent.add(leaves);
  return leaves;
}

export function growTree(
  root: T.Group,
  kind: Species,
  size: number,
  rand: () => number,
) {
  const fir = kind === "fir" || kind === "snow",
    palm = kind === "palm";
  const h = (fir ? 8.5 : palm ? 6.6 : 6.2) * size;
  const p: number[] = [],
    uv: number[] = [],
    idx: number[] = [];
  const sprays: { m: T.Matrix4; c: T.Color }[] = [];
  const o = new T.Object3D();
  const offset = (base: T.Vector3, a: number, d: number, y: number) =>
    base.clone().add(new V(Math.sin(a) * d, y, Math.cos(a) * d));
  function branch(
    path: T.Vector3[],
    from: number,
    to: number,
    count = 6,
    sides = 7,
  ) {
    const spline = new T.CatmullRomCurve3(path);
    const frame = spline.computeFrenetFrames(count, false);
    const length = spline.getLength();
    for (let j = 0; j <= count; j++) {
      const v = j / count,
        r = from * (1 - v) + to * v;
      const centre = spline.getPointAt(v);
      for (let i = 0; i <= sides; i++) {
        const a = (i * 2 * Math.PI) / sides;
        const rad =
          r *
          (1 +
            0.081 * Math.sin(a * 5 + 4 * v) +
            0.047 * Math.cos(a * 3 - v * 2));
        const point = centre
          .clone()
          .addScaledVector(frame.normals[j], Math.cos(a) * rad)
          .addScaledVector(frame.binormals[j], Math.sin(a) * rad);
        const index = p.length / 3;
        p.push(point.x, point.y, point.z);
        uv.push((i / sides) * Math.max(1, from * 4), length * v * 0.5);
        if (j && i)
          idx.push(
            index - sides - 2,
            index - sides - 1,
            index,
            index - sides - 2,
            index,
            index - 1,
          );
      }
    }
  }
  function add(
    origin: T.Vector3,
    a: number,
    pitch: number,
    len: number,
    w: number,
  ) {
    o.position.copy(origin);
    o.rotation.set(pitch, a, (rand() - 0.5) * (palm ? 0.32 : 1.15), "YXZ");
    o.scale.set(w, len, len);
    o.updateMatrix();
    const c = new T.Color().setScalar(
      (0.61 + rand() * 0.55) * (0.74 + (0.31 * origin.y) / h),
    );
    sprays.push({ m: o.matrix.clone(), c });
  }
  const lean = (rand() - 0.5) * (palm ? 1.39 : 0.56);
  const stem = (t: number) =>
    new V(
      lean * t * t + 0.115 * Math.sin(4 * t),
      t * h,
      0.145 * Math.sin(t * 5 - 0.7),
    );
  branch(
    [stem(-0.083), stem(0.08), stem(0.31), stem(0.61), stem(0.82), stem(1)],
    (palm ? 0.26 : 0.34) * size,
    (palm ? 0.17 : 0.043) * size,
    16,
    12,
  );
  for (let j = 0; j < 7; j++) {
    const a = j * 0.89;
    branch(
      [
        stem(0.085),
        offset(stem(0.032), a, 0.3, 0.02),
        offset(stem(0), a, 0.86, -0.135),
      ],
      0.155 * size,
      0.032 * size,
      4,
    );
  }
  if (palm) {
    for (let i = 0; i < 21; i++) {
      const l = (1.93 + rand() * 1.33) * size;
      add(stem(0.99), i * 2.4, 0.86 + (i % 6) * 0.242, l, l * 0.424);
    }
  } else if (fir) {
    for (let j = 0; j < 62; j++) {
      const f = j / 62,
        t = 0.205 + 0.79 * f,
        angle = 2.41 * j;
      const l = (2.09 - 1.78 * f) * size * (0.83 + 0.27 * rand());
      const start = stem(t),
        half = offset(start, angle, l * 0.58, -l * 0.116);
      branch(
        [start, half, offset(start, angle, l * 0.88, -l * 0.084)],
        0.072 * size,
        0.015,
        3,
        5,
      );
      for (const s of [-1, 0, 1])
        add(
          offset(start, angle, l * 0.19, 0),
          angle + s * 0.41,
          1.6 - 0.34 * f + 0.12 * rand(),
          0.93 * l,
          0.69 * l,
        );
    }
  } else {
    for (let j = 0; j < 16; j++) {
      const t = 0.35 + j * 0.035,
        a = j * 2.399 + rand() * 0.54;
      const l = size * (1.83 - j * 0.073) * (0.83 + 0.35 * rand());
      const start = stem(t),
        mid = offset(start, a - 0.26, l * 0.55, 0.69 * size);
      const tip = offset(start, a, l, (1 + rand() * 0.61) * size);
      branch([start, mid, tip], (0.15 - 0.0065 * j) * size, 0.025, 6);
      for (let k = 0; k < 4; k++) {
        const dir = a + (k - 1.5) * 1.29,
          base = k === 0 ? mid : tip;
        const end = offset(
          base,
          dir,
          (0.29 + rand() * 0.45) * size,
          (0.11 + rand() * 0.44) * size,
        );
        branch(
          [
            base,
            base
              .clone()
              .lerp(end, 0.54)
              .add(new V(0.084, 0.04, 0)),
            end,
          ],
          0.048 * size,
          0.011,
          3,
          5,
        );
        for (let m = 0; m < 3; m++) {
          const len = (0.85 + rand() * 0.75) * size;
          add(
            end,
            dir + (m - 1) * 1.58,
            rand() * 2.06 + 0.1,
            len,
            len * (0.83 + 0.29 * rand()),
          );
        }
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const trunk = new T.Mesh(g, wood);
  trunk.castShadow = trunk.receiveShadow = true;
  root.add(trunk);
  const mat = sprig(kind);
  const foliage = new T.InstancedMesh(spray, mat, sprays.length);
  sprays.forEach(({ m, c }, i) => {
    foliage.setMatrixAt(i, m);
    foliage.setColorAt(i, c);
  });
  foliage.name = "foliage-" + kind;
  foliage.customDepthMaterial = flexible(
    new T.MeshDepthMaterial({
      map: mat.map,
      alphaTest: 0.42,
      depthPacking: T.RGBADepthPacking,
    }),
    "(.027+.102*uv.y)*min(1.,length(plant[1].xyz))",
    "tree-shadow",
  );
  foliage.castShadow = foliage.receiveShadow = true;
  root.add(foliage);
}
