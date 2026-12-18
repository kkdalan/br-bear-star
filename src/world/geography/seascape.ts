import * as T from "three";
import { shores } from "./plan";
import { rockCoast, inlandWater } from "./bathymetry";
import { surfaceHeight } from "./relief";
import { offshoreRocks } from "./seaMarks";
import { seaLevel } from "../regions/lagoon/basin";
import { sequence } from "../archipelago/sites";
import { boulder, masonry } from "../../render/stone";
import { focus } from "../../render/weather";

function gull() {
  const bird = new T.Group();
  const plumage = new T.MeshStandardMaterial({
    color: 0xfff6dd,
    side: T.DoubleSide,
  });
  const body = new T.Mesh(new T.SphereGeometry(1, 10, 7), plumage);
  body.scale.set(0.11, 0.098, 0.31);
  bird.add(body);
  for (const side of [-1, 1]) {
    const wing = new T.BufferGeometry();
    wing.setAttribute(
      "position",
      new T.Float32BufferAttribute(
        [
          0,
          0,
          0.15,
          0.46 * side,
          0.16,
          0.05,
          0.99 * side,
          0.08,
          -0.39,
          0.48 * side,
          0.06,
          -0.19,
          0,
          0,
          -0.14,
        ],
        3,
      ),
    );
    wing.setIndex([0, 1, 3, 0, 3, 4, 1, 2, 3]);
    wing.computeVertexNormals();
    bird.add(new T.Mesh(wing, plumage));
  }
  return bird;
}
// Loose fragments left by eroding headlands. Keep the stones low so the
// continuous shelf, including the gaps between clusters, remains walkable.
function strand(scene: T.Scene) {
  const rand = sequence(50329);
  const fragments = [];
  const frame = new T.Object3D();
  for (const bank of shores)
    for (let i = 0; i < bank.length; i++) {
      const [x, z] = bank[i],
        [a, b] = bank[(i + 1) % bank.length];
      const stone = rockCoast(x, z);
      const gravel = inlandWater(x, z);
      if (stone < 0.26 && gravel < 0.6) continue;
      const direction = Math.atan2(x - a, b - z);
      const tint = new T.Color(
        x < -440
          ? 0x50515a
          : z < -418
            ? 0x9aa9af
            : gravel > 0.6
              ? 0x948068
              : 0x847d73,
      );
      for (let k = 0; k < 13; k++) {
        const t = rand(),
          u = x + (a - x) * t + rand() * 2 - 1,
          v = z + (b - z) * t + rand() * 2 - 1;
        const y = surfaceHeight(u, v);
        if (y < seaLevel - 0.24 || y > seaLevel + 1.1) continue;
        const w = 0.08 + (0.19 + stone * 0.65) * rand() ** 3;
        frame.position.set(u, y - w * 0.11, v);
        frame.rotation.set(
          (rand() - 0.5) * 0.4,
          direction + rand() * 0.75,
          (rand() - 0.5) * 0.4,
        );
        frame.scale.set(
          w * (0.47 + rand() * 0.29),
          w * (0.25 + 0.18 * rand()),
          w,
        );
        frame.updateMatrix();
        fragments.push({
          matrix: frame.matrix.clone(),
          color: tint.clone().multiplyScalar(0.56 + 0.82 * rand()),
        });
      }
    }
  const scatter = new T.InstancedMesh(
    new T.DodecahedronGeometry(1),
    masonry(true),
    fragments.length,
  );
  scatter.receiveShadow = true;
  fragments.forEach(({ matrix, color }, i) => {
    scatter.setMatrixAt(i, matrix);
    scatter.setColorAt(i, color);
  });
  scatter.name = "strand-gravel";
  scene.add(scatter);
}
export function seascape(scene: T.Scene) {
  strand(scene);
  const rand = sequence(889);
  const rock = new T.InstancedMesh(
    boulder(),
    masonry(true),
    offshoreRocks.length,
  );
  rock.receiveShadow = true;
  rock.castShadow = true;
  const stone = new T.Object3D(),
    flocks: T.Group[] = [];
  const template = gull();
  offshoreRocks.forEach(({ x, z, r, angle, tilt, height, color }, index) => {
    stone.position.set(x, seaLevel - 0.15, z);
    stone.rotation.set(0.02, angle, tilt);
    stone.scale.set(r, height, r * 0.81);
    stone.updateMatrix();
    rock.setMatrixAt(index, stone.matrix);
    rock.setColorAt(index, color);
  });
  scene.add(rock);
  for (const [x, z] of [
    [-369, -114],
    [-499, -107],
    [0, -39],
    [90, 115],
    [-264, 48],
    [172, -63],
    [57, -393],
    [23, -435],
  ]) {
    const flock = new T.Group();
    flock.position.set(x, 8, z);
    for (let k = 0; k < 6; k++) flock.add(template.clone());
    flocks.push(flock);
    scene.add(flock);
  }
  const mist = document.createElement("canvas");
  mist.width = mist.height = 128;
  const brush = mist.getContext("2d")!,
    g = brush.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "#e7f8ff7f");
  g.addColorStop(1, "#bed8ed00");
  brush.fillStyle = g;
  brush.fillRect(0, 0, 128, 128);
  const vapour = new T.SpriteMaterial({
    map: new T.CanvasTexture(mist),
    transparent: true,
    depthWrite: false,
    opacity: 0.53,
  });
  const fog = Array.from({ length: 18 }, (_, i) => {
    const wisp = new T.Sprite(vapour);
    wisp.position.set(20, 2.5 + rand() * 5, -374 - 5.1 * i);
    wisp.scale.set(55 + rand() * 42, 5 + rand() * 12, 1);
    scene.add(wisp);
    return wisp;
  });
  return (t: number) => {
    fog.forEach((f, i) => {
      f.position.x = 35 + Math.sin(t * 0.12 + i * 0.83) * 38;
      f.visible = focus.value.z < -265;
    });
    flocks.forEach((f, i) => {
      f.visible = focus.value.distanceToSquared(f.position) < 190 ** 2;
      if (!f.visible) return;
      f.children.forEach((bird, k) => {
        const a = t * 0.24 + i + k * 0.29,
          d = 13 + Math.sin(k) * 3;
        bird.position.set(
          d * Math.sin(a),
          Math.sin(a * 2 + k) + k * 0.44,
          d * Math.cos(a),
        );
        bird.rotation.y = a + Math.PI / 2;
        bird.rotation.z = 0.23;
        for (let j = 1; j <= 2; j++)
          bird.children[j].rotation.z =
            (j === 1 ? -1 : 1) *
            0.39 *
            Math.sin(t * 4 + k) *
            Math.max(0, Math.sin(a * 4));
      });
    });
  };
}
