import { MathUtils, Vector3 } from "three";
import type { Actor } from "../characters/controller";
import { free } from "../physics/move";
import { heightAt } from "../world/layout";
import { seaLevel } from "../world/regions/lagoon/basin";
import { audio } from "../audio/gameAudio";

export const dodgeCost = 12;
const duration = 0.37;
const ease = (t: number) => MathUtils.smootherstep(t, 0, 0.3);
export function dodge() {
  let elapsed = duration,
    recovery = 0;
  const dir = new Vector3();
  // Keep the root facing the attacker even for a retreat or a sideways dodge.
  return {
    get busy() {
      return elapsed < duration;
    },
    get invulnerable() {
      return elapsed < 0.24;
    },
    cancel() {
      elapsed = duration;
    },
    start(a: Actor, heading: Vector3) {
      if (
        recovery > 0 ||
        a.airborne ||
        a.afloat ||
        a.onCloud ||
        a.layer !== "surface" ||
        a.vitals.sp < dodgeCost
      )
        return false;
      const facing = a.model.root.rotation.y;
      dir.copy(heading);
      if (dir.lengthSq() < 0.001)
        dir.set(-Math.sin(facing), 0, -Math.cos(facing));
      dir.normalize();
      a.combat.cancel();
      a.eating.stop();
      a.sitting = false;
      a.wave = 0;
      a.velocity.setScalar(0);
      a.guard.release();
      a.vitals.spendStamina(dodgeCost);
      elapsed = 0;
      recovery = 0.63;
      audio.swing(0, 2);
      return true;
    },
    update(a: Actor, dt: number, others: readonly Vector3[]) {
      recovery = Math.max(0, recovery - dt);
      if (elapsed >= duration) return;
      const before = elapsed;
      elapsed = Math.min(duration, elapsed + dt);
      const distance = 2.36 * (ease(elapsed) - ease(before)),
        n = Math.ceil(distance / 0.105);
      for (let i = 0; i < n; i++) {
        const x = a.pos.x + (dir.x * distance) / n,
          z = a.pos.z + (dir.z * distance) / n;
        if (!free(x, z, others)) break;
        const y = heightAt(x, z);
        if (y < seaLevel - 0.4 || Math.abs(y - a.pos.y) > 0.18) break;
        a.pos.set(x, y, z);
      }
      const f = a.model,
        kind = f.spec.id;
      const t = elapsed / duration,
        p = Math.sin(Math.PI * t),
        yaw = f.root.rotation.y;
      const side = dir.x * Math.cos(yaw) - dir.z * Math.sin(yaw),
        front = dir.z * Math.cos(yaw) + dir.x * Math.sin(yaw);
      const spring = kind === "dog" ? 0.33 : kind === "cat" ? 0.15 : 0.063;
      const twist = kind === "cat" ? 1.19 : kind === "dog" ? 0.34 : 0.52;
      // Keep the hips low on a planted step and let the shoulders and head follow.
      f.body.position.y +=
        spring * p * p - 0.051 * Math.sin(Math.PI * Math.min(1, t * 4));
      f.body.rotation.x +=
        (kind === "bear" ? 0.27 : 0.16) * p + 0.16 * p * front;
      f.body.rotation.z -= side * 0.245 * p;
      f.head.rotation.x -= 0.19 * p;
      const pivot = twist * p * (Math.abs(side) > 0.14 ? side : 0.7);
      f.head.rotation.y += pivot * 0.48;
      f.body.rotation.y = pivot * 0.76;
      for (let i = 0; i < 2; i++) {
        const k = i * 2 - 1;
        f.arms[i].rotation.x += p * (0.52 * k * twist - 0.27);
        f.arms[i].rotation.z += p * k * 0.47;
        f.legs[i].rotation.x += p * (0.38 * k + 0.28 * front);
        f.legs[i].position.z += side * p * (i ? 0.085 : -0.085);
      }
    },
  };
}
