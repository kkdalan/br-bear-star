import * as T from "three";
import { ball, box, group, lathe, line, shape } from "../core/shapes";
import { texture } from "../render/grain";
import type { Favorite, SnackKind } from "./menu";
import {
  isDrink,
  isCake,
  isFried,
  drinks,
  layerCake,
  friedPlate,
  type Cake,
  type Drink,
  type Fried,
} from "./specials";
type Motion = Extract<SnackKind, "chicken" | "onigiri" | "donut" | "drink">;

export type Dish = "curry" | "chicken" | "donut" | Drink | Cake | Fried;
export function favoriteDish(kind: Dish, favorite: Favorite) {
  if (favorite === "dessert") return kind === "donut" || isCake(kind);
  return favorite === "curry" && kind === "curry";
}
export function mealMotion(kind: Dish): Motion {
  if (kind === "curry") return "onigiri";
  if (isDrink(kind)) return "drink";
  if (isCake(kind)) return "donut";
  if (isFried(kind)) return "chicken";
  return kind;
}
const china = new T.MeshStandardMaterial({ color: 0xfff9ea, roughness: 0.25 });
const glaze = texture(0xff7e9d, 0.21, 0.1, 1.36);
const curry = texture(0xad5015, 0.29, 0.34, 0.27);
const crust = texture(0xcc7026, 0.76, 0.52, 2);
const roast = texture(0xb44913, 0.32, 0.65, 0.21);
const grain = new T.SphereGeometry(1, 8, 6);
const grainMat = new T.MeshStandardMaterial({ roughness: 0.52 });
const circle = Math.PI * 2;

function rim(p: T.Group, color: number, r: number, y: number, w: number) {
  shape(p, new T.TorusGeometry(r, w, 8, 72), color, 0, y).rotation.x =
    Math.PI / 2;
}
function saucer(p: T.Group) {
  lathe(p, china, [
    [0, 0],
    [0.24, 0.001],
    [0.347, 0.032],
    [0.39, 0.069],
    [0.38, 0.077],
    [0.3, 0.047],
    [0, 0.046],
  ]);
  rim(p, 0x246760, 0.378, 0.076, 0.006);
  rim(p, 0xe6ad49, 0.362, 0.069, 0.0035);
  rim(p, 0x246760, 0.324, 0.054, 0.002);
}

// Hand-placed food clusters share the small-grain mesh. The first three
// clusters interlock to form a single bed of rice.
function rice(p: T.Group, row: number) {
  const width = row === 1 ? 0.137 : 0.118,
    height = row === 1 ? 0.071 : 0.058,
    depth = 0.113;
  ball(p, 0xf6e6c4, 0, 0.043, 0, width, height, depth);
  const batch = new T.InstancedMesh(grain, grainMat, 158);
  const bit = new T.Object3D(),
    color = new T.Color();
  for (let i = 0; i < batch.count; i++) {
    const y = ((i + 0.5) / batch.count) * 1.31 - 0.31;
    const d = Math.sqrt(1 - y * y),
      a = i * 2.4 + row;
    const sesame = i > 101 && i % 7 === 0;
    bit.position.set(
      width * d * Math.cos(a),
      0.043 + y * height,
      depth * d * Math.sin(a),
    );
    bit.scale.set(0.009, 0.008, 0.018).multiplyScalar(sesame ? 0.73 : 1);
    bit.rotation.set(Math.sin(i) * 0.52, a * 0.72, 0.43 * Math.cos(i * 5));
    bit.updateMatrix();
    batch.setMatrixAt(i, bit.matrix);
    batch.setColorAt(
      i,
      color.setHex(sesame ? 0x372725 : i % 3 ? 0xfffae8 : 0xf3e4c7),
    );
  }
  batch.receiveShadow = true;
  p.add(batch);
}

function vegetables(p: T.Group, row: number) {
  ball(p, curry, 0, 0.019, 0, row === 1 ? 0.162 : 0.135, 0.036, 0.129);
  for (let j = 0; j < 3; j++) {
    const a = j * 2.36 + row * 1.2;
    const potato = j === 0;
    box(
      p,
      potato ? 0xffbf52 : 0xf37318,
      Math.cos(a) * 0.069,
      0.058,
      Math.sin(a) * 0.061,
      potato ? 0.084 : 0.061,
      0.052,
      potato ? 0.071 : 0.053,
      0.013,
    ).rotation.set(0.17, a, 0.22);
    ball(
      p,
      0x75a932,
      0.088 * Math.cos(a + 0.79),
      0.054,
      0.076 * Math.sin(a + 0.79),
      0.019,
    );
  }
  const greens = group(p, 0.018, 0.07, -0.019);
  for (let i = 0; i < 6; i++) {
    const a = i * 2.4;
    ball(
      greens,
      i % 2 ? 0x3b7c2e : 0x65a936,
      0.029 * Math.sin(a),
      0.012 + 0.01 * Math.cos(i * 3),
      0.029 * Math.cos(a),
      0.027,
      0.023,
      0.026,
    );
  }
}

function chicken(p: T.Group, row: number) {
  const r = [0.14, 0.129, 0.083][row],
    h = [0.076, 0.081, 0.059][row];
  ball(p, roast, 0, 0.067, 0, r, h, 0.119);
  ball(
    p,
    texture(0xdf802c, 0.31, 0.56, 0.29),
    0,
    0.084,
    0.014,
    r * 0.925,
    h * 0.893,
    0.09,
  );
  for (const dz of [-0.032, 0.019, 0.058]) {
    const x = r * 0.7,
      y = 0.084 + h * 0.89;
    line(
      p,
      0x773111,
      0.005,
      [-x, y - h * 0.31, dz - 0.01],
      [0, y - h * 0.06, dz],
      [x, y - h * 0.32, dz + 0.01],
    );
  }
  for (let i = 0; i < 5; i++)
    ball(
      p,
      i % 2 ? 0x507726 : 0xf4cd86,
      0.041 * Math.sin(i * 7 + row),
      0.084 + h * 0.89,
      0.022 * Math.cos(i * 2),
      0.005,
      0.003,
      0.012,
    ).rotation.y = i * 2;
  for (let i = 0; i < 3; i++)
    ball(
      p,
      i % 2 ? 0x76a52f : 0x8fc548,
      0.105,
      0.025,
      (i - 1) * 0.044,
      0.044,
      0.019,
      0.072,
    ).rotation.y = i * 0.54;
  if (row === 0) ball(p, 0xeb4226, 0.077, 0.061, -0.066, 0.044);
}
function entree(p: T.Group, grilled: boolean) {
  if (grilled) {
    const bone = group(p, 0.095, 0.1, 0.201);
    bone.rotation.y = -0.36;
    ball(bone, 0xf2d5a6, 0, 0, 0, 0.022, 0.02, 0.091);
    for (const s of [-1, 1])
      ball(bone, 0xffeccc, 0.017 * s, 0, 0.082, 0.021, 0.021, 0.026);
  }
  for (let row = 0; row < 3; row++) {
    const z = (row - 1) * 0.146,
      x = row === 1 ? 0.126 : 0.101;
    const left = group(p, -x, 0.052, z),
      right = group(p, x, 0.052, z);
    left.name = right.name = "plated-bite";
    rice(left, row);
    if (grilled) chicken(right, row);
    else vegetables(right, row);
  }
}

function pastry(p: T.Group) {
  const radius = 0.17,
    tube = 0.082,
    quarter = Math.PI / 2;
  for (let i = 0; i < 4; i++) {
    const angle = (i + 0.5) * quarter;
    const x = radius * Math.cos(angle),
      z = -radius * Math.sin(angle);
    const bite = group(p, x, 0.052, z);
    bite.name = "plated-bite";
    const wedge = group(bite, -x, tube, -z);
    wedge.rotation.set(-quarter, 0, i * quarter);
    shape(wedge, new T.TorusGeometry(radius, tube, 22, 24, quarter), crust);
    const icing = new T.TorusGeometry(radius, 0.078, 24, 24, quarter);
    const v = icing.attributes.position;
    for (let j = 0; j < v.count; j++) {
      const a = Math.atan2(v.getY(j), v.getX(j)) + i * quarter;
      v.setZ(
        j,
        v.getZ(j) + 0.008 * Math.cos(11 * a) + 0.005 * Math.sin(21 * a),
      );
    }
    icing.computeVertexNormals();
    shape(wedge, icing, glaze, 0, 0, 0.026);
    for (const a of [0, quarter]) {
      const cut = group(wedge, radius * Math.cos(a), radius * Math.sin(a), 0);
      cut.rotation.z = a;
      ball(cut, 0xffcf86, 0, 0, 0, 0.082, 0.002, 0.082);
      ball(cut, glaze, 0, 0, 0.026, 0.078, 0.002, 0.078);
    }
    for (let j = 0; j < 11; j++) {
      const a = ((j + 0.4) * quarter) / 11,
        u = a + i * quarter;
      const r = radius + 0.049 * Math.sin(j * 4 + i);
      const h =
        0.03 +
        Math.sqrt(0.078 ** 2 - (r - radius) ** 2) +
        0.008 * Math.cos(11 * u) +
        0.005 * Math.sin(21 * u);
      shape(
        wedge,
        grain,
        [0xffefe2, 0x9ce6d5, 0xffcc38, 0xad2052][(i + j) % 4],
        Math.cos(a) * r,
        Math.sin(a) * r,
        h,
      )
        .rotateZ(j * 1.7)
        .scale.set(0.006, 0.017, 0.006);
    }
  }
}

function coldDrink(p: T.Group, kind: Drink) {
  const cup = group(p, 0, 0.048);
  cup.name = "juice-glass";
  cup.scale.set(0.9, 0.77, 0.9);
  const glass = new T.MeshPhysicalMaterial({
    color: 0xbcecff,
    transparent: true,
    opacity: 0.23,
    roughness: 0.12,
    depthWrite: false,
    clearcoat: 1,
  });
  const syrup = new T.MeshStandardMaterial({
    color: drinks[kind],
    roughness: 0.19,
    emissive: kind === "drink" ? 0x461300 : 0,
  });
  lathe(cup, glass, [
    [0, 0],
    [0.112, 0.001],
    [0.118, 0.034],
    [0.14, 0.376],
    [0.135, 0.382],
    [0.127, 0.38],
    [0.105, 0.035],
    [0, 0.034],
  ]);
  rim(cup, 0xcbe9e9, 0.135, 0.38, 0.005);
  rim(cup, 0xbfd8da, 0.112, 0.016, 0.006);
  const juice = group(cup, 0, 0.027);
  juice.name = "juice";
  lathe(juice, syrup, [
    [0, 0],
    [0.107, 0],
    [0.121, 0.301],
    [0.119, 0.314],
    [0, 0.31],
  ]);
  if (kind === "cola") {
    rim(juice, 0xdba463, 0.111, 0.313, 0.009);
    for (let i = 0; i < 42; i++) {
      const angle = i * 2.4,
        y = 0.02 + 0.29 * ((i * 0.37) % 1);
      const r = 0.107 + 0.046 * y;
      ball(
        juice,
        0xf9c679,
        r * Math.sin(angle),
        y,
        r * Math.cos(angle),
        0.0035 + 0.001 * (i % 4),
      );
    }
  }
  if (kind === "pearls") {
    for (let i = 0; i < 32; i++) {
      const a = i * 2.4;
      ball(
        juice,
        0x291419,
        0.102 * Math.sin(a),
        0.022 + 0.0028 * i,
        0.102 * Math.cos(a),
        0.019,
      );
    }
  }
  if (kind === "latte") {
    lathe(juice, china, [
      [0, 0.295],
      [0.12, 0.295],
      [0.122, 0.326],
      [0, 0.326],
    ]);
    rim(juice, 0xc7874f, 0.075, 0.326, 0.008);
  }
  const ice = group(cup);
  ice.name = "ice";
  const frost = new T.MeshPhysicalMaterial({
    color: 0xfffdec,
    transparent: true,
    opacity: 0.72,
    roughness: 0.13,
    depthWrite: false,
  });
  for (let i = 0; i < 5; i++) {
    const a = (i * circle) / 5;
    box(
      ice,
      frost,
      0.064 * Math.cos(a),
      0.31 + 0.013 * Math.sin(i * 3),
      0.064 * Math.sin(a),
      0.07,
      0.072,
      0.064,
      0.013,
    ).rotation.set(0.32, a, 0.41);
  }
  const striped =
    kind === "drink" || kind === "strawberryMilk" || kind === "cola";
  line(
    cup,
    striped ? 0xff5763 : 0x39252a,
    kind === "pearls" ? 0.024 : 0.014,
    [0, 0.031, 0],
    [0, 0.39, 0],
    [0, 0.49, -0.039],
    [0, 0.524, -0.104],
  );
  if (striped)
    for (let i = 0; i < 10; i++)
      shape(
        cup,
        new T.CylinderGeometry(0.0146, 0.0146, 0.019, 14),
        china,
        0,
        0.053 + 0.037 * i,
        0,
      );
  if (kind === "drink" || kind === "icedTea") {
    const orange = group(cup, 0.122, 0.398, 0.01);
    orange.rotation.set(-0.06, 0.09, -0.19);
    for (const [r, d, c] of [
      [0.095, 0.018, kind === "icedTea" ? 0xffda21 : 0xf07810],
      [0.087, 0.021, 0xfff6cb],
      [0.078, 0.023, kind === "icedTea" ? 0xffe873 : 0xffb022],
    ])
      shape(orange, new T.CylinderGeometry(r, r, d, 40), c).rotation.x =
        Math.PI / 2;
    for (let i = 0; i < 9; i++) {
      const a = (i * circle) / 9;
      ball(
        orange,
        0xfff6c5,
        0.037 * Math.cos(a),
        0.037 * Math.sin(a),
        0.012,
        0.042,
        0.002,
        0.002,
      ).rotation.z = a;
    }
    for (const s of [-1, 1])
      ball(
        cup,
        0x499c41,
        -0.09 + 0.036 * s,
        0.386,
        0.064,
        0.027,
        0.057,
        0.01,
      ).rotation.z = -s * 0.82;
  }
  for (let j = 1; j <= 27; j++) {
    const a = j * 2.4,
      y = 0.056 + 0.293 * ((j * 0.37) % 1),
      r = 0.119 + 0.057 * y;
    shape(cup, grain, glass, r * Math.sin(a), y, r * Math.cos(a)).scale.set(
      0.006,
      0.009,
      0.006,
    );
  }
}

const plates = new Map<Dish, T.Group>();
export function platedDish(kind: Dish) {
  let template = plates.get(kind);
  if (!template) {
    template = new T.Group();
    const plate = group(template);
    saucer(plate);
    template.name = kind;
    if (isDrink(kind)) {
      plate.scale.set(0.68, 1, 0.68);
      coldDrink(template, kind);
    } else if (isCake(kind)) layerCake(template, kind);
    else if (isFried(kind)) friedPlate(template, kind);
    else if (kind === "donut") pastry(template);
    else entree(template, kind === "chicken");
    plates.set(kind, template);
  }
  return template.clone();
}
