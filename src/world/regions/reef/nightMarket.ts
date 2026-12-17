import * as T from "three";
import { Bricks, pi, sides, lantern } from "../../buildings/kit";
import { arch, gold, marble, blade } from "../../journeys/studio";
import { focus, viewpoint } from "../../../render/weather";
import { streets, gates } from "./streets";
import { inlet, seafloor } from "./profile";

const cloth = [0xff766d, 0x50e2cb, 0xffbd62, 0x9a99ef, 0x58b9f6, 0xff87b1];
const glaze = [0xffdfad, 0xecffed, 0x93f4ed, 0xffaf83, 0xe2c6ff, 0xc6dbff];
const wood = 0xa5674d,
  blue = 0x17455b;
type Lot = (typeof streets)[number]["lots"][number];
function villa(b: Bricks, lot: Lot) {
  const h = 4.66 + (lot.seed % 5) * 0.62;
  const tone = cloth[lot.style],
    wall = glaze[(lot.seed + 3) % 6];
  b.post(wall, 0, h / 2 - 0.54, 0, 2.04, h + 1.08);
  for (const y of [0.1, h * 0.48, h - 0.08])
    b.post(0xffead0, 0, y, 0, 2.15, 0.14);
  b.dome(tone, 0, h, 0, 2.27, 1.81, 2.27);
  b.post(gold, 0, h + 0.025, 0, 2.3, 0.16);
  b.dome(marble, 0, h + 1.86, 0, 0.27);
  for (let i = 0; i < 8; i++) {
    const q = b.at(0, 0, 0, (i * pi) / 4);
    if (i % 2 === 0) arch(q, 0, h, 0.0, 2.29, 0xffdd8e, 0.105);
    const y = h * 0.73;
    q.at(0, y, 2.025, 0, 0, pi / 2).part(
      lantern,
      0xffc57d,
      0,
      0,
      0,
      0.46,
      0.14,
      0.46,
    );
    q.hoop(gold, 0, y, 2.12, 0.49);
    q.box(marble, 0, y, 2.17, 0.053, 0.71, 0.05);
    q.box(marble, 0, y, 2.17, 0.71, 0.053, 0.05);
    if (i % 2) q.post(marble, 0, h * 0.48, 2.01, 0.103, h);
  }
  b.box(wood, 0, 0.96, 2.03, 1.16, 1.96, 0.18);
  b.fan(wood, 0, 1.93, 2.02, 0.58, 0.18);
  arch(b, 0, 1.93, 2.16, 0.64, marble, 0.14);
  b.dome(gold, 0.35, 0.96, 2.18, 0.084);
  for (const side of sides) {
    b.post(marble, side * 0.64, 0.94, 2.11, 0.077, 2.01);
    b.post(tone, side * 1.3, 0.25, 1.69, 0.33, 0.62);
    for (let j = 0; j < 4; j++)
      blade(
        b,
        side * 1.3,
        0.53,
        1.71,
        j * 1.6,
        0.71,
        0.15,
        0x42cca5,
        0.41 + j * 0.11,
      );
  }
}

function counter(b: Bricks, lot: Lot) {
  const tone = cloth[lot.style],
    other = glaze[lot.style];
  b.box(wood, 0, 0.45, 1.02, 3.36, 1.29, 0.88);
  b.box(0xffd796, 0, 1.13, 1.02, 3.6, 0.14, 1.04);
  b.box(tone, 0, 0.64, 1.476, 2.96, 0.62, 0.038);
  for (let i = -3; i <= 3; i++) {
    const a = i % 2 ? 0xfff4dc : tone;
    b.at(i * 0.52, 3.24, 0.3, 0, 0, 0.24).box(a, 0, 0, 0, 0.524, 0.13, 3.11);
    b.dome(a, i * 0.52, 2.86, 1.8, 0.264, 0.303, 0.064);
    b.box(a, i * 0.52, 2.98, 1.8, 0.52, 0.254, 0.1);
  }
  for (const s of sides) {
    for (const z of [-0.82, 1.36]) b.post(wood, s * 1.57, 1.48, z, 0.109, 3.74);
    b.post(gold, s * 1.32, 2.71, 1.46, 0.034, 0.72);
    b.part(lantern, 0xff7549, s * 1.32, 2.42, 1.46, 0.224, 0.61, 0.224);
    for (const h of [2.1, 2.72]) b.post(blue, s * 1.32, h, 1.46, 0.102, 0.1);
  }
  // Painted ceramics, fruit baskets, pearl strings and trays of skewers.
  for (let i = -1; i <= 1; i++) {
    const q = b.at(0.94 * i, 1.28, 1.06);
    q.post(0x5d4340, 0, 0, 0, 0.4, 0.15);
    if (lot.style % 3 === 0) {
      q.dome(other, 0, 0.21, 0, 0.31, 0.29, 0.31);
      q.post(other, 0, 0.49, 0, 0.13, 0.22);
      q.post(gold, 0, 0.6, 0, 0.18, 0.056);
    } else if (lot.style % 3 === 1) {
      for (const s of sides) {
        const k = q.at(0.144 * s, 0.03, 0, 0, -s * 0.21);
        k.post(0xffdfab, 0, 0.31, 0, 0.022, 0.71);
        for (let j = 0; j < 3; j++)
          k.dome(j % 2 ? 0xffa260 : marble, 0, 0.12 + j * 0.19, 0, 0.112);
      }
    } else
      for (let j = 0; j < 6; j++)
        q.dome(
          i === 0 ? 0xffc44d : other,
          0.22 * Math.sin(1.25 * j),
          j === 5 ? 0.37 : 0.17,
          0.22 * Math.cos(1.25 * j),
          0.156,
        );
  }
}
function resident(tone: number) {
  const b = new Bricks(),
    g = new T.Group();
  b.dome(tone, 0, 0, 0, 0.55, 0.53, 0.49);
  for (const side of sides) {
    b.dome(0x15172a, 0.19 * side, 0.042, 0.465, 0.069, 0.09, 0.052);
    b.dome(marble, 0.19 * side - 0.018, 0.074, 0.504, 0.022);
  }
  b.hoop(0xffaa9e, 0, -0.106, 0.512, 0.093);
  for (let j = 0; j < 8; j++) {
    const q = b.at(0, -0.3, 0, (j * pi) / 4);
    q.dome(tone, 0, -0.092, 0.297, 0.19, 0.171, 0.36);
    q.dome(0xffc7ac, 0, -0.076, 0.565, 0.109);
  }
  b.at(0, 0.41, 0, 0, 0.29).dome(marble, 0, 0, 0, 0.37, 0.17, 0.37);
  b.finish(g);
  return g;
}
function nameplate(text: string) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 144;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#144c5b";
  ctx.fillRect(0, 0, 512, 144);
  ctx.strokeStyle = "#efd398";
  ctx.lineWidth = 7;
  ctx.strokeRect(8, 8, 496, 128);
  ctx.font = 'bold 80px "PingFang TC","Microsoft JhengHei",sans-serif';
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff3d3";
  ctx.fillText(text, 256, 76, 454);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  return new T.Mesh(
    new T.PlaneGeometry(4.64, 1.31),
    new T.MeshStandardMaterial({ map: tex }),
  );
}
export function nightMarket(root: T.Group) {
  // Prefabs share geometry, instance matrices and materials. Only residents
  // and houses within the local stretch of water take part in rendering.
  const prefab = new Map<string, T.Group>();
  const models = cloth.map(resident);
  const shops: {
    house: T.Group;
    host?: T.Group;
    x: number;
    z: number;
    seed: number;
  }[] = [];
  for (const street of streets) {
    const district = new T.Group();
    root.add(district);
    district.name = "sea-street-" + (street.id + 1);
    const gate = gates[street.id];
    const entrance = new T.Group();
    entrance.position.set(gate.x, seafloor(gate.x, gate.z), gate.z);
    entrance.rotation.y = gate.theta;
    const frame = new Bricks();
    for (const s of sides) {
      frame.post(marble, s * 4.6, 1.09, 0, 0.48, 4.8);
      for (const y of [0.24, 2.95, 3.29])
        frame.post(gold, s * 4.6, y, 0, 0.59, 0.164);
    }
    arch(frame, 0, 3.45, 0, 4.58, marble, 0.93);
    arch(frame, 0, 3.42, 0.48, 4.69, gold, 0.28);
    for (let j = 0; j < 21; j++) {
      const a = (j * pi) / 20;
      frame.dome(
        j % 2 ? cloth[street.id % 6] : marble,
        Math.cos(a) * 4.63,
        3.43 + 4.63 * Math.sin(a),
        0.31,
        0.173,
      );
    }
    frame.finish(entrance);
    const sign = nameplate(street.name);
    sign.material.emissiveMap = sign.material.map;
    sign.material.emissive.setHex(0xffd19d);
    sign.material.emissiveIntensity = 0.83;
    sign.position.set(0, 6.89, 0.58);
    entrance.add(sign);
    district.add(entrance);
    for (const lot of street.lots) {
      const key =
        (lot.home ? "house" : "food") +
        lot.style +
        "-" +
        (lot.home ? lot.seed % 5 : 0);
      if (!prefab.has(key)) {
        const b = new Bricks(),
          p = new T.Group();
        if (lot.home) villa(b, lot);
        else counter(b, lot);
        b.finish(p);
        prefab.set(key, p);
      }
      const g = new T.Group();
      g.position.set(lot.x, seafloor(lot.x, lot.z), lot.z);
      g.rotation.y = lot.yaw;
      g.name = lot.home ? "reef-house" : "market-stall";
      // Mesh instances share a prototype's immutable buffers.
      for (const o of prefab.get(key)!.children) {
        const part = o as T.InstancedMesh;
        const mesh = new T.InstancedMesh(part.geometry, part.material, 0);
        mesh.instanceMatrix = part.instanceMatrix;
        mesh.instanceColor = part.instanceColor;
        mesh.count = part.count;
        mesh.receiveShadow = true;
        mesh.renderOrder = part.renderOrder;
        g.add(mesh);
      }
      const host = lot.home ? undefined : models[(lot.seed + 2) % 6].clone();
      if (host) g.add(host);
      district.add(g);
      shops.push({
        house: g,
        host,
        x: lot.x,
        z: lot.z - inlet,
        seed: lot.seed,
      });
    }
  }
  return (t: number) => {
    const eyeX = viewpoint.x,
      eyeZ = viewpoint.z;
    const rayX = focus.value.x - eyeX,
      rayZ = focus.value.z - eyeZ;
    const length2 = rayX * rayX + rayZ * rayZ;
    for (const { house, host, x, z, seed } of shops) {
      const d = Math.hypot(x - focus.value.x, z - focus.value.z);
      house.visible = d < 66;
      if (house.visible && length2 > 0.1) {
        const t = ((x - eyeX) * rayX + (z - eyeZ) * rayZ) / length2;
        const h =
          viewpoint.y +
          t * (focus.value.y + 1.36 - viewpoint.y) -
          house.position.y;
        const w = host ? 2.35 : 2.51;
        if (
          t >= -0.12 &&
          t < 1 &&
          h < (host ? 4.14 : 9.42) &&
          Math.hypot(x - eyeX - t * rayX, z - eyeZ - t * rayZ) < w + 0.82 * t
        )
          house.visible = false;
      }
      if (!house.visible || !host) continue;
      host.position.set(
        0.29 * Math.sin(t * 0.73 + seed),
        1.86 + 0.14 * Math.cos(t * 1.32 + seed),
        0.072,
      );
      host.rotation.y = Math.sin(t * 0.69 + seed) * 0.58;
      host.rotation.z = Math.cos(t * 0.96 + seed) * 0.084;
    }
  };
}
