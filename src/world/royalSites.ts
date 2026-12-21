import * as T from "three";
import { group, shape, line, ball, box, type Paint } from "../core/shapes";
import { hide, timber } from "../items/materials";
import { trialFloor, bellCord, innCurtain } from "./storyCraft";
import { gold, monarch } from "./royalModels";
import { chapter } from "./chapter";
import { king, shrine, lodge } from "./royalRoad";
import { heightAt } from "./layout";

const pi = Math.PI;
export function royalSites(scene: T.Scene) {
  function site(x: number, z: number, name: string, atlas?: string) {
    const g = group(scene, x, heightAt(x, z), z);
    g.name = name;
    if (atlas) g.userData.atlas = atlas;
    g.visible = false;
    return g;
  }
  const wood = timber(0x823729),
    red = hide(0xc7363a),
    blue = hide(0x233d6a);
  const beam = (
    g: T.Group,
    c: Paint,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) => shape(g, new T.BoxGeometry(w, h, d), c, x, y, z);
  const throne = site(king.x, king.z, "星冠國王", "king");
  shape(throne, new T.CylinderGeometry(1.24, 1.36, 0.29, 32), gold, 0, 0.145);
  shape(throne, new T.CylinderGeometry(1.21, 1.23, 0.1, 32), red, 0, 0.32);
  const owl = group(throne, 0, 0.37);
  const face = monarch(owl);
  for (const s of [-1, 1]) {
    beam(throne, gold, 1.55 * s, 1.97, -0.68, 0.062, 4.15, 0.062);
    ball(throne, gold, 1.55 * s, 4.11, -0.68, 0.113);
    const banner = group(throne, s * 1.55, 3.87, -0.674);
    beam(banner, blue, 0, -1.07, 0, 0.82, 2.14, 0.073);
    for (const t of [-1, 1])
      beam(banner, gold, 0.358 * t, -1.07, 0.04, 0.027, 2.14, 0.025);
    beam(banner, gold, 0, -0.815, 0.06, 0.4, 0.4, 0.05).rotation.z = pi / 4;
    beam(banner, gold, 0, -1.63, 0.06, 0.051, 0.83, 0.05);
  }
  const insignia = group(throne);
  const star = new T.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i * pi) / 5,
      r = i % 2 ? 0.111 : 0.242;
    const x = Math.sin(a) * r,
      y = Math.cos(a) * r;
    if (!i) star.moveTo(x, y);
    else star.lineTo(x, y);
  }
  star.closePath();
  const crest = new T.ExtrudeGeometry(star, {
    depth: 0.06,
    bevelThickness: 0.021,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  for (const s of [-1, 0, 1]) {
    const medal = group(insignia, s * 1.64, 2.3, 2.57);
    shape(medal, crest, new T.MeshBasicMaterial({ color: 0xffdc55 }));
    shape(medal, new T.TorusGeometry(0.285, 0.024, 8, 32), gold);
  }
  const mat = site(68, -254.7, "星冠試煉庭", "arena");
  trialFloor(mat);
  shape(mat, new T.RingGeometry(2.41, 2.48, 64), gold, 0, 0.046).rotation.x =
    -pi / 2;
  for (let i = 0; i < 12; i++) {
    const arm = group(mat);
    arm.rotation.y = (i * pi) / 6;
    shape(arm, new T.OctahedronGeometry(0.175), gold, 0, 0.047, 2.19).scale.set(
      1,
      0.12,
      1.55,
    );
  }
  const altar = site(shrine.x, -111.14, "祈願鈴", "bell");
  beam(altar, wood, 0, 0.52, 0, 1.89, 0.93, 0.76);
  for (let i = -5; i <= 5; i++)
    beam(altar, 0x54261c, i * 0.153, 1.022, 0, 0.083, 0.068, 0.74);
  for (const s of [-1, 1])
    beam(altar, gold, 0, 0.54 + s * 0.34, 0.39, 1.916, 0.06, 0.043);
  const cord = group(altar, 0, 4.1, 0);
  const ribbon = group(cord, 0, -1.37, 0.096);
  for (const s of [-1, 1]) {
    line(
      ribbon,
      cream,
      0.024,
      [0, 0, 0],
      [s * 0.126, 0.091, 0],
      [s * 0.19, 0.006, 0],
      [0, 0, 0.015],
    );
    line(
      ribbon,
      cream,
      0.02,
      [0, 0, 0],
      [s * 0.096, -0.12, 0.042],
      [s * 0.143, -0.276, 0.028],
    );
  }
  bellCord(cord);

  const inn = site(lodge.x, -100, "聽楓宿", "inn");
  const screens = new T.MeshStandardMaterial({
    color: 0xffe6a9,
    emissive: 0xff9d35,
    emissiveIntensity: 0.12,
  });
  const windows: T.MeshStandardMaterial[] = [];
  beam(inn, wood, 0, 0.165, 0, 7.12, 0.48, 5.5);
  beam(inn, 0xf6dbac, 0, 1.81, -0.16, 6.75, 3.04, 4.56);
  for (let i = -3; i <= 3; i++) {
    beam(inn, wood, i * 1.07, 1.73, 2.22, 0.137, 3.32, 0.19);
    if (i === 3) continue;
    const x = (i + 0.5) * 1.07;
    const panel = screens.clone();
    windows.push(panel);
    beam(inn, panel, x, 1.79, 2.16, 0.98, 2.52, 0.059);
    for (let k = -2; k <= 2; k++)
      beam(inn, wood, x, 1.76 + k * 0.49, 2.21, 1, 0.04, 0.044);
    for (const t of [-1, 1])
      beam(inn, wood, x + t * 0.177, 1.78, 2.21, 0.034, 2.57, 0.048);
  }
  for (const s of [-1, 1]) {
    beam(inn, wood, s * 3.31, 1.82, 0.11, 0.16, 3.28, 4.51);
    for (let j = 0; j < 3; j++)
      beam(inn, wood, s * 3.41, 1.81, j * 1.27 - 1.16, 0.13, 3.17, 0.098);
    const eave = group(inn, 0, 3.41, s * 2.95);
    beam(eave, wood, 0, 0, 0, 8.16, 0.21, 0.25);
    for (let j = 0; j < 8; j++) {
      beam(
        inn,
        j % 2 ? 0x38455a : 0x435368,
        0,
        3.53 + j * 0.21,
        s * (2.94 - j * 0.395),
        8.28 - j * 0.41,
        0.238,
        0.556,
      );
    }
    for (const t of [-1, 1])
      beam(inn, wood, t * 3.08, 1.71, s * 2.51, 0.17, 3.43, 0.16);
  }
  const paper = new T.MeshStandardMaterial({
    color: 0xff6028,
    emissive: 0xff4e16,
    emissiveIntensity: 1.25,
  });
  const watcher = group(inn, -2.45, 2.57, 3.126);
  for (const s of [-1, 1]) {
    ball(
      watcher,
      new T.MeshBasicMaterial({ color: 0xffdf58 }),
      s * 0.121,
      0,
      0,
      0.082,
      0.09,
      0.024,
    );
    ball(watcher, 0x251329, s * 0.121, 0, 0.021, 0.035, 0.07, 0.016);
    const lamp = group(inn, 2.45 * s, 2.57, 2.83);
    ball(lamp, paper, 0, 0, 0, 0.326, 0.51, 0.326);
    for (let j = -3; j <= 3; j++)
      shape(
        lamp,
        new T.TorusGeometry(
          0.33 * Math.sqrt(1 - (0.279 * j) ** 2),
          0.015,
          6,
          20,
        ),
        wood,
        0,
        j * 0.14,
      ).rotation.x = pi / 2;
    beam(lamp, wood, 0, 0.592, 0, 0.051, 0.5, 0.05);
    for (const t of [-1, 1])
      shape(
        lamp,
        new T.CylinderGeometry(0.17, 0.17, 0.093, 12),
        wood,
        0,
        0.47 * t,
      );
    innCurtain(inn, s);
  }
  beam(inn, wood, 0, 0.18, 2.964, 2.74, 0.254, 0.55);
  const sign = document.createElement("canvas");
  sign.width = 416;
  sign.height = 112;
  const ctx = sign.getContext("2d")!;
  ctx.fillStyle = "#442528";
  ctx.fillRect(0, 0, 416, 112);
  ctx.strokeStyle = ctx.fillStyle = "#ffd68f";
  ctx.lineWidth = 4;
  ctx.strokeRect(7, 7, 402, 98);
  ctx.font = 'bold 71px "PingFang TC"';
  ctx.textAlign = "center";
  ctx.fillText("聽 楓 宿", 208, 81);
  const texture = new T.CanvasTexture(sign);
  texture.colorSpace = T.SRGBColorSpace;
  shape(
    inn,
    new T.PlaneGeometry(2.08, 0.56),
    new T.MeshBasicMaterial({ map: texture }),
    0,
    3.34,
    3.12,
  );
  const lampLight = new T.PointLight(0xffb258, 14, 10);
  lampLight.position.set(-1, 2.52, 3.24);
  inn.add(lampLight);
  const moonLight = new T.PointLight(0xffcf9c, 12, 9);
  moonLight.position.set(-4.5, 3.4, 4.7);
  inn.add(moonLight);

  inn.userData.occluder = {
    sightline: true,
    volumes: [new T.Box3().setFromObject(inn)],
  };
  const protection = group(scene);
  protection.name = "月兔御守";
  const dusk = new T.MeshBasicMaterial({
    color: 0x371f47,
    transparent: true,
    opacity: 0.91,
  });
  const masks = Array.from({ length: 7 }, (_, i) => {
    const g = group(protection);
    ball(g, dusk, 0, 0, 0, 0.53, 0.568, 0.373);
    for (const s of [-1, 1]) {
      shape(
        g,
        new T.ConeGeometry(0.23, 0.68, 6),
        dusk,
        s * 0.343,
        0.51,
      ).rotation.z = -s * 0.36;
      ball(
        g,
        new T.MeshBasicMaterial({ color: 0xff3846 }),
        s * 0.203,
        0.05,
        0.343,
        0.14,
        0.051,
        0.04,
      ).rotation.z = s * 0.4;
    }
    return g;
  });
  const light = new T.PointLight(0xa4edff, 0, 10);
  light.position.y = 2.3;
  protection.add(light);
  const moon = new T.MeshBasicMaterial({
    color: 0xb7faff,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
  });
  const dome = shape(
    protection,
    new T.SphereGeometry(1, 48, 24, 0, pi * 2, 0, pi / 2),
    moon,
  );
  dome.castShadow = false;
  const rim = new T.MeshBasicMaterial({ color: 0xfff0ac });
  const seal = shape(
    protection,
    new T.TorusGeometry(1, 0.023, 8, 72),
    rim,
    0,
    0.12,
  );
  seal.rotation.x = pi / 2;
  const charm = group(protection);
  box(charm, red, 0, 0, 0, 0.54, 0.774, 0.119, 0.067);
  for (const s of [-1, 1]) {
    line(
      charm,
      cream,
      0.029,
      [0, 0.38, 0.05],
      [s * 0.21, 0.59, 0],
      [s * 0.32, 0.436, 0],
      [0, 0.38, 0.05],
    );
    ball(charm, rim, 0.071 * s, 0.074, 0.065, 0.044, 0.137, 0.018).rotation.z =
      -s * 0.205;
  }
  ball(charm, rim, 0, -0.094, 0.065, 0.151, 0.125, 0.021);
  // A keepsake on the doorstep hints at the rescuer, without choosing her design.
  for (const s of [-1, 1]) {
    line(
      charm,
      gold,
      0.008,
      [0, 0.34, 0.064],
      [s * 0.223, 0.332, 0.064],
      [s * 0.226, 0, 0.064],
      [s * 0.22, -0.334, 0.064],
      [0, -0.34, 0.064],
    );
    ball(charm, 0x863338, s * 0.056, -0.095, 0.087, 0.012);
  }
  const keepsake = charm.clone();
  inn.add(keepsake);
  keepsake.position.set(0.74, 0.36, 2.94);
  keepsake.rotation.set(-1.23, 0.17, -0.29);
  keepsake.scale.setScalar(0.68);
  const glitter = new T.InstancedMesh(new T.OctahedronGeometry(0.062), rim, 84);
  protection.add(glitter);
  const pivot = new T.Object3D();
  protection.visible = false;
  function animate(
    time: number,
    p: T.Vector3,
    surface: boolean,
    elapsed: number,
    bow: number,
  ) {
    for (const g of [throne, mat, altar, inn])
      g.visible = surface && g.position.distanceToSquared(p) < 47 ** 2;
    face.rotation.y = T.MathUtils.clamp(
      Math.atan2(p.x - king.x, p.z - king.z),
      -0.6,
      0.6,
    );
    face.rotation.x = Math.sin(time * 2) * 0.036;
    const award = chapter.step === 13 && bow > 0;
    insignia.visible = award;
    if (award) {
      const progress = 1 - bow / 2.3;
      const pulse = Math.sin(pi * progress);
      face.rotation.x += pulse * 0.21;
      for (const star of insignia.children) {
        star.position.y = 1.94 + 0.29 * pulse;
        star.scale.setScalar(Math.min(1, pulse * 2.4));
        star.rotation.y = 0.42 * Math.sin(2 * pi * progress);
      }
    }
    ribbon.visible = chapter.step <= 13 || (chapter.step === 14 && bow > 0.41);
    ribbon.rotation.z = Math.sin(time * 3.2) * 0.16;
    cord.rotation.z =
      chapter.step === 14 ? bow * 0.19 * Math.sin(time * 13) : 0;
    const night = chapter.step >= 15 && chapter.step <= 18;
    for (let i = 0; i < windows.length; i++) {
      const dim =
        chapter.step === 15
          ? T.MathUtils.smoothstep(elapsed, 0.52 + i * 0.2, 0.88 + i * 0.2)
          : 0;
      windows[i].emissiveIntensity = night ? 0.91 - dim * 0.9 : 0.14;
    }
    watcher.visible = chapter.step === 15 && elapsed > 2.22;
    watcher.scale.y = 0.25 + 0.75 * T.MathUtils.smoothstep(elapsed, 2.25, 2.67);
    keepsake.visible = chapter.step === 19;
    paper.emissiveIntensity = night ? 1.27 + 0.25 * Math.sin(time * 5) : 0.31;
    lampLight.visible = moonLight.visible = night;
    protection.visible = surface && chapter.step === 18;
    if (!protection.visible) return;
    protection.position.copy(p);
    const rise = T.MathUtils.smoothstep(elapsed, 1.7, 2.46),
      fade = T.MathUtils.smoothstep(elapsed, 4, 5.3);
    masks.forEach((g, i) => {
      const a = (i * 2 * pi) / 7 + 0.42 * time,
        r = 4.3 - 2.86 * T.MathUtils.smoothstep(elapsed, 0, 1.94) + rise * 3.7;
      g.position.set(
        Math.cos(a) * r,
        1.5 + 0.44 * Math.sin(3 * time + i) + rise * 2,
        Math.sin(a) * r,
      );
      g.rotation.y = -a - pi / 2;
      g.scale.setScalar(1 - rise);
    });
    const r = (0.001 + rise * 3.24) * (1 - fade);
    light.intensity = rise * (1 - fade) * 36;
    dome.scale.setScalar(r);
    moon.opacity = 0.44 * (1 - rise * 0.67);
    seal.scale.setScalar(r);
    charm.position.set(
      2.4 * (1 - rise),
      2.97 + 0.15 * Math.sin(4 * time),
      0.34,
    );
    charm.rotation.y = Math.sin(time * 3) * 0.4;
    charm.scale.setScalar(
      T.MathUtils.smoothstep(elapsed, 1.2, 1.73) * (1 - fade),
    );
    for (let j = 0; j < glitter.count; j++) {
      const a = j * 2.4 + time,
        radius = r * (0.68 + 0.052 * (j % 11));
      pivot.position.set(
        radius * Math.cos(a),
        ((j * 0.073 + time * 0.39) % 1) * 4,
        radius * Math.sin(a),
      );
      pivot.scale.setScalar(r * 0.32);
      pivot.updateMatrix();
      glitter.setMatrixAt(j, pivot.matrix);
    }
    glitter.instanceMatrix.needsUpdate = true;
  }
  return { animate, scenery: [inn] };
}
const cream = 0xfff1cd;
