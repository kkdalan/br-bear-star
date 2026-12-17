import { setHands } from "../../environment/clock";
import * as T from "three";
import { ball, box, group, shape } from "../../core/shapes";

// The enamel face is painted once. The hands are separate from the dial, so
// the same watch can be reused every time the bag opens.
function dial() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 768;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(384, 384);
  const enamel = ctx.createRadialGradient(0, 0, 150, 0, 0, 384);
  enamel.addColorStop(0, "#fffbed");
  enamel.addColorStop(0.89, "#fff2cf");
  enamel.addColorStop(1, "#d3a76d");
  ctx.fillStyle = enamel;
  ctx.fillRect(-384, -384, 768, 768);
  ctx.lineCap = "round";
  for (let i = 0; i < 60; i++) {
    ctx.strokeStyle = i % 5 ? "#bf9660" : "#955228";
    ctx.lineWidth = i % 5 ? 5 : 14;
    ctx.beginPath();
    ctx.moveTo(0, -347);
    ctx.lineTo(0, i % 5 ? -336 : -313);
    ctx.stroke();
    ctx.rotate(Math.PI / 30);
  }
  ctx.fillStyle = "#57351f";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = 'bold 94px ui-rounded, "Arial Rounded MT Bold", sans-serif';
  for (const hour of [12, 3, 6, 9]) {
    const angle = (hour * Math.PI) / 6;
    ctx.fillText(
      String(hour),
      Math.sin(angle) * 248,
      -Math.cos(angle) * 248 + 6,
    );
  }
  // Little paw maker's mark below twelve.
  ctx.fillStyle = "#bd8043";
  for (const [x, y, rx, ry] of [
    [0, -102, 35, 24],
    [-36, -131, 11, 15],
    [-14, -148, 11, 16],
    [14, -148, 11, 16],
    [36, -131, 11, 15],
  ]) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, x / 82, 0, 2 * Math.PI);
    ctx.fill();
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return new T.MeshStandardMaterial({ map, roughness: 0.54 });
}

function leatherBand(root: T.Group) {
  // Turn a rounded strap profile about the wrist, then flatten the loop.
  const edge = new T.LatheGeometry(
    [
      [0.97, -0.4],
      [1.01, -0.4],
      [1.04, -0.37],
      [1.04, 0.37],
      [1.01, 0.4],
      [0.97, 0.4],
      [0.95, 0.37],
      [0.95, -0.37],
      [0.97, -0.4],
    ].map(([r, y]) => new T.Vector2(r, y)),
    96,
  ).rotateZ(Math.PI / 2);
  edge.scale(1, 1.19, 0.77);
  shape(root, edge, 0x30857d);
  const thread = new T.LineDashedMaterial({
    color: 0xffdfa4,
    dashSize: 0.044,
    gapSize: 0.038,
  });
  for (const side of [-1, 1]) {
    const seam = new T.Line(
      new T.BufferGeometry().setFromPoints(
        Array.from({ length: 145 }, (_, i) => {
          const a = (Math.PI * i) / 72;
          return new T.Vector3(
            side * 0.32,
            1.245 * Math.sin(a),
            0.807 * Math.cos(a),
          );
        }),
      ),
      thread,
    );
    seam.computeLineDistances();
    root.add(seam);
    box(root, 0xc78738, side * 0.42, 0, -0.78, 0.067, 0.45, 0.13, 0.031);
    box(root, 0xefb35d, 0, side * 0.211, -0.79, 0.89, 0.068, 0.12, 0.03);
  }
  box(root, 0xf6ca75, 0, 0, -0.84, 0.066, 0.46, 0.055, 0.024);
  for (let i = 0; i < 3; i++) {
    const a = 0.34 + i * 0.16;
    ball(
      root,
      0x16534f,
      0,
      1.24 * Math.sin(a),
      -0.802 * Math.cos(a),
      0.042,
      0.042,
      0.019,
    ).rotation.x = a;
  }
}

export function bearWatch() {
  const root = new T.Group();
  root.position.y = 1.28;
  root.rotation.x = -0.13;
  leatherBand(root);
  const face = group(root, 0, 0, 0.76);
  const gold = new T.MeshStandardMaterial({
    color: 0xf4b957,
    roughness: 0.27,
    metalness: 0.3,
  });
  const bronze = new T.MeshStandardMaterial({
    color: 0xb46b2e,
    roughness: 0.32,
    metalness: 0.26,
  });
  for (const side of [-1, 1]) {
    // Curved lugs fasten the strap, with two little bear ears on the bezel.
    box(
      face,
      bronze,
      0,
      side * 0.73,
      -0.135,
      0.97,
      0.235,
      0.214,
      0.075,
    ).rotation.x = -side * 0.5;
    box(
      face,
      gold,
      0,
      side * 0.793,
      -0.082,
      0.835,
      0.108,
      0.12,
      0.04,
    ).rotation.x = -side * 0.5;
    ball(face, gold, 0.602 * side, 0.621, 0.022, 0.204, 0.204, 0.129);
    ball(face, bronze, 0.602 * side, 0.621, 0.114, 0.145, 0.145, 0.059);
  }
  const casing = new T.CylinderGeometry(0.851, 0.835, 0.236, 96).rotateX(
    Math.PI / 2,
  );
  shape(face, casing, bronze);
  shape(face, new T.TorusGeometry(0.78, 0.085, 16, 96), gold, 0, 0, 0.115);
  shape(face, new T.TorusGeometry(0.715, 0.021, 12, 96), bronze, 0, 0, 0.145);
  shape(face, new T.CircleGeometry(0.72, 96), dial(), 0, 0, 0.141);
  shape(
    face,
    new T.CylinderGeometry(0.1, 0.1, 0.146, 32),
    gold,
    0.901,
    0,
    0,
  ).rotation.z = Math.PI / 2;
  for (let i = 0; i < 3; i++)
    shape(
      face,
      new T.TorusGeometry(0.099, 0.009, 6, 32),
      bronze,
      0.872 + 0.034 * i,
      0,
      0,
    ).rotation.y = Math.PI / 2;
  const hour = group(face, 0, 0, 0.169),
    minute = group(face, 0, 0, 0.203);
  box(hour, 0x254344, 0, 0.124, 0, 0.072, 0.449, 0.034, 0.017);
  box(minute, 0xd35a37, 0, 0.204, 0, 0.047, 0.589, 0.027, 0.013);
  ball(face, gold, 0, 0, 0.223, 0.071, 0.071, 0.036);
  ball(face, 0x683821, 0, 0, 0.252, 0.032, 0.032, 0.014);
  return {
    root,
    setTime(minutes: number) {
      setHands(hour, minute, minutes);
    },
  };
}
