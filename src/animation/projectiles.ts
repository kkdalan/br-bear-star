import * as T from "three";
import { heightAt, nearObstacles } from "../world/layout";
import { spellArt } from "./spellArt";
import { audio } from "../audio/gameAudio";
import type { Spell } from "./spells";

const V = T.Vector3;
export type MagicContact = {
  spell: Spell;
  origin: T.Vector3;
  direction: T.Vector3;
};
type Strike = (
  from: T.Vector3,
  to: T.Vector3,
  contact: MagicContact,
) => boolean;
function blocked(x: number, z: number) {
  return nearObstacles(x, z).some(
    (o) => Math.hypot(x - o.x, z - o.z) < o.r + 0.08,
  );
}
export function clearLane(a: T.Vector3, b: T.Vector3) {
  const steps = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.15);
  for (let i = 1; i <= steps; i++) {
    if (
      blocked(a.x + ((b.x - a.x) * i) / steps, a.z + ((b.z - a.z) * i) / steps)
    )
      return false;
  }
  return true;
}
export function projectile(
  scene: T.Scene,
  spell: Spell,
  actor: T.Object3D,
  gem: T.Vector3,
  target?: T.Vector3,
) {
  const origin = actor.position.clone(),
    yaw = actor.rotation.y;
  const direction = new V(Math.sin(yaw), 0, Math.cos(yaw));
  const contact = { spell, origin, direction };
  const alongGround = spell.id === "ice" || spell.id === "wind";
  const start = gem.clone().sub(origin);
  start.setY(gem.y).applyAxisAngle(new V(0, 1, 0), -yaw);
  const aim = target
    ? Math.hypot(target.x - origin.x, target.z - origin.z)
    : spell.range;
  const endY = (target?.y ?? origin.y) + 1.02;
  const floor = (z: number) =>
    heightAt(origin.x + direction.x * z, origin.z + direction.z * z);
  // Local +Z is the shot axis. Sample the same curve for visuals and damage.
  function path(d: number) {
    if (alongGround)
      return new V(0, floor(d) + (spell.id === "ice" ? 0 : 0.9), d);
    d = Math.max(start.z, d);
    const u = T.MathUtils.clamp(
      (d - start.z) / Math.max(0.2, aim - start.z),
      0,
      1,
    );
    return new V(start.x * (1 - u), T.MathUtils.lerp(start.y, endY, u), d);
  }
  const world = (p: T.Vector3) =>
    new V(
      origin.x + p.z * direction.x + p.x * direction.z,
      p.y,
      origin.z + p.z * direction.z - p.x * direction.x,
    );
  let distance = alongGround ? 0.84 : Math.max(0, start.z);
  const art = spellArt(scene, spell, origin, yaw, path);
  let fadeTravel = audio.cast(spell.id);
  function finishTravel() {
    fadeTravel?.();
    fadeTravel = undefined;
  }
  let t = 0,
    after = 0,
    hit = false;
  let previous = world(path(distance));
  const obstructed = !clearLane(origin, previous);
  // At point blank a mushroom can already be between the paw and the gem.
  if (!alongGround) previous = origin.clone().setY(previous.y);
  return {
    dispose() {
      finishTravel();
      art.dispose();
    },
    tick(dt: number, strike: Strike) {
      if (obstructed) return true;
      t += dt;
      if (after > 0) after += dt;
      else {
        const next = Math.min(distance + spell.speed * dt, spell.range);
        // Substep even instantaneous lightning to stop at narrow walls.
        while (distance < next) {
          const d = Math.min(next, distance + 0.13);
          const point = world(path(d));
          if (
            blocked(point.x, point.z) ||
            (!alongGround && point.y <= heightAt(point.x, point.z)) ||
            (alongGround && Math.abs(point.y - previous.y) > 0.48)
          ) {
            after = 0.001;
            break;
          }
          distance = d;
          if (spell.id === "ice" || spell.id === "wind") {
            const low = point.clone().setY(floor(d));
            hit = strike(
              low,
              low.clone().setY(low.y + (spell.id === "ice" ? 1.42 : 2.24)),
              contact,
            );
          } else hit = strike(previous, point, contact);
          previous = point;
          if (hit) {
            audio.spellHit(spell.id);
            after = 0.001;
            break;
          }
        }
        if (distance >= spell.range) after = 0.001;
        if (after) finishTravel();
      }
      art.draw(t, distance, after, hit);
      return after > (spell.id === "ice" ? 0.71 : 0.43);
    },
  };
}
