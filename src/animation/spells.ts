import * as T from "three";
import type { Friend } from "../characters/friends";
import type { Vitals } from "../characters/vitals";
import { glow } from "./spellArt";

// The numbers for the first tier are shared by the HUD, casting and collision.
export const spells = [
  {
    id: "fire",
    name: "火球",
    key: "4",
    mp: 8,
    range: 12,
    damage: 30,
    speed: 17,
    radius: 0.35,
    color: 0xff5b19,
  },
  {
    id: "ice",
    name: "冰錐",
    key: "5",
    mp: 10,
    range: 9,
    damage: 22,
    speed: 13,
    radius: 0.52,
    color: 0xbbe9f0,
  },
  {
    id: "wind",
    name: "龍捲風",
    key: "6",
    mp: 12,
    range: 10,
    damage: 24,
    speed: 10,
    radius: 0.87,
    color: 0x15e3aa,
  },
  {
    id: "thunder",
    name: "雷電",
    key: "7",
    mp: 15,
    range: 14,
    damage: 40,
    speed: 95,
    radius: 0.26,
    color: 0xb77aff,
  },
] as const;
export type Spell = (typeof spells)[number];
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
  function cancel() {
    if (!casting) return;
    charge.removeFromParent();
    f.wardrobe.restoreGrip();
    casting = wand = launch = undefined;
  }
  return {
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
    begin(shoot: Launch) {
      if (
        casting ||
        f.wardrobe.current.hand !== "wand" ||
        vitals.mp < selected.mp
      )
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
    // Applied over the normal grounded pose each frame. Dodge, guard or a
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
