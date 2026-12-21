import { ratingBonus } from "../../world/chapter";
import type { adventure } from "../../world/adventure";
import * as T from "three";
import type { Actor } from "../../characters/controller";
import { rangedFor, scopeVisibility } from "../ranged/catalog";
import { spells } from "../magic/catalog";
import { coinBursts } from "./coins";
import { projectile } from "./projectiles";
import { targeting } from "./targeting";
import { enemyManager } from "../enemies/enemyManager";
import type { EnemySpawn } from "../enemies/types";
import { defaultSpawns } from "../enemies/spawn";
import type { HitTest } from "./types";
const spellReach = Math.max(...spells.map((s) => s.range));
export function encounter(
  scene: T.Scene,
  camera: T.Camera,
  notify: (text: string, coins?: number) => void,
  spawns: readonly EnemySpawn[] = defaultSpawns(),
  story?: ReturnType<typeof adventure>,
) {
  const enemies = enemyManager(scene, camera, notify, spawns);
  const { pack, homes } = enemies;
  const targets = targeting(pack);
  const drops = coinBursts(scene, camera);
  const stand = scene.getObjectByName("training-stand");
  const practice: HitTest | undefined = stand?.userData.hit;
  const pad = new T.Vector3();
  const hit: HitTest = (from, to, r, damage, stroke) => {
    let struck = practice?.(from, to, r, damage, stroke) ?? false;
    if (story?.slash(from, to, r)) struck = true;
    for (const m of pack) if (m.hit(from, to, r, damage, stroke)) struck = true;
    return struck;
  };
  const shots: ReturnType<typeof projectile>[] = [];
  function cast(a: Actor) {
    story?.lessonAim(a);
    const { wand } = a.combat;
    const range = wand.selected.range;
    const root = a.model.root;
    if (
      !wand.begin((spell, tip) => {
        shots.push(
          projectile(
            scene,
            spell,
            root,
            tip,
            story?.lessonAim(a) ?? targets.target?.root.position,
          ),
        );
      })
    )
      return false;
    return targets.acquire(a, range);
  }
  function shoot(a: Actor, sight?: T.Ray, follow?: () => T.Ray | undefined) {
    if (!sight) story?.lessonAim(a);
    const weapon = rangedFor(a.model.wardrobe.current.hand);
    if (!weapon || a.combat.busy) return false;
    if (
      !a.combat.ranged.begin(
        weapon,
        (spec, tip, round) => {
          if (follow) sight = follow();
          shots.push(
            projectile(
              scene,
              spec,
              a.model.root,
              tip,
              (!sight && story?.lessonAim(a)) || targets.target?.root.position,
              round,
              sight,
            ),
          );
        },
        !!sight && "scope" in weapon,
      )
    )
      return false;
    return sight ? true : targets.acquire(a, weapon.range);
  }
  function release() {
    drops.clear();
    for (const shot of shots) shot.dispose();
    shots.length = 0;

    enemies.release();
    targets.clear();
  }
  function reset() {
    release();

    enemies.reset();
  }
  function tick(a: Actor, dt: number, others: readonly T.Vector3[]) {
    if (a.layer !== "surface" || a.onCloud) {
      reset();
      return;
    }
    const hand = a.model.wardrobe.current.hand;
    const weapon = rangedFor(hand);
    let visibility = weapon && "scope" in weapon ? scopeVisibility : 25;
    for (const shot of shots)
      visibility = Math.max(visibility, shot.scopeRange + 2);

    enemies.loadNearby(a, visibility);
    targets.update(
      a,
      (hand === "wand" ? spellReach : (weapon?.range ?? 6.5)) + 2,
    );
    const { target } = targets;
    enemies.tick(a, dt, others, target, visibility);
    for (let i = shots.length - 1; i >= 0; i--) {
      const shot = shots[i];
      const done = shot.tick(
        dt,
        (from, to, contact) => {
          const { radius, damage } = contact.attack;
          if (story?.lesson(from, to, radius, "ammo" in contact.attack ? 2 : 3))
            return true;
          if (contact.scoped || "blastRadius" in contact.attack)
            return pack.some((m) =>
              m.hit(from, to, radius, damage, contact, contact),
            );
          return (
            target?.hit(from, to, radius, damage, contact, contact) ?? false
          );
        },
        (at, contact) => {
          for (const m of pack) m.blast(at, contact);
        },
      );
      if (done) {
        shot.dispose();
        shots.splice(i, 1);
      }
    }
    // Settle every defeat in this frame before control can switch. The
    // visual collection can be interrupted without affecting the balance.
    let gain = 0;
    for (const m of pack) {
      const coins = m.takeCoins();
      if (!coins) continue;
      if (m.guardian) story?.victory();
      if (m.trialStep) story?.won(m.trialStep);
      drops.burst(m.root.position);
      gain += coins;
    }
    if (gain) {
      gain += Math.round((gain * ratingBonus()) / 100);
      a.wallet.coins += gain;
      notify("擊敗敵人", gain);
    }
    drops.tick(dt, a.pos);
  }
  function aim(a: Actor) {
    if (story?.lessonAim(a)) return;
    if (stand?.parent?.visible && a.layer === "surface") {
      stand.getWorldPosition(pad).sub(a.pos);
      if (pad.lengthSq() < 1.32 ** 2) {
        a.model.root.rotation.y = Math.atan2(pad.x, pad.z);
        return;
      }
    }
    targets.target?.aim(a);
  }
  return {
    tick,
    aim,
    hit,
    reset,
    release,
    pack,
    cast,
    shoot,
    homes,
    get target() {
      return targets.target;
    },
    get locked() {
      return !!targets.target?.locked;
    },
  };
}
