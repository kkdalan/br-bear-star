import { shops } from "../../world/regions/honey-bay/plan";
import type { Actor } from "../../characters/controller";
import { clearLane } from "./lineOfSight";
import type { Enemy } from "../enemies/types";
export function targeting(pack: readonly Enemy[]) {
  let target: Enemy | undefined;
  const dist = (a: Actor, m: Enemy) => m.root.position.distanceToSquared(a.pos);
  function acquire(a: Actor, range: number) {
    const root = a.model.root;
    // A distant enemy wakes only when the player attacks in its direction.
    // Keep the existing one-attacker rule even in a crowded patch.
    if (!target) {
      let closest: number = range;
      for (const m of pack) {
        if (!m.targetable || !m.root.visible) continue;
        const { x, z } = m.root.position.clone().sub(a.pos);
        const d = Math.hypot(x, z);
        if (
          d > closest ||
          x * Math.sin(root.rotation.y) + z * Math.cos(root.rotation.y) <
            0.83 * d
        )
          continue;
        if (!clearLane(a.pos, m.root.position)) continue;
        target = m;
        closest = d;
      }
    }
    if (
      target &&
      Math.hypot(
        target.root.position.x - a.pos.x,
        target.root.position.z - a.pos.z,
      ) <= range
    ) {
      const p = target.root.position;
      root.rotation.y = Math.atan2(p.x - a.pos.x, p.z - a.pos.z);
    }
    return true;
  }

  function update(a: Actor, leash: number) {
    // Break pursuit at the village boundary, even with a long-range weapon.
    if (
      Math.hypot(a.pos.x, a.pos.z) < 33 ||
      shops.some((s) => Math.hypot(s.x - a.pos.x, s.z - a.pos.z) < 14)
    ) {
      target = undefined;
      return;
    }
    // Only one attacker commits at a time. A knockdown always leaves time to get up.
    if (
      target &&
      !target.locked &&
      (a.sleeping ||
        !target.hp ||
        !target.targetable ||
        a.afloat ||
        a.magic ||
        target.home.distanceToSquared(a.pos) >
          (target.trialStep
            ? 13
            : Math.max(leash, target.guardian ? 16 : 8.5)) **
            2)
    )
      target = undefined;
    if (a.sleeping || a.airborne || a.afloat || a.magic || a.vitals.hp <= 0)
      return;
    if (target?.locked || target?.guardian || target?.trialStep) return;
    // Keep an existing duel until a named encounter takes priority.
    let best = target ? 0 : Infinity;
    for (const m of pack) {
      if (!m.targetable) continue;
      // Branches and roots follow the terrain, even on steep grades.
      const d = m.engageRange
        ? (a.pos.x - m.root.position.x) ** 2 +
          (a.pos.z - m.root.position.z) ** 2
        : dist(a, m);
      const reach = m.engageRange ?? (m.trialStep ? 11.5 : 5.2);
      if (d >= reach ** 2) continue;
      if (m.guardian || m.trialStep) {
        target = m;
        return;
      }
      if (d < best) {
        best = d;
        target = m;
      }
    }
  }
  return {
    update,
    acquire,
    clear() {
      target = undefined;
    },
    get target() {
      return target;
    },
  };
}
