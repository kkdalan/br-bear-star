import { galleryFree, upperY } from "../../world/regions/crown/upperFloor";
import { MathUtils, Vector3 } from "three";
import { foot } from "../../characters/feet";
import type { Actor } from "../../characters/controller";
import { free } from "../../physics/move";
import { heightAt } from "../../world/layout";
import { seaLevel } from "../../world/regions/lagoon/basin";
import { audio } from "../../audio/gameAudio";

import { dodgeTrail } from "../../animation/dashWind";

const up = new Vector3(0, 1, 0);
const duration = 0.37;
const bufferWindow = 0.16;
type DodgeInput = { stick: Vector3; yaw: number };
const ease = (t: number) => MathUtils.smootherstep(t, 0, 0.3);
const launch = 0.045,
  landing = 0.26;
const dashEase = (t: number) => MathUtils.smoothstep(t, launch, landing);
export function dodge() {
  let queued: { input: DodgeInput; allowDash: boolean } | undefined;
  let trail: ReturnType<typeof dodgeTrail> | undefined;
  let reduced = false,
    dash = false,
    retreat = false,
    turnSign = 1,
    elapsed = duration,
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
      queued = undefined;
      trail?.clear();
      elapsed = duration;
    },
    start(a: Actor, input: DodgeInput, allowDash = false) {
      if (elapsed < duration) {
        // Only a backflip can queue one follow-up. Keep the direction at press time.
        if (!retreat || elapsed < duration - bufferWindow) return false;
        queued = { input, allowDash };
        return true;
      }
      const { stick, yaw } = input;
      if (
        recovery > 0 ||
        a.airborne ||
        a.afloat ||
        a.onCloud ||
        a.layer !== "surface"
      )
        return false;
      const facing = a.model.root.rotation.y;
      // Classify in screen space before walking can turn the character toward the stick.
      const neutral = stick.lengthSq() < 0.001;
      const lateral = !neutral && Math.abs(stick.x) > Math.abs(stick.z);
      retreat = neutral || (!lateral && stick.z > 0);
      dash = allowDash && !retreat && !lateral;
      turnSign = lateral ? -Math.sign(stick.x) : 1;
      if (neutral) dir.set(-Math.sin(facing), 0, -Math.cos(facing));
      else dir.copy(stick).applyAxisAngle(up, yaw);
      if (dash) a.model.root.rotation.y = Math.atan2(dir.x, dir.z);
      if (retreat && !neutral)
        a.model.root.rotation.y = Math.atan2(-dir.x, -dir.z);
      dir.normalize();
      a.combat.cancel();
      a.eating.stop();
      a.sitting = false;
      a.wave = 0;
      a.velocity.setScalar(0);
      a.guard.release();
      elapsed = 0;
      recovery = retreat ? 0 : 0.63;
      reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) (trail ??= dodgeTrail(a.model)).start(dir, dash);
      if (dash) audio.dash();
      else audio.swing(0, 2);
      return true;
    },
    update(a: Actor, dt: number, others: readonly Vector3[]) {
      recovery = Math.max(0, recovery - dt);
      if (elapsed >= duration) return;
      const before = elapsed;
      elapsed = Math.min(duration, elapsed + dt);
      const progress = dash ? dashEase : ease;
      const distance =
          (dash ? 5.2 : 2.36) * (progress(elapsed) - progress(before)),
        n = Math.ceil(distance / 0.105);
      for (let i = 0; i < n; i++) {
        const x = a.pos.x + (dir.x * distance) / n,
          z = a.pos.z + (dir.z * distance) / n;
        if (!free(x, z, others, a.upstairs ? galleryFree : undefined)) break;
        const y = a.upstairs ? upperY : heightAt(x, z);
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
      if (elapsed >= duration) {
        trail?.clear();
        if (queued) {
          const next = queued;
          queued = undefined;
          this.start(a, next.input, next.allowDash);
        }
        return;
      }
      if (retreat) {
        // Tuck through the flip and extend the feet before landing.
        const tuck =
          MathUtils.smoothstep(t, 0, 0.32) *
          (1 - MathUtils.smoothstep(t, 0.55, 1));
        f.body.rotation.x += 0.18 * tuck;
        f.body.position.z -= 0.17 * tuck;
        f.body.position.y += 0.07 * p * p - 0.055 * tuck;
        f.head.rotation.x += 0.15 * tuck;
        f.head.position.y -= 0.105 * tuck;
        for (let i = 0; i < 2; i++) {
          f.arms[i].rotation.x -= 0.92 * tuck;
          f.arms[i].rotation.z -= (2 * i - 1) * 0.29 * tuck;
          f.legs[i].rotation.x -= 0.52 * tuck;
          f.legs[i].position.y += 0.12 * tuck;
        }
        if (!reduced) {
          // The rig pivots at the feet. Keep its centre on a parabolic arc.
          const air = MathUtils.clamp((t - 0.06) / 0.83, 0, 1);
          const roll = -2 * Math.PI * MathUtils.smoothstep(air, 0, 1);
          const pivot = 1.28;
          f.body.rotation.x += roll;
          f.body.position.y +=
            4 * air * (1 - air) * 1.24 + pivot * (1 - Math.cos(roll));
          f.body.position.z -= pivot * Math.sin(roll);
          trail?.update(elapsed, false, 0);
        }
        return;
      }
      const spring =
        dash || kind === "dog" ? 0.33 : kind === "cat" ? 0.15 : 0.063;
      const twist =
        dash || kind === "dog" ? 0.34 : kind === "cat" ? 1.19 : 0.52;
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
      if (reduced) return;
      // Spin the pose only. Facing, camera and collision follow the original path.
      const turn = dash
        ? dashEase(elapsed)
        : MathUtils.smoothstep(elapsed, 0.018, 0.325);
      const spin = turn === 1 ? 0 : 2 * Math.PI * turn;
      if (dash) {
        // Align local +Y with travel (+Z) before rolling, then land facing forward.
        const dive =
          MathUtils.smoothstep(elapsed, 0, launch) *
          (1 - MathUtils.smoothstep(elapsed, landing, duration));
        const pitch = Math.PI * 0.5 * dive;
        f.body.position.z = -1.14 * Math.sin(pitch);
        f.body.position.y = MathUtils.lerp(f.body.position.y, 1.36, dive);
        f.body.rotation.set(pitch, spin, 0);
        f.head.rotation.set(-0.38 * dive, 0, 0);
        if (kind === "cat") {
          // Centre the skull, hips and actual paw pads (offset from their joints).
          f.head.position.z *= 1 - dive;
          f.head.rotation.x *= 1 - dive;
          const hip = (f.legs[0].position.y + f.legs[1].position.y) * 0.5;
          for (const leg of f.legs)
            leg.position.y = MathUtils.lerp(leg.position.y, hip, dive);
          // Stream the long tail toward the feet instead of sweeping across the roll axis.
          f.tail.rotation.y *= 1 - dive;
          f.tail.rotation.x = MathUtils.lerp(f.tail.rotation.x, -1.55, dive);
        }
        for (let i = 0; i < 2; i++) {
          const arm = f.arms[i],
            leg = f.legs[i];
          arm.rotation.x = MathUtils.lerp(arm.rotation.x, 0.12, dive);
          arm.rotation.z = MathUtils.lerp(
            arm.rotation.z,
            (2 * i - 1) * 0.13,
            dive,
          );
          leg.rotation.x *= 1 - dive;
          leg.position.z = MathUtils.lerp(
            leg.position.z,
            kind === "cat" ? -foot.forward * leg.scale.z : 0,
            dive,
          );
        }
      } else {
        // Lead with the gaze and tuck the feet through the middle of the turn.
        f.body.rotation.y = turnSign * spin;
        f.head.rotation.y += turnSign * 0.36 * Math.sin(2 * Math.PI * turn);
        f.body.position.y += 0.18 * p;
        f.legs[0].rotation.x += 0.62 * p;
        f.legs[1].rotation.x -= 0.42 * p;
      }
      trail?.update(elapsed, dash, spin);
    },
  };
}
