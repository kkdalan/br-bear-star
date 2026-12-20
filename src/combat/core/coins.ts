import * as T from "three";
import { heightAt } from "../../world/layout";
import { audio } from "../../audio/gameAudio";

// A single batch of spinning coins per defeated enemy. Reuse it on respawn.
const count = 8;
const radius = 0.145;
const blank = new T.CylinderGeometry(radius, radius, 0.042, 40);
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
  const rim = ctx.createLinearGradient(28, 8, 100, 120);
  rim.addColorStop(0, "#fffde0");
  rim.addColorStop(0.32, "#ffbd11");
  rim.addColorStop(0.62, "#fff68a");
  rim.addColorStop(1, "#d77806");
  ctx.strokeStyle = rim;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(64, 64, 58, 0, Math.PI * 2);
  ctx.stroke();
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

const contacts = [0.58, 0.92, 1.12, 1.24];
const flyAt = 1.42,
  flight = 0.51,
  stagger = 0.022;
const paths = Array.from({ length: count }, (_, i) => {
  const angle = i * 2.4;
  return {
    angle,
    direction: new T.Vector3(Math.cos(angle), 0, Math.sin(angle)),
    reach: 1.4 + (i % 3) * 0.43,
  };
});

function bounceHeight(t: number, startHeight: number) {
  if (t < contacts[0]) {
    const u = t / contacts[0];
    return (1 - u) * (startHeight + 4.2 * u);
  }
  // Shorter intervals between contacts give successively lower rebounds.
  for (let i = 1; i < contacts.length; i++) {
    if (t < contacts[i])
      return 12.5 * (t - contacts[i - 1]) * (contacts[i] - t);
  }
  return 0;
}

const glintPlane = new T.PlaneGeometry();
let shine: T.MeshBasicMaterial | undefined;
function glintMaterial() {
  if (shine) return shine;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 96;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(48, 48);
  const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, 48);
  halo.addColorStop(0, "#ffffce");
  halo.addColorStop(0.32, "#ffcb3299");
  halo.addColorStop(1, "#ffa50000");
  ctx.fillStyle = halo;
  ctx.fillRect(-48, -48, 96, 96);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  shine = new T.MeshBasicMaterial({
    map,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    toneMapped: false,
  });
  return shine;
}

export function coinBursts(scene: T.Scene, camera: T.Camera) {
  const pool: {
    mesh: T.InstancedMesh;
    glints: T.InstancedMesh;
    age: number;
    origin: T.Vector3;
  }[] = [];
  const offset = new T.Vector3();
  const coin = new T.Object3D();
  const face = new T.Quaternion();
  const quarterTurn = new T.Quaternion().setFromAxisAngle(
    new T.Vector3(0, 0, 1),
    Math.PI / 2,
  );
  const up = new T.Vector3(0, 1, 0);
  const chest = new T.Vector3();
  function burst(at: T.Vector3) {
    let drop = pool.find((d) => !d.mesh.visible);
    if (!drop) {
      const mesh = new T.InstancedMesh(blank, coinMaterials(), count);
      mesh.name = "coin-burst";
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      const glints = new T.InstancedMesh(glintPlane, glintMaterial(), count);
      glints.frustumCulled = false;
      glints.instanceMatrix.setUsage(T.DynamicDrawUsage);
      mesh.add(glints);
      scene.add(mesh);
      drop = {
        mesh,
        glints,
        age: 0,
        origin: new T.Vector3(),
      };
      pool.push(drop);
    }
    drop.age = -0.12;
    drop.mesh.visible = true;
    drop.origin.copy(at);
    drop.origin.y += 1;
  }
  function tick(dt: number, hero: T.Vector3) {
    let flying = false,
      impact = 0;
    chest.copy(hero);
    chest.y += 1;
    for (const drop of pool) {
      const { mesh, glints, origin } = drop;
      if (!mesh.visible) continue;
      // Share each cue across enemies defeated on the same frame.
      const before = drop.age;
      drop.age += dt;
      flying ||= before < flyAt && drop.age >= flyAt;
      for (let i = 0; i < contacts.length; i++) {
        if (before < contacts[i] && drop.age >= contacts[i])
          impact = Math.max(impact, 0.6 ** i);
      }
      if (drop.age >= flyAt + flight + (count - 1) * stagger) {
        mesh.visible = false;
        continue;
      }
      paths.forEach(({ angle: heading, direction, reach }, i) => {
        const t = Math.max(0, drop.age - i * stagger);
        const u = Math.min(1, t / flyAt);
        const distance = reach * u * (1.65 - 0.65 * u);
        coin.position.copy(origin).addScaledVector(direction, distance);
        const ground = heightAt(coin.position.x, coin.position.z) + radius;
        coin.position.y = ground + bounceHeight(t, origin.y - ground);
        // Roll along the travel direction, then turn the face toward the camera.
        coin.quaternion.setFromAxisAngle(up, -heading);
        coin.rotateZ(i - distance / radius);
        coin.rotateX(0.22 * Math.sin(t * 18 + i));
        const collect = T.MathUtils.clamp((t - flyAt) / flight, 0, 1);
        if (collect > 0) {
          coin.position.lerp(chest, collect);
          coin.position.y += (3.6 + (i % 3) * 0.7) * collect * (1 - collect);
          face.copy(camera.quaternion).multiply(quarterTurn);
          coin.quaternion.slerp(face, T.MathUtils.smoothstep(collect, 0, 0.38));
        }
        coin.scale.setScalar(
          T.MathUtils.smoothstep(t, 0, 0.09) * (1 - collect ** 10),
        );
        coin.updateMatrix();
        mesh.setMatrixAt(i, coin.matrix);

        // Track the raised rim in coin-local coordinates as the face tilts.
        const angle = i * 2.4 + t * 7;
        const pulse = (0.5 + 0.5 * Math.sin(2 * angle)) ** 2;
        offset
          .set(
            radius * 0.89 * Math.cos(angle),
            radius * 0.89 * Math.sin(angle),
            0.024,
          )
          .multiplyScalar(coin.scale.x)
          .applyQuaternion(coin.quaternion);
        coin.position.add(offset);
        coin.rotateZ(angle);
        coin.scale.multiplyScalar(0.037 + 0.075 * pulse);
        coin.scale.x *= 0.62;
        coin.updateMatrix();
        glints.setMatrixAt(i, coin.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      glints.instanceMatrix.needsUpdate = true;
    }
    if (impact) audio.coin("impact", impact);
    if (flying) audio.coin("fly");
  }
  return {
    burst,
    tick,
    clear() {
      for (const d of pool) d.mesh.visible = false;
    },
  };
}
