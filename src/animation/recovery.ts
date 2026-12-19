import { MathUtils, Vector3 } from "three";
import type { Actor } from "../characters/controller";
import { free } from "../physics/move";
import { heightAt } from "../world/layout";

// Keep a stable point on the same layer, normally the last step before a fall.
export function recovery() {
  const safe = new WeakMap<
    Actor,
    { layer: Actor["layer"]; cloud: boolean; pos: Vector3 }
  >();
  const shade = document.createElement("div");
  shade.id = "recovery";
  shade.hidden = true;
  shade.setAttribute("role", "status");
  document.body.append(shade);
  let elapsed = 0;
  return {
    get active() {
      return !shade.hidden;
    },
    remember(a: Actor) {
      if (a.airborne || a.afloat || a.vitals.hp <= 0) return;
      const prior = safe.get(a);
      if (!prior || prior.layer !== a.layer || prior.cloud !== a.onCloud)
        safe.set(a, { layer: a.layer, cloud: a.onCloud, pos: a.pos.clone() });
      else prior.pos.copy(a.pos);
    },
    start(a: Actor) {
      elapsed = 0;
      a.ground();
      shade.hidden = false;
      shade.textContent = a.model.spec.name + "累倒了，休息一下…";
    },
    tick(a: Actor, time: number, dt: number, others: Vector3[]) {
      elapsed += dt;
      const k = MathUtils.smoothstep(elapsed, 0, 0.72);
      shade.style.opacity = String(
        MathUtils.smoothstep(elapsed, 0.4, 1.12) *
          (1 - MathUtils.smoothstep(elapsed, 1.6, 2.28)),
      );
      a.pose.update(a.model, time, dt, 0, true, false, 0, 0);
      a.model.body.rotation.z += k * 1.22;
      a.model.body.position.y += k * 0.32;
      a.model.eyes.forEach((eye) => (eye.visible = false));
      a.model.lids.forEach((lid) => (lid.visible = true));
      if (elapsed < 1.18) return false;
      if (a.vitals.hp === 0) {
        const spot = safe.get(a);
        if (
          spot &&
          spot.layer === a.layer &&
          spot.cloud === a.onCloud &&
          (a.onCloud || free(spot.pos.x, spot.pos.z, others))
        )
          a.pos.copy(spot.pos);
        a.pos.y = heightAt(a.pos.x, a.pos.z, a.onCloud);
        a.vitals.replenish("hp", 30);
        shade.textContent = "恢復了 30 HP";
      }
      a.pose.update(a.model, time, dt, 0, false, false, 0, 0);
      if (elapsed < 2.28) return false;
      shade.hidden = true;
      return true;
    },
  };
}
