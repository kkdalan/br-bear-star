import * as T from "three";
import { free } from "../../physics/move";
import { heightAt } from "../../world/layout";
export const space = (a: T.Vector3, b: T.Vector3) =>
  Math.hypot(a.x - b.x, a.z - b.z);
export function safe(x: number, z: number, others: readonly T.Vector3[]) {
  return free(x, z, others) && heightAt(x, z) > -0.1;
}
export function applyRecoil(
  p: T.Vector3,
  recoil: T.Vector3,
  age: number,
  reboundTime: number,
  dt: number,
) {
  const before = Math.max(0, age - dt);
  // Resolve the short, fast kick in small steps so a low frame rate
  // cannot send a combatant through a tree or across a water edge.
  const progress = (t: number) =>
    reboundTime
      ? 1 - (1 - Math.min(1, t / reboundTime)) ** 2
      : 1 - Math.exp(-9 * t);
  const push = progress(age) - progress(before);
  const steps = Math.ceil((push * recoil.length()) / 0.1);
  for (let i = 0; i < steps; i++) {
    const x = p.x + (push * recoil.x) / steps,
      z = p.z + (push * recoil.z) / steps;
    if (!safe(x, z, [])) {
      recoil.setScalar(0);
      break;
    }
    p.set(x, 0, z);
  }
}

export function projectStep(
  start: T.Vector3,
  goal: T.Vector3,
  delta: T.Vector3,
  steps: number,
  others: readonly T.Vector3[],
) {
  goal.copy(start);
  for (let i = 1; i <= steps; i++) {
    const x = start.x + (delta.x * i) / steps,
      z = start.z + (delta.z * i) / steps;
    if (!safe(x, z, others)) break;
    goal.set(x, 0, z);
  }
}
