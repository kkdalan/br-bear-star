import { MathUtils, Vector3 } from "three";
import type { Actor } from "../../characters/controller";

export const guardSpeed = (walk: number) => walk * 0.45;
const parryWindow = 0.3;
const down = new Vector3(0, -1, 0);
const up = new Vector3(0, 1, 0);
export function guard() {
  let riposte = 0,
    tapped = false,
    held = false,
    age = 0,
    cooldown = 0,
    parry = false;
  return {
    get held() {
      return held;
    },

    start(a: Actor) {
      if (
        held ||
        a.airborne ||
        a.afloat ||
        a.onCloud ||
        a.layer !== "surface" ||
        a.dodge.busy ||
        a.eating.kind
      )
        return;
      a.combat.cancel();
      a.sitting = false;
      a.wave = 0;
      a.velocity.clampLength(0, guardSpeed(a.abilities.walk));
      riposte = 0;
      held = true;
      tapped = false;
      age = 0;
      parry = cooldown <= 0;
      // Repeated taps cannot extend the deflection window.
      if (parry) cooldown = 0.55;
    },
    lift() {
      if (parry && age < parryWindow) tapped = true;
      else held = false;
    },
    release() {
      riposte = 0;
      tapped = held = parry = false;
    },
    contact(a: Actor, incoming: Vector3) {
      const yaw = a.model.root.rotation.y;
      if (
        !held ||
        -(Math.sin(yaw) * incoming.x + Math.cos(yaw) * incoming.z) < 0.34
      )
        return "hit";
      if (parry && age <= parryWindow) {
        riposte = 0.45;
        held = parry = false;
        return "parry";
      }
      return "block";
    },
    update(a: Actor, dt: number) {
      cooldown = Math.max(0, cooldown - dt);
      if (a.combat.busy || a.dodge.busy) riposte = 0;
      if (!held && riposte <= 0) return;
      if (a.airborne || a.afloat || a.eating.kind || a.layer !== "surface") {
        held = false;
        riposte = 0;
        return;
      }
      age += dt;
      if (tapped && !riposte && age > parryWindow) {
        held = parry = false;
        return;
      }
      const beat = 0.45 - riposte;
      const swipe =
        MathUtils.smoothstep(beat, 0, 0.122) *
        (1 - MathUtils.smoothstep(beat, 0.202, 0.45));
      const f = a.model,
        weight = riposte
          ? 1 - MathUtils.smoothstep(beat, 0.27, 0.45)
          : MathUtils.smoothstep(age, 0, 0.083);
      riposte = Math.max(0, riposte - dt);
      const { hand } = f.wardrobe.current;
      const sword =
        hand === "longSword" || hand === "sword"
          ? f.root.getObjectByName("held-" + hand)
          : undefined;
      // Cross the paws in front of the chest. With a blade, brace the flat with the free paw.
      const lead = f.spec.id === "dog" ? -1 : 1;
      f.body.rotation.x += weight * 0.115 + swipe * 0.12;
      f.body.position.z += swipe * 0.24;
      f.body.rotation.z -= lead * 0.16 * swipe;
      f.body.position.y -= weight * 0.055;
      f.head.rotation.x += weight * 0.085;
      // Keep the upper body facing the threat. Redirect the existing step in
      // local space so a retreat reverses the stride and a sidestep shuffles.
      const speed = a.velocity.length();
      const heading = Math.atan2(a.velocity.x, a.velocity.z) - f.root.rotation.y;
      const forward = Math.cos(heading);
      const lateral = Math.sin(heading);
      for (let i = 0; i < 2; i++) {
        const k = i * 2 - 1,
          arm = f.arms[i],
          armed = sword?.parent === arm;
        const leg = f.legs[i];
        leg.position.z -= k * weight * 0.093;
        if (held && speed > 0.05) {
          const swing = leg.rotation.x;
          leg.rotation.x = MathUtils.lerp(swing, swing * forward, weight);
          leg.position.x +=
            weight * (k * Math.abs(lateral) * 0.055 - swing * lateral * 0.18);
        }
        const reach = new Vector3(
          -k * (armed ? 0.19 : 0.48) + k * swipe * (k === lead ? 1.43 : 1.05),
          (armed ? -0.14 : i ? 0.21 : 0.07) + swipe * 0.25,
          1 - 0.37 * swipe,
        ).normalize();
        const q = arm.quaternion.clone().setFromUnitVectors(down, reach);
        arm.quaternion.slerp(q, weight);
        if (armed && sword) {
          // Guard is additive. The wardrobe restores the local resting grip on the next base pose.
          const aim = new Vector3(
            k * (-1 + 1.46 * swipe),
            0.47 + 0.35 * swipe,
            0.18 + 0.45 * swipe,
          ).normalize();
          const blade = arm.quaternion
            .clone()
            .invert()
            .multiply(q.setFromUnitVectors(up, aim));
          sword.quaternion.slerp(blade, weight);
        }
      }
    },
  };
}
