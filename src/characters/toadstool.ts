import * as T from "three";
import { ball, group, lathe, shape } from "../core/shapes";
import { polish } from "./textiles";

// The pattern wraps in longitude. Flowers widen towards the crown to counter UV compression.
function capFabric() {
  const canvas = document.createElement("canvas");
  canvas.width = 1536;
  canvas.height = 512;
  const c = canvas.getContext("2d")!,
    tau = Math.PI * 2;
  const bg = c.createLinearGradient(0, 0, 0, 512);
  for (const [stop, color] of [
    [0, "#ff9750"],
    [0.21, "#ff4552"],
    [0.58, "#e61568"],
    [0.92, "#8429ac"],
    [1, "#452166"],
  ] as const)
    bg.addColorStop(stop, color);
  c.fillStyle = bg;
  c.fillRect(0, 0, 1536, 512);
  function oval(x: number, y: number, w: number, h: number, color: string) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, tau);
    c.fill();
  }
  for (let i = 0; i < 16; i++) {
    const x = i * 96 + 48;
    for (const [y, amp, color, w] of [
      [452, 12, "#ffb146", 18],
      [452, 12, "#fff5ac", 6],
      [477, 8, "#57f0cd", 8],
    ] as const) {
      c.strokeStyle = color;
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(x - 48, y);
      c.bezierCurveTo(x - 20, y - amp * 1.5, x + 20, y - amp * 1.5, x + 48, y);
      c.stroke();
    }
    oval(x, 398, 9, 10, "#ffdb78");
    oval(x, 396, 4, 5, "#ffffcf");
    if (i % 2) {
      oval(x, 303, 40, 55, "#98104f");
      oval(x, 299, 37, 52, "#ffce60");
      oval(x, 295, 25, 37, "#ff603e");
      oval(x, 290, 14, 22, "#fffbb2");
      oval(x, 204, 10, 16, "#fffde7");
    } else {
      c.save();
      c.translate(x, 283);
      c.scale(0.94, 1.21);
      for (let j = 0; j < 6; j++) {
        c.rotate(tau / 6);
        oval(0, -49, 23, 36, "#882375");
        oval(0, -49, 20, 32, "#ffffcb");
        oval(0, -50, 14, 26, "#36ead9");
        oval(0, -43, 9, 16, "#16a2bd");
      }
      oval(0, 0, 24, 24, "#ffaa29");
      oval(-3, -3, 17, 17, "#fff568");
      oval(-7, -8, 7, 6, "#fffde7");
      c.restore();
    }
    if (i % 4 === 1) {
      oval(x, 115, 93, 47, "#ffa344");
      oval(x, 109, 81, 40, "#fff4b9");
      oval(x, 100, 51, 25, "#ff74a2");
    }
    oval(x, 171, 10, 9, "#fffeca");
  }
  // A mottled cuticle catches light between the raised cap markings.
  for (let i = 0; i < 27000; i++) {
    const x = (i * 311.3123) % 1536,
      y = (Math.sin(i * 17.71) * 0.5 + 0.5) * 512;
    oval(
      x,
      y,
      0.4 + (i % 6) * 0.42,
      0.65 + (i % 3) * 0.25,
      i % 3 ? "#46112324" : "#fff5c040",
    );
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = T.RepeatWrapping;
  map.anisotropy = 4;
  return new T.MeshStandardMaterial({
    map,
    bumpMap: map,
    bumpScale: 0.015,
    roughness: 0.45,
    metalness: 0.06,
    emissive: 0xeb114e,
    emissiveIntensity: 0,
  });
}
let sharedCap: T.MeshStandardMaterial | undefined;
const domeShape = new T.SphereGeometry(1, 56, 30, 0, Math.PI * 2, 0, 1.63);
const pleatShape = new T.SphereGeometry(1, 8, 6);
export function toadstool(scene: T.Scene) {
  const root = group(scene),
    bounce = group(root),
    stem = group(bounce),
    hat = group(bounce, 0, 1.02, 0);
  root.name = "毒香菇";
  root.visible = false;
  const fabric = (sharedCap ??= capFabric()).clone();
  hat.scale.set(0.8, 1.16, 0.8);
  const dome = shape(hat, domeShape, fabric);
  dome.scale.set(0.91, 0.76, 0.88);
  ball(hat, 0xffc999, 0, -0.063, 0, 0.9, 0.139, 0.868);
  const edge = shape(hat, new T.TorusGeometry(0.865, 0.052, 12, 80), 0xff9260);
  edge.rotation.x = Math.PI / 2;
  edge.scale.y = 0.97;
  edge.position.y = -0.064;
  const folds = new T.InstancedMesh(
    pleatShape,
    new T.MeshStandardMaterial({ color: 0xffe4b8 }),
    32,
  );
  const gill = new T.Object3D();
  gill.scale.set(0.036, 0.048, 0.194);
  for (let i = 0; i < 32; i++) {
    const a = (i * Math.PI) / 16;
    gill.position.set(0.62 * Math.sin(a), -0.148, 0.6 * Math.cos(a));
    gill.rotation.y = a;
    gill.updateMatrix();
    folds.setMatrixAt(i, gill.matrix);
  }
  hat.add(folds);
  const body = lathe(stem, 0xffe9c6, [
    [0, 0.11],
    [0.23, 0.1],
    [0.4, 0.22],
    [0.475, 0.46],
    [0.411, 0.71],
    [0.352, 0.94],
    [0.26, 1.04],
    [0, 1.08],
  ]);
  body.scale.set(0.955, 1.095, 0.905);
  const boots: T.Mesh[] = [];
  for (const k of [-1, 1]) {
    boots.push(
      ball(
        bounce,
        polish(0x5c226a),
        0.25 * k,
        0.153,
        0.037,
        0.204,
        0.159,
        0.246,
      ),
    );
  }
  const shadow = ball(
    root,
    new T.MeshBasicMaterial({
      color: 0x2d132d,
      transparent: true,
      opacity: 0.27,
      depthWrite: false,
    }),
    0,
    0.018,
    0,
    0.65,
    0.011,
    0.51,
  );
  shadow.castShadow = false;
  const meter = group(root, 0, 2.05, 0);
  const plate = shape(
    meter,
    new T.PlaneGeometry(1.23, 0.092),
    new T.MeshBasicMaterial({ color: 0x472437 }),
    0,
    0,
    0,
  );
  const bar = shape(
    meter,
    new T.PlaneGeometry(1.18, 0.055),
    new T.MeshBasicMaterial({ color: 0xff675a }),
    0,
    0,
    0.005,
  );
  for (const piece of [bar, plate])
    piece.castShadow = piece.receiveShadow = false;
  const bits = Array.from({ length: 12 }, (_, i) =>
    shape(
      root,
      new T.OctahedronGeometry(0.083),
      new T.MeshBasicMaterial({ color: [0xffef86, 0x6dffdd, 0xff8bc2][i % 3] }),
    ),
  );
  return { root, bounce, hat, boots, shadow, meter, bar, bits, fabric };
}
