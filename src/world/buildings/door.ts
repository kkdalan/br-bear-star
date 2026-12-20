import {
  CanvasTexture,
  Group,
  MathUtils,
  MeshBasicMaterial,
  PlaneGeometry,
  SRGBColorSpace,
} from "three";
import { shape } from "../../core/shapes";
import { Bricks, brass, lantern, milk, sides, walnut, pi } from "./kit";
import { opening } from "./plan";
import type { Style } from "./styles";

// A shop name high above the canopy is invisible at street level.
// Hang a second, illuminated enamel sign just above the plushes' ears.
function enamel(
  parent: Group,
  label: string,
  s: Style,
  inside: boolean,
  name: string,
) {
  const canvas = document.createElement("canvas");
  canvas.width = 544;
  canvas.height = 232;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#663714";
  c.beginPath();
  c.roundRect(0, 3, 544, 228, 40);
  c.fill();
  const rim = c.createLinearGradient(0, 0, 0, 223);
  rim.addColorStop(0, "#fff4aa");
  rim.addColorStop(0.49, "#ffb832");
  rim.addColorStop(1, "#de8427");
  c.fillStyle = rim;
  c.beginPath();
  c.roundRect(3, 0, 538, 221, 38);
  c.fill();
  c.fillStyle = "#fff6db";
  c.beginPath();
  c.roundRect(16, 13, 512, 194, 28);
  c.fill();
  const ink = "#" + s.sash.toString(16).padStart(6, "0");
  c.strokeStyle = ink;
  c.lineWidth = 4;
  c.beginPath();
  c.roundRect(24, 21, 496, 178, 22);
  c.stroke();
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = ink;
  c.font = '900 101px "PingFang TC",system-ui,sans-serif';
  c.fillText(inside ? "出口" : label, 272, 84, 396);
  c.font = "bold 45px Georgia,serif";
  c.fillText(inside ? "E X I T" : name, 272, 166, 420);
  for (const i of sides) {
    c.fillStyle = "#df8b21";
    if (inside) c.fillRect(272 + i * 150 - 47, 163, 94, 5);
    c.save();
    c.translate(272 + i * 216, 91);
    c.rotate(pi / 4);
    c.fillRect(-10, -10, 20, 20);
    c.restore();
  }
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  const sign = shape(
    parent,
    new PlaneGeometry(inside ? 1.35 : 1.92, inside ? 0.576 : 0.757),
    new MeshBasicMaterial({ map, transparent: true, alphaTest: 0.45 }),
    0,
    2.755,
    0.245,
  );
  sign.name = inside ? "shop-exit" : "shop-entrance";
  sign.castShadow = false;
}

// Work in metres so the panels, handles and rug match the collision opening.
export function shopDoor(
  b: Bricks,
  group: Group,
  s: Style,
  label: string,
  inside = false,
  name = "",
) {
  const w = opening / 2;
  const hinges: Group[] = [];
  for (const side of sides) {
    if (!inside) {
      const hinge = b.at(side * w, 0, 0).mount(group);
      hinge.name = side < 0 ? "door-left" : "door-right";
      hinges.push(hinge);
      const panel = new Bricks();
      panel.box(walnut, (-side * w) / 2, 1.767, 0, w - 0.025, 3.39, 0.1);
      for (const face of sides) {
        const leaf = panel
          .at((-side * w) / 2, 0, 0.038 * face, face < 0 ? pi : 0)
          .stretch(1, 1, 0.57);
        const edge = side * face;
        leaf.box(s.trim, 0, 1.77, 0, w - 0.023, 3.37, 0.08);
        leaf.box(brass, 0, 2.24, 0.05, w - 0.18, 2.33, 0.052);
        leaf.box(walnut, 0, 2.24, 0.076, w - 0.221, 2.277, 0.046);
        leaf.glass(0x44727b, 0, 2.24, 0.105, w - 0.318, 2.178);
        leaf.box(milk, 0, 3.04, 0.149, w - 0.3, 0.06, 0.047);
        leaf.box(milk, 0, 3.202, 0.149, 0.047, 0.304, 0.047);
        leaf.box(brass, 0, 0.627, 0.067, w - 0.206, 0.706, 0.045);
        leaf.box(s.sash, 0, 0.627, 0.096, w - 0.27, 0.636, 0.044);
        leaf.box(s.trim, 0, 0.627, 0.117, w - 0.41, 0.516, 0.051);
        leaf.box(brass, 0, 0.134, 0.075, w - 0.08, 0.112, 0.086);
        const pull = leaf.at(edge * (-w / 2 + 0.173), 1.567, 0.166);
        pull.box(walnut, 0, 0, 0, 0.162, 0.69, 0.065);
        for (const y of [-0.259, 0.259])
          pull.disc(brass, 0, y, 0.087, 0.086, 0.178);
        pull.post(0xffc154, 0, 0, 0.195, 0.058, 0.673);
        for (const y of [-0.313, 0.313])
          pull.dome(0xffdf86, 0, y, 0.195, 0.072);
      }
      panel.finish(hinge);
    }
    const jamb = b.at(side * (w + 0.006), 0, 0.104);
    jamb.box(milk, 0, 1.794, 0, 0.17, 3.535, 0.159);
    jamb.box(brass, -side * 0.064, 1.795, 0.098, 0.038, 3.504, 0.039);
    jamb.box(s.sash, 0, 0.308, 0.038, 0.25, 0.595, 0.209);
    jamb.box(brass, 0, 0.643, 0.057, 0.272, 0.076, 0.235);
    for (const y of [1, 1.89, 2.75])
      jamb.part(lantern, 0xffdc86, 0, y, 0.1, 0.029, 0.053, 0.029);
    b.at(side * 0.26, 3.205, 0.215, 0, side * 0.59).box(
      brass,
      0,
      0,
      0,
      0.026,
      0.472,
      0.018,
    );
  }
  b.box(milk, 0, 3.531, 0.116, opening + 0.19, 0.16, 0.175);
  b.disc(brass, 0, 3.406, 0.203, 0.069, 0.102);
  enamel(b.mount(group), label, s, inside, name);
  return swingDoor(hinges);
}
export function swingDoor(hinges: Group[]) {
  // Capture the approach side only once. A reversal on the mat must never
  // swing the handles back through the character. Distance provides clearance
  // even during a dash, while the timed easing handles a slow approach.
  let progress = 0,
    direction = 0,
    linger = 0;
  return (x: number, z: number, y: number, dt: number) => {
    const distance = Math.abs(z);
    const approaching = y < 3.58 && Math.abs(x) < 1.16 && distance < 2.19;
    const inSwing = y < 3.58 && Math.abs(x) < 1.93 && distance < 2.24;
    if (approaching && !direction) direction = z < 0 ? -1 : 1;
    if (!direction) return false;
    if (approaching || inSwing) linger = 0.21;
    else linger = Math.max(0, linger - dt);
    if (linger > 0) {
      const clearance = 1 - MathUtils.smoothstep(distance, 0.95, 2.19);
      progress = Math.min(1, Math.max(progress + dt / 0.39, clearance));
    } else progress = Math.max(0, progress - dt / 0.54);
    const angle =
      direction *
      (direction > 0 ? 2.89 : pi / 2) *
      MathUtils.smoothstep(progress, 0, 1);
    hinges[0].rotation.y = angle;
    hinges[1].rotation.y = -angle;
    if (!progress) direction = 0;
    return progress > 0;
  };
}
export function mat(b: Bricks) {
  const w = opening * 0.89;
  b.box(0x842839, 0, 0, 0, w, 0.028, 1.49);
  b.box(0xffce6f, 0, 0.016, 0, w - 0.087, 0.008, 1.401);
  b.box(0xbd3743, 0, 0.022, 0, w - 0.152, 0.009, 1.327);
  for (const i of sides) {
    b.box(0xffd981, i * (w / 2 - 0.144), 0.029, 0, 0.019, 0.007, 1.207);
    for (const j of sides)
      b.at(i * (w / 2 - 0.145), 0.032, j * 0.574, pi / 4).box(
        0xffd681,
        0,
        0,
        0,
        0.088,
        0.008,
        0.088,
      );
  }
  b.dome(0xffd981, 0, 0.031, 0.123, 0.193, 0.009, 0.147);
  for (const i of sides)
    for (const j of [0, 1])
      b.dome(
        0xffd981,
        i * (0.094 + j * 0.14),
        0.032,
        -0.151 + j * 0.122,
        0.065,
        0.009,
        0.085,
      );
}
