import type { Vector3 } from "three";
import type { Actor } from "../../characters/controller";
import { heightAt } from "../../world/layout";
import { space } from "../core/ground";

// Commit the heading before launching so a late dodge can evade the hit.
export function trackCharge(
  goal: Vector3,
  hero: Actor,
  age: number,
  duration: number,
  commit: number,
) {
  if (age < duration - commit && !hero.dodge.busy) goal.copy(hero.pos).setY(0);
}
export function canContact(
  hero: Actor,
  p: Vector3,
  radius: number,
  height: number,
) {
  return (
    !hero.airborne &&
    !hero.afloat &&
    !hero.dodge.invulnerable &&
    space(p, hero.pos) < radius &&
    Math.abs(heightAt(p.x, p.z) - hero.pos.y) < height
  );
}
export function contactDirection(
  back: Vector3,
  a: Actor,
  p: Vector3,
  goal: Vector3,
  start: Vector3,
) {
  back.subVectors(a.pos, p).setY(0);
  if (back.lengthSq() < 0.001) back.subVectors(goal, start).setY(0);
  if (back.lengthSq() < 0.001) back.z = 1;
  back.normalize();
}
