import * as T from "three";
import type { Actor } from "../../characters/controller";
import type { Ranged } from "./catalog";

// Draw an isolated first-person rig after the world pass. Its local camera
// keeps the paws below the reticle at every zoom and never clips into walls.
export function handView() {
  const scene = new T.Scene(),
    rig = new T.Group();
  const camera = new T.PerspectiveCamera(46, 1, 0.03, 6);
  const light = new T.DirectionalLight(0xffefd9, 2.1);
  light.position.set(-2, 4, 2);
  scene.add(rig, light, new T.HemisphereLight(0xfffaff, 0xc3ac99, 1.65));
  const ignition = new T.PointLight(0xff7825, 0, 2.5);
  ignition.position.set(0, 0, -2.05);
  scene.add(ignition);
  let ammo = 0,
    rise = 0,
    recoil = 0,
    loaded: T.Object3D | undefined;
  function equip(actor: Actor, gun: Ranged) {
    rig.clear();
    rig.rotation.set(0, 0, 0);
    const grip = actor.model.wardrobe.grip!.clone();
    const rocket = gun.kind === "rocket",
      pistol = gun.kind === "pistol";
    const scale = rocket ? 0.7 : pistol ? 1 : 0.84;
    grip.scale.setScalar(scale);
    grip.position.set(0, 0, 0);
    grip.rotation.set(0, -Math.PI / 2, 0);
    rig.add(grip);
    loaded = grip.getObjectByName("loaded");
    for (const [i, source] of actor.model.paws.entries()) {
      const paw = source.clone(),
        side = i === 0 ? -1 : 1;
      paw.position.set(
        side * (rocket ? 0.17 : 0.125),
        i === 0 && !pistol ? 0.1 : 0,
        i === 0 ? (pistol ? -0.11 : -0.43) : 0.025,
      );
      paw.rotation.set(0.32, -side * 1.4, side * 0.32);
      rig.add(paw);
    }
    ignition.intensity = 0;
    ammo = actor.supplies.count(gun.ammo);
    rise = recoil = 0;
  }
  function update(actor: Actor, gun: Ranged, dt: number) {
    const left = actor.supplies.count(gun.ammo);
    if (left < ammo) recoil = gun.kick;
    else recoil *= Math.exp(-dt * 16);
    ignition.intensity =
      left < ammo
        ? gun.kind === "rocket"
          ? 2.7
          : 1.3
        : ignition.intensity * Math.exp(-dt * 24);
    ammo = left;
    if (loaded) loaded.visible = left > 0;
    rise = T.MathUtils.damp(rise, 1, 19, dt);
    const stride = Math.min(1, actor.velocity.length());
    const bob = stride * 0.012 * Math.sin(performance.now() * 0.012);
    rig.position.set(0, -0.67 - 0.25 * (1 - rise) + bob, -1.32 + 0.18 * recoil);
    rig.rotation.x = 0.065 + recoil * 0.29;
  }
  function draw(renderer: T.WebGLRenderer, aspect: number) {
    if (camera.aspect !== aspect) {
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    }
    const auto = renderer.autoClear;
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(scene, camera);
    renderer.autoClear = auto;
  }
  return { equip, update, draw };
}
