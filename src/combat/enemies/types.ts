import type * as T from "three";
import type { Actor } from "../../characters/controller";

import type { ProjectileContact } from "../core/types";

export interface Enemy {
  readonly root: T.Object3D;
  readonly healthBar?: {
    group: T.Group;
    height: number;
    width: number;
    enabled: boolean;
  };
  readonly trialStep?: number;
  readonly guardian?: boolean;
  readonly engageRange?: number;
  readonly maxHP?: number;
  readonly home: T.Vector3;
  readonly hp: number;
  readonly locked: boolean;
  readonly targetable: boolean;
  takeCoins(): number;
  aim(actor: Actor): void;
  hit(
    from: T.Vector3,
    to: T.Vector3,
    radius: number,
    damage: number,
    stroke: object,
    contact?: ProjectileContact,
  ): boolean;
  blast(at: T.Vector3, contact: ProjectileContact): void;
  tick(
    actor: Actor,
    dt: number,
    others: readonly T.Vector3[],
    chosen: boolean,
    visibility: number,
  ): void;
  release(): void;
  reset(): void;
}

export type EnemySpawn = {
  home: T.Vector3;
  create: (
    scene: T.Scene,
    camera: T.Camera,
    home: T.Vector3,
    phase: number,
    notify: (text: string) => void,
  ) => Enemy;
};
