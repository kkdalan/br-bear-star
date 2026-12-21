import * as T from "three";
import { driftingPetals } from "./petals";
import type { Friend } from "../../characters/friends";
import { attackCost, type Vitals } from "../../characters/vitals";
import { audio } from "../../audio/gameAudio";
import { swingTrail } from "./trail";
import { meleeMotion } from "./motion";
import { meleeFor, type MeleeWeapon } from "./catalog";
import { unarmed } from "./unarmed";
import type { HitTest } from "../core/types";
const S = T.MathUtils.smoothstep;
// Only the pose lunges. Movement, collisions and saves keep the actual ground coordinate.
export function melee(f: Friend, vitals: Vitals) {
  const scene = f.root,
    index = f.spec.id === "dog" ? 2 : f.spec.id === "cat" ? 1 : 0;

  const petals = driftingPetals(scene);
  const { history, trail, drawTrail } = swingTrail(scene);
  const { move: animate, tailMotion } = meleeMotion(f, history, check);
  let weapon: MeleeWeapon = unarmed;
  let sword: T.Object3D | undefined,
    reach = 0;
  let strike = 0,
    age = 0,
    gap = 0,
    pending = 0,
    freeze = 0,
    hit = false,
    life = 0;
  let restGrip: T.Quaternion | undefined;
  const snapshot = new Map<T.Object3D, [T.Vector3, T.Quaternion, T.Vector3]>();
  let test: HitTest,
    stroke = {};
  // Blend out of the last cut directly into the next wind-up, without snapping to idle.
  let link: [T.Vector3, T.Quaternion, T.Vector3][] | null = null,
    swung = false;
  function links(f: Friend) {
    return [
      f.body,
      f.torso,
      f.head,
      ...f.arms,
      ...f.legs,
      ...f.ears,
      sword,
    ].filter((o): o is T.Object3D => !!o);
  }
  function holdPose(f: Friend) {
    link = links(f).map((o) => [
      o.position.clone(),
      o.quaternion.clone(),
      o.scale.clone(),
    ]);
  }
  function continueFrom(f: Friend, w: number) {
    links(f).forEach((obj, i) => {
      const [p, q, s] = link![i];
      obj.position.lerp(p, w);
      obj.quaternion.slerp(q, w);
      obj.scale.lerp(s, w);
    });
  }
  function check(a: T.Vector3, b: T.Vector3, r: number) {
    if (!strike || (hit && !weapon.mode)) return;
    // Continue a blade sweep through a cluster, counting each enemy only once.
    const contact = test(
      scene.localToWorld(a.clone()),
      scene.localToWorld(b.clone()),
      r,
      weapon.damage[strike - 1],
      stroke,
    );
    if (contact && !hit) {
      hit = true;
      freeze = strike === 3 ? 0.065 : 0.03;
      audio.strike(weapon.mode, strike);
    }
  }
  function move(dt: number) {
    life += dt;

    if (freeze > 0) {
      freeze -= dt;
      return;
    }
    if (gap > 0 && (gap -= dt) <= 0) {
      strike = 0;
      link = null;
    }
    if ((!strike || gap > 0) && pending) {
      // Charge only on the frame a queued swing actually starts.
      if (!vitals.startAttack()) return cancel();
      strike++;
      pending--;
      age = gap = 0;
      hit = swung = false;
      stroke = {};
    }
    const live = strike > 0 && gap <= 0,
      finish = strike === 3,
      back = strike === 2;
    if (!live) return;
    age += dt;
    const t = age;

    const { at, rest } = weapon.timing({
      cat: index === 1,
      dog: index === 2,
      finish,
      back,
      linked: !!link,
    });
    if (!swung && age >= at - weapon.swingLead) {
      audio.swing(weapon.mode, strike);
      swung = true;
    }

    animate(
      {
        aimReach: weapon.reach,
        mode: weapon.mode,
        strike,
        index,
        life,
        link: !!link,
        sword,
        restGrip,
        reach,
      },
      dt,
      t,
      at,
      rest,
    );
    if (
      weapon.hand === "roseWhip" &&
      sword &&
      t > at - 0.066 &&
      t < at + 0.071
    ) {
      const lash = sword.getObjectByName("rose-lash");
      if (lash?.visible) {
        petals.release(lash);
        if (finish) petals.release(lash);
      }
    }
    if (link) {
      const weight = 1 - S(t, 0, at - weapon.blendLead);
      if (weight > 0) continueFrom(f, weight);
    }
    if (
      !finish &&
      pending &&
      age >= at + weapon.chainDelay &&
      age < at + rest * 0.72
    ) {
      holdPose(f);
      gap = 0.43;
      age = 0;
    } else if (age >= at + rest) {
      link = null;
      if (finish) strike = 0;
      else gap = 0.43;
      age = 0;
    }
  }

  // Restoring local transforms first also handles a gear change, a jump or a menu interruption.
  function restore() {
    for (const [node, [p, q, scale]] of snapshot) {
      node.position.copy(p);
      node.quaternion.copy(q);
      node.scale.copy(scale);
    }
  }
  function cancel() {
    restore();
    snapshot.clear();
    if (sword?.name === "held-roseWhip") {
      sword.getObjectByName("rose-coil")!.visible = true;
      sword.getObjectByName("rose-lash")!.visible = false;
    }
    history.length = 0;
    trail.visible = false;
    strike = pending = age = gap = freeze = 0;
    link = null;
    swung = false;
    tailMotion?.bend(0);
    tailMotion?.update();
  }
  return {
    cancel,
    updatePetals: petals.update,
    get busy() {
      return !!pending || (!!strike && !gap);
    },
    get step() {
      return strike;
    },
    press() {
      const hand = f.wardrobe.current.hand;

      const next = meleeFor(hand);
      if (!next) return false;
      if (strike + pending >= 3) return true;
      if (vitals.sp < (pending + 1) * attackCost) return "tired";
      if (!strike && !pending) {
        weapon = next;
        sword = hand ? scene.getObjectByName("held-" + hand) : undefined;
        f.wardrobe.restoreGrip();
        restGrip = sword?.quaternion.clone();
        if (sword) {
          const blade = sword.getObjectByName("blade") as T.Mesh;
          blade.geometry.computeBoundingBox();
          reach =
            blade.geometry.boundingBox!.max.y * blade.scale.y +
            blade.position.y;
        }
      }
      pending++;
      return true;
    },
    update(dt: number, hitTest: HitTest) {
      if (!strike && !pending) {
        if (snapshot.size) cancel();
        return;
      }
      if (gap > 0 && !pending) {
        if ((gap -= dt) <= 0) cancel();
        return;
      }
      if (!snapshot.size)
        for (const o of [...links(f), f.tail, ...f.paws])
          snapshot.set(o, [
            o.position.clone(),
            o.quaternion.clone(),
            o.scale.clone(),
          ]);
      test = hitTest;
      const n = Math.max(1, Math.ceil(dt * 144));
      for (let i = 0; i < n; i++) move(dt / n);
      tailMotion?.update();
      drawTrail(weapon.mode, life);
      if ((gap > 0 && !pending) || !strike) {
        restore();
        snapshot.clear();
        tailMotion?.bend(0);
        tailMotion?.update();
        history.length = 0;
        trail.visible = false;
      }
    },
  };
}
