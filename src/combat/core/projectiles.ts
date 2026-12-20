import * as T from "three";
import { heightAt } from "../../world/layout";
import type { ProjectileContact, Strike } from "./types";
import { clearLane, blocked } from "./lineOfSight";
import { projectileEffects } from "./projectileEffects";
const V = T.Vector3;
export function projectile(
  scene: T.Scene,
  attack: ProjectileContact["attack"],
  actor: T.Object3D,
  gem: T.Vector3,
  target?: T.Vector3,
  round?: T.Object3D,
  sight?: T.Ray,
) {
  const scope = sight && "scope" in attack ? sight : undefined;
  const range = scope && "scope" in attack ? attack.scope.range : attack.range;
  const origin = (scope?.origin ?? actor.position).clone(),
    yaw = scope
      ? Math.atan2(scope.direction.x, scope.direction.z)
      : actor.rotation.y;
  const flat = scope ? Math.hypot(scope.direction.x, scope.direction.z) : 1;
  const direction = new V(Math.sin(yaw), 0, Math.cos(yaw));
  const contact = { attack, origin, direction, range, scoped: !!scope };
  const alongGround = attack.trajectory === "ground";
  const start = gem.clone().sub(origin);
  start.setY(gem.y).applyAxisAngle(new V(0, 1, 0), -yaw);
  const aim = target
    ? Math.hypot(target.x - origin.x, target.z - origin.z)
    : attack.range;
  const endY = (target?.y ?? origin.y) + 1.02;
  const floor = (z: number) =>
    heightAt(origin.x + direction.x * z, origin.z + direction.z * z);
  // Local +Z is the shot axis. Sample the same curve for visuals and damage.
  function path(d: number) {
    if (scope) return new V(0, origin.y + d * scope.direction.y, d * flat);
    if (alongGround) return new V(0, floor(d) + attack.groundOffset, d);
    d = Math.max(start.z, d);
    const u = T.MathUtils.clamp(
      (d - start.z) / Math.max(0.2, aim - start.z),
      0,
      1,
    );
    // Vertical displacement for an arrow at constant horizontal speed.
    const arc =
      attack.trajectory === "arc"
        ? (6 * (d - start.z) * (aim - d)) / attack.speed ** 2
        : 0;
    return new V(
      start.x * (1 - u),
      T.MathUtils.lerp(start.y, endY, u) + arc,
      d,
    );
  }
  const world = (p: T.Vector3) =>
    new V(
      origin.x + p.z * direction.x + p.x * direction.z,
      p.y,
      origin.z + p.z * direction.z - p.x * direction.x,
    );
  let distance = scope ? 0 : alongGround ? 0.84 : Math.max(0, start.z);
  const art = projectileEffects(scene, contact, yaw, path, round);
  let t = 0,
    after = 0,
    hit = false;
  let previous = world(path(distance));
  // Trace from the shoulder as well. A long barrel may already poke through a wall.
  if (!alongGround && !scope && !clearLane(origin, previous)) {
    let safe = 0;
    for (let i = 1; i <= 32; i++) {
      const q = origin.clone().lerp(previous, i / 32);
      if (blocked(q.x, q.z)) break;
      safe = i / 32;
    }
    previous.lerpVectors(origin, previous, safe).setY(start.y);
    start.z *= safe;
    start.x *= safe;
    distance = start.z;
    hit = true;
  }
  // At point blank an enemy can already be between the paw and the tip.
  if (!alongGround && !scope) previous = origin.clone().setY(previous.y);
  return {
    scopeRange: scope ? range : 0,
    dispose() {
      art.dispose();
    },
    tick(
      dt: number,
      strike: Strike,
      detonate?: (at: T.Vector3, contact: ProjectileContact) => void,
    ) {
      t += dt;
      if (after > 0) after += dt;
      else {
        const next = hit
          ? distance
          : Math.min(distance + attack.speed * dt, range);
        // Substep even instantaneous lightning to stop at narrow walls.
        while (distance < next) {
          const d = Math.min(next, distance + 0.13);
          const point = world(path(d));
          if (
            blocked(point.x, point.z) ||
            (!alongGround && point.y <= heightAt(point.x, point.z)) ||
            (alongGround && Math.abs(point.y - previous.y) > 0.48)
          ) {
            if ("ammo" in attack) hit = true;
            after = 0.001;
            break;
          }
          distance = d;
          if (attack.trajectory === "ground") {
            const low = point.clone().setY(floor(d));
            hit = strike(
              low,
              low.clone().setY(low.y + attack.columnHeight),
              contact,
            );
          } else hit = strike(previous, point, contact);
          previous = point;
          if (hit) {
            art.contact();
            after = 0.001;
            break;
          }
        }
        if (hit || distance >= range) after = 0.001;
        if (after) {
          if ("blastRadius" in attack)
            detonate?.(world(path(distance)), contact);
          art.finish(hit);
        }
      }
      art.draw(t, distance, after, hit);
      return after > attack.linger;
    },
  };
}
