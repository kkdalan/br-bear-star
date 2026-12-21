import type { Supplies } from "../../items/supplies";
import { rangedFor, type Ranged } from "./catalog";
import * as T from "three";
import type { Friend } from "../../characters/friends";
import type { Vitals } from "../../characters/vitals";
import { drawBow } from "../../items/props";
import { audio } from "../../audio/gameAudio";

type Release = (spec: Ranged, tip: T.Vector3, loaded?: T.Object3D) => void;
const S = T.MathUtils.smoothstep;
const down = new T.Vector3(0, -1, 0);
const interval = 0.11;

export function rangedAttack(f: Friend, vitals: Vitals, supplies: Supplies) {
  let weapon: Ranged | undefined, launch: Release | undefined;
  let grip: T.Object3D | undefined,
    muzzle: T.Object3D | undefined,
    round: T.Object3D | undefined;
  let triggerHeld = false;
  let age = 0,
    fired = 0;
  const dir = new T.Vector3(),
    pose = new T.Quaternion(),
    aim = new T.Euler();
  function requirement(spec: Ranged) {
    if (!supplies.count(spec.ammo))
      return spec.label + "用完了，請到武器屋補充";
    if (vitals.sp < spec.sp) return "射擊需要 " + spec.sp + " SP";
  }
  function cancel() {
    if (!weapon) return;
    if (round) round.visible = supplies.count(weapon.ammo) > 0;
    if (grip && weapon.kind === "bow") drawBow(grip, 0);
    f.wardrobe.restoreGrip();
    triggerHeld = false;
    weapon = launch = grip = muzzle = round = undefined;
  }
  return {
    holdTrigger(held: boolean) {
      triggerHeld = held;
    },
    get busy() {
      return !!weapon;
    },
    cancel,
    requirement,
    syncLoad() {
      if (weapon) return;
      const spec = rangedFor(f.wardrobe.current.hand);
      if (!spec) return;
      const prop = f.wardrobe.grip?.getObjectByName("loaded");
      if (prop) prop.visible = supplies.count(spec.ammo) > 0;
    },
    begin(spec: Ranged, shoot: Release, aimed = false) {
      if (weapon || f.wardrobe.current.hand !== spec.id || requirement(spec))
        return false;
      grip = f.wardrobe.grip;
      muzzle = grip?.getObjectByName("muzzle");
      if (!grip || !muzzle) return false;
      round = grip.getObjectByName("loaded");
      age = aimed ? spec.release : 0;
      fired = 0;
      weapon = spec;
      launch = shoot;
      if (spec.kind === "bow") audio.bowDraw();
      return true;
    },
    update(dt: number) {
      if (!weapon || !grip || !muzzle || !launch) return;
      const { id, release, cycle, rounds, kick } = weapon;
      if (f.wardrobe.current.hand !== id || !grip.parent) return cancel();
      age += dt;
      const bow = weapon.kind === "bow",
        small = weapon.kind === "pistol",
        scoped = "scope" in weapon;
      const automatic = weapon.kind === "rifle" && triggerHeld;
      const last = release + Math.max(0, fired - 1) * interval;
      const end = last + cycle - release;
      const hold =
        S(age, 0, release * (bow ? 0.43 : scoped ? 0.57 : 0.92)) *
        (automatic ? 1 : 1 - S(age, last + 0.09, end));
      const draw = bow
        ? S(age, 0.11, release - 0.04) * (1 - S(age, release, release + 0.045))
        : 0;
      // The barrel starts to climb only after the round leaves the muzzle.
      const elapsed = age - release - (fired - 1) * interval;
      const recoil = fired
        ? kick *
          S(elapsed, 0, 0.052) *
          (1 - S(elapsed, 0.052, weapon.kind === "rifle" ? interval : 0.24))
        : 0;
      const turn = (bow ? -0.32 - 0.33 * draw : small ? -0.29 : 0.26) * hold;
      f.body.rotation.y += turn;
      f.body.rotation.x += (scoped ? 0.16 : 0.09) * hold - recoil * 0.72;
      f.head.rotation.y -= turn * 0.92;
      f.head.rotation.x -= (scoped ? 0.11 : 0.06) * hold;
      f.head.rotation.z += (scoped ? 0.18 : bow ? -0.065 : 0) * hold;

      // Set the weapon axis in character space so every arm length can aim forward.
      const [support, arm] = f.arms;
      // Bring the shoulders forward so the weapon clears the round chest.
      arm.position.z += (bow ? 0.21 : small ? 0.08 : 0.19) * hold;
      if (!small) {
        support.position.z += (bow ? 0.34 : 0.22) * hold;
        support.position.x += (bow ? 0.09 : 0.13) * hold;
      }
      dir
        .set(
          bow ? -0.86 : small ? -0.53 : -0.54,
          (bow ? -0.19 : small ? -0.19 : -0.64) + recoil,
          1,
        )
        .normalize();
      pose
        .copy(f.body.quaternion)
        .invert()
        .multiply(new T.Quaternion().setFromUnitVectors(down, dir));
      arm.quaternion.slerp(pose, hold);
      pose.copy(f.body.quaternion).multiply(arm.quaternion).invert();
      aim.set(
        -(bow ? 0.12 : 0.025) - recoil,
        Math.PI / 2,
        bow ? -0.85 : 0,
        "ZXY",
      );
      grip.quaternion.slerp(
        pose.multiply(new T.Quaternion().setFromEuler(aim)),
        hold,
      );
      if (bow) drawBow(grip, draw);
      if (small) support.rotation.z -= 0.62 * hold;
      else {
        // Follow the nock as it is pulled back, or brace underneath the barrel.
        if (bow) grip.getObjectByName("nock")!.getWorldPosition(dir);
        else grip.localToWorld(dir.set(-0.31, 0.035, 0));
        f.body.worldToLocal(dir).sub(support.position);
        support.quaternion.slerp(
          pose.setFromUnitVectors(down, dir.normalize()),
          hold,
        );
      }
      while (
        (automatic || fired < rounds) &&
        age >= release + fired * interval
      ) {
        if (!supplies.count(weapon.ammo)) return cancel();
        // Keep the old three-round stamina budget across a continuous pull.
        const charge =
          weapon.kind === "rifle" ? fired % weapon.roundsPerCost === 0 : !fired;
        if (charge && !vitals.spendStamina(weapon.sp)) return cancel();
        supplies.take(weapon.ammo);
        launch(weapon, muzzle.getWorldPosition(new T.Vector3()), round);
        if (round) round.visible = false;
        fired++;
      }
      if (!automatic && age >= end) cancel();
    },
  };
}
