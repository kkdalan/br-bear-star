import * as T from "three";
import { heightAt } from "../../world/layout";

// A single batch of spinning coins per defeated enemy. Reuse it on respawn.
const count = 8;
const blank = new T.CylinderGeometry(0.193, 0.193, 0.056, 24);
blank.rotateX(Math.PI / 2);
let materials: T.MeshBasicMaterial[] | undefined;
function coinMaterials() {
  if (materials) return materials;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const gold = ctx.createLinearGradient(32, 0, 96, 128);
  for (const [i, c] of [
    "#fffbd9",
    "#ffce33",
    "#fff184",
    "#ef8c11",
    "#ffdf57",
  ].entries())
    gold.addColorStop(i / 4, c);
  ctx.fillStyle = gold;
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = "#bc6106";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(64, 64, 51, 0, Math.PI * 2);
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 86px Georgia,serif";
  ctx.fillStyle = "#fff7ae";
  ctx.fillText("$", 64, 61);
  ctx.fillStyle = "#b9600b";
  ctx.fillText("$", 64, 65);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const face = new T.MeshBasicMaterial({ map, toneMapped: false });
  materials = [new T.MeshBasicMaterial({ color: 0xe78a12 }), face, face];
  return materials;
}
export function coinBursts(scene: T.Scene, camera: T.Camera) {
  const pool: {
    mesh: T.InstancedMesh;
    age: number;
    origin: T.Vector3;
    landings: T.Vector3[];
  }[] = [];
  const coin = new T.Object3D();
  const chest = new T.Vector3();
  function burst(at: T.Vector3) {
    let drop = pool.find((d) => !d.mesh.visible);
    if (!drop) {
      const mesh = new T.InstancedMesh(blank, coinMaterials(), count);
      mesh.name = "coin-burst";
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      scene.add(mesh);
      drop = {
        mesh,
        age: 0,
        origin: new T.Vector3(),
        landings: Array.from({ length: count }, () => new T.Vector3()),
      };
      pool.push(drop);
    }
    drop.age = -0.12;
    drop.mesh.visible = true;
    drop.origin.copy(at);
    drop.origin.y += 1;
    drop.landings.forEach((p, i) => {
      const angle = i * 2.4,
        radius = 1.35 + (i % 3) * 0.4;
      p.set(
        at.x + radius * Math.cos(angle),
        0,
        at.z + radius * Math.sin(angle),
      );
      p.y = heightAt(p.x, p.z) + 0.19;
    });
  }
  function tick(dt: number, hero: T.Vector3) {
    chest.copy(hero);
    chest.y += 1;
    for (const drop of pool) {
      const { mesh, origin, landings } = drop;
      if (!mesh.visible) continue;
      drop.age += dt;
      if (drop.age >= 1.35) {
        mesh.visible = false;
        continue;
      }
      landings.forEach((end, i) => {
        const t = drop.age - i * 0.022;
        const u = T.MathUtils.clamp(t / 0.68, 0, 1);
        const collect = T.MathUtils.smoothstep(t, 0.71, 1.18);
        coin.position.lerpVectors(origin, end, u);
        coin.position.y += (9.3 + (i % 3)) * u * (1 - u);
        coin.position.lerp(chest, collect);
        coin.position.y += 3.1 * collect * (1 - collect);
        coin.quaternion.copy(camera.quaternion);
        coin.rotateY(i + t * (8 + (i % 4)));
        coin.rotateZ(0.26 * Math.sin(i + t * 9));
        coin.scale.setScalar(
          T.MathUtils.smoothstep(t, 0, 0.09) * (1 - collect ** 4),
        );
        coin.updateMatrix();
        mesh.setMatrixAt(i, coin.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
  }
  return {
    burst,
    tick,
    clear() {
      for (const d of pool) d.mesh.visible = false;
    },
  };
}
