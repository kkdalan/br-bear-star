import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { outlyingMeadows } from "./plan";
import { wildflowerMeadow } from "../botany/garden";
import { growTree } from "../botany/canopy";
import { sequence } from "../archipelago/sites";
import { Bricks, walnut, iron } from "../buildings/kit";
import { surfaceHeight } from "./relief";
import { trees, stones, type Species, waymarks, seats } from "./groves";
import { focus } from "../../render/weather";
import { sign } from "../archipelago/terrain";
import { boulder } from "../../render/stone";

function silhouette(kind: Species) {
  const pieces: T.BufferGeometry[] = [];
  const spire = kind === "fir" || kind === "snow";
  const tree = new T.Color(
    kind === "maple"
      ? 0xb86734
      : kind === "snow"
        ? 0xe7f1f6
        : spire
          ? 0x34674c
          : 0x67924c,
  );
  function part(g: T.BufferGeometry, color: T.Color) {
    g = g.index ? g.toNonIndexed() : g;
    g.deleteAttribute("uv");
    const a = new T.BufferAttribute(
      new Float32Array(g.attributes.position.count * 3),
      3,
    );
    for (let i = 0; i < a.count; i++) a.setXYZ(i, color.r, color.g, color.b);
    g.setAttribute("color", a);
    pieces.push(g);
  }
  part(
    new T.CylinderGeometry(0.12, 0.38, 5, 6).translate(0, 2, 0),
    new T.Color(0x574533),
  );
  for (let i = 0; i < (spire ? 5 : 9); i++) {
    const a = i * 2.4;
    const g = spire
      ? new T.ConeGeometry(2.34 - i * 0.32, 3.95, 9).translate(
          0,
          3.6 + i * 0.99,
          0,
        )
      : new T.DodecahedronGeometry(1.56 + i * 0.042)
          .scale(1, 0.9, 1)
          .translate(
            Math.cos(a) * (i === 8 ? 0 : 1.4),
            4.35 + i * 0.29,
            Math.sin(a) * (i === 8 ? 0 : 1.4),
          );
    part(g, tree.clone().multiplyScalar(0.65 + i * 0.058));
  }
  return mergeGeometries(pieces).scale(1, 1.24, 1);
}
export function backcountry(scene: T.Scene) {
  const rand = sequence(730);
  const meadows = outlyingMeadows.map(([x, z], i) =>
    wildflowerMeadow(scene, x, z, i),
  );
  const batches = (["fir", "snow", "maple", "broadleaf"] as const).map(
    (kind) => {
      const sites = trees.filter((t) => t.kind === kind);
      const distant = new T.InstancedMesh(
        silhouette(kind),
        new T.MeshLambertMaterial({ vertexColors: true }),
        sites.length,
      );
      distant.frustumCulled = false;
      distant.name = "ridgeline-" + kind;
      scene.add(distant);
      const template = new T.Group();
      growTree(template, kind, 1, rand);
      // Share detailed geometry between nearby trees, even on a long journey.
      const pool = Array.from({ length: 32 }, () => {
        const tree = new T.Group();
        for (const piece of template.children) {
          const copy = piece.clone();
          copy.customDepthMaterial = piece.customDepthMaterial;
          tree.add(copy);
        }
        tree.name = "wayside-" + kind;
        tree.userData.occluder = {
          radius: 2.94,
          base: 1.56,
          top: 10,
          trunk: 0.54,
        };
        scene.add(tree);
        return tree;
      });
      return { sites, distant, pool };
    },
  );
  const stone = new T.InstancedMesh(
    boulder(),
    new T.MeshStandardMaterial({ roughness: 0.94 }),
    stones.length,
  );
  const obj = new T.Object3D();
  stones.forEach(({ x, y, z, size, kind }, i) => {
    obj.position.set(x, y - 0.21, z);
    obj.scale.set(size, size * (0.62 + rand()), size * 0.84);
    obj.rotation.set(0.2, i * 0.53, 0.3);
    obj.updateMatrix();
    stone.setMatrixAt(i, obj.matrix);
    stone.setColorAt(
      i,
      new T.Color(kind === "snow" ? 0xc1cbd2 : 0x80796d).multiplyScalar(
        0.63 + rand() * 0.44,
      ),
    );
  });
  stone.receiveShadow = stone.castShadow = true;
  scene.add(stone);
  for (const [x, z, label] of waymarks)
    sign(scene, x, surfaceHeight(x, z), z, 0, label, "#4e4937");
  for (const [x, z, yaw] of seats) {
    const base = new T.Group();
    base.position.set(x, surfaceHeight(x, z), z);
    base.rotation.y = yaw;
    const b = new Bricks();
    for (const s of [-1, 1])
      for (const u of [-1, 1])
        b.box(iron, 1.27 * s, 0.27, u * 0.32, 0.12, 0.99, 0.13);
    for (let i = -1; i <= 1; i++) {
      b.box(walnut, 0, 0.77, i * 0.32, 3.35, 0.133, 0.29);
      b.box(0x9a6040, 0, 1.3 + i * 0.24, -0.47, 3.35, 0.204, 0.12);
    }
    for (const s of [-1, 1]) b.box(iron, 1.2 * s, 1.19, -0.57, 0.12, 1, 0.13);
    b.finish(base);
    scene.add(base);
  }
  let px = 1e4,
    pz = 1e4,
    high = false;
  return () => {
    const f = focus.value;
    if (Math.abs(f.x - px) + Math.abs(f.z - pz) < 3 && high === f.y > 55)
      return;
    px = f.x;
    pz = f.z;
    high = f.y > 55;
    for (const m of meadows)
      m.visible =
        !high && Math.hypot(m.position.x - px, m.position.z - pz) < 85;
    for (const { sites, pool, distant } of batches) {
      let count = 0,
        near = 0;
      const visible = sites
        .map((t) => ({ t, d: (px - t.x) ** 2 + (pz - t.z) ** 2 }))
        .filter((p) => high || p.d < 255 ** 2)
        .sort((a, b) => a.d - b.d);
      for (const { t, d } of visible) {
        const { x, y, z, size } = t;
        if (!high && d < 42 ** 2 && near < pool.length) {
          const tree = pool[near++];
          tree.position.set(x, y - 0.14, z);
          tree.rotation.y = x;
          tree.scale.setScalar(size);
        } else {
          obj.position.set(x, y, z);
          obj.scale.setScalar(size);
          obj.rotation.set(0, x, 0);
          obj.updateMatrix();
          distant.setMatrixAt(count++, obj.matrix);
        }
      }
      for (; near < pool.length; near++) pool[near].position.set(0, -2048, 0);
      distant.count = count;
      distant.instanceMatrix.needsUpdate = true;
    }
  };
}
