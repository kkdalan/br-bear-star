import type * as T from "three";
import type { ProjectileContact } from "./types";
import { shotArt } from "../ranged/shotArt";
import { spellArt } from "../magic/spellArt";
import { audio } from "../../audio/gameAudio";

// Presentation owns all travel sounds, including interruptions on scene changes.
export function projectileEffects(
  scene: T.Scene,
  contact: ProjectileContact,
  yaw: number,
  path: (d: number) => T.Vector3,
  round?: T.Object3D,
) {
  const { attack, origin, scoped } = contact;
  const art =
    "ammo" in attack
      ? shotArt(scene, attack, origin, yaw, path, round, scoped)
      : spellArt(scene, attack, origin, yaw, path);
  let fadeTravel = "mp" in attack ? audio.cast(attack.element) : undefined;
  if ("ammo" in attack) audio.shoot(attack.id);
  function stop() {
    fadeTravel?.();
    fadeTravel = undefined;
  }
  return {
    draw: art.draw,
    contact() {
      if ("mp" in attack) audio.spellHit(attack.element);
    },
    finish(hit: boolean) {
      stop();
      if ("ammo" in attack && (hit || "blastRadius" in attack))
        audio.shotHit(attack.id);
    },
    dispose() {
      stop();
      art.dispose();
    },
  };
}
