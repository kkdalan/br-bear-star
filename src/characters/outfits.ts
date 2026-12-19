import * as T from "three";
import { ball, group, lathe, line, shape, type Paint } from "../core/shapes";

import { fabric, seam } from "./textiles";
import { coat } from "./coat";
import { groom } from "./groom";
const satin = fabric(0xff849e, 48, 24, true);
export function bow(
  parent: T.Group,
  x: number,
  y: number,
  z: number,
  scale: number,
) {
  const knot = group(parent, x, y, z);
  knot.scale.setScalar(scale);
  for (const side of [-1, 1]) {
    const wing = ball(knot, satin, side * 0.121, 0, 0, 0.119, 0.12, 0.063);
    const geo = (wing.geometry = wing.geometry.clone()),
      v = geo.attributes.position;
    for (let i = 0; i < v.count; i++) {
      const u = v.getX(i) * side,
        h = v.getY(i);
      v.setY(i, h * (0.85 + 0.57 * u));
      v.setZ(i, v.getZ(i) - 0.33 * Math.exp(-h * h * 24) * (1 - u));
    }
    geo.computeVertexNormals();
  }
  ball(knot, 0xffa2b5, 0, 0, 0.026, 0.052, 0.061, 0.054);
  return knot;
}
function ring(p: T.Group, y: number, r: number, t: number, c: Paint) {
  const m = shape(p, new T.TorusGeometry(r, t, 10, 64), c, 0, y, 0);
  m.rotation.x = Math.PI / 2;
  m.scale.y = 0.89;
  return m;
}
const shirtHem = [
  [0, 0.363],
  [0.494, 0.362],
  [0.557, 0.409],
  [0.561, 0.525],
  [0.55, 0.805],
];
function finishHem(body: T.Group, cloth: Paint, trim: number, thread: number) {
  seam(body, 0.403, 0.56, 70, thread);

  ring(body, 0.425, 0.55, 0.012, trim);
  ring(body, 0.377, 0.536, 0.016, cloth);
}
interface BearStyle {
  color: number;
  trim: number;
  thread: number;
  hood: boolean;
  rib: boolean;
}
function knit(color: number, columns: number, rows: number, rib = false) {
  const cloth = fabric(color, columns, rows);
  if (rib) {
    const tex = cloth.map as T.DataTexture;
    const { width, height, data } = tex.image;
    const pixels = new Uint8Array(data!);
    for (let i = 0; i < width * height; i++) {
      const ridge = 0.84 + 0.16 * Math.cos(((i % width) * Math.PI) / 32);
      for (let j = 0; j < 3; j++) pixels[4 * i + j] *= ridge;
    }
    const weave = new T.DataTexture(pixels, width, height);
    weave.wrapS = weave.wrapT = T.RepeatWrapping;
    weave.repeat.copy(tex.repeat);
    weave.rotation = tex.rotation;
    weave.generateMipmaps = true;
    weave.minFilter = T.LinearMipMapLinearFilter;
    weave.needsUpdate = true;
    cloth.map = cloth.bumpMap = weave;
    cloth.bumpScale = 0.007;
  }
  return cloth;
}
export function hoodie(
  body: T.Group,
  cat: boolean,
  style?: BearStyle,
  flare = 0,
) {
  const color = style?.color ?? (cat ? 0xffabb8 : 0x7fc2fa),
    cloth = fabric(color, 144, 56),
    trim = style?.trim ?? (cat ? 0xee879b : 0x509cd9),
    thread = style?.thread ?? (cat ? 0xffdee5 : 0xbce2ff),
    sleeves = knit(color, 64, 36, style?.rib);
  const top = lathe(body, knit(color, 160, 78, style?.rib), [
    ...shirtHem,
    [0.501, 1.027],
    [0.398, 1.185],
    [0, 1.215],
  ]);
  top.scale.z = 0.89;
  const geo = top.geometry,
    pos = geo.attributes.position;
  const tones = [];
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i),
      a = Math.atan2(pos.getX(i), pos.getZ(i));
    const crease = Math.sin(10 * a + 5 * y) + 0.42 * Math.cos(16 * a - 4 * y);
    const volume =
      1 +
      flare * (1 - T.MathUtils.smoothstep(y, 0.41, 0.68)) +
      0.019 * crease * Math.exp(-Math.pow((y - 0.62) * 5, 2));
    pos.setX(i, pos.getX(i) * volume);
    pos.setZ(i, pos.getZ(i) * volume);
    const ao =
      1 -
      0.42 * T.MathUtils.smoothstep(y, 0.78, 1.07) -
      0.23 * Math.pow(Math.abs(Math.sin(a)), 8) +
      0.038 * crease;
    tones.push(ao, ao, ao);
  }
  geo.setAttribute("color", new T.Float32BufferAttribute(tones, 3));
  geo.computeVertexNormals();
  (top.material as T.MeshStandardMaterial).vertexColors = true;
  const hem = flare ? group(body) : body;
  if (flare) hem.scale.set(1 + flare, 1, 1 + flare);
  finishHem(hem, cloth, trim, thread);
  if (style && !style.hood) {
    // Scoop the front below the shoulders and bind the edge with a flat band.
    for (let i = 0; i < pos.count; i++) {
      const lift =
        T.MathUtils.smoothstep(pos.getY(i), 0.82, 1.09) *
        T.MathUtils.smoothstep(pos.getZ(i), 0.1, 0.42);
      pos.setY(i, pos.getY(i) + 0.096 * lift);
    }
    geo.computeVertexNormals();
    const neck = ball(
      body,
      coat(0xc48650, "teddy"),
      0,
      1.258,
      0.17,
      0.267,
      0.226,
      0.294,
    );
    groom(neck, 2800, 0.056, true);
    line(
      body,
      cloth,
      0.018,
      [-0.342, 1.146, 0.215],
      [-0.278, 1.19, 0.325],
      [-0.2, 1.177, 0.409],
      [0, 1.149, 0.451],
      [0.2, 1.177, 0.409],
      [0.278, 1.19, 0.325],
      [0.342, 1.146, 0.215],
    );

    return { cloth: sleeves, trim };
  }
  addHood(body, cloth, trim, cat, style);
  if (!cat && !style) bearMonogram(body);
  return { cloth: sleeves, trim };
}
function addHood(
  body: T.Group,
  cloth: Paint,
  trim: number,
  cat: boolean,
  style?: BearStyle,
) {
  const hood = ball(body, cloth, 0, 1.01, -0.386, 0.552, 0.319, 0.258);
  hood.rotation.x = 0.37;
  line(
    body,
    cloth,
    0.095,
    [-0.222, 1.095, -0.504],
    [-0.449, 1.157, -0.263],
    [-0.473, 1.139, 0.071],
    [-0.292, 1.074, 0.365],
    [0, 1, 0.468],
    [0.292, 1.074, 0.365],
    [0.473, 1.139, 0.071],
    [0.449, 1.157, -0.263],
    [0.222, 1.095, -0.504],
  );
  for (const side of [-1, 1]) {
    line(
      body,
      trim,
      0.011,
      [0, 0.922, 0.502],
      [side * 0.263, 0.983, 0.421],
      [side * 0.47, 1.057, 0.191],
    );
  }
  if (cat) {
    bow(body, 0, 0.965, 0.546, 0.83);
    // Tiny embroidered rabbit motif, with no lettering.
    ball(body, 0xfff7ed, 0, 0.687, 0.494, 0.139, 0.102, 0.024);
    for (const s of [-1, 1]) {
      ball(
        body,
        0xfff7ed,
        s * 0.088,
        0.78,
        0.493,
        0.033,
        0.067,
        0.018,
      ).rotation.z = -s * 0.42;
      ball(body, 0xa46059, s * 0.054, 0.691, 0.517, 0.012);
    }
    ball(body, 0xff8995, 0, 0.67, 0.52, 0.014, 0.01, 0.006);
  } else {
    for (const side of [-1, 1]) {
      line(
        body,
        style?.thread ?? 0xbde1fc,
        0.016,
        [side * 0.12, 0.986, 0.532],
        [side * 0.14, 0.88, 0.511],
        [side * 0.151, 0.762, 0.505],
      );
      ball(
        body,
        style?.trim ?? 0x387bb8,
        side * 0.151,
        0.747,
        0.508,
        0.021,
        0.038,
        0.021,
      );
    }
  }
}
export function shortSleeve(
  arm: T.Group,
  cloth: Paint,
  trim: number,
  thread: number,
) {
  ball(arm, cloth, 0, -0.146, 0, 0.208, 0.254, 0.217);
  ring(arm, -0.307, 0.158, 0.035, cloth);
  ring(arm, -0.284, 0.175, 0.009, trim);
  seam(arm, -0.311, 0.193, 30, thread);
}
export function sleeve(
  arm: T.Group,
  cloth: Paint,
  trim: number,
  fur: Paint,
  cat: boolean,
) {
  shortSleeve(arm, cloth, trim, cat ? 0xffdee5 : 0xbce2ff);
  const paw = group(arm, 0, -0.438, 0.03);

  groom(
    ball(paw, fur, 0, 0, 0, 0.175, 0.192, 0.182),
    cat ? 3300 : 2550,
    0.135,
    !cat,
  );
  if (cat) {
    ball(paw, 0xff9da8, 0, -0.021, -0.175, 0.073, 0.056, 0.018);
    for (const s of [-1, 0, 1])
      ball(
        paw,
        0xffadba,
        s * 0.083,
        -0.084 + 0.042 * Math.abs(s),
        -0.147,
        0.031,
        0.035,
        0.024,
      );
  }
  return paw;
}

function bearMonogram(body: T.Group) {
  // Satin stitches run across each stroke, following the folds of the shirt.
  const b = new T.Path(),
    stem = new T.Path(),
    hook = new T.Path();
  b.moveTo(32, 130);
  b.lineTo(28, 34);
  b.bezierCurveTo(103, 9, 118, 69, 61, 76);
  b.bezierCurveTo(126, 69, 119, 144, 32, 130);
  stem.moveTo(143, 65);
  stem.lineTo(145, 129);
  hook.moveTo(144, 97);
  hook.quadraticCurveTo(153, 62, 187, 63);
  const stitches: T.Matrix4[] = [];
  const needle = new T.Object3D();
  function stitch(
    x: number,
    v: number,
    angle: number,
    width: number,
    thickness: number,
  ) {
    const a = 0.335 + x * 0.00168,
      y = 0.76 + (80 - v) * 0.00094;
    const crease = Math.sin(10 * a + 5 * y) + 0.42 * Math.cos(16 * a - 4 * y);
    const radius =
      (0.55 + (0.805 - y) * 0.04) *
        (1 + 0.019 * crease * Math.exp(-Math.pow((y - 0.62) * 5, 2))) +
      0.003;
    needle.position.set(Math.sin(a) * radius, y, Math.cos(a) * radius * 0.89);
    needle.rotation.set(
      0,
      Math.atan2(0.89 * Math.sin(a), Math.cos(a)),
      angle,
      "YXZ",
    );
    needle.scale.set(width, thickness, 0.0065);
    needle.updateMatrix();
    stitches.push(needle.matrix.clone());
  }
  for (const path of [b, stem, hook]) {
    const points = path.getSpacedPoints(Math.ceil(path.getLength() / 3));
    points.forEach(({ x, y }, i) => {
      const before = points[Math.max(0, i - 1)],
        after = points[Math.min(i + 1, points.length - 1)];
      stitch(
        x,
        y,
        Math.atan2(after.x - before.x, after.y - before.y),
        0.013,
        0.0025,
      );
      if (!i || i === points.length - 1) stitch(x, y, 0, 0.012, 0.012);
    });
  }
  for (let i = -5; i <= 5; i++)
    stitch(216, 119 + i * 3, 0, 0.016 * Math.sqrt(1 - (i * i) / 32), 0.0025);
  const mark = new T.InstancedMesh(
    new T.SphereGeometry(1, 12, 8),
    new T.MeshStandardMaterial({ color: 0x204e7a, roughness: 0.62 }),
    stitches.length,
  );
  stitches.forEach((m, i) => mark.setMatrixAt(i, m));
  body.add(mark);
}
function hibiscusTile() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 512;
  const c = tile.getContext("2d")!;
  const leaf = new Path2D("M0 0 Q-62 -66 0 -158 Q61 -81 0 0");
  const petal = new Path2D(
    "M0 0 C-12 -23 -70 -65 -42 -95 Q-30 -114 -12 -108 Q8 -130 28 -111 Q68 -103 49 -67 Q24 -25 0 0",
  );
  function cluster(
    x: number,
    y: number,
    angle: number,
    size: number,
    red: boolean,
  ) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(size, size);
    for (const a of [-1.4, -0.85, 1.9, 2.5]) {
      c.save();
      c.rotate(a);
      c.translate(0, -46);
      c.fillStyle = a === -0.85 || a === 2.5 ? "#387b4b" : "#00695c";
      c.fill(leaf);
      c.strokeStyle = "#b3d778";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, -145);
      for (let j = 1; j < 6; j++)
        for (const d of [-1, 1]) {
          c.moveTo(0, -18 * j);
          c.lineTo(d * 26, -18 * j - 26);
        }
      c.stroke();
      c.restore();
    }
    for (let i = 0; i < 5; i++) {
      c.rotate((2 * Math.PI) / 5);
      c.fillStyle = red ? "#e52f43" : "#fff9df";
      c.fill(petal);
      c.fillStyle = red ? "#a81541" : "#ff7350";
      c.beginPath();
      c.ellipse(0, -24, 11, 36, 0, 0, 7);
      c.fill();
    }
    c.fillStyle = "#ffdc46";
    c.beginPath();
    c.arc(0, 0, 14, 0, 7);
    c.fill();
    c.strokeStyle = c.fillStyle;
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(33, -7, 42, -45);
    c.stroke();
    for (let i = 0; i < 5; i++) {
      c.beginPath();
      c.arc(
        42 + Math.sin(i * 1.26) * 11,
        -45 + Math.cos(i * 1.26) * 11,
        5,
        0,
        7,
      );
      c.fill();
    }
    c.restore();
  }
  for (const x of [-512, 0, 512])
    for (const y of [-512, 0, 512]) {
      cluster(x + 130, y + 123, -0.37, 1.02, false);
      cluster(x + 381, y + 368, 0.7, 0.81, true);
    }
  const map = new T.CanvasTexture(tile);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  return map;
}
let hibiscus: T.CanvasTexture | undefined;
function shirtPrint(
  mat: T.MeshPhysicalMaterial,
  color: number,
  offset: number,
  floral: boolean,
) {
  if (floral) hibiscus ??= hibiscusTile();
  const tint = new T.Color(color)
    .toArray()
    .map((x) => x.toFixed(5))
    .join(",");
  mat.customProgramCacheKey = () => "shirt" + tint + offset + floral;
  mat.onBeforeCompile = (shader) => {
    if (floral) shader.uniforms.flowers = { value: hibiscus };
    shader.vertexShader =
      "varying vec2 shirtUV;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n shirtUV=vec2(uv.x,position.y);",
      );
    shader.fragmentShader =
      "varying vec2 shirtUV;\n" +
      (floral ? "uniform sampler2D flowers;\n" : "") +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
 ${
   floral
     ? `vec4 flower=texture2D(flowers,vec2(shirtUV.x*${offset ? "2." : "5."}+.18,shirtUV.y*1.55+.33));
 diffuseColor.rgb=mix(diffuseColor.rgb,flower.rgb,flower.a);`
     : `float wave=cos((shirtUV.y+${offset.toFixed(1)}-.51)*36.)-.36;
 float edge=max(.02,fwidth(wave)*.55);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${tint})*1.31,smoothstep(-edge,edge,wave));`
 }
 #include <map_fragment>`,
      );
  };
}
function rib(
  parent: T.Group,
  y: number,
  r: number,
  width: number,
  mat: T.Material,
  depth = 0.89,
) {
  const m = shape(parent, new T.TorusGeometry(r, width, 10, 64), mat, 0, y, 0);
  m.rotation.x = Math.PI / 2;
  m.scale.y = depth;
}
export function puppyShirt(
  body: T.Group,
  color: number,
  trim: number,
  thread: number,
  ribbed: boolean,
  hood: boolean,
  printColor?: number,
  floral = false,
  print?: (cloth: T.MeshPhysicalMaterial) => void,
) {
  const cotton = knit(color, 164, 86, ribbed),
    collar = fabric(trim, 126, 22);
  const top = lathe(body, cotton, [
    // Follow the puppy's rounded belly down to the hips.
    [0, 0.423],
    [0.505, 0.423],
    [0.55, 0.439],
    [0.558, 0.477],
    [0.561, 0.55],
    [0.568, 0.735],
    [0.551, 0.86],
    [0.507, 1.018],
    [0.434, 1.153],
    [0.351, 1.213],
    [0, 1.223],
  ]);
  top.scale.z = 0.89;
  const p = top.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i),
      x = p.getX(i),
      z = p.getZ(i),
      angle = Math.atan2(x, z);
    const fold =
      (Math.cos(11 * angle + y * 4) + 0.35 * Math.cos(18 * angle - y * 6)) *
      0.021 *
      Math.sin((y - 0.44) * 4.02);
    p.setXYZ(i, x * (1 + fold), y, z * (1 + fold));
  }
  top.geometry.computeVertexNormals();
  ring(body, 0.439, 0.55, 0.016, cotton);
  seam(body, 0.462, 0.562, 70, thread);
  ring(body, 0.482, 0.552, 0.009, trim);
  print?.(cotton);
  if (printColor) shirtPrint(cotton, printColor, 0, floral);
  if (hood)
    addHood(body, fabric(color, 144, 56), trim, false, {
      color,
      trim,
      thread,
      hood,
      rib: false,
    });
  else rib(body, 1.09, 0.462, 0.012, collar, 0.93);
  const sleeves = knit(color, 62, 42, ribbed);
  if (printColor) shirtPrint(sleeves, printColor, 1, floral);
  return (arm: T.Group) => {
    const tube = lathe(
      arm,
      sleeves,
      [
        [0, 0.104],
        [0.139, 0.066],
        [0.21, -0.05],
        [0.226, -0.161],
        [0.225, -0.225],
        [0.211, -0.257],
        [0.17, -0.264],
        [0.095, -0.26],
        [0, -0.26],
      ].reverse(),
    );
    tube.scale.z = 0.99;
    rib(arm, -0.244, 0.216, 0.012, collar, 1);
    seam(arm, -0.202, 0.231, 32, thread);
  };
}

export function defaultPuppyShirt(body: T.Group) {
  return puppyShirt(body, 0xffdf36, 0xffcb23, 0xffeb8b, false, false);
}
