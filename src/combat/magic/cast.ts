import * as T from "three";
import type { Friend } from "../../characters/friends";
import type { Vitals } from "../../characters/vitals";
import { glow } from "../core/glow";
import { spells, type Spell } from "./catalog";
export type Launch = (spell: Spell, tip: T.Vector3) => void;

const release = 0.27;
const S = T.MathUtils.smoothstep;
export function wandCast(f: Friend, vitals: Vitals) {
  let selected: Spell = spells[0],
    casting: Spell | undefined,
    age = 0;
  let launch: Launch | undefined, wand: T.Object3D | undefined;
  const charge = glow();
  charge.position.set(0, 1.268, 0);
  const pose = new T.Quaternion();
  const aim = new T.Vector3();
  const up = new T.Vector3(0, 1, 0);
  function requirement() {
    if (vitals.mp < selected.mp)
      return selected.name + "需要 " + selected.mp + " MP";
  }
  function cancel() {
    if (!casting) return;
    charge.removeFromParent();
    f.wardrobe.restoreGrip();
    casting = wand = launch = undefined;
  }
  return {
    // All characters currently know the full spell list, even with the wand unequipped.
    known: spells,
    get selected() {
      return selected;
    },
    get busy() {
      return !!casting;
    },
    select(spell: Spell) {
      selected = spell;
    },
    cancel,
    requirement,
    begin(shoot: Launch) {
      if (casting || f.wardrobe.current.hand !== "wand" || requirement())
        return false;
      wand = f.root.getObjectByName("held-wand");
      if (!wand) return false;
      age = 0;
      casting = selected;
      launch = shoot;
      charge.material.color.set(casting.color);
      charge.scale.setScalar(0);
      wand.add(charge);
      return true;
    },
    // Applied over the normal movement pose each frame. Dodge, guard or a
    // knockdown can interrupt the wind-up without charging the player.
    update(dt: number) {
      if (!casting || !wand) return;
      if (f.wardrobe.current.hand !== "wand" || !wand.parent) return cancel();
      age += dt;
      const load = S(age, 0, 0.17),
        thrust = S(age, 0.17, release);
      const hold = 1 - S(age, 0.34, 0.63);
      const reach = thrust * hold,
        wind = (load - thrust) * hold;
      f.body.rotation.x += 0.19 * reach - 0.105 * wind;
      f.body.rotation.y += 0.28 * wind - 0.28 * reach;
      f.head.rotation.y -= 0.2 * wind - 0.23 * reach;
      f.head.rotation.x -= 0.14 * reach;
      f.arms[0].rotation.z -= 0.77 * reach + 0.21 * wind;
      const arm = f.arms[1];
      arm.rotation.x -= 0.75 * reach + 0.35 * wind;
      arm.rotation.z += 0.9 * wind - 0.32 * reach;
      // Orient the staff in character space, independent of arm length.
      pose.copy(f.body.quaternion).multiply(arm.quaternion).invert();
      aim
        .set(
          0.45 * wind - 0.25 * reach,
          1.1 * wind + 0.28 * reach,
          0.3 * wind + reach,
        )
        .normalize();
      pose.multiply(new T.Quaternion().setFromUnitVectors(up, aim));
      wand.quaternion.slerp(pose, load * hold);
      charge.scale.setScalar(
        (load + thrust) * 1.23 * (1 - S(age, release, 0.45)),
      );
      if (launch && age >= release) {
        if (!vitals.spendMana(casting.mp)) return cancel();
        launch(casting, wand.localToWorld(new T.Vector3(0, 1.268, 0)));
        launch = undefined;
      }
      if (age >= 0.63) cancel();
    },
  };
}
