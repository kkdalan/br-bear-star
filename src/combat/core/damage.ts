import { ratingBonus } from "../../world/chapter";
import * as T from "three";
import type { Actor } from "../../characters/controller";
import type { ProjectileContact } from "./types";
import { clearLane } from "./lineOfSight";

export function damageHero(actor: Actor, amount: number) {
  const bonus = ratingBonus();
  const adjusted = bonus ? Math.round(amount * (1 - bonus / 100)) : amount;
  actor.vitals.damage(
    adjusted * (actor.model.wardrobe.current.body === "armor" ? 0.5 : 1),
  );
}

type DamageTarget = {
  root: T.Object3D;
  body: T.Object3D;
  zones: readonly [height: number, radius: number][];
  alive: () => boolean;
  awake: () => boolean;
  recoil: T.Vector3;
  onImpact: (damage: number, contact?: ProjectileContact) => void;
};

// Direct hits, multi-frame sweeps and explosions share the same stroke identity.
export function damageReceiver({
  root,
  body,
  zones,
  alive,
  awake,
  recoil,
  onImpact,
}: DamageTarget) {
  const p = root.position,
    direction = new T.Vector3(),
    point = new T.Vector3();
  let lastStroke: object | undefined;
  const hit = (
    from: T.Vector3,
    to: T.Vector3,
    radius: number,
    damage: number,
    stroke: object,
    contact?: ProjectileContact,
  ) => {
    const explosive = contact && "blastRadius" in contact.attack;
    if (
      !root.visible ||
      !alive() ||
      lastStroke === stroke ||
      (!awake() && !contact?.scoped && !explosive)
    )
      return false;
    if (p.distanceToSquared(from) > 49) return false;
    if (
      contact &&
      Math.hypot(p.x - contact.origin.x, p.z - contact.origin.z) > contact.range
    )
      return false;
    const segment = new T.Line3(from, to);
    const touches = (height: number, r: number) => {
      const center = direction.copy(p);
      center.y += height * body.scale.y + body.position.y;
      segment.closestPointToPoint(center, true, point);
      return center.distanceToSquared(point) < (r + radius) ** 2;
    };

    if (!zones.some(([height, r]) => touches(height, r))) return false;
    impact(damage, stroke, from, contact);
    return true;
  };
  function impact(
    damage: number,
    stroke: object,
    from: T.Vector3,
    contact?: ProjectileContact,
  ) {
    lastStroke = stroke;
    const bonus = ratingBonus();
    onImpact(bonus ? Math.round(damage * (1 + bonus / 100)) : damage, contact);
    if (contact)
      recoil.copy(contact.direction).multiplyScalar(contact.attack.push);
    else
      recoil
        .subVectors(p, from)
        .setY(0)
        .normalize()
        .multiplyScalar(damage >= 24 ? 0.53 : 0.121);
  }
  function blast(at: T.Vector3, contact: ProjectileContact) {
    const { attack } = contact;
    // The direct hit and its explosion share one stroke. Never deal both.
    if (
      !("blastRadius" in attack) ||
      !alive() ||
      !root.visible ||
      lastStroke === contact
    )
      return;
    const center = point.copy(p);
    center.y += zones[0][0] * body.scale.y + body.position.y;
    const ratio = center.distanceTo(at) / attack.blastRadius;
    if (ratio >= 1 || !clearLane(at, p)) return;
    const power = 1 - ratio * ratio;
    impact(Math.ceil(attack.damage * power), contact, at, contact);
    recoil
      .subVectors(p, at)
      .setY(0)
      .normalize()
      .multiplyScalar(attack.push * power);
  }

  return { hit, blast };
}
