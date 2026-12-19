import {
  MathUtils,
  PerspectiveCamera,
  Vector3,
  type Scene,
  Plane,
  Mesh,
  PlaneGeometry,
  MeshStandardMaterial,
  ShaderMaterial,
  AdditiveBlending,
  type WebGLRenderer,
} from "three";
import { audio } from "../audio/gameAudio";
import { rainbow } from "../render/rainbow";
import { seaLevel } from "../world/regions/lagoon/basin";
import type { Actor } from "../characters/controller";
import { prop } from "../items/props";
import { bankContains } from "../physics/clouds";
import { free } from "../physics/move";
import { heightAt } from "../world/layout";

const { smoothstep, lerp } = MathUtils;

// A swimmer can summon a threshold at the waterline. Far above the
// seabed, use a nearby light pool so the door stays within the shot.
function threshold(actor: Actor, x: number, z: number) {
  const floor = heightAt(x, z, actor.onCloud);
  if (!actor.afloat) return floor;
  if (!actor.submerged && actor.pos.y >= seaLevel - 1.8)
    return Math.max(seaLevel, floor);
  return Math.max(floor, actor.pos.y - 0.9);
}

function approach(actor: Actor, others: Vector3[], yaw: number) {
  const start = actor.pos;
  const check = actor.onCloud ? bankContains : undefined;
  const level = threshold(actor, start.x, start.z);
  let best = Infinity;
  let choice;
  for (const length of [3.25, 2.4]) {
    for (const turn of [0, 1, -1, 2, -2, 3, -3, 4]) {
      const angle = yaw + (turn * Math.PI) / 4;
      const end = start
        .clone()
        .addScaledVector(
          new Vector3(Math.sin(angle), 0, Math.cos(angle)),
          -length,
        );
      end.y = threshold(actor, end.x, end.z);
      // Sample the full width of the sill to avoid a floating edge on slopes.
      let slope = 0;
      for (const offset of [-1.62, 1.62]) {
        const y = threshold(
          actor,
          end.x + offset * Math.cos(angle),
          end.z - offset * Math.sin(angle),
        );
        slope = Math.max(slope, Math.abs(end.y - y));
      }
      const clear = [0.33, 0.67, 1].every((t) => {
        const { x, z } = start.clone().lerp(end, t);
        return free(x, z, others, check);
      });
      const score =
        (clear ? 0 : 4) +
        Math.abs(level - end.y) +
        2 * slope +
        Math.abs(turn) * 0.048 +
        (3.25 - length) * 0.64;
      if (score < best) {
        best = score;
        choice = { angle, end };
        if (score < 0.08) return choice;
      }
    }
  }
  return choice!;
}

// A flat pool of light marks the ground cut even on grass or in open water.
function thresholdLight() {
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { time: { value: 0 }, strength: { value: 0 } },
    vertexShader: `varying vec2 p;
      void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `
      uniform float time,strength;
      varying vec2 p;
      ${rainbow}
      void main(){
        float r=length(p),a=atan(p.y,p.x);
        float rim=exp(-abs(r-.79)*42.);
        float halo=1.-smoothstep(.58,1.,r);
        vec3 c=rainbow(.36*sin(a-time)+r*.8,cos(a)*2.);
        gl_FragColor=vec4(c+.42+rim,strength*(.68*halo+rim));
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new Mesh(new PlaneGeometry(4.95, 2.12), material);
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

export function placePortal(
  scene: Scene,
  renderer: WebGLRenderer,
  actor: Actor,
  actors: Actor[],
  yaw: number,
) {
  // Keep nearby companions out of the moving close-up.
  const companions = actors.filter((a) => a !== actor && a.model.root.visible);
  const { angle, end } = approach(
    actor,
    companions.map((a) => a.pos),
    yaw - 0.94,
  );
  for (const friend of companions) friend.model.root.visible = false;
  const camera = new PerspectiveCamera(34, 1, 0.08, 1200);
  const door = prop("portal");
  const leaf = door.getObjectByName("door-leaf")!;
  const { root, arms } = actor.model;
  const start = actor.pos.clone();
  const facing = root.rotation.y;
  const delta = angle + Math.PI - facing;
  const turn = Math.atan2(Math.sin(delta), Math.cos(delta));
  const floating = actor.afloat;
  const light = thresholdLight();
  light.position.copy(end);
  light.position.y += 0.075;
  light.rotation.order = "YXZ";
  light.rotation.y = angle;
  const surface = new Plane(new Vector3(0, 1, 0), -end.y);
  // The inventory and the room share these materials. Give the rising
  // door private clipping planes without changing any other prop.
  const copies = new Map<MeshStandardMaterial, MeshStandardMaterial>();
  let panel: Mesh | undefined;
  door.traverse((part) => {
    if (!(part instanceof Mesh)) return;
    const source = part.material;
    if (source instanceof ShaderMaterial) {
      panel = part;
      return;
    }
    if (!copies.has(source)) {
      const copy = source.clone();
      copy.onBeforeCompile = source.onBeforeCompile;
      copy.customProgramCacheKey = source.customProgramCacheKey;
      copy.clippingPlanes = [surface];
      copy.clipShadows = true;
      copies.set(source, copy);
    }
    part.material = copies.get(source);
  });
  const base = end.clone();
  base.y += 0.24;
  const center = start.clone().lerp(end, 0.51);
  center.y = Math.max(start.y, end.y) + 1.78;
  door.rotation.y = angle;
  door.scale.set(2.55, 2, 1.75);
  const riseHeight = 4.32;
  door.position.copy(base);
  door.position.y -= riseHeight;
  door.visible = false;
  leaf.rotation.y = 0;
  scene.add(door, light);
  actor.eating.stop();
  actor.sitting = false;
  actor.wave = 0;
  document.body.classList.add("placing-door");
  let elapsed = 0;
  return {
    render(
      dt: number,
      time: number,
      draw: (camera: PerspectiveCamera, focus: Vector3) => void,
    ) {
      elapsed += dt;
      const rise = smoothstep(elapsed, 0.28, 1.42);
      const open = smoothstep(elapsed, 1.48, 2.02);
      if (rise > 0 && !door.visible) audio.portal("rise");
      if (open > 0 && leaf.rotation.y === 0) audio.portal("open");
      const reach =
        smoothstep(elapsed, 0.1, 0.45) * (1 - smoothstep(elapsed, 1.12, 1.51));
      const walk = MathUtils.clamp((elapsed - 1.98) / 1.16, 0, 1);
      const push = smoothstep(walk, 0.08, 1);
      const target = center.clone().lerp(base, 0.6 * push);
      target.y = center.y;
      const view = angle + 0.94 - 0.63 * push;
      camera.aspect = innerWidth / innerHeight;
      camera.fov = MathUtils.clamp(
        MathUtils.radToDeg(2 * Math.atan(0.32 / Math.min(1, camera.aspect))),
        34,
        86,
      );
      camera.updateProjectionMatrix();
      const distance = Math.max(1, 0.39 / camera.aspect) * lerp(9.4, 4.4, push);
      camera.position
        .set(Math.sin(view) * distance, 1.45 - push, Math.cos(view) * distance)
        .add(target);
      camera.lookAt(target);
      // Lower the entire rigid frame under the threshold. Only the
      // diamond, then the lintel and finally the sill break the surface.
      door.visible = rise > 0;
      door.position.y = base.y - riseHeight * (1 - rise);
      if (panel) panel.visible = rise === 1;
      light.material.uniforms.time.value = elapsed;
      light.material.uniforms.strength.value =
        smoothstep(elapsed, 0.08, 0.43) * (1 - smoothstep(elapsed, 1.44, 1.91));
      light.scale.setScalar(0.18 + 0.82 * smoothstep(elapsed, 0.08, 0.55));
      leaf.rotation.y = -1.7 * open;
      const speed = walk > 0 ? 3.2 : 0;
      actor.pose.update(
        actor.model,
        time,
        dt,
        speed,
        false,
        false,
        0,
        0,
        false,
      );
      if (floating)
        actor.swimming.pose(time, dt, speed, true, actor.submerged, false);
      for (const arm of arms)
        arm.rotation.x = lerp(arm.rotation.x, -1.46, reach);
      // Keep the real position intact between frames for saves and cancellation.
      const previousClipping = renderer.localClippingEnabled;
      try {
        renderer.localClippingEnabled = true;
        root.rotation.y = facing + turn * smoothstep(elapsed, 0, 0.4);
        root.position.lerpVectors(start, end, walk);
        root.position.y += 0.42 * smoothstep(walk, 0.64, 0.92);
        draw(camera, target);
      } finally {
        renderer.localClippingEnabled = previousClipping;
        root.position.copy(start);
        root.rotation.y = facing;
      }
      if (walk > 0.76)
        document.body.style.setProperty(
          "--portal-flash",
          String(smoothstep(walk, 0.76, 1)),
        );
      return walk >= 1;
    },
    dispose() {
      door.removeFromParent();
      light.removeFromParent();
      light.geometry.dispose();
      light.material.dispose();
      for (const m of copies.values()) m.dispose();
      for (const friend of companions) friend.model.root.visible = true;
      document.body.style.removeProperty("--portal-flash");
      actor.pose.stride = 0;
      document.body.classList.remove("placing-door");
    },
  };
}
