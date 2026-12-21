import { plushCatParts } from "../characters/plushCat";
import { Group, InstancedMesh, Mesh } from "three";
import { hoodie } from "../characters/outfits";
import { gear, type Wearable } from "./gear";
import {
  catStyle,
  defaultOwner,
  garment,
  ribbonFor,
  type Suit,
} from "./garments";
import { held, type Weapon } from "./props";
export interface Loadout {
  grown?: boolean;
  otherBody?: Suit;
  body?: Suit;
  hand?: Weapon;
}

export function wardrobe(
  torso: Group,
  arms: Group[],
  paws: Group[],
  head: Group,
  legs: Group[],
  swordArm: 0 | 1,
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
  let hasBoots = false;
  let plush: ReturnType<typeof plushCatParts> | undefined;
  let tunic: Group | undefined;
  const originalTop = [...torso.children].filter(
    (p) => p.name !== "natural-coat",
  );
  let gripAtRest: Group["quaternion"] | undefined;
  let grip: Group | undefined;
  let armIndex = 1;
  function set(next: Loadout = {}) {
    // Resolve saved IDs against the right slot before attaching any meshes.
    const body = gear.find(
      (item) => item.wear?.slot === "body" && item.id === next.body,
    )?.wear;
    const hand = gear.find(
      (item) => item.wear?.slot === "hand" && item.id === next.hand,
    )?.wear;
    const suit =
      body?.slot === "body" &&
      !defaultOwner(body.id) &&
      (!catStyle(body.id) || (next.grown === true && !!ribbon))
        ? body.id
        : undefined;
    const weapon = hand?.slot === "hand" ? hand.id : undefined;
    if (suit !== current.body) {
      for (const part of clothes) {
        part.removeFromParent();
        part.traverse((o) => {
          if (o instanceof InstancedMesh) o.dispose();
        });
      }
      clothes = [];
      hasBoots = false;
      for (const piece of original)
        piece.visible = piece.name === "natural-coat" ? suit === "bare" : !suit;
      if (ribbon) ribbon.visible = suit !== "checkHat";
      const satin = ribbonFor(suit);
      loops.forEach((part, i) => (part.material = satin ?? pink[i]));
      if (suit && suit !== "bare") {
        const pattern = garment(suit);
        clothes = [
          pattern.body.clone(),
          ...arms.map(() => pattern.arm.clone()),
        ];
        if ("boot" in pattern && pattern.boot) {
          hasBoots = true;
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
    // Only a costume with actual boots replaces the cat's plush paws.
    const barefoot = !!ribbon && next.grown === true && !hasBoots;
    for (const part of feet) part.visible = !hasBoots && !barefoot;
    if (ribbon) {
      if (barefoot) plush ??= plushCatParts(torso, arms, legs);
      if (plush) {
        for (const part of plush.body)
          part.visible = barefoot && suit === "bare";
        for (const part of plush.originals)
          part.visible = !barefoot && suit === "bare";
        for (const part of plush.feet) part.visible = barefoot;
      }
      const casual = !suit && next.grown === true;
      if (casual && !tunic) {
        tunic = new Group();
        hoodie(tunic, true, undefined, 0.17);
        torso.add(tunic);
      }
      if (tunic) tunic.visible = casual;
      for (const piece of originalTop) piece.visible = !suit && !casual;
    }
    if (weapon !== current.hand) {
      grip?.removeFromParent();
      grip = weapon ? held(weapon) : undefined;
      armIndex =
        weapon === "roseWhip" || weapon === "sword" || weapon === "longSword"
          ? swordArm
          : 1;
      if (grip) {
        const side = armIndex === 0 ? -1 : 1;
        if (armIndex === 0) grip.rotation.set(1.18, 0, 0.78);
        else grip.rotation.z *= side;
        gripAtRest = grip.quaternion.clone();
        grip.name = "held-" + weapon;
        grip.position.copy(paws[armIndex].position);
        grip.position.x += side * 0.072;
        arms[armIndex].add(grip);
      }
    }
    current = {
      body: suit,
      hand: weapon,
      grown: next.grown === true,
      otherBody: next.otherBody,
    };
  }
  return {
    set,
    setGrown(grown: boolean) {
      if (!!current.grown === grown) return;
      const { body, otherBody, hand } = current;
      set({ grown, body: otherBody, otherBody: body, hand });
    },
    get hasBoots() {
      return hasBoots;
    },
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
    get grip() {
      return grip;
    },
    restoreGrip() {
      if (grip && gripAtRest) grip.quaternion.copy(gripAtRest);
    },
    pose(free: boolean, swing: number) {
      if (!grip) return;
      grip.visible = free;
      if (free) {
        if (gripAtRest) grip.quaternion.copy(gripAtRest);
        const arm = arms[armIndex];
        arm.rotation.x = -0.86 - 0.16 * swing;
        arm.rotation.z = (armIndex === 0 ? -1 : 1) * (0.48 + 0.041 * swing);
      }
    },
  };
}
