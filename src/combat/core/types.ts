import type * as T from "three";
import type { Ranged } from "../ranged/catalog";
import type { Spell } from "../magic/catalog";
export type HitTest = (
  from: T.Vector3,
  to: T.Vector3,
  radius: number,
  damage: number,
  stroke: object,
) => boolean;
export type ProjectileContact = {
  attack: Spell | Ranged;
  range: number;
  scoped: boolean;
  origin: T.Vector3;
  direction: T.Vector3;
};
export type Strike = (
  from: T.Vector3,
  to: T.Vector3,
  contact: ProjectileContact,
) => boolean;
