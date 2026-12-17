import * as T from "three";
import { reefs } from "./seaMarks";
import { seaLevel } from "../regions/lagoon/basin";
import { sequence } from "../archipelago/sites";
import { boulder } from "../../render/stone";
import { focus } from "../../render/weather";
import { coastAt } from "./field";
import { seaRoutes } from "./plan";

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
export function seascape(scene: T.Scene) {
  const rand = sequence(889);
  const rock = new T.InstancedMesh(
    boulder(),
    new T.MeshStandardMaterial({ roughness: 0.83 }),
    reefs.length * 19,
  );
  rock.receiveShadow = true;
  rock.castShadow = true;
  const stone = new T.Object3D(),
    flocks: T.Group[] = [];
  const template = gull();
  let count = 0;
  for (const [x, z, r, kind] of reefs) {
    const ice = kind === "ice",
      sand = kind === "sand";
    for (let i = 0; i < 19; i++) {
      const a = rand() * 6.28,
        d = i ? rand() * r * 1.61 : 0;
      const w = i ? r * (0.13 + rand() * 0.46) : r;
      const u = x + Math.cos(a) * d,
        v = z + Math.sin(a) * d * 0.7;
      if (coastAt(u, v) > -w - 4) continue;
      if (
        seaRoutes.some(({ from, to }) => {
          const [p, q] = from.sea,
            [s, t] = to.sea;
          return (
            Math.hypot(
              u - T.MathUtils.clamp(u, Math.min(p, s), Math.max(p, s)),
              v - T.MathUtils.clamp(v, Math.min(t, q), Math.max(t, q)),
            ) <
            w + 9
          );
        })
      )
        continue;
      stone.position.set(u, seaLevel - 0.15, v);
      stone.rotation.set(0.02, a, sand ? 0 : rand() * 0.26);
      stone.scale.set(
        w,
        w * (sand ? 0.14 : ice ? 0.23 + rand() * 0.61 : 0.47 + rand() * 1.51),
        w * 0.81,
      );
      stone.updateMatrix();
      rock.setMatrixAt(count, stone.matrix);
      rock.setColorAt(
        count++,
        new T.Color(ice ? 0xb3dfed : sand ? 0xf5d696 : 0x504744).multiplyScalar(
          0.72 + rand() * 0.55,
        ),
      );
    }
  }
  rock.count = count;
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
