import * as T from "three";
import { group, shape, box, ball } from "../../../core/shapes";
import { quilt } from "../../buildings/bed";
import { Bricks } from "../../buildings/kit";

export const beds = [0, -2.65, 2.65];
export const sill = 5.75;
const timber = 0x492317,
  cedar = 0x844429,
  trim = 0xc29454;

// Herringbone rushes, a folded indigo binding and a strip of brocade at each edge.
function rushes() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#9c8151";
  c.fillRect(0, 0, 512, 1024);
  for (let y = 0; y < 1024; y += 4)
    for (let j = -1; j < 16; j++) {
      const x = 32 * j + (y % 8 ? 16 : 0);
      c.fillStyle =
        "hsl(" +
        (47 + 4 * Math.sin(j * 17 + y)) +
        " 38% " +
        (62 + Math.sin(j + y * 124.7) * 6) +
        "%)";
      c.fillRect(x, y, 32, 3);
      c.fillStyle = "#fff3b66b";
      c.fillRect(x + 1, y, 30, 1);
      c.fillStyle = "#644b292b";
      c.fillRect(x + 28, y, 4, 4);
    }
  for (const x of [0, 490]) {
    c.fillStyle = "#193537";
    c.fillRect(x, 0, 22, 1024);
    c.strokeStyle = "#c9b476";
    c.strokeRect(x + 2, 0, 18, 1024);
    for (let y = 0; y < 1024; y += 16) {
      c.beginPath();
      c.moveTo(x + 11, y);
      c.lineTo(x + 18, y + 8);
      c.lineTo(x + 11, y + 16);
      c.lineTo(x + 4, y + 8);
      c.closePath();
      c.stroke();
    }
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  return new T.MeshStandardMaterial({
    map,
    roughness: 0.93,
    bumpMap: map,
    bumpScale: 0.014,
  });
}

export function guestRoom(owners: string[]) {
  const scene = new T.Scene(),
    house = group(scene),
    b = new Bricks();
  scene.background = new T.Color(0x13223d);
  scene.fog = new T.FogExp2(0x193363, 0.022);
  const mat = rushes();
  const floor = new T.InstancedMesh(new T.PlaneGeometry(1.49, 2.99), mat, 40);
  const tile = new T.Object3D();
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 10; i++) {
      tile.position.set(1.5 * i - 6.75, 0, 3 * j - 4.5);
      tile.rotation.x = -Math.PI / 2;
      tile.updateMatrix();
      floor.setMatrixAt(j * 10 + i, tile.matrix);
      floor.setColorAt(
        j * 10 + i,
        new T.Color().setScalar(0.95 - 0.09 * Math.sin(i + j)),
      );
    }
  floor.name = "聽楓宿・榻榻米";
  floor.receiveShadow = true;
  scene.add(floor);
  b.box(timber, 0, -0.15, 0, 15.4, 0.28, 12.2);
  // Shoji wall bays, sliding panels and carved transoms
  const paper = new T.MeshStandardMaterial({
    color: 0xece6cf,
    emissive: 0x516b8d,
    emissiveIntensity: 0.66,
  });
  const sheet = new T.PlaneGeometry(2.94, 3.4);
  const panels: { door: T.Group; side: number; start: number }[] = [];
  function screen(x: number, z: number, yaw: number, slide = 0) {
    const casing = b.at(x, 0, z, yaw);
    const runner = casing.mount(house);
    const door = group(runner);
    const frame = new Bricks();
    shape(door, sheet, paper, 0, 2.36, 0);
    if (slide) {
      panels.push({
        door,
        side: slide,
        start: x > 7 && z < 0 ? 2.57 : 3 + Math.abs(x + z) * 0.083,
      });
      casing.box(0x120f19, 0, 1.97, -3.8, 5.95, 4.51, 0.22);
      casing.box(0x42261c, 0, -0.08, -2.01, 3.16, 0.14, 4.18);
    }
    frame.box(cedar, 0, 0.36, 0, 3, 0.72, 0.12);
    casing.box(timber, 0, 4.66, 0, 3, 1.24, 0.18);
    for (const s of [-1, 1]) {
      frame.box(timber, s * 1.45, 2.55, 0.08, 0.12, 5.1, 0.18);
      frame.box(trim, s * 1.36, 2.34, 0.11, 0.02, 3.3, 0.035);
    }
    for (let i = -3; i <= 3; i++)
      frame.box(cedar, i * 0.35, 2.36, 0.048, 0.032, 3.34, 0.05);
    for (let i = 0; i <= 8; i++)
      frame.box(
        i === 0 || i === 8 ? timber : cedar,
        0,
        0.69 + i * 0.42,
        0.076,
        3,
        i === 0 || i === 8 ? 0.12 : 0.038,
        0.095,
      );
    for (let i = -3; i <= 3; i++)
      casing
        .at(i * 0.399, 4.51, 0.1, 0, Math.PI / 4)
        .box(cedar, 0, 0, 0, 0.245, 0.245, 0.07);
    frame.box(trim, 0, 0.54, 0.08, 3, 0.035, 0.04);
    frame.finish(door);
  }
  for (const s of [-1, 1]) {
    for (let j = -2; j <= 2; j++) {
      if (s === 1 && j === 0) continue;
      screen(
        3 * j,
        6 * s,
        s === 1 ? Math.PI : 0,
        s === -1 && Math.abs(j) === 1
          ? j
          : s === 1 && Math.abs(j) === 2
            ? Math.sign(j)
            : 0,
      );
    }
    for (let j = 0; j < 4; j++)
      screen(
        s * 7.5,
        j * 3 - 4.5,
        (-s * Math.PI) / 2,
        j === 1 ? -s : j === 2 ? s : 0,
      );
    // Parted indigo noren curtains with gold tasselled hems.
    b.box(timber, s * 1.56, 2, 5.8, 0.18, 4.2, 0.26);
    b.box(0x243350, s * 0.76, 3.57, 5.77, 1.46, 1.18, 0.055);
    b.box(trim, s * 0.76, 3.04, 5.73, 1.46, 0.04, 0.05);
    b.box(cedar, s * 1.8, 1.59, 10, 0.23, 3.5, 0.24);
    b.box(0xa3341e, s * 1.8, 2.12, 10, 0.25, 3, 0.26);
    b.box(timber, s * 1.8, 0.47, 10, 0.33, 1, 0.33);
  }
  b.box(timber, 0, 3.84, 10, 5.77, 0.22, 0.56);
  b.box(0x942517, 0, 3.6, 10, 5.47, 0.25, 0.43);
  b.box(0xb2391d, 0, 2.96, 10, 4.7, 0.16, 0.28);
  b.box(timber, 0, 3.27, 10, 0.51, 0.61, 0.26);
  b.box(cedar, 0, -0.018, 5.9, 3, 0.075, 0.29);
  for (let j = 0; j < 7; j++)
    b.box(0x77767c, 0, -0.09 - j * 0.07, 6.56 + j * 1.22, 3.6, 0.16, 1.17);
  // The veranda leads to a pair of stone lanterns and a moonlit gravel path.
  b.box(0x31353c, 0, -0.75, 11, 22, 0.23, 12);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 8; j++) {
      b.box(timber, 9.64 * s, -0.092, j * 1.6 - 5.6, 4.28, 0.167, 1.58);
      b.box(timber, (j - 3.5) * 1.9, -0.092, s * 8, 1.88, 0.167, 4);
    }
    for (let i = 0; i < 7; i++) {
      b.box(0x592e21, 11 * s, 1.94, 1.58 * i - 4.72, 0.116, 3.9, 0.106);
      b.box(0x522a21, 1.67 * i - 5, 1.94, 9.47 * s, 0.118, 3.9, 0.124);
    }
    for (let i = 0; i < 3; i++) {
      const x = s * (1.95 + 0.19 * i),
        z = 8.27 + 2.94 * i;
      b.post(0x5e6164, x, 0.07, z, 0.15, 1.26);
      b.box(0x96908a, x, 0.64, z, 0.78, 0.12, 0.78);
      b.spire(0x57545c, x, 1.37, z, 0.67, 0.35);
      b.dome(0x6d6862, x, 1.6, z, 0.113);
      for (const dx of [-0.24, 0.24])
        for (const dz of [-0.24, 0.24])
          b.box(0x544049, x + dx, 0.95, z + dz, 0.053, 0.57, 0.05);
    }
  }
  // A recessed alcove with the evening sun and maple leaves on a silk hanging.
  b.box(timber, 0, 2.44, -5.71, 3.12, 4.95, 0.1);
  b.box(0xe2c188, 0, 2.49, -5.63, 1.94, 3.68, 0.066);
  b.dome(0xb64027, 0, 2.9, -5.56, 0.54, 0.54, 0.036);
  for (const y of [0.65, 4.33]) b.box(trim, 0, y, -5.58, 2.08, 0.08, 0.12);
  for (let i = 0; i < 10; i++) {
    const branch = b.at(
      0.65 * Math.cos(i * 3.53),
      1.09 + 0.293 * i,
      -5.49,
      0,
      i,
    );
    for (let j = -3; j <= 3; j++)
      branch
        .at(0, 0, 0, 0, j * 0.56)
        .dome(
          i % 2 ? 0x91231b : 0x73171e,
          0,
          0.095,
          0,
          0.033,
          0.123 - 0.012 * Math.abs(j),
          0.018,
        );
  }
  const covers = beds.map((x, i) => {
    const bed = b.at(x, -0.4, -1.4);
    bed.box(timber, 0, 0.49, 0, 2.39, 0.18, 3.28);
    box(house, 0xf0d9b1, x, 0.246, -1.4, 2.33, 0.23, 3.17, 0.102);
    ball(house, 0xffebcc, x, 0.42, -2.36, 0.85, 0.19, 0.51);
    return quilt(bed, house, owners[i] as Parameters<typeof quilt>[2]);
  });
  const book = b.at(3.43, 0, -3.48, 0.46);
  for (const s of [-1, 1]) {
    const page = book.at(0.21 * s, 0.092, 0, 0, 0.11 * s);
    page.box(0x1b3c4a, 0, -0.061, 0, 0.45, 0.055, 0.63);
    page.box(0xf8e1b2, 0, 0, 0, 0.42, 0.082, 0.59);
    for (let j = 0; j < 9; j++)
      page.box(timber, 0, 0.043, j * 0.052 - 0.22, 0.33, 0.004, 0.009);
  }
  const lamps: T.PointLight[] = [];
  const silk = new T.MeshStandardMaterial({
    color: 0xffb148,
    emissive: 0xff9632,
    emissiveIntensity: 1.6,
  });
  const lantern = new T.BoxGeometry(0.44, 0.48, 0.44);
  for (const s of [-1, 1])
    for (let i = 0; i < 3; i++) {
      shape(
        house,
        lantern,
        silk,
        s * (1.95 + 0.19 * i),
        0.95,
        8.27 + 2.94 * i,
      ).castShadow = false;
    }
  const shade = new T.BoxGeometry(0.61, 0.98, 0.61);
  for (const s of [-1, 1])
    for (const z of [-4.58, 4.94]) {
      const x = s * (z < 0 ? 4.42 : 2.14);
      shape(house, shade, silk, x, 0.79, z).castShadow = false;
      for (const h of [0.16, 0.28, 1.31])
        b.box(timber, x, h, z, 0.76, 0.091, 0.76);
      for (let j = 0; j < 4; j++)
        b.box(
          timber,
          x + (j % 2 ? 1 : -1) * 0.308,
          0.8,
          z + (j < 2 ? 1 : -1) * 0.31,
          0.048,
          1.11,
          0.048,
        );
      for (let j = 0; j < 6; j++)
        b.box(cedar, x, 0.36 + 0.16 * j, z, 0.638, 0.016, 0.638);
      const light = new T.PointLight(0xffa44c, 10, 8);
      light.position.set(x, 1.22, z);
      scene.add(light);
      lamps.push(light);
    }
  b.finish(house);
  const moon = new T.DirectionalLight(0xbad8ff, 1.85);
  moon.position.set(3, 7, 5);
  moon.castShadow = true;
  Object.assign(moon.shadow.camera, {
    left: -10,
    right: 10,
    top: 10,
    bottom: -10,
    near: 0.1,
    far: 30,
  });
  moon.shadow.mapSize.set(1024, 1024);
  moon.shadow.normalBias = 0.018;
  const fill = new T.HemisphereLight(0xd4e3ff, 0xc69375, 1.29);
  scene.add(moon, fill);
  return {
    scene,
    update(t: number) {
      const dusk = T.MathUtils.smoothstep(t, 1.4, 2.91);
      moon.intensity = 1.85 - 0.54 * dusk;
      fill.intensity = 1.29 - 0.27 * dusk;
      paper.emissiveIntensity = 0.66 - 0.39 * dusk;
      lamps.forEach(
        (l, i) =>
          (l.intensity =
            (16 - 10 * T.MathUtils.smoothstep(t, 1.5, 2.91)) *
            (1 + 0.052 * Math.cos(6 * t + i))),
      );
      for (const { door, side, start } of panels) {
        const w = T.MathUtils.smoothstep(t, start, start + 0.94);
        door.position.set(2.89 * w * side, 0, -0.22 * Math.min(w * 12, 1));
      }
      covers.forEach((c, i) => {
        const lean = sleepLean(t, i);
        c.morphTargetInfluences![0] = lean;
        c.morphTargetInfluences![1] = 1 - lean;
      });
    },
    dispose() {
      moon.shadow.dispose();
      floor.dispose();
      floor.geometry.dispose();
      mat.map!.dispose();
      mat.dispose();
      sheet.dispose();
      paper.dispose();
      silk.dispose();
      lantern.dispose();
      shade.dispose();
      house.traverse((m) => {
        if (m instanceof T.InstancedMesh) m.dispose();
      });
      for (const c of covers) {
        c.geometry.dispose();
        c.material.map!.dispose();
        c.material.dispose();
      }
    },
  };
}
export const wakeAt = (bed: number) => 8.4 + [0.39, 0, 0.87][bed];
export const standAt = (bed: number) => 13.74 + bed * 0.22;
export const wakeEnd = 16.3;
export function sleepLean(t: number, i: number) {
  const start = [-2.4, -0.81, -0.33][i];
  return (
    T.MathUtils.smoothstep(t, start, start + 1.42) *
    (1 - T.MathUtils.smoothstep(t, wakeAt(i), wakeAt(i) + 0.82))
  );
}
