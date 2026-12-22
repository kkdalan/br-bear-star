import { campKit, strawTarget } from "./storyCraft";
import { forestFloor } from "./forestFloor";
import { quests, trackedStage } from "./quests";
import { thornWall } from "./thornWall";
import { elderTree } from "./elderTree";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { chokePoint, hearth, undergrowth, planks, bark } from "./forestDetail";
import { sprays } from "./botany/canopy";
import { texture } from "../render/grain";
import { metal, timber } from "../items/materials";
import * as T from "three";
import { group, shape, ball, line } from "../core/shapes";
import { rose } from "../items/rose";
import { heightAt } from "./layout";
import {
  chapter,
  finished,
  firingLineZ,
  guardian,
  targetSite,
} from "./chapter";
const wood = 0x794231,
  trim = 0xffdfa0,
  teal = 0x247273,
  gold = 0xefaa37,
  red = 0xaa373b;
const finishes = new Map<number, T.Material>([
  [wood, timber(0x784532)],
  [teal, timber(0x23645c)],
  [gold, metal(0xda9b3c)],
  [
    0x75afb2,
    new T.MeshStandardMaterial({
      color: 0x607c82,
      metalness: 0.24,
      roughness: 0.15,
    }),
  ],
]);
function block(
  g: T.Object3D,
  c: number,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
) {
  if (!finishes.has(c)) finishes.set(c, texture(c, 0.8, 0.42, 0.8));
  return shape(
    g,
    new RoundedBoxGeometry(
      w,
      h,
      d,
      1,
      Math.min(0.036, w * 0.15, h * 0.15, d * 0.15),
    ),
    finishes.get(c)!,
    x,
    y,
    z,
  );
}
function label(g: T.Group, text: string, y: number, z: number, width: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 112;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#56352a";
  ctx.fillRect(0, 0, 512, 112);
  ctx.strokeStyle = "#f7bf5c";
  ctx.lineWidth = 5;
  ctx.strokeRect(7, 7, 498, 98);
  ctx.fillStyle = "#fff1c6";
  ctx.textAlign = "center";
  ctx.font = "bold 66px sans-serif";
  ctx.fillText(text, 256, 80, 470);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const m = shape(
    g,
    new T.PlaneGeometry(width, (width * 112) / 512),
    new T.MeshBasicMaterial({ map, side: T.DoubleSide }),
    0,
    y,
    z,
  );
  m.castShadow = false;
}
function school(g: T.Group) {
  block(g, wood, 0, 0.1, 0, 9, 0.48, 5.8);
  block(g, 0xffedc6, 0, 1.97, 0, 8.7, 3.5, 5.5);
  for (let i = 0; i < 4; i++)
    block(g, 0xdcb683, 0, 0.29 - i * 0.09, 2.91 + 0.21 * i, 2.8, 0.13, 0.43);
  for (const s of [-1, 1]) {
    for (const z of [-1.74, 0, 1.74]) {
      block(g, wood, s * 4.37, 2, z, 0.17, 1.92, 1.37);
      block(g, 0x75afb2, s * 4.47, 2, z, 0.052, 1.71, 1.16);
      block(g, wood, s * 4.51, 2, z, 0.063, 1.74, 0.064);
      block(g, wood, s * 4.51, 2, z, 0.063, 0.064, 1.19);
      block(g, wood, s * 4.48, 1.02, z, 0.3, 0.11, 1.5);
    }
    for (const x of [1.16, 4.26])
      block(g, wood, s * x, 1.9, 2.78, 0.19, 3.6, 0.24);
    block(g, teal, s * 0.48, 1.48, 2.8, 0.93, 2.45, 0.15);
    for (const y of [0.76, 1.96]) {
      block(g, wood, s * 0.49, y, 2.883, 0.73, 0.86, 0.057);
      block(g, teal, s * 0.49, y, 2.913, 0.64, 0.77, 0.035);
      block(g, gold, s * 0.87, y, 2.924, 0.19, 0.064, 0.053);
    }
    ball(g, gold, s * 0.21, 1.35, 2.92, 0.085);
    for (const x of [1.95, 3.39]) {
      block(g, wood, x * s, 2, 2.8, 1.24, 1.84, 0.16);
      block(g, 0x75afb2, x * s, 2, 2.9, 1.09, 1.66, 0.08);
      block(g, trim, x * s, 2, 2.95, 0.06, 1.67, 0.06);
      block(g, trim, x * s, 2.17, 2.96, 1.1, 0.07, 0.05);
      block(g, wood, x * s, 1.08, 3, 1.43, 0.24, 0.43);
      for (let j = -2; j <= 2; j++)
        rose(
          g,
          x * s + j * 0.24,
          1.269 + 0.034 * Math.cos(j * 3),
          3.08,
          0.118,
        ).rotation.x = -0.45;
    }
    for (let i = 0; i < 8; i++)
      block(
        g,
        i % 2 ? 0xab4236 : 0xbd493c,
        0,
        5.14 - 0.19 * i,
        s * (0.2 + 0.42 * i),
        9.7,
        0.17,
        0.56,
      ).rotation.x = s * 0.42;
    // Raised clay ridges follow the pitch of each slope.
    for (let j = -15; j <= 15; j++) {
      const ridge = shape(
        g,
        new T.CylinderGeometry(0.058, 0.068, 3.72, 8),
        finishes.get(0xab4236)!,
        j * 0.31,
        4.62,
        s * 1.66,
      );
      ridge.rotation.x = -s * 1.15;
    }
    for (let i = 0; i < 5; i++)
      block(g, wood, s * 4.38, 2.23, -2.5 + i * 1.25, 0.18, 2.9, 0.16);
    for (const x of [-0.65, 0.65])
      block(g, wood, x, 5.42, s * 0.63, 0.14, 1.84, 0.14);
  }
  for (let j = 0; j < 7; j++)
    block(g, trim, 0, 3.8 + j * 0.18, 0, 8.66, 0.2, 5.58 - j * 0.82);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      block(g, wood, side * 0.5, 1 + i * 1.04, 2.89, 0.72, 0.8, 0.05);
      block(g, teal, side * 0.5, 1 + i * 1.04, 2.93, 0.64, 0.72, 0.06);
    }
    block(g, wood, side * 3.08, 2.97, 3.05, 0.12, 0.49, 0.34);
    shape(
      g,
      new T.CylinderGeometry(0.16, 0.12, 0.32, 8),
      gold,
      side * 3.08,
      2.76,
      3.22,
    );
  }
  block(g, wood, 0, 3.65, 0, 9.45, 0.28, 6.5);
  block(g, trim, 0, 5, 0, 1.68, 0.23, 1.68);
  shape(g, new T.CylinderGeometry(0.22, 0.52, 0.8, 24), gold, 0, 5.76);
  ball(g, 0x955124, 0, 5.3, 0, 0.13);
  shape(g, new T.ConeGeometry(1.48, 1.32, 4), teal, 0, 6.92).rotation.y =
    Math.PI / 4;
  ball(g, gold, 0, 7.66, 0, 0.15);
  label(g, "蜜灣學校", 3.22, 3.12, 2.9);
}
export function trailArt(scene: T.Scene, scenery: T.Object3D[]) {
  const understorey = forestFloor(scene);
  const sites: T.Group[] = [];
  function site(name: string, x: number, z: number, atlas?: string) {
    const g = group(scene, x, heightAt(x, z), z);
    g.name = name;
    if (atlas) g.userData.atlas = atlas;
    g.visible = false;
    sites.push(g);
    return g;
  }
  school(site("蜜灣學校", 5, -16.5, "school"));
  for (const x of [3.5, 4, 4.5, 5, 5.5, 6, 6.5])
    block(site("射擊線", x, firingLineZ), trim, 0, 0.035, 0, 0.37, 0.07, 0.105);
  const target = site("三門課・練習靶", targetSite.x, targetSite.z, "target");
  block(target, wood, 0, 0.69, 0, 0.19, 1.5, 0.23);
  block(target, wood, 0, 0.09, 0, 1.4, 0.18, 0.68);
  strawTarget(target);
  for (const s of [-1, 1]) {
    const rack = site(s < 0 ? "練習劍架" : "魔法講桌", 5 + s * 3, -11.6);
    block(rack, wood, 0, 0.86, 0, 1.8, 0.15, 0.88);
    for (const x of [-0.7, 0.7])
      block(rack, wood, x, 0.42, 0, 0.15, 0.87, 0.75);
    if (s < 0)
      for (let i = -1; i <= 1; i++) {
        block(rack, 0xeab576, i * 0.5, 1.44, 0, 0.135, 0.97, 0.076);
        block(rack, wood, i * 0.5, 2.09, 0, 0.098, 0.37, 0.098);
        for (let n = 0; n < 5; n++)
          shape(
            rack,
            new T.CylinderGeometry(0.077, 0.077, 0.031, 10),
            n === 4 ? finishes.get(gold)! : 0xb17b4e,
            i * 0.5,
            2 + n * 0.064,
          );
        ball(rack, finishes.get(gold)!, i * 0.5, 2.31, 0, 0.089);
        block(rack, wood, i * 0.5, 1.92, 0, 0.44, 0.1, 0.16);
      }
    else {
      for (let i = 0; i < 3; i++)
        block(
          rack,
          [red, teal, wood][i],
          -0.34,
          1 + i * 0.13,
          0,
          0.78,
          0.12,
          0.6,
        ).rotation.y = 0.22 * i;
      for (const y of [1, 1.13, 1.26]) {
        const pages = block(
          rack,
          0xffdfac,
          -0.34,
          y,
          0.012,
          0.796,
          0.071,
          0.603,
        );
        pages.rotation.y = ((y - 1) * 0.22) / 0.13;
      }
      shape(
        rack,
        new T.CylinderGeometry(0.215, 0.285, 0.093, 24),
        finishes.get(gold)!,
        0.49,
        0.982,
      );
      shape(
        rack,
        new T.OctahedronGeometry(0.34),
        new T.MeshStandardMaterial({
          color: 0x9664dc,
          emissive: 0x411969,
          roughness: 0.16,
          flatShading: true,
        }),
        0.49,
        1.4,
      ).scale.y = 1.4;
    }
  }
  const portal = site("迷霧之森", -16, -117, "arch");
  portal.rotation.y = 0.39;
  for (const s of [-1, 1]) {
    line(
      portal,
      bark,
      0.26,
      [s * 3, -1, 0],
      [s * 2.7, 2.8, 0],
      [s * 2, 4, 0],
      [0, 4.5, 0],
    );
    const leaves = sprays(portal, 95),
      o = new T.Object3D();
    for (let i = 0; i < leaves.count; i++) {
      const u = i / leaves.count;
      o.position.set(
        s * (2.88 - 2.7 * u),
        3.4 + Math.sqrt(u) * 1.23,
        0.28 * Math.sin(i * 2.4),
      );
      o.rotation.set(
        Math.sin(i * 4) * 1.8,
        i * 2.41,
        Math.cos(i * 0.73) * 1.35,
      );
      o.scale.setScalar(0.81 + 0.26 * Math.sin(i * 4.47));
      o.updateMatrix();
      leaves.setMatrixAt(i, o.matrix);
    }
    ball(portal, gold, s * 2.2, 2.9, 0, 0.2, 0.35, 0.2);
  }
  label(portal, "迷霧之森", 3.89, 0.66, 3.65);
  const camp = site("月光營地", -21, -153, "camp");
  for (const s of [-1, 1]) {
    block(camp, teal, s * 0.83, 1.22, 0, 0.12, 3.17, 3.3).rotation.z = s * 0.59;
    block(camp, trim, s * 0.83, 1.22, 1.68, 0.13, 3.17, 0.13).rotation.z =
      s * 0.59;
    block(camp, 0xe1a654, s * 0.86, 0.9, 1.6, 0.95, 1.83, 0.05).rotation.z =
      s * 0.34;
  }
  block(camp, wood, 0, 2.52, 0, 0.15, 0.15, 4);
  label(camp, "月光營地", 2.46, 2.1, 2.4);
  campKit(camp);
  const fire = hearth(camp);
  const gate = site("神木根牆", -8, -224);
  chokePoint(gate);
  const vines = thornWall(scene);
  undergrowth(site("神木林下", -8, -220));
  const tree = elderTree(
    site("千年神木", guardian.x, guardian.z, "elder"),
    scenery,
  );
  const bridge = site("薔薇古橋", -8.4, -230, "bridge");
  for (let j = 0; j <= 16; j++) {
    const z = -224 - j * 0.75,
      x = -8 - j * 0.05;
    // Sample the shared plank edges so neighbouring boards meet on uneven terrain.
    const board = new T.BoxGeometry(5, 0.18, 0.748, 16, 1, 4);
    const vertices = board.attributes.position;
    for (let k = 0; k < vertices.count; k++) {
      const dz = vertices.getZ(k);
      const dx = vertices.getX(k) + dz / 15;
      vertices.setX(k, dx);
      vertices.setY(
        k,
        vertices.getY(k) + heightAt(x + dx, z + dz) - bridge.position.y,
      );
    }
    board.computeVertexNormals();
    shape(bridge, board, planks, x + 8.4, 0.005, z + 230);
    for (const s of [-1, 1]) {
      const sideX = x + s * 2.42;
      const base = heightAt(sideX, z) - bridge.position.y;
      const drop =
        heightAt(sideX + 0.025, z + 0.375) - heightAt(sideX - 0.025, z - 0.375);
      block(
        bridge,
        wood,
        sideX + 8.4,
        base + 0.86,
        z + 230,
        0.15,
        0.16,
        Math.hypot(0.81, drop),
      ).rotation.x = -Math.atan2(drop, 0.75);
      if (j % 2 === 0) {
        block(
          bridge,
          wood,
          x + 8.4 + s * 2.42,
          base + 0.43,
          z + 230,
          0.25,
          1.35,
          0.25,
        );
        for (const h of [0.22, 0.99])
          block(
            bridge,
            gold,
            sideX + 8.4,
            base + h,
            z + 230,
            0.28,
            0.052,
            0.28,
          );
        ball(bridge, gold, x + 8.4 + s * 2.42, base + 1.18, z + 230, 0.17);
        rose(bridge, x + 8.4 + s * 2.42, base + 0.86, z + 230.18, 0.23);
      }
    }
  }
  const marker = group(scene);
  shape(
    marker,
    new T.OctahedronGeometry(0.27),
    new T.MeshBasicMaterial({ color: 0xffcf4b }),
    0,
    0,
  ).scale.y = 1.55;
  shape(marker, new T.TorusGeometry(0.42, 0.034, 8, 24), trim, 0, 0);
  marker.visible = false;
  marker.name = "冒險目的地";
  return (time: number, hero: T.Vector3, surface: boolean) => {
    for (const g of sites)
      g.visible = surface && g.position.distanceToSquared(hero) < 65 ** 2;
    understorey(hero, surface);
    tree(time);
    vines(time, hero, surface);
    if (camp.visible) fire(time);
    const { x, z } = trackedStage();
    marker.visible =
      surface &&
      (!!quests.tracked ||
        (chapter.step !== 6 &&
          chapter.collapse <= 0 &&
          !finished() &&
          ![9, 10, 11, 15, 16, 17, 18].includes(chapter.step))) &&
      Math.hypot(hero.x - x, hero.z - z) < 46;
    if (marker.visible) {
      marker.position.set(x, heightAt(x, z) + 3 + 0.18 * Math.sin(time * 3), z);
      marker.rotation.y = time * 1.7;
    }
  };
}
