import { textures } from "../../../render/surfaces";
import { reefRocks } from "../lagoon/ledges";
import { trench } from "./profile";
import * as T from "three";
import { Bricks, pi, sides } from "../../buildings/kit";
import {
  studio,
  arch,
  blade,
  marble,
  gold,
  teal,
  crownDome,
  pearl,
  column,
  glowAt,
  stone,
} from "../../journeys/studio";
import { crossSection, streets } from "./streets";
import { tail } from "./fins";
import { shell } from "../../journeys/shells";
import { festival } from "./festival";
import { nightMarket } from "./nightMarket";
import { giantClam } from "./clam";
import { scale, px, pz, ledges, seafloor, inlet } from "./profile";
import { coralBeds } from "./index";
import type { Region } from "../types";

function rotunda(b: Bricks, r: number, h: number, tint: number) {
  b.post(teal, 0, h * 0.5 - 0.49, 0, r, h + 1);
  for (const y of [0.24, h * 0.38, h - 0.6, h - 0.31])
    b.post(y === 0.24 ? gold : marble, 0, y, 0, r * 1.08, 0.25);
  const count = r > 3 ? 14 : 10;
  for (let j = 0; j < count; j++) {
    const a = b.at(0, 0, 0, (j * 2 * pi) / count);
    const w = (pi * r) / count;
    const window = a.at(0, 0, r);
    window.box(0x1d727e, 0, h * 0.61, 0.022, 1.46 * w, h * 0.48, 0.18);
    window.glass(0x7ecdc7, 0, h * 0.591, 0.14, w * 1.1, h * 0.38);
    window.box(gold, 0, h * 0.62, 0.18, 0.077, h * 0.42, 0.075);
    window.box(gold, 0, h * 0.62, 0.18, w * 1.19, 0.066, 0.075);
    arch(window, 0, h * 0.78, 0.21, w * 0.6, gold, 0.147);
    window.box(marble, 0, h * 0.39, 0.05, w * 1.57, 0.19, 0.37);
    const pillar = a.at(0, 0, 0, pi / count).at(0, 0, r + 0.12);
    column(pillar, h - 0.53, 0.054 * r + 0.09);
  }
  crownDome(b.at(0, h + 0.13, 0), r * 1.18, tint);
}
function coral(b: Bricks, h: number, c: number, rand: () => number) {
  // Curved branches fork from the end of the parent, never separate balls.
  function branch(p: Bricks, l: number, w: number, n: number) {
    p.post(c, 0, l * 0.5, 0, w, l);
    p.dome(c, 0, l, 0, w * 1.13);
    if (!n) {
      p.stud(0xffd8a5, 0, l + w * 0.86, 0, w * 0.69, w * 0.66);
      return;
    }
    for (const s of sides)
      branch(
        p.at(0, l, 0, rand() * 1.12, s * (0.23 + rand() * 0.56)),
        l * (0.58 + 0.34 * rand()),
        w * 0.72,
        n - 1,
      );
  }
  for (const s of sides)
    branch(b.at(0, 0, 0, s * 0.5, s * 0.41), h * 0.34, h * 0.068, 3);
}
function fish(k: Bricks, tone: number) {
  k.dome(tone, 0, 0, 0, 0.67, 0.32, 0.21);
  for (const x of [-0.32, 0.21]) {
    k.dome(0x233d50, x, 0, 0, 0.13, 0.306, 0.226);
    k.dome(0xfff6d9, x, 0, 0, 0.093, 0.333, 0.232);
  }
  k.part(tail, tone, -0.54, 0, 0, 1, 1, 1);
  for (const side of sides) {
    k.dome(0x142d43, 0.437, 0.067, side * 0.156, 0.066, 0.075, 0.045);
    k.dome(marble, 0.451, 0.087, side * 0.202, 0.017);
    k.dome(tone, -0.06, -0.061, side * 0.222, 0.15, 0.066, 0.09);
  }
  k.dome(tone, -0.07, 0.256, 0, 0.24, 0.126, 0.06);
}
// Continue the original survey beyond the reef with a coarser seabed.
// The outer rings overlap the painted shore of the detailed central mesh.
export function outerSeabed(scene: T.Scene, region: Region) {
  const geo = new T.RingGeometry(region.r - 2, 1450, 512, 240);
  const vertices = geo.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i),
      z = -vertices.getY(i);
    const h = seafloor(x, z);
    vertices.setZ(i, h - 0.08);
    geo.attributes.uv.setXY(i, x / 7, z / 7);
  }
  geo.computeVertexNormals();
  const floor = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({
      map: textures.beach,
      color: 0x8cd5cf,
      roughness: 0.96,
    }),
  );
  floor.name = "outer-seabed";
  floor.rotation.x = -Math.PI / 2;
  floor.position.z = region.z;
  floor.receiveShadow = true;
  scene.add(floor);
  return floor;
}
export function pearlReef(scene: T.Scene, r: Region) {
  const {
    root,
    parts: seabed,
    height,
    rand,
    ticks,
    finish,
  } = studio(scene, r, 2851);
  const court = new T.Group(),
    b = new Bricks();
  function palace(
    name: string,
    x: number,
    z: number,
    radius: number,
    h: number,
    build: (k: Bricks, g: T.Group) => void,
  ) {
    const tower = new T.Group(),
      builder = new Bricks();
    tower.name = name;
    tower.position.set(px(x), height(px(x), pz(z)), pz(z));
    build(builder, tower);
    builder.finish(tower);
    court.add(tower);
    tower.scale.setScalar(scale);
    for (const mesh of tower.children) {
      if (mesh instanceof T.Mesh && mesh.name === "glazing") {
        const glass = mesh.material.clone() as T.MeshStandardMaterial;
        glass.emissive.setHex(0xffb445);
        glass.emissiveIntensity = 2.7;
        mesh.material = glass;
      }
    }
    glowAt(tower, 0, h * 0.57, radius * 0.62, 0xffbf6b, radius * 2.8, 0.45);
    return tower;
  }
  palace("pearl-palace", 0, -8, 5.94, 17, (k, g) => {
    rotunda(k, 4.95, 8.84, 0xfbd6df);
    const lantern = new T.PointLight(0xffb749, 158, 27);
    lantern.position.set(0, 3.9, 9.03);
    g.add(lantern);
    for (const s of sides) {
      const light = new T.PointLight(0xffb86b, 203, 32);
      light.position.set(s * 7, 5, 7.68);
      g.add(light);
    }
    for (const s of sides) {
      rotunda(k.at(3.63 * s, 0, 3.5), 1.21, 6.02, 0xffb9a3);
      for (let i = 0; i < 13; i++) {
        const a = i * 0.258;
        k.at(0, 3.5, 5.39, 0, a + 0.038).box(
          gold,
          0,
          2.99,
          0,
          0.24,
          0.31,
          0.55,
        );
      }
    }
    arch(k, 0, 3.4, 5.14, 3.28, marble, 1.02);
    shell(k.at(0, 0.8, 6.74), 3.33);
    glowAt(g, 0, 1.92, 8.1, 0xffdea8, 5, 0.99);
  });
  for (const s of sides) {
    palace("pearl-annex", s * 7, -6.1, 3.33, 12, (k) =>
      rotunda(k, 2.72, 6.1, 0x98d9df),
    );
    palace("tide-tower", s * 12.7, -9.3, 2.23, 14, (k) =>
      rotunda(k, 1.86, 8.9, 0xcebad8),
    );
    for (const z of [1.2, 6.7]) {
      const a = b
        .at(px(5 * s), height(px(5 * s), pz(z)), pz(z))
        .stretch(scale, scale, scale);
      column(a, 3.26);
      a.part(pearl, 0xffe3d8, 0, 3.54, 0, 0.53, 0.53, 0.53);
      a.post(gold, 0, 3.17, 0, 0.59, 0.16);
      glowAt(
        court,
        px(5 * s),
        height(px(5 * s), pz(z)) + px(3.67),
        pz(z),
        0xffd694,
        4.5,
        0.59,
      );
    }
    for (let i = 0; i < 1; i++) {
      const k = b
        .at(px(s * (12.9 + i * 4.4)), height(0, pz(-11.8)) - 0.3, pz(-11.8))
        .stretch(scale, scale, scale);
      column(k, 4, 0.35);
      arch(k, s * 2.2, 3.98, 0, 2.21, marble, 0.466);
    }
  }
  for (let i = 0; i < 11; i++) {
    const z = pz(0.92 + i * 0.547);
    b.box(
      i % 2 ? 0xffe8bd : marble,
      0,
      height(0, z) - 0.12,
      z,
      px(5 + i * 0.234),
      0.38,
      px(0.54),
    );
  }
  b.finish(court);
  ticks.push(giantClam(root, court), nightMarket(root), festival(root));
  const hues = [0xf8665d, 0xf88d74, 0xc568ac, 0xe54658, 0xf69ec8];
  for (const [i, [x, z]] of coralBeds.entries()) {
    const h = height(x, z);
    const group = seabed.at(x, h, z, rand() * 2 * pi);
    for (let j = 0; j < 17; j++) {
      const a = rand() * 2 * pi,
        d = rand() * 2.3;
      const t = group.at(Math.sin(a) * d, 0, Math.cos(a) * d);
      t.part(
        stone,
        j % 2 ? 0x346376 : 0x548782,
        0,
        0,
        0,
        0.35 + rand() * 0.55,
        0.49 + rand() * 0.53,
        0.62,
      );
    }
    coral(group, 0.98 + rand() * 3.3, hues[i % hues.length], rand);
    for (let j = 0; j < 8; j++)
      blade(
        group,
        1.1,
        0.21,
        0.44,
        j * 1.63,
        1.12 + rand() * 2.12,
        0.17,
        j % 2 ? 0x1a8879 : 0x39976f,
        0.17 + rand() * 0.52,
      );
    group.dome(0x96755f, -1.1, 0.24, 0.91, 0.57, 0.32, 0.49);
    for (let a = 0; a < 5; a++) {
      const sponge = group.at(
        0.43 * rand(),
        0.64,
        1.35 + rand() * 0.5,
        0,
        (rand() - 0.5) * 0.51,
      );
      sponge.post(0xe3a01b, 0, 0, 0, 0.136, 0.76);
      sponge.stud(0xffcf5f, 0, 0.369, 0, 0.142);
      sponge.stud(0xb05d15, 0, 0.43, 0, 0.09, 0.021);
    }
  }
  // Kelp and anemones fill the space between counters, leaving the lit
  // sand path clear even where neighbouring spiral streets converge.
  const vents: number[][] = [];
  for (const street of streets) {
    for (let j = 0; j < 19; j++) {
      const { x, z, u, v } = crossSection(street.id, (j + 0.25) / 19);
      const w = (j % 2 ? 1 : -1) * (3.01 + rand() * 0.42);
      const a = x + w * v,
        c = z - w * u;
      const edge = seabed.at(a, seafloor(a, c), c);
      for (let m = 0; m < 7; m++)
        blade(
          edge,
          (rand() - 0.5) * 0.54,
          0,
          (rand() - 0.5) * 0.59,
          m * 2.4,
          0.45 + rand() * 0.96,
          0.08 + 0.076 * rand(),
          m % 2 ? 0x28cba3 : 0x73ae7e,
          0.12 + rand() * 0.91,
        );
      if (j % 3 === 1) {
        vents.push([a, c]);
        for (let k = 0; k < 5; k++) {
          const anemone = edge.at(
            rand() - 0.5,
            0,
            rand() - 0.5,
            rand() * 6,
            rand() - 0.5,
          );
          anemone.dome(
            hues[(k + street.id) % 5],
            0,
            0.215,
            0,
            0.083,
            0.29,
            0.083,
          );
          anemone.dome(0xffdaa7, 0, 0.479, 0, 0.078);
        }
      }
    }
  }
  // Fish are batched by shoal, with alternating turns and buoyant movement.
  for (let i = 0; i < 27; i++) {
    const g = new T.Group(),
      k = new Bricks();
    root.add(g);
    const size = 0.45 + rand() * 0.61;
    for (let j = 0; j < 4 + (i % 4); j++)
      fish(
        k
          .at((rand() - 0.5) * 6, rand() * 2.1, (rand() - 0.5) * 4)
          .stretch(size, size, size),
        [0xfe932e, 0x4b8edf, 0xffce48][i % 3],
      );
    k.finish(g);
    ticks.push((t) => {
      const a = t * (0.109 + i * 0.006) + i * 2.4;
      const phase =
        (i * 0.61 + Math.sin(a) * 0.36 + 0.37) % (trench.length - 1);
      const k = Math.floor(phase),
        [u, v] = trench[k],
        [j, l] = trench[k + 1];
      const x = T.MathUtils.lerp(u, j, phase - k) + Math.sin(a) * 1.35,
        z = T.MathUtils.lerp(v, l, phase - k) + Math.cos(a) * 1.4;
      if (i < 15)
        g.position.set(
          x,
          seafloor(x, z) + 3.2 + (i % 4) * 1.58 + 0.37 * Math.sin(2 * a),
          z,
        );
      else {
        const r = 50 + (i % 4) * 12,
          gx = Math.sin(a) * r,
          gz = Math.cos(a) * r - 32;
        g.position.set(gx, seafloor(gx, gz) + 6 + 0.8 * Math.sin(a * 4), gz);
      }
      g.rotation.y = a;
      g.rotation.z = 0.06 * Math.sin(t * 2 + i);
    });
  }
  const bubbles = new T.InstancedMesh(
    new T.SphereGeometry(1, 9, 6),
    new T.MeshPhongMaterial({
      color: 0xd5ffff,
      specular: 0xf9ffff,
      shininess: 18,
      transparent: true,
      opacity: 0.27,
      depthWrite: false,
    }),
    780,
  );
  bubbles.frustumCulled = false;
  root.add(bubbles);
  const seeds = Array.from({ length: bubbles.count }, (_, i) => [
    ...(i < 320 ? coralBeds[i % coralBeds.length] : vents[i % vents.length]),
    rand() * 17,
    rand() * 0.091 + 0.032,
  ]);
  const dummy = new T.Object3D();
  ticks.push((t) => {
    seeds.forEach(([x, z, y, s], i) => {
      dummy.position.set(
        x + Math.sin(t + i) * 0.54,
        seafloor(x, z) + ((y + t * (s * 5 + 0.62)) % 17),
        z + 0.7 * Math.sin(i * 0.73 + t),
      );
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      bubbles.setMatrixAt(i, dummy.matrix);
    });
    bubbles.instanceMatrix.needsUpdate = true;
  });
  // The sunlit sill narrows to a blue ravine before opening onto the palace.
  ticks.push(reefRocks(root, r, ledges, height));
  return finish();
}
