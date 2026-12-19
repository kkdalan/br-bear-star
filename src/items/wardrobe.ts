import { Group, InstancedMesh, Mesh } from "three";
import { gear, type Wearable } from "./gear";
import { defaultOwner, garment, ribbonFor, type Suit } from "./garments";
import { held, type Weapon } from "./props";
export interface Loadout {
  body?: Suit;
  hand?: Weapon;
}

export function wardrobe(
  torso: Group,
  arms: Group[],
  paws: Group[],
  head: Group,
  legs: Group[],
) {
  const feet = legs.flatMap((leg) => leg.children);
  const ribbon = head.getObjectByName("kitten-ribbon");
  const loops =
    ribbon?.children.filter((part): part is Mesh => part instanceof Mesh) ?? [];
  const pink = loops.map((part) => part.material);
  const original = [
    ...torso.children,
    ...arms.flatMap((arm, i) => arm.children.filter((o) => o !== paws[i])),
  ];
  let current: Loadout = {};
  let clothes: Group[] = [];
  let grip: Group | undefined;
  function set(next: Loadout = {}) {
    // Resolve saved IDs against the right slot before attaching any meshes.
    const body = gear.find(
      (item) => item.wear?.slot === "body" && item.id === next.body,
    )?.wear;
    const hand = gear.find(
      (item) => item.wear?.slot === "hand" && item.id === next.hand,
    )?.wear;
    const suit =
      body?.slot === "body" && !defaultOwner(body.id) ? body.id : undefined;
    const weapon = hand?.slot === "hand" ? hand.id : undefined;
    if (suit !== current.body) {
      for (const part of clothes) {
        part.removeFromParent();
        part.traverse((o) => {
          if (o instanceof InstancedMesh) o.dispose();
        });
      }
      clothes = [];
      for (const piece of feet) piece.visible = true;
      for (const piece of original)
        piece.visible = piece.name === "natural-coat" ? suit === "bare" : !suit;
      const satin = ribbonFor(suit);
      loops.forEach((part, i) => (part.material = satin ?? pink[i]));
      if (suit && suit !== "bare") {
        const pattern = garment(suit);
        clothes = [
          pattern.body.clone(),
          ...arms.map(() => pattern.arm.clone()),
        ];
        if ("boot" in pattern && pattern.boot) {
          for (const piece of feet) piece.visible = false;
          for (const leg of legs) {
            const boot = pattern.boot.clone();
            leg.add(boot);
            clothes.push(boot);
          }
          if (pattern.hat.children.length) {
            const hat = pattern.hat.clone();
            head.add(hat);
            clothes.push(hat);
          }
        }
        torso.add(clothes[0]);
        arms.forEach((arm, i) => arm.add(clothes[i + 1]));
      }
    }
    if (weapon !== current.hand) {
      grip?.removeFromParent();
      grip = weapon ? held(weapon) : undefined;
      if (grip) {
        grip.name = "held-" + weapon;
        grip.position.copy(paws[1].position);
        grip.position.x += 0.072;
        arms[1].add(grip);
      }
    }
    current = { body: suit, hand: weapon };
  }
  return {
    set,
    get current() {
      return current;
    },
    get outfit() {
      return gear.find((item) => item.id === current.body)?.name;
    },
    wearing(part: Wearable) {
      if (defaultOwner(part.id)) return !current.body;
      return current[part.slot] === part.id;
    },
    pose(free: boolean, swing: number) {
      if (!grip) return;
      grip.visible = free;
      if (free) {
        const arm = arms[1];
        arm.rotation.x = -0.86 - 0.16 * swing;
        arm.rotation.z = 0.48 + 0.041 * swing;
      }
    },
  };
}
