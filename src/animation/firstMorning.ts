import {
  MathUtils,
  PerspectiveCamera,
  Vector3,
  type Mesh,
  type Scene,
} from "three";
import type { Actor } from "../characters/controller";
import type { Orbit } from "../camera/orbit";
import { storeCamera } from "../camera/shops";
import { bedX, bedZ, type Home } from "../world/buildings/bed";
import { tuckedIn, upright, poseQuilt } from "./sleep";

const { smoothstep, lerp } = MathUtils;

export function openEyes(actor: Actor, opening: number) {
  const { eyes, lids } = actor.model;
  eyes.forEach((eye, i) => {
    eye.visible = opening > 0.1;
    lids[i].visible = !eye.visible;
    eye.scale.y = opening;
  });
}

// Only a new adventure plays this shot. The actor's saved floor position
// stays in the aisle while BedEntry offsets the rig onto the mattress.
export function firstMorning(a: Actor, home: Home, scene: Scene, orbit: Orbit) {
  const quilt = scene.getObjectByName("quilt-" + home.owner) as Mesh;
  const bed = new Vector3(home.x + bedX, 0, home.z + bedZ);
  const f = a.model;
  a.sleepInBed(home);
  const entry = a.entry!;
  entry.elapsed = tuckedIn;
  entry.wake();
  a.pose.sit = 1;
  const seated = bed.clone().add(new Vector3(0.08, 1.59, 0.2));
  const face = new Vector3(),
    aim = new Vector3(),
    offset = new Vector3();
  // Match the final camera to the ordinary indoor orbit.
  const end = orbit.camera;
  orbit.yaw = 0.32;
  orbit.pitch = 0.46;
  orbit.zoom = 1;

  // Stay tucked in. Use the animated eyes themselves, so the view follows
  // each character's height and breathing without looking through their muzzle.
  function look(
    camera: PerspectiveCamera,
    time: number,
    t: number,
    dt: number,
    reduced: boolean,
  ) {
    a.tick(time, dt);
    // From the pillow the hem should rest on the chest, below the sight line.
    poseQuilt(quilt, entry);
    quilt.morphTargetInfluences![0] *= 0.82;
    f.head.visible = false;
    f.eyes[0].getWorldPosition(camera.position);
    f.eyes[1].getWorldPosition(offset);
    camera.position.lerp(offset, 0.5);
    const windowGlance = reduced ? 1 : smoothstep(t, 0.7, 2.05);
    const room = reduced ? 1 : smoothstep(t, 2.02, 3.66);
    const yaw = lerp(-0.17, 0.19, smoothstep(camera.aspect, 0.5, 1.4));
    camera.rotation.set(
      0.94 - windowGlance * 0.41 - room * 0.42,
      Math.PI + lerp(-0.08 - windowGlance * 0.5, yaw, room),
      0.045 * (windowGlance - room),
      "YXZ",
    );
    camera.zoom = 1;
    camera.fov = MathUtils.clamp(98 - 20 * camera.aspect, 55, 91);
    camera.near = 0.035;
    camera.updateProjectionMatrix();
  }

  function wake(
    camera: PerspectiveCamera,
    time: number,
    t: number,
    dt: number,
  ) {
    f.head.visible = true;
    const ease = (from: number, to: number) => smoothstep(t, from, to);
    const beat = (start: number, peak: number, hold: number, stop: number) =>
      ease(start, peak) - ease(hold, stop);
    const sit = ease(1.35, 3.15);
    const down = ease(7.25, 9.25);
    entry.elapsed = lerp(tuckedIn, upright, sit) * (1 - down);
    if (t >= 9.25 && a.entry) a.sitting = false;
    a.tick(time, dt);
    poseQuilt(quilt, a.entry);

    const leftPaw = beat(3, 3.65, 4.02, 4.57);
    const rightPaw = beat(3.78, 4.36, 4.74, 5.15);
    const toes = beat(4.65, 5.14, 5.65, 6.08);
    const glance = beat(5.76, 6.17, 6.35, 6.89) - beat(6.35, 6.89, 7.12, 7.53);
    const examine = beat(2.85, 3.58, 4.65, 5.22);
    f.head.rotation.x += 0.29 * examine + 0.49 * toes - 0.08 * Math.abs(glance);
    f.head.rotation.y += 0.34 * (rightPaw - leftPaw) + 0.84 * glance;
    f.head.rotation.z += 0.12 * (leftPaw - rightPaw) - 0.09 * glance;
    f.body.rotation.y += 0.16 * glance;
    f.body.rotation.x += 0.14 * toes;
    for (let i = 0; i < 2; i++) {
      const side = i * 2 - 1;
      const inspect = i ? rightPaw : leftPaw;
      const lift = examine * 0.65 + inspect * 0.35;
      const arm = f.arms[i];
      arm.rotation.x -= 1.54 * lift;
      arm.rotation.z -= side * 0.49 * lift;
      arm.position.z += lift * 0.24;
      f.paws[i].rotation.y += side * lift * (1.25 + 0.37 * Math.sin(t * 9));
      f.paws[i].rotation.x += 0.33 * lift;
      const wiggle = Math.sin(12 * t) * side;
      f.legs[i].rotation.x -= toes * (0.22 + 0.21 * wiggle);
      f.legs[i].position.y += toes * (0.065 + 0.045 * wiggle);
    }
    const blink = (at: number) => beat(at, at + 0.09, at + 0.145, at + 0.28);
    if (t < 8.25)
      openEyes(
        a,
        ease(0.04, 0.49) * (1 - blink(1.05) - blink(4.73) - blink(6.45)),
      );

    const pull = ease(0.65, 3.42);
    const detail = beat(3.24, 4.25, 5.5, 6.44);
    f.head.getWorldPosition(face);
    aim.copy(face).lerp(seated, pull);
    aim.y -= 0.19 * toes;
    aim.x += 0.12 * (rightPaw - leftPaw);
    camera.position
      .copy(aim)
      .add(
        offset.set(
          0.17 + 0.66 * pull + 0.72 * detail,
          1.86 - 0.86 * pull + 0.44 * detail,
          0.98 + 2.18 * pull - 0.34 * detail,
        ),
      );
    camera.position.y = Math.min(4.18, camera.position.y);
    camera.lookAt(aim);
    camera.fov = 31;
    camera.near = 0.05;
    const half = lerp(0.78, 1.36, pull) - 0.19 * detail;
    const frame = half * Math.max(1, lerp(1.04, 0.72, pull) / camera.aspect);
    camera.zoom =
      (Math.tan(MathUtils.degToRad(15.5)) * camera.position.distanceTo(aim)) /
      frame;

    const release = ease(6.95, 9.62);
    end.rotation.set(-orbit.pitch, orbit.yaw, 0, "YXZ");
    storeCamera(end, a.pos, home, orbit.zoom);
    camera.position.lerp(end.position, release);
    camera.quaternion.slerp(end.quaternion, release);
    camera.zoom = lerp(camera.zoom, end.zoom, release);
    camera.updateProjectionMatrix();
    if (t < 9.65) return false;
    a.pose.sit = 0;
    a.tick(time, 0);
    return true;
  }
  return { look, wake };
}
