import * as T from "three";
import type { Actor } from "../../characters/controller";
import { heightAt } from "../../world/layout";
import { audio } from "../../audio/gameAudio";
import { safe } from "./ground";
import { damageHero } from "./damage";
const { smoothstep: S, clamp } = T.MathUtils;

// Each attacker owns its recoil timeline and the lock that it releases.
export function heroReaction(notify: (text: string) => void) {
  let hurt: Actor | undefined,
    hurtTime = 0,
    fall = false,
    grace = 0;
  const back = new T.Vector3();

  let heavy = false,
    blocked = false;
  function clearReaction() {
    if (hurt) {
      hurt.model.body.rotation.x = 0;
      hurt.model.body.position.z = 0;
      hurt = undefined;
    }
  }

  function startHit(
    a: Actor,
    direction: T.Vector3,
    strong: boolean,
    block: boolean,
    damage: number,
  ) {
    back.copy(direction);
    heavy = strong;
    blocked = block;
    hurt = a;
    hurtTime = 0;
    fall = heavy && !blocked;
    grace = fall ? 1.4 : 0.78;
    a.dodge.cancel();
    a.eating.stop();
    a.sitting = false;
    a.wave = 0;
    a.velocity.setScalar(0);
    a.combat.cancel();
    if (blocked) {
      audio.deflect(false);
      notify(heavy ? "防住重擊" : "防禦成功");
    } else {
      a.guard.release();

      damageHero(a, damage);
      a.model.root.rotation.y = Math.atan2(-back.x, -back.z);
      audio.strike(0, heavy ? 3 : 1);
    }
  }
  function reaction(a: Actor, dt: number, others: readonly T.Vector3[]) {
    if (!hurt) return;
    if (hurt !== a || a.airborne || a.afloat) {
      clearReaction();
      return;
    }
    const prev = hurtTime;
    hurtTime += dt;
    const t = hurtTime,
      d = fall ? 0.33 : 0.21;
    const kick = (u: number) => 1 - (1 - clamp(u / d, 0, 1)) ** 3;
    const shift =
      (kick(t) - kick(prev)) *
      (blocked ? (heavy ? 0.56 : 0.12) : fall ? 1.28 : 0.69);
    const x = a.pos.x + back.x * shift,
      z = a.pos.z + back.z * shift;
    if (safe(x, z, others) && Math.abs(heightAt(x, z) - a.pos.y) < 0.48)
      a.pos.set(x, heightAt(x, z), z);
    const { body, head, arms, legs } = a.model;
    const lean = fall
      ? S(t, 0, 0.32) * (1 - S(t, 0.62, 1.06))
      : Math.sin(Math.PI * S(t, 0, 0.32));
    body.rotation.x = -(fall ? 1.51 : blocked ? 0.12 : 0.29) * lean;
    body.position.y += (fall ? 0.66 : 0.041) * lean;
    body.position.z = -0.12 * lean;
    head.rotation.x += 0.19 * lean;
    for (let i = 0; i < 2; i++) {
      arms[i].rotation.z += (2 * i - 1) * lean * (blocked ? 0.085 : 0.76);
      legs[i].rotation.x -= lean * (i ? 0.46 : 0.23);
      a.contacts[i].visible = !fall;
    }
    if (fall && prev < 0.32 && t >= 0.32) audio.strike(0, 1);
    if (t >= (fall ? 1.08 : blocked ? 0.22 : 0.34)) clearReaction();
  }

  return {
    startHit,
    clear: clearReaction,
    update: reaction,
    get locked() {
      return !!hurt;
    },
    get immune() {
      return grace > 0;
    },
    reset() {
      clearReaction();
      grace = 0;
    },
    advance(dt: number) {
      grace = Math.max(0, grace - dt);
    },
  };
}
