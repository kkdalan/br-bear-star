import {
  defaultPuppyShirt,
  hoodie,
  puppyShirt,
  shortSleeve,
} from "../characters/outfits";
import { groom } from "../characters/groom";
import { metal as plate } from "./materials";
import * as T from "three";
import { ball, box, line, shape, type Paint } from "../core/shapes";
import { fabric, seam, polish } from "../characters/textiles";

const cream = 0xfff2cd,
  navy = 0x20365b,
  gold = 0xffbd45;
const palettes = {
  bearDefault: [0x7fc2fa, 0x509cd9, 0xbce2ff],
  dogDefault: [0xffdf36, 0xffcb23, 0xffeb8b],
  catDefault: [0xffabb8, 0xee879b, 0xffdee5],
  bare: [0, 0, 0],
  frostDot: [0xfff1ce, 0xfffaf0, 0xffe1a0],
  snowCape: [0x322f39, 0xfff9ed, 0x211d29],
  checkHat: [0x141426, 0xfff9ef, 0xd50928],
  tweed: [0x242333, 0xfff8ef, 0xd91c40],
  vanilla: [0xfff2d5, 0xfff9ed, 0xc48b43],
  rose: [0xa9355b, 0xf782a2, 0xa51949],
  picnic: [0xfff4e5, 0x2659a2, 0xd71932],
  harbor: [0xfff9ed, 0x83bedc, 0xde173f],
  shutter: [0xfffaf2, 0x66b6ec, 0xe10e39],
  pupCoral: [0xff852e, 0xed6920, 0xfffcf6],
  pupLilac: [0xffffff, 0xeae8e4, 0xffffff],
  pupStripeBlue: [0x3576aa, 0x265580, 0xfff7dc],
  pupStripeRed: [0xd83d54, 0xad243b, 0xfff4e4],
  pupRibCream: [0x80ccfa, 0x55a9de, 0xe2f6ff],
  pupRibMint: [0xb9e9b0, 0x94d093, 0xf4ffe8],
  pupHoodPine: [0x207361, 0x134838, 0xfff6d1],
  pupHoodRose: [0xff9da9, 0xdc6479, 0xfff5e5],
  brWearClay: [0xba4736, 0xa33329, 0xfff1ce],
  brWearMint: [0x86dcc1, 0x60b9a3, 0xe0fff3],
  brWearStripeSea: [0x17355b, 0x142e49, 0xa4bfd7],
  brWearStripeBerry: [0xda6375, 0xbc405a, 0xffd9df],
  brWearRibPine: [0x175547, 0x103e34, 0xffe0a7],
  brWearRibOat: [0xe8c396, 0xbc9061, 0xfff4da],
  brWearHoodBlue: [0x3467bb, 0x24498a, 0xfff7d6],
  brWearHoodHoney: [0xffb21e, 0xd68513, 0xfff5cf],

  armor: [0x6084a2, 0x374360, gold],
} as const;
export type Suit = keyof typeof palettes;
const suits = new Map<Suit, ReturnType<typeof tailor>>();

function band(p: T.Group, c: Paint, y: number, r: number, width: number) {
  const obj = shape(p, new T.TorusGeometry(r, width, 8, 56), c, 0, y);
  obj.rotation.x = Math.PI / 2;
  obj.scale.y = 0.89;
}
function shell(p: T.Group, c: Paint, profile: number[][]) {
  const cloth = c instanceof T.MeshPhysicalMaterial;
  const section = profile.map(([r, y]) => new T.Vector2(r, y));
  const mesh = shape(p, new T.LatheGeometry(section, cloth ? 96 : 56), c);
  if (cloth) {
    const pos = mesh.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i),
        z = pos.getZ(i),
        a = Math.atan2(x, z);
      const folds = Math.sin(13 * a + 3 * y) + 0.49 * Math.cos(19 * a - 6 * y);
      const volume = 1 + folds * 0.011 * Math.min(1, Math.abs(x) * 2.5);
      pos.setX(i, x * volume);
      pos.setZ(i, z * volume);
    }
    mesh.geometry.computeVertexNormals();
  }
  mesh.scale.z = 0.89;
  return mesh;
}
// Appliqués follow the curve of the front panel.
function patch(p: T.Group, c: Paint, outline: number[][], offset = 0) {
  const path = new T.Shape(outline.map(([x, y]) => new T.Vector2(x, y)));
  const geo = new T.ExtrudeGeometry(path, {
    depth: 0.012,
    bevelSize: 0.006,
    bevelThickness: 0.006,
    bevelSegments: 2,
  });
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i);
    pos.setZ(
      i,
      pos.getZ(i) +
        0.505 +
        offset -
        0.86 * x * x -
        Math.max(0, y - 0.85) * 0.24,
    );
  }
  geo.computeVertexNormals();
  shape(p, geo, c);
}
const catStyles = [
  "frostDot",
  "snowCape",
  "checkHat",
  "tweed",
  "vanilla",
  "rose",
  "picnic",
  "harbor",
  "shutter",
] as const;
type CatSuit = (typeof catStyles)[number];
export function catStyle(id: string): id is CatSuit {
  return catStyles.some((style) => style === id);
}
const ribbons = new Map<CatSuit, T.Material>();
export function ribbonFor(id: Suit | undefined) {
  if (!id || !catStyle(id)) return;
  if (!ribbons.has(id)) ribbons.set(id, fabric(palettes[id][2], 48, 24, true));
  return ribbons.get(id);
}
// The print wraps continuously around the skirt, with vertical placement
// measured from the hem rather than the spacing of the lathe rings.
function boutique(id: CatSuit) {
  const [base, cuff, ribbon] = palettes[id];
  const body = new T.Group(),
    arm = new T.Group();
  if (id === "shutter") {
    const cotton = fabric(base, 140, 60),
      denim = fabric(cuff, 112, 55),
      ivory = polish(base);
    shell(body, cotton, [
      [0, 0.4],
      [0.53, 0.41],
      [0.55, 0.81],
      [0.52, 0.99],
      [0.41, 1.15],
      [0, 1.18],
    ]);
    shell(arm, cotton, [
      [0, -0.27],
      [0.18, -0.27],
      [0.232, -0.185],
      [0.23, -0.075],
      [0.188, 0.05],
      [0, 0.135],
    ]);
    band(arm, denim, -0.251, 0.19, 0.012);
    shell(body, denim, [
      [0, 0.36],
      [0.558, 0.36],
      [0.574, 0.41],
      [0.568, 0.69],
      [0, 0.69],
    ]);
    patch(
      body,
      denim,
      [
        [-0.37, 0.59],
        [-0.34, 0.91],
        [0.34, 0.91],
        [0.37, 0.59],
      ],
      0.014,
    );
    for (const side of [-1, 1]) {
      ball(body, denim, side * 0.278, 0.405, 0.04, 0.303, 0.18, 0.45);
      line(
        body,
        denim,
        0.056,
        [side * 0.255, 0.866, 0.469],
        [side * 0.27, 1.04, 0.39],
        [side * 0.265, 1.14, 0.15],
        [side * 0.26, 1.14, -0.17],
        [side * 0.24, 0.94, -0.43],
        [side * 0.24, 0.67, -0.46],
      );
      ball(body, ivory, side * 0.25, 0.86, 0.496, 0.056, 0.056, 0.031);
    }
    const leather = fabric(0x292032, 40, 14),
      silver = plate(0xe4d8c3);
    line(
      body,
      leather,
      0.023,
      [-0.425, 0.501, 0.419],
      [-0.245, 0.625, 0.547],
      [0, 0.793, 0.58],
      [0.276, 0.978, 0.492],
      [0.386, 1.105, 0.274],
      [0.398, 1.15, 0],
      [0.336, 1.055, -0.34],
      [0, 0.81, -0.53],
      [-0.43, 0.58, -0.38],
      [-0.6, 0.5, 0],
      [-0.49, 0.49, 0.43],
    );
    const camera = new T.Group();
    body.add(camera);
    camera.position.set(-0.365, 0.495, 0.525);
    camera.rotation.set(0, -0.45, -0.18);
    box(camera, fabric(0xc38954, 42, 20), 0, 0, 0, 0.33, 0.217, 0.14, 0.041);
    box(camera, silver, 0, 0.079, 0, 0.335, 0.061, 0.143, 0.018);
    box(camera, leather, 0.09, 0.079, 0.074, 0.076, 0.039, 0.014, 0.006);
    ball(camera, silver, 0, -0.015, 0.08, 0.09, 0.09, 0.045);
    ball(camera, leather, 0, -0.015, 0.109, 0.074, 0.074, 0.042);
    ball(camera, polish(0x21416b), 0, -0.015, 0.137, 0.052, 0.052, 0.022);
    ball(camera, ivory, -0.019, 0.005, 0.156, 0.011);
    return { body, arm };
  }

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const c = canvas.getContext("2d")!;
  c.fillStyle = new T.Color(base).getStyle();
  c.fillRect(0, 0, 1024, 256);
  if (id === "snowCape") {
    for (let i = 0; i < 1024; i++) {
      c.fillStyle = i % 3 ? "#aca0bc60" : "#ffffff99";
      c.fillRect(
        (i * 177) % 1024,
        (i * 39 + Math.floor(i / 13) * 45) % 256,
        2,
        3,
      );
    }
  } else if (id === "tweed" || id === "checkHat") {
    for (let i = 0; i < 1024; i += 4) {
      c.fillStyle =
        i % 64 === 0 ? "#f5e8cf" : i % 64 === 8 ? "#8592a5" : "#ffffff18";
      c.fillRect(i, 0, 2, 256);
      c.fillRect(0, i, 1024, 2);
    }
  } else if (id === "vanilla" || id === "frostDot") {
    c.fillStyle = id === "frostDot" ? "#afa5b2" : "#be9566";
    for (let j = 0; j < 6; j++)
      for (let i = 0; i < 16; i++) {
        c.beginPath();
        c.arc(16 + i * 64 + 32 * (j % 2), 26 + j * 44, 9, 0, Math.PI * 2);
        c.fill();
      }
  } else if (id === "picnic") {
    c.fillStyle = "#e7304a88";
    for (let i = 0; i < 1024; i += 48) {
      c.fillRect(i, 0, 24, 256);
      c.fillRect(0, i, 1024, 24);
    }
  } else if (id === "harbor") {
    c.fillStyle = "#dc2038";
    for (let i = 0; i < 256; i += 28) c.fillRect(0, i, 1024, 13);
  }
  const cloth = fabric(0xffffff, 163, 63);
  cloth.map = new T.CanvasTexture(canvas);
  cloth.map.colorSpace = T.SRGBColorSpace;
  const pearl = polish(0xfff6e7),
    bow = fabric(ribbon, 32, 16, true);
  const trim = fabric(cuff, 80, 24);
  const skirt = id === "rose" ? 0.714 : id === "harbor" ? 0.59 : 0.659;
  const hem = id === "rose" ? 0.235 : 0.29;
  const dress = shell(body, cloth, [
    [0, hem],
    [skirt, hem],
    [skirt, hem + 0.06],
    [0.55, 0.69],
    [0.55, 0.83],
    [0.49, 1.04],
    [0.39, 1.16],
    [0, 1.18],
  ]);
  const { position, uv } = dress.geometry.attributes;
  for (let i = 0; i < uv.count; i++)
    uv.setY(i, (position.getY(i) - hem) / 0.96);
  shell(arm, trim, [
    [0, -0.27],
    [0.18, -0.27],
    [0.232, -0.185],
    [0.23, -0.075],
    [0.188, 0.05],
    [0.09, 0.13],
    [0, 0.135],
  ]);
  band(arm, bow, -0.251, 0.19, 0.016);
  const buttons = (color: Paint) => {
    for (const y of [0.83, 0.72, 0.61]) ball(body, color, 0, y, 0.51, 0.032);
  };
  const collar = () => {
    shell(body, fabric(0xfff9ed, 88, 12), [
      [0.48, 0.994],
      [0.537, 0.987],
      [0.54, 1.012],
      [0.41, 1.146],
      [0, 1.16],
    ]);
    for (let i = -4; i <= 4; i++) {
      const a = i * 0.19;
      ball(
        body,
        pearl,
        0.526 * Math.sin(a),
        0.986,
        0.478 * Math.cos(a),
        0.062,
        0.044,
        0.034,
      ).rotation.y = a;
    }
    ball(body, bow, 0, 0.974, 0.526, 0.048);
  };
  const knot = (x: number, y: number, z: number) => {
    for (const s of [-1, 1]) {
      ball(body, bow, x + s * 0.102, y, z, 0.105, 0.081, 0.046).rotation.z =
        s * 0.32;
      line(
        body,
        bow,
        0.029,
        [x, y, z],
        [x + s * 0.05, y - 0.07, z],
        [x + s * 0.09, y - 0.14, z + 0.018],
      );
    }
    ball(body, pearl, x, y, z + 0.039, 0.047);
  };
  band(body, trim, hem + 0.038, skirt, 0.032);
  if (id === "frostDot" || id === "snowCape" || id === "checkHat") {
    const white = id === "frostDot";
    const plush = fabric(white ? 0xfff9eb : 0x17131f, 90, 15);
    const fluff = (
      parent: T.Group,
      y: number,
      r: number,
      w: number,
      m: T.Material,
    ) => {
      const ring = shape(parent, new T.TorusGeometry(r, w, 14, 72), m, 0, y);
      ring.rotation.x = Math.PI / 2;
      ring.scale.y = 0.89;
      groom(ring, Math.round(r * 8500), 0.033, true);
    };
    fluff(body, 0.351, 0.655, 0.079, plush);
    const boot = new T.Group();
    const leather = polish(white ? 0xb1bfd5 : 0x201d29);
    ball(boot, leather, 0, -0.34, 0.105, 0.272, 0.217, 0.327);
    ball(
      boot,
      white ? 0x7d8ca9 : 0x171320,
      0,
      -0.485,
      0.099,
      0.268,
      0.082,
      0.322,
    );
    ball(boot, leather, 0, -0.182, 0.044, 0.243, 0.253, 0.241);
    if (white) fluff(boot, -0.133, 0.226, 0.078, plush);
    else band(boot, leather, -0.085, 0.234, 0.033);
    const hat = new T.Group();
    if (id === "checkHat") {
      hat.position.set(-0.407, 0.685, 0.218);
      hat.rotation.set(0.26, 0.06, 0.39);
      ball(hat, cloth, 0, 0, 0, 0.388, 0.163, 0.316);
      band(hat, plush, -0.066, 0.321, 0.035);
      groom(ball(hat, plush, 0, 0.184, 0, 0.092), 720, 0.17, true);
    }
    if (id === "snowCape") {
      shell(body, trim, [
        [0, 0.789],
        [0.649, 0.789],
        [0.647, 0.868],
        [0.462, 1.14],
        [0, 1.151],
      ]);
      fluff(body, 0.839, 0.616, 0.079, trim);
      for (const side of [-1, 1]) {
        const puff = ball(
          body,
          trim,
          side * 0.125,
          0.956,
          0.512,
          0.16,
          0.097,
          0.072,
        );
        puff.rotation.z = side * 0.5;
        groom(
          ball(body, trim, side * 0.091, 0.737, 0.597, 0.104),
          810,
          0.14,
          true,
        );
      }
      ball(body, pearl, 0, 0.926, 0.596, 0.06);
    } else {
      for (let i = -10; i <= 10; i++) {
        const a = i * 0.151;
        ball(
          body,
          pearl,
          0.538 * Math.sin(a),
          0.992,
          0.479 * Math.cos(a),
          0.042,
        );
      }
      if (white) ball(body, plate(0x99aed2), 0, 0.931, 0.5, 0.052);
    }
    return { body, arm, boot, hat };
  }
  switch (id) {
    case "tweed":
      band(body, fabric(0x161522, 100, 15), 0.35, 0.66, 0.059);
      for (let i = -7; i <= 7; i++) {
        const a = i * 0.15;
        ball(
          body,
          pearl,
          0.548 * Math.sin(a),
          0.934 + 0.12 * (1 - Math.cos(a)),
          0.478 * Math.cos(a),
          0.038,
        );
      }
      buttons(plate(gold));
      knot(0, 0.88, 0.54);
      break;
    case "vanilla":
      band(body, trim, 0.35, 0.655, 0.068);
      band(body, bow, 0.69, 0.563, 0.031);
      collar();
      knot(0, 0.69, 0.55);
      break;
    case "rose":
      for (const [r, y] of [
        [0.705, 0.31],
        [0.658, 0.43],
        [0.608, 0.55],
      ]) {
        shell(body, trim, [
          [r - 0.06, y],
          [r + 0.017, y],
          [r + 0.022, y + 0.035],
          [r - 0.06, y + 0.16],
        ]);
        band(body, pearl, y + 0.012, r + 0.016, 0.012);
      }
      shell(body, fabric(0xfff5e8, 120, 18), [
        [0.55, 0.8],
        [0.635, 0.818],
        [0.63, 0.88],
        [0.443, 1.15],
        [0, 1.17],
      ]);
      band(body, pearl, 0.84, 0.628, 0.036);
      knot(0, 0.846, 0.588);
      break;
    case "picnic":
      shell(body, trim, [
        [0, 0.285],
        [0.67, 0.285],
        [0.67, 0.33],
        [0.562, 0.69],
        [0, 0.693],
      ]);
      seam(body, 0.33, 0.672, 68, cream);
      for (const s of [-1, 1]) {
        line(
          body,
          trim,
          0.051,
          [s * 0.238, 0.665, 0.467],
          [s * 0.275, 0.95, 0.41],
          [s * 0.28, 1.137, 0.197],
          [s * 0.28, 1.14, -0.2],
          [s * 0.25, 0.68, -0.463],
        );
        ball(body, plate(gold), s * 0.238, 0.695, 0.523, 0.043);
        ball(body, bow, s * 0.042, 0.49, 0.559, 0.067, 0.082, 0.047);
      }
      ball(
        body,
        0x528c52,
        0.039,
        0.584,
        0.555,
        0.054,
        0.024,
        0.019,
      ).rotation.z = 0.52;
      collar();
      break;
    case "harbor":
      shell(body, trim, [
        [0, 0.28],
        [0.605, 0.28],
        [0.607, 0.34],
        [0.571, 0.63],
        [0, 0.64],
      ]);
      band(body, navy, 0.628, 0.575, 0.041);
      band(body, cream, 0.341, 0.605, 0.012);
      for (const s of [-1, 1]) {
        line(
          body,
          navy,
          0.052,
          [s * 0.34, 1.051, 0.335],
          [s * 0.24, 0.924, 0.43],
          [0, 0.816, 0.519],
        );
        ball(body, plate(gold), s * 0.22, 0.48, 0.505, 0.036);
      }
      knot(0, 0.807, 0.554);
      break;
  }
  return { body, arm };
}

// Preserve existing save IDs when changing the wardrobe collection.
function bearWear(id: Suit) {
  const [color, trim, thread] = palettes[id];
  const body = new T.Group(),
    arm = new T.Group();
  const hood = id.startsWith("brWearHood") || id.startsWith("brWearRib");
  const rib = id.startsWith("brWearRib") || id.startsWith("brWearStripe");
  const { cloth } = hoodie(body, false, { color, trim, thread, hood, rib });
  shortSleeve(arm, cloth, trim, thread);
  return { body, arm, boot: undefined, hat: undefined };
}
export function defaultOwner(id: string) {
  switch (id) {
    case "catDefault":
      return "cat";
    case "bearDefault":
      return "bear";
    case "dogDefault":
      return "dog";
  }
}
// Keep the ink beneath the knit texture so it follows the folds.
function palmPrint(cloth: T.MeshPhysicalMaterial) {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 512;
  const c = canvas.getContext("2d")!;
  function disc(x: number, y: number, r: number, color: string) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, 2 * Math.PI);
    c.fill();
  }
  c.lineCap = "round";
  c.strokeStyle = "#ffa01b";
  c.lineWidth = 13;
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5;
    c.beginPath();
    c.moveTo(471 + 89 * Math.cos(a), 166 + 89 * Math.sin(a));
    c.lineTo(471 + 111 * Math.cos(a), 166 + 111 * Math.sin(a));
    c.stroke();
  }
  disc(471, 166, 68, "#ff9614");
  c.fillStyle = "#aa5329";
  c.fill(new Path2D("M120 437 Q198 322 185 172 L206 173 Q233 330 177 437 Z"));
  for (const [path, tint] of [
    ["M195 181 Q125 36 14 131 Q111 116 195 189", "#008565"],
    ["M190 180 Q254 31 381 126 Q287 112 193 191", "#31aa54"],
    ["M192 183 Q122 112 21 258 Q106 201 197 204", "#31aa54"],
    ["M195 185 Q321 108 361 276 Q298 206 194 206", "#007657"],
    ["M185 184 Q143 73 239 27 Q197 105 210 186", "#13934a"],
    ["M196 178 Q91 169 95 302 Q150 208 196 202", "#007657"],
  ]) {
    c.fillStyle = tint;
    c.fill(new Path2D(path));
  }
  disc(177, 202, 20, "#763a21");
  disc(213, 211, 19, "#93451e");
  const ink = new T.CanvasTexture(canvas);
  ink.colorSpace = T.SRGBColorSpace;
  cloth.customProgramCacheKey = () => "palm-print";
  cloth.onBeforeCompile = (shader) => {
    shader.uniforms.palmInk = { value: ink };
    shader.vertexShader =
      "varying vec3 shirtPoint;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nshirtPoint=position;",
      );
    shader.fragmentShader =
      "varying vec3 shirtPoint; uniform sampler2D palmInk;\n" +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
 vec4 ink=texture2D(palmInk,(shirtPoint.xy-vec2(-.365,.49))/vec2(.69,.58));
 diffuseColor.rgb=mix(diffuseColor.rgb,ink.rgb*1.31,ink.a*step(.1,shirtPoint.z));
 #include <map_fragment>`,
      );
  };
}
function tailor(id: Suit) {
  if (defaultOwner(id)) {
    const body = new T.Group(),
      arm = new T.Group();
    if (id === "dogDefault") defaultPuppyShirt(body)(arm);
    else {
      const { cloth, trim } = hoodie(body, id === "catDefault");
      shortSleeve(arm, cloth, trim, palettes[id][2]);
    }
    return { body, arm, boot: undefined, hat: undefined };
  }
  if (catStyle(id)) return boutique(id);
  if (id.startsWith("pup")) {
    const body = new T.Group(),
      arm = new T.Group();
    const [color, trim, thread] = palettes[id];
    puppyShirt(
      body,
      color,
      trim,
      thread,
      id.startsWith("pupRib"),
      id.startsWith("pupHood"),
      id.startsWith("pupStripe") || id === "pupCoral" ? thread : undefined,
      id === "pupCoral",
      id === "pupLilac" ? palmPrint : undefined,
    )(arm);
    return { body, arm, boot: undefined, hat: undefined };
  }
  if (id.startsWith("brWear")) return bearWear(id);
  const [color, accent, trim] = palettes[id],
    metal = id === "armor";
  const main = metal ? plate(color) : fabric(color, 162, 65),
    sleeve = metal ? plate(accent) : fabric(accent, 62, 40);
  const body = new T.Group(),
    arm = new T.Group();
  const edge = 0.552,
    bottom = 0.375;
  shell(body, main, [
    [0, bottom],
    [edge - 0.028, bottom],
    [edge, bottom + 0.024],
    [edge, bottom + 0.06],
    [0.565, 0.59],
    [0.558, 0.803],
    [0.52, 0.963],
    [0.416, 1.15],
    [0, 1.19],
  ]);
  band(body, trim, bottom + 0.035, edge, 0.015);
  seam(body, bottom + 0.065, edge, 68, cream);
  shell(arm, sleeve, [
    [0, -0.304],
    [0.171, -0.304],
    [0.193, -0.282],
    [0.221, -0.126],
    [0.212, -0.02],
    [0.171, 0.073],
    [0.096, 0.118],
    [0, 0.124],
  ]);
  band(arm, trim, -0.279, 0.186, 0.02);
  band(arm, metal ? gold : cream, -0.23, 0.207, 0.009);
  const dot = (x: number, y: number, c: Paint, r = 0.026, z = 0.514) =>
    ball(body, c, x, y, z - 0.86 * x * x, r, r, r * 0.55);
  if (metal) {
    for (const y of [0.504, 0.619, 0.734]) band(body, accent, y, 0.568, 0.031);
    shell(body, plate(0xb6c5d0), [
      [0, 0.692],
      [0.58, 0.722],
      [0.611, 0.84],
      [0.544, 1.011],
      [0.409, 1.13],
      [0, 1.136],
    ]);
    band(body, gold, 0.727, 0.581, 0.022);
    for (const s of [-1, 1])
      line(
        body,
        gold,
        0.022,
        [s * 0.38, 1.016, 0.365],
        [s * 0.28, 0.912, 0.473],
        [0, 0.798, 0.568],
      );
    shape(
      body,
      new T.OctahedronGeometry(0.115),
      polish(0x13a7b7),
      0,
      0.844,
      0.567,
    );
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++) {
        const x = s * (0.145 + i * 0.111);
        dot(x, 0.765, plate(0xd19746), 0.019, 0.542);
      }
    ball(arm, plate(0xa9bace), 0, -0.046, 0, 0.262, 0.207, 0.26);
    band(arm, plate(0xd19746), -0.104, 0.257, 0.019);
    for (let i = -1; i <= 1; i++)
      ball(
        arm,
        plate(0xd19746),
        i * 0.114,
        -0.084,
        0.259 - 0.028 * Math.abs(i),
        0.022,
      );
  }
  return { body, arm };
}

export function garment(id: Suit) {
  if (!suits.has(id)) suits.set(id, tailor(id));
  return suits.get(id)!;
}
export function outfitModel(id: Suit) {
  if (id === "bare") {
    const paw = new T.Group();
    ball(paw, 0xca8554, 0, -0.18, 0, 0.39, 0.31, 0.08);
    for (const x of [-0.44, -0.15, 0.15, 0.44])
      ball(paw, 0xca8554, x, 0.4 - Math.abs(x) * 0.45, 0, 0.12, 0.165, 0.08);
    return paw;
  }
  const { body, arm } = garment(id),
    outfit = body.clone();
  for (const side of [-1, 1]) {
    const sleeve = arm.clone();
    sleeve.position.set(0.472 * side, 1, 0);
    sleeve.rotation.z = 0.45 * side;
    outfit.add(sleeve);
  }
  return outfit;
}
